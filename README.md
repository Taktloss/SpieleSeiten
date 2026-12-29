# Alte Spiele, neu gebaut

Acht alte Spiele, die jetzt direkt auf dem PC laufen, jedes mit eigener Seite.

**Ansehen: https://taktloss.github.io/SpieleSeiten/** (Englisch, [Deutsch](https://taktloss.github.io/SpieleSeiten/de.html))

- `index.html`, `start/`: Startseite
- `hoehlenwelt-saga/`, `bazooka-sue/`, `rent-a-hero/`, `bifi-2/`, `micro-maniacs/`, `itf-collection/`, `zack-und-wiki/`, `madworld/`: je Spiel eine Seite
- `index.html` ist Englisch, `de.html` Deutsch. Höhlenwelt-Saga, Bazooka Sue und Bi-Fi 2 gab es nur auf Deutsch, dort ist `index.html` deutsch
- `gemeinsam/`: Vergleichsregler (`vergleich.js`, `vergleich.css`) und anime.js

Reines HTML, CSS und JavaScript, ohne Bauschritt. Nach Änderungen an CSS oder JS vor dem Hochladen `python3 kennung.py` ausführen, sonst mischen Browser alte und neue Dateien. Auf dem eigenen Rechner ansehen: `python3 -m http.server 4870 --bind 127.0.0.1`, dann http://localhost:4870/

Die Bilder sind eigene Aufnahmen aus den laufenden Spielen. Spieldaten sind nicht enthalten und gehören nicht in diesen Ordner. Fanprojekte ohne Verbindung zu den Rechteinhabern.
