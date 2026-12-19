# Control de voz con Whisper (local, gratis): escucha lo que dijo Daniela y rehace lo que no se entiende.
# Lo usan make-video.mjs y make-largo.mjs (vía plantilla/verificar-voz.mjs) desde la carpeta del video:
#   python plantilla/largos/tomas-voz.py tomas_request.json tomas_meta.json
# Lee { motor, voice, speed, modo, tomas, lines: [{id, text, esperado, partes?}], chatterbox? }:
#   motor     "piper" (por defecto) o "chatterbox" (+ "chatterbox": {python, ...} de plantilla/voz.mjs → configMotor)
#   text      lo que lee Daniela (con pronunciacion.json aplicado; con Chatterbox, además, los números en palabras)
#   esperado  lo que se tiene que ENTENDER (el texto de la ficha)
#   partes    opcional: [{text, esperado}] por oración, para rehacer cada una por separado y unirlas
# modo:
#   "auto"      (siempre que se genera un video) verifica; si una palabra no se entiende, genera hasta N tomas.
#               Recuerda en verificacion-voz.json lo ya verificado (mismo wav y mismo texto = no se repite).
#   "retomar"   rehace las oraciones pedidas aunque ya estuvieran verificadas (busca la toma perfecta).
#   "verificar" solo transcribe; no escribe wavs ni memoria.
# La toma que ya existe compite con las nuevas: nunca se cambia por una peor.
# Por qué: Piper sintetiza con ruido aleatorio, así que la misma frase a veces sale bien y a veces no ("red" → "ped").
# "faltan" = palabras que no se entendieron, sin contar los falsos avisos típicos de Whisper (voseo → "tú",
# nombres en inglés de verificacion.json).
# Números: Whisper escribe cifras y la ficha también, pero la voz puede decir otro número (Chatterbox leyó 1989 como
# "1949"). Por eso los dos lados se pasan a palabras con la misma función antes de comparar: un número mal dicho
# aparece en "faltan" como cualquier otra palabra.
# Chatterbox a veces agrega audio que no está en el texto (balbuceo al final): si Whisper oye bastante más de lo
# esperado, se marca "(audio de más)" y se rehace.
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
# Las palabras cortas de enlace no cambian lo que se entiende.
ENLACE = set(norm("y un uno de el la es a o en lo al con"))

# ── Números → palabras (misma lógica que numerosEnLetras de plantilla/voz.mjs) ──
_U = ("cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete "
      "dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete "
      "veintiocho veintinueve").split()
_D = ["", "", "", "treinta", "cuarenta", "cincuenta", "sesenta", "setenta", "ochenta", "noventa"]
_C = ["", "ciento", "doscientos", "trescientos", "cuatrocientos", "quinientos", "seiscientos", "setecientos",
      "ochocientos", "novecientos"]


def _menor_mil(n):
    if n == 100:
        return "cien"
    c, r = divmod(n, 100)
    t = "" if not r else _U[r] if r < 30 else _D[r // 10] + (" y " + _U[r % 10] if r % 10 else "")
    return " ".join(x for x in (_C[c], t) if x)


def numero_a_letras(n):
    if n == 0:
        return "cero"
    mill, resto = divmod(n, 10**6)
    miles, resto = divmod(resto, 1000)
    out = []
    if mill:
        out.append("un millón" if mill == 1 else numero_a_letras(mill) + " millones")
    if miles:
        out.append("mil" if miles == 1 else _menor_mil(miles) + " mil")
    if resto:
        out.append(_menor_mil(resto))
    return " ".join(out)


_NUM = re.compile(r"(?<![^\W\d_])(\d{1,3}(?:\.\d{3})+|\d+)(?:([.,])(\d+))?(\s?%)?(?![^\W_])")


def numeros_en_letras(s):
    def f(m):
        ent, sep, dec, pct = m.groups()
        if sep == "." and dec and len(dec) == 3:
            return m.group(0)
        out = numero_a_letras(int(ent.replace(".", "")))
        if dec:
            out += (" coma " if sep == "," else " punto ") + (
                numero_a_letras(int(dec)) if len(dec) <= 3 and dec[0] != "0" else " ".join(_U[int(d)] for d in dec))
        return out + (" por ciento" if pct else "")
    return _NUM.sub(f, s)


# "veintiún millones" / "veintiuno", "0,3" / "0.3": misma palabra para comparar (género, apócope y separador decimal no se controlan)
CANON_NUM = {"punto": "coma", "veintiun": "veintiuno", "veintiuna": "veintiuno", "un": "uno", "una": "uno",
             "doscientas": "doscientos", "trescientas": "trescientos", "cuatrocientas": "cuatrocientos",
             "quinientas": "quinientos", "seiscientas": "seiscientos", "setecientas": "setecientos",
             "ochocientas": "ochocientos", "novecientas": "novecientos"}


def norm_cmp(s):
    # Whisper escribe "cien dólares" como "$100": el símbolo ya implica la palabra "dólares".
    s = re.sub(r"(?:US)?\$\s?(\d(?:[\d.,]*\d)?)", r"\1 dólares", s)
    return [CANON_NUM.get(w, w) for w in norm(numeros_en_letras(s))]


def canon_voseo(w):
    # "tenés" y "tienes", "podés" y "puedes": Whisper pasa el voseo a "tú"
    return w.replace("ie", "e").replace("ue", "o")


def comparar(esperado, oido, motor="piper"):
    a, b = norm_cmp(esperado), norm_cmp(oido)
    voseo = {n for w in re.findall(r"\w+", esperado.lower()) if re.search(r"[áéí]s?$", w) for n in norm(w)}
    sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
    faltan = []
    for op, i1, i2, j1, j2 in sm.get_opcodes():
        if op in ("equal", "insert") or "".join(a[i1:i2]) == "".join(b[j1:j2]):  # "porque" / "por que"
            continue
        oidas = {canon_voseo(w) for w in b[j1:j2]}
        for w in a[i1:i2]:
            if any(c.isdigit() for c in w) or w in ENLACE or w in IGNORAR:
                continue
            if w in voseo and canon_voseo(w) in oidas:
                continue
            faltan.append(w)
    if motor == "chatterbox" and len(b) > len(a) * 1.25 + 3:
        faltan.append("(audio de más)")
    return round(sm.ratio(), 3), faltan


def load16k(p):
    with wave.open(p) as w:
        sr, a = w.getframerate(), np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
    n = int(len(a) * 16000 / sr)
    return np.interp(np.linspace(0, len(a) - 1, n), np.arange(len(a)), a).astype(np.float32)


_asr = _voice = _server = None
MOTOR = "piper"


def oir(p, esperado):
    global _asr
    if _asr is None:
        from faster_whisper import WhisperModel

        _asr = WhisperModel("medium", device="cpu", compute_type="int8")
    segs, _ = _asr.transcribe(load16k(p), language="es", beam_size=5, condition_on_previous_text=False)
    oido = " ".join(s.text.strip() for s in segs)
    score, faltan = comparar(esperado, oido, MOTOR)
    return {"score": score, "faltan": faltan, "oido": oido}


def peor(r):
    return (len(r["faltan"]), -r["score"])


def sintetizar(texto, path, req):
    if req.get("motor") == "chatterbox":
        return sintetizar_chatterbox(texto, path, req["chatterbox"])
    global _voice
    from piper import PiperVoice, SynthesisConfig

    if _voice is None:
        _voice = PiperVoice.load(os.path.join(os.path.dirname(HERE), "voces-piper", req["voice"] + ".onnx"))
    with wave.open(path, "wb") as w:
        _voice.synthesize_wav(texto, w, syn_config=SynthesisConfig(length_scale=1.0 / (req.get("speed") or 1.0)))


def sintetizar_chatterbox(texto, path, cfg):
    # el modelo tarda en cargar: un solo proceso del venv de Chatterbox atiende todas las tomas (chatterbox-tts.py --serve)
    global _server
    import subprocess

    if _server is None:
        print("    (cargando Chatterbox para las tomas nuevas…)")
        _server = subprocess.Popen([cfg["python"], os.path.join(os.path.dirname(HERE), "chatterbox-tts.py"), "--serve"],
                                   stdin=subprocess.PIPE, stdout=subprocess.PIPE)
        esperar_server()
    _server.stdin.write((json.dumps({"text": texto, "path": os.path.abspath(path)}, ensure_ascii=False) + "\n").encode("utf-8"))
    _server.stdin.flush()
    esperar_server()


def esperar_server():
    while True:
        line = _server.stdout.readline().decode("utf-8", "replace")
        if not line:
            raise RuntimeError("chatterbox-tts.py --serve se cerró")
        if line.startswith("@@error"):
            raise RuntimeError(line.strip())
        if line.startswith("@@"):
            return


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
    global MOTOR
    MOTOR = req.get("motor", "piper")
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
    if _server is not None:
        _server.stdin.close()
        _server.wait(timeout=60)


if __name__ == "__main__":
    main()
