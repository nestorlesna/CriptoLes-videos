#!/usr/bin/env python3
"""Servidor local para subir a YouTube Studio archivos de más de 10 MB (ver SUBIR-A-YOUTUBE.md).

Uso (desde la raíz):  python plantilla/studio-server.py <slug> [<slug> ...]
Sirve SOLO el .mp4, .miniatura.png y .youtube.txt de esos videos, solo en 127.0.0.1:8765
y solo con permiso para https://studio.youtube.com. Cortarlo al terminar la subida.
"""
import os
import shutil
import sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ORIGIN = "https://studio.youtube.com"
TYPES = {".mp4": "video/mp4", ".miniatura.png": "image/png", ".youtube.txt": "text/plain; charset=utf-8"}

FILES = {}
for slug in sys.argv[1:]:
    for ext, mime in TYPES.items():
        for folder in ("salida/largos", "salida"):
            path = os.path.join(ROOT, folder, slug + ext)
            if os.path.exists(path):
                FILES["/" + slug + ext] = (path, mime)
                break


class Handler(BaseHTTPRequestHandler):
    def cors(self):
        self.send_header("Access-Control-Allow-Origin", ORIGIN)
        self.send_header("Access-Control-Allow-Private-Network", "true")

    def do_OPTIONS(self):
        self.send_response(204)
        self.cors()
        self.end_headers()

    def do_GET(self):
        item = FILES.get(self.path)
        if not item or self.headers.get("Origin") != ORIGIN:
            self.send_error(404)
            return
        path, mime = item
        self.send_response(200)
        self.cors()
        self.send_header("Content-Type", mime)
        self.send_header("Content-Length", str(os.path.getsize(path)))
        self.end_headers()
        with open(path, "rb") as f:
            shutil.copyfileobj(f, self.wfile)


if not FILES:
    sys.exit("no hay archivos: pasar uno o más slugs")
print("sirviendo:", ", ".join(sorted(FILES)), flush=True)
ThreadingHTTPServer(("127.0.0.1", 8765), Handler).serve_forever()
