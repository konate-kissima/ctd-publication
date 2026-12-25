# Animations C'est Ton Dû

Trois animations verticales (1080x1920, 30 images/s, 3 secondes) à fond transparent, à poser sur une vidéo.

| Animation | Réglages (dans `src/Root.tsx`) |
|---|---|
| `Compteur` : 8 € vers 80 €, avec rebond | `de`, `a` |
| `Tampon` : MAJORÉ, avec secousse | `texte`, `taille` |
| `CompteARebours` : 45 jours vers 0 jour | `jours` |

Les fichiers WebM prêts à l'emploi sont dans `rendus/`.

## Refaire les fichiers

Il faut Node 22. Dans ce dossier :

```bash
npm install
npm run studio   # voir et régler les animations
npm run webm     # refait rendus/*.webm
npm run prores   # crée out/*.mov (ProRes 4444, pour le montage sur Mac)
```

Les couleurs et la police (Montserrat, licence libre OFL) sont dans `src/style.tsx`.
Remotion est gratuit pour un usage individuel : https://remotion.dev/license
