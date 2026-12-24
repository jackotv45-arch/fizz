# Fizz — projet React

Site Fizz recréé à partir de l’archive fournie. Les pages, ressources visuelles et animations d’origine sont conservées. Les badges promotionnels Framer ont été retirés.

## Démarrage

Installer Node.js 20.19 ou 22.12 ou plus récent, puis ouvrir un terminal dans ce dossier.

```sh
npm install
npm run dev
```

Ouvrir l’adresse affichée dans le terminal.

## Version de production

```sh
npm run build
npm run preview
```

Le dossier `dist` contient la version à déployer. La configuration Vercel fournie active les URL propres.

## Organisation

- `src/FizzExperience.jsx` et `src/main.jsx` démarrent les pages dans React.
- `src/pages/` contient le contenu pré-rendu et les données d’animation de chaque page.
- `public/_external/` contient les images, polices et modules d’animation d’origine.
- `bottles/` contient les points d’entrée des fiches produit.

Les animations sont exécutées par les modules React compilés d’origine. Les modifier en profondeur demande d’intervenir dans ces modules. Les images absentes ou vides dans l’archive ont été récupérées depuis leurs adresses d’origine lorsqu’elles étaient référencées.
