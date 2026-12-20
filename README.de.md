# Druckkosten berechnen

[English](README.md) · [Nederlands](README.nl.md) · [Deutsch](README.de.md) · [Français](README.fr.md)

Berechne Filamentmasse, Energie, Maschinenzeit und Rüstkosten einer FDM-Serie mit eigenen Werten.

## Rechenbeispiel mit Node.js 24 ohne Zusatzpakete

```sh
node cli.mjs example.json
```

Kopiere die [Beispielwerte](example.json) in eine JSON-Datei und übergib den Pfad. Verwende nur eine Währung. Die Beträge dienen als Beispiel.

- Volumen pro Teil = 20 cm³ Hülle + (100 − 20) × 25 % = 40 cm³

- Material = (40 × 1,2 g/cm³ + 2 g Verlust) × 20 / 1.000 = 1,00

- Strom = 2 h × 100 W × 0,30 / 1.000 = 0,06. Maschine = 2 h × 1 pro Stunde = 2,00.

- Zwei Teile und einmaliges Rüsten = 2 × 3,06 + 4 = 10,12. Pro Teil 10,12 / 2 = 5,06.

Nutze das volle Volumen vor dem Infill. Schätze die Hülle aus Wänden, Deck- und Bodenschichten. Gib Stützen, Brim und Spülverluste in Gramm an. Verwende die gemessene mittlere Leistung und Zeit pro Teil. Berechne Strom im Maschinensatz nicht doppelt.

Füllmuster, variable Linienbreiten und gemeinsame Kosten erklären Abweichungen vom Slicer. Zeit und Abfall skalieren linear. Steuern, Versand, Marge und Arbeit außerhalb der Rüstkosten fehlen. Keine Netzwerkanfragen.

## Lokal testen

Führe die Tests nach der Installation im Projektverzeichnis aus.

```sh
npm test
node cli.mjs example.json
```

## Herkunft und Dokumentation

Entwickelt von [OmniTechs](https://omnitechs.nl/de) in den Niederlanden. [Zum Leitfaden](https://omnitechs.nl/de/3d-druck-kosten)

[Versionen](https://github.com/omnitechs/print-cost-notebook/releases) · [Mitmachen](CONTRIBUTING.md) · [Zitieren](CITATION.cff) · [MIT-Lizenz](LICENSE)
