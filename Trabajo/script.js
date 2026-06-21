const screens = document.querySelectorAll('.screen');
let navigating = false;
function goTo(id) {
  const target = document.getElementById(id);
  if (!target || navigating) return;
  navigating = true;
  document.body.classList.add('space-travel');
  setTimeout(() => {
    screens.forEach(s => s.classList.remove('active'));
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (id === 'rose') startRose();
    if (id === 'constellation') startConstellation();
    if (id === 'heart') startHeartSurprise();
  }, 520);
  setTimeout(() => {
    document.body.classList.remove('space-travel');
    navigating = false;
  }, 1250);
}

function bindNavigation() {
  document.querySelectorAll('[data-next]').forEach(btn => {
    const next = btn.dataset.next;
    const handler = (e) => {
      e.preventDefault();
      e.stopPropagation();
      goTo(next);
    };
    btn.addEventListener('click', handler);
    btn.addEventListener('touchend', handler, { passive: false });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const active = document.querySelector('.screen.active');
      const btn = active?.querySelector('[data-next]:not(.hidden)');
      if (btn) goTo(btn.dataset.next);
    }
  });
}
bindNavigation();

let roseStarted = false;
function startRose() {
  if (roseStarted) return;
  roseStarted = true;
  const rose = document.querySelector('#rose .rose-content');
  rose.classList.add('rose');
  rose.classList.add('show-message');
  setTimeout(() => {
    document.getElementById('princeQuote').classList.remove('hidden');
    document.getElementById('petalButtons').classList.remove('hidden');
    document.getElementById('petalChoicePanel').classList.remove('hidden');
    document.getElementById('petalPhrase').textContent = 'Ahora sí: toca un pétalo o una palabra.';
    rose.classList.add('ready');
  }, 9000);
}

const touchedPetals = new Set();
function revealPetal(el) {
  const rose = document.querySelector('#rose .rose-content');
  if (!rose.classList.contains('ready')) return;

  const word = el.dataset.word || '';
  const phrase = el.dataset.phrase || '';
  let index = Number(el.dataset.index);
  if (Number.isNaN(index)) {
    const cls = [...el.classList].find(c => /^p\d+$/.test(c));
    index = cls ? Number(cls.slice(1)) - 1 : 0;
  }

  const zone = document.querySelector(`.petal-zone.zone-${index + 1}`);
  const choice = document.querySelector(`.petal-choice[data-index="${index}"]`);
  const roseWord = document.querySelector(`.rose-word[data-index="${index}"]`);
  const drawnPetal = document.querySelector(`.interactive-petal.p${index + 1}`);
  [zone, choice, roseWord, drawnPetal].forEach(item => { if (item) item.classList.add('used'); });

  const phraseBox = document.getElementById('petalPhrase');
  phraseBox.innerHTML = `<strong>${word}</strong><br>${phrase}`;
  phraseBox.classList.remove('phrase-pop');
  void phraseBox.offsetWidth;
  phraseBox.classList.add('phrase-pop');

  touchedPetals.add(index);
  if (touchedPetals.size >= 5) {
    document.getElementById('roseNext').classList.remove('hidden');
    rose.classList.add('secret-unlocked');
  }
}

function bindPetals() {
  document.querySelectorAll('.petal-zone, .petal-choice, .rose-word, .interactive-petal').forEach(el => {
    const handler = (e) => {
      e.preventDefault();
      e.stopPropagation();
      revealPetal(el);
    };
    el.addEventListener('click', handler);
    el.addEventListener('touchend', handler, { passive: false });
  });
}
bindPetals();

const moonPhrases = [
  'Algunas noches tienen luna.',
  'Otras tienen algo más bonito.',
  'Creo que por eso hoy la luna no se ve tan impresionante.',
  'Tiene competencia.'
];
let moonIndex = 0;
document.getElementById('moonBall').addEventListener('click', () => {
  document.getElementById('moonPhrase').textContent = moonPhrases[moonIndex % moonPhrases.length];
  moonIndex++;
  if (moonIndex === 5) showSecret('Secreto de la luna', 'Todavía hay cosas que me faltan descubrir de ti.');
  if (moonIndex >= moonPhrases.length) document.getElementById('moonNext').classList.remove('hidden');
});

document.getElementById('moonBall').addEventListener('touchend', (e) => {
  e.preventDefault();
  document.getElementById('moonBall').click();
}, { passive: false });

const words = ['Hermosa', 'Linda', 'Bonita', 'Beautiful', 'Belle', 'Bella', 'Schön', 'Linda', '美しい', '아름다운', 'Preciosa', 'Lovely'];
const galaxy = document.getElementById('wordGalaxy');
words.forEach((word, i) => {
  const b = document.createElement('button');
  b.className = 'word-star';
  b.textContent = `✦ ${word}`;
  b.style.left = `${8 + Math.random() * 78}%`;
  b.style.top = `${8 + Math.random() * 78}%`;
  b.style.animationDelay = `${Math.random() * 2}s`;
  b.addEventListener('click', () => {
    b.classList.add('visited');
    document.getElementById('galaxyPhrase').textContent = i < 6 ? 'Parece que muchos idiomas intentaron describir algo bonito...' : 'pero ninguno me convence del todo.';
    if (document.querySelectorAll('.word-star.visited').length >= 6) {
      document.getElementById('galaxyNext').classList.remove('hidden');
    }
  });
  b.addEventListener('touchend', (e) => { e.preventDefault(); b.click(); }, { passive: false });
  galaxy.appendChild(b);
});

let constellationStarted = false;
let constellationClicks = 0;
function startConstellation() {
  if (constellationStarted) return;
  constellationStarted = true;
  const stars = [...document.querySelectorAll('.star-point')];
  const textBox = document.getElementById('constellationText');
  textBox.innerHTML = 'Toca la primera estrella para empezar a formar la M.';
  stars.forEach((star, i) => {
    star.classList.add('ready-to-touch');
    const handler = (e) => {
      e.preventDefault();
      e.stopPropagation();
      revealConstellationStar(star, i);
    };
    star.addEventListener('click', handler);
    star.addEventListener('touchend', handler, { passive: false });
  });
}

function revealConstellationStar(star, i) {
  if (star.classList.contains('visited')) return;

  const stars = [...document.querySelectorAll('.star-point')];
  const wordsBox = document.getElementById('constellationWords');
  const textBox = document.getElementById('constellationText');

  star.classList.add('visited');
  constellationClicks++;

  const item = document.createElement('div');
  item.className = 'constellation-word';
  item.innerHTML = `<strong>${star.dataset.title}</strong><span>${star.dataset.text}</span>`;
  wordsBox.appendChild(item);
  textBox.innerHTML = `<strong>${star.dataset.title}</strong><br>${star.dataset.text}`;

  const percent = constellationClicks / stars.length;
  const path = document.getElementById('constellationPath');
  path.style.strokeDashoffset = `${700 - 700 * percent}`;

  if (constellationClicks < stars.length) {
    document.getElementById('constellationHint').textContent = 'Sigue tocando las estrellas...';
  } else {
    setTimeout(() => {
      path.classList.add('complete');
      document.getElementById('constellationHint').textContent = 'Y al unirlas, aparece algo especial.';
      document.getElementById('mayteName').classList.remove('hidden');
      document.getElementById('constellationNext').classList.remove('hidden');
      addConstellationSecret();
    }, 900);
  }
}

const sky = document.getElementById('clickSky');
const skyPhrases = [
  'Y siento que aún me falta mucho por descubrir de ti.',
  'Cada estrella guarda algo que me recuerda a ti.',
  'Hay detalles que no se notan de inmediato, pero se quedan.',
  'Tus ojos cafés tienen algo que siempre logra llamar mi atención.',
  'Tu forma de ser hace que todo se sienta distinto.',
  'Hay sonrisas que se quedan incluso cuando ya no se ven.',
  'Lo bonito de conocerte es que todavía quedan muchas estrellas por descubrir.',
  'Mayte...',
  'Entre tantas estrellas, siempre termino encontrando algo que me recuerda a ti.'
];
let skyClicks = 0;
function addSkyStar(e) {
  const rect = sky.getBoundingClientRect();
  const x = (e.clientX || (e.changedTouches && e.changedTouches[0].clientX)) - rect.left;
  const y = (e.clientY || (e.changedTouches && e.changedTouches[0].clientY)) - rect.top;
  const star = document.createElement('span');
  star.className = 'spawn-star';
  star.textContent = Math.random() > .5 ? '✦' : '✧';
  star.style.left = `${x}px`;
  star.style.top = `${y}px`;
  star.style.fontSize = `${18 + Math.random() * 18}px`;
  sky.appendChild(star);
  if ((skyClicks + 1) % 17 === 0) addRareSkySecret(x, y);

  document.getElementById('skyPhrase').textContent = skyPhrases[Math.min(skyClicks, skyPhrases.length - 1)];
  skyClicks++;
  if (skyClicks >= skyPhrases.length) document.getElementById('skyNext').classList.remove('hidden');
}
sky.addEventListener('click', addSkyStar);
sky.addEventListener('touchend', (e) => { e.preventDefault(); addSkyStar(e); }, { passive: false });

const finalTexts = [
  'Quería hacerte algo diferente...',
  'No perfecto...',
  'Pero sí hecho con tiempo.',
  'Porque algunas personas inspiran más de lo que imaginan.',
  'Y tú fuiste la inspiración de todo esto.',
  'Cada parte de este cielo guarda algo que veo en ti.',
  'Y aun así...',
  'todavía siento que me falta mucho por descubrir.'
];
let finalStarted = false;
function playFinal() {
  if (finalStarted) return;
  finalStarted = true;
  const box = document.getElementById('finalLines');
  document.getElementById('finalStar').style.opacity = '.75';
  createFinalSparkles();
  (async () => {
    for (const text of finalTexts) {
      box.textContent = text;
      box.style.opacity = 0;
      box.animate([{opacity:0, transform:'translateY(12px)'},{opacity:1, transform:'translateY(0)'}], {duration:800, fill:'forwards'});
      await wait(2600);
    }
    box.textContent = '';
    document.getElementById('finalQuestion').classList.remove('hidden');
    document.getElementById('finalSub').classList.remove('hidden');
    document.getElementById('surpriseCorner').classList.remove('hidden');
  })();
}
document.getElementById('finalStar').addEventListener('click', playFinal);
document.getElementById('finalStar').addEventListener('touchend', (e) => { e.preventDefault(); playFinal(); }, { passive: false });

function wait(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }


function createFinalSparkles() {
  const final = document.querySelector('#final .content');
  if (!final || final.querySelector('.final-sparkles')) return;
  const layer = document.createElement('div');
  layer.className = 'final-sparkles';
  for (let i = 0; i < 34; i++) {
    const sp = document.createElement('span');
    sp.style.left = `${Math.random() * 100}%`;
    sp.style.top = `${Math.random() * 100}%`;
    sp.style.animationDelay = `${Math.random() * 3.5}s`;
    sp.style.animationDuration = `${2.4 + Math.random() * 3.2}s`;
    layer.appendChild(sp);
  }
  final.prepend(layer);
}


// Detalles ocultos: no estorban, solo aparecen si Mayte explora.
function showSecret(title, text) {
  const old = document.querySelector('.secret-toast');
  if (old) old.remove();
  const toast = document.createElement('div');
  toast.className = 'secret-toast';
  toast.innerHTML = `<small>${title}</small>${text}`;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 5400);
}

const roseSecret = document.getElementById('roseSecretCenter');
if (roseSecret) {
  roseSecret.addEventListener('click', () => showSecret('Secreto de la rosa', 'Y aun así siento que me faltaron pétalos para describirte.'));
  roseSecret.addEventListener('touchend', (e) => { e.preventDefault(); roseSecret.click(); }, { passive:false });
}

function addConstellationSecret() {
  const box = document.getElementById('constellationBox');
  if (!box || box.querySelector('.constellation-secret')) return;
  const secret = document.createElement('button');
  secret.className = 'secret-star constellation-secret';
  secret.textContent = '✧';
  secret.style.left = '50%';
  secret.style.top = '50%';
  secret.setAttribute('aria-label', 'Secreto de la constelación');
  secret.addEventListener('click', () => showSecret('Secreto de la constelación', 'Lo más bonito de una constelación no son las estrellas... sino la forma en que se conectan.'));
  secret.addEventListener('touchend', (e) => { e.preventDefault(); secret.click(); }, { passive:false });
  box.appendChild(secret);
}

function addRareSkySecret(x, y) {
  const special = document.createElement('button');
  special.className = 'secret-star';
  special.textContent = '✺';
  special.style.left = `${Math.max(22, Math.min(x + 28, sky.clientWidth - 40))}px`;
  special.style.top = `${Math.max(22, Math.min(y - 34, sky.clientHeight - 40))}px`;
  special.setAttribute('aria-label', 'Estrella secreta');
  special.addEventListener('click', (e) => {
    e.stopPropagation();
    showSecret('Estrella escondida', 'Hay personas que llegan sin avisar... y terminan siendo importantes.');
  });
  special.addEventListener('touchend', (e) => { e.preventDefault(); e.stopPropagation(); special.click(); }, { passive:false });
  sky.appendChild(special);
}

let idleTimer;
function resetIdleSecret() {
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => {
    const active = document.querySelector('.screen.active');
    if (!active || active.id === 'welcome') return;
    const old = document.querySelector('.idle-secret');
    if (old) old.remove();
    const msg = document.createElement('div');
    msg.className = 'idle-secret';
    msg.textContent = 'Gracias por quedarte un ratito más.';
    document.body.appendChild(msg);
    setTimeout(() => msg.remove(), 6200);
  }, 20000);
}
['click','touchstart','keydown','mousemove'].forEach(evt => document.addEventListener(evt, resetIdleSecret, {passive:true}));
resetIdleSecret();

// ===== Últimas mejoras: sonido suave, parallax, partículas, secretos y vida extra =====
const discoveredSecrets = new Set();
const SECRET_GOAL = 4; // No se muestra en pantalla; solo sirve para saber cuándo desbloquear el mensaje final oculto.
let universeCompleteShown = false;

function softSecretSound() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.035);
    master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.15);
    master.connect(ctx.destination);

    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.08);
      gain.gain.setValueAtTime(0.0001, ctx.currentTime + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + i * 0.08 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.9 + i * 0.08);
      osc.connect(gain);
      gain.connect(master);
      osc.start(ctx.currentTime + i * 0.08);
      osc.stop(ctx.currentTime + 1.2 + i * 0.08);
    });
  } catch (_) {}
}

function markSecret(id) {
  if (!id) return;
  discoveredSecrets.add(id);
  if (discoveredSecrets.size >= SECRET_GOAL && !universeCompleteShown) {
    universeCompleteShown = true;
    setTimeout(() => {
      showSecret('Universo completo', 'Has descubierto todos los rincones de este pequeño universo.<br><span class="secret-thanks">Gracias por tomarte el tiempo de explorarlo.</span>');
    }, 900);
  }
}

const originalShowSecret = showSecret;
showSecret = function(title, text, id) {
  softSecretSound();
  originalShowSecret(title, text);
  markSecret(id || title);
};

// Parallax suave con mouse y celular.
function setParallax(x, y) {
  const px = (x - 0.5) * 2;
  const py = (y - 0.5) * 2;
  document.documentElement.style.setProperty('--parallax-x', `${px}`);
  document.documentElement.style.setProperty('--parallax-y', `${py}`);
}
document.addEventListener('mousemove', (e) => setParallax(e.clientX / window.innerWidth, e.clientY / window.innerHeight), { passive:true });
window.addEventListener('deviceorientation', (e) => {
  const x = Math.max(-20, Math.min(20, e.gamma || 0));
  const y = Math.max(-20, Math.min(20, e.beta || 0));
  setParallax((x + 20) / 40, (y + 20) / 40);
}, { passive:true });

// Capa de estrellas con parpadeo real.
(function makeTwinkles(){
  const layer = document.getElementById('twinkleLayer');
  if (!layer || layer.children.length) return;
  for (let i = 0; i < 90; i++) {
    const st = document.createElement('span');
    st.style.left = `${Math.random() * 100}%`;
    st.style.top = `${Math.random() * 100}%`;
    st.style.animationDelay = `${Math.random() * 5}s`;
    st.style.animationDuration = `${2.8 + Math.random() * 4.5}s`;
    st.style.opacity = `${0.25 + Math.random() * 0.75}`;
    layer.appendChild(st);
  }
})();

function createRoseParticles() {
  const wrap = document.querySelector('.rose-wrap');
  if (!wrap || wrap.querySelector('.rose-particles')) return;
  const layer = document.createElement('div');
  layer.className = 'rose-particles';
  for (let i = 0; i < 36; i++) {
    const sp = document.createElement('span');
    sp.style.left = `${18 + Math.random() * 64}%`;
    sp.style.top = `${18 + Math.random() * 48}%`;
    sp.style.animationDelay = `${Math.random() * 2.4}s`;
    sp.style.animationDuration = `${2.2 + Math.random() * 2.8}s`;
    layer.appendChild(sp);
  }
  wrap.appendChild(layer);
}

const oldStartRose = startRose;
startRose = function() {
  oldStartRose();
  setTimeout(createRoseParticles, 8350);
};

// Mejorar IDs de secretos para el contador oculto.
const roseSecretBtn = document.getElementById('roseSecretCenter');
if (roseSecretBtn) {
  roseSecretBtn.replaceWith(roseSecretBtn.cloneNode(true));
  const btn = document.getElementById('roseSecretCenter');
  btn.addEventListener('click', () => showSecret('Secreto de la rosa', 'Y aun así siento que me faltaron pétalos para describirte.', 'rose'));
  btn.addEventListener('touchend', (e) => { e.preventDefault(); btn.click(); }, { passive:false });
}

// Reforzar secreto lunar con contador oculto.
const moonBall = document.getElementById('moonBall');
if (moonBall) {
  let hiddenMoonTouches = 0;
  moonBall.addEventListener('click', () => {
    hiddenMoonTouches++;
    if (hiddenMoonTouches === 5) showSecret('Secreto de la luna', 'Todavía hay cosas que me faltan descubrir de ti.', 'moon');
  });
}

// Hacer que tocar una estrella fugaz dé un secreto.
document.querySelectorAll('.shooting-stars span').forEach((s, i) => {
  s.style.pointerEvents = 'auto';
  s.setAttribute('role', 'button');
  s.setAttribute('aria-label', 'Estrella fugaz');
  s.addEventListener('click', (e) => {
    e.stopPropagation();
    showSecret('Estrella fugaz', 'Pide un deseo. Yo ya pedí el mío.', 'shooting');
  });
  s.addEventListener('touchend', (e) => { e.preventDefault(); s.click(); }, { passive:false });
});

// Reforzar secretos dinámicos cuando se creen.
const oldAddConstellationSecret = addConstellationSecret;
addConstellationSecret = function() {
  oldAddConstellationSecret();
  const secret = document.querySelector('.constellation-secret');
  if (secret && !secret.dataset.upgraded) {
    secret.dataset.upgraded = 'true';
    const fresh = secret.cloneNode(true);
    secret.replaceWith(fresh);
    fresh.addEventListener('click', () => showSecret('Secreto de la constelación', 'Lo más bonito de una constelación no son las estrellas... sino la forma en que se conectan.', 'constellation'));
    fresh.addEventListener('touchend', (e) => { e.preventDefault(); fresh.click(); }, { passive:false });
  }
};

const oldAddRareSkySecret = addRareSkySecret;
addRareSkySecret = function(x, y) {
  oldAddRareSkySecret(x, y);
  const all = [...document.querySelectorAll('#clickSky .secret-star')];
  const special = all[all.length - 1];
  if (special && !special.dataset.upgraded) {
    special.dataset.upgraded = 'true';
    const fresh = special.cloneNode(true);
    special.replaceWith(fresh);
    fresh.addEventListener('click', (e) => {
      e.stopPropagation();
      showSecret('Estrella escondida', 'Hay personas que llegan sin avisar... y terminan siendo importantes.', 'sky');
    });
    fresh.addEventListener('touchend', (e) => { e.preventDefault(); e.stopPropagation(); fresh.click(); }, { passive:false });
  }
};


// ===== Apartado secreto: corazón final =====
let heartStarted = false;
async function startHeartSurprise() {
  if (heartStarted) return;
  heartStarted = true;
  const stage = document.getElementById('heartStage');
  const words = document.getElementById('heartWords');
  const name = document.getElementById('heartName');
  const message = document.getElementById('heartMessage');
  const look = document.getElementById('lookAtMe');

  createHeartParticles();
  stage.classList.add('drawing');
  await wait(5400);
  stage.classList.add('beat');
  words.classList.add('show');
  await wait(7200);
  words.classList.add('gather');
  await wait(2400);
  name.classList.remove('hidden');
  await wait(3200);

  const messages = [
    'Aunque tengo mi cabeza pensando en muchas cosas, lo que siempre sobresale es pensar en ti.',
    'Si llegaste hasta aquí, descubriste algo que estaba reservado solo para ti.',
    'Todo este cielo habla de lo que veo cuando te observo... pero esto habla de lo que siento cuando pienso en ti.'
  ];
  message.classList.remove('hidden');
  for (const text of messages) {
    message.textContent = text;
    message.classList.remove('heart-pop');
    void message.offsetWidth;
    message.classList.add('heart-pop');
    await wait(4200);
  }
  message.classList.add('hidden');
  name.classList.add('hidden');
  words.classList.add('hidden');
  await wait(600);
  look.classList.remove('hidden');
  look.classList.add('heart-pop');
}

function createHeartParticles() {
  const layer = document.querySelector('.heart-particles');
  if (!layer || layer.children.length) return;
  for (let i = 0; i < 58; i++) {
    const sp = document.createElement('span');
    sp.style.left = `${Math.random() * 100}%`;
    sp.style.top = `${Math.random() * 100}%`;
    sp.style.animationDelay = `${Math.random() * 4}s`;
    sp.style.animationDuration = `${3 + Math.random() * 4}s`;
    layer.appendChild(sp);
  }
}
