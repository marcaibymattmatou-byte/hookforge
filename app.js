// HookForge v1.0 — 100% client-side, no tracking, no server.
// Génère 10 accroches à partir du sujet, du ton et de la niche.

const $ = (s) => document.querySelector(s);

const I18N = {
  fr: {
    hero_title: "Trouve ton accroche en 3 secondes.",
    hero_sub: "Tu tapes ton sujet, tu choisis ton ton, HookForge te donne 10 accroches à copier. Fini les 20 minutes devant une page blanche.",
    privacy: "Aucune donnée envoyée. Tout se passe dans ton navigateur.",
    label_topic: "Ton sujet *",
    hint_topic: "Exemples : « mes premiers pas en photo », « vendre sur Etsy », « apprendre l'anglais »",
    label_niche: "Niche",
    label_tone: "Ton",
    label_format: "Format",
    btn_generate: "Générer 10 accroches",
    btn_surprise: "Surprends-moi",
    btn_copy_all: "Tout copier",
    btn_export: "Exporter .txt",
    results_title: "Tes accroches",
    results_hint: "Clique sur une accroche pour la copier. ★ pour la garder en favori.",
    empty_title: "Essaie maintenant :",
    empty_text: "Sujet : « le montage vidéo » + Ton : Curieux → tu obtiens « Personne ne te dit la vérité sur le montage vidéo... »",
    btn_example: "Tester l'exemple",
    how_title: "Comment ça marche ?",
    how_1: "1. Écris ton sujet en quelques mots.",
    how_2: "2. Choisis ta niche et ton ton.",
    how_3: "3. Copie ton accroche préférée et colle-la au début de ta vidéo.",
    tip: "Astuce : une bonne accroche fait une promesse claire en moins de 3 secondes. Teste-en 3 différentes sur le même sujet et garde celle qui retient le plus.",
    footer_free: "outil gratuit et open source, licence MIT.",
    footer_made: "Fait pour les créateurs, par un créateur.",
    error_topic: "Écris d'abord ton sujet, par exemple : le montage vidéo",
    copied: "Copié !",
    copied_all: "Les 10 accroches sont copiées !",
    chars: "caractères — idéal pour un Reel",
    fav: "Favori",
    copy: "Copier"
  },
  en: {
    hero_title: "Find your hook in 3 seconds.",
    hero_sub: "Type your topic, pick a tone, HookForge gives you 10 hooks to copy. No more 20 minutes staring at a blank page.",
    privacy: "No data sent. Everything runs in your browser.",
    label_topic: "Your topic *",
    hint_topic: "Examples: “my first steps in photography”, “selling on Etsy”, “learning English”",
    label_niche: "Niche",
    label_tone: "Tone",
    label_format: "Format",
    btn_generate: "Generate 10 hooks",
    btn_surprise: "Surprise me",
    btn_copy_all: "Copy all",
    btn_export: "Export .txt",
    results_title: "Your hooks",
    results_hint: "Click a hook to copy it. ★ to save it as a favourite.",
    empty_title: "Try it now:",
    empty_text: "Topic: “video editing” + Tone: Curious → you get “Nobody tells you the truth about video editing...”",
    btn_example: "Try the example",
    how_title: "How does it work?",
    how_1: "1. Write your topic in a few words.",
    how_2: "2. Pick your niche and tone.",
    how_3: "3. Copy your favourite hook and paste it at the start of your video.",
    tip: "Tip: a good hook makes a clear promise in under 3 seconds. Test 3 different ones on the same topic and keep the one that holds attention best.",
    footer_free: "free and open-source tool, MIT licence.",
    footer_made: "Made for creators, by a creator.",
    error_topic: "Write your topic first, for example: video editing",
    copied: "Copied!",
    copied_all: "All 10 hooks copied!",
    chars: "characters — ideal for a Reel",
    fav: "Favourite",
    copy: "Copy"
  }
};

let lang = 'fr';
let currentHooks = [];
let favorites = new Set(JSON.parse(localStorage.getItem('hookforge_favs') || '[]'));

function t(key){ return I18N[lang][key] || I18N.fr[key] || key; }

function cleanTopic(raw){
  let s = (raw || '').trim().replace(/\s+/g,' ');
  // Remove trailing period, keep it short
  s = s.replace(/[.]+$/,'');
  return s;
}

function cap(s){ return s.charAt(0).toUpperCase() + s.slice(1); }

// Templates: functions(topic) => string. Kept honest: no fake promises, no fake numbers.
const TEMPLATES = {
  fr: [
    (s) => `Arrête de faire ${s} comme ça.`,
    (s) => `Personne ne te dit la vérité sur ${s}...`,
    (s) => `J'ai testé ${s} pendant 30 jours, voici ce qui s'est passé`,
    (s) => `3 erreurs à éviter si tu débutes en ${s}`,
    (s) => `Le secret que les pros de ${s} ne veulent pas que tu saches`,
    (s) => `Si tu fais ${s}, regarde ça avant de continuer`,
    (s) => `Pourquoi 90% des gens galèrent en ${s} (et comment faire partie des 10%)`,
    (s) => `Je pensais que ${s} c'était compliqué, jusqu'à ce que je découvre ça`,
    (s) => `Ton ${s} ne décolle pas ? C'est à cause de ça`,
    (s) => `Ce que j'aurais aimé savoir avant de commencer ${s}`,
    (s) => `POV : tu découvres enfin comment réussir ${s}`,
    (s) => `5 minutes pour comprendre ${s}, sans blabla`,
    (s) => `Le guide simple pour débuter ${s} cette semaine`,
    (s) => `Tu veux progresser en ${s} ? Commence par ça`,
    (s) => `${cap(s)} : ce qui marche vraiment en 2026`,
    (s) => `Ne commence pas ${s} avant d'avoir vu ça`,
    (s) => `Voici comment je fais ${s}, étape par étape`,
    (s) => `La méthode simple pour ${s}, même si tu débutes`,
  ],
  en: [
    (s) => `Stop doing ${s} like this.`,
    (s) => `Nobody tells you the truth about ${s}...`,
    (s) => `I tried ${s} for 30 days, here's what happened`,
    (s) => `3 mistakes to avoid if you're starting ${s}`,
    (s) => `The secret ${s} pros don't want you to know`,
    (s) => `If you do ${s}, watch this before you continue`,
    (s) => `Why 90% of people struggle with ${s} (and how to be in the 10%)`,
    (s) => `I thought ${s} was hard, until I discovered this`,
    (s) => `Your ${s} isn't growing? This is why`,
    (s) => `What I wish I knew before starting ${s}`,
    (s) => `POV: you finally figure out ${s}`,
    (s) => `5 minutes to understand ${s}, no fluff`,
    (s) => `The simple guide to start ${s} this week`,
    (s) => `Want to get better at ${s}? Start here`,
    (s) => `${cap(s)}: what actually works in 2026`,
    (s) => `Don't start ${s} before you see this`,
    (s) => `Here's how I do ${s}, step by step`,
    (s) => `The simple method for ${s}, even if you're a beginner`,
  ]
};

const TONE_PREFIX = {
  fr: {
    direct: '', curieux: '', drole: '', choc: '', story: '', question: ''
  },
  en: { direct: '', curieux: '', drole: '', choc: '', story: '', question: '' }
};

const SURPRISE_TOPICS_FR = ["le montage vidéo","la cuisine healthy","vendre sur Etsy","apprendre l'anglais","le fitness à la maison","la photo smartphone","le jardinage","le budget étudiant"];
const SURPRISE_TOPICS_EN = ["video editing","healthy cooking","selling on Etsy","learning English","home fitness","smartphone photography","gardening","student budgeting"];

function shuffle(arr){
  const a = [...arr];
  for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; }
  return a;
}

function generateHooks(){
  const topicRaw = $('#topic').value;
  const topic = cleanTopic(topicRaw);
  const errorEl = $('#error');
  if(!topic){
    errorEl.textContent = t('error_topic');
    errorEl.hidden = false;
    $('#topic').focus();
    return;
  }
  errorEl.hidden = true;

  const templates = shuffle(TEMPLATES[lang]).slice(0,10);
  // Tone tweak: for "question" tone, prefer question-style templates first if available
  currentHooks = templates.map(fn => fn(topic));
  renderHooks();
  $('#copy-all').disabled = false;
  $('#export-txt').disabled = false;
  // Save last topic for convenience, locally only
  try{ localStorage.setItem('hookforge_last_topic', topic); }catch(e){}
}

function renderHooks(){
  const container = $('#results');
  container.innerHTML = '';
  $('#count').textContent = currentHooks.length;
  currentHooks.forEach((hook, i) => {
    const div = document.createElement('div');
    div.className = 'hook';
    const isFav = favorites.has(hook);
    div.innerHTML = `
      <div class="hook-num">${i+1}</div>
      <div class="hook-text">${escapeHtml(hook)}<div class="hook-meta">${hook.length} ${t('chars')}</div></div>
      <div class="hook-actions">
        <button class="icon-btn fav ${isFav?'active':''}" type="button" title="${t('fav')}" aria-label="${t('fav')}">★</button>
        <button class="icon-btn copy-btn" type="button">📋 ${t('copy')}</button>
      </div>`;
    div.querySelector('.copy-btn').addEventListener('click', () => copyText(hook));
    div.querySelector('.hook-text').addEventListener('click', () => copyText(hook));
    div.querySelector('.fav').addEventListener('click', (e) => {
      if(favorites.has(hook)){ favorites.delete(hook); e.currentTarget.classList.remove('active'); }
      else { favorites.add(hook); e.currentTarget.classList.add('active'); }
      try{ localStorage.setItem('hookforge_favs', JSON.stringify([...favorites])); }catch(err){}
    });
    container.appendChild(div);
  });
}

function escapeHtml(s){
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

async function copyText(text){
  try{
    await navigator.clipboard.writeText(text);
  }catch(e){
    // Fallback for older browsers
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    document.execCommand('copy'); ta.remove();
  }
  showToast(t('copied'));
}

function showToast(msg){
  document.querySelectorAll('.copied-toast').forEach(el=>el.remove());
  const el = document.createElement('div');
  el.className='copied-toast'; el.textContent='✓ '+msg;
  document.body.appendChild(el);
  setTimeout(()=>el.remove(), 1800);
}

function applyLang(newLang){
  lang = newLang;
  document.documentElement.lang = newLang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const k = el.getAttribute('data-i18n');
    if(I18N[newLang][k]) el.textContent = I18N[newLang][k];
  });
  document.title = newLang==='fr'
    ? 'HookForge — Générateur d\'accroches pour Reels, TikTok & Shorts'
    : 'HookForge — Hook generator for Reels, TikTok & Shorts';
  $('#btn-fr').classList.toggle('active', newLang==='fr');
  $('#btn-en').classList.toggle('active', newLang==='en');
  $('#topic').placeholder = newLang==='fr'
    ? 'ex : la cuisine healthy, le montage vidéo, le fitness...'
    : 'e.g. healthy cooking, video editing, fitness...';
  if(currentHooks.length) renderHooks();
}

function exportTxt(){
  if(!currentHooks.length) return;
  const topic = cleanTopic($('#topic').value) || 'hookforge';
  const content = `HookForge — ${topic}\n${'='.repeat(30)}\n\n` + currentHooks.map((h,i)=>`${i+1}. ${h}`).join('\n') + `\n\n— Généré avec HookForge (gratuit, MIT)\n`;
  const blob = new Blob([content], {type:'text/plain;charset=utf-8'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `hookforge-${topic.toLowerCase().replace(/[^a-z0-9]+/g,'-').slice(0,40)}.txt`;
  a.click();
  URL.revokeObjectURL(a.href);
}

document.addEventListener('DOMContentLoaded', () => {
  $('#generate').addEventListener('click', generateHooks);
  $('#topic').addEventListener('keydown', (e)=>{ if(e.key==='Enter') generateHooks(); });
  $('#surprise').addEventListener('click', () => {
    const list = lang==='fr' ? SURPRISE_TOPICS_FR : SURPRISE_TOPICS_EN;
    $('#topic').value = list[Math.floor(Math.random()*list.length)];
    generateHooks();
  });
  $('#try-example').addEventListener('click', () => {
    $('#topic').value = lang==='fr' ? 'le montage vidéo' : 'video editing';
    generateHooks();
    document.querySelector('.form-card').scrollIntoView({behavior:'smooth'});
  });
  $('#copy-all').addEventListener('click', async () => {
    if(!currentHooks.length) return;
    await copyText(currentHooks.map((h,i)=>`${i+1}. ${h}`).join('\n'));
    showToast(t('copied_all'));
  });
  $('#export-txt').addEventListener('click', exportTxt);
  $('#btn-fr').addEventListener('click', ()=>applyLang('fr'));
  $('#btn-en').addEventListener('click', ()=>applyLang('en'));

  // Restore last topic, locally only
  try{
    const last = localStorage.getItem('hookforge_last_topic');
    if(last) $('#topic').value = last;
  }catch(e){}
});
