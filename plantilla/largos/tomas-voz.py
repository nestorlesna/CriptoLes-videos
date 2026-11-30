# Tomas de voz verificadas con Whisper (local, gratis). Lo llama make-largo.mjs desde videos/_largos/<slug>/:
#   python plantilla/largos/tomas-voz.py tomas_request.json tomas_meta.json
# Lee { voice, tomas, lines: [{id, text, esperado}] }:
#   text      lo que lee Daniela (con pronunciacion.json aplicado)
#   esperado  lo que se tiene que ENTENDER (el texto de la ficha)
# Si "tomas" > 0: genera hasta N tomas por oración, transcribe cada una y se queda con la que más se parece a "esperado"
# (corta antes si una sale perfecta). Escribe assets/voice/<id>.wav.
# Si "tomas" == 0: solo verifica los wav que ya existen y no escribe nada (modo --verificar).
# Por qué: Piper sintetiza con ruido aleatorio, así que la misma frase a veces sale bien y a veces no ("red" → "ped").
# Whisper: faster-whisper "medium" (ya en la caché de Hugging Face). Se lee el wav a mano porque la versión de PyAV
# instalada no acepta el decode_audio de faster-whisper.
import difflib, io, json, os, re, sys, unicodedata, wave
import numpy as np

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", line_buffering=True)
HERE = os.path.dirname(os.path.abspath(__file__))
req_path, out_path = sys.argv[1], sys.argv[2]
req = json.load(open(req_path, encoding="utf-8"))
N = int(req.get("tomas", 6))


def norm(s):
    # minúsculas, sin puntuación y sin tildes en vocales; la ñ se conserva (es justo lo que se controla)
    s = s.lower().replace("ñ", "\0")
    s = "".join(c for c in unicodedata.normalize("NFD", s) if unicodedata.category(c) != "Mn").replace("\0", "ñ")
    return re.sub(r"[^\wñ%]+", " ", s).split()


def score(esperado, oido):
    a, b = norm(esperado), norm(oido)
    return difflib.SequenceMatcher(None, a, b).ratio(), [w for w in a if w not in b]


def load16k(p):
    with wave.open(p) as w:
        sr, a = w.getframerate(), np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
    n = int(len(a) * 16000 / sr)
    return np.interp(np.linspace(0, len(a) - 1, n), np.arange(len(a)), a).astype(np.float32)


from faster_whisper import WhisperModel

asr = WhisperModel("medium", device="cpu", compute_type="int8")


def oir(p):
    segs, _ = asr.transcribe(load16k(p), language="es", beam_size=5, condition_on_previous_text=False)
    return " ".join(s.text.strip() for s in segs)


voice = None
if N > 0:
    from piper import PiperVoice

    voice = PiperVoice.load(os.path.join(os.path.dirname(HERE), "voces-piper", req["voice"] + ".onnx"))
os.makedirs("assets/voice", exist_ok=True)
res = []
for line in req["lines"]:
    final = f"assets/voice/{line['id']}.wav"
    if N == 0:
        oido = oir(final)
        sc, faltan = score(line["esperado"], oido)
        res.append({"id": line["id"], "score": round(sc, 3), "oido": oido, "faltan": faltan})
        print(f"  {'✓' if sc >= 0.999 else '✗'} {sc:.2f}  {line['esperado'][:60]}" + ("" if sc >= 0.999 else f"\n        oído: {oido}"))
        continue
    best = None
    if os.path.exists(final):  # la toma actual compite: nunca se cambia por una peor
        oido = oir(final)
        sc, faltan = score(line["esperado"], oido)
        print(f"  actual:  {sc:.2f}  {oido[:80]}")
        os.replace(final, f"assets/voice/{line['id']}.actual.wav")
        best = (sc, f"assets/voice/{line['id']}.actual.wav", oido, faltan)
    for t in range(N):
        if best and best[0] >= 0.999: break
        tmp = f"assets/voice/{line['id']}.toma{t}.wav"
        with wave.open(tmp, "wb") as w:
            voice.synthesize_wav(line["text"], w)
        oido = oir(tmp)
        sc, faltan = score(line["esperado"], oido)
        print(f"  toma {t + 1}: {sc:.2f}  {oido[:80]}")
        if best is None or sc > best[0]:
            if best: os.remove(best[1])
            best = (sc, tmp, oido, faltan)
        else:
            os.remove(tmp)
        if sc >= 0.999: break
    os.replace(best[1], final)
    with wave.open(final, "rb") as w:
        dur = round(w.getnframes() / w.getframerate(), 3)
    res.append({"id": line["id"], "duration_s": dur, "score": round(best[0], 3), "oido": best[2], "faltan": best[3]})
    print(f"  {'✓' if best[0] >= 0.999 else '✗'} elegida {best[0]:.2f}: {line['esperado'][:60]}")
json.dump(res, open(out_path, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
