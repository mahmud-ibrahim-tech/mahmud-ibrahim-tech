# Mahmud Ibrahim – Pflege und Weiterentwicklung

Statisches Portfolio von Mahmud Ibrahim. Keine externe Bibliothek, keine Server-Datenbank oder Tracking-API.

- `modules.js`: Stationen, Aufgaben, Rückmeldungen, Projekte, URLs und Testzahlen. Jede neue Station erhält eine eindeutige ID, eine Nummer und mindestens eine richtige Antwort.
- `app.js`: Navigation, Rückmeldungen, Fortschritt im Arbeitsspeicher der Seite und Recruiter Mode.
- `style.css`: visuelle Identität, Bildausschnitte, responsive Darstellung und reduzierte Animationen.
- `index.html`: Profil und Struktur; die verifizierte Gesamtzahl der Tests hier aktualisieren, wenn die Projekte wachsen.
- `logo.webp` / `brand-board.webp`: KI-generierte Illustrationen. Das Board ist ein historischer Entwurf; aktuelle Projektkarten verwenden echte Aufnahmen aus `previews/`.
- Live-Simulationen bleiben eigenständig. Die Challenges sind vereinfachte Beispiele, die keine Daten zu realen Maschinen übertragen.

Neue Station: einen Eintrag in `modules.js` anlegen, eine CSS-Bildklasse ergänzen, Testzahlen prüfen und die Links im Recruiter Mode und den Projektkarten testen. Keine Anmeldedaten im Portfolio speichern.

## Digital Twin

- `twin/engine.js` enthält das unabhängige Zustandsmodell mit deterministischen Übergängen.
- `twin/ui.js` verbindet Bedienung und Darstellung; `twin/twin.css` definiert responsive Gestaltung.
- Test: `node --test docs/twin/engine.test.cjs`.
- Die fünf ursprünglichen Streamlit-Simulationen bleiben eigenständig; kein API- oder Maschinenzugriff.
