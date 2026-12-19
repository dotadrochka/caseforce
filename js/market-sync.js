'use strict';
/* CASEFORCE — real CS2 catalog, cases, market prices and USD->RUB sync (ByMykel/CSGO-API + public price snapshot). */
(function () {
  const CFG = Object.assign({
    apiUrls: ['https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/ru/', 'https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/'],
    priceUrls: ['https://prices.csgotrader.app/latest/prices_v6.json', 'https://raw.githubusercontent.com/Gamer6MD/CS2_SkinsMarket_Price/main/prices.json'],
    fxUrls: ['https://www.cbr-xml-daily.ru/daily_json.js', 'https://open.er-api.com/v6/latest/USD'],
    fxFallback: 83.5, ttlMs: 12 * 60 * 60 * 1000, timeoutMs: 15000
  }, (typeof MARKET_SYNC_CONFIG === 'object' && MARKET_SYNC_CONFIG) || {});
  const CK = 'caseforce_market_catalog_v1', PK = 'caseforce_market_prices_v1', FK = 'caseforce_market_fx_v1';
  const RARITY_IDS = { rarity_common_weapon: 'consumer', rarity_uncommon_weapon: 'industrial', rarity_rare_weapon: 'milspec', rarity_mythical_weapon: 'restricted', rarity_legendary_weapon: 'classified', rarity_ancient_weapon: 'covert', rarity_ancient: 'gold' };
  const CS2_CHANCES = { milspec: 0.48, restricted: 0.29, classified: 0.15, covert: 0.06 }, GOLD_CHANCE = 0.02, CASE_PRICE_RATIO = 0.9, FALLBACK = { consumer: 2, industrial: 4, milspec: 20, restricted: 120, classified: 700, covert: 3500, gold: 15000 };
  const ORIG = [
    { cid: 'crate-4904', name: 'Kilowatt Case', a: '#ffb02e', b: '#ffe0a3', e: 'bolt', body: '#4a3a17', dark: '#1d1608' }, { cid: 'crate-4880', name: 'Revolution Case', a: '#ef4444', b: '#fca5a5', e: 'star', body: '#5a1414', dark: '#220707' },
    { cid: 'crate-4818', name: 'Dreams & Nightmares Case', a: '#8b5cf6', b: '#c4b5fd', e: 'spark', body: '#331b66', dark: '#140a2b' }, { cid: 'crate-4846', name: 'Recoil Case', a: '#f97316', b: '#fed7aa', e: 'crosshair', body: '#5b2d12', dark: '#221006' },
    { cid: 'crate-4698', name: 'Fracture Case', a: '#22d3ee', b: '#a5f3fc', e: 'bolt', body: '#134e5a', dark: '#06202a' }, { cid: 'crate-4471', name: 'Clutch Case', a: '#eab308', b: '#fef08a', e: 'star', body: '#4a3a10', dark: '#1c1506' },
    { cid: 'crate-4695', name: 'Prisma 2 Case', a: '#d946ef', b: '#f5d0fe', e: 'spark', body: '#4a1557', dark: '#1d0824' }, { cid: 'crate-4548', name: 'Danger Zone Case', a: '#84cc16', b: '#d9f99d', e: 'crosshair', body: '#354a12', dark: '#131c06' },
    { cid: 'crate-4003', name: 'Operation Bravo Case', a: '#3b82f6', b: '#bfdbfe', e: 'star', body: '#1c3761', dark: '#08152b' }, { cid: 'crate-4352', name: 'Operation Hydra Case', a: '#10b981', b: '#a7f3d0', e: 'crosshair', body: '#0f4a3a', dark: '#05211a' },
    { cid: 'crate-4598', name: 'Prisma Case', a: '#a855f7', b: '#e9d5ff', e: 'spark', body: '#3b1a5c', dark: '#160a26' }, { cid: 'crate-4351', name: 'Spectrum Case', a: '#ec4899', b: '#fbcfe8', e: 'star', body: '#541a3b', dark: '#210a17' },
    { cid: 'crate-4236', name: 'Gamma Case', a: '#14b8a6', b: '#99f6e4', e: 'spark', body: '#0f4a45', dark: '#052321' }, { cid: 'crate-4061', name: 'Chroma Case', a: '#f43f5e', b: '#fecdd3', e: 'bolt', body: '#561625', dark: '#22080f' },
    { cid: 'crate-4017', name: 'Huntsman Weapon Case', a: '#f59e0b', b: '#fde68a', e: 'crosshair', body: '#52350c', dark: '#201404' }, { cid: 'crate-4011', name: 'Operation Phoenix Weapon Case', a: '#fb923c', b: '#fed7aa', e: 'star', body: '#57280f', dark: '#220f05' }
  ];
  const ORIG_MAP = Object.create(null); ORIG.forEach(function (o) { ORIG_MAP[o.cid] = o; });
  const read = function (key) { try { return JSON.parse(window.localStorage.getItem(key) || 'null'); } catch (e) { return null; } };
  const write = function (key, value) { try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} };
  const fresh = function (rec) { return !!(rec && rec.ts && (Date.now() - rec.ts) < CFG.ttlMs); };
  let cachedCat = read(CK), cachedPrice = read(PK), cachedFx = read(FK);
  let update = null, running = false, announced = false, timer = 0, patched = false;
  function getJson(url, ms) {
    return new Promise(function (resolve, reject) {
      let done = false; const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const t = setTimeout(function () { if (done) return; done = true; if (ctrl) { try { ctrl.abort(); } catch (e) {} } reject(new Error('timeout')); }, ms || CFG.timeoutMs);
      fetch(url, ctrl ? { signal: ctrl.signal } : {}).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then(function (d) { if (!done) { done = true; clearTimeout(t); resolve(d); } }).catch(function (e) { if (!done) { done = true; clearTimeout(t); reject(e); } });
    });
  }
  function getFirst(urls, ms) { return urls.reduce(function (p, url) { return p.catch(function () { return getJson(url, ms); }); }, Promise.reject(new Error('no url'))); }
  function pickNum(v) { const n = typeof v === 'string' ? parseFloat(v) : Number(v); return isFinite(n) && n > 0 ? n : 0; }
  function parseFx(d) { if (!d || typeof d !== 'object') return 0; if (d.Valute && d.Valute.USD) return pickNum(d.Valute.USD.Value); if (d.rates) return pickNum(d.rates.RUB); return 0; }
  function recUsd(rec) {
    if (typeof rec === 'number') return rec > 0 ? rec : 0;
    if (!rec || typeof rec !== 'object') return 0;
    const st = typeof rec.steam === 'object' && rec.steam ? rec.steam : {};
    const vals = [rec.price, st.last_24h, st.last_7d, st.last_30d, st.last_90d, rec.csgotrader && rec.csgotrader.price, rec.skinport && (rec.skinport.suggested_price || rec.skinport.starting_at), rec.buff163 && rec.buff163.starting_at && rec.buff163.starting_at.price, rec.csmoney && rec.csmoney.price, rec.bitskins && rec.bitskins.price, rec.lootfarm, rec.csgotm, rec.cstrade && rec.cstrade.price];
    for (let i = 0; i < vals.length; i += 1) { const n = pickNum(vals[i]); if (n > 0) return n; }
    return 0;
  }
  function marketNames(item) {
    const meta = PRICE_MARKET_MAP[item.id], base = item.weapon + ' | ' + item.skin;
    if (meta && meta.name) return [meta.name];
    if (item.skin === 'Vanilla') return [item.weapon, base];
    if (item.rarity === 'gold') return [base + ' (Factory New)', base + ' (Minimal Wear)', base, base + ' (Field-Tested)', base + ' (Well-Worn)', base + ' (Battle-Scarred)'];
    return [base + ' (Factory New)', base + ' (Minimal Wear)', base + ' (Field-Tested)', base + ' (Well-Worn)', base + ' (Battle-Scarred)', base];
  }
  function applyPrices(usdMap, rate) {
    if (!usdMap || !(rate > 0)) return false;
    let changed = false;
    ITEMS.forEach(function (item) {
      const names = marketNames(item), meta = PRICE_MARKET_MAP[item.id]; let usd = 0;
      for (let i = 0; i < names.length; i += 1) { const v = pickNum(usdMap[names[i]]); if (v > 0) { usd = v; break; } }
      if (!(usd > 0)) return;
      const next = Math.max(1, Math.round(usd * ((meta && meta.factor) || 1) * rate));
      if (next !== item.price) { item.price = next; changed = true; }
    });
    return changed;
  }
  function buildUsdMap(raw) {
    const out = Object.create(null);
    ITEMS.forEach(function (item) {
      const names = marketNames(item);
      for (let i = 0; i < names.length; i += 1) { if (raw[names[i]] == null) continue; const usd = recUsd(raw[names[i]]); if (usd > 0) { out[names[i]] = usd; break; } }
    });
    return out;
  }
  function rarityKey(r, rare) {
    if (rare) return 'gold';
    if (r && r.id && RARITY_IDS[r.id]) return RARITY_IDS[r.id];
    const n = String((r && r.name) || '').toLowerCase();
    if (n.indexOf('industrial') >= 0) return 'industrial';
    if (n.indexOf('mil-spec') >= 0 || n.indexOf('milspec') >= 0) return 'milspec';
    if (n.indexOf('restricted') >= 0) return 'restricted';
    if (n.indexOf('classified') >= 0) return 'classified';
    if (n.indexOf('covert') >= 0) return 'covert';
    if (n.indexOf('extraordinary') >= 0) return 'gold';
    return 'consumer';
  }
  function packItem(it, rare) { return { id: it.id, name: it.name, image: it.image || '', r: rarityKey(it.rarity, rare) }; }
  function compactCatalog(skins, crates) {
    const list = [], need = Object.create(null), skinImages = {};
    (crates || []).forEach(function (c) { if (!ORIG_MAP[c.id]) return; list.push({ id: c.id, name: c.name || ORIG_MAP[c.id].name, image: c.image || '', contains: (c.contains || []).map(function (it) { return packItem(it, false); }), rare: (c.contains_rare || []).map(function (it) { return packItem(it, true); }) }); });
    ITEMS.forEach(function (it) { if (it.id.indexOf('api_') !== 0) need[(it.weapon + ' | ' + it.skin).toLowerCase()] = 1; });
    (skins || []).forEach(function (s) { if (s && s.name && s.image && need[s.name.toLowerCase()]) skinImages[s.name] = s.image; });
    return { ts: Date.now(), crates: list, skinImages: skinImages };
  }
  function artType(weapon) {
    const s = String(weapon || '').toLowerCase(), map = [['glove', 'gloves'], ['hand wrap', 'gloves'], ['karambit', 'knife-karambit'], ['butterfly', 'knife-butterfly'], ['skeleton', 'knife-skeleton'], ['huntsman', 'knife-huntsman'], ['nomad', 'knife-nomad'], ['survival', 'knife-survival'], ['talon', 'knife-talon'], ['stiletto', 'knife-stiletto'], ['★', 'knife-stiletto'], ['awp', 'awp'], ['ssg', 'awp'], ['ak-47', 'ak'], ['galil', 'ak'], ['sg 553', 'ak'], ['m4', 'm4'], ['deagle', 'deagle'], ['r8', 'r8'], ['revolver', 'r8'], ['nova', 'shotgun'], ['xm1014', 'shotgun'], ['mag-7', 'shotgun'], ['sawed', 'shotgun'], ['mp', 'smg'], ['p90', 'smg'], ['mac-10', 'smg'], ['ump', 'smg'], ['bizon', 'smg'], ['negev', 'smg'], ['pp-', 'smg']];
    for (let i = 0; i < map.length; i += 1) if (s.indexOf(map[i][0]) >= 0) return map[i][1];
    return 'pistol';
  }
  function ensureItem(raw, rare) {
    const id = 'api_' + String(raw.id || raw.name).replace(/^skin-/, '');
    if (ITEM_MAP[id]) { if (raw.image) SKIN_IMAGES[id] = raw.image; return ITEM_MAP[id]; }
    const rarity = raw.r || rarityKey(null, rare), name = String(raw.name || 'Unknown'), parts = name.split(' | ');
    const weapon = parts[0] || name, skin = parts.length > 1 ? parts.slice(1).join(' | ') : 'Vanilla';
    const color = (RARITIES[rarity] && RARITIES[rarity].color) || '#8a94a6';
    const item = { id: id, weapon: weapon, skin: skin, price: FALLBACK[rarity] || 5, rarity: rarity, apiName: name, art: { type: artType(weapon), pattern: 'slate', palette: [color, '#2a3345', '#dfe7f5', '#0b1018'] } };
    ITEMS.push(item); ITEM_MAP[id] = item;
    if (raw.image) SKIN_IMAGES[id] = raw.image;
    return item;
  }
  function priceOriginal(c) {
    const pool = CASE_POOLS[c.id]; if (!pool) return;
    let ev = 0; pool.items.forEach(function (e) { ev += (e.chance / 100) * e.item.price; });
    const price = Math.max(5, Math.round((ev * CASE_PRICE_RATIO) / 10) * 10);
    c.price = price; c.basePrice = price; c.rtp = price > 0 ? ev / price : 0; c.autoPrice = false;
  }
  function addOriginalCase(cr) {
    if (CASE_MAP[cr.id] || !ORIG_MAP[cr.id]) return;
    const cfg = ORIG_MAP[cr.id], groups = Object.create(null), pool = [], seen = Object.create(null), added = [], grouped = Object.create(null);
    const pushItem = function (item, weight) { if (seen[item.id]) return; seen[item.id] = 1; pool.push([item.id, weight]); added.push(item); };
    const containNames = Object.create(null);
    (cr.contains || []).forEach(function (raw) { const label = String(raw.name || raw.id).toLowerCase(); if (containNames[label]) return; containNames[label] = 1; const item = ensureItem(raw, false); if (grouped[item.id]) return; grouped[item.id] = 1; (groups[item.rarity] = groups[item.rarity] || []).push(item); });
    Object.keys(groups).forEach(function (r) { const arr = groups[r], each = ((CS2_CHANCES[r] || 0) * 100) / arr.length; if (each > 0) arr.forEach(function (item) { pushItem(item, each); }); });
    const rares = [], rareSeen = Object.create(null), rareNames = Object.create(null);
    (cr.rare || []).forEach(function (raw) { const label = String(raw.name || raw.id).toLowerCase(); if (rareNames[label]) return; rareNames[label] = 1; const item = ensureItem(raw, true); if (!rareSeen[item.id]) { rareSeen[item.id] = 1; rares.push(item); } });
    if (rares.length) rares.forEach(function (item) { pushItem(item, (GOLD_CHANCE * 100) / rares.length); });
    let sum = pool.reduce(function (s, e) { return s + e[1]; }, 0); if (!(sum > 0)) return;
    if (Math.abs(sum - 100) > 0.01) pool.forEach(function (e) { e[1] = (e[1] * 100) / sum; });
    const entries = pool.map(function (e) { const item = ITEM_MAP[e[0]]; return { item: item, weight: e[1], baseWeight: e[1], chance: e[1] }; });
    CASE_POOLS[cr.id] = { items: entries, total: 100 };
    const c = { id: cr.id, index: String(CASES.length + 1).padStart(2, '0'), category: 'original', name: cfg.name, price: 100, fixedOdds: true, accent: cfg.a, accent2: cfg.b, tagline: 'Оригинальный кейс CS2 · шансы рулетки', desc: 'Официальный состав CS2: ' + (cr.name || cfg.name) + '. Шансы: 48% синее, 29% фиолетовое, 15% розовое, 6% красное, 2% нож или перчатки.', crate: { body: cfg.body, dark: cfg.dark, trim: cfg.a, glow: cfg.a, emblem: cfg.e }, pool: pool.map(function (e) { return [e[0], e[1]]; }) };
    CASES.push(c); CASE_MAP[c.id] = c; CASE_IMAGES[c.id] = cr.image;
    added.forEach(function (item) {
      if (!ITEM_CASE_MAP[item.id]) { ITEM_CASE_MAP[item.id] = c.id; CONTRACT_POOL.push(item); }
      if (LIVE_TIER_POOLS[item.rarity] && !LIVE_SEEN[item.id]) { LIVE_SEEN[item.id] = true; LIVE_TIER_POOLS[item.rarity].push(item); }
    });
    priceOriginal(c);
  }
  function applyCatalog(cat) {
    if (!cat || !cat.crates) return false;
    const imgs = cat.skinImages || {}, byName = Object.create(null);
    ITEMS.forEach(function (it) { if (it.id.indexOf('api_') !== 0) byName[(it.weapon + ' | ' + it.skin).toLowerCase()] = it; });
    Object.keys(imgs).forEach(function (name) { const it = byName[name.toLowerCase()]; if (it && imgs[name]) SKIN_IMAGES[it.id] = imgs[name]; });
    cat.crates.forEach(addOriginalCase);
    return true;
  }
  function loadCatalog() {
    return Promise.all([getFirst(CFG.apiUrls.map(function (b) { return b + 'skins.json'; })), getFirst(CFG.apiUrls.map(function (b) { return b + 'crates.json'; }))]).then(function (res) { return compactCatalog(res[0], res[1]); });
  }
  function loadMarket() {
    const priceP = getFirst(CFG.priceUrls, CFG.timeoutMs).catch(function () { return null; });
    const fxP = getFirst(CFG.fxUrls, 8000).catch(function () { return null; });
    return Promise.all([priceP, fxP]).then(function (res) { return { raw: res[0], rate: parseFx(res[1]) }; });
  }
  function refresh() {
    const catP = fresh(cachedCat) ? Promise.resolve(null) : loadCatalog();
    const marketP = (fresh(cachedPrice) && fresh(cachedFx)) ? Promise.resolve(null) : loadMarket();
    return Promise.allSettled([catP, marketP]).then(function (res) {
      let applied = false;
      if (res[0].status === 'fulfilled' && res[0].value) { cachedCat = res[0].value; write(CK, cachedCat); applyCatalog(cachedCat); applied = true; }
      if (res[1].status === 'fulfilled' && res[1].value) {
        const m = res[1].value;
        if (m.rate > 0) { cachedFx = { ts: Date.now(), rate: m.rate }; write(FK, cachedFx); }
        if (m.raw && typeof m.raw === 'object') { cachedPrice = { ts: Date.now(), usd: buildUsdMap(m.raw), source: 'CSGO Trader / Steam market' }; write(PK, cachedPrice); }
      }
      if (cachedPrice && cachedPrice.usd && cachedFx && cachedFx.rate > 0) { applyPrices(cachedPrice.usd, cachedFx.rate); applied = true; }
      return { applied: applied, source: 'ByMykel CSGO-API · рыночный прайс', rate: (cachedFx && cachedFx.rate) || CFG.fxFallback };
    });
  }
  function publish(source, rate) { if (typeof update === 'function') update({ source: source, rate: rate || CFG.fxFallback }); }
  function tick() {
    if (!update) return;
    if (fresh(cachedCat) && fresh(cachedPrice) && fresh(cachedFx)) { if (!announced) { announced = true; publish('ByMykel CSGO-API · кэш', cachedFx.rate); } return; }
    if (running) return;
    running = true;
    if (typeof ui !== 'undefined' && typeof updatePriceSyncUI === 'function') { ui.priceSyncRuntime = 'syncing'; updatePriceSyncUI(); }
    refresh().then(function (result) {
      running = false; if (typeof ui !== 'undefined') ui.priceSyncRuntime = '';
      if (result.applied) { announced = true; publish(result.source, result.rate); } else if (typeof updatePriceSyncUI === 'function') updatePriceSyncUI();
    }).catch(function () {
      running = false; if (typeof ui !== 'undefined') { ui.priceSyncRuntime = ''; if (typeof updatePriceSyncUI === 'function') updatePriceSyncUI(); }
    });
  }
  function start(onUpdate) { update = typeof onUpdate === 'function' ? onUpdate : null; if (!update) return; clearInterval(timer); tick(); timer = setInterval(tick, 30 * 60 * 1000); }
  function installRebalance() {
    if (patched || typeof rebalanceCasePools !== 'function') return;
    patched = true;
    const original = rebalanceCasePools;
    window.rebalanceCasePools = function () {
      const saved = [];
      CASES.forEach(function (c) { if (!c.fixedOdds) return; const pool = CASE_POOLS[c.id]; if (!pool) return; saved.push({ c: c, snap: pool.items.map(function (e) { return { e: e, w: e.weight, b: e.baseWeight, ch: e.chance }; }) }); });
      original();
      saved.forEach(function (rec) { rec.snap.forEach(function (s) { s.e.weight = s.w; s.e.baseWeight = s.b; s.e.chance = s.ch; }); priceOriginal(rec.c); });
      const bomzh = CASE_MAP.bomzhfarm;
      if (bomzh) { const pool = CASE_POOLS.bomzhfarm; let ev = 0; if (pool) pool.items.forEach(function (e) { ev += (e.chance / 100) * e.item.price; }); bomzh.price = 5; bomzh.basePrice = 5; bomzh.rtp = ev / 5; bomzh.autoPrice = false; }
    };
  }
  function reapplyPrices() { if (cachedPrice && cachedPrice.usd && cachedFx && cachedFx.rate > 0) return applyPrices(cachedPrice.usd, cachedFx.rate); return false; }
  if (cachedCat) applyCatalog(cachedCat);
  if (cachedPrice && cachedPrice.usd && cachedFx && cachedFx.rate > 0) applyPrices(cachedPrice.usd, cachedFx.rate);
  window.MarketSync = { start: start, installRebalance: installRebalance, reapplyPrices: reapplyPrices, refresh: refresh, config: CFG };
})();
