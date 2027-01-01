# Unna damals

Version 1.37.0 · [Spiel öffnen](https://scholldav-sketch.github.io/Unna-1480/)

Virtueller 3D-Stadtrundgang durch Unna innerhalb der Stadtmauer, direkt im Browser:

- **Um 1480:** Hansestadt mit Wehrgang auf dem Erdwall
- **1723:** ein Wintertag kurz vor dem großen Brand
- **Brandabend:** der Stadtbrand vom 27. Februar 1723, Minute für Minute
- **Um 1916:** der Marktplatz im Kaiserreich mit Germania-Denkmal und Straßenbahn, nach alten Postkarten (nur der Markt)

## Bedienung

- Rundgang: im Stadtführer starten, acht Stationen für 1480 und 1723, sechs für 1916.
- Stadtführer: Sprechblase antippen (Taste F) und eine Frage stellen. Er arbeitet ohne Internet und antwortet nur aus den hinterlegten Quellen.

| | Handy | Computer |
|---|---|---|
| Gehen | links ziehen | WASD oder Pfeiltasten, Umschalt für schneller |
| Umsehen | rechts ziehen | Maus |
| Stadtplan | Knopf oben rechts | M |

Ruckelt es, hilft unter Einstellungen die Grafikstufe „Niedrig“. Auf dem Handy lässt sich die Seite über „Zum Startbildschirm hinzufügen“ wie eine App nutzen, nach dem ersten Laden auch offline.

## Veröffentlichen mit GitHub Pages

Settings → Pages → „Deploy from a branch“ → Branch `main`, Ordner `/ (root)`. Ein Build-Schritt ist nicht nötig.

Lokal testen: `python3 -m http.server` im Projektordner, dann `http://localhost:8000` öffnen.

## Was belegt ist

Der Rundgang ist eine Rekonstruktion. In jeder Infotafel steht, ob die Lage belegt oder vermutet ist. Alle Quellen stehen in [quellen.html](quellen.html).

## Lizenzen

Fremde Bestandteile: siehe [LIZENZEN.md](LIZENZEN.md). Die Grundrisse in `js/daten.js` sind aus der Katasterkarte 1828 im Westfälischen Städteatlas abgeleitet. Rechteinhaber ist die Historische Kommission für Westfalen, angegebene Lizenz: CC BY-SA-ND 4.0.
