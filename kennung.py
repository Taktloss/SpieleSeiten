#!/usr/bin/env python3
"""Hängt an jede CSS- und JS-Datei in den Seiten eine Kennung aus ihrem Inhalt (stil.css?v=1a2b3c4d).
So holt der Browser nach einer Änderung sofort die neue Datei. Vor jedem Hochladen ausführen."""
import hashlib, re
from pathlib import Path

wurzel = Path(__file__).resolve().parent
for seite in [*wurzel.glob('*.html'), *wurzel.glob('*/*.html')]:
    def neu(m):
        inhalt = (seite.parent / m[2]).read_bytes()
        return f'{m[1]}="{m[2]}?v={hashlib.sha256(inhalt).hexdigest()[:8]}"'
    alt = seite.read_text()
    text = re.sub(r'(href|src)="([^":?]+\.(?:css|js))(?:\?v=\w+)?"', neu, alt)
    if text != alt:
        seite.write_text(text)
        print(seite.relative_to(wurzel))
