# Calculer le coût d’impression

[English](README.md) · [Nederlands](README.nl.md) · [Deutsch](README.de.md) · [Français](README.fr.md)

Calculez la masse de filament, l’énergie, le temps machine et les frais de préparation d’un lot FDM avec vos données.

## Exemple avec Node.js 24 sans dépendances externes

```sh
node cli.mjs example.json
```

Copiez les [données d’exemple](example.json) dans un fichier JSON et passez son chemin à la commande. Utilisez une seule devise. Les montants sont fictifs.

- Volume par pièce = 20 cm³ de coque + (100 − 20) × 25 % = 40 cm³

- Matière = (40 × 1,2 g/cm³ + 2 g de pertes) × 20 / 1 000 = 1,00

- Électricité = 2 h × 100 W × 0,30 / 1 000 = 0,06. Machine = 2 h × 1 par heure = 2,00.

- Deux pièces et une préparation = 2 × 3,06 + 4 = 10,12. Par pièce 10,12 / 2 = 5,06.

Utilisez le volume plein avant remplissage. Estimez la coque à partir des parois et des couches du haut et du bas. Ajoutez supports, bordure et purge en grammes. Utilisez la puissance moyenne mesurée et la durée par pièce. Ne comptez pas deux fois l’énergie dans le tarif machine.

Motifs, largeurs variables et frais partagés expliquent les écarts avec le trancheur. Temps et pertes sont proportionnels au nombre de pièces. Hors taxes, livraison, marge et travail non inclus dans la préparation. Aucune requête réseau.

## Tests en local

Après installation, lancez les tests à la racine du projet.

```sh
npm test
node cli.mjs example.json
```

## Origine et documentation

Développé par [OmniTechs](https://omnitechs.nl/fr) aux Pays-Bas. [Consulter le guide](https://omnitechs.nl/fr/prix-impression-3d)

[Versions](https://github.com/omnitechs/print-cost-notebook/releases) · [Contribuer](CONTRIBUTING.md) · [Citer ce logiciel](CITATION.cff) · [Licence MIT](LICENSE)
