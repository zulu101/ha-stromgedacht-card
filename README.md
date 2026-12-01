# StromGedacht Card

Lovelace-Karte für die Home-Assistant-Integration [StromGedacht](https://github.com/V4n1X/ha_stromgedacht). Sie zeigt auf einen Blick:

- **Netz-Ampel** – aktueller Zustand (Supergrün / Grün / Orange / Rot) mit Handlungsempfehlung und wie lange er noch gilt
- **48-Stunden-Zeitleiste** der kommenden Zustände
- **Planung** – nächstes Supergrün, nächste Verbrauchsreduzierung und die beste Verbrauchszeit
- **Prognose-Diagramm** – Netzlast, Erneuerbare, Residuallast und Supergrün-Schwelle mit Tooltip, ein-/ausblendbaren Reihen und hinterlegten Ampel-Zeiträumen

Keine Abhängigkeiten (kein ApexCharts nötig), Deutsch und Englisch, Hell- und Dunkelmodus, visueller Editor.

## Installation

### HACS (benutzerdefiniertes Repository)

1. HACS → ⋮ → **Benutzerdefinierte Repositories** → `https://github.com/zulu101/ha-stromgedacht-card`, Typ **Dashboard**.
2. **StromGedacht Card** installieren und den Browser neu laden.

### Manuell

1. `stromgedacht-card.js` nach `config/www/stromgedacht-card.js` kopieren.
2. **Einstellungen → Dashboards → ⋮ → Ressourcen → Ressource hinzufügen**
   URL `/local/stromgedacht-card.js`, Typ **JavaScript-Modul**.
3. Browser neu laden (ggf. Cache leeren).

## Konfiguration

Im Dashboard **Karte hinzufügen → StromGedacht Card**. Das Gerät wird automatisch vorausgewählt.

```yaml
type: custom:stromgedacht-card
device_id: abc123def456  # ID deines StromGedacht-Geräts
```

Die Karte findet alle Sensoren über das Gerät der Integration – die Entity-IDs spielen keine Rolle, auch umbenannte Sensoren werden erkannt.

| Option | Typ | Standard | Beschreibung |
| :--- | :--- | :--- | :--- |
| `device_id` | string | – | StromGedacht-Gerät (eine PLZ) |
| `entity` | string | – | Alternativ: der Status-Sensor; das Gerät wird daraus ermittelt |
| `title` | string | – | Überschrift der Karte |
| `show_status` | bool | `true` | Ampel anzeigen |
| `show_timeline` | bool | `true` | 48h-Zeitleiste anzeigen |
| `show_planning` | bool | `true` | Supergrün / Reduzierung / beste Zeit anzeigen |
| `show_chart` | bool | `true` | Prognose-Diagramm anzeigen |
| `show_state_bands` | bool | `true` | Orange-, Rot- und Supergrün-Zeiträume im Diagramm hinterlegen |
| `hours_to_show` | number | `0` | Diagramm auf so viele Stunden in die Zukunft begrenzen (`0` = gesamte Prognose) |
| `entities` | map | – | Sensoren einzeln überschreiben, z. B. `grid_load: sensor.xyz` (Rollen: `status`, `next_super_green`, `next_reduce`, `best_time`, `grid_load`, `renewable_energy`, `residual_load`, `super_green_threshold`) |

### Beispiel: kompakte Ampel ohne Diagramm

```yaml
type: custom:stromgedacht-card
device_id: abc123def456  # ID deines StromGedacht-Geräts
title: Netz-Ampel
show_chart: false
```

Ein Tipp auf die Ampel oder eine Planungs-Kachel öffnet den Detaildialog des jeweiligen Sensors.

Für Postleitzahlen außerhalb des TransnetBW-Gebiets liefert StromGedacht keine Prognose. Die Karte zeigt dann Ampel, Zeitleiste und Planung und weist beim Diagramm darauf hin.

## Entwicklung

`demo/index.html` rendert die Karte mit einem echten Datenschnappschuss und künstlichen Szenarien (Supergrün, Rot, ohne Prognose):

```bash
python3 -m http.server 8765
```

Dann `http://127.0.0.1:8765/demo/` öffnen.
