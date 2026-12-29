# Lernpfad: vom Portfolio zum eigenen Verständnis

Dieses Dokument ist ein Arbeitsbuch für die sieben vorhandenen Lernprojekte. Es ergänzt die jeweiligen READMEs und Tests. Die Übungen sind bewusst nicht gelöst: erst vorhersagen, dann ausführen, anschließend erklären und selbst verändern. Alle technischen Grenzwerte und Störungen sind Teil von Lernsimulationen, keine Empfehlungen für reale Anlagen.

## Vorgehen für jede Einheit

1. Starte die Demo und beschreibe den Zweck in eigenen Worten.
2. Lies nur die unten genannte Modelldatei, bevor du die Oberfläche untersuchst.
3. Notiere eine Vorhersage, bevor du den Code ausführst.
4. Überprüfe sie mit einer kleinen Eingabe oder einem Test.
5. Ändere eine Kleinigkeit auf einem lokalen Arbeitszweig, schreibe einen Test und halte das Ergebnis in eigenen Worten fest.
6. Erkläre das Ergebnis zwei Minuten auf Deutsch, ohne README oder KI-Antwort abzulesen.

**Git-Grundregel:** Übe auf einem lokalen Zweig (`git switch -c learning/experiment`). Prüfe `git status` und `git diff` vor einem Commit. Diese Übungen verändern weder echte Maschinen noch produktive Systeme. Veröffentliche erst nachvollziehbare Änderungen.

## 1. Factory Monitoring — Funktionen und Grenzwerte

[Repository](https://github.com/mahmud-ibrahim-tech/smart-factory-monitoring) · [Demo](https://mahmud-smart-factory.streamlit.app/) · [main.py](https://github.com/mahmud-ibrahim-tech/smart-factory-monitoring/blob/main/main.py)

- Grundlagen: Variable, Zahl, Funktion, if/elif, Dictionary, Schleife.
- Vorhersage: Welche Statuswerte ergeben 69, 70, 89 und 90? Warum ist die Reihenfolge der Bedingungen wichtig?
- Praxis: Erzeuge fünf eigene Messwert-Dictionaries und klassifiziere sie ohne Streamlit.
- Änderung: Ergänze lokal einen Test für jeden exakten Grenzwert in `test_main.py`.
- Nachweis: Zeichne Eingabe → Entscheidung → Ausgabe; erkläre die Grenzen synthetischer Messungen.
- Deutsch: Wie werden aus Messwerten Zustandsmeldungen?

## 2. Traffic Light — Zustandsautomat

[Repository](https://github.com/mahmud-ibrahim-tech/smart-traffic-light-control) · [Demo](https://mahmud-smart-traffic.streamlit.app/) · [main.py](https://github.com/mahmud-ibrahim-tech/smart-traffic-light-control/blob/main/main.py)

- Grundlagen: Enum, Liste, Index, Dictionary, Modulo, Zeit.
- Vorhersage: Schreibe alle vier Phasen der Simulation auf und berechne die Dauer eines vollständigen Zyklus.
- Praxis: Gib mit einer Schleife zwei vollständige Zyklen in der Konsole aus.
- Änderung: Schreibe einen Test, der nach vier Übergängen wieder den Anfangszustand erwartet.
- Nachweis: Zeichne ein Zustandsdiagramm und erkläre, warum ein Zustand von einer Dauer getrennt ist.
- Deutsch: Was passiert nach der letzten Phase und warum?

## 3. Industrial Robotic Arm — OOP und Kinematik

[Repository](https://github.com/mahmud-ibrahim-tech/industrial-robotic-arm) · [Demo](https://mahmud-robotic-arm.streamlit.app/) · [main.py](https://github.com/mahmud-ibrahim-tech/industrial-robotic-arm/blob/main/main.py) · [automation.py](https://github.com/mahmud-ibrahim-tech/industrial-robotic-arm/blob/main/automation.py)

- Grundlagen: Klasse, Instanz, Attribute, Methoden, Winkel, Sinus/Cosinus.
- Vorhersage: Berechne die Endposition bei Basis, Schulter und Ellenbogen jeweils 0 Grad. Was ändert eine Basisdrehung um 90 Grad?
- Praxis: Erzeuge zwei Roboterobjekte; prüfe, ob eine Winkeländerung des einen Objekts das andere beeinflusst. Öffne und schließe den Greifer.
- Änderung: Ergänze lokal einen Test, der einen unzulässigen Schulterwinkel zurückweist und den bisherigen Zustand überprüft.
- Nachweis: Skizziere die Gelenke und erkläre Vorwärtskinematik sowie den Unterschied zu einer realen Kollisionsprüfung.
- Deutsch: Was ist ein Endeffektor?

## 4. Industrial Automation — Ablauf und simulierte Schutzlogik

[Repository](https://github.com/mahmud-ibrahim-tech/smart-industrial-automation) · [Demo](https://mahmud-industrial-automation.streamlit.app/) · [main.py](https://github.com/mahmud-ibrahim-tech/smart-industrial-automation/blob/main/main.py)

- Grundlagen: Objekte, boolesche Zustände, Ereignisse, Zähler.
- Vorhersage: Was passiert bei `start()` nach `emergency_stop()`? Was passiert bei `step()`, wenn die Anlage gestoppt ist?
- Praxis: Verfolge Position, Sensor, Gesamtzahl, Gutprodukte und Ausschuss über mehrere Takte.
- Änderung: Ergänze einen Test für die Invariante `total == accepted + rejected` und prüfe sie auch nach Störungen.
- Nachweis: Erkläre, weshalb ein Reset nicht automatisch die Anlage startet. Die Simulation ist keine zertifizierte Sicherheitssteuerung.
- Deutsch: Was ist ein Sensor und was ist ein Aktor?

## 5. Industrial Cyber-Physical Security — defensive Erkennung

[Repository](https://github.com/mahmud-ibrahim-tech/industrial-cyber-physical-security) · [Demo](https://mahmud-industrial-security.streamlit.app/) · [engine.py](https://github.com/mahmud-ibrahim-tech/industrial-cyber-physical-security/blob/main/engine.py) · [Tests](https://github.com/mahmud-ibrahim-tech/industrial-cyber-physical-security/blob/main/tests/test_system.py)

- Grundlagen: Dataclass, Datenvalidierung, Regeln, Listen, mehrere Warnungen.
- Vorhersage: Vergleiche rein synthetische Temperaturwerte 79, 80 und 100 sowie ein gemischtes Modellereignis. Wie entscheidet der Code über den Gesamtstatus?
- Praxis: Erzeuge drei gültige lokale `Reading`-Objekte, analysiere sie und erkläre jede ausgelöste Regel.
- Änderung: Schreibe einen Test, der ungültige synthetische Eingaben zurückweist; bewahre die bestehenden Randwerttests.
- Nachweis: Unterschied zwischen Warnung, Anomalie und nachgewiesenem Vorfall; keine realen Netzwerkziele oder Angriffe.
- Deutsch: Worin unterscheiden sich Betriebsstörung und Sicherheitsereignis?

## 6. Digital Twin — Integration mehrerer Subsysteme

[Modellcode](docs/twin/engine.js) · [Tests](docs/twin/engine.test.cjs) · [Demo](https://mahmud-ibrahim-tech.github.io/mahmud-ibrahim-tech/twin/)

- Grundlagen: JavaScript-Objekte, Zustand, Funktionen, Kopie statt Mutation, Invarianten.
- Vorhersage: Was passiert in `step`, wenn Material fehlt oder eine simulierte Störung aktiv ist?
- Praxis: Führe `node --test docs/twin/engine.test.cjs` aus. Vergleiche zwei nachvollziehbare simulierte Produktionsverläufe.
- Änderung: Ergänze lokal einen Test für einen konkreten Zustandsübergang und prüfe weiter die Materialbilanz.
- Nachweis: Erkläre das Modell mit Eingang → Förderband → Puffer → Roboter → Ausgabe und die Rolle von Monitoring.
- Deutsch: Was integriert das Lernmodell, und was bildet es nicht ab?

## 7. Predictive Maintenance — nachvollziehbares Machine Learning

[Repository](https://github.com/mahmud-ibrahim-tech/predictive-maintenance-lab) · [Demo](https://mahmud-ibrahim-tech.github.io/predictive-maintenance-lab/) · [Training](https://github.com/mahmud-ibrahim-tech/predictive-maintenance-lab/blob/main/train.py) · [Modellcode](https://github.com/mahmud-ibrahim-tech/predictive-maintenance-lab/blob/main/docs/engine.js)

- Grundlagen: synthetische Daten, Merkmale, Labels, Training/Test, logistische Regression.
- Vorhersage: Warum darf der interne Verschleißwert nicht in den Eingabemerkmalen stehen? Warum werden ganze Motorläufe getrennt?
- Praxis: Reproduziere den Datensatz und das Modell mit den README-Befehlen. Erkläre die fünf Merkmale und die Bedeutung von Precision/Recall.
- Änderung: Vergleiche lokal zwei Warnschwellen, dokumentiere Fehlalarme und übersehene positive Fälle. Verändere nicht die veröffentlichte Schwelle allein aufgrund des Holdouts.
- Nachweis: Führe einen Blinddiagnose-Versuch aus; erkläre einen positiven und negativen Merkmalsbeitrag. Hohe synthetische Testmetriken belegen keine reale Ausfallvorhersage.
- Deutsch: Wie unterscheiden sich Trainingsdaten und Testdaten?

## Kompetenznachweise statt bloßer Projektanzahl

Pro Projekt gilt als Lernziel:
- [ ] Ich kann den Zweck ohne Textvorlage in eigenen Worten erklären.
- [ ] Ich kann eine Modellausgabe vorhersagen und überprüfen.
- [ ] Ich kann einen kleinen Codeabschnitt ändern und selbst testen.
- [ ] Ich kann einen Fehler mit Debugging untersuchen und meine Entscheidung begründen.
- [ ] Ich kann Grenzen und KI-Unterstützung ehrlich benennen.
- [ ] Ich kann das Projekt zwei Minuten auf Deutsch vorstellen.

Die Checkliste ist eine Selbsteinschätzung und kein Zertifikat. Die veröffentlichten Projekte sind Lernmaterial; eine abgehakte Aufgabe erfordert eigene praktische Arbeit.

## Interview-Übung

- Was macht das Projekt? Welches Problem modelliert es?
- Zeige mir eine Funktion und beschreibe ihre Eingaben und Ausgaben.
- Erkläre einen Test, den du verstehst, und einen Fehler, den du untersucht hast.
- Was ist simuliert? Was wäre für den Einsatz in der Industrie zusätzlich erforderlich?
- Wo hat KI geholfen und was kannst du selbst erklären, verändern und testen?

**Wichtig:** Keine echten Betriebserfahrungen oder selbstständige Implementierung behaupten, wenn die Arbeit KI-unterstützt war. Eine klare, ehrliche Erklärung des eigenen Lernstands ist das Ziel.
