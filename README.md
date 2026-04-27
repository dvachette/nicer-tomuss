# nicer-tomuss

![Vue 3](https://img.shields.io/badge/Vue-3-42b883?logo=vue.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-latest-646cff?logo=vite&logoColor=white)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-ff6600?logo=firefox&logoColor=white)
![Firefox](https://img.shields.io/badge/Firefox-first-ff7139?logo=firefox&logoColor=white)
![Status](https://img.shields.io/badge/status-en_cours-orange)

Extension navigateur qui remplace l'interface d'affichage des notes de [Tomuss](https://tomuss.univ-lyon1.fr), la plateforme universitaire de l'Université Claude Bernard Lyon 1.

## Stack

- **Vue 3** + **TypeScript** + **Vite**
- **Manifest V3** (WebExtensions API)
- Firefox-first

## Lancer en développement

```bash
npm install
npm run dev
```

Charger l'extension dans Firefox :

1. Ouvrir `about:debugging`
2. Cliquer sur **Ce Firefox**
3. **Charger un module complémentaire temporaire**
4. Sélectionner le fichier `manifest.json` dans le dossier `dist/`

## Build

```bash
npm run build
```

## Contribution

Projet solo pour l'instant. Les issues et PR sont les bienvenues.
