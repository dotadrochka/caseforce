'use strict';

/* CS2 DROP & UPGRADE — ui module: live drop feed, daily bonus/quests, inventory, rendering, filters, events and app initialization. */

const fx = { ctx: null, particles: [], raf: 0, last: 0 };

function resizeFx() {
  const canvas = byId('fxCanvas');
  if (!canvas) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
  canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
  const context = canvas.getContext('2d');
  if (!context) return;
  context.setTransform(dpr, 0, 0, dpr, 0, 0);
  fx.ctx = context;
}

function stepFx(now) {
  const context = fx.ctx;
  if (!context) {
    fx.raf = 0;
    return;
  }
  const dt = fx.last ? Math.min(3, (now - fx.last) / 16.667) : 1;
  fx.last = now;
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  for (let i = fx.particles.length - 1; i >= 0; i -= 1) {
    const p = fx.particles[i];
    p.vy += 0.23 * dt;
    p.vx *= Math.pow(0.992, dt);
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.rot += p.vr * dt;
    p.life -= dt;
    if (p.life <= 0 || p.y > window.innerHeight + 50) {
      fx.particles.splice(i, 1);
      continue;
    }
    context.save();
    context.globalAlpha = Math.min(1, p.life / 24);
    context.translate(p.x, p.y);
    context.rotate(p.rot);
    context.fillStyle = p.color;
    if (p.circle) {
      context.beginPath();
      context.arc(0, 0, p.w / 2, 0, Math.PI * 2);
      context.fill();
    } else {
      context.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    }
    context.restore();
  }
  if (fx.particles.length) {
    fx.raf = requestAnimationFrame(stepFx);
  } else {
    fx.raf = 0;
    fx.last = 0;
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
}

function spawnBurst(x, y, count, dir, spread, power, colors) {
  for (let i = 0; i < count; i += 1) {
    const angle = dir + (Math.random() - 0.5) * spread;
    const speed = power * (0.35 + Math.random() * 0.75);
    fx.particles.push({
      x: x,
      y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      w: 5 + Math.random() * 6,
      h: 7 + Math.random() * 8,
      color: colors[(Math.random() * colors.length) | 0],
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.32,
      life: 70 + Math.random() * 55,
      circle: Math.random() < 0.28
    });
  }
}

function launchConfetti(level, colors) {
  if (reduceMotion()) return;
  if (!fx.ctx) resizeFx();
  if (!fx.ctx) return;
  const palette = colors && colors.length ? colors : ['#ffc247', '#ffe7a6', '#37e6a1', '#4d7cff', '#ff5fa2', '#ffffff'];
  const w = window.innerWidth;
  const h = window.innerHeight;
  const big = level >= 2;
  spawnBurst(w * 0.5, h * 0.44, big ? 120 : 58, -Math.PI / 2, 2.3, big ? 13 : 9.5, palette);
  spawnBurst(-8, h * 0.82, big ? 55 : 28, -Math.PI * 0.3, 0.7, 12, palette);
  spawnBurst(w + 8, h * 0.82, big ? 55 : 28, -Math.PI * 0.7, 0.7, 12, palette);
  if (!fx.raf) {
    fx.last = 0;
    fx.raf = requestAnimationFrame(stepFx);
  }
}

function triggerFailFx() {
  const flash = byId('failFlash');
  if (flash) {
    flash.classList.remove('is-active');
    void flash.offsetWidth;
    flash.classList.add('is-active');
    clearTimeout(ui.failFlashTimer);
    ui.failFlashTimer = setTimeout(function () { flash.classList.remove('is-active'); }, 900);
  }
  const body = document.body;
  body.classList.remove('is-fail-shake');
  void body.offsetWidth;
  body.classList.add('is-fail-shake');
  clearTimeout(ui.shakeTimer);
  ui.shakeTimer = setTimeout(function () { body.classList.remove('is-fail-shake'); }, 520);
}

const ui = {
  selectedUid: null,
  addCash: 0,
  spinning: false,
  upgradeSpinning: false,
  sellAllArmed: false,
  sellAllTimer: 0,
  rouletteRaf: 0,
  upgradeTimer: 0,
  tickTimer: 0,
  wheelAngle: 0,
  modalOpen: false,
  modalKind: null,
  lastFocus: null,
  modalClearTimer: 0,
  modalDelayTimer: 0,
  failFlashTimer: 0,
  shakeTimer: 0,
  balanceTimer: 0,
  upgradeFilter: 'all',
  upgradeSearch: '',
  targetsScroll: 0,
  battleBusy: false,
  battle: null,
  battleTimer: 0,
  battleRoundTimer: 0,
  contractCrafting: false,
  contractCraft: null,
  contractTimer: 0,
  contractSelected: [],
  casesFilter: 'all',
  casesSearch: '',
  liveFilter: 'all',
  liveItems: [],
  liveTimer: 0,
  online: 148,
  priceSyncInFlight: false,
  priceSyncRuntime: '',
  priceSyncTimer: 0,
  priceRefreshTimer: 0,
  dailyTimer: 0,
  justClaimedQuest: null,
  promoFeedback: null,
  promoDraft: ''
};

function isBusy() {
  return ui.spinning || ui.upgradeSpinning || ui.battleBusy || ui.contractCrafting || ui.modalOpen || !!state.pendingDrop || !!state.pendingMulti || !!state.pendingUpgrade || !!state.pendingContract;
}

function syncSpinClass() {
  document.body.classList.toggle('is-spinning', ui.spinning || ui.upgradeSpinning || ui.battleBusy || ui.contractCrafting);
}

function bumpBalance() {
  const chip = byId('balanceChip');
  if (!chip) return;
  chip.classList.remove('is-bumped');
  void chip.offsetWidth;
  chip.classList.add('is-bumped');
  clearTimeout(ui.balanceTimer);
  ui.balanceTimer = setTimeout(function () { chip.classList.remove('is-bumped'); }, 520);
}

function renderHeader() {
  const balanceValue = byId('balanceValue');
  if (balanceValue) balanceValue.textContent = formatMoney(state.balance);
  const badge = byId('navInventoryBadge');
  if (badge) {
    badge.textContent = String(state.inventory.length);
    badge.hidden = state.inventory.length === 0;
  }
  const topup = byId('topupBtn');
  if (topup) topup.disabled = isBusy();
  const sound = byId('soundToggle');
  if (sound) {
    sound.classList.toggle('is-off', !state.sound);
    sound.setAttribute('aria-pressed', state.sound ? 'true' : 'false');
    sound.setAttribute('aria-label', state.sound ? 'Выключить звук' : 'Включить звук');
    sound.title = state.sound ? 'Звук включён' : 'Звук выключен';
    const ico = sound.querySelector('.sound-toggle__ico');
    if (ico) ico.innerHTML = icon(state.sound ? 'soundOn' : 'soundOff');
  }
  renderDailyUI();
  updatePriceSyncUI();
}

function showToast(message, tone, iconName) {
  const stack = byId('toastStack');
  if (!stack) return;
  const toast = document.createElement('div');
  toast.className = 'toast' + (tone ? ' toast--' + tone : '');
  toast.setAttribute('role', 'status');
  const defaultIcon = tone === 'success' ? 'check' : tone === 'danger' ? 'x' : 'info';
  toast.innerHTML = '<span class="toast__ico" aria-hidden="true">' + icon(iconName || defaultIcon) + '</span><span>' + esc(message) + '</span>';
  stack.appendChild(toast);
  while (stack.children.length > 3) stack.removeChild(stack.firstElementChild);
  setTimeout(function () {
    toast.classList.add('is-leaving');
    setTimeout(function () { if (toast.parentNode) toast.parentNode.removeChild(toast); }, 260);
  }, 2800);
}

function bonusMultiplier(streak) {
  const extra = Math.min(Math.max((Number(streak) || 1) - 1, 0), DAILY_STREAK_CAP);
  return 1 + extra * DAILY_STREAK_STEP;
}

function currentBonusStreak() {
  const bonus = state.daily.bonus || {};
  const today = todayKey();
  if (bonus.lastClaimDate === today || bonus.lastClaimDate === yesterdayKey()) return Math.max(0, Number(bonus.streak) || 0);
  return 0;
}

function nextBonusStreak() {
  const bonus = state.daily.bonus || {};
  if (bonus.lastClaimDate === todayKey()) return Math.max(0, Number(bonus.streak) || 0);
  if (bonus.lastClaimDate === yesterdayKey()) return Math.max(0, Number(bonus.streak) || 0) + 1;
  return 1;
}

function isBonusClaimedToday() {
  return state.daily.bonus.lastClaimDate === todayKey();
}

function safeRange(def, mult) {
  const min = clampNumber(Math.round((def.min * mult) / 10) * 10, DAILY_BONUS_MIN, DAILY_BONUS_MAX);
  const max = clampNumber(Math.round((def.max * mult) / 10) * 10, DAILY_BONUS_MIN, DAILY_BONUS_MAX);
  return { min: Math.min(min, max), max: Math.max(min, max) };
}

function safeArtSvg(safe) {
  const gid = 'dailySafeGrad_' + safe.id;
  return '<svg class="safe-svg" viewBox="0 0 120 120" aria-hidden="true" focusable="false">' +
    '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="' + safe.color2 + '"/>' +
      '<stop offset=".5" stop-color="' + safe.color + '"/>' +
      '<stop offset="1" stop-color="' + safe.dark + '"/>' +
    '</linearGradient></defs>' +
    '<ellipse cx="60" cy="109" rx="42" ry="7" fill="#000" opacity=".38"/>' +
    '<rect x="15" y="13" width="90" height="90" rx="17" fill="url(#' + gid + ')" stroke="rgba(255,255,255,.38)" stroke-width="2"/>' +
    '<rect x="24" y="22" width="72" height="72" rx="11" fill="' + safe.dark + '" opacity=".62"/>' +
    '<circle cx="61" cy="58" r="20" fill="' + safe.dark + '" stroke="' + safe.color2 + '" stroke-width="3"/>' +
    '<circle cx="61" cy="58" r="12" fill="none" stroke="' + safe.color2 + '" stroke-width="2.5" opacity=".85"/>' +
    '<circle cx="61" cy="58" r="4.2" fill="' + safe.color2 + '"/>' +
    '<path d="M61 38v-6M61 84v-6M41 58h-6M87 58h-6" stroke="' + safe.color2 + '" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M61 58 68 51" stroke="' + safe.color2 + '" stroke-width="2.6" stroke-linecap="round"/>' +
    '<circle cx="30" cy="30" r="2.6" fill="' + safe.color2 + '" opacity=".85"/>' +
    '<circle cx="90" cy="30" r="2.6" fill="' + safe.color2 + '" opacity=".85"/>' +
    '<circle cx="30" cy="86" r="2.6" fill="' + safe.color2 + '" opacity=".85"/>' +
    '<circle cx="90" cy="86" r="2.6" fill="' + safe.color2 + '" opacity=".85"/>' +
    '<rect x="86" y="47" width="10" height="22" rx="5" fill="' + safe.color2 + '" opacity=".92"/>' +
    '</svg>';
}

function updateModalContent(markup, kind) {
  const root = byId('modalRoot');
  if (!root) return;
  root.innerHTML = markup;
  if (kind) ui.modalKind = kind;
  requestAnimationFrame(function () {
    const target = root.querySelector('[data-autofocus]') || root.querySelector('button:not(:disabled)');
    if (target) {
      try { target.focus({ preventScroll: true }); } catch (err) { target.focus(); }
    }
  });
}

function buildDailyBonusModal() {
  ensureDailyState();
  const bonus = state.daily.bonus;
  const claimedToday = bonus.lastClaimDate === todayKey();
  const streak = currentBonusStreak();
  const nextStreak = nextBonusStreak();
  if (claimedToday) {
    const last = Math.max(0, Number(bonus.lastAmount) || 0);
    return '<div class="modal-backdrop" data-action="modal-backdrop">' +
      '<div class="modal-card daily-modal daily-modal--bonus" role="dialog" aria-modal="true" aria-labelledby="dailyBonusTitle" style="--rarity:#ffc247;">' +
        '<div class="daily-modal__eyebrow">Ежедневный бонус</div>' +
        '<h2 class="daily-modal__title" id="dailyBonusTitle">Бонус уже получен</h2>' +
        '<div class="streak-chip">🔥 Серия: <b>' + streak + ' ' + pluralDays(streak) + '</b> подряд</div>' +
        (last > 0 ? '<div class="bonus-result__amount">+' + formatMoney(last) + '</div>' : '') +
        '<p class="daily-modal__sub">Сегодняшний сейф уже открыт. Следующий бонус будет доступен через <b data-daily-countdown>' + formatCountdown(msUntilNextDay()) + '</b>.</p>' +
        '<div class="modal-actions"><button class="btn btn-gold btn-lg" type="button" data-action="close-modal" data-autofocus>' + icon('check') + 'Понятно</button></div>' +
        '<button class="modal-close" type="button" data-action="close-modal" aria-label="Закрыть">×</button>' +
      '</div>' +
    '</div>';
  }
  const mult = bonusMultiplier(nextStreak);
  const pct = Math.round((mult - 1) * 100);
  const cards = DAILY_SAFES.map(function (safe, idx) {
    const range = safeRange(safe, mult);
    return '<button class="safe-card" type="button" data-action="claim-daily-bonus" data-safe="' + safe.id + '"' + (idx === 0 ? ' data-autofocus' : '') + ' style="--safe:' + safe.color + ';--safe-2:' + safe.color2 + ';" aria-label="' + esc(safe.name) + ': от ' + formatMoney(range.min) + ' до ' + formatMoney(range.max) + '">' +
      '<span class="safe-card__art">' + safeArtSvg(safe) + '</span>' +
      '<span class="safe-card__name">' + esc(safe.name.split(' ')[0]) + '</span>' +
      '<span class="safe-card__tag">сейф · ' + esc(safe.tag) + '</span>' +
      '<span class="safe-card__range">' + formatMoney(range.min) + ' – ' + formatMoney(range.max) + '</span>' +
      '<span class="safe-card__cta">Открыть</span>' +
    '</button>';
  }).join('');
  let streakText;
  if (nextStreak > 1) {
    streakText = '🔥 Серия: <b>' + streak + ' ' + pluralDays(streak) + '</b> · сегодня <b>' + nextStreak + ' ' + pluralDays(nextStreak) + ' (+' + pct + '%)</b>';
  } else if (streak > 0) {
    streakText = '🔥 Серия: <b>' + streak + ' ' + pluralDays(streak) + '</b> · сегодня <b>+' + pct + '%</b>';
  } else {
    streakText = '🔥 Серия начнётся сегодня — <b>день 1</b>';
  }
  return '<div class="modal-backdrop" data-action="modal-backdrop">' +
    '<div class="modal-card daily-modal daily-modal--bonus" role="dialog" aria-modal="true" aria-labelledby="dailyBonusTitle" style="--rarity:#ffc247;">' +
      '<div class="daily-modal__eyebrow">Ежедневный бонус</div>' +
      '<h2 class="daily-modal__title" id="dailyBonusTitle">Выберите сейф</h2>' +
      '<p class="daily-modal__sub">Один сейф в день. Награда от 150 ₽ до 2 500 ₽ сразу зачисляется на баланс, а серия дней подряд увеличивает выплату.</p>' +
      '<div class="streak-chip">' + streakText + '</div>' +
      '<div class="safe-grid">' + cards + '</div>' +
      '<div class="daily-modal__note">' + icon('lock') + '<span>Следующий бонус будет доступен через <b data-daily-countdown>' + formatCountdown(msUntilNextDay()) + '</b></span></div>' +
      '<button class="modal-close" type="button" data-action="close-modal" aria-label="Закрыть">×</button>' +
    '</div>' +
  '</div>';
}

function buildBonusResultMarkup(amount, streak, safe) {
  return '<div class="modal-backdrop" data-action="modal-backdrop">' +
    '<div class="modal-card daily-modal daily-modal--result" role="dialog" aria-modal="true" aria-labelledby="dailyBonusTitle" style="--rarity:' + safe.color + ';">' +
      (safe.id === 'gold' ? '<div class="modal-rays"></div>' : '') +
      '<div class="daily-modal__eyebrow">Бонус получен</div>' +
      '<h2 class="daily-modal__title" id="dailyBonusTitle">Начислено на баланс</h2>' +
      '<div class="bonus-result__safe">' + safeArtSvg(safe) + '<span>' + esc(safe.name) + '</span></div>' +
      '<div class="bonus-result__amount">+' + formatMoney(amount) + '</div>' +
      '<div class="streak-chip">🔥 Серия: <b>' + streak + ' ' + pluralDays(streak) + '</b> подряд</div>' +
      '<p class="daily-modal__sub">Деньги уже зачислены на баланс. Следующий бонус — через <b data-daily-countdown>' + formatCountdown(msUntilNextDay()) + '</b>.</p>' +
      '<div class="modal-actions"><button class="btn btn-gold btn-lg" type="button" data-action="close-modal" data-autofocus>' + icon('check') + 'Отлично!</button></div>' +
      '<button class="modal-close" type="button" data-action="close-modal" aria-label="Закрыть">×</button>' +
    '</div>' +
  '</div>';
}

function questCardHtml(def, autofocus) {
  const q = state.daily.quests[def.id] || { progress: 0, claimed: false };
  const progress = Math.min(def.target, Math.max(0, Number(q.progress) || 0));
  const done = progress >= def.target;
  const pct = Math.min(100, Math.round((progress / def.target) * 100));
  const cls = 'quest-card' + (done ? ' is-done' : '') + (q.claimed ? ' is-claimed' : '') + (ui.justClaimedQuest === def.id ? ' is-just-claimed' : '');
  let btn;
  if (q.claimed) {
    btn = '<button class="quest-btn is-claimed" type="button" disabled>✓ Получено</button>';
  } else if (done) {
    btn = '<button class="quest-btn quest-btn--claim" type="button" data-action="claim-quest" data-quest="' + def.id + '"' + (autofocus ? ' data-autofocus' : '') + '>Забрать +' + formatMoney(def.reward) + '</button>';
  } else {
    btn = '<button class="quest-btn" type="button" disabled>В процессе</button>';
  }
  return '<article class="' + cls + '">' +
    '<span class="quest-card__ico" aria-hidden="true">' + def.icon + '</span>' +
    '<div class="quest-card__main">' +
      '<div class="quest-card__top">' +
        '<span class="quest-card__title">' + esc(def.title) + '</span>' +
        '<span class="quest-card__count">' + progress + ' / ' + def.target + '</span>' +
      '</div>' +
      '<div class="quest-progress" role="progressbar" aria-label="' + esc(def.title) + '" aria-valuemin="0" aria-valuemax="' + def.target + '" aria-valuenow="' + progress + '"><span class="quest-progress__fill" style="width:' + pct + '%;"></span></div>' +
      '<div class="quest-card__meta"><span>Награда: <b>+' + formatMoney(def.reward) + '</b></span>' + (done && !q.claimed ? '<span class="quest-card__ready">Готово к получению</span>' : '') + '</div>' +
    '</div>' +
    '<div class="quest-card__action">' + btn + '</div>' +
  '</article>';
}

function buildQuestsModal() {
  ensureDailyState();
  let firstClaimId = null;
  let completedCount = 0;
  DAILY_QUESTS.forEach(function (def) {
    const q = state.daily.quests[def.id];
    if (!q) return;
    if (q.claimed || q.progress >= def.target) completedCount += 1;
    if (!firstClaimId && !q.claimed && q.progress >= def.target) firstClaimId = def.id;
  });
  const cards = DAILY_QUESTS.map(function (def) {
    return questCardHtml(def, def.id === firstClaimId);
  }).join('');
  const totalReward = DAILY_QUESTS.reduce(function (sum, def) { return sum + def.reward; }, 0);
  return '<div class="modal-backdrop" data-action="modal-backdrop">' +
    '<div class="modal-card quests-modal" role="dialog" aria-modal="true" aria-labelledby="questsTitle" style="--rarity:#ffc247;">' +
      '<div class="quests-modal__head">' +
        '<div class="daily-modal__eyebrow">Ежедневные задания</div>' +
        '<h2 class="daily-modal__title" id="questsTitle">Задания дня</h2>' +
        '<p class="daily-modal__sub">Выполняйте квесты и забирайте деньги на баланс. Выполнено ' + completedCount + ' из ' + DAILY_QUESTS.length + '. Сброс через <b data-daily-countdown>' + formatCountdown(msUntilNextDay()) + '</b>.</p>' +
      '</div>' +
      '<div class="quests-list">' + cards + '</div>' +
      '<div class="quests-modal__foot"><span>Награда за все задания: <b>' + formatMoney(totalReward) + '</b></span><span>Прогресс сохраняется автоматически</span></div>' +
      '<button class="modal-close" type="button" data-action="close-modal" aria-label="Закрыть"' + (firstClaimId ? '' : ' data-autofocus') + '>×</button>' +
    '</div>' +
  '</div>';
}

const TOPUP_PRESETS = [
  { amount: 1000, tier: 'СТАРТ', cooldown: 3600, cooldownText: 'Раз в 1 час' },
  { amount: 2500, tier: 'РАЗОГРЕВ', cooldown: 7200, cooldownText: 'Раз в 2 часа' },
  { amount: 5000, tier: 'ХИТ', cooldown: 14400, cooldownText: 'Раз в 4 часа' },
  { amount: 25000, tier: 'VIP', cooldown: 21600, cooldownText: 'Раз в 6 часов' }
];

function topupPresetByAmount(amount) {
  for (let i = 0; i < TOPUP_PRESETS.length; i += 1) {
    if (TOPUP_PRESETS[i].amount === amount) return TOPUP_PRESETS[i];
  }
  return null;
}

const TOPUP_UNLOCK_STORAGE_KEY = 'globalTopUpUnlockAt';

function getTopupUnlockAt() {
  try {
    const raw = window.localStorage.getItem(TOPUP_UNLOCK_STORAGE_KEY);
    const value = Number(raw);
    return isFinite(value) && value > 0 ? value : 0;
  } catch (err) {
    return 0;
  }
}

function setTopupUnlockAt(timestamp) {
  try {
    if (timestamp > 0) window.localStorage.setItem(TOPUP_UNLOCK_STORAGE_KEY, String(timestamp));
    else window.localStorage.removeItem(TOPUP_UNLOCK_STORAGE_KEY);
  } catch (err) {}
}

function topupGlobalRemaining(now) {
  return Math.max(0, getTopupUnlockAt() - (now || Date.now()));
}

function updateTopupLock() {
  const root = byId('modalRoot');
  if (!root || !ui.modalOpen || ui.modalKind !== 'topup') return;
  const now = Date.now();
  const unlockAt = getTopupUnlockAt();
  const remaining = Math.max(0, unlockAt - now);
  if (unlockAt > 0 && remaining <= 0) setTopupUnlockAt(0);
  const locked = remaining > 0;
  const lockEl = root.querySelector('[data-topup-lock]');
  const lockLabel = root.querySelector('[data-topup-lock-label]');
  const timerEl = root.querySelector('[data-topup-global-timer]');
  if (lockEl) lockEl.classList.toggle('is-locked', locked);
  if (lockLabel) lockLabel.textContent = locked ? 'Следующее пополнение через' : 'Пополнение доступно';
  if (timerEl) {
    if (locked) {
      const text = formatCountdown(remaining);
      if (timerEl.hidden) timerEl.hidden = false;
      if (timerEl.textContent !== text) timerEl.textContent = text;
    } else if (!timerEl.hidden) {
      timerEl.hidden = true;
    }
  }
  const cards = root.querySelectorAll('[data-action="topup-amount"]');
  for (let i = 0; i < cards.length; i += 1) {
    const card = cards[i];
    const amount = Math.round(Number(card.getAttribute('data-amount')) || 0);
    const preset = topupPresetByAmount(amount);
    if (!preset) continue;
    if (locked) {
      if (!card.disabled) card.disabled = true;
      if (!card.classList.contains('is-cooldown')) card.classList.add('is-cooldown');
      const aria = '+' + formatMoney(amount) + ', ' + preset.tier + ', ' + preset.cooldownText + ', пополнение заблокировано';
      if (card.getAttribute('aria-label') !== aria) card.setAttribute('aria-label', aria);
    } else {
      if (card.disabled) card.disabled = false;
      if (card.classList.contains('is-cooldown')) card.classList.remove('is-cooldown');
      const aria = '+' + formatMoney(amount) + ', ' + preset.tier + ', ' + preset.cooldownText;
      if (card.getAttribute('aria-label') !== aria) card.setAttribute('aria-label', aria);
    }
  }
}

const PROMO_CODES = {
  CASEFORCE: { amount: 10000 }
};

const PROMO_STORAGE_KEY = 'caseforce_promo_used_v1';

function readPromoStorage() {
  try {
    const raw = window.localStorage.getItem(PROMO_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch (err) {
    return {};
  }
}

function ensurePromoState() {
  const stored = readPromoStorage();
  if (!state.promoUsed || typeof state.promoUsed !== 'object' || Array.isArray(state.promoUsed)) state.promoUsed = {};
  Object.keys(stored).forEach(function (key) {
    if (stored[key]) state.promoUsed[key] = true;
  });
  return state.promoUsed;
}

function markPromoUsed(code) {
  const used = ensurePromoState();
  used[code] = true;
  try {
    window.localStorage.setItem(PROMO_STORAGE_KEY, JSON.stringify(used));
  } catch (err) {}
  saveState();
}

function buildTopupModal() {
  const used = ensurePromoState();
  const feedback = ui.promoFeedback;
  const now = Date.now();
  const remaining = topupGlobalRemaining(now);
  const locked = remaining > 0;
  const presets = TOPUP_PRESETS.map(function (preset) {
    const aria = '+' + formatMoney(preset.amount) + ', ' + preset.tier + ', ' + preset.cooldownText + (locked ? ', пополнение заблокировано' : '');
    const autofocus = preset.amount === 5000 && !locked && !(feedback && feedback.type === 'error') ? ' data-autofocus' : '';
    return '<button class="topup-preset' + (locked ? ' is-cooldown' : '') + '" type="button" data-action="topup-amount" data-amount="' + preset.amount + '"' + (locked ? ' disabled' : '') + autofocus + ' aria-label="' + esc(aria) + '">' +
      '<span class="topup-preset__tier">' + esc(preset.tier) + '</span>' +
      '<span class="topup-preset__amount">+' + formatMoney(preset.amount) + '</span>' +
      '<span class="topup-preset__status" data-topup-status>' + esc(preset.cooldownText) + '</span>' +
    '</button>';
  }).join('');
  const lockBlock = '<div class="topup-lock' + (locked ? ' is-locked' : '') + '" data-topup-lock>' +
    '<span class="topup-lock__label" data-topup-lock-label>' + (locked ? 'Следующее пополнение через' : 'Пополнение доступно') + '</span>' +
    '<strong class="topup-lock__timer" data-topup-global-timer' + (locked ? '' : ' hidden') + '>' + (locked ? formatCountdown(remaining) : '') + '</strong>' +
  '</div>';
  const caseforceUsed = !!used.CASEFORCE;
  const hint = caseforceUsed
    ? 'Промокод <b>CASEFORCE</b> уже активирован — бонус +' + formatMoney(PROMO_CODES.CASEFORCE.amount) + ' зачислен на баланс.'
    : 'Есть промокод? Например, <b>CASEFORCE</b> начислит +' + formatMoney(PROMO_CODES.CASEFORCE.amount) + ' на баланс один раз.';
  const msg = feedback
    ? '<div class="promo-msg promo-msg--' + feedback.type + '" role="status">' + esc(feedback.text) + '</div>'
    : '';
  return '<div class="modal-backdrop" data-action="modal-backdrop">' +
    '<div class="modal-card topup-modal" role="dialog" aria-modal="true" aria-labelledby="topupTitle">' +
      '<div class="topup-modal__eyebrow">Пополнение баланса</div>' +
      '<h2 class="topup-modal__title" id="topupTitle">Пополнить баланс</h2>' +
      '<p class="topup-modal__sub">Выберите сумму — деньги зачислятся мгновенно, после чего пополнение будет заблокировано на время кулдауна выбранного тарифа. Промокод работает независимо от таймера.</p>' +
      '<div class="topup-balance"><span class="topup-balance__label">Текущий баланс</span><strong class="topup-balance__value">' + formatMoney(state.balance) + '</strong></div>' +
      lockBlock +
      '<div class="topup-presets">' + presets + '</div>' +
      '<div class="promo-box">' +
        '<label class="promo-box__label" for="promoInput">Промокод</label>' +
        '<form class="promo-form" id="promoForm" novalidate>' +
          '<input class="promo-input" id="promoInput" name="promo" type="text" placeholder="Введите промокод" maxlength="32" autocomplete="off" spellcheck="false" aria-describedby="promoHint" value="' + esc(ui.promoDraft) + '"' + (feedback && feedback.type === 'error' ? ' data-autofocus' : '') + '>' +
          '<button class="promo-submit" type="submit">Активировать</button>' +
        '</form>' +
        '<p class="promo-hint" id="promoHint">' + hint + '</p>' +
        msg +
      '</div>' +
      '<button class="modal-close" type="button" data-action="close-modal" aria-label="Закрыть">×</button>' +
    '</div>' +
  '</div>';
}

function handleTopupAmount(amount) {
  if (ui.modalKind !== 'topup') return;
  const value = Math.round(Number(amount) || 0);
  const preset = topupPresetByAmount(value);
  if (!preset) return;
  const now = Date.now();
  if (topupGlobalRemaining(now) > 0) {
    updateTopupLock();
    return;
  }
  const unlockAt = now + preset.cooldown * 1000;
  setTopupUnlockAt(unlockAt);
  state.balance += value;
  saveState();
  bumpBalance();
  SoundFX.unlock();
  SoundFX.cash();
  renderHeader();
  renderTab(state.activeTab);
  showToast('Баланс пополнен на ' + formatMoney(value) + ' · следующее пополнение через ' + formatCountdown(preset.cooldown * 1000), 'success', 'plus');
  updateModalContent(buildTopupModal(), 'topup');
}

function handleApplyPromo() {
  if (ui.modalKind !== 'topup') return;
  const input = byId('promoInput');
  const raw = String(input ? input.value : ui.promoDraft || '').trim();
  const code = raw.toUpperCase();
  ui.promoDraft = raw;
  const used = ensurePromoState();
  const focusInput = function () {
    const nextInput = byId('promoInput');
    if (nextInput) {
      try { nextInput.focus({ preventScroll: true }); } catch (err) { nextInput.focus(); }
    }
  };
  if (!code) {
    ui.promoFeedback = { type: 'error', text: 'Введите промокод.' };
    updateModalContent(buildTopupModal(), 'topup');
    focusInput();
    return;
  }
  const promo = PROMO_CODES[code];
  if (!promo) {
    ui.promoFeedback = { type: 'error', text: 'Промокод не найден. Проверьте написание.' };
    updateModalContent(buildTopupModal(), 'topup');
    focusInput();
    return;
  }
  if (used[code]) {
    ui.promoFeedback = { type: 'error', text: 'Промокод ' + code + ' уже активирован.' };
    updateModalContent(buildTopupModal(), 'topup');
    focusInput();
    return;
  }
  markPromoUsed(code);
  state.balance += promo.amount;
  saveState();
  bumpBalance();
  SoundFX.unlock();
  SoundFX.dropRare();
  SoundFX.cash();
  launchConfetti(2, ['#a3e635', '#d9ff8a', '#ffc247', '#ffffff']);
  showToast('Промокод ' + code + ' активирован: +' + formatMoney(promo.amount), 'success', 'check');
  ui.promoDraft = '';
  ui.promoFeedback = { type: 'success', text: 'Промокод ' + code + ' активирован: +' + formatMoney(promo.amount) + ' зачислено на баланс.' };
  renderHeader();
  renderTab(state.activeTab);
  updateModalContent(buildTopupModal(), 'topup');
}

function refreshOpenQuestsModal() {
  if (ui.modalOpen && ui.modalKind === 'quests') updateModalContent(buildQuestsModal(), 'quests');
}

function trackQuest(id, amount) {
  ensureDailyState();
  const def = DAILY_QUEST_MAP[id];
  const q = state.daily.quests[id];
  if (!def || !q || q.claimed) return;
  const prev = Math.min(def.target, Math.max(0, Number(q.progress) || 0));
  if (prev >= def.target) return;
  const inc = Math.max(1, Math.floor(Number(amount) || 1));
  const next = Math.min(def.target, prev + inc);
  if (next === prev) return;
  q.progress = next;
  saveState();
  renderHeader();
  refreshOpenQuestsModal();
  if (next >= def.target) {
    showToast('Задание выполнено: ' + def.title + ' — заберите награду', 'success', 'check');
  }
}

function renderDailyUI() {
  ensureDailyState();
  const busy = ui.spinning || ui.upgradeSpinning || ui.battleBusy || ui.contractCrafting;
  const bonusBtn = byId('dailyBonusBtn');
  const bonusState = byId('dailyBonusState');
  const bonusReady = !isBonusClaimedToday();
  if (bonusBtn) {
    bonusBtn.classList.toggle('is-ready', bonusReady);
    bonusBtn.disabled = busy;
    bonusBtn.setAttribute('aria-label', bonusReady ? 'Бонус дня доступен — забрать' : 'Бонус дня получен. До следующего бонуса ' + formatCountdown(msUntilNextDay()));
  }
  if (bonusState) {
    if (bonusReady) {
      bonusState.textContent = 'Забрать!';
      bonusState.removeAttribute('data-daily-countdown');
    } else {
      const text = formatCountdown(msUntilNextDay());
      bonusState.textContent = text;
      bonusState.setAttribute('data-daily-countdown', '');
    }
  }
  let claimedCount = 0;
  let claimable = 0;
  let completed = 0;
  DAILY_QUESTS.forEach(function (def) {
    const q = state.daily.quests[def.id];
    if (!q) return;
    if (q.claimed) {
      claimedCount += 1;
      completed += 1;
    } else if (q.progress >= def.target) {
      claimable += 1;
      completed += 1;
    }
  });
  const questsBtn = byId('dailyQuestsBtn');
  const questsState = byId('dailyQuestsState');
  const questsBadge = byId('dailyQuestsBadge');
  if (questsBtn) {
    questsBtn.classList.toggle('is-ready', claimable > 0);
    questsBtn.disabled = busy;
    questsBtn.setAttribute('aria-label', 'Ежедневные задания. Выполнено ' + completed + ' из ' + DAILY_QUESTS.length + (claimable > 0 ? ', готово к получению: ' + claimable : ''));
  }
  if (questsState) questsState.textContent = claimable > 0 ? 'Награда!' : claimedCount + '/' + DAILY_QUESTS.length;
  if (questsBadge) {
    questsBadge.textContent = String(claimable);
    questsBadge.hidden = claimable === 0;
  }
}

function dailyTick() {
  const rolled = ensureDailyState();
  if (rolled) {
    renderHeader();
    const activity = ui.spinning || ui.upgradeSpinning || ui.battleBusy || ui.contractCrafting || !!state.pendingDrop || !!state.pendingMulti || !!state.pendingUpgrade || !!state.pendingContract;
    if (!activity) renderTab(state.activeTab);
    if (ui.modalOpen && ui.modalKind === 'daily-bonus') updateModalContent(buildDailyBonusModal(), 'daily-bonus');
    else if (ui.modalOpen && ui.modalKind === 'quests') updateModalContent(buildQuestsModal(), 'quests');
  }
  const nodes = document.querySelectorAll('[data-daily-countdown]');
  if (nodes.length) {
    const text = formatCountdown(msUntilNextDay());
    for (let i = 0; i < nodes.length; i += 1) nodes[i].textContent = text;
  }
  updateTopupLock();
}

function handleOpenDailyBonus() {
  if (ui.spinning || ui.upgradeSpinning || ui.battleBusy || ui.contractCrafting || ui.modalOpen) return;
  ensureDailyState();
  SoundFX.unlock();
  SoundFX.click();
  openModal(buildDailyBonusModal(), 'daily-bonus');
}

function handleOpenDailyQuests() {
  if (ui.spinning || ui.upgradeSpinning || ui.battleBusy || ui.contractCrafting || ui.modalOpen) return;
  ensureDailyState();
  SoundFX.unlock();
  SoundFX.click();
  openModal(buildQuestsModal(), 'quests');
}

function handleClaimDailyBonus(safeId) {
  if (ui.modalKind !== 'daily-bonus') return;
  ensureDailyState();
  const safe = DAILY_SAFE_MAP[safeId];
  if (!safe) return;
  const bonus = state.daily.bonus;
  const today = todayKey();
  if (bonus.lastClaimDate === today) return;
  const streak = bonus.lastClaimDate === yesterdayKey() ? Math.max(0, Number(bonus.streak) || 0) + 1 : 1;
  const mult = bonusMultiplier(streak);
  const raw = safe.min + Math.random() * (safe.max - safe.min);
  const amount = clampNumber(Math.round((raw * mult) / 10) * 10, DAILY_BONUS_MIN, DAILY_BONUS_MAX);
  bonus.lastClaimDate = today;
  bonus.streak = streak;
  bonus.lastAmount = amount;
  bonus.totalClaimed = (Number(bonus.totalClaimed) || 0) + amount;
  state.balance += amount;
  saveState();
  bumpBalance();
  SoundFX.unlock();
  SoundFX.dropRare();
  SoundFX.cash();
  launchConfetti(safe.id === 'gold' ? 2 : 1, safe.confetti);
  showToast('Бонус дня: +' + formatMoney(amount) + ' на баланс · серия ' + streak + ' ' + pluralDays(streak), 'success', 'coins');
  renderHeader();
  renderTab(state.activeTab);
  updateModalContent(buildBonusResultMarkup(amount, streak, safe), 'daily-bonus');
}

function handleClaimQuest(questId) {
  if (ui.modalKind !== 'quests') return;
  ensureDailyState();
  const def = DAILY_QUEST_MAP[questId];
  const q = state.daily.quests[questId];
  if (!def || !q || q.claimed || q.progress < def.target) return;
  q.claimed = true;
  state.balance += def.reward;
  ui.justClaimedQuest = questId;
  saveState();
  bumpBalance();
  SoundFX.unlock();
  SoundFX.dropRare();
  SoundFX.cash();
  launchConfetti(def.reward >= 750 ? 2 : 1, ['#ffc247', '#ffe7a6', '#37e6a1', '#ffffff']);
  showToast('Награда за задание: +' + formatMoney(def.reward) + ' на баланс', 'success', 'coins');
  renderHeader();
  renderTab(state.activeTab);
  updateModalContent(buildQuestsModal(), 'quests');
  clearTimeout(ui.questFlashTimer);
  ui.questFlashTimer = setTimeout(function () { ui.justClaimedQuest = null; }, 900);
}

/* ============================================================
   LIVE DROP FEED
   ============================================================ */

function isTopDrop(item) {
  return !!item && (item.rarity === 'covert' || item.rarity === 'gold');
}

function isFeedWorthy(item) {
  return !!item && (item.rarity === 'gold' || item.price >= 1800);
}

function randomLivePlayer() {
  return LIVE_PLAYER_NAMES[Math.floor(Math.random() * LIVE_PLAYER_NAMES.length)];
}

function makeLiveEntry(item, isYou) {
  return {
    itemId: item.id,
    caseId: ITEM_CASE_MAP[item.id] || state.selectedCase || 'starter',
    player: isYou ? 'ВЫ' : randomLivePlayer(),
    isYou: !!isYou,
    top: isTopDrop(item)
  };
}

function liveCardHtml(entry) {
  const item = ITEM_MAP[entry.itemId];
  if (!item) return '';
  const playerHtml = entry.isYou
    ? '<b>ВЫ</b>'
    : esc(entry.player || 'Player');
  return '<button class="live-card rarity-' + item.rarity + (entry.isYou ? ' is-you' : '') + '" type="button" data-action="live-card" data-case-id="' + esc(entry.caseId) + '" style="--rarity:' + rarityColor(item.rarity) + ';" title="Открыть кейс «' + esc((CASE_MAP[entry.caseId] || {}).name || '') + '»">' +
    '<span class="live-card__stripe"></span>' +
    '<span class="live-card__art">' + weaponArt(item) + '</span>' +
    '<span class="live-card__meta">' +
      '<span class="live-card__player' + (entry.isYou ? ' is-you' : '') + '">' + playerHtml + '</span>' +
      '<span class="live-card__item"><strong>' + esc(item.weapon) + '</strong> · ' + esc(item.skin) + '</span>' +
      '<span class="live-card__price">' + formatMoney(item.price) + '</span>' +
    '</span>' +
    '</button>';
}

function addLiveCard(item, isYou, animate) {
  if (!item) return;
  const entry = makeLiveEntry(item, isYou);
  ui.liveItems.unshift(entry);
  if (ui.liveItems.length > 40) ui.liveItems.length = 40;
  const rail = byId('liveFeedRail');
  if (!rail) return;
  if (ui.liveFilter !== 'all' && !entry.top && !entry.isYou) return;
  const tpl = document.createElement('template');
  tpl.innerHTML = liveCardHtml(entry);
  const card = tpl.content.firstElementChild;
  if (!card) return;
  if (animate) card.classList.add('is-entering');
  rail.insertBefore(card, rail.firstChild);
  while (rail.children.length > 30) rail.removeChild(rail.lastElementChild);
  if (animate) {
    setTimeout(function () { card.classList.remove('is-entering'); }, 700);
  }
}

function renderLiveFeedRail() {
  const rail = byId('liveFeedRail');
  if (!rail) return;
  const list = ui.liveItems.filter(function (entry) {
    return ui.liveFilter === 'all' || entry.top || entry.isYou;
  }).slice(0, 30);
  rail.innerHTML = list.map(liveCardHtml).join('');
  rail.scrollLeft = 0;
}

function renderLiveOnline() {
  const el = byId('liveOnline');
  if (el) el.innerHTML = '<i></i>' + ui.online + ' online';
}

function pickLiveItem() {
  const roll = Math.random();
  const tier = roll < 0.55 ? 'classified' : roll < 0.85 ? 'covert' : 'gold';
  let pool = LIVE_TIER_POOLS[tier] || [];
  if (!pool.length) {
    const tiers = ['classified', 'covert', 'gold'];
    for (let i = 0; i < tiers.length; i += 1) {
      if (LIVE_TIER_POOLS[tiers[i]] && LIVE_TIER_POOLS[tiers[i]].length) {
        pool = LIVE_TIER_POOLS[tiers[i]];
        break;
      }
    }
  }
  if (!pool.length) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}

function spawnRandomLiveDrop() {
  const item = pickLiveItem();
  if (!item) return;
  addLiveCard(item, false, true);
}

function seedLiveFeed() {
  ui.liveItems = [];
  for (let i = 0; i < 12; i += 1) {
    const item = pickLiveItem();
    if (!item) continue;
    ui.liveItems.unshift(makeLiveEntry(item, false));
  }
  renderLiveFeedRail();
}

function scheduleLiveFeed() {
  clearTimeout(ui.liveTimer);
  const delay = 3000 + Math.random() * 2000;
  ui.liveTimer = setTimeout(function () {
    spawnRandomLiveDrop();
    ui.online = clampNumber(ui.online + Math.floor(Math.random() * 7) - 3, 118, 264);
    renderLiveOnline();
    scheduleLiveFeed();
  }, delay);
}

function initLiveFeed() {
  renderLiveOnline();
  seedLiveFeed();
  scheduleLiveFeed();
}

function handleLiveFilter(filter) {
  const next = filter === 'top' ? 'top' : 'all';
  if (ui.liveFilter === next) return;
  ui.liveFilter = next;
  const buttons = document.querySelectorAll('.live-filter');
  for (let i = 0; i < buttons.length; i += 1) {
    const active = buttons[i].getAttribute('data-filter') === next;
    buttons[i].classList.toggle('is-active', active);
    buttons[i].setAttribute('aria-pressed', active ? 'true' : 'false');
  }
  renderLiveFeedRail();
  SoundFX.click();
}

function handleLiveCardClick(caseId) {
  const c = CASE_MAP[caseId];
  if (!c) return;
  if (ui.spinning || ui.upgradeSpinning || ui.battleBusy || ui.contractCrafting || ui.modalOpen) {
    showToast('Дождитесь завершения текущего действия', '', 'info');
    return;
  }
  clearTimeout(ui.sellAllTimer);
  ui.sellAllTimer = 0;
  ui.sellAllArmed = false;
  state.selectedCase = c.id;
  state.activeTab = 'cases';
  saveState();
  SoundFX.click();
  syncTabsUI();
  renderHeader();
  renderTab('cases');
  window.scrollTo(0, 0);
}

function pushLiveUserDrop(item) {
  if (!isFeedWorthy(item)) return;
  addLiveCard(item, true, true);
}

function pushLiveUserDrops(items) {
  if (!Array.isArray(items)) return;
  items.forEach(pushLiveUserDrop);
}

function openModal(markup, kind) {
  const root = byId('modalRoot');
  if (!root) return;
  clearTimeout(ui.modalClearTimer);
  ui.lastFocus = document.activeElement;
  root.innerHTML = markup;
  root.classList.add('is-open');
  document.body.classList.add('modal-open');
  ui.modalOpen = true;
  ui.modalKind = kind;
  renderHeader();
  requestAnimationFrame(function () {
    const target = root.querySelector('[data-autofocus]') || root.querySelector('button:not(:disabled)');
    if (target) {
      try { target.focus({ preventScroll: true }); } catch (err) { target.focus(); }
  }
});

Object.assign(SILHOUETTES, {
  'knife-karambit': function (c) {
    const body = '<path d="M100 110 C80 140 40 150 20 130 L40 110 C60 125 90 125 110 100 L140 80 C170 90 200 85 230 65 L250 50 C270 70 285 95 285 115 L265 130 C250 145 220 150 180 130 Z"/>' +
      '<path d="M240 50 L270 35 L285 55 L255 70 Z"/>';
    const details = '<path d="M30 80 L70 90 L85 70 L105 85 L75 110 L45 90 Z" fill="' + c.dark + '"/>' +
      '<path d="M50 85 L95 105" stroke="' + c.soft + '" stroke-width="3" opacity=".55" stroke-linecap="round"/>' +
      '<circle cx="65" cy="92" r="3.4" fill="' + c.soft + '" opacity=".55"/>' +
      '<circle cx="85" cy="82" r="3.4" fill="' + c.soft + '" opacity=".55"/>' +
      '<path d="M115 78 L165 50 L220 35" fill="none" stroke="' + c.soft + '" stroke-width="2" opacity=".5"/>' +
      '<path d="M240 60 L270 42 M255 55 L285 38" stroke="' + c.dark + '" stroke-width="2.5" opacity=".5"/>';
    return { body: body, details: details };
  },
  'knife-butterfly': function (c) {
    const body = '<path d="M80 90 L130 55 L180 45 L220 50 L200 70 L160 85 L130 80 Z"/>' +
      '<path d="M180 45 L220 30 L240 40 L210 60 Z"/>' +
      '<path d="M100 110 L60 130 L40 110 L70 90 Z"/>';
    const details = '<path d="M30 90 L75 105 L95 85 L110 100 L70 120 L35 105 Z" fill="' + c.dark + '"/>' +
      '<path d="M45 95 L85 110" stroke="' + c.soft + '" stroke-width="3" opacity=".55" stroke-linecap="round"/>' +
      '<circle cx="55" cy="98" r="3.2" fill="' + c.soft + '" opacity=".5"/>' +
      '<circle cx="75" cy="88" r="3.2" fill="' + c.soft + '" opacity=".5"/>' +
      '<path d="M140 55 L190 40 L230 30" fill="none" stroke="' + c.soft + '" stroke-width="2.2" opacity=".5"/>' +
      '<path d="M200 65 L225 52 M210 60 L235 48" stroke="' + c.dark + '" stroke-width="2.5" opacity=".5"/>';
    return { body: body, details: details };
  },
  'knife-m9': function (c) {
    const body = '<path d="M110 80 L170 36 L250 20 L290 34 L275 58 L225 86 L160 102 L130 100 Z"/>' +
      '<path d="M250 20 L290 34 L286 46 L250 32 Z"/>';
    const details = '<path d="M24 100 L100 68 L132 80 L118 104 L44 130 L22 120 Z" fill="' + c.dark + '"/>' +
      '<path d="M36 100 L96 74" stroke="' + c.soft + '" stroke-width="3.5" opacity=".55" stroke-linecap="round"/>' +
      '<circle cx="58" cy="106" r="3.6" fill="' + c.soft + '" opacity=".55"/>' +
      '<circle cx="90" cy="92" r="3.6" fill="' + c.soft + '" opacity=".55"/>' +
      '<path d="M130 72 L178 42 L232 28" fill="none" stroke="' + c.soft + '" stroke-width="2.2" opacity=".55"/>' +
      '<path d="M252 40 L272 50 M248 48 L264 58" stroke="' + c.dark + '" stroke-width="2.5" opacity=".5"/>' +
      '<path d="M126 86 L150 62" stroke="' + c.dark + '" stroke-width="2" opacity=".4"/>';
    return { body: body, details: details };
  },
  'knife-skeleton': function (c) {
    const body = '<path d="M115 85 L185 45 L255 30 L285 42 L260 65 L190 95 L140 105 L125 100 Z"/>' +
      '<path d="M250 30 L280 42 L275 54 L245 42 Z"/>';
    const details = '<path d="M28 95 L98 65 L128 78 L115 102 L45 125 L25 115 Z" fill="' + c.dark + '"/>' +
      '<path d="M38 95 L94 72" stroke="' + c.soft + '" stroke-width="3" opacity=".5" stroke-linecap="round"/>' +
      '<circle cx="58" cy="100" r="3.2" fill="' + c.soft + '" opacity=".5"/>' +
      '<circle cx="88" cy="88" r="3.2" fill="' + c.soft + '" opacity=".5"/>' +
      '<path d="M140 70 L220 50 L255 38" fill="none" stroke="' + c.soft + '" stroke-width="2.2" opacity=".5"/>' +
      '<path d="M205 60 L255 55 L230 75 L180 90 Z" fill="' + c.dark + '" opacity=".28"/>';
    return { body: body, details: details };
  },
  gloves: function (c) {
    const body = '<path d="M50 40 L120 25 L190 30 L230 55 L210 120 L150 135 L80 125 L40 100 Z"/>' +
      '<path d="M130 30 L140 15 L155 25 L145 40 Z"/>' +
      '<path d="M165 40 L180 20 L195 35 L180 50 Z"/>' +
      '<path d="M100 55 L110 40 L125 50 L115 65 Z"/>' +
      '<path d="M70 75 L80 60 L95 70 L85 85 Z"/>';
    const details = '<path d="M60 60 L110 50 L130 65 L100 90 L50 80 Z" fill="' + c.dark + '"/>' +
      '<path d="M70 65 L100 80" stroke="' + c.soft + '" stroke-width="2.5" opacity=".5" stroke-linecap="round"/>' +
      '<circle cx="80" cy="70" r="2.8" fill="' + c.soft + '" opacity=".5"/>' +
      '<circle cx="95" cy="60" r="2.8" fill="' + c.soft + '" opacity=".5"/>' +
      '<path d="M140 45 L165 65 L155 85" fill="none" stroke="' + c.soft + '" stroke-width="2" opacity=".5"/>' +
      '<path d="M170 75 L185 68 L200 80" stroke="' + c.dark + '" stroke-width="2" opacity=".4"/>';
    return { body: body, details: details };
  }
});
}

function closeModal() {
  const root = byId('modalRoot');
  if (!root || !ui.modalOpen) return;
  root.classList.remove('is-open');
  document.body.classList.remove('modal-open');
  ui.modalOpen = false;
  ui.modalKind = null;
  renderHeader();
  clearTimeout(ui.modalClearTimer);
  ui.modalClearTimer = setTimeout(function () {
    if (root && !root.classList.contains('is-open')) root.innerHTML = '';
  }, 280);
  if (ui.lastFocus && typeof ui.lastFocus.focus === 'function' && document.contains(ui.lastFocus)) {
    try { ui.lastFocus.focus({ preventScroll: true }); } catch (err) {}
  }
  ui.lastFocus = null;
}

function inventoryTotal() {
  return state.inventory.reduce(function (sum, entry) {
    const item = ITEM_MAP[entry.itemId];
    return sum + (item ? item.price : 0);
  }, 0);
}

function renderInventory() {
  const root = byId('inventoryRoot');
  if (!root) return;
  const count = state.inventory.length;
  const total = inventoryTotal();
  let html = '<div class="section-head section-head--compact">' +
    '<div>' +
      '<div class="eyebrow"><span class="eyebrow-dot"></span>INVENTORY</div>' +
      '<h2 class="page-title">Ваш <span class="text-gold">инвентарь</span></h2>' +
      '<p class="page-sub">Все выбитые скины хранятся здесь. Продавайте их по отдельности или обменивайте в апгрейде на более дорогие.</p>' +
    '</div>';
  if (count > 0) {
    html += '<div class="portfolio-card">' +
      '<div class="portfolio-card__item"><span>Предметов</span><strong>' + count + '</strong></div>' +
      '<div class="portfolio-card__divider"></div>' +
      '<div class="portfolio-card__item"><span>Стоимость</span><strong>' + formatMoney(total) + '</strong></div>' +
      '<button class="btn btn-danger-soft' + (ui.sellAllArmed ? ' is-armed' : '') + '" type="button" data-action="sell-all">' +
        icon(ui.sellAllArmed ? 'check' : 'coins') + (ui.sellAllArmed ? 'Подтвердить · ' + formatMoney(total) : 'Продать всё') +
      '</button>' +
      '</div>';
  }
  html += '</div>';

  if (count === 0) {
    html += '<div class="empty-state">' +
      '<div class="empty-state__visual">' + icon('inventory') + '</div>' +
      '<h3>Инвентарь пока пуст</h3>' +
      '<p>Откройте первый кейс — выпавшие скины можно оставить здесь, продать или обменять в апгрейде.</p>' +
      '<button class="btn btn-gold btn-lg" type="button" data-action="switch-tab" data-tab="cases">' + icon('case') + 'Перейти к кейсам</button>' +
      '</div>';
  } else {
    html += '<div class="inventory-grid">';
    state.inventory.forEach(function (entry, index) {
      const item = ITEM_MAP[entry.itemId];
      if (!item) return;
      const gold = item.rarity === 'gold';
      html += '<article class="inv-card rarity-' + item.rarity + '" style="animation-delay:' + Math.min(index * 28, 220) + 'ms">' +
        '<div class="inv-card__top">' +
          '<span class="inv-card__index">#' + String(index + 1).padStart(2, '0') + '</span>' +
          (gold
            ? '<span class="inv-card__star" aria-label="' + esc(rarityFullLabel(item.rarity)) + '">★</span>'
            : '<span class="rarity-label"><span class="rarity-dot"></span>' + esc(rarityLabel(item.rarity)) + '</span>') +
        '</div>' +
        '<div class="inv-card__art">' + weaponArt(item) + '</div>' +
        '<div class="inv-card__info">' +
          '<div class="inv-name"><span class="inv-weapon">' + esc(item.weapon) + '</span><span class="inv-skin">' + esc(item.skin) + '</span></div>' +
          '<div class="inv-card__price-row">' +
            '<span class="inv-price">' + formatMoney(item.price) + '</span>' +
            '<button class="btn-sell" type="button" data-action="sell-item" data-uid="' + esc(entry.uid) + '">' + icon('coins') + 'Продать</button>' +
          '</div>' +
        '</div>' +
        '</article>';
    });
    html += '</div>';
  }
  root.innerHTML = html;
}

function handleSellItem(uid) {
  if (isBusy()) return;
  let index = -1;
  for (let i = 0; i < state.inventory.length; i += 1) {
    if (state.inventory[i].uid === uid) { index = i; break; }
  }
  if (index < 0) {
    renderInventory();
    return;
  }
  const entry = state.inventory[index];
  const item = ITEM_MAP[entry.itemId];
  if (!item) {
    state.inventory.splice(index, 1);
    saveState();
    renderInventory();
    return;
  }
  state.inventory.splice(index, 1);
  state.balance += item.price;
  if (ui.selectedUid === uid) ui.selectedUid = null;
  ui.sellAllArmed = false;
  clearTimeout(ui.sellAllTimer);
  ui.sellAllTimer = 0;
  saveState();
  bumpBalance();
  SoundFX.cash();
  renderHeader();
  renderInventory();
  showToast('Продано: ' + item.weapon + ' | ' + item.skin + ' · +' + formatMoney(item.price), 'success', 'coins');
}

function handleSellAll() {
  if (isBusy() || !state.inventory.length) return;
  if (!ui.sellAllArmed) {
    ui.sellAllArmed = true;
    renderInventory();
    SoundFX.click();
    clearTimeout(ui.sellAllTimer);
    ui.sellAllTimer = setTimeout(function () {
      ui.sellAllTimer = 0;
      ui.sellAllArmed = false;
      if (state.activeTab === 'inventory' && !isBusy()) renderInventory();
    }, 3200);
    return;
  }
  clearTimeout(ui.sellAllTimer);
  ui.sellAllTimer = 0;
  ui.sellAllArmed = false;
  const total = inventoryTotal();
  const count = state.inventory.length;
  state.inventory = [];
  state.balance += total;
  ui.selectedUid = null;
  saveState();
  bumpBalance();
  SoundFX.cash();
  renderHeader();
  renderInventory();
  showToast('Продано предметов: ' + count + ' на ' + formatMoney(total), 'success', 'coins');
}

function renderTab(tab) {
  if (tab === 'cases') renderCases();
  else if (tab === 'upgrade') renderUpgrade();
  else if (tab === 'battles') renderBattles();
  else if (tab === 'contracts') renderContracts();
  else renderInventory();
}

function syncTabsUI() {
  TABS.forEach(function (tab) {
    const panel = byId('tab-' + tab);
    if (panel) panel.hidden = tab !== state.activeTab;
  });
  const navIds = { cases: 'navCases', upgrade: 'navUpgrade', battles: 'navBattles', contracts: 'navContracts', inventory: 'navInventory' };
  TABS.forEach(function (tab) {
    const btn = byId(navIds[tab]);
    if (!btn) return;
    const active = tab === state.activeTab;
    btn.classList.toggle('is-active', active);
    if (active) btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  });
}

function handleSwitchTab(tab) {
  if (TABS.indexOf(tab) < 0) return;
  if (ui.spinning || ui.upgradeSpinning || ui.battleBusy || ui.contractCrafting) return;
  if (state.activeTab === tab) return;
  clearTimeout(ui.sellAllTimer);
  ui.sellAllTimer = 0;
  ui.sellAllArmed = false;
  if (state.activeTab === 'upgrade') ui.addCash = 0;
  state.activeTab = tab;
  saveState();
  SoundFX.click();
  syncTabsUI();
  renderHeader();
  renderTab(tab);
  window.scrollTo(0, 0);
}

function handleTopup() {
  if (ui.spinning || ui.upgradeSpinning || ui.battleBusy || ui.contractCrafting || ui.modalOpen) return;
  SoundFX.unlock();
  SoundFX.click();
  ui.promoFeedback = null;
  ui.promoDraft = '';
  openModal(buildTopupModal(), 'topup');
}

function syncFastModeUI() {
  const btn = byId('fastToggle');
  if (!btn) return;
  const on = !!state.fastMode;
  btn.classList.toggle('is-on', on);
  btn.setAttribute('aria-checked', on ? 'true' : 'false');
  const hint = btn.querySelector('.fast-toggle__hint');
  if (hint) hint.textContent = on ? '1.2 с · резкое торможение' : '5.2 с · напряжённый финиш';
  const stateEl = btn.querySelector('.fast-toggle__state');
  if (stateEl) stateEl.textContent = on ? 'ВКЛ' : 'ВЫКЛ';
}

function handleToggleFastMode() {
  if (isBusy()) return;
  state.fastMode = !state.fastMode;
  saveState();
  SoundFX.unlock();
  SoundFX.click();
  syncFastModeUI();
  showToast(state.fastMode ? '⚡ Быстрое открытие включено · 1.2 с' : 'Быстрое открытие выключено · 5.2 с', state.fastMode ? 'success' : '', 'bolt');
}

function handleToggleSound() {
  const enabled = SoundFX.toggleMute();
  state.sound = enabled;
  saveState();
  renderHeader();
  if (enabled) {
    SoundFX.unlock();
    SoundFX.click();
  }
  showToast(enabled ? 'Звук включён' : 'Звук выключен', enabled ? 'success' : '', enabled ? 'soundOn' : 'soundOff');
}

document.addEventListener('error', handleWeaponImageError, true);

document.addEventListener('click', function (event) {
  const target = event.target && event.target.closest ? event.target.closest('[data-action]') : null;
  if (!target) return;
  const action = target.getAttribute('data-action');
  if (action === 'switch-tab') handleSwitchTab(target.getAttribute('data-tab'));
  else if (action === 'select-case') handleSelectCase(target.getAttribute('data-case-id'));
  else if (action === 'open-case') handleOpenCase(target.getAttribute('data-case-id'));
  else if (action === 'topup') handleTopup();
  else if (action === 'topup-amount') handleTopupAmount(target.getAttribute('data-amount'));
  else if (action === 'open-daily-bonus') handleOpenDailyBonus();
  else if (action === 'open-daily-quests') handleOpenDailyQuests();
  else if (action === 'claim-daily-bonus') handleClaimDailyBonus(target.getAttribute('data-safe'));
  else if (action === 'claim-quest') handleClaimQuest(target.getAttribute('data-quest'));
  else if (action === 'close-modal') closeModal();
  else if (action === 'toggle-fast-mode') handleToggleFastMode();
  else if (action === 'toggle-sound') handleToggleSound();
  else if (action === 'drop-keep') handleDropChoice('keep');
  else if (action === 'drop-sell') handleDropChoice('sell');
  else if (action === 'pick-upgrade-item') handlePickUpgradeItem(target.getAttribute('data-uid'));
  else if (action === 'pick-upgrade-target') handlePickUpgradeTarget(target.getAttribute('data-target-id'));
  else if (action === 'cash-quick') handleCashQuick(target.getAttribute('data-cash-mode'));
  else if (action === 'start-upgrade') handleStartUpgrade();
  else if (action === 'sell-item') handleSellItem(target.getAttribute('data-uid'));
  else if (action === 'sell-all') handleSellAll();
  else if (action === 'result-close') handleResultClose();
  else if (action === 'upgrade-filter') handleUpgradeFilter(target.getAttribute('data-filter'));
  else if (action === 'cases-filter') handleCasesFilter(target.getAttribute('data-filter'));
  else if (action === 'live-filter') handleLiveFilter(target.getAttribute('data-filter'));
  else if (action === 'live-card') handleLiveCardClick(target.getAttribute('data-case-id'));
  else if (action === 'set-multi-open') handleSetMultiOpen(target.getAttribute('data-count'));
  else if (action === 'multi-drop-keep') handleMultiDropChoice('keep');
  else if (action === 'multi-drop-sell') handleMultiDropChoice('sell');
  else if (action === 'battle-toggle-case') handleBattleToggleCase(target.getAttribute('data-case-id'));
  else if (action === 'battle-create') handleCreateBattle();
  else if (action === 'battle-rematch') handleBattleRematch();
  else if (action === 'battle-reset') handleBattleReset();
  else if (action === 'contract-toggle-item') handleContractToggleItem(target.getAttribute('data-uid'));
  else if (action === 'contract-clear') handleContractClear();
  else if (action === 'contract-submit') handleStartContract();
  else if (action === 'modal-backdrop') {
    if (event.target !== target) return;
    if (ui.modalKind === 'result') handleResultClose();
    else if (ui.modalKind === 'daily-bonus' || ui.modalKind === 'quests' || ui.modalKind === 'topup') closeModal();
  }
});

document.addEventListener('submit', function (event) {
  const form = event.target;
  if (!form || form.id !== 'promoForm') return;
  event.preventDefault();
  handleApplyPromo();
});

document.addEventListener('input', function (event) {
  const target = event.target;
  if (!target || !target.id) return;
  if (target.id === 'cashInput') handleCashChange(target.value, 'input');
  else if (target.id === 'cashRange') handleCashChange(target.value, 'range');
  else if (target.id === 'upgrade-search') handleUpgradeSearch(target.value);
  else if (target.id === 'case-search') handleCaseSearch(target.value);
  else if (target.id === 'promoInput') ui.promoDraft = target.value;
});

document.addEventListener('change', function (event) {
  const target = event.target;
  if (target && target.id === 'cashInput') {
    const entry = getSelectedEntry();
    if (!entry) return;
    const targetItem = ITEM_MAP[state.upgradeTargetId] || TARGETS[0];
    const calc = getUpgradeCalc(entry, targetItem);
    target.value = String(calc.addCash);
  }
});

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') {
    if (ui.modalOpen && ui.modalKind === 'result') {
      event.preventDefault();
      handleResultClose();
    } else if (ui.modalOpen && (ui.modalKind === 'daily-bonus' || ui.modalKind === 'quests' || ui.modalKind === 'topup')) {
      event.preventDefault();
      closeModal();
    }
    return;
  }
  if (event.key !== 'Tab' || !ui.modalOpen) return;
  const root = byId('modalRoot');
  if (!root) return;
  const focusable = root.querySelectorAll('button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])');
  if (!focusable.length) {
    event.preventDefault();
    return;
  }
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  const active = document.activeElement;
  if (event.shiftKey) {
    if (active === first || !root.contains(active)) {
      event.preventDefault();
      last.focus();
    }
  } else if (active === last || !root.contains(active)) {
    event.preventDefault();
    first.focus();
  }
});

let resizeTimer = 0;

window.addEventListener('resize', function () {
  resizeFx();
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(function () {
    if (state.activeTab === 'cases' && !ui.spinning && !ui.modalOpen) {
      centerIdleRibbons();
    }
  }, 120);
});

function unlockOnGesture() {
  SoundFX.unlock();
}

document.addEventListener('pointerdown', unlockOnGesture, { once: true, passive: true });

document.addEventListener('keydown', unlockOnGesture, { once: true });

function casesSearchHaystack(c) {
  const pool = CASE_POOLS[c.id];
  const parts = [c.name, c.tagline, c.desc];
  if (pool) pool.items.forEach(function (e) { parts.push(e.item.weapon + ' ' + e.item.skin); });
  return parts.join(' ').toLowerCase();
}

function applyCasesSearchFilter() {
  const root = byId('casesRoot');
  if (!root) return;
  const q = String(ui.casesSearch || '').trim().toLowerCase();
  const cards = root.querySelectorAll('.case-card');
  let shown = 0;
  for (let i = 0; i < cards.length; i += 1) {
    const card = cards[i];
    const c = CASE_MAP[card.getAttribute('data-case-id')];
    const match = !q || (c && casesSearchHaystack(c).indexOf(q) >= 0);
    card.style.display = match ? '' : 'none';
    if (match) shown += 1;
  }
  const grid = root.querySelector('.cases-grid');
  if (!grid) return;
  let empty = byId('casesSearchEmpty');
  if (!empty) {
    empty = document.createElement('div');
    empty.id = 'casesSearchEmpty';
    empty.style.cssText = 'display:none;margin:0 0 18px;padding:22px;text-align:center;color:#9aa6b8;border:1px dashed rgba(255,255,255,.14);border-radius:16px;';
    grid.parentNode.insertBefore(empty, grid.nextSibling);
  }
  empty.textContent = q ? 'Ничего не найдено по запросу «' + String(ui.casesSearch || '').trim() + '»' : '';
  empty.style.display = q && shown === 0 ? '' : 'none';
}

function decorateCasesView() {
  const root = byId('casesRoot');
  if (!root) return;
  const sub = root.querySelector('.page-sub');
  if (sub && sub.textContent.indexOf('Шестнадцать кейсов') >= 0) {
    sub.textContent = sub.textContent.replace('Шестнадцать кейсов', String(CASES.length) + ' кейсов');
  }
  const highlight = root.querySelector('.head-highlights .highlight strong');
  if (highlight && /кейс/.test(highlight.textContent)) highlight.textContent = CASES.length + ' кейсов';
  let wrap = byId('casesSearchWrap');
  if (!wrap) {
    wrap = document.createElement('div');
    wrap.id = 'casesSearchWrap';
    wrap.className = 'filter-search case-search';
    wrap.innerHTML = '<span class="search-ico">' + icon('info') + '</span>' +
      '<input type="text" id="case-search" placeholder="Поиск кейса или скина..." aria-label="Поиск по кейсам и скинам" autocomplete="off">';
    const filters = root.querySelector('.cases-filters');
    if (filters && filters.parentNode) filters.parentNode.insertBefore(wrap, filters);
  }
  const input = byId('case-search');
  if (input && input.value !== ui.casesSearch) input.value = ui.casesSearch;
  applyCasesSearchFilter();
}

function handleCaseSearch(value) {
  ui.casesSearch = String(value || '');
  applyCasesSearchFilter();
}

function wrapCasesSearch() {
  if (wrapCasesSearch.done || typeof renderCases !== 'function') return;
  wrapCasesSearch.done = true;
  const baseRender = renderCases;
  window.renderCases = function (ribbonsOverride) {
    baseRender(ribbonsOverride);
    decorateCasesView();
  };
}

function init() {
  SoundFX.setEnabled(state.sound);
  fillIcons(document);
  resizeFx();
  if (window.MarketSync) MarketSync.installRebalance();
  if (state.marketPrices) applyPriceMap(state.marketPrices);
  if (window.MarketSync) MarketSync.reapplyPrices();
  rebalanceCasePools();
  refreshTargets();
  wrapCasesSearch();
  initLiveFeed();
  let startupResult = null;
  if (!state.pendingDrop && !state.pendingMulti && state.pendingUpgrade) {
    startupResult = finalizeUpgrade(state.pendingUpgrade);
  }
  let startupContract = null;
  if (state.pendingContract) {
    const pendingContract = state.pendingContract;
    const contractItem = ITEM_MAP[pendingContract.itemId];
    state.pendingContract = null;
    if (contractItem) {
      state.inventory.push({ uid: makeUid(), itemId: contractItem.id });
      pushLiveUserDrop(contractItem);
    }
    saveState();
    startupContract = contractItem || null;
  }
  syncTabsUI();
  ensureDailyState();
  renderHeader();
  renderTab(state.activeTab);
  syncFastModeUI();
  clearInterval(ui.dailyTimer);
  ui.dailyTimer = setInterval(dailyTick, 1000);
  if (state.pendingDrop) {
    showDropModal();
  } else if (state.pendingMulti) {
    showMultiDropModal();
  } else if (startupResult) {
    renderHeader();
    renderTab(state.activeTab);
    showUpgradeResult(startupResult);
  } else if (startupContract) {
    renderHeader();
    renderTab(state.activeTab);
    showContractResult(startupContract, null);
  }
  window.__CS2_DEBUG__ = {
    getState: function () { return JSON.parse(JSON.stringify(state)); },
    getUi: function () {
      return {
        selectedUid: ui.selectedUid,
        addCash: ui.addCash,
        spinning: ui.spinning,
        upgradeSpinning: ui.upgradeSpinning,
        battleBusy: ui.battleBusy,
        contractCrafting: ui.contractCrafting,
        sellAllArmed: ui.sellAllArmed,
        modalOpen: ui.modalOpen,
        modalKind: ui.modalKind,
        wheelAngle: ui.wheelAngle,
        liveFilter: ui.liveFilter,
        liveCount: ui.liveItems.length,
        priceSyncRuntime: ui.priceSyncRuntime,
        priceSyncInFlight: ui.priceSyncInFlight
      };
    },
    spawnLiveDrop: spawnRandomLiveDrop,
    pushUserDrop: function (itemId) {
      const item = ITEM_MAP[itemId];
      if (item) pushLiveUserDrop(item);
    },
    getPrices: function () {
      const out = {};
      ITEMS.forEach(function (item) { out[item.id] = item.price; });
      return out;
    },
    getCaseRtp: function () {
      const out = {};
      CASES.forEach(function (c) {
        const pool = CASE_POOLS[c.id];
        let ev = 0;
        let probSum = 0;
        pool.items.forEach(function (entry) {
          ev += (entry.chance / 100) * entry.item.price;
          probSum += entry.chance / 100;
        });
        out[c.id] = { price: c.price, basePrice: c.basePrice || c.price, ev: ev, rtp: ev / c.price, probSum: probSum, autoPrice: !!c.autoPrice };
      });
      return out;
    },
    startPriceSync: startPriceSync,
    rebalance: function () { rebalanceCasePools(); return window.__CS2_DEBUG__.getCaseRtp(); },
    constants: {
      STORAGE_KEY: STORAGE_KEY,
      ROULETTE_DURATION: ROULETTE_DURATION,
      ROULETTE_FAST_DURATION: ROULETTE_FAST_DURATION,
      RTP_TARGET: PRICE_SYNC.rtpTarget
    }
  };
  if (window.MarketSync) {
    MarketSync.start(function (res) {
      rebalanceCasePools();
      refreshTargets();
      state.marketPrices = buildPriceSnapshot();
      state.priceSync = { status: 'synced', source: res.source || 'ByMykel CSGO-API', updatedAt: Date.now(), rate: res.rate || 0 };
      saveState();
      updatePriceSyncUI();
      refreshAfterPriceSync();
    });
  } else {
    clearTimeout(ui.priceSyncTimer);
    ui.priceSyncTimer = setTimeout(startPriceSync, 900);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
