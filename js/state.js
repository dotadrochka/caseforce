'use strict';

/* CS2 DROP & UPGRADE — state module: player state, daily state defaults, localStorage persistence and market price synchronization. */

const TABS = ['cases', 'upgrade', 'battles', 'contracts', 'inventory'];

function defaultState() {
  return {
    version: 1,
    balance: START_BALANCE,
    inventory: [],
    sound: true,
    fastMode: false,
    activeTab: 'cases',
    selectedCase: 'starter',
    upgradeTargetId: 'knife_nomad_bluesteel',
    multiOpen: 1,
    pendingDrop: null,
    pendingMulti: null,
    pendingUpgrade: null,
    pendingContract: null,
    battleSelection: ['starter'],
    battleStats: { played: 0, wins: 0, losses: 0, totalWon: 0 },
    daily: defaultDailyState(),
    marketPrices: null,
    priceSync: { status: 'local', source: 'Локальный прайс (рыночный снимок RUB)', updatedAt: 0, rate: 0 }
  };
}

function loadState() {
  const out = defaultState();
  let parsed = null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return out;
    parsed = JSON.parse(raw);
  } catch (err) {
    return out;
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return out;
  if (typeof parsed.balance === 'number' && isFinite(parsed.balance) && parsed.balance >= 0) {
    out.balance = Math.floor(parsed.balance);
  }
  if (typeof parsed.sound === 'boolean') out.sound = parsed.sound;
  if (typeof parsed.fastMode === 'boolean') out.fastMode = parsed.fastMode;
  if (TABS.indexOf(parsed.activeTab) >= 0) out.activeTab = parsed.activeTab;
  if (CASE_MAP[parsed.selectedCase]) out.selectedCase = parsed.selectedCase;
  if (typeof parsed.upgradeTargetId === 'string' && TARGETS.some(function (t) { return t.id === parsed.upgradeTargetId; })) {
    out.upgradeTargetId = parsed.upgradeTargetId;
  }
  if (Array.isArray(parsed.inventory)) {
    const seen = Object.create(null);
    parsed.inventory.forEach(function (entry) {
      if (!entry || typeof entry !== 'object' || !ITEM_MAP[entry.itemId]) return;
      let uid = typeof entry.uid === 'string' && entry.uid ? entry.uid : makeUid();
      while (seen[uid]) uid = makeUid();
      seen[uid] = true;
      out.inventory.push({ uid: uid, itemId: entry.itemId });
    });
  }
  if (MULTI_OPEN_OPTIONS.indexOf(parsed.multiOpen) >= 0) out.multiOpen = parsed.multiOpen;
  if (Array.isArray(parsed.battleSelection)) {
    const seen = Object.create(null);
    const picked = [];
    parsed.battleSelection.forEach(function (id) {
      if (typeof id !== 'string' || !CASE_MAP[id] || seen[id] || picked.length >= 3) return;
      seen[id] = true;
      picked.push(id);
    });
    if (picked.length) out.battleSelection = picked;
  }
  if (parsed.battleStats && typeof parsed.battleStats === 'object' && !Array.isArray(parsed.battleStats)) {
    ['played', 'wins', 'losses', 'totalWon'].forEach(function (key) {
      const val = Number(parsed.battleStats[key]);
      if (isFinite(val) && val >= 0) out.battleStats[key] = Math.floor(val);
    });
  }
  const pd = parsed.pendingDrop;
  if (pd && typeof pd === 'object' && CASE_MAP[pd.caseId] && ITEM_MAP[pd.itemId]) {
    const inPool = CASE_MAP[pd.caseId].pool.some(function (p) { return p[0] === pd.itemId; });
    if (inPool) out.pendingDrop = { caseId: pd.caseId, itemId: pd.itemId };
  }
  const pm = parsed.pendingMulti;
  if (pm && typeof pm === 'object' && CASE_MAP[pm.caseId] && Array.isArray(pm.itemIds)) {
    const pool = CASE_MAP[pm.caseId].pool;
    const ids = [];
    pm.itemIds.forEach(function (id) {
      if (ids.length >= 3 || typeof id !== 'string' || !ITEM_MAP[id]) return;
      if (!pool.some(function (p) { return p[0] === id; })) return;
      ids.push(id);
    });
    if (ids.length) out.pendingMulti = { caseId: pm.caseId, itemIds: ids };
  }
  const pc = parsed.pendingContract;
  if (pc && typeof pc === 'object' && ITEM_MAP[pc.itemId]) {
    out.pendingContract = { itemId: pc.itemId };
  }
  const pu = parsed.pendingUpgrade;
  if (pu && typeof pu === 'object' && ITEM_MAP[pu.itemId] && ITEM_MAP[pu.targetId] && typeof pu.success === 'boolean' && isFinite(Number(pu.chance))) {
    out.pendingUpgrade = {
      itemId: pu.itemId,
      targetId: pu.targetId,
      chance: clampNumber(Math.round(Number(pu.chance)), PROBABILITY_MIN, PROBABILITY_MAX),
      addCash: Math.max(0, Math.floor(Number(pu.addCash) || 0)),
      success: !!pu.success
    };
  }
  const pdaily = parsed.daily;
  if (pdaily && typeof pdaily === 'object' && !Array.isArray(pdaily)) {
    if (typeof pdaily.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(pdaily.date)) out.daily.date = pdaily.date;
    if (pdaily.quests && typeof pdaily.quests === 'object' && !Array.isArray(pdaily.quests)) {
      DAILY_QUESTS.forEach(function (def) {
        const src = pdaily.quests[def.id];
        if (!src || typeof src !== 'object') return;
        const progress = Number(src.progress);
        out.daily.quests[def.id].progress = isFinite(progress) && progress > 0 ? Math.min(def.target, Math.floor(progress)) : 0;
        out.daily.quests[def.id].claimed = !!src.claimed;
      });
    }
    if (pdaily.bonus && typeof pdaily.bonus === 'object' && !Array.isArray(pdaily.bonus)) {
      if (typeof pdaily.bonus.lastClaimDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(pdaily.bonus.lastClaimDate)) {
        out.daily.bonus.lastClaimDate = pdaily.bonus.lastClaimDate;
      }
      const streak = Number(pdaily.bonus.streak);
      if (isFinite(streak) && streak >= 0) out.daily.bonus.streak = Math.min(9999, Math.floor(streak));
      const totalClaimed = Number(pdaily.bonus.totalClaimed);
      if (isFinite(totalClaimed) && totalClaimed >= 0) out.daily.bonus.totalClaimed = Math.floor(totalClaimed);
      const lastAmount = Number(pdaily.bonus.lastAmount);
      if (isFinite(lastAmount) && lastAmount >= 0) out.daily.bonus.lastAmount = Math.floor(lastAmount);
    }
  }
  if (parsed.marketPrices && typeof parsed.marketPrices === 'object' && !Array.isArray(parsed.marketPrices)) {
    const prices = {};
    let count = 0;
    Object.keys(parsed.marketPrices).forEach(function (id) {
      if (!ITEM_MAP[id]) return;
      const val = Number(parsed.marketPrices[id]);
      if (!isFinite(val) || val <= 0) return;
      prices[id] = Math.max(1, Math.round(val));
      count += 1;
    });
    if (count) out.marketPrices = prices;
  }
  if (parsed.priceSync && typeof parsed.priceSync === 'object' && !Array.isArray(parsed.priceSync)) {
    if (parsed.priceSync.status === 'synced' || parsed.priceSync.status === 'local') out.priceSync.status = parsed.priceSync.status;
    if (typeof parsed.priceSync.source === 'string' && parsed.priceSync.source) out.priceSync.source = parsed.priceSync.source.slice(0, 120);
    const updated = Number(parsed.priceSync.updatedAt);
    if (isFinite(updated) && updated > 0) out.priceSync.updatedAt = updated;
    const rate = Number(parsed.priceSync.rate);
    if (isFinite(rate) && rate > 0) out.priceSync.rate = rate;
  }
  return out;
}

function saveState() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {}
}

const state = loadState();

/* ============================================================
   DAILY BONUS & QUESTS
   ============================================================ */

function dateKey(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return y + '-' + m + '-' + day;
}

function todayKey() {
  return dateKey(new Date());
}

function yesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return dateKey(d);
}

function msUntilNextDay() {
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0, 0);
  return Math.max(0, next.getTime() - now.getTime());
}

function formatCountdown(ms) {
  const total = Math.max(0, Math.floor((Number(ms) || 0) / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
}

function pluralDays(n) {
  const abs = Math.abs(Math.floor(Number(n) || 0));
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 === 1 && mod100 !== 11) return 'день';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'дня';
  return 'дней';
}

function createDefaultQuests() {
  const quests = {};
  DAILY_QUESTS.forEach(function (def) {
    quests[def.id] = { progress: 0, claimed: false };
  });
  return quests;
}

function defaultDailyState() {
  return {
    date: todayKey(),
    quests: createDefaultQuests(),
    bonus: { lastClaimDate: null, streak: 0, totalClaimed: 0, lastAmount: 0 }
  };
}

function ensureDailyState() {
  if (!state.daily || typeof state.daily !== 'object') state.daily = defaultDailyState();
  if (!state.daily.quests || typeof state.daily.quests !== 'object') state.daily.quests = createDefaultQuests();
  if (!state.daily.bonus || typeof state.daily.bonus !== 'object') {
    state.daily.bonus = { lastClaimDate: null, streak: 0, totalClaimed: 0, lastAmount: 0 };
  }
  DAILY_QUESTS.forEach(function (def) {
    const q = state.daily.quests[def.id];
    if (!q || typeof q !== 'object') state.daily.quests[def.id] = { progress: 0, claimed: false };
  });
  const today = todayKey();
  if (state.daily.date !== today) {
    state.daily.date = today;
    state.daily.quests = createDefaultQuests();
    const last = state.daily.bonus.lastClaimDate;
    if (last !== today && last !== yesterdayKey()) state.daily.bonus.streak = 0;
    saveState();
    return true;
  }
  return false;
}

function refreshTargets() {
  const next = ITEMS.filter(function (item) { return item.price > 1500; }).sort(function (a, b) { return a.price - b.price; });
  TARGETS.length = 0;
  for (let i = 0; i < next.length; i += 1) TARGETS.push(next[i]);
}

function applyPriceMap(priceMap) {
  if (!priceMap || typeof priceMap !== 'object') return false;
  let changed = false;
  ITEMS.forEach(function (item) {
    if (!Object.prototype.hasOwnProperty.call(priceMap, item.id)) return;
    const raw = Number(priceMap[item.id]);
    if (!isFinite(raw) || raw <= 0) return;
    const next = Math.max(1, Math.round(raw));
    if (next !== item.price) {
      item.price = next;
      changed = true;
    }
  });
  if (changed) refreshTargets();
  return changed;
}

function buildPriceSnapshot() {
  const out = {};
  ITEMS.forEach(function (item) { out[item.id] = item.price; });
  return out;
}

function rebalanceCasePools() {
  CASES.forEach(function (c) {
    const pool = CASE_POOLS[c.id];
    if (!pool || !pool.items.length) return;
    if (typeof c.basePrice !== 'number' || !(c.basePrice > 0)) c.basePrice = c.price;
    c.price = c.basePrice;
    const entries = pool.items;
    const n = entries.length;
    const floor = Math.min(PRICE_SYNC.probFloor, 1 / (n * 2));
    const remain = 1 - n * floor;
    const prices = [];
    let minP = Infinity;
    let maxP = 0;
    let sumP = 0;
    for (let i = 0; i < n; i += 1) {
      const p = Math.max(1, Number(entries[i].item.price) || 1);
      prices.push(p);
      if (p < minP) minP = p;
      if (p > maxP) maxP = p;
      sumP += p;
    }
    const minEv = floor * sumP + remain * minP;
    const maxEv = floor * sumP + remain * maxP;
    let casePrice = c.basePrice;
    let target = casePrice * PRICE_SYNC.rtpTarget;
    if (target < minEv) {
      casePrice = Math.ceil((minEv / PRICE_SYNC.rtpTarget) / 10) * 10;
      target = casePrice * PRICE_SYNC.rtpTarget;
    } else if (target > maxEv) {
      casePrice = Math.floor((maxEv / PRICE_SYNC.rtpTarget) / 10) * 10;
      target = casePrice * PRICE_SYNC.rtpTarget;
    }
    c.price = Math.max(1, Math.round(casePrice));
    target = c.price * PRICE_SYNC.rtpTarget;
    const pRef = Math.max(1, maxP);
    const logBase = [];
    const logRatio = [];
    for (let i = 0; i < n; i += 1) {
      logBase.push(Math.log(Math.max(1e-9, Number(entries[i].baseWeight) || 1)));
      logRatio.push(Math.log(prices[i] / pRef));
    }
    function probsFor(lambda) {
      const logs = [];
      let maxLog = -Infinity;
      for (let i = 0; i < n; i += 1) {
        const v = logBase[i] + lambda * logRatio[i];
        logs.push(v);
        if (v > maxLog) maxLog = v;
      }
      const exps = [];
      let sum = 0;
      for (let i = 0; i < n; i += 1) {
        const e = Math.exp(logs[i] - maxLog);
        exps.push(e);
        sum += e;
      }
      const out = [];
      for (let i = 0; i < n; i += 1) out.push(floor + remain * (exps[i] / sum));
      return out;
    }
    function evFor(probs) {
      let ev = 0;
      for (let i = 0; i < n; i += 1) ev += probs[i] * prices[i];
      return ev;
    }
    let lo = -60;
    let hi = 60;
    for (let iter = 0; iter < 90; iter += 1) {
      const mid = (lo + hi) / 2;
      const ev = evFor(probsFor(mid));
      if (ev > target) hi = mid;
      else lo = mid;
    }
    const probs = probsFor((lo + hi) / 2);
    let ev = 0;
    for (let i = 0; i < n; i += 1) {
      entries[i].weight = probs[i] * 100;
      entries[i].chance = probs[i] * 100;
      ev += probs[i] * prices[i];
    }
    pool.total = 100;
    c.rtp = ev / c.price;
    c.autoPrice = c.price !== c.basePrice;
  });
}

function fetchJsonWithTimeout(url, options, timeoutMs) {
  return new Promise(function (resolve, reject) {
    let settled = false;
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const ms = timeoutMs || PRICE_SYNC.timeoutMs;
    const timer = setTimeout(function () {
      if (settled) return;
      settled = true;
      if (controller) {
        try { controller.abort(); } catch (err) {}
      }
      reject(new Error('timeout'));
    }, ms);
    const opts = Object.assign({}, options || {});
    if (controller) opts.signal = controller.signal;
    fetch(url, opts).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    }).then(function (data) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(data);
    }).catch(function (err) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      reject(err);
    });
  });
}

function parseFxRate(data) {
  if (!data || typeof data !== 'object') return 0;
  if (data.Valute && data.Valute.USD && Number(data.Valute.USD.Value) > 0) return Number(data.Valute.USD.Value);
  if (data.rates && Number(data.rates.RUB) > 0) return Number(data.rates.RUB);
  if (data.usd && Number(data.usd.rub) > 0) return Number(data.usd.rub);
  return 0;
}

function parseGithubPrices(data, rate) {
  const out = {};
  if (!data || typeof data !== 'object' || !(rate > 0)) return out;
  Object.keys(PRICE_MARKET_MAP).forEach(function (id) {
    const meta = PRICE_MARKET_MAP[id];
    if (!meta || meta.noSync) return;
    const base = meta.name.replace(/\s*\([^)]*\)\s*$/, '');
    const candidates = [meta.name];
    if (base !== meta.name) candidates.push(base);
    let usd = 0;
    for (let i = 0; i < candidates.length; i += 1) {
      const rec = data[candidates[i]];
      const value = rec && typeof rec === 'object' ? Number(rec.price) : Number(rec);
      if (value > 0) {
        usd = value;
        break;
      }
    }
    if (usd > 0) out[id] = Math.max(1, Math.round(usd * rate * (meta.factor || 1)));
  });
  return out;
}

function fetchFxRate() {
  const urls = PRICE_SYNC.fxUrls;
  function tryNext(index) {
    if (index >= urls.length) return Promise.reject(new Error('fx unavailable'));
    return fetchJsonWithTimeout(urls[index], { cache: 'no-store' }, 6000).then(function (data) {
      const rate = parseFxRate(data);
      if (!(rate > 0)) throw new Error('bad fx');
      return rate;
    }).catch(function () {
      return tryNext(index + 1);
    });
  }
  return tryNext(0);
}

function fetchGithubFeed(index) {
  const urls = PRICE_SYNC.githubUrls;
  if (index >= urls.length) return Promise.reject(new Error('price feed unavailable'));
  return fetchJsonWithTimeout(urls[index], { cache: 'no-store' }, PRICE_SYNC.timeoutMs).then(function (data) {
    if (!data || typeof data !== 'object') throw new Error('bad price feed');
    return { data: data, source: index === 0 ? 'Открытый JSON-прайс Steam' : 'Открытый JSON-прайс (CDN)' };
  }).catch(function () {
    return fetchGithubFeed(index + 1);
  });
}

function runPriceSync() {
  return Promise.all([
    fetchGithubFeed(0),
    fetchFxRate()
  ]).then(function (res) {
    const prices = parseGithubPrices(res[0].data, res[1]);
    if (!Object.keys(prices).length) throw new Error('no prices parsed');
    return {
      prices: prices,
      source: res[0].source + ' · курс ЦБ',
      rate: res[1],
      count: Object.keys(prices).length
    };
  });
}

function applySyncedPrices(prices) {
  const changed = applyPriceMap(prices);
  rebalanceCasePools();
  return changed;
}

function updatePriceSyncUI() {
  const el = byId('priceSyncStatus');
  const text = byId('priceSyncText');
  if (!el || !text) return;
  const sync = state.priceSync || {};
  if (ui.priceSyncRuntime === 'syncing') {
    el.className = 'price-sync is-syncing';
    text.textContent = 'Синхронизация цен…';
    el.title = 'Проверяем открытый JSON-прайс';
    return;
  }
  if (sync.status === 'synced') {
    let when = '';
    if (sync.updatedAt) {
      try { when = new Date(sync.updatedAt).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }); } catch (err) {}
    }
    el.className = 'price-sync is-synced';
    text.textContent = 'Цены синхронизированы' + (when ? ' · ' + when : '');
    el.title = (sync.source || 'Открытый JSON-прайс') + (sync.rate ? ' · курс ' + Number(sync.rate).toFixed(2) + ' ₽/$' : '');
    return;
  }
  el.className = 'price-sync';
  text.textContent = 'Локальный прайс';
  el.title = 'Резервные рыночные цены в рублях';
}

function refreshAfterPriceSync() {
  clearTimeout(ui.priceRefreshTimer);
  if (isBusy()) {
    ui.priceRefreshTimer = setTimeout(refreshAfterPriceSync, 900);
    return;
  }
  renderHeader();
  renderTab(state.activeTab);
}

function startPriceSync() {
  if (ui.priceSyncInFlight) return;
  ui.priceSyncInFlight = true;
  ui.priceSyncRuntime = 'syncing';
  updatePriceSyncUI();
  clearTimeout(ui.priceSyncTimer);
  runPriceSync().then(function (result) {
    applySyncedPrices(result.prices);
    state.marketPrices = buildPriceSnapshot();
    state.priceSync = {
      status: 'synced',
      source: result.source,
      updatedAt: Date.now(),
      rate: result.rate || 0
    };
    saveState();
    ui.priceSyncRuntime = '';
    ui.priceSyncInFlight = false;
    updatePriceSyncUI();
    refreshAfterPriceSync();
    ui.priceSyncTimer = setTimeout(startPriceSync, PRICE_SYNC.intervalMs);
  }).catch(function () {
    ui.priceSyncRuntime = '';
    ui.priceSyncInFlight = false;
    updatePriceSyncUI();
    ui.priceSyncTimer = setTimeout(startPriceSync, PRICE_SYNC.intervalMs);
  });
}
