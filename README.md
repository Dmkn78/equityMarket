# Equity Arcade 🕯️

Réviser **Equity markets & trading strategies** (CY Tech, B. Boulu-Reshef, chapitres 2, 3 et 4) en jouant.
Le contenu vient des slides et des fiches *Visual Active Recall* ; le chapitre 4 s’arrête avant le CAPM (blocs A–D).

## Les jeux

| Catégorie | Jeux |
|---|---|
| ⚡ Point de départ | **Run du jour** : 12 questions mixées, points faibles en priorité |
| Mémoriser | **Flashcards** (répétition espacée), **Memory Match**, **Vrai ou Faux Express** (60 s) |
| Comprendre | **Quiz Combo**, **Survie** (3 vies), **Remets dans l’ordre**, **Trie-moi ça**, **Mes erreurs** |
| Analyse technique (ch. 3) | **Chasse aux chandeliers**, **Dessine la bougie** (O/H/L/C), **Fractale 4 barres**, **Divergences** |
| Calcul | **Calcul mental** : TERP, σ portefeuille, leverage/ROE, Gordon, P/E forward, DDM 2 étapes… (chiffres aléatoires) |
| Exam | **Mode Exam** : question ouverte en 4 min, puis auto-correction par points clés |

XP, niveaux, combos (×2, ×3, ×4), série de jours, objectif quotidien, records. La progression est stockée dans le navigateur (`localStorage`).
Raccourcis : `1`–`4` pour répondre, `←`/`→` pour vrai/faux, `Espace` pour retourner une carte, `Entrée` pour continuer.

## Lancer en local

```bash
npm install
npm run dev
```

| Script | Rôle |
|---|---|
| `npm run build` | Build de prod dans `dist/` (site statique) |
| `npm run build:single` | Un seul fichier `dist-single/index.html` à télécharger et ouvrir hors ligne |
| `npm run check:content` | Vérifie les banques de questions (ids, nombre de choix, longueurs…) |
| `npm run lint` | oxlint |

## Mise en ligne

Le workflow `.github/workflows/deploy.yml` vérifie le contenu, build et déploie le site sur **GitHub Pages** à chaque push sur `main`.

À faire une seule fois : *Settings → Pages → Build and deployment → Source : **GitHub Actions***, puis relancer le workflow (*Actions → Deploy to GitHub Pages → Run workflow*) si le premier passage a échoué faute de Pages activé. Le site est alors servi à `https://dmkn78.github.io/equityMarket/`.

Alternative : Vercel ou Netlify (commande `npm run build`, dossier `dist`). Le routage par hash ne demande aucune règle de réécriture.

## Structure

```
src/
  content/        banques de questions (types.ts, ch2.ts, ch3.ts, ch4.ts) + agrégation
  games/
    engine/       moteur générique de questions (QCM, vrai/faux, numérique), session, score
    candles/      modèle OHLC, graphique SVG, figures, fractale, divergences, atelier bougie
    drills/       générateurs d’exercices de calcul
    flashcards/ match/ sequence/ classify/ exam/
    modes.tsx     modes construits sur le moteur (quiz, survie, run du jour…)
    registry.ts   liste des jeux affichés sur l’accueil
  lib/            hasard, répétition espacée (Leitner), niveaux, sons, confettis
  store/          progression (zustand + persist)
  pages/          Accueil, Play
```

Ajouter une question = ajouter un objet dans `src/content/chX.ts` (format documenté dans `types.ts`), puis `npm run check:content`.
