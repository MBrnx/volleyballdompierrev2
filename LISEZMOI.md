# Modifications du site – FRL - Volley Ball Dompierre sur Helpe

Valable pour `volleyballdompierrev2` (test) puis `volleyballdompierre.fr` (prod) : même code.

## 1. Appliquer (2 minutes)

1. Faites un commit (ou une branche) avant, pour pouvoir annuler.
2. Dézippez ce dossier n'importe où, par exemple `~/Downloads/modifs-site-volley`.
3. Dans un terminal, placez-vous à la **racine du projet Astro** (le dossier qui contient `package.json` et `src/`), puis lancez :

   ```
   python3 ~/Downloads/modifs-site-volley/appliquer_modifications.py
   ```

   Le script :
   - copie les fichiers nouveaux ou remplacés : `noms.ts`, `ufolep.ts`, `partenaires.ts`, `teams.ts` (remplacé en entier), `histoire.astro`, `_partenaires.astro` ;
   - applique 77 modifications « ancien texte → nouveau texte » dans les fichiers existants ;
   - remplace partout : le nom du club (« FRL - Volley Ball Dompierre sur Helpe »), « Sénior » → « Senior », « Salle François Rivart » → « Salle polyvalente ».

   Il affiche `NON TROUVÉ` si un texte à modifier a changé dans votre dépôt : dans ce cas, la modification est à reprendre à la main (voir `modifications.txt`). Il peut être relancé sans risque.

## 2. À faire ensuite

1. **Logos** : copiez les fichiers du zip des logos dans `public/images/logo/` en les renommant (SVG et PNG) :
   - `Logo_Couleur_FondClair_V1…` → `logo-clair`
   - `Logo_Couleur_FondSombre_V1…` → `logo-sombre`
   - `Logo_Blanc_V1…` → `logo-blanc`
   - `Avatar_Clair_V1…` → `avatar-clair`
   - `Avatar_Sombre_V1…` → `avatar-sombre`
2. `npm install` (ajoute la police Archivo), puis `npm run icons` (icônes d'installation à partir de l'avatar).
   Redimensionnez aussi `avatar-clair.png` en 64×64 vers `public/favicon.png`.
3. **Photos d'affiche** : déposez-les dans `public/images/affiche/` (au moins 1080 px de large, idéalement 1080×1920).
4. `npm run build` pour vérifier, puis push sur la branche de test.
5. Photos des Poussins et du Baby Volley : changer le champ `img` dans `JEUNES` (`src/data/teams.ts`) quand vous les aurez.

## 3. Classements UFOLEP

Les classements Excellence F/M, Promotion Excellence M, Honneur F/M viennent du site UFOLEP à chaque build (toutes les 30 min).
Si la lecture échoue, le site utilise l'onglet du Google Sheet et un avertissement apparaît dans GitHub Actions
(Actions → dernier déploiement → Annotations). Les codes utilisés sont EXM, EXF, PEXM, HONM et DHF
(modifiables dans `src/lib/ufolep.ts`).

## 4. Pas dans ce paquet

- Le « from » des notifications (il manque la capture et le code du Worker).
- Le code admin à 8 chiffres : il se change dans le Worker.
- Les corrections de données du Google Sheet (noms, doublons, classement Avesnois, événements).
