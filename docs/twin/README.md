# Mahmud Ibrahim · Digital Twin – System Integration

**Mahmud Ibrahim** · Educational project, not a physical digital twin or a safety-certified control system.

## Warum dieses Modell?

Wie hängen Materialfluss, Roboterbewegung, Temperatur und Anlagenzustände in einer Fabrik zusammen? Das ist die Frage hinter dieser vereinfachten Lernsimulation. Ich möchte das Zusammenspiel der Systeme verstehen, nicht eine echte Anlage nachbilden.

[**Interaktive Demo öffnen**](https://mahmud-ibrahim-tech.github.io/mahmud-ibrahim-tech/twin/) · [Tests & GitHub Actions](https://github.com/mahmud-ibrahim-tech/mahmud-ibrahim-tech/actions) · [Technikportfolio](https://mahmud-ibrahim-tech.github.io/mahmud-ibrahim-tech/)

## Vereinfachtes Funktionsmodell

```mermaid
flowchart LR
  A["Anlieferung"] --> B["Materiallager"]
  B --> C["Förderband"]
  C --> D["Roboter / Produktion"]
  D --> E["Fertigteile"]
  F["Temperaturmodell"] --> G["Zustands- und Schutzlogik"]
  H["Simulierte Störung"] --> G
  G --> C
  G --> D
  D --> F
```

*Didaktisches Modell; keine echte Maschinensteuerung.*

## Technical guide – English

### Try it
[Live simulation](https://mahmud-ibrahim-tech.github.io/mahmud-ibrahim-tech/twin/)

A deterministic model illustrates interactions between five engineering domains: traffic-controlled delivery, material flow, robot production, temperature monitoring and safety response to a simulated anomaly. The original five Streamlit projects are linked but retain their own independent data and code.

## How to explore
Start a shift. Observe inventory and completed parts; aim for 45 parts while maintaining stable conditions. Change conveyor rate and cooling. Inject a mechanical fault or simulated alarm, investigate the consequences, and recover. Pause before mechanical maintenance. An anomaly must be isolated before it can be cleared; the isolated state has reduced capacity. Export the event log as CSV.

## Architecture
- `engine.js`: pure state transitions; material conservation; capacity; thermal model; event log.
- `ui.js`: browser controls, tick scheduler, canvas chart and CSV export.
- `index.html` / `twin.css`: responsive control room.
- `engine.test.cjs`: 16 deterministic tests. Run `node --test docs/twin/engine.test.cjs` from repository root.

## Learning path
1. Follow `initial()` and `step()` through a single tick on paper.
2. Explain why inventory + output equals initial inventory + delivered units.
3. Change a single capacity constant and add a test, then compare results.
4. Explain the difference between a modeled protection response and a real PLC safety circuit.
5. Future: connect data through a documented, simulated API rather than coupling front-end sessions.

All values are illustrative model assumptions, not validated plant measurements. No real device, network traffic, user data or external API is touched.


## Einblick in die laufende Simulation

![Digital Twin – tatsächlicher Bildschirm](preview.webp)

[Kurze Aufnahme der Simulation (MP4)](demo.mp4) – sechs aufeinanderfolgende Takte, ohne Ton.
