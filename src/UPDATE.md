# Mise à jour automatique — mode d'emploi pour l'agent

Site : explorateur de la présidentielle française 2027, entièrement en français. Une seule page autonome (`index.html`, à la racine) construite par `bash src/build.sh`.

## Fichiers (dans `src/`)
- `data_fr.js` — `C` : candidats {id,n,p,b,poll,line,facts,t:{thème:[mesures]}}. `THEMES`, `BLOCS`.
- `how_fr.js` — `HOW[id][thème][index]` (texte « Comment » : financement, voie juridique, calendrier) et `DELIVERY[id]={s,d}` (s ∈ Chiffré | Partiellement chiffré | Principes | Non chiffré).
- `src.js` — `SRC[id][thème]` (source par défaut du thème), `DSRC[id]`.
- `profile.js` — `PROFILE`, `QUESTIONS`, `POS[id][question]=[indexCatégorie,détail]`, `NEWS[id]=[[date,texte,url]]`, `POLLS` (moyennes).
- `upd_nov27.js` — couche de mise à jour appliquée après les fichiers ci-dessus (helpers `add()`, `news()`), plus `LATEST`, `SECOND`, `CERT`, `CONCERNS`, `UPDATED`, `OTHERS2`. Le plus simple : ajouter les nouveautés ici (ou dans un nouveau bloc daté à la fin de ce fichier).
- `app.js` (rendu), `template_fr.html` (CSS + en-tête + pied de page), `head.html`/`tail.html` (enveloppe).

## Conventions
- Mesure préfixée « ¤ » = nouveauté (étiquette « Nouveau »). À chaque mise à jour, retirer le « ¤ » des mesures de plus de ~2 semaines.
- Suffixe « @@https://… » = source propre à la mesure (le bouton « + »). Toute nouvelle mesure DOIT avoir sa source.
- Suffixe « § » = mesure reprise de 2022.
- Candidat retiré : `out:"date"`. Nouveau candidat : objet complet + HOW, DELIVERY, SRC, DSRC, PROFILE, POS (les 8 questions), NEWS ; `isNew:true`.
- Tout texte en français, phrases courtes, aucune opinion. Ne rien inventer : seulement ce qu'une source consultée dit. « Non précisé » si rien n'est publié.
- Mettre à jour `UPDATED`, la date du kicker et du pied de page dans `template_fr.html`, le panneau « Où en est la course » et le calendrier dans `app.js` (fonction `polls`).

## Sondages (important)
- `NOVP` (dans upd_nov27.js) : un sondage par ligne `[institut, date, url, {id:score}]`, première hypothèse publiée. Ajouter chaque nouveau sondage en tête, retirer ceux de plus de ~3 semaines (garder au moins 6 sondages). La moyenne `NOVAVG` se recalcule seule et alimente les cartes, le tableau de bord et la fiche de chaque candidat.
- Source pratique pour la première hypothèse de chaque institut : https://epocinfo.fr/ep2027.php (tableau « derniers sondages »), à recouper avec l'article de presse.
- `SECOND` : duels de second tour, les plus récents en premier.
- `POLLS` (moyenne France-Vote) ne sert plus qu'aux petits candidats : la mettre à jour si France-Vote est accessible.
- Les sondages sont la priorité de chaque mise à jour : le site ne doit jamais afficher de chiffres de plus d'une semaine si de plus récents existent.
