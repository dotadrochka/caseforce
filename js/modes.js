'use strict';

/* CS2 DROP & UPGRADE — modes module: case roulette, upgrade wheel, 1v1 case battles and Trade-Up contracts. */

function poolEntryFor(caseDef, itemId) {
  const pool = CASE_POOLS[caseDef.id];
  if (!pool) return null;
  for (let i = 0; i < pool.items.length; i += 1) {
    if (pool.items[i].item.id === itemId) return pool.items[i];
  }
  return null;
}

function caseGoldChance(caseDef) {
  const pool = CASE_POOLS[caseDef.id];
  if (!pool) return 0;
  return pool.items.reduce(function (sum, entry) {
    return sum + (entry.item.rarity === 'gold' ? entry.chance : 0);
  }, 0);
}

function buildRibbon(caseDef, winIndex, winItem) {
  const pool = CASE_POOLS[caseDef.id].items;
  const ribbon = [];
  for (let i = 0; i < ROULETTE_ITEMS; i += 1) {
    if (winItem && i === winIndex) ribbon.push(winItem);
    else ribbon.push(pickWeighted(pool));
  }
  return ribbon;
}

function rollCardHtml(item) {
  return '<div class="roll-card rarity-' + item.rarity + '" data-item-id="' + item.id + '">' +
    '<div class="roll-card__art">' + weaponArt(item) + '</div>' +
    '<div class="roll-card__name"><span class="rc-weapon">' + esc(item.weapon) + '</span><span class="rc-skin">' + esc(item.skin) + '</span></div>' +
    '<div class="roll-card__price">' + formatMoney(item.price) + '</div>' +
    '</div>';
}

function contentCardHtml(entry) {
  const item = entry.item;
  const r = RARITIES[item.rarity] || RARITIES.consumer;
  return '<article class="content-card rarity-' + item.rarity + '">' +
    '<div class="content-card__top">' +
      '<span class="rarity-label"><span class="rarity-dot"></span>' + esc(r.label) + '</span>' +
      '<span class="chance-tag">' + formatChance(entry.chance) + '%</span>' +
    '</div>' +
    '<div class="content-card__art">' + weaponArt(item) + '</div>' +
    '<div class="content-card__name"><span class="cc-weapon">' + esc(item.weapon) + '</span><span class="cc-skin">' + esc(item.skin) + '</span></div>' +
    '<div class="content-card__foot"><span class="cc-price">' + formatMoney(item.price) + '</span><span class="cc-type">' + esc(TYPE_LABELS[item.art.type] || 'Скин') + '</span></div>' +
    '</article>';
}

function caseCardHtml(c, selected) {
  const goldChance = caseGoldChance(c);
  return '<button class="case-card' + (selected ? ' is-selected' : '') + '" type="button" data-action="select-case" data-case-id="' + c.id + '" aria-pressed="' + (selected ? 'true' : 'false') + '" style="--case-accent:' + c.accent + ';--case-accent-2:' + c.accent2 + ';">' +
    '<span class="case-card__top">' +
      '<span class="case-card__index">CASE ' + c.index + '</span>' +
      '<span class="case-card__status">' + (selected ? 'Выбран' : 'Кейс') + '</span>' +
    '</span>' +
    '<span class="case-card__art">' + caseCrateArt(c) + '</span>' +
    '<span class="case-card__body">' +
      '<span class="case-card__name">' + esc(c.name) + '</span>' +
      '<span class="case-card__tagline">' + esc(c.tagline) + '</span>' +
      '<span class="case-card__foot">' +
        '<span class="case-card__price">' + formatMoney(c.price) + '</span>' +
        '<span class="case-card__cta">К кейсу' + icon('arrowRight') + '</span>' +
      '</span>' +
    '</span>' +
    '</button>';
}

function casesHeroHtml() {
  return '<div class="section-head">' +
    '<div>' +
      '<div class="eyebrow"><span class="eyebrow-dot"></span>CS2 CASE OPENING SIMULATOR</div>' +
      '<h1 class="page-title">Открывай кейсы. <span class="text-gold">Собирай коллекцию.</span></h1>' +
      '<p class="page-sub">Шестнадцать кейсов с разными пулами: от копеечного «Бомж-фарма» до премиального «Ультра Миллионера» с шансом поймать топ-нож, перчатки или Dragon Lore. Каждый дроп можно оставить в инвентаре или сразу продать.</p>' +
    '</div>' +
    '<div class="head-highlights">' +
      '<div class="highlight"><span class="highlight__ico">' + icon('case') + '</span><div><strong>16 кейсов</strong><span>свои пулы и шансы</span></div></div>' +
      '<div class="highlight"><span class="highlight__ico">' + icon('spark') + '</span><div><strong>' + ITEMS.length + ' скина</strong><span>от ширпотреба до ножей</span></div></div>' +
      '<div class="highlight"><span class="highlight__ico">' + icon('shield') + '</span><div><strong>Автосохранение</strong><span>прогресс в браузере</span></div></div>' +
    '</div>' +
    '</div>';
}

function caseArenaHtml(c, selected, ribbons) {
  const lanes = Array.isArray(ribbons) && ribbons.length ? ribbons : [Array.isArray(ribbons) ? [] : ribbons];
  let count = lanes.length;
  if (!count) {
    count = 1;
    lanes.push(buildRibbon(c));
  }
  if (lanes.length === 1 && !lanes[0].length) lanes[0] = buildRibbon(c);
  const pool = CASE_POOLS[c.id].items;
  const goldChance = caseGoldChance(c);
  let bestEntry = pool[0];
  for (let i = 1; i < pool.length; i += 1) {
    if (pool[i].item.price > bestEntry.item.price) bestEntry = pool[i];
  }
  const busy = isBusy();
  const totalCost = c.price * count;
  const canOpen = !busy && state.balance >= totalCost;
  let note;
  if (state.balance < totalCost) {
    note = 'Не хватает ' + formatMoney(totalCost - state.balance) + ' — пополните баланс в шапке.';
  } else if (busy) {
    note = 'Лента уже вращается — дождитесь результата.';
  } else if (count > 1) {
    note = 'Спишется ' + formatMoney(totalCost) + ' за ' + count + ' кейса, затем ' + count + ' ленты прокрутятся одновременно.' + (state.fastMode ? ' Режим: ⚡ быстрое открытие.' : '');
  } else {
    note = 'Сначала спишется ' + formatMoney(c.price) + ', затем выпадет случайный скин из пула.' + (state.fastMode ? ' Режим: ⚡ быстрое открытие.' : '');
  }
  const fastOn = !!state.fastMode;
  const multiButtons = MULTI_OPEN_OPTIONS.map(function (n) {
    const active = n === count;
    return '<button class="multi-switch__btn' + (active ? ' is-active' : '') + '" type="button" data-action="set-multi-open" data-count="' + n + '" aria-pressed="' + (active ? 'true' : 'false') + '"' + (busy ? ' disabled' : '') + ' title="Открыть ' + n + ' кейс(а)">x' + n + '</button>';
  }).join('');
  let rouletteHtml;
  if (count === 1) {
    rouletteHtml = '<div class="roulette" id="roulette">' +
      '<div class="roulette__viewport">' +
        '<div class="roulette__track" id="rouletteTrack">' + lanes[0].map(rollCardHtml).join('') + '</div>' +
      '</div>' +
      '<div class="roulette__fade roulette__fade--left"></div>' +
      '<div class="roulette__fade roulette__fade--right"></div>' +
      '<div class="roulette__marker"><span class="marker-arrow marker-arrow--top"></span><span class="marker-arrow marker-arrow--bottom"></span></div>' +
      '<div class="roulette__flash"></div>' +
    '</div>';
  } else {
    const lanesHtml = lanes.map(function (ribbon, idx) {
      return '<div class="roulette__lane" data-lane="' + idx + '">' +
        '<span class="roulette__lane-tag">ЛЕНТА ' + (idx + 1) + '</span>' +
        '<div class="roulette__viewport">' +
          '<div class="roulette__track roulette__track--lane" id="rouletteTrack' + idx + '" data-lane="' + idx + '">' + ribbon.map(rollCardHtml).join('') + '</div>' +
        '</div>' +
        '<div class="roulette__fade roulette__fade--left"></div>' +
        '<div class="roulette__fade roulette__fade--right"></div>' +
        '<div class="roulette__marker"><span class="marker-arrow marker-arrow--top"></span><span class="marker-arrow marker-arrow--bottom"></span></div>' +
      '</div>';
    }).join('');
    rouletteHtml = '<div class="roulette roulette--multi" id="roulette">' +
      '<div class="roulette-multi">' + lanesHtml + '</div>' +
      '<div class="roulette__flash"></div>' +
    '</div>';
  }
  return '<div class="case-arena" style="--case-accent:' + c.accent + ';--case-accent-2:' + c.accent2 + ';">' +
    '<div class="case-arena__info">' +
      '<div class="eyebrow"><span class="eyebrow-dot"></span>Выбранный кейс</div>' +
      '<h2 class="case-arena__name">' + esc(c.name) + '</h2>' +
      '<p class="case-arena__desc">' + esc(c.desc) + '</p>' +
      '<div class="case-facts">' +
        '<div class="case-fact"><span>Цена кейса</span><strong class="fact-gold">' + formatMoney(c.price) + '</strong></div>' +
        '<div class="case-fact"><span>Предметов в пуле</span><strong>' + pool.length + '</strong></div>' +
        '<div class="case-fact"><span>Шанс на нож</span><strong class="fact-gold">' + formatChance(goldChance) + '%</strong></div>' +
        '<div class="case-fact"><span>Возврат (RTP)</span><strong class="fact-gold">' + formatChance((c.rtp || PRICE_SYNC.rtpTarget) * 100) + '%</strong></div>' +
        '<div class="case-fact"><span>Лучший дроп</span><strong>' + esc(bestEntry.item.weapon) + '</strong></div>' +
        '<div class="case-fact case-fact--wide"><span>Топ-дроп и его шанс</span><strong class="fact-gold">' + esc(bestEntry.item.weapon + ' | ' + bestEntry.item.skin) + ' — ' + formatChance(bestEntry.chance) + '%</strong></div>' +
      '</div>' +
      '<div class="open-controls">' +
        '<div class="open-primary-row">' +
          '<button class="btn-open-case" type="button" data-action="open-case" data-case-id="' + c.id + '"' + (canOpen ? '' : ' disabled') + '>' +
            '<span>Открыть кейс' + (count > 1 ? ' ×' + count : '') + '</span>' +
            '<span class="btn-open-case__price">' + formatMoney(totalCost) + '</span>' +
          '</button>' +
          '<div class="multi-switch" role="group" aria-label="Количество открываемых кейсов">' +
            multiButtons +
          '</div>' +
        '</div>' +
        '<button class="fast-toggle' + (fastOn ? ' is-on' : '') + '" type="button" id="fastToggle" role="switch" aria-checked="' + (fastOn ? 'true' : 'false') + '" data-action="toggle-fast-mode" title="Быстрое открытие рулетки">' +
          '<span class="fast-toggle__track"><span class="fast-toggle__thumb">⚡</span></span>' +
          '<span class="fast-toggle__copy"><strong>⚡ Быстрое открытие</strong><small class="fast-toggle__hint">' + (fastOn ? '1.2 с · резкое торможение' : '5.2 с · напряжённый финиш') + '</small></span>' +
          '<span class="fast-toggle__state">' + (fastOn ? 'ВКЛ' : 'ВЫКЛ') + '</span>' +
        '</button>' +
      '</div>' +
      '<div class="case-arena__note">' + icon('shield') + '<span>' + esc(note) + '</span></div>' +
    '</div>' +
    '<div class="roulette-side">' +
      '<div class="roulette-head">' +
        '<span class="roulette-title"><span class="live-dot"></span>' + (count > 1 ? 'Ленты дропа ×' + count : 'Лента дропа') + '</span>' +
        '<span class="roulette-meta">' + (count > 1 ? '×' + count + ' · ' : '') + 'Шанс на нож · ' + formatChance(goldChance) + '%</span>' +
      '</div>' +
      rouletteHtml +
      '<div class="roulette-foot">' +
        '<span>' + icon('spark') + 'Результат определяется до старта</span>' +
        '<span>' + icon('shield') + 'Симуляция без реальных ставок</span>' +
      '</div>' +
    '</div>' +
    '</div>';
}

function caseContentsHtml(c) {
  const pool = CASE_POOLS[c.id].items;
  const sorted = pool.slice().sort(function (a, b) { return b.item.price - a.item.price; });
  return '<div class="case-contents">' +
    '<div class="panel-head">' +
      '<div>' +
        '<div class="eyebrow"><span class="eyebrow-dot"></span>Содержимое пула</div>' +
        '<h3 class="panel-title">Что можно выбить <span>· ' + pool.length + ' предметов</span></h3>' +
      '</div>' +
      '<span class="panel-head__hint">' + icon('info') + 'Шансы указаны с учётом веса каждого предмета</span>' +
    '</div>' +
    '<div class="drop-grid">' + sorted.map(contentCardHtml).join('') + '</div>' +
    '</div>';
}

function centerIdleRibbons() {
  const tracks = document.querySelectorAll('#casesRoot .roulette__track');
  for (let i = 0; i < tracks.length; i += 1) {
    const track = tracks[i];
    const viewport = track.parentElement;
    const card = track.children[4] || track.children[0];
    if (!viewport || !card) continue;
    const width = viewport.clientWidth;
    const center = card.offsetLeft + card.offsetWidth / 2;
    track.style.transform = 'translate3d(' + (width / 2 - center).toFixed(2) + 'px,0,0)';
  }
}

function renderCases(ribbonsOverride) {
  const root = byId('casesRoot');
  if (!root) return;
  const c = CASE_MAP[state.selectedCase] || CASES[0];
  if (c.id !== state.selectedCase) {
    state.selectedCase = c.id;
    saveState();
  }
  let ribbons;
  if (Array.isArray(ribbonsOverride) && ribbonsOverride.length) {
    ribbons = ribbonsOverride;
  } else {
    const count = MULTI_OPEN_OPTIONS.indexOf(state.multiOpen) >= 0 ? state.multiOpen : 1;
    ribbons = [];
    for (let i = 0; i < count; i += 1) ribbons.push(buildRibbon(c));
  }
  const activeFilter = CASE_CATEGORIES.some(function (cat) { return cat.id === ui.casesFilter; }) ? ui.casesFilter : 'all';
  const visibleCases = activeFilter === 'all' ? CASES : CASES.filter(function (item) { return item.category === activeFilter; });
  const filtersHtml = '<div class="cases-filters" role="group" aria-label="Категории кейсов">' +
    CASE_CATEGORIES.map(function (cat) {
      const active = cat.id === activeFilter;
      const count = cat.id === 'all' ? CASES.length : CASES.filter(function (item) { return item.category === cat.id; }).length;
      return '<button class="cases-filter' + (active ? ' is-active' : '') + '" type="button" data-action="cases-filter" data-filter="' + cat.id + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
        '<span>' + esc(cat.label) + '</span>' +
        '<span class="cases-filter__count">' + count + '</span>' +
        '</button>';
    }).join('') +
    '</div>';
  root.innerHTML = casesHeroHtml() +
    filtersHtml +
    '<div class="cases-grid">' + visibleCases.map(function (item) { return caseCardHtml(item, item.id === c.id); }).join('') + '</div>' +
    caseArenaHtml(c, c, ribbons) +
    caseContentsHtml(c);
  centerIdleRibbons();
}

function handleCasesFilter(filter) {
  if (isBusy()) return;
  if (!CASE_CATEGORIES.some(function (cat) { return cat.id === filter; })) return;
  if (ui.casesFilter === filter) return;
  ui.casesFilter = filter;
  SoundFX.click();
  renderCases();
}

function handleSelectCase(caseId) {
  if (isBusy()) return;
  if (!CASE_MAP[caseId] || state.selectedCase === caseId) return;
  state.selectedCase = caseId;
  saveState();
  SoundFX.click();
  renderCases();
}

function handleSetMultiOpen(count) {
  if (isBusy()) return;
  const num = parseInt(count, 10);
  if (MULTI_OPEN_OPTIONS.indexOf(num) < 0) return;
  if (state.multiOpen === num) return;
  state.multiOpen = num;
  saveState();
  SoundFX.click();
  renderCases();
}

function easeRoulette(t, fast) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  if (fast) return 1 - Math.pow(1 - t, 2.8);
  return 0.86 * (1 - Math.pow(1 - t, 3.6)) + 0.14 * t;
}

function animateTracks(specs, done) {
  const items = [];
  (specs || []).forEach(function (spec) {
    const track = spec && spec.track;
    if (!track || !track.parentElement) return;
    const viewport = track.parentElement;
    const vpWidth = viewport.clientWidth || 600;
    const startCard = track.children[4] || track.children[0];
    const target = track.children[spec.winIndex] || track.children[0];
    if (!startCard || !target) return;
    const startX = vpWidth / 2 - (startCard.offsetLeft + startCard.offsetWidth / 2);
    const jitter = (Math.random() * 0.56 - 0.28) * target.offsetWidth;
    const finalX = vpWidth / 2 - (target.offsetLeft + target.offsetWidth / 2) + jitter;
    const cards = track.children;
    const stride = cards.length > 1 ? Math.max(48, cards[1].offsetLeft - cards[0].offsetLeft) : 146;
    const previousWinners = track.querySelectorAll('.roll-card.is-winner');
    for (let i = 0; i < previousWinners.length; i += 1) previousWinners[i].classList.remove('is-winner');
    track.style.transition = 'none';
    track.style.transform = 'translate3d(' + startX.toFixed(2) + 'px,0,0)';
    items.push({
      track: track,
      target: target,
      box: spec.box || track.closest('.roulette'),
      startX: startX,
      finalX: finalX,
      stride: stride,
      lastBucket: 0
    });
  });
  if (!items.length) {
    if (typeof done === 'function') done();
    return;
  }
  const boxes = [];
  items.forEach(function (it) {
    if (it.box && boxes.indexOf(it.box) < 0) boxes.push(it.box);
  });
  boxes.forEach(function (box) {
    box.classList.remove('is-won');
    box.classList.add('is-spinning');
  });
  const fast = !!state.fastMode;
  const duration = reduceMotion() ? 900 : (fast ? ROULETTE_FAST_DURATION : ROULETTE_DURATION);
  const tickGap = fast ? 22 : 45;
  let started = 0;

  function step(now) {
    if (!started) started = now;
    const t = Math.min(1, (now - started) / duration);
    const eased = easeRoulette(t, fast);
    let tick = false;
    for (let i = 0; i < items.length; i += 1) {
      const it = items[i];
      const x = it.startX + (it.finalX - it.startX) * eased;
      it.track.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0)';
      const bucket = Math.floor(Math.abs(x - it.startX) / it.stride);
      if (bucket !== it.lastBucket) {
        it.lastBucket = bucket;
        tick = true;
      }
    }
    if (tick && t < 0.985) SoundFX.tick(t);
    if (t < 1) {
      ui.rouletteRaf = requestAnimationFrame(step);
      return;
    }
    ui.rouletteRaf = 0;
    for (let i = 0; i < items.length; i += 1) {
      const it = items[i];
      it.track.style.transform = 'translate3d(' + it.finalX.toFixed(2) + 'px,0,0)';
      if (it.target && it.target.classList) it.target.classList.add('is-winner');
    }
    boxes.forEach(function (box) {
      box.classList.remove('is-spinning');
      box.classList.add('is-won');
    });
    if (typeof done === 'function') done();
  }
  ui.rouletteRaf = requestAnimationFrame(step);
}

function runRouletteLanes(specs, done) {
  const mapped = [];
  (specs || []).forEach(function (spec) {
    const track = spec.track || (spec.trackId ? byId(spec.trackId) : null);
    if (!track) return;
    const box = spec.box || (spec.boxId ? byId(spec.boxId) : null) || track.closest('.roulette');
    mapped.push({ track: track, winIndex: spec.winIndex, box: box });
  });
  animateTracks(mapped, done);
}

function runRoulette(winIndex, done) {
  runRouletteLanes([{ trackId: 'rouletteTrack', winIndex: winIndex, boxId: 'roulette' }], done);
}

function handleOpenCase(caseId) {
  if (isBusy()) return;
  const c = CASE_MAP[caseId];
  if (!c) return;
  const count = MULTI_OPEN_OPTIONS.indexOf(state.multiOpen) >= 0 ? state.multiOpen : 1;
  const totalCost = c.price * count;
  if (state.balance < totalCost) {
    showToast('Недостаточно средств: нужно ' + formatMoney(totalCost - state.balance), 'danger', 'wallet');
    return;
  }
  const items = [];
  for (let i = 0; i < count; i += 1) items.push(pickWeighted(CASE_POOLS[c.id].items));
  state.selectedCase = c.id;
  state.balance -= totalCost;
  if (count === 1) {
    state.pendingDrop = { caseId: c.id, itemId: items[0].id };
  } else {
    state.pendingMulti = { caseId: c.id, itemIds: items.map(function (it) { return it.id; }) };
  }
  items.forEach(function (item) {
    trackQuest('open_cases', 1);
    if (item.price > 1000) trackQuest('high_drop', 1);
  });
  ui.spinning = true;
  saveState();
  syncSpinClass();
  renderHeader();
  SoundFX.unlock();
  SoundFX.open();
  const span = ROULETTE_WIN_INDEX_MAX - ROULETTE_WIN_INDEX_MIN + 1;
  const ribbons = [];
  const laneSpecs = [];
  items.forEach(function (item, idx) {
    const winIndex = ROULETTE_WIN_INDEX_MIN + Math.floor(Math.random() * span);
    ribbons.push(buildRibbon(c, winIndex, item));
    laneSpecs.push({
      trackId: count === 1 ? 'rouletteTrack' : 'rouletteTrack' + idx,
      winIndex: winIndex,
      boxId: 'roulette'
    });
  });
  renderCases(ribbons);
  runRouletteLanes(laneSpecs, function () {
    ui.spinning = false;
    syncSpinClass();
    renderHeader();
    if (count === 1) pushLiveUserDrop(items[0]);
    else pushLiveUserDrops(items);
    clearTimeout(ui.modalDelayTimer);
    const delay = reduceMotion() ? 180 : (state.fastMode ? 360 : 640);
    ui.modalDelayTimer = setTimeout(function () {
      ui.modalDelayTimer = 0;
      if (count === 1) showDropModal();
      else showMultiDropModal();
    }, delay);
  });
}

function isKnifeOrGlovesItem(item) {
  if (!item) return false;
  const type = item.art && item.art.type;
  return item.rarity === 'gold' || type === 'gloves' || String(type || '').indexOf('knife') === 0;
}

function playDropSound(item) {
  if (!item) return;
  if (isKnifeOrGlovesItem(item)) SoundFX.dropKnife();
  else if (item.rarity === 'covert' || item.rarity === 'classified') SoundFX.dropRare();
  else SoundFX.dropCommon();
}

function playMultiDropSound(items) {
  if (!Array.isArray(items) || !items.length) return;
  if (items.some(isKnifeOrGlovesItem)) SoundFX.dropKnife();
  else if (items.some(function (it) { return !!it && (it.rarity === 'covert' || it.rarity === 'classified'); })) SoundFX.dropRare();
  else SoundFX.dropCommon();
}

function showDropModal() {
  const pending = state.pendingDrop;
  if (!pending) return;
  const c = CASE_MAP[pending.caseId];
  const item = ITEM_MAP[pending.itemId];
  if (!c || !item) {
    state.pendingDrop = null;
    saveState();
    renderHeader();
    return;
  }
  const entry = poolEntryFor(c, item.id);
  const chance = entry ? entry.chance : 0;
  const gold = item.rarity === 'gold';
  const high = gold || item.rarity === 'covert';
  const markup = '<div class="modal-backdrop" data-action="modal-backdrop">' +
    '<div class="modal-card drop-modal rarity-' + item.rarity + '" role="dialog" aria-modal="true" aria-labelledby="dropModalTitle" style="--rarity:' + rarityColor(item.rarity) + ';">' +
      (gold ? '<div class="modal-rays"></div>' : '') +
      '<div class="drop-modal__badge"><span class="rarity-dot"></span>' + esc(rarityFullLabel(item.rarity)) + '</div>' +
      '<div class="drop-modal__eyebrow">' + esc(c.name) + ' · ' + formatMoney(c.price) + '</div>' +
      '<div class="drop-modal__art"><div class="art-pedestal"></div>' + weaponArt(item) + '</div>' +
      '<h2 class="drop-modal__name" id="dropModalTitle"><span class="dm-weapon">' + esc(item.weapon) + '</span><span class="dm-skin">' + esc(item.skin) + '</span></h2>' +
      '<div class="drop-modal__meta"><span>Шанс выпадения: <b>' + formatChance(chance) + '%</b></span><i></i><span>' + esc(TYPE_LABELS[item.art.type] || 'Скин') + '</span><i></i><span>Кейс «' + esc(c.name) + '»</span></div>' +
      '<div class="drop-modal__price"><span>Стоимость</span><strong>' + formatMoney(item.price) + '</strong></div>' +
      '<div class="drop-modal__actions">' +
        '<button class="btn btn-gold btn-lg" type="button" data-action="drop-keep" data-autofocus>' + icon('inventory') + 'Забрать в инвентарь</button>' +
        '<button class="btn btn-outline btn-lg" type="button" data-action="drop-sell">' + icon('coins') + 'Продать сразу · ' + formatMoney(item.price) + '</button>' +
      '</div>' +
      '<div class="drop-modal__note">' + icon('lock') + '<span>Скин сохранится в инвентаре, даже если закрыть страницу</span></div>' +
    '</div>' +
    '</div>';
  openModal(markup, 'drop');
  playDropSound(item);
  if (high) {
    launchConfetti(gold ? 2 : 1, gold
      ? ['#ffc247', '#ffe7a6', '#ffd76e', '#ffffff', '#ff9f1a']
      : ['#ff5252', '#ff938a', '#ffc247', '#ffffff']);
  }
}

function showMultiDropModal() {
  const pending = state.pendingMulti;
  if (!pending) return;
  const c = CASE_MAP[pending.caseId];
  const items = (pending.itemIds || []).map(function (id) { return ITEM_MAP[id]; }).filter(Boolean);
  if (!c || !items.length) {
    state.pendingMulti = null;
    saveState();
    renderHeader();
    return;
  }
  let total = 0;
  let best = items[0];
  let hasGold = false;
  let hasHigh = false;
  items.forEach(function (item) {
    total += item.price;
    if (item.price > best.price) best = item;
    if (item.rarity === 'gold') hasGold = true;
    if (item.rarity === 'gold' || item.rarity === 'covert' || item.price >= 2500) hasHigh = true;
  });
  const cardsHtml = items.map(function (item) {
    return '<article class="multi-drop-item rarity-' + item.rarity + '" style="--rarity:' + rarityColor(item.rarity) + ';">' +
      '<div class="multi-drop-item__art">' + weaponArt(item) + '</div>' +
      '<div class="multi-drop-item__name"><strong>' + esc(item.weapon) + '</strong><span>' + esc(item.skin) + '</span></div>' +
      '<div class="multi-drop-item__price">' + formatMoney(item.price) + '</div>' +
      '</article>';
  }).join('');
  const markup = '<div class="modal-backdrop" data-action="modal-backdrop">' +
    '<div class="modal-card drop-modal multi-drop-modal rarity-' + best.rarity + '" role="dialog" aria-modal="true" aria-labelledby="multiDropTitle" style="--rarity:' + rarityColor(best.rarity) + ';">' +
      (hasGold ? '<div class="modal-rays"></div>' : '') +
      '<div class="drop-modal__badge"><span class="rarity-dot"></span>Мульти-открытие ×' + items.length + '</div>' +
      '<div class="drop-modal__eyebrow">' + esc(c.name) + ' · ' + formatMoney(c.price * items.length) + '</div>' +
      '<h2 class="drop-modal__name" id="multiDropTitle"><span class="dm-weapon">Выпало ' + items.length + ' предмета</span></h2>' +
      '<div class="multi-drop-grid">' + cardsHtml + '</div>' +
      '<div class="multi-drop-total"><span>Общая стоимость</span><strong>' + formatMoney(total) + '</strong></div>' +
      '<div class="drop-modal__actions">' +
        '<button class="btn btn-gold btn-lg" type="button" data-action="multi-drop-keep" data-autofocus>' + icon('inventory') + 'Забрать всё</button>' +
        '<button class="btn btn-outline btn-lg" type="button" data-action="multi-drop-sell">' + icon('coins') + 'Продать всё · ' + formatMoney(total) + '</button>' +
      '</div>' +
      '<div class="drop-modal__note">' + icon('lock') + '<span>Все предметы сохранятся в инвентаре, даже если закрыть страницу</span></div>' +
    '</div>' +
    '</div>';
  openModal(markup, 'multi-drop');
  playMultiDropSound(items);
  if (hasGold || hasHigh) {
    launchConfetti(hasGold ? 2 : 1, hasGold
      ? ['#ffc247', '#ffe7a6', '#ffd76e', '#ffffff', '#ff9f1a']
      : ['#ff5252', '#ff938a', '#ffc247', '#ffffff']);
  }
}

function handleMultiDropChoice(kind) {
  if (ui.modalKind !== 'multi-drop') return;
  const pending = state.pendingMulti;
  if (!pending) {
    closeModal();
    return;
  }
  const items = (pending.itemIds || []).map(function (id) { return ITEM_MAP[id]; }).filter(Boolean);
  let total = 0;
  items.forEach(function (item) {
    total += item.price;
    if (kind === 'keep') state.inventory.push({ uid: makeUid(), itemId: item.id });
  });
  if (kind !== 'keep') state.balance += total;
  state.pendingMulti = null;
  saveState();
  closeModal();
  if (kind !== 'keep') bumpBalance();
  SoundFX.cash();
  renderHeader();
  renderTab(state.activeTab);
  if (kind === 'keep') {
    showToast('В инвентарь добавлено предметов: ' + items.length + ' на ' + formatMoney(total), 'success', 'inventory');
  } else {
    showToast('Продано предметов: ' + items.length + ' · +' + formatMoney(total), 'success', 'coins');
  }
  if (state.pendingUpgrade) {
    const pendingUpgrade = state.pendingUpgrade;
    const result = finalizeUpgrade(pendingUpgrade);
    if (result) {
      renderHeader();
      renderTab(state.activeTab);
      setTimeout(function () { showUpgradeResult(result); }, 280);
    }
  }
}

function handleDropChoice(kind) {
  if (ui.modalKind !== 'drop') return;
  const pending = state.pendingDrop;
  if (!pending) {
    closeModal();
    return;
  }
  const item = ITEM_MAP[pending.itemId];
  if (!item) {
    state.pendingDrop = null;
    saveState();
    closeModal();
    renderHeader();
    renderTab(state.activeTab);
    return;
  }
  if (kind === 'keep') {
    state.inventory.push({ uid: makeUid(), itemId: item.id });
  } else {
    state.balance += item.price;
  }
  state.pendingDrop = null;
  saveState();
  closeModal();
  if (kind === 'sell') bumpBalance();
  SoundFX.cash();
  renderHeader();
  renderTab(state.activeTab);
  if (kind === 'keep') {
    showToast(item.weapon + ' | ' + item.skin + ' добавлен в инвентарь', 'success', 'inventory');
  } else {
    showToast('Продано: ' + item.weapon + ' | ' + item.skin + ' · +' + formatMoney(item.price), 'success', 'coins');
  }
  if (state.pendingUpgrade) {
    const pendingUpgrade = state.pendingUpgrade;
    const result = finalizeUpgrade(pendingUpgrade);
    if (result) {
      renderHeader();
      renderTab(state.activeTab);
      setTimeout(function () { showUpgradeResult(result); }, 280);
    }
  }
}

function getSelectedEntry() {
  if (!ui.selectedUid) return null;
  for (let i = 0; i < state.inventory.length; i += 1) {
    if (state.inventory[i].uid === ui.selectedUid) return state.inventory[i];
  }
  return null;
}

function ensureUpgradeSelection() {
  const inv = state.inventory;
  if (!inv.length) {
    ui.selectedUid = null;
    ui.addCash = 0;
    return;
  }
  let selected = null;
  for (let i = 0; i < inv.length; i += 1) {
    if (inv[i].uid === ui.selectedUid) { selected = inv[i]; break; }
  }
  if (!selected) {
    let bestUp = null;
    let bestUpPrice = -1;
    let bestAny = null;
    let bestAnyPrice = -1;
    inv.forEach(function (entry) {
      const item = ITEM_MAP[entry.itemId];
      if (!item) return;
      if (item.price > bestAnyPrice) { bestAny = entry; bestAnyPrice = item.price; }
      const canUpgrade = TARGETS.some(function (t) { return t.price > item.price; });
      if (canUpgrade && item.price > bestUpPrice) { bestUp = entry; bestUpPrice = item.price; }
    });
    selected = bestUp || bestAny;
    ui.selectedUid = selected ? selected.uid : null;
    ui.addCash = 0;
  }
  if (!selected) return;
  const item = ITEM_MAP[selected.itemId];
  if (!item) return;
  let target = null;
  for (let j = 0; j < TARGETS.length; j += 1) {
    if (TARGETS[j].id === state.upgradeTargetId) { target = TARGETS[j]; break; }
  }
  if (!target || target.price <= item.price) {
    let next = null;
    for (let k = 0; k < TARGETS.length; k += 1) {
      if (TARGETS[k].price > item.price) { next = TARGETS[k]; break; }
    }
    if (next && next.id !== state.upgradeTargetId) {
      state.upgradeTargetId = next.id;
      saveState();
    }
  }
}

function getUpgradeCalc(entry, target) {
  const item = entry ? ITEM_MAP[entry.itemId] : null;
  const targetItem = target || null;
  const result = {
    entry: entry || null,
    item: item || null,
    target: targetItem,
    minTotal: 0,
    maxExtra: 0,
    neededExtra: 0,
    addCash: 0,
    total: 0,
    rawChance: 0,
    chance: 0,
    valid: false,
    hint: '',
    hintTone: '',
    wheelSub: ''
  };
  if (!item) {
    result.hint = targetItem
      ? 'Выберите предмет из инвентаря, чтобы рассчитать шанс апгрейда.'
      : 'Выберите предмет и цель апгрейда.';
    result.wheelSub = 'Выберите предмет';
    return result;
  }
  if (!targetItem) {
    result.total = item.price;
    result.hint = 'Выберите цель апгрейда.';
    result.wheelSub = 'Выберите цель';
    return result;
  }
  result.minTotal = Math.ceil(targetItem.price * MIN_BET_RATIO);
  const ratioMax = Math.ceil(targetItem.price * MAX_BET_RATIO);
  result.maxExtra = Math.max(0, Math.min(Math.floor(state.balance), ratioMax - item.price));
  result.neededExtra = Math.max(0, result.minTotal - item.price);
  result.addCash = Math.max(0, Math.min(Math.floor(Number(ui.addCash) || 0), result.maxExtra));
  result.total = item.price + result.addCash;
  result.rawChance = (result.total / targetItem.price) * 100;
  result.chance = clampNumber(Math.round(result.rawChance), PROBABILITY_MIN, PROBABILITY_MAX);

  if (targetItem.price <= item.price) {
    result.hint = 'Цель должна быть дороже выбранного предмета.';
    result.hintTone = 'is-error';
    result.wheelSub = 'Цель дешевле предмета';
  } else if (result.total < result.minTotal) {
    result.hintTone = 'is-error';
    if (result.maxExtra < result.neededExtra) {
      result.hint = 'Недостаточно средств: для минимальной доплаты не хватает ' + formatMoney(result.neededExtra - result.maxExtra) + '.';
    } else {
      result.hint = 'Минимальная доплата — ' + formatMoney(result.neededExtra) + ', чтобы шанс апгрейда составил ' + PROBABILITY_MIN + '%.';
    }
    result.wheelSub = 'Доплатите до минимальной ставки';
  } else {
    result.valid = true;
    if (result.rawChance > PROBABILITY_MAX + 0.0001) {
      result.hintTone = 'is-warn';
      result.hint = 'Шанс ограничен ' + PROBABILITY_MAX + '%: вы вкладываете ' + formatChance(result.rawChance) + '% от цены цели.';
    } else {
      result.hintTone = 'is-ok';
      result.hint = 'При успехе вы получите «' + targetItem.weapon + ' | ' + targetItem.skin + '», при провале предмет и доплата сгорают.';
    }
    result.wheelSub = 'Ставка ' + formatMoney(result.total) + ' · доплата ' + formatMoney(result.addCash);
  }
  return result;
}

function wheelBackground(calc) {
  if (!calc.valid) return 'conic-gradient(from 0deg, #273145 0deg 360deg)';
  const deg = calc.chance * 3.6;
  return 'conic-gradient(from 0deg, #1fc98f 0deg, #3df0b0 ' + deg.toFixed(2) + 'deg, rgba(255,77,94,.38) ' + deg.toFixed(2) + 'deg 360deg)';
}

function summaryHtml(calc) {
  return '<div class="sum-stat"><span>Ваш предмет</span><strong>' + (calc.item ? formatMoney(calc.item.price) : '—') + '</strong></div>' +
    '<div class="sum-stat"><span>Доплата</span><strong>' + formatMoney(calc.addCash) + '</strong></div>' +
    '<div class="sum-stat"><span>Цель</span><strong>' + (calc.target ? formatMoney(calc.target.price) : '—') + '</strong></div>';
}

function upgradeHintInner(calc) {
  const ico = calc.hintTone === 'is-error' ? 'x' : calc.hintTone === 'is-warn' ? 'info' : calc.hintTone === 'is-ok' ? 'shield' : 'info';
  return icon(ico) + '<span>' + esc(calc.hint) + '</span>';
}

function cashMetaHtml(calc) {
  return '<span>Мин. доплата: <b>' + formatMoney(calc.neededExtra) + '</b></span><span>Макс. доплата: <b>' + formatMoney(calc.maxExtra) + '</b></span>';
}

function cashQuickDisabled(mode, calc) {
  if (isBusy() || !calc.item || !calc.target || calc.target.price <= calc.item.price) return true;
  if (mode === 'min') return calc.neededExtra > calc.maxExtra || calc.addCash === calc.neededExtra;
  return calc.maxExtra <= 0 || calc.addCash >= calc.maxExtra;
}

function cashBoxHtml(calc) {
  const canInput = !!calc.item && !!calc.target && !isBusy() && calc.maxExtra > 0 && calc.target.price > calc.item.price;
  const rangeMax = Math.max(1, calc.maxExtra);
  const fill = calc.maxExtra > 0 ? Math.round(Math.min(1, calc.addCash / calc.maxExtra) * 100) : 0;
  return '<div class="cash-box">' +
    '<div class="cash-box__head"><label for="cashInput">Доплата к апгрейду</label><span class="cash-balance">Баланс: <strong>' + formatMoney(state.balance) + '</strong></span></div>' +
    '<div class="cash-input-wrap">' +
      '<input id="cashInput" type="text" inputmode="numeric" autocomplete="off" maxlength="9" value="' + calc.addCash + '" aria-label="Сумма доплаты в рублях"' + (canInput ? '' : ' disabled') + '>' +
      '<span>₽</span>' +
    '</div>' +
    '<input class="cash-range" id="cashRange" type="range" min="0" max="' + rangeMax + '" step="10" value="' + Math.min(calc.addCash, rangeMax) + '" aria-label="Ползунок доплаты" style="--fill:' + fill + '%"' + (canInput ? '' : ' disabled') + '>' +
    '<div class="cash-quick">' +
      '<button type="button" data-action="cash-quick" data-cash-mode="min"' + (cashQuickDisabled('min', calc) ? ' disabled' : '') + '>Мин</button>' +
      '<button type="button" data-action="cash-quick" data-cash-mode="plus500"' + (cashQuickDisabled('plus500', calc) ? ' disabled' : '') + '>+500</button>' +
      '<button type="button" data-action="cash-quick" data-cash-mode="plus1000"' + (cashQuickDisabled('plus1000', calc) ? ' disabled' : '') + '>+1 000</button>' +
      '<button type="button" data-action="cash-quick" data-cash-mode="max"' + (cashQuickDisabled('max', calc) ? ' disabled' : '') + '>Макс</button>' +
    '</div>' +
    '<div class="cash-meta" id="cashMeta">' + cashMetaHtml(calc) + '</div>' +
    '</div>';
}

function pickedSlotHtml(item, isTarget) {
  if (!item) {
    return '<div class="picked-slot is-empty"><div class="picked-empty"><span class="picked-empty__ico">' + icon('inventory') + '</span><strong>Предмет не выбран</strong><span>Выберите скин из инвентаря ниже, чтобы начать апгрейд.</span></div></div>';
  }
  return '<div class="picked-slot rarity-' + item.rarity + '"><div class="picked-item' + (isTarget ? ' picked-item--target' : '') + '">' +
    '<div class="picked-item__art">' + weaponArt(item) + '</div>' +
    '<div class="picked-item__meta">' +
      '<span class="rarity-label"><span class="rarity-dot"></span>' + esc(rarityLabel(item.rarity)) + '</span>' +
      '<span class="picked-item__weapon">' + esc(item.weapon) + '</span>' +
      '<span class="picked-item__skin">' + esc(item.skin) + '</span>' +
      '<span class="picked-item__price">' + formatMoney(item.price) + '</span>' +
    '</div>' +
    '</div></div>';
}

function renderUpgrade() {
  const root = byId('upgradeRoot');
  if (!root) return;
  if (!ui.upgradeSpinning) ensureUpgradeSelection();
  const entry = getSelectedEntry();
  const selectedItem = entry ? ITEM_MAP[entry.itemId] : null;
  const target = ITEM_MAP[state.upgradeTargetId] || TARGETS[0];
  const calc = getUpgradeCalc(entry, target);
  ui.addCash = calc.addCash;

  const oldInv = root.querySelector('.upgrade-picker--inventory');
  const oldTargets = root.querySelector('.upgrade-picker--targets');
  const oldFilter = root.querySelector('.upgrade-target-filter');
  const invScroll = oldInv ? oldInv.scrollTop : 0;
  const targetsScroll = oldTargets ? oldTargets.scrollTop : 0;
  const filterType = oldFilter ? oldFilter.querySelector('[name="upgrade-filter"]:checked')?.value || 'all' : ui.upgradeFilter;
  const searchQuery = oldFilter ? (oldFilter.querySelector('#upgrade-search')?.value || '').trim().toLowerCase() : ui.upgradeSearch;
  ui.upgradeFilter = filterType;
  ui.upgradeSearch = searchQuery;

  let invHtml = '';
  if (!state.inventory.length) {
    invHtml = '<div class="upgrade-empty-cta"><p>В инвентаре пока нет скинов. Откройте кейс, чтобы получить первый предмет для апгрейда.</p>' +
      '<button class="btn btn-gold" type="button" data-action="switch-tab" data-tab="cases">' + icon('case') + 'К кейсам</button></div>';
  } else {
    invHtml = state.inventory.map(function (invEntry) {
      const item = ITEM_MAP[invEntry.itemId];
      if (!item) return '';
      const selected = invEntry.uid === ui.selectedUid;
      return '<button class="pick-item rarity-' + item.rarity + (selected ? ' is-selected' : '') + '" type="button" data-action="pick-upgrade-item" data-uid="' + esc(invEntry.uid) + '" aria-pressed="' + (selected ? 'true' : 'false') + '">' +
        '<span class="pick-item__art">' + weaponArt(item) + '</span>' +
        '<span class="pick-item__meta"><strong>' + esc(item.weapon) + '</strong><em>' + esc(item.skin) + '</em><b>' + formatMoney(item.price) + '</b></span>' +
        '<span class="pick-item__check">' + icon('check') + '</span>' +
        '</button>';
    }).join('');
  }

  let filteredTargets = TARGETS;
  if (filterType === 'expensive' && selectedItem) {
    filteredTargets = filteredTargets.filter(function (t) { return t.price > selectedItem.price; });
  } else if (filterType === 'knives_gloves') {
    filteredTargets = filteredTargets.filter(function (t) { return t.rarity === 'gold'; });
  }
  if (searchQuery) {
    filteredTargets = filteredTargets.filter(function (t) {
      const hay = (t.weapon + ' ' + t.skin).toLowerCase();
      return hay.includes(searchQuery);
    });
  }

  const targetsHtml = filteredTargets.map(function (t) {
    const tooCheap = selectedItem ? t.price <= selectedItem.price : false;
    const selected = target && target.id === t.id;
    return '<button class="pick-item rarity-' + t.rarity + (selected ? ' is-selected' : '') + '" type="button" data-action="pick-upgrade-target" data-target-id="' + t.id + '" aria-pressed="' + (selected ? 'true' : 'false') + '"' + (tooCheap ? ' disabled' : '') + ' title="' + (tooCheap ? 'Цель должна быть дороже выбранного предмета' : 'Выбрать целью ' + esc(t.weapon + ' | ' + t.skin)) + '">' +
      '<span class="pick-item__art">' + weaponArt(t) + '</span>' +
      '<span class="pick-item__meta"><strong>' + esc(t.weapon) + '</strong><em>' + esc(t.skin) + '</em><b>' + formatMoney(t.price) + '</b></span>' +
      (tooCheap ? '<span class="pick-item__lock">' + icon('lock') + '</span>' : '<span class="pick-item__check">' + icon('check') + '</span>') +
      '</button>';
  }).join('');

  const filterHtml = '<div class="upgrade-target-filter" id="upgradeTargetFilter">' +
    '<div class="filter-row">' +
      '<label class="filter-radio"><input type="radio" name="upgrade-filter" value="all" ' + (filterType === 'all' ? 'checked' : '') + ' data-action="upgrade-filter" data-filter="all"><span>Все</span></label>' +
      '<label class="filter-radio"><input type="radio" name="upgrade-filter" value="expensive" ' + (filterType === 'expensive' ? 'checked' : '') + ' data-action="upgrade-filter" data-filter="expensive"><span>Дороже моего</span></label>' +
      '<label class="filter-radio"><input type="radio" name="upgrade-filter" value="knives_gloves" ' + (filterType === 'knives_gloves' ? 'checked' : '') + ' data-action="upgrade-filter" data-filter="knives_gloves"><span>Ножи и Перчатки</span></label>' +
    '</div>' +
    '<div class="filter-search">' +
      '<span class="search-ico">' + icon('info') + '</span>' +
      '<input type="text" id="upgrade-search" placeholder="Поиск по названию..." value="' + esc(searchQuery) + '" aria-label="Поиск цели апгрейда">' +
    '</div>' +
    '<div class="filter-count">' + filteredTargets.length + ' из ' + TARGETS.length + ' вариантов</div>' +
    '</div>';

  root.innerHTML = '<div class="section-head">' +
      '<div>' +
        '<div class="eyebrow"><span class="eyebrow-dot"></span>SKIN UPGRADE</div>' +
        '<h2 class="page-title">Апгрейд <span class="text-gold">скинов</span></h2>' +
        '<p class="page-sub">Обменяйте свой скин на более дорогой: доплатите разницу и испытайте удачу. Чем выше шанс успеха, тем больше доплата.</p>' +
      '</div>' +
      '<div class="upgrade-odds-legend">' +
        '<span class="odds-chip"><i></i>Шанс успеха <strong>' + PROBABILITY_MIN + '–' + PROBABILITY_MAX + '%</strong></span>' +
        '<span class="odds-chip odds-chip--lose"><i></i>Провал <strong>сгорание</strong></span>' +
        '<span class="odds-chip"><i></i>Мин. ставка <strong>' + Math.round(MIN_BET_RATIO * 100) + '%</strong></span>' +
      '</div>' +
    '</div>' +
    '<div class="upgrade-layout">' +
      '<section class="panel upgrade-panel">' +
        '<div class="panel__head"><div><span class="panel__step">01</span><h3>Ваш предмет</h3></div><span class="panel__sub">Что апгрейдим</span></div>' +
        pickedSlotHtml(selectedItem, false) +
        '<div class="picker-label"><span>Ваш инвентарь</span><span>' + state.inventory.length + ' шт.</span></div>' +
        '<div class="upgrade-picker upgrade-picker--inventory">' + invHtml + '</div>' +
        cashBoxHtml(calc) +
      '</section>' +
      '<div class="upgrade-center">' +
        '<div class="upgrade-stage">' +
          '<div class="upgrade-stage__eyebrow">Апгрейд</div>' +
          '<div class="upgrade-wheel-wrap">' +
            '<div class="wheel-glow"></div>' +
            '<div class="wheel' + (calc.valid ? ' is-valid' : '') + '" id="upgradeWheel">' +
              '<div class="wheel-ticks"></div>' +
              '<div class="wheel-inner">' +
                '<span class="wheel-label">Шанс успеха</span>' +
                '<strong class="wheel-value" id="wheelValue">' + (calc.valid ? calc.chance + '%' : '—') + '</strong>' +
                '<span class="wheel-sub" id="wheelSub">' + esc(calc.wheelSub) + '</span>' +
              '</div>' +
              '<div class="wheel-needle" style="--rot:' + ui.wheelAngle + 'deg">' + wheelNeedleSvg() + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="upgrade-summary" id="upgradeSummary">' + summaryHtml(calc) + '</div>' +
          '<div class="upgrade-hint' + (calc.hintTone ? ' ' + calc.hintTone : '') + '" id="upgradeHint">' + upgradeHintInner(calc) + '</div>' +
          '<button class="btn-upgrade" type="button" id="btnUpgrade" data-action="start-upgrade"' + (calc.valid && !isBusy() ? '' : ' disabled') + '>' +
            '<span class="btn-upgrade__ico">' + icon('arrowUp') + '</span>' +
            '<span>Апгрейд</span>' +
            '<span class="btn-upgrade__chance" id="btnUpgradeChance">' + (calc.valid ? calc.chance + '%' : '—') + '</span>' +
          '</button>' +
          '<div class="upgrade-fineprint">' + icon('shield') + '<span>Шанс от ' + PROBABILITY_MIN + '% до ' + PROBABILITY_MAX + '%. При успехе вы получаете цель, при провале предмет и доплата сгорают без возврата.</span></div>' +
        '</div>' +
      '</div>' +
      '<section class="panel upgrade-panel">' +
        '<div class="panel__head"><div><span class="panel__step">03</span><h3>Цель апгрейда</h3></div><span class="panel__sub">Что хотим получить</span></div>' +
        '<div class="picked-slot-wrap">' + pickedSlotHtml(target, true) + '</div>' +
        '<div class="picker-label"><span>Выберите цель</span><span>' + filteredTargets.length + ' из ' + TARGETS.length + ' вариантов</span></div>' +
        filterHtml +
        '<div class="upgrade-picker upgrade-picker--targets">' + targetsHtml + '</div>' +
      '</section>' +
    '</div>';

  syncUpgradeLive('render');
  const newInv = root.querySelector('.upgrade-picker--inventory');
  const newTargets = root.querySelector('.upgrade-picker--targets');
  if (newInv && invScroll) newInv.scrollTop = invScroll;
  if (newTargets && targetsScroll) newTargets.scrollTop = targetsScroll;
}

function syncUpgradeLive(source) {
  const root = byId('upgradeRoot');
  if (!root) return;
  const entry = getSelectedEntry();
  const target = ITEM_MAP[state.upgradeTargetId] || TARGETS[0];
  const calc = getUpgradeCalc(entry, target);
  ui.addCash = calc.addCash;

  const wheel = byId('upgradeWheel');
  if (wheel) {
    wheel.style.background = wheelBackground(calc);
    wheel.classList.toggle('is-valid', calc.valid);
  }
  const wheelValue = byId('wheelValue');
  if (wheelValue) wheelValue.textContent = calc.valid ? calc.chance + '%' : '—';
  const wheelSub = byId('wheelSub');
  if (wheelSub) wheelSub.textContent = calc.wheelSub;
  const summary = byId('upgradeSummary');
  if (summary) summary.innerHTML = summaryHtml(calc);
  const hint = byId('upgradeHint');
  if (hint) {
    hint.className = 'upgrade-hint' + (calc.hintTone ? ' ' + calc.hintTone : '');
    hint.innerHTML = upgradeHintInner(calc);
  }
  const upgradeBtn = byId('btnUpgrade');
  if (upgradeBtn) upgradeBtn.disabled = !calc.valid || isBusy();
  const upgradeChance = byId('btnUpgradeChance');
  if (upgradeChance) upgradeChance.textContent = calc.valid ? calc.chance + '%' : '—';

  const canInput = !!calc.item && !!calc.target && !isBusy() && calc.maxExtra > 0 && calc.target.price > calc.item.price;
  const input = byId('cashInput');
  if (input) {
    input.disabled = !canInput;
    input.setAttribute('max', String(calc.maxExtra));
    if (source === 'range' || Number(input.value) !== calc.addCash) input.value = String(calc.addCash);
  }
  const range = byId('cashRange');
  if (range) {
    const rangeMax = Math.max(1, calc.maxExtra);
    range.disabled = !canInput;
    range.max = String(rangeMax);
    range.value = String(Math.min(calc.addCash, rangeMax));
    range.style.setProperty('--fill', (calc.maxExtra > 0 ? Math.round(Math.min(1, calc.addCash / calc.maxExtra) * 100) : 0) + '%');
  }
  const cashMeta = byId('cashMeta');
  if (cashMeta) cashMeta.innerHTML = cashMetaHtml(calc);
  const quickButtons = root.querySelectorAll('[data-cash-mode]');
  for (let i = 0; i < quickButtons.length; i += 1) {
    const mode = quickButtons[i].getAttribute('data-cash-mode');
    quickButtons[i].disabled = cashQuickDisabled(mode, calc);
  }
}

function handleCashChange(rawValue, source) {
  if (isBusy()) return;
  const entry = getSelectedEntry();
  const target = ITEM_MAP[state.upgradeTargetId] || TARGETS[0];
  const probe = getUpgradeCalc(entry, target);
  const digits = String(rawValue == null ? '' : rawValue).replace(/[^\d]/g, '');
  let num = digits ? parseInt(digits, 10) : 0;
  if (!isFinite(num) || num < 0) num = 0;
  ui.addCash = Math.max(0, Math.min(probe.maxExtra, num));
  syncUpgradeLive(source || 'input');
}

function handleCashQuick(mode) {
  if (isBusy()) return;
  const entry = getSelectedEntry();
  const target = ITEM_MAP[state.upgradeTargetId] || TARGETS[0];
  const calc = getUpgradeCalc(entry, target);
  let next = ui.addCash;
  if (mode === 'min') next = calc.neededExtra;
  else if (mode === 'plus500') next = ui.addCash + 500;
  else if (mode === 'plus1000') next = ui.addCash + 1000;
  else if (mode === 'max') next = calc.maxExtra;
  ui.addCash = Math.max(0, Math.min(calc.maxExtra, Math.floor(next)));
  SoundFX.click();
  syncUpgradeLive('quick');
}

function handlePickUpgradeItem(uid) {
  if (isBusy()) return;
  let entry = null;
  for (let i = 0; i < state.inventory.length; i += 1) {
    if (state.inventory[i].uid === uid) { entry = state.inventory[i]; break; }
  }
  if (!entry) return;
  if (ui.selectedUid === uid) return;
  ui.selectedUid = uid;
  ui.addCash = 0;
  const item = ITEM_MAP[entry.itemId];
  if (item) {
    let current = null;
    for (let j = 0; j < TARGETS.length; j += 1) {
      if (TARGETS[j].id === state.upgradeTargetId) { current = TARGETS[j]; break; }
    }
    if (!current || current.price <= item.price) {
      let next = null;
      for (let k = 0; k < TARGETS.length; k += 1) {
        if (TARGETS[k].price > item.price) { next = TARGETS[k]; break; }
      }
      if (next) state.upgradeTargetId = next.id;
    }
  }
  saveState();
  SoundFX.click();
  renderUpgrade();
}

function handlePickUpgradeTarget(targetId) {
  if (isBusy()) return;
  let target = null;
  for (let i = 0; i < TARGETS.length; i += 1) {
    if (TARGETS[i].id === targetId) { target = TARGETS[i]; break; }
  }
  if (!target) return;
  const entry = getSelectedEntry();
  const item = entry ? ITEM_MAP[entry.itemId] : null;
  if (item && target.price <= item.price) return;
  if (state.upgradeTargetId === target.id) return;
  state.upgradeTargetId = target.id;
  ui.addCash = 0;
  saveState();
  SoundFX.click();
  renderUpgrade();
}

function handleUpgradeFilter(filter) {
  if (isBusy()) return;
  if (ui.upgradeFilter === filter) return;
  ui.upgradeFilter = filter;
  ui.upgradeSearch = '';
  renderUpgrade();
}

function handleUpgradeSearch(query) {
  if (isBusy()) return;
  const trimmed = (query || '').trim().toLowerCase();
  if (ui.upgradeSearch === trimmed) return;
  ui.upgradeSearch = trimmed;
  renderUpgrade();
}

function disableUpgradeControls() {
  const root = byId('upgradeRoot');
  if (!root) return;
  const nodes = root.querySelectorAll('.pick-item, #btnUpgrade, #cashInput, #cashRange, .cash-quick button');
  for (let i = 0; i < nodes.length; i += 1) nodes[i].disabled = true;
}

function handleStartUpgrade() {
  if (isBusy()) return;
  const entry = getSelectedEntry();
  const item = entry ? ITEM_MAP[entry.itemId] : null;
  let target = null;
  for (let i = 0; i < TARGETS.length; i += 1) {
    if (TARGETS[i].id === state.upgradeTargetId) { target = TARGETS[i]; break; }
  }
  if (!entry || !item || !target) return;
  const calc = getUpgradeCalc(entry, target);
  if (!calc.valid) {
    showToast(calc.hint || 'Апгрейд сейчас недоступен', 'danger', 'info');
    return;
  }
  const addCash = calc.addCash;
  const chance = calc.chance;
  const success = Math.random() * 100 < chance;
  const pending = {
    itemId: item.id,
    targetId: target.id,
    chance: chance,
    addCash: addCash,
    success: success
  };
  state.inventory = state.inventory.filter(function (invEntry) { return invEntry.uid !== entry.uid; });
  state.balance -= addCash;
  state.pendingUpgrade = pending;
  ui.selectedUid = null;
  ui.addCash = 0;
  ui.upgradeSpinning = true;
  saveState();
  syncSpinClass();
  renderHeader();

  const root = byId('upgradeRoot');
  const wheel = byId('upgradeWheel');
  const wrap = root ? root.querySelector('.upgrade-wheel-wrap') : null;
  const needle = wheel ? wheel.querySelector('.wheel-needle') : null;
  if (!wheel || !needle || !wrap) {
    finishUpgradeSpin();
    return;
  }
  disableUpgradeControls();
  SoundFX.unlock();

  const successDeg = chance * 3.6;
  let offset;
  if (success) offset = successDeg * (0.14 + Math.random() * 0.72);
  else offset = successDeg + (360 - successDeg) * (0.14 + Math.random() * 0.72);
  const current = Number(ui.wheelAngle) || 0;
  const currentMod = ((current % 360) + 360) % 360;
  const delta = ((offset - currentMod) % 360 + 360) % 360;
  const fullTurns = (6 + Math.floor(Math.random() * 2)) * 360;
  const targetAngle = current + fullTurns + delta;
  ui.wheelAngle = targetAngle;

  wrap.classList.add('is-spinning');
  wheel.classList.add('is-spinning');
  const spinMs = reduceMotion() ? 900 : 5200;
  const tickEvery = Math.max(90, Math.floor(spinMs / 28));
  clearInterval(ui.tickTimer);
  let ticks = 0;
  ui.tickTimer = setInterval(function () {
    ticks += 1;
    SoundFX.tick(ticks / 40);
    if (ticks > 40) {
      clearInterval(ui.tickTimer);
      ui.tickTimer = 0;
    }
  }, tickEvery);

  void wheel.offsetWidth;
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      needle.style.setProperty('--rot', targetAngle.toFixed(2) + 'deg');
    });
  });

  clearTimeout(ui.upgradeTimer);
  ui.upgradeTimer = setTimeout(function () {
    if (ui.tickTimer) {
      clearInterval(ui.tickTimer);
      ui.tickTimer = 0;
    }
    finishUpgradeSpin();
  }, spinMs + 80);
}

function finalizeUpgrade(pending) {
  if (!pending) {
    state.pendingUpgrade = null;
    return null;
  }
  const item = ITEM_MAP[pending.itemId];
  const target = ITEM_MAP[pending.targetId];
  if (!item || !target) {
    state.pendingUpgrade = null;
    saveState();
    return null;
  }
  const result = {
    item: item,
    target: target,
    chance: pending.chance,
    addCash: pending.addCash,
    success: !!pending.success
  };
  if (result.success) {
    state.inventory.push({ uid: makeUid(), itemId: target.id });
  }
  state.pendingUpgrade = null;
  saveState();
  if (result.success) trackQuest('upgrades', 1);
  return result;
}

function finishUpgradeSpin() {
  if (ui.upgradeTimer) {
    clearTimeout(ui.upgradeTimer);
    ui.upgradeTimer = 0;
  }
  if (ui.tickTimer) {
    clearInterval(ui.tickTimer);
    ui.tickTimer = 0;
  }
  if (!ui.upgradeSpinning) return;
  ui.upgradeSpinning = false;
  syncSpinClass();
  const pending = state.pendingUpgrade;
  const result = finalizeUpgrade(pending);
  renderHeader();
  renderTab(state.activeTab);
  if (result) {
    showUpgradeResult(result);
  } else {
    showToast('Не удалось завершить апгрейд', 'danger', 'x');
  }
}

function showUpgradeResult(result) {
  if (!result) return;
  const item = result.item;
  const target = result.target;
  let markup;
  if (result.success) {
    const gold = target.rarity === 'gold';
    markup = '<div class="modal-backdrop" data-action="modal-backdrop">' +
      '<div class="modal-card result-modal rarity-' + target.rarity + '" role="dialog" aria-modal="true" aria-labelledby="resultTitle" style="--rarity:' + rarityColor(target.rarity) + ';">' +
        (gold ? '<div class="modal-rays"></div>' : '') +
        '<div class="result-icon">' + icon('check') + '</div>' +
        '<div class="modal-eyebrow">Апгрейд успешен</div>' +
        '<h2 class="result-title" id="resultTitle">Цель получена!</h2>' +
        '<p class="result-sub">' + esc(item.weapon + ' | ' + item.skin) + ' обменян на новый скин. Он уже добавлен в инвентарь.</p>' +
        '<div class="result-art">' + weaponArt(target) + '</div>' +
        '<div class="result-name rarity-' + target.rarity + '"><span class="rn-weapon">' + esc(target.weapon) + '</span><span class="rn-skin">' + esc(target.skin) + '</span></div>' +
        '<div class="result-chance">Шанс успеха: <strong>' + result.chance + '%</strong> · доплата ' + formatMoney(result.addCash) + '</div>' +
        '<div class="result-price">' + formatMoney(target.price) + '</div>' +
        '<div class="result-actions single"><button class="btn btn-gold btn-lg" type="button" data-action="result-close" data-autofocus>' + icon('check') + 'Забрать</button></div>' +
      '</div>' +
      '</div>';
    openModal(markup, 'result');
    SoundFX.upgradeWin();
    if (gold || target.rarity === 'covert' || target.rarity === 'classified') {
      launchConfetti(gold ? 2 : 1, gold
        ? ['#ffc247', '#ffe7a6', '#ffd76e', '#ffffff', '#ff9f1a']
        : ['#37e6a1', '#ffc247', '#ffffff', '#8fd3f4']);
    }
  } else {
    markup = '<div class="modal-backdrop" data-action="modal-backdrop">' +
      '<div class="modal-card result-modal result-modal--lose" role="dialog" aria-modal="true" aria-labelledby="resultTitle" style="--rarity:#ff5c6c;">' +
        '<div class="result-icon result-icon--fail">' + icon('x') + '</div>' +
        '<div class="modal-eyebrow">Апгрейд не удался</div>' +
        '<h2 class="result-title" id="resultTitle">Скин сгорел</h2>' +
        '<p class="result-sub">Колесо остановилось на провале. Шанс успеха был ' + result.chance + '%, но предмет и доплата ' + formatMoney(result.addCash) + ' потеряны.</p>' +
        '<div class="burned-card rarity-' + item.rarity + '" style="--rarity:' + rarityColor(item.rarity) + ';">' +
          '<div class="burned-card__art">' + weaponArt(item) + '</div>' +
          '<div class="burned-card__meta"><strong>' + esc(item.weapon) + '</strong><span>' + esc(item.skin) + '</span></div>' +
          '<div class="burned-card__tag">СГОРЕЛ</div>' +
        '</div>' +
        '<div class="result-price" style="color:#ff8a95;">−' + formatMoney(item.price + result.addCash) + '</div>' +
        '<div class="result-actions single"><button class="btn btn-outline btn-lg" type="button" data-action="result-close" data-autofocus>' + icon('check') + 'Понятно</button></div>' +
      '</div>' +
      '</div>';
    openModal(markup, 'result');
    SoundFX.upgradeLose();
    triggerFailFx();
  }
}

function handleResultClose() {
  if (ui.modalKind !== 'result') return;
  closeModal();
  renderHeader();
  renderTab(state.activeTab);
}

/* ============================================================
   CASE BATTLES (1v1 vs bot)
   ============================================================ */

function getBattleSelectionCases() {
  const out = [];
  (state.battleSelection || []).forEach(function (id) {
    if (CASE_MAP[id] && out.length < 3) out.push(CASE_MAP[id]);
  });
  if (!out.length) out.push(CASES[0]);
  return out;
}

function battleCost(cases) {
  return (cases || []).reduce(function (sum, c) { return sum + c.price; }, 0);
}

function battleCasePickHtml(c, selected, disabled) {
  return '<button class="battle-case-pick' + (selected ? ' is-selected' : '') + '" type="button" data-action="battle-toggle-case" data-case-id="' + c.id + '" aria-pressed="' + (selected ? 'true' : 'false') + '"' + (disabled ? ' disabled' : '') + ' style="--case-accent:' + c.accent + ';--case-accent-2:' + c.accent2 + ';">' +
    '<span class="battle-case-pick__art">' + caseCrateArt(c) + '</span>' +
    '<span class="battle-case-pick__meta"><strong>' + esc(c.name) + '</strong><small>' + formatMoney(c.price) + '</small></span>' +
    '<span class="battle-case-pick__check">' + (selected ? icon('check') : '+') + '</span>' +
    '</button>';
}

function randomBot() {
  return {
    name: BOT_NAMES[Math.floor(Math.random() * BOT_NAMES.length)],
    avatar: BOT_AVATARS[Math.floor(Math.random() * BOT_AVATARS.length)],
    bg: BOT_AVATAR_BGS[Math.floor(Math.random() * BOT_AVATAR_BGS.length)]
  };
}

function battleLootHtml(items, side) {
  if (!items || !items.length) {
    return '<div class="battle-loot__empty">' + (side === 'user' ? 'Лут появится здесь' : 'Бот ещё не выбил скины') + '</div>';
  }
  return items.map(function (item) {
    return '<div class="battle-loot-item rarity-' + item.rarity + '" style="--rarity:' + rarityColor(item.rarity) + ';">' +
      '<span class="battle-loot-item__art">' + weaponArt(item) + '</span>' +
      '<span class="battle-loot-item__name">' + esc(item.weapon + ' · ' + item.skin) + '</span>' +
      '<strong>' + formatMoney(item.price) + '</strong>' +
      '</div>';
  }).join('');
}

function battleLaneHtml(side, ribbon) {
  return '<div class="roulette battle-roulette" id="battleRoulette-' + side + '">' +
    '<div class="roulette__viewport">' +
      '<div class="roulette__track" id="battleTrack-' + side + '">' + ribbon.map(rollCardHtml).join('') + '</div>' +
    '</div>' +
    '<div class="roulette__fade roulette__fade--left"></div>' +
    '<div class="roulette__fade roulette__fade--right"></div>' +
    '<div class="roulette__marker"><span class="marker-arrow marker-arrow--top"></span><span class="marker-arrow marker-arrow--bottom"></span></div>' +
    '<div class="roulette__flash"></div>' +
    '</div>';
}

function battleArenaHtml(battle) {
  const done = !!battle.done;
  const won = battle.winner === 'user';
  const current = !done && battle.rounds[battle.roundIndex] ? battle.rounds[battle.roundIndex] : null;
  const totalRounds = battle.rounds.length;
  const userLane = current ? battleLaneHtml('user', current.userRibbon) : '';
  const botLane = current ? battleLaneHtml('bot', current.botRibbon) : '';
  let centerHtml;
  if (current) {
    centerHtml = '<div class="battle-vs">' +
      '<span class="battle-vs__badge">VS</span>' +
      '<span class="battle-vs__round">Раунд ' + (battle.roundIndex + 1) + ' / ' + totalRounds + '</span>' +
      '<span class="battle-vs__case">' + esc(current.caseDef.name) + '</span>' +
      '<span class="battle-vs__price">' + formatMoney(current.caseDef.price) + '</span>' +
      '</div>';
  } else {
    centerHtml = '<div class="battle-vs">' +
      '<span class="battle-vs__badge">' + (won ? '★' : 'VS') + '</span>' +
      '<span class="battle-vs__round">Финал</span>' +
      '<span class="battle-vs__case">' + (won ? 'Победа' : 'Поражение') + '</span>' +
      '<span class="battle-vs__price">' + formatMoney(battle.userTotal + battle.botTotal) + '</span>' +
      '</div>';
  }
  let resultHtml = '';
  if (done) {
    resultHtml = '<div class="battle-result ' + (won ? 'is-win' : 'is-lose') + '">' +
      '<div class="battle-result__ico">' + icon(won ? 'star' : 'x') + '</div>' +
      '<div class="battle-result__copy">' +
        '<strong>' + (won ? 'Победа! Вы забираете весь лут' : 'Поражение — бот забирает весь лут') + '</strong>' +
        '<span>' + (won
          ? 'В инвентарь добавлено ' + (battle.userItems.length + battle.botItems.length) + ' предметов на ' + formatMoney(battle.prizeTotal)
          : 'Ваш лут уходит боту. Соберите новый батл и попробуйте ещё раз.') + '</span>' +
      '</div>' +
      '<div class="battle-result__actions">' +
        '<button class="btn btn-gold" type="button" data-action="battle-rematch">' + icon('bolt') + 'Реванш</button>' +
        '<button class="btn btn-outline" type="button" data-action="battle-reset">Новый батл</button>' +
      '</div>' +
      '</div>';
  }
  const botRole = done && won ? 'ЛУТ ЗАБРАН' : 'БОТ';
  return '<div class="battle-arena' + (done && won ? ' is-victory' : '') + (done && !won ? ' is-defeat' : '') + '">' +
    '<div class="battle-grid">' +
      '<div class="battle-side battle-side--user">' +
        '<div class="battle-side__head">' +
          '<span class="battle-avatar battle-avatar--user" aria-hidden="true">' + icon('star') + '</span>' +
          '<div class="battle-side__who"><span>ИГРОК</span><strong>Вы</strong></div>' +
          '<div class="battle-side__score"><span>Лут</span><strong data-battle-total="user">' + formatMoney(battle.userTotal) + '</strong></div>' +
        '</div>' +
        userLane +
        '<div class="battle-loot" data-battle-loot="user">' + battleLootHtml(battle.userItems, 'user') + '</div>' +
      '</div>' +
      centerHtml +
      '<div class="battle-side battle-side--bot">' +
        '<div class="battle-side__head">' +
          '<span class="battle-avatar" style="--av-bg:' + battle.bot.bg + ';" aria-hidden="true">' + battle.bot.avatar + '</span>' +
          '<div class="battle-side__who"><span>' + botRole + '</span><strong>' + esc(battle.bot.name) + '</strong></div>' +
          '<div class="battle-side__score"><span>Лут</span><strong data-battle-total="bot">' + formatMoney(battle.botTotal) + '</strong></div>' +
        '</div>' +
        botLane +
        '<div class="battle-loot" data-battle-loot="bot">' + battleLootHtml(battle.botItems, 'bot') + '</div>' +
      '</div>' +
    '</div>' +
    resultHtml +
    '</div>';
}

function renderBattles() {
  const root = byId('battlesRoot');
  if (!root) return;
  const cases = getBattleSelectionCases();
  const cost = battleCost(cases);
  const stats = state.battleStats || { played: 0, wins: 0, losses: 0, totalWon: 0 };
  const busy = isBusy();
  const canStart = !busy && cases.length >= 1 && cases.length <= 3 && state.balance >= cost;
  const winrate = stats.played > 0 ? Math.round((stats.wins / stats.played) * 100) : 0;
  const selectedCount = state.battleSelection.length;
  const picksHtml = CASES.map(function (c) {
    const selected = state.battleSelection.indexOf(c.id) >= 0;
    const locked = busy || (!selected && selectedCount >= 3);
    return battleCasePickHtml(c, selected, locked);
  }).join('');
  let note;
  if (state.balance < cost) note = 'Не хватает ' + formatMoney(cost - state.balance) + ' — пополните баланс в шапке.';
  else if (busy) note = 'Батл уже идёт — дождитесь финала.';
  else note = 'Соперник — бот. Оба игрока открывают выбранные кейсы, победитель забирает весь лут.';
  const arenaHtml = ui.battle
    ? battleArenaHtml(ui.battle)
    : '<div class="panel battle-empty">' +
        '<div class="battle-empty__ico">' + icon('bolt') + '</div>' +
        '<h3>Арена батла ждёт вызов</h3>' +
        '<p>Выберите от 1 до 3 кейсов слева и создайте батл 1v1. Ленты игрока и бота крутятся одновременно, а победитель определяется по сумме выбитого лута.</p>' +
      '</div>';
  root.innerHTML = '<div class="section-head">' +
      '<div>' +
        '<div class="eyebrow"><span class="eyebrow-dot"></span>CASE BATTLES · 1V1</div>' +
        '<h2 class="page-title">Кейс-батлы <span class="text-gold">против бота</span></h2>' +
        '<p class="page-sub">Соберите батл из 1–3 кейсов. Оба игрока открывают одинаковый набор, а весь дроп достаётся тому, у кого итоговая сумма лута окажется больше.</p>' +
        '<div class="battle-stats">' +
          '<span class="battle-stat">Батлов <b>' + stats.played + '</b></span>' +
          '<span class="battle-stat">Побед <b class="gold">' + stats.wins + '</b></span>' +
          '<span class="battle-stat">Поражений <b>' + stats.losses + '</b></span>' +
          '<span class="battle-stat">Винрейт <b>' + winrate + '%</b></span>' +
          '<span class="battle-stat">Выиграно <b class="gold">' + formatMoney(stats.totalWon) + '</b></span>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div class="battle-layout">' +
      '<section class="panel battle-builder">' +
        '<div class="panel__head"><div><span class="panel__step">01</span><h3>Конструктор батла</h3></div><span class="panel__sub">' + selectedCount + ' / 3 кейса</span></div>' +
        '<div class="battle-case-grid">' + picksHtml + '</div>' +
        '<div class="battle-builder__foot">' +
          '<div class="battle-cost"><span>Стоимость входа</span><strong>' + formatMoney(cost) + '</strong></div>' +
          '<button class="btn btn-gold btn-lg battle-create" type="button" data-action="battle-create"' + (canStart ? '' : ' disabled') + '>' + icon('bolt') + 'Создать батл 1v1</button>' +
          '<div class="battle-builder__note">' + icon('shield') + '<span>' + esc(note) + '</span></div>' +
        '</div>' +
      '</section>' +
      '<section class="battle-stage">' + arenaHtml + '</section>' +
    '</div>';
}

function updateBattleLiveDom() {
  const battle = ui.battle;
  if (!battle) return;
  ['user', 'bot'].forEach(function (side) {
    const items = side === 'user' ? battle.userItems : battle.botItems;
    const total = side === 'user' ? battle.userTotal : battle.botTotal;
    const totalEl = document.querySelector('[data-battle-total="' + side + '"]');
    if (totalEl) {
      totalEl.textContent = formatMoney(total);
      const score = totalEl.parentElement;
      if (score) {
        score.classList.remove('is-bumped');
        void score.offsetWidth;
        score.classList.add('is-bumped');
      }
    }
    const loot = document.querySelector('[data-battle-loot="' + side + '"]');
    if (loot) loot.innerHTML = battleLootHtml(items, side);
  });
}

function runBattleRound() {
  const battle = ui.battle;
  if (!battle || battle.done) return;
  const round = battle.rounds[battle.roundIndex];
  if (!round) {
    finishBattle();
    return;
  }
  const userTrack = byId('battleTrack-user');
  const botTrack = byId('battleTrack-bot');
  if (!userTrack || !botTrack) {
    completeBattleRound();
    return;
  }
  animateTracks([
    { track: userTrack, winIndex: round.userWinIndex, box: userTrack.closest('.roulette') },
    { track: botTrack, winIndex: round.botWinIndex, box: botTrack.closest('.roulette') }
  ], function () {
    completeBattleRound();
  });
}

function completeBattleRound() {
  const battle = ui.battle;
  if (!battle || battle.done) return;
  const round = battle.rounds[battle.roundIndex];
  if (!round) return;
  battle.userItems.push(round.userItem);
  battle.botItems.push(round.botItem);
  battle.userTotal += round.userItem.price;
  battle.botTotal += round.botItem.price;
  pushLiveUserDrop(round.userItem);
  playDropSound(round.userItem);
  updateBattleLiveDom();
  const isLast = battle.roundIndex + 1 >= battle.rounds.length;
  clearTimeout(ui.battleTimer);
  ui.battleTimer = setTimeout(function () {
    ui.battleTimer = 0;
    if (!ui.battle || ui.battle.done) return;
    if (isLast) {
      finishBattle();
      return;
    }
    ui.battle.roundIndex += 1;
    renderBattles();
    clearTimeout(ui.battleRoundTimer);
    ui.battleRoundTimer = setTimeout(function () {
      ui.battleRoundTimer = 0;
      runBattleRound();
    }, reduceMotion() ? 80 : 300);
  }, reduceMotion() ? 250 : (state.fastMode ? 650 : 1000));
}

function finishBattle() {
  const battle = ui.battle;
  if (!battle) return;
  battle.done = true;
  let winner;
  if (battle.userTotal > battle.botTotal) winner = 'user';
  else if (battle.botTotal > battle.userTotal) winner = 'bot';
  else {
    const umax = battle.userItems.reduce(function (m, it) { return Math.max(m, it.price); }, 0);
    const bmax = battle.botItems.reduce(function (m, it) { return Math.max(m, it.price); }, 0);
    winner = umax >= bmax ? 'user' : 'bot';
  }
  battle.winner = winner;
  battle.prizeTotal = battle.userTotal + battle.botTotal;
  if (!state.battleStats) state.battleStats = { played: 0, wins: 0, losses: 0, totalWon: 0 };
  state.battleStats.played += 1;
  if (winner === 'user') {
    state.battleStats.wins += 1;
    state.battleStats.totalWon += battle.prizeTotal;
    battle.userItems.concat(battle.botItems).forEach(function (item) {
      state.inventory.push({ uid: makeUid(), itemId: item.id });
    });
  } else {
    state.battleStats.losses += 1;
  }
  ui.battleBusy = false;
  syncSpinClass();
  saveState();
  if (winner === 'user') trackQuest('battle_win', 1);
  renderHeader();
  renderBattles();
  if (winner === 'user') {
    SoundFX.dropKnife();
    launchConfetti(2, ['#ffc247', '#ffe7a6', '#ffd76e', '#ffffff', '#ff9f1a']);
    showToast('Победа в батле! Весь лут на ' + formatMoney(battle.prizeTotal) + ' в инвентаре', 'success', 'star');
  } else {
    SoundFX.upgradeLose();
    showToast('Бот выиграл батл. Лут достался ему', 'danger', 'x');
  }
}

function handleBattleToggleCase(caseId) {
  if (ui.battleBusy || ui.contractCrafting || ui.spinning || ui.upgradeSpinning) return;
  if (!CASE_MAP[caseId]) return;
  const idx = state.battleSelection.indexOf(caseId);
  if (idx >= 0) {
    if (state.battleSelection.length <= 1) {
      showToast('Для батла нужен хотя бы 1 кейс', '', 'info');
      return;
    }
    state.battleSelection.splice(idx, 1);
  } else {
    if (state.battleSelection.length >= 3) {
      showToast('Максимум 3 кейса в одном батле', '', 'info');
      return;
    }
    state.battleSelection.push(caseId);
  }
  saveState();
  SoundFX.click();
  renderBattles();
}

function handleCreateBattle() {
  if (isBusy()) return;
  const cases = getBattleSelectionCases();
  if (!cases.length) return;
  const cost = battleCost(cases);
  if (state.balance < cost) {
    showToast('Недостаточно средств: нужно ' + formatMoney(cost - state.balance), 'danger', 'wallet');
    return;
  }
  state.balance -= cost;
  saveState();
  bumpBalance();
  renderHeader();
  const span = ROULETTE_WIN_INDEX_MAX - ROULETTE_WIN_INDEX_MIN + 1;
  const rounds = cases.map(function (c) {
    const userItem = pickWeighted(CASE_POOLS[c.id].items);
    const botItem = pickWeighted(CASE_POOLS[c.id].items);
    const userWinIndex = ROULETTE_WIN_INDEX_MIN + Math.floor(Math.random() * span);
    const botWinIndex = ROULETTE_WIN_INDEX_MIN + Math.floor(Math.random() * span);
    return {
      caseDef: c,
      userItem: userItem,
      botItem: botItem,
      userWinIndex: userWinIndex,
      botWinIndex: botWinIndex,
      userRibbon: buildRibbon(c, userWinIndex, userItem),
      botRibbon: buildRibbon(c, botWinIndex, botItem)
    };
  });
  ui.battleBusy = true;
  ui.battle = {
    rounds: rounds,
    roundIndex: 0,
    bot: randomBot(),
    userItems: [],
    botItems: [],
    userTotal: 0,
    botTotal: 0,
    done: false,
    winner: null,
    prizeTotal: 0
  };
  syncSpinClass();
  SoundFX.unlock();
  SoundFX.click();
  renderBattles();
  clearTimeout(ui.battleTimer);
  clearTimeout(ui.battleRoundTimer);
  ui.battleTimer = setTimeout(function () {
    ui.battleTimer = 0;
    runBattleRound();
  }, reduceMotion() ? 50 : 160);
}

function handleBattleRematch() {
  if (ui.battleBusy) return;
  handleCreateBattle();
}

function handleBattleReset() {
  if (ui.battleBusy) return;
  ui.battle = null;
  renderBattles();
  SoundFX.click();
}

/* ============================================================
   TRADE-UP CONTRACTS
   ============================================================ */

function getContractSelectedEntries() {
  const out = [];
  ui.contractSelected.forEach(function (uid) {
    for (let i = 0; i < state.inventory.length; i += 1) {
      if (state.inventory[i].uid === uid) {
        out.push(state.inventory[i]);
        break;
      }
    }
  });
  return out;
}

function getContractCandidates(total) {
  const min = total * CONTRACT_MIN_MULT;
  const max = total * CONTRACT_MAX_MULT;
  let list = CONTRACT_POOL.filter(function (item) {
    return item.price >= min && item.price <= max;
  });
  if (!list.length) {
    list = CONTRACT_POOL.slice().sort(function (a, b) {
      return Math.abs(a.price - total) - Math.abs(b.price - total);
    }).slice(0, 4);
  }
  return { min: Math.round(min), max: Math.round(max), items: list };
}

function pickContractReward(total) {
  const data = getContractCandidates(total);
  if (!data.items.length) return ITEMS[0];
  return data.items[Math.floor(Math.random() * data.items.length)];
}

function contractPreviewCardHtml(item) {
  return '<div class="contract-preview-card rarity-' + item.rarity + '" style="--rarity:' + rarityColor(item.rarity) + ';">' +
    '<span class="contract-preview-card__art">' + weaponArt(item) + '</span>' +
    '<strong>' + esc(item.weapon) + '</strong>' +
    '<em>' + esc(item.skin) + '</em>' +
    '<b>' + formatMoney(item.price) + '</b>' +
    '</div>';
}

function contractCraftHtml() {
  const craft = ui.contractCraft || {};
  const items = craft.items || [];
  const reward = craft.reward || (state.pendingContract ? ITEM_MAP[state.pendingContract.itemId] : null);
  const rarity = reward ? reward.rarity : 'classified';
  const itemsHtml = items.map(function (item) {
    return '<span class="contract-craft-item rarity-' + item.rarity + '" style="--rarity:' + rarityColor(item.rarity) + ';">' + weaponArt(item) + esc(item.weapon) + '</span>';
  }).join('');
  return '<div class="contract-craft panel" style="--rarity:' + rarityColor(rarity) + ';">' +
    '<div class="contract-craft__rays"></div>' +
    '<div class="contract-craft__eyebrow">СИНТЕЗ КОНТРАКТА</div>' +
    '<h2 class="contract-craft__title">Подписываем контракт…</h2>' +
    '<div class="contract-craft__ring"><div class="contract-craft__core">' + icon('spark') + '</div></div>' +
    '<div class="contract-craft__items">' + itemsHtml + '</div>' +
    '<div class="contract-craft__bar"><span></span></div>' +
    '<p class="contract-craft__sub">' + items.length + ' предметов превращаются в один новый скин…</p>' +
    '</div>';
}

function renderContracts() {
  const root = byId('contractsRoot');
  if (!root) return;
  const headHtml = '<div class="section-head">' +
      '<div>' +
        '<div class="eyebrow"><span class="eyebrow-dot"></span>TRADE-UP CONTRACTS</div>' +
        '<h2 class="page-title">Контракты <span class="text-gold">Trade-Up</span></h2>' +
        '<p class="page-sub">Заложите от 3 до 10 скинов из инвентаря и подпишите контракт: взамен вы получите один новый скин ценовой категории, соответствующей суммарной стоимости вложений.</p>' +
      '</div>' +
      '<div class="upgrade-odds-legend">' +
        '<span class="odds-chip"><i></i>Предметов <strong>3–10</strong></span>' +
        '<span class="odds-chip"><i></i>Диапазон награды <strong>0.7x–2.2x</strong></span>' +
        '<span class="odds-chip"><i></i>Награда <strong>1 новый скин</strong></span>' +
      '</div>' +
    '</div>';
  if (ui.contractCrafting) {
    root.innerHTML = headHtml + contractCraftHtml();
    return;
  }
  const inventoryUids = Object.create(null);
  state.inventory.forEach(function (entry) { inventoryUids[entry.uid] = true; });
  ui.contractSelected = ui.contractSelected.filter(function (uid, idx, arr) {
    return inventoryUids[uid] && arr.indexOf(uid) === idx;
  }).slice(0, CONTRACT_MAX_ITEMS);
  const selectedEntries = getContractSelectedEntries();
  const selectedCount = selectedEntries.length;
  const selectedUidMap = Object.create(null);
  selectedEntries.forEach(function (entry, idx) { selectedUidMap[entry.uid] = idx + 1; });
  let total = 0;
  selectedEntries.forEach(function (entry) {
    const item = ITEM_MAP[entry.itemId];
    if (item) total += item.price;
  });
  const data = total > 0 ? getContractCandidates(total) : null;
  const busy = isBusy();

  let invHtml;
  if (!state.inventory.length) {
    invHtml = '<div class="contract-empty">' +
      '<p>В инвентаре пока нет скинов. Откройте кейс или выиграйте батл, чтобы получить предметы для контракта.</p>' +
      '<button class="btn btn-gold" type="button" data-action="switch-tab" data-tab="cases">' + icon('case') + 'К кейсам</button>' +
      '</div>';
  } else {
    invHtml = state.inventory.map(function (entry) {
      const item = ITEM_MAP[entry.itemId];
      if (!item) return '';
      const order = selectedUidMap[entry.uid];
      const selected = !!order;
      const locked = busy || (!selected && selectedCount >= CONTRACT_MAX_ITEMS);
      return '<button class="contract-pick rarity-' + item.rarity + (selected ? ' is-selected' : '') + '" type="button" data-action="contract-toggle-item" data-uid="' + esc(entry.uid) + '" aria-pressed="' + (selected ? 'true' : 'false') + '"' + (locked ? ' disabled' : '') + ' style="--rarity:' + rarityColor(item.rarity) + ';">' +
        '<span class="contract-pick__mark">' + (selected ? '<b>' + order + '</b>' : '+') + '</span>' +
        '<span class="contract-pick__art">' + weaponArt(item) + '</span>' +
        '<span class="contract-pick__name"><strong>' + esc(item.weapon) + '</strong><em>' + esc(item.skin) + '</em></span>' +
        '<span class="contract-pick__price">' + formatMoney(item.price) + '</span>' +
        '</button>';
    }).join('');
  }

  let slotsHtml = '';
  for (let i = 0; i < CONTRACT_MAX_ITEMS; i += 1) {
    const entry = selectedEntries[i];
    if (entry) {
      const item = ITEM_MAP[entry.itemId];
      slotsHtml += '<button class="contract-slot is-filled rarity-' + item.rarity + '" type="button" data-action="contract-toggle-item" data-uid="' + esc(entry.uid) + '" title="Убрать предмет из контракта"' + (busy ? ' disabled' : '') + ' style="--rarity:' + rarityColor(item.rarity) + ';">' +
        '<span class="contract-slot__index">' + String(i + 1).padStart(2, '0') + '</span>' +
        '<span class="contract-slot__x">' + icon('x') + '</span>' +
        '<span class="contract-slot__art">' + weaponArt(item) + '</span>' +
        '<span class="contract-slot__name">' + esc(item.weapon) + '</span>' +
        '<span class="contract-slot__price">' + formatMoney(item.price) + '</span>' +
        '</button>';
    } else {
      slotsHtml += '<div class="contract-slot is-empty">' +
        '<span class="contract-slot__index">' + String(i + 1).padStart(2, '0') + '</span>' +
        '<span class="contract-slot__plus">+</span>' +
        '</div>';
    }
  }

  const previewItems = data ? data.items.slice().sort(function (a, b) { return b.price - a.price; }).slice(0, 4) : [];
  const previewHtml = previewItems.length
    ? previewItems.map(contractPreviewCardHtml).join('')
    : '<div class="contract-preview__empty">' + (selectedCount < CONTRACT_MIN_ITEMS
        ? 'Выберите минимум ' + CONTRACT_MIN_ITEMS + ' предмета, чтобы увидеть расчётный диапазон и возможные топовые скины.'
        : 'Для выбранной суммы пока нет подходящих наград.') + '</div>';

  let hint;
  if (selectedCount < CONTRACT_MIN_ITEMS) hint = 'Нужно выбрать ещё ' + (CONTRACT_MIN_ITEMS - selectedCount) + ' предмет(а), минимум ' + CONTRACT_MIN_ITEMS + '.';
  else if (selectedCount > CONTRACT_MAX_ITEMS) hint = 'Максимум ' + CONTRACT_MAX_ITEMS + ' предметов.';
  else hint = 'Готово к подписанию: ' + selectedCount + ' предметов на ' + formatMoney(total) + '.';
  const canSubmit = !busy && selectedCount >= CONTRACT_MIN_ITEMS && selectedCount <= CONTRACT_MAX_ITEMS;

  root.innerHTML = headHtml +
    '<div class="contract-layout">' +
      '<section class="panel contract-panel">' +
        '<div class="panel__head"><div><span class="panel__step">01</span><h3>Инвентарь</h3></div><span class="panel__sub">Выбрано ' + selectedCount + ' / ' + CONTRACT_MAX_ITEMS + '</span></div>' +
        '<div class="contract-inventory">' + invHtml + '</div>' +
      '</section>' +
      '<section class="panel contract-panel">' +
        '<div class="panel__head"><div><span class="panel__step">02</span><h3>Контракт</h3></div><span class="panel__sub">3–10 предметов</span></div>' +
        '<div class="contract-slots">' + slotsHtml + '</div>' +
        '<div class="contract-summary">' +
          '<div class="contract-stat"><span>Сумма вложений</span><strong class="gold">' + formatMoney(total) + '</strong></div>' +
          '<div class="contract-stat"><span>Предметов</span><strong>' + selectedCount + ' / ' + CONTRACT_MAX_ITEMS + '</strong></div>' +
          '<div class="contract-stat"><span>Диапазон 0.7x–2.2x</span><strong>' + (data ? formatMoney(data.min) + ' – ' + formatMoney(data.max) : '—') + '</strong></div>' +
        '</div>' +
        '<div class="contract-preview-label"><span>Возможные топовые скины</span><b>' + (data ? data.items.length + ' вариантов' : '—') + '</b></div>' +
        '<div class="contract-preview">' + previewHtml + '</div>' +
        '<div class="contract-actions">' +
          '<button class="btn btn-outline" type="button" data-action="contract-clear"' + (!selectedCount || busy ? ' disabled' : '') + '>' + icon('x') + 'Очистить</button>' +
          '<button class="btn btn-gold btn-lg contract-submit" type="button" data-action="contract-submit"' + (canSubmit ? '' : ' disabled') + '>' + icon('spark') + 'Подписать контракт</button>' +
        '</div>' +
        '<div class="contract-hint">' + icon('info') + '<span>' + esc(hint) + '</span></div>' +
      '</section>' +
    '</div>';
}

function handleContractToggleItem(uid) {
  if (isBusy()) return;
  let exists = false;
  for (let i = 0; i < state.inventory.length; i += 1) {
    if (state.inventory[i].uid === uid) { exists = true; break; }
  }
  if (!exists) {
    renderContracts();
    return;
  }
  const idx = ui.contractSelected.indexOf(uid);
  if (idx >= 0) {
    ui.contractSelected.splice(idx, 1);
  } else {
    if (ui.contractSelected.length >= CONTRACT_MAX_ITEMS) {
      showToast('В контракт можно заложить не более ' + CONTRACT_MAX_ITEMS + ' предметов', '', 'info');
      return;
    }
    ui.contractSelected.push(uid);
  }
  SoundFX.click();
  renderContracts();
}

function handleContractClear() {
  if (isBusy()) return;
  ui.contractSelected = [];
  SoundFX.click();
  renderContracts();
}

function handleStartContract() {
  if (isBusy()) return;
  const entries = getContractSelectedEntries();
  if (entries.length < CONTRACT_MIN_ITEMS || entries.length > CONTRACT_MAX_ITEMS) {
    showToast('Выберите от ' + CONTRACT_MIN_ITEMS + ' до ' + CONTRACT_MAX_ITEMS + ' предметов', 'danger', 'info');
    return;
  }
  const items = [];
  const uidSet = Object.create(null);
  let total = 0;
  entries.forEach(function (entry) {
    const item = ITEM_MAP[entry.itemId];
    if (!item) return;
    items.push(item);
    uidSet[entry.uid] = true;
    total += item.price;
  });
  if (items.length < CONTRACT_MIN_ITEMS) {
    showToast('Недостаточно предметов для контракта', 'danger', 'info');
    renderContracts();
    return;
  }
  const reward = pickContractReward(total);
  state.inventory = state.inventory.filter(function (entry) { return !uidSet[entry.uid]; });
  state.pendingContract = { itemId: reward.id };
  if (ui.selectedUid && uidSet[ui.selectedUid]) ui.selectedUid = null;
  ui.contractSelected = [];
  ui.contractCrafting = true;
  ui.contractCraft = { items: items, reward: reward, total: total };
  saveState();
  syncSpinClass();
  renderHeader();
  renderContracts();
  SoundFX.unlock();
  SoundFX.click();
  clearTimeout(ui.contractTimer);
  const delay = reduceMotion() ? 600 : 1800;
  ui.contractTimer = setTimeout(function () {
    ui.contractTimer = 0;
    finishContractCraft();
  }, delay);
}

function finishContractCraft() {
  if (ui.contractTimer) {
    clearTimeout(ui.contractTimer);
    ui.contractTimer = 0;
  }
  const pending = state.pendingContract;
  const craft = ui.contractCraft;
  ui.contractCrafting = false;
  ui.contractCraft = null;
  syncSpinClass();
  if (!pending) {
    saveState();
    renderHeader();
    renderTab(state.activeTab);
    return;
  }
  const item = ITEM_MAP[pending.itemId];
  state.pendingContract = null;
  if (item) state.inventory.push({ uid: makeUid(), itemId: item.id });
  saveState();
  if (item) pushLiveUserDrop(item);
  renderHeader();
  renderTab(state.activeTab);
  if (item) showContractResult(item, craft);
  else showToast('Не удалось завершить контракт', 'danger', 'x');
}

function showContractResult(item, meta) {
  if (!item) return;
  const gold = item.rarity === 'gold';
  const high = gold || item.rarity === 'covert' || item.rarity === 'classified';
  const markup = '<div class="modal-backdrop" data-action="modal-backdrop">' +
    '<div class="modal-card result-modal rarity-' + item.rarity + '" role="dialog" aria-modal="true" aria-labelledby="resultTitle" style="--rarity:' + rarityColor(item.rarity) + ';">' +
      (gold ? '<div class="modal-rays"></div>' : '') +
      '<div class="result-icon">' + icon('check') + '</div>' +
      '<div class="modal-eyebrow">Контракт выполнен</div>' +
      '<h2 class="result-title" id="resultTitle">Новый скин получен!</h2>' +
      '<p class="result-sub">' + (meta && meta.items ? meta.items.length + ' предметов обменяны на новый скин соответствующей ценовой категории.' : 'Контракт завершён, награда уже в инвентаре.') + '</p>' +
      '<div class="result-art">' + weaponArt(item) + '</div>' +
      '<div class="result-name rarity-' + item.rarity + '"><span class="rn-weapon">' + esc(item.weapon) + '</span><span class="rn-skin">' + esc(item.skin) + '</span></div>' +
      (meta && meta.total ? '<div class="result-chance">Сумма контракта: <strong>' + formatMoney(meta.total) + '</strong></div>' : '') +
      '<div class="result-price">' + formatMoney(item.price) + '</div>' +
      '<div class="result-actions single"><button class="btn btn-gold btn-lg" type="button" data-action="result-close" data-autofocus>' + icon('check') + 'Забрать</button></div>' +
    '</div>' +
    '</div>';
  openModal(markup, 'result');
  playDropSound(item);
  if (high) {
    launchConfetti(gold ? 2 : 1, gold
      ? ['#ffc247', '#ffe7a6', '#ffd76e', '#ffffff', '#ff9f1a']
      : ['#37e6a1', '#ffc247', '#ffffff', '#8fd3f4']);
  }
}
