# Portfolio · Ezra Rakotoarimanga

Site personnel bilingue (FR/EN) : https://www.rakotna.me

**Stack :** React 18, TypeScript, Vite, Tailwind CSS. Déployé sur Vercel.

## Démarrer

```bash
npm install
npm run dev        # front seul
vercel dev         # front + api/contact (voir plus bas)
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

Le formulaire appelle `api/contact.ts`, une fonction serverless Vercel qui envoie l'email via
[Resend](https://resend.com) depuis `contact@rakotna.me` (domaine vérifié par SPF et DKIM), avec
l'adresse du visiteur en `Reply-To`.

Variable à définir dans Vercel : `RESEND_API_KEY` (`CONTACT_TO` et `CONTACT_FROM` sont facultatifs, voir `.env.example`).
Pour tester en local avec la fonction : `vercel env pull .env.local` puis `vercel dev`
(`npm run dev` ne sert que le front).
