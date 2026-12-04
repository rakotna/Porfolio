# Portfolio · Ezra Rakotoarimanga

Site personnel bilingue (FR/EN) : https://www.rakotna.me

**Stack :** React 18, TypeScript, Vite, Tailwind CSS. Déployé sur Vercel.

## Démarrer

```bash
npm install
cp .env.example .env.local   # puis renseigner VITE_WEB3FORMS_KEY
npm run dev
```

`npm run build` vérifie les types puis génère `dist/`.

## Structure

```
src/
  content/        textes et données (fr.ts, en.ts, profile.ts, types.ts)
  components/     Header, ContactForm, ProjectCard, SectionTitle, TerminalBar
  Portfolio.tsx   la page
public/           images, favicon, robots.txt, sitemap.xml
```

Pour modifier un texte, un projet ou une compétence : `src/content/fr.ts` et `src/content/en.ts`.
Les couleurs sont définies une seule fois dans `tailwind.config.js` (`canvas`, `accent`, `muted`…).

## Formulaire de contact

Le formulaire envoie via [Web3Forms](https://web3forms.com) quand `VITE_WEB3FORMS_KEY` est défini
(en local dans `.env.local`, en production dans les variables d'environnement Vercel).
Sans clé, il ouvre le client mail du visiteur.
