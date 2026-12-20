# Printkosten berekenen

[English](README.md) · [Nederlands](README.nl.md) · [Deutsch](README.de.md) · [Français](README.fr.md)

Bereken filamentmassa, energie, machinetijd en instelkosten voor een serie FDM-onderdelen met je eigen gegevens.

## Rekenvoorbeeld met Node.js 24 zonder extra pakketten

```sh
node cli.mjs example.json
```

Kopieer [de voorbeeldwaarden](example.json) naar een JSON-bestand en geef het pad mee. Gebruik één valuta. De bedragen zijn fictief.

- Volume per stuk = 20 cm³ buitenwand + (100 − 20) × 25% = 40 cm³

- Materiaal = (40 × 1,2 g/cm³ + 2 g verlies) × 20 / 1.000 = 1,00

- Stroom = 2 h × 100 W × 0,30 / 1.000 = 0,06. Machine = 2 h × 1 per uur = 2,00.

- Twee stuks en één keer instellen = 2 × 3,06 + 4 = 10,12. Per stuk 10,12 / 2 = 5,06.

Gebruik het volle volume vóór de vulling. Schat de schil uit wanden, boven- en onderlagen. Tel steunmateriaal, rand en spoelverlies in gram mee. Gebruik gemeten gemiddeld vermogen en tijd per stuk. Tel energie niet dubbel in het machinetarief.

Vulpatroon, lijnbreedtes en gedeelde kosten verklaren verschillen met de slicer. Tijd en verlies schalen lineair. Exclusief belastingen, verzending, marge en arbeid buiten de instelkosten. Geen netwerkverkeer.

## Lokaal testen

Voer na de installatie deze opdrachten uit in de hoofdmap van het project.

```sh
npm test
node cli.mjs example.json
```

## Herkomst en documentatie

Ontwikkeld door [OmniTechs](https://omnitechs.nl/) in Nederland. [Lees de handleiding](https://omnitechs.nl/3d-print-kosten)

[Versies](https://github.com/omnitechs/print-cost-notebook/releases) · [Bijdragen](CONTRIBUTING.md) · [Citeren](CITATION.cff) · [MIT-licentie](LICENSE)
