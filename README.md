# Landing page — Devenir top 1 % en IA en 3 mois

Site statique (HTML/CSS/JS vanilla). Aucune dépendance externe, aucun build requis.
Ouvrir `index.html` directement dans un navigateur suffit pour le visualiser.

---

## Structure

```
top-1-ia/
├── index.html   — structure complète de la page (sections listées ci-dessous)
├── style.css    — design system + styles de chaque section
├── script.js    — interactions (nav, scroll reveal, compteurs, FAQ, formulaire)
└── README.md    — ce fichier
```

## Sections de la page

| Section | Ancre | Description |
|---------|-------|-------------|
| Navigation | — | Fixe, fond au scroll, menu mobile |
| Hero | `#hero` | Titre, sous-titre, CTA, compteurs animés |
| Problème | — | 3 cartes illustrant les douleurs typiques |
| Programme | `#programme` | 3 phases sur 90 jours (Fondations / Amplification / Maîtrise) |
| Résultats | `#resultats` | 4 métriques clés |
| Pour qui | — | 4 profils cibles |
| Témoignages | `#temoignages` | 3 avis fictifs à remplacer |
| FAQ | `#faq` | Accordéon, 5 questions |
| Inscription | `#inscription` | Formulaire prénom + email |
| Footer | — | Liens, copyright |

## Personnalisation rapide

**Changer les couleurs** : modifier les variables CSS dans `:root` (style.css, lignes 13-25).
Les deux couleurs principales sont `--accent` (violet) et `--accent-2` (cyan).

**Brancher le formulaire** : dans `script.js`, remplacer le bloc `form.addEventListener('submit'...)`
par un appel fetch vers votre endpoint (Mailchimp, ConvertKit, Brevo, etc.).

**Remplacer les témoignages** : éditer les trois blocs `.temoignage` dans `index.html`.
Changer les initiales dans `.temoignage__avatar` et les textes associés.

**Modifier le programme** : chaque phase est un bloc `.phase` dans `index.html`.
La structure est : tag de période, titre, description, liste de points clés.

## Déploiement

Le site est 100 % statique. Options de déploiement :

- **Netlify** : glisser-déposer le dossier sur netlify.com/drop
- **GitHub Pages** : pousser sur un repo public, activer Pages depuis les settings
- **Vercel** : `vercel --prod` depuis le dossier
- **Local** : ouvrir `index.html` dans un navigateur (ou `python3 -m http.server 8080`)
