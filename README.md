# Print cost notebook

[English](README.md) · [Nederlands](README.nl.md) · [Deutsch](README.de.md) · [Français](README.fr.md)

Calculate filament mass, energy, machine time and setup cost for a batch of FDM parts using your own inputs.



## Run the worked example

Use Node.js 24. No external dependencies.

```sh
node cli.mjs example.json
```

Copy [the example inputs](example.json) to a JSON file and pass its path to the command. Prices must use one currency. These are illustrative values only.

| Per part unless noted | Calculation | Result |
|---|---|---|
| Deposited volume | 20 cm³ shell + (100 − 20) × 25% | 40 cm³ |
| Material | (40 × 1.2 g/cm³ + 2 g waste) × 20 / 1,000 | 1.00 |
| Electricity | 2 h × 100 W × 0.30 / 1,000 | 0.06 |
| Machine | 2 h × 1 per hour | 2.00 |
| Two parts plus one setup | 2 × 3.06 + 4 | 10.12 |
| Unit cost | 10.12 / 2 | 5.06 |

## How to choose inputs

Use the solid volume before infill. Estimate skin volume from walls, top and bottom layers. Enter support, brim and purge losses in extra grams. Use average measured power and per-part time. Avoid counting energy twice in your machine rate.

**Why does my slicer disagree?** Patterns, variable extrusion widths and shared batch overhead change consumption. This model assumes linear time and waste per part. It excludes tax, shipping, margins and any labour you have not included in setup. It makes no network requests.

## Test locally

Run from the repository root after installing the dependencies above.

```sh
npm test
node cli.mjs example.json
```

## Source and further reading

Built by [OmniTechs](https://omnitechs.nl/) in the Netherlands. [Read the workshop guide on what affects printing costs](https://omnitechs.nl/en/3d-printing-cost).

[Download a release](https://github.com/omnitechs/print-cost-notebook/releases) · [Contribute](CONTRIBUTING.md) · [Cite this software](CITATION.cff) · [MIT license](LICENSE)
