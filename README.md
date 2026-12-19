# Site du club — Astro + Tailwind

1. Copier le dossier `images/` du site actuel dans `public/images/` (et `favicon.png` dans `public/`).
2. `npm install` puis `npm run dev` (http://localhost:4321) ; `npm run build` pour tester la production.
3. GitHub : Settings → Pages → Source = « GitHub Actions ». Chaque push sur `main` (et toutes les 30 min) déploie le site.

## Variables du dépôt
Settings → Secrets and variables → Actions → onglet Variables :
- `PREVIEW = true` : mode prévisualisation (noindex, adresse github.io). À ne pas définir en production.
- `ONESIGNAL_APP_ID` : application OneSignal de test (prévisualisation uniquement).

## Fonctionnement
- Données : Google Sheet lu au build (opensheet.elk.sh, secours Google). Mise à jour immédiate via Apps Script (déclencheur toutes les 5 min, jeton GH_TOKEN dans les propriétés du script).
- Score en direct, lives, admin, notifications : Worker Cloudflare `ytb-vbd`.
- Notifications : OneSignal. Les fichiers `public/OneSignalSDKWorker.js` et `public/OneSignalSDK.sw.js` doivent rester (anciens abonnés).
- Jeton GitHub Apps Script : à recréer chaque année (voir date dans l'agenda du bureau).