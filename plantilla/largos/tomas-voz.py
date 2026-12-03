# Control de voz con Whisper (local, gratis): escucha lo que dijo Daniela y rehace lo que no se entiende.
# Lo usan make-video.mjs y make-largo.mjs (vía plantilla/verificar-voz.mjs) desde la carpeta del video:
#   python plantilla/largos/tomas-voz.py tomas_request.json tomas_meta.json
# Lee { voice, speed, modo, tomas, lines: [{id, text, esperado, partes?}] }:
#   text      lo que lee Daniela (con pronunciacion.json aplicado)
#   esperado  lo que se tiene que ENTENDER (el texto de la ficha)
#   partes    opcional: [{text, esperado}] por oración, para rehacer cada una por separado y unirlas
# modo:
#   "auto"      (siempre que se genera un video) verifica; si una palabra no se entiende, genera hasta N tomas.
#               Recuerda en verificacion-voz.json lo ya verificado (mismo wav y mismo texto = no se repite).
#   "retomar"   rehace las oraciones pedidas aunque ya estuvieran verificadas (busca la toma perfecta).
#   "verificar" solo transcribe; no escribe wavs ni memoria.
# La toma que ya existe compite con las nuevas: nunca se cambia por una peor.
# Por qué: Piper sintetiza con ruido aleatorio, así que la misma frase a veces sale bien y a veces no ("red" → "ped").
# "faltan" = palabras que no se entendieron, sin contar los falsos avisos típicos de Whisper (cifras, voseo → "tú",
# nombres en inglés de verificacion.json).
# Whisper: faster-whisper "medium". Se lee el wav a mano porque la versión de PyAV instalada no acepta el
# decode_audio de faster-whisper.
import difflib, hashlib, io, json, os, re, sys, unicodedata, wave
import numpy as np

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", line_buffering=True)
HERE = os.path.dirname(os.path.abspath(__file__))
CACHE = "verificacion-voz.json"


def norm(s):
    # minúsculas, sin puntuación y sin tildes en vocales; la ñ se conserva (es justo lo que se controla)
    s = s.lower().replace("ñ", "\0")
    s = "".join(c for c in unicodedata.normalize("NFD", s) if unicodedata.category(c) != "Mn").replace("\0", "ñ")
    return re.sub(r"[^\wñ%]+", " ", s).split()


IGNORAR = set(norm(" ".join(json.load(open(os.path.join(HERE, "verificacion.json"), encoding="utf-8"))["ignorar"])))
# Whisper escribe los números con cifras; las palabras cortas de enlace no cambian lo que se entiende.
NUMEROS = set(norm(
    "cero uno una dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete "
    "dieciocho diecinueve veinte veintiuno veintiún veintiuna veintidós veintitrés veinticuatro veinticinco veintiséis "
    "veintisiete veintiocho veintinueve treinta cuarenta cincuenta sesenta setenta ochenta noventa cien ciento cientos "
    "doscientos trescientos cuatrocientos quinientos seiscientos setecientos ochocientos novecientos mil miles millón "
    "millones coma por"
))
ENLACE = set(norm("y un de el la es a o en lo al con"))


def canon_voseo(w):
    # "tenés" y "tienes", "podés" y "puedes": Whisper pasa el voseo a "tú"
    return w.replace("ie", "e").replace("ue", "o")


def comparar(esperado, oido):
    a, b = norm(esperado), norm(oido)
    voseo = {n for w in re.findall(r"\w+", esperado.lower()) if re.search(r"[áéí]s?$", w) for n in norm(w)}
    sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
    faltan = []
    for op, i1, i2, j1, j2 in sm.get_opcodes():
        if op in ("equal", "insert") or "".join(a[i1:i2]) == "".join(b[j1:j2]):  # "porque" / "por que"
            continue
        oidas = {canon_voseo(w) for w in b[j1:j2]}
        for w in a[i1:i2]:
            if any(c.isdigit() for c in w) or w in NUMEROS or w in ENLACE or w in IGNORAR:
                continue
            if w in voseo and canon_voseo(w) in oidas:
                continue
            faltan.append(w)
    return round(sm.ratio(), 3), faltan


def load16k(p):
    with wave.open(p) as w:
        sr, a = w.getframerate(), np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
    n = int(len(a) * 16000 / sr)
    return np.interp(np.linspace(0, len(a) - 1, n), np.arange(len(a)), a).astype(np.float32)


_asr = _voice = None


def oir(p, esperado):
    global _asr
    if _asr is None:
        from faster_whisper import WhisperModel

        _asr = WhisperModel("medium", device="cpu", compute_type="int8")
    segs, _ = _asr.transcribe(load16k(p), language="es", beam_size=5, condition_on_previous_text=False)
    oido = " ".join(s.text.strip() for s in segs)
    score, faltan = comparar(esperado, oido)
    return {"score": score, "faltan": faltan, "oido": oido}


def peor(r):
    return (len(r["faltan"]), -r["score"])


def sintetizar(texto, path, req):
    global _voice
    from piper import PiperVoice, SynthesisConfig

    if _voice is None:
        _voice = PiperVoice.load(os.path.join(os.path.dirname(HERE), "voces-piper", req["voice"] + ".onnx"))
    with wave.open(path, "wb") as w:
        _voice.synthesize_wav(texto, w, syn_config=SynthesisConfig(length_scale=1.0 / (req.get("speed") or 1.0)))


def mejor_toma(parte, path, n, suficiente, req):
    # deja en `path` la mejor de hasta n tomas de una oración
    mejor, tmp = None, path + ".tmp.wav"
    for t in range(n):
        sintetizar(parte["text"], tmp, req)
        r = oir(tmp, parte["esperado"])
        print(f"    toma {t + 1}: {r['score']:.2f}  {r['oido'][:80]}")
        if mejor is None or peor(r) < peor(mejor):
            mejor = r
            os.replace(tmp, path)
        if suficiente(r):
            break
    if os.path.exists(tmp):
        os.remove(tmp)


def unir(paths, destino):
    with wave.open(destino, "wb") as out:
        for i, p in enumerate(paths):
            with wave.open(p, "rb") as w:
                if i == 0:
                    out.setparams(w.getparams())
                out.writeframes(w.readframes(w.getnframes()))


def sha(p):
    with open(p, "rb") as f:
        return hashlib.sha1(f.read()).hexdigest()


def duracion(p):
    with wave.open(p, "rb") as w:
        return round(w.getnframes() / w.getframerate(), 3)


def main():
    req_path, out_path = sys.argv[1], sys.argv[2]
    req = json.load(open(req_path, encoding="utf-8"))
    modo, n = req.get("modo", "auto"), int(req.get("tomas", 6))
    # al rehacer a pedido se busca la toma exacta; en automático alcanza con que no falte ninguna palabra
    suficiente = (lambda r: r["score"] >= 0.999) if modo == "retomar" else (lambda r: not r["faltan"])
    cache = json.load(open(CACHE, encoding="utf-8")) if os.path.exists(CACHE) else {}
    res, nuevas, total = [], 0, len(req["lines"])
    for i, line in enumerate(req["lines"], 1):
        final, esperado = f"assets/voice/{line['id']}.wav", line["esperado"]
        previo = cache.get(line["id"])
        if modo == "auto" and previo and previo["esperado"] == esperado and previo["sha"] == sha(final):
            res.append({"id": line["id"], "duration_s": duracion(final), **{k: previo[k] for k in ("score", "faltan", "oido")}})
            continue
        nuevas += 1
        actual = oir(final, esperado)
        print(f"  [{i}/{total}] {'✓' if not actual['faltan'] else '✗'} {actual['score']:.2f}  {esperado[:70]}")
        if actual["faltan"]:
            print(f"    oído: {actual['oido']}")
        if modo != "verificar" and n > 0 and not suficiente(actual):
            partes = line.get("partes") or [{"text": line["text"], "esperado": esperado}]
            tmps = [f"assets/voice/{line['id']}.parte{k}.wav" for k in range(len(partes))]
            candidata = f"assets/voice/{line['id']}.candidata.wav"
            for parte, tmp in zip(partes, tmps):
                mejor_toma(parte, tmp, n, suficiente, req)
            unir(tmps, candidata)
            r = oir(candidata, esperado)
            if peor(r) < peor(actual):
                actual = r
                os.replace(candidata, final)
            for p in tmps + [candidata]:
                if os.path.exists(p):
                    os.remove(p)
            print(f"    {'✓' if not actual['faltan'] else '✗'} queda {actual['score']:.2f}")
        res.append({"id": line["id"], "duration_s": duracion(final), **actual})
        if modo != "verificar":
            cache[line["id"]] = {"sha": sha(final), "esperado": esperado, **actual}
            json.dump(cache, open(CACHE, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    if not nuevas:
        print("  ✓ todo estaba verificado")
    json.dump(res, open(out_path, "w", encoding="utf-8"), ensure_ascii=False, indent=2)


if __name__ == "__main__":
    main()
