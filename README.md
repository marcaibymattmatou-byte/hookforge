# ⚒️ HookForge

**Générateur d'accroches pour Reels, TikTok & Shorts — gratuit, sans compte, 100% dans le navigateur.**

**Hook generator for Reels, TikTok & Shorts — free, no account, 100% in your browser.**

> 🇫🇷 Version française ci-dessous. 🇬🇧 English version below.

---

## 🇫🇷 Français

### Le problème
Tu passes 20 minutes à trouver les 3 premières secondes de ta vidéo. Sans bonne accroche, les gens scrollent.

### La solution
HookForge te donne **10 accroches à copier** en 3 secondes. Tu tapes ton sujet, tu choisis ton ton, tu copies ta préférée.

### Démo
Ouvre `index.html` dans ton navigateur, ou utilise GitHub Pages :
**https://marcaibymattmatou-byte.github.io/hookforge/**

*(Le lien Pages s'active après la publication du dépôt — voir “Déploiement” plus bas)*

### Fonctionnalités
- 10 accroches générées à chaque fois, en français ou en anglais
- 6 tons : Direct, Curieux, Drôle, Choc, Storytelling, Question
- 9 niches : Créateurs, Business, Fitness, Cuisine, Voyage, Éducation, Gaming, Beauté, Général
- Copier une accroche en 1 clic, tout copier, exporter en `.txt`
- Favoris sauvegardés localement
- Bouton “Surprends-moi” avec des sujets d'exemple
- Compteur de caractères pour chaque accroche
- Aucune donnée envoyée, aucun compte, aucune pub

### Utilisation
1. Ouvre la démo.
2. Écris ton sujet, par exemple : `le montage vidéo`
3. Choisis ta niche et ton ton.
4. Clique sur **Générer 10 accroches**.
5. Clique sur une accroche pour la copier, colle-la au début de ta vidéo.

Exemple :
> Sujet : `le montage vidéo` + Ton : Curieux
> → “Personne ne te dit la vérité sur le montage vidéo...”

### Installation locale
Aucune installation. C'est du HTML / CSS / JS pur, sans build, sans dépendance.

```bash
# Option 1 : ouvrir le fichier
open index.html

# Option 2 : petit serveur local
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

### Structure
```
hookforge/
├── index.html   # Page principale
├── styles.css   # Design
├── app.js       # Logique : modèles FR/EN, copie, favoris, export
├── README.md    # Ce fichier (FR + EN)
└── LICENSE      # MIT
```

### Testé comment ?
- Test manuel sur Chrome et Firefox, mobile et desktop.
- Vérifié : génération avec sujet vide → message d'erreur clair.
- Vérifié : copier 1 accroche, tout copier, exporter `.txt`, favoris persistants après rechargement.
- Vérifié : bascule FR / EN sans rechargement.

### Ce que HookForge ne promet pas
Pas de vues garanties, pas d'argent facile. Une bonne accroche aide à retenir l'attention, elle ne remplace pas une vidéo utile. Teste 3 accroches différentes sur le même sujet et garde celle qui marche le mieux pour toi.

### Déploiement GitHub Pages
1. Publie ce dépôt en public.
2. Dans GitHub : Settings → Pages → Source : `Deploy from a branch` → Branch : `main` → `/ (root)`.
3. Attends 1 minute, ta démo est en ligne.

### Contribuer
Les idées sont bienvenues. Ouvre une Issue ou une Pull Request. Garde le code simple, sans dépendance, et en FR + EN.

### Licence
MIT — voir `LICENSE`. Libre à utiliser, modifier et partager, même commercialement, en gardant la licence.

---

## 🇬🇧 English

### The problem
You spend 20 minutes finding the first 3 seconds of your video. Without a good hook, people scroll past.

### The solution
HookForge gives you **10 hooks to copy** in 3 seconds. Type your topic, pick a tone, copy your favourite.

### Demo
Open `index.html` in your browser, or use GitHub Pages:
**https://marcaibymattmatou-byte.github.io/hookforge/**

*(The Pages link activates after the repo is published — see “Deploy” below)*

### Features
- 10 hooks generated each time, in French or English
- 6 tones: Direct, Curious, Funny, Shock, Storytelling, Question
- 9 niches: Creators, Business, Fitness, Food, Travel, Education, Gaming, Beauty, General
- Copy one hook in 1 click, copy all, export as `.txt`
- Favourites saved locally
- “Surprise me” button with example topics
- Character count for each hook
- No data sent, no account, no ads

### How to use
1. Open the demo.
2. Write your topic, for example: `video editing`
3. Pick your niche and tone.
4. Click **Generate 10 hooks**.
5. Click a hook to copy it, paste it at the start of your video.

Example:
> Topic: `video editing` + Tone: Curious
> → “Nobody tells you the truth about video editing...”

### Local setup
No setup. Pure HTML / CSS / JS, no build, no dependency.

```bash
# Option 1: open the file
open index.html

# Option 2: small local server
python3 -m http.server 8000
# then open http://localhost:8000
```

### Structure
```
hookforge/
├── index.html   # Main page
├── styles.css   # Design
├── app.js       # Logic: FR/EN templates, copy, favourites, export
├── README.md    # This file (FR + EN)
└── LICENSE      # MIT
```

### How it was tested
- Manual test on Chrome and Firefox, mobile and desktop.
- Checked: empty topic → clear error message.
- Checked: copy one hook, copy all, export `.txt`, favourites persist after reload.
- Checked: FR / EN switch without reload.

### What HookForge does not promise
No guaranteed views, no easy money. A good hook helps hold attention, it does not replace a useful video. Test 3 different hooks on the same topic and keep the one that works best for you.

### Deploy on GitHub Pages
1. Publish this repo as public.
2. In GitHub: Settings → Pages → Source: `Deploy from a branch` → Branch: `main` → `/ (root)`.
3. Wait 1 minute, your demo is live.

### Contributing
Ideas are welcome. Open an Issue or a Pull Request. Keep the code simple, dependency-free, and in FR + EN.

### Licence / License
MIT — see `LICENSE`. Free to use, modify and share, even commercially, keeping the licence.

---

Fait pour les créateurs, par un créateur. / Made for creators, by a creator.
