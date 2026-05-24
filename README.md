# PravdaDirty Web Feed

Diese kleine Website stellt einen **redaktionell aufbereiteten Feed** auf Basis von  
https://t.me/s/pravdadirty bereit.

## Inhalt

- `index.html` – Seitenstruktur und UI
- `styles.css` – responsives Layout + Design
- `app.js` – Feed-Daten, Filter, Suche und Rendering

## Lokal starten

Da es ein statisches Projekt ist, reicht ein einfacher Server:

```bash
python3 -m http.server 8080
```

Dann im Browser oeffnen:

`http://localhost:8080`

## Anpassungen

- Neue Beitraege in `app.js` unter `posts` ergaenzen
- Kategorien in den Button-Attributen (`data-category`) verwalten
- Farben und Layout in `styles.css` anpassen
