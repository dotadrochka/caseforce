'use strict';

/* CS2 DROP & UPGRADE — data module: constants, item/case catalogs, images, prices, art, sound and formatting utilities. */

/* ============================================================
   DATA
   ============================================================ */

const STORAGE_KEY = 'cs2-drop-upgrade-v1';

const TOPUP_AMOUNT = 5000;

const START_BALANCE = 15000;

const PROBABILITY_MIN = 5;

const PROBABILITY_MAX = 80;

const MIN_BET_RATIO = 0.05;

const MAX_BET_RATIO = 0.8;

const ROULETTE_ITEMS = 50;

const ROULETTE_WIN_INDEX_MIN = 40;

const ROULETTE_WIN_INDEX_MAX = 45;

const ROULETTE_DURATION = 5200;

const ROULETTE_FAST_DURATION = 1200;

const MULTI_OPEN_OPTIONS = [1, 2, 3];

const LIVE_PLAYER_NAMES = ['xX_Snayper_Xx', 'Kaban4ik', 'NoScope_777', 'FragMaster', 'ToxicWolf', 'LuckyStrike', 'B1T_Hunter', 'CaseKing', 'AmneziaPro', 'Dizzy_Dima', 'P90_Enjoyer', 'FlushaFan', 'S1mpleJr', 'Donk_228', 'Boombl4ik', 'M0nesyFan', 'Magixx_Pro', 'Zhmyshenko', 'KiberKot', 'Sniper_777'];

const BOT_NAMES = ['xX_Shadow_Xx', 'KiberKot', 'Sniper_777', 'NoScopePro', 'FragMaster', 'ToxicWolf', 'LuckyStrike', 'CaseHunter', 'Melonchik', 'GhostAWP', '0xB1T', 'DonkFan_228'];

const BOT_AVATARS = ['🐍', '🦊', '🐺', '🦅', '🐉', '👾', '💀', '🎯', '🔥', '⚡', '🥷', '🤖'];

const BOT_AVATAR_BGS = ['linear-gradient(135deg,#4a2c17,#1d1108)', 'linear-gradient(135deg,#362154,#160d27)', 'linear-gradient(135deg,#263c69,#0e1934)', 'linear-gradient(135deg,#123c3b,#08201f)', 'linear-gradient(135deg,#4a1f2a,#1d0a10)'];

const CONTRACT_MIN_ITEMS = 3;

const CONTRACT_MAX_ITEMS = 10;

const CONTRACT_MIN_MULT = 0.7;

const CONTRACT_MAX_MULT = 2.2;

const DAILY_BONUS_MIN = 150;

const DAILY_BONUS_MAX = 2500;

const DAILY_STREAK_STEP = 0.15;

const DAILY_STREAK_CAP = 6;

const DAILY_SAFES = [
  { id: 'bronze', name: 'Бронзовый сейф', tag: 'Надёжный', min: 150, max: 400, color: '#c98a56', color2: '#ffd0a0', dark: '#4a2c17', confetti: ['#ffd0a0', '#ffb070', '#ffc247', '#ffffff'] },
  { id: 'silver', name: 'Серебряный сейф', tag: 'Баланс', min: 350, max: 900, color: '#9fb4cc', color2: '#eef6ff', dark: '#26364a', confetti: ['#eef6ff', '#9fb4cc', '#ffc247', '#8fd3f4'] },
  { id: 'gold', name: 'Золотой сейф', tag: 'Максимум', min: 800, max: 1600, color: '#ffc247', color2: '#fff0b8', dark: '#4a3a17', confetti: ['#ffc247', '#ffe7a6', '#ffd76e', '#ffffff', '#ff9f1a'] }
];

const DAILY_SAFE_MAP = Object.create(null);

DAILY_SAFES.forEach(function (s) { DAILY_SAFE_MAP[s.id] = s; });

const DAILY_QUESTS = [
  { id: 'open_cases', icon: '📦', title: 'Открыть 5 кейсов', target: 5, reward: 250 },
  { id: 'upgrades', icon: '📈', title: 'Сделать 2 успешных апгрейда', target: 2, reward: 500 },
  { id: 'battle_win', icon: '⚔️', title: 'Выиграть 1 кейс-батл', target: 1, reward: 750 },
  { id: 'high_drop', icon: '💎', title: 'Выбить скин дороже 1 000 ₽', target: 1, reward: 1000 }
];

const DAILY_QUEST_MAP = Object.create(null);

DAILY_QUESTS.forEach(function (q) { DAILY_QUEST_MAP[q.id] = q; });

const RARITIES = {
  consumer: { label: 'Ширпотреб', color: '#b0c3d9' },
  industrial: { label: 'Промышленное', color: '#5e98d9' },
  milspec: { label: 'Армейское', color: '#4b69ff' },
  restricted: { label: 'Запрещённое', color: '#a35cff' },
  classified: { label: 'Тайное', color: '#e24bd8' },
  covert: { label: 'Скрытое', color: '#ff5252' },
  gold: { label: '★ Легендарное', fullLabel: '★ Чрезвычайно редкое', color: '#ffc53d' }
};

const ITEMS = [
  { id: 'p250_dune', weapon: 'P250', skin: 'Sand Dune', price: 3, rarity: 'consumer', art: { type: 'pistol', pattern: 'sand', palette: ['#c9b48c', '#9a8058', '#ead6b0', '#5e4a2f'] } },
  { id: 'p250_dune_bomzh', weapon: 'P250', skin: 'Sand Dune', price: 6, rarity: 'industrial', art: { type: 'pistol', pattern: 'sand', palette: ['#c9b48c', '#9a8058', '#ead6b0', '#5e4a2f'] } },
  { id: 'mp9_oxide', weapon: 'MP9', skin: 'Oxide Flames', price: 3, rarity: 'industrial', art: { type: 'smg', pattern: 'flame', palette: ['#2b1a12', '#5a2e18', '#e0661f', '#ffc15a'] } },
  { id: 'nova_forest', weapon: 'Nova', skin: 'Forest Leaves', price: 2, rarity: 'consumer', art: { type: 'shotgun', pattern: 'forest', palette: ['#1d2e1a', '#324e2a', '#5f7d45', '#a8bf7c'] } },
  { id: 'sg553_army', weapon: 'SG 553', skin: 'Army Sheen', price: 2, rarity: 'consumer', art: { type: 'ak', pattern: 'sage', palette: ['#3b4026', '#565c36', '#7c8450', '#b3b985'] } },
  { id: 'tec9_groundwater', weapon: 'Tec-9', skin: 'Groundwater', price: 1, rarity: 'consumer', art: { type: 'pistol', pattern: 'water', palette: ['#1a2b26', '#2e4a3e', '#5c7d6c', '#a9c7b4'] } },
  { id: 'mp7_forest', weapon: 'MP7', skin: 'Forest DDPAT', price: 2, rarity: 'consumer', art: { type: 'smg', pattern: 'camo', palette: ['#22301c', '#374b2c', '#5b7044', '#121a0f'] } },
  { id: 'p90_sand', weapon: 'P90', skin: 'Sand Spray', price: 1, rarity: 'consumer', art: { type: 'smg', pattern: 'sand', palette: ['#b8a37c', '#8c7653', '#e0d0a8', '#5e4c2f'] } },
  { id: 'famas_colony', weapon: 'FAMAS', skin: 'Colony', price: 1, rarity: 'consumer', art: { type: 'm4', pattern: 'camo', palette: ['#2e3a50', '#46587a', '#7187ad', '#16202f'] } },
  { id: 'mag7_storm', weapon: 'MAG-7', skin: 'Storm', price: 2, rarity: 'industrial', art: { type: 'shotgun', pattern: 'storm', palette: ['#1b2a4a', '#3a5a96', '#8fb8ff', '#e6f0ff'] } },
  { id: 'ak_elite', weapon: 'AK-47', skin: 'Elite Build', price: 45, rarity: 'milspec', art: { type: 'ak', pattern: 'corporate', palette: ['#1a1c20', '#2e3138', '#e2681f', '#f2c14e'] } },
  { id: 'glock_candy', weapon: 'Glock-18', skin: 'Candy Apple', price: 22, rarity: 'milspec', art: { type: 'pistol', pattern: 'slate', palette: ['#4a0d0d', '#8a1414', '#d92b2b', '#ff7a7a'] } },
  { id: 'usp_ticket', weapon: 'USP-S', skin: 'Ticket to Hell', price: 12, rarity: 'milspec', art: { type: 'pistol', pattern: 'flame', palette: ['#1a0d10', '#3a1418', '#d63a2f', '#ffc15a'] } },
  { id: 'm4a1_nitro', weapon: 'M4A1-S', skin: 'Nitro', price: 280, rarity: 'restricted', art: { type: 'm4', pattern: 'slate', palette: ['#14161a', '#2b2e35', '#c9ccd4', '#ff5a36'] } },
  { id: 'ak_redline_jackpot', weapon: 'AK-47', skin: 'Redline', price: 590, rarity: 'classified', art: { type: 'ak', pattern: 'redline', palette: ['#1c1d21', '#2e3037', '#e0262f', '#ff6b6b'] } },
  { id: 'awp_neonoir_bomzh', weapon: 'AWP', skin: 'Neo-Noir', price: 1150, rarity: 'covert', art: { type: 'awp', pattern: 'neonoir', palette: ['#121a36', '#24336c', '#ff4f9a', '#41d8ff'] } },
  { id: 'mp9_storm', weapon: 'MP9', skin: 'Storm', price: 73, rarity: 'consumer', art: { type: 'smg', pattern: 'storm', palette: ['#1b2a4a', '#3a5a96', '#8fb8ff', '#e6f0ff'] } },
  { id: 'dual_colony', weapon: 'Dual Berettas', skin: 'Colony', price: 3, rarity: 'consumer', art: { type: 'pistol', pattern: 'camo', palette: ['#2e3a50', '#46587a', '#7187ad', '#16202f'] } },
  { id: 'nova_predator', weapon: 'Nova', skin: 'Predator', price: 3, rarity: 'consumer', art: { type: 'shotgun', pattern: 'predator', palette: ['#2b3320', '#4c5a2e', '#a36a2c', '#e0c060'] } },
  { id: 'galil_sage', weapon: 'Galil AR', skin: 'Sage Spray', price: 3, rarity: 'industrial', art: { type: 'ak', pattern: 'sage', palette: ['#3f5a48', '#597a61', '#8fb096', '#c7dcc7'] } },
  { id: 'fiveseven_forest', weapon: 'Five-SeveN', skin: 'Forest Night', price: 3, rarity: 'industrial', art: { type: 'pistol', pattern: 'forest', palette: ['#17271f', '#24402f', '#3f6549', '#0b1410'] } },
  { id: 'tec9_ddpat', weapon: 'Tec-9', skin: 'Urban DDPAT', price: 3, rarity: 'industrial', art: { type: 'pistol', pattern: 'camo', palette: ['#3c4658', '#5a6a82', '#8c9bb0', '#1d2430'] } },
  { id: 'sg553_wave', weapon: 'SG 553', skin: 'Wave Spray', price: 583, rarity: 'industrial', art: { type: 'ak', pattern: 'wave', palette: ['#0f2d4a', '#1f5f8a', '#4fc3e8', '#b8f0ff'] } },
  { id: 'famas_cyanospatter', weapon: 'FAMAS', skin: 'Cyanospatter', price: 5, rarity: 'milspec', art: { type: 'm4', pattern: 'splash', palette: ['#0c3b46', '#12808f', '#3ee0e8', '#b5fbff'] } },
  { id: 'mag7_seabird', weapon: 'MAG-7', skin: 'Seabird', price: 330, rarity: 'milspec', art: { type: 'shotgun', pattern: 'wave', palette: ['#1d3345', '#2f6b86', '#e8d7b0', '#9fd8e8'] } },
  { id: 'ump_corporal', weapon: 'UMP-45', skin: 'Corporal', price: 66, rarity: 'milspec', art: { type: 'smg', pattern: 'corporate', palette: ['#22314a', '#3f5878', '#c2a35a', '#e6d8a8'] } },
  { id: 'm4a1_nightterror', weapon: 'M4A1-S', skin: 'Night Terror', price: 58, rarity: 'milspec', art: { type: 'm4', pattern: 'night', palette: ['#1b1530', '#332358', '#ff8a3d', '#ffc46b'] } },
  { id: 'glock_water', weapon: 'Glock-18', skin: 'Water Elemental', price: 1641, rarity: 'restricted', art: { type: 'pistol', pattern: 'water', palette: ['#08304f', '#0e6aa0', '#35c6ef', '#d7f7ff'] } },
  { id: 'deagle_corinthian', weapon: 'Desert Eagle', skin: 'Corinthian', price: 46, rarity: 'restricted', art: { type: 'deagle', pattern: 'corinthian', palette: ['#121a2d', '#263654', '#c9a24e', '#f2dc9a'] } },
  { id: 'mac10_neon', weapon: 'MAC-10', skin: 'Neon Rider', price: 10131, rarity: 'restricted', art: { type: 'smg', pattern: 'neon', palette: ['#201035', '#4a1b78', '#ff3db8', '#3de8ff'] } },
  { id: 'awp_atheris', weapon: 'AWP', skin: 'Atheris', price: 479, rarity: 'restricted', art: { type: 'awp', pattern: 'snake', palette: ['#16210f', '#31461f', '#b6c24a', '#e9ef9a'] } },
  { id: 'usp_cortex', weapon: 'USP-S', skin: 'Cortex', price: 346, rarity: 'restricted', art: { type: 'pistol', pattern: 'cortex', palette: ['#1b1f30', '#3a3f63', '#d46bd6', '#ffb3f0'] } },
  { id: 'awp_wormgod', weapon: 'AWP', skin: 'Worm God', price: 229, rarity: 'restricted', art: { type: 'awp', pattern: 'flame', palette: ['#20130d', '#4b2313', '#ff7a1f', '#ffd15c'] } },
  { id: 'ak_slate', weapon: 'AK-47', skin: 'Slate', price: 448, rarity: 'restricted', art: { type: 'ak', pattern: 'slate', palette: ['#1f2733', '#3a4758', '#63758c', '#9fb2c8'] } },
  { id: 'ak_redline', weapon: 'AK-47', skin: 'Redline', price: 4272, rarity: 'classified', art: { type: 'ak', pattern: 'redline', palette: ['#1c1d21', '#2e3037', '#e0262f', '#ff6b6b'] } },
  { id: 'm4a4_desolate', weapon: 'M4A4', skin: 'Desolate Space', price: 1698, rarity: 'classified', art: { type: 'm4', pattern: 'desolate', palette: ['#cfc1a1', '#8f7654', '#2d7b7a', '#f1e7cf'] } },
  { id: 'awp_neonoir', weapon: 'AWP', skin: 'Neo-Noir', price: 3681, rarity: 'classified', art: { type: 'awp', pattern: 'neonoir', palette: ['#121a36', '#24336c', '#ff4f9a', '#41d8ff'] } },
  { id: 'deagle_printstream', weapon: 'Desert Eagle', skin: 'Printstream', price: 3666, rarity: 'classified', art: { type: 'deagle', pattern: 'printstream', palette: ['#f2f3f6', '#cfd4df', '#ff58c8', '#48c8ff'] } },
  { id: 'r8_fade', weapon: 'R8 Revolver', skin: 'Fade', price: 9320, rarity: 'covert', art: { type: 'r8', pattern: 'fade', palette: ['#ff4d9a', '#ffc24a', '#9a5cff', '#4ac8ff'] } },
  { id: 'awp_asiimov', weapon: 'AWP', skin: 'Asiimov', price: 11257, rarity: 'covert', art: { type: 'awp', pattern: 'asiimov', palette: ['#f2f1ea', '#d7d5cc', '#ff7b1f', '#161616'] } },
  { id: 'deagle_blaze', weapon: 'Desert Eagle', skin: 'Blaze', price: 67011, rarity: 'covert', art: { type: 'deagle', pattern: 'blaze', palette: ['#17110d', '#3a1b0f', '#ff6a1a', '#ffd24a'] } },
  { id: 'ak_vulcan', weapon: 'AK-47', skin: 'Vulcan', price: 22279, rarity: 'covert', art: { type: 'ak', pattern: 'vulcan', palette: ['#f1f2f4', '#c8ccd4', '#25c7e8', '#14161a'] } },
  { id: 'm4a1_printstream', weapon: 'M4A1-S', skin: 'Printstream', price: 17716, rarity: 'covert', art: { type: 'm4', pattern: 'printstream', palette: ['#f2f3f6', '#cfd4df', '#ff58c8', '#48c8ff'] } },
  { id: 'awp_dragonlore', weapon: 'AWP', skin: 'Dragon Lore', price: 589740, rarity: 'covert', art: { type: 'awp', pattern: 'dragonlore', palette: ['#d4a843', '#b8860b', '#8b6914', '#ffd700'] } },
  { id: 'awp_gungnir', weapon: 'AWP', skin: 'Gungnir', price: 637932, rarity: 'covert', art: { type: 'awp', pattern: 'gungnir', palette: ['#1a1a2e', '#4a4a8a', '#8a8aff', '#e8e8ff'] } },
  { id: 'ak_wildlotus', weapon: 'AK-47', skin: 'Wild Lotus', price: 595180, rarity: 'covert', art: { type: 'ak', pattern: 'wildlotus', palette: ['#e8c56d', '#c8a048', '#8b7355', '#ffd700'] } },
  { id: 'ak_fireserpent', weapon: 'AK-47', skin: 'Fire Serpent', price: 70178, rarity: 'covert', art: { type: 'ak', pattern: 'fireserpent', palette: ['#ff4500', '#ff8c00', '#ffd700', '#8b0000'] } },
  { id: 'ak_bloodsport', weapon: 'AK-47', skin: 'Bloodsport', price: 12212, rarity: 'covert', art: { type: 'ak', pattern: 'bloodsport', palette: ['#ff1744', '#ff6b6b', '#ffcccc', '#fff0f0'] } },
  { id: 'm4a1_hotrod', weapon: 'M4A1-S', skin: 'Hot Rod', price: 194699, rarity: 'covert', art: { type: 'm4', pattern: 'hotrod', palette: ['#ff3b30', '#ff9500', '#ffcc00', '#ffffff'] } },
  { id: 'm4a4_howl', weapon: 'M4A4', skin: 'Howl', price: 381542, rarity: 'covert', art: { type: 'm4', pattern: 'howl', palette: ['#1a1a2e', '#ff3b30', '#ff8c00', '#ffd700'] } },
  { id: 'usp_killconfirmed', weapon: 'USP-S', skin: 'Kill Confirmed', price: 6178, rarity: 'covert', art: { type: 'pistol', pattern: 'killconfirmed', palette: ['#ff3b30', '#ffcc00', '#1a1a2e', '#ffffff'] } },
  { id: 'glock_fade', weapon: 'Glock-18', skin: 'Fade', price: 136716, rarity: 'covert', art: { type: 'pistol', pattern: 'fade', palette: ['#ff4d9a', '#ffc24a', '#9a5cff', '#4ac8ff'] } },
  { id: 'p250_see_you_later', weapon: 'P250', skin: 'See Ya Later', price: 8781, rarity: 'classified', art: { type: 'pistol', pattern: 'see_you_later', palette: ['#ff3b30', '#ff9500', '#ffcc00', '#ffffff'] } },
  { id: 'mac10_neon_rider', weapon: 'MAC-10', skin: 'Neon Rider', price: 10131, rarity: 'classified', art: { type: 'smg', pattern: 'neon_rider', palette: ['#ff00ff', '#00ffff', '#ffff00', '#ffffff'] } },
  { id: 'mp9_starlight', weapon: 'MP9', skin: 'Starlight Protector', price: 6293, rarity: 'classified', art: { type: 'smg', pattern: 'starlight', palette: ['#1a1a2e', '#4a4a8a', '#8a8aff', '#e8e8ff'] } },
  { id: 'ak_redline_2', weapon: 'AK-47', skin: 'Redline', price: 4272, rarity: 'classified', art: { type: 'ak', pattern: 'redline', palette: ['#1c1d21', '#2e3037', '#e0262f', '#ff6b6b'] } },
  { id: 'm4a1_decimator', weapon: 'M4A1-S', skin: 'Decimator', price: 1195, rarity: 'classified', art: { type: 'm4', pattern: 'decimator', palette: ['#ff3b30', '#1a1a2e', '#4a4a8a', '#ffffff'] } },
  { id: 'usp_cortex_2', weapon: 'USP-S', skin: 'Cortex', price: 346, rarity: 'restricted', art: { type: 'pistol', pattern: 'cortex', palette: ['#1b1f30', '#3a3f63', '#d46bd6', '#ffb3f0'] } },
  { id: 'glock_water_2', weapon: 'Glock-18', skin: 'Water Elemental', price: 1641, rarity: 'restricted', art: { type: 'pistol', pattern: 'water', palette: ['#08304f', '#0e6aa0', '#35c6ef', '#d7f7ff'] } },
  { id: 'deagle_mecha', weapon: 'Desert Eagle', skin: 'Mecha Industries', price: 550, rarity: 'restricted', art: { type: 'deagle', pattern: 'mecha', palette: ['#4a4a8a', '#8a8aff', '#1a1a2e', '#e8e8ff'] } },
  { id: 'p90_asiimov', weapon: 'P90', skin: 'Asiimov', price: 15359, rarity: 'classified', art: { type: 'smg', pattern: 'asiimov', palette: ['#f2f1ea', '#d7d5cc', '#ff7b1f', '#161616'] } },
  { id: 'ssg08_dragonfire', weapon: 'SSG 08', skin: 'Dragonfire', price: 27447, rarity: 'classified', art: { type: 'awp', pattern: 'dragonfire', palette: ['#ff4500', '#ff8c00', '#ffd700', '#8b0000'] } },
  { id: 'fiveseven_hyperbeast', weapon: 'Five-SeveN', skin: 'Hyper Beast', price: 27853, rarity: 'classified', art: { type: 'pistol', pattern: 'hyperbeast', palette: ['#ff3b30', '#ff9500', '#ffcc00', '#1a1a2e'] } },
  { id: 'p250_asiimov', weapon: 'P250', skin: 'Asiimov', price: 1650, rarity: 'classified', art: { type: 'pistol', pattern: 'asiimov', palette: ['#f2f1ea', '#d7d5cc', '#ff7b1f', '#161616'] } },
  { id: 'm4a4_asiimov', weapon: 'M4A4', skin: 'Asiimov', price: 5600, rarity: 'covert', art: { type: 'm4', pattern: 'asiimov', palette: ['#f2f1ea', '#d7d5cc', '#ff7b1f', '#161616'] } },
  { id: 'awp_redline', weapon: 'AWP', skin: 'Redline', price: 2400, rarity: 'classified', art: { type: 'awp', pattern: 'redline', palette: ['#1c1d21', '#2e3037', '#e0262f', '#ff6b6b'] } },
  { id: 'awp_hyperbeast', weapon: 'AWP', skin: 'Hyper Beast', price: 6200, rarity: 'covert', art: { type: 'awp', pattern: 'flame', palette: ['#1a1a2e', '#ff3b30', '#ff9500', '#ffcc00'] } },
  { id: 'glock_bullet_queen', weapon: 'Glock-18', skin: 'Bullet Queen', price: 980, rarity: 'classified', art: { type: 'pistol', pattern: 'neon_rider', palette: ['#ff2d8d', '#00d4ff', '#ffd23f', '#ffffff'] } },
  { id: 'usp_printstream', weapon: 'USP-S', skin: 'Printstream', price: 3900, rarity: 'covert', art: { type: 'pistol', pattern: 'printstream', palette: ['#f2f3f6', '#cfd4df', '#ff58c8', '#48c8ff'] } },
  { id: 'usp_neonoir', weapon: 'USP-S', skin: 'Neo-Noir', price: 1320, rarity: 'classified', art: { type: 'pistol', pattern: 'neonoir', palette: ['#121a36', '#24336c', '#ff4f9a', '#41d8ff'] } },
  { id: 'ak_pointdisarray', weapon: 'AK-47', skin: 'Point Disarray', price: 1280, rarity: 'classified', art: { type: 'ak', pattern: 'starlight', palette: ['#131a3a', '#2a3fa8', '#ff7a1f', '#ffd23f'] } },
  { id: 'm4a1_basilisk', weapon: 'M4A1-S', skin: 'Basilisk', price: 1150, rarity: 'classified', art: { type: 'm4', pattern: 'snake', palette: ['#0d1b1e', '#1f4a4f', '#39c6b5', '#b8fff4'] } },
  { id: 'knife_karambit_doppler', weapon: '★ Karambit', skin: 'Doppler', price: 110154, rarity: 'gold', art: { type: 'knife-karambit', pattern: 'doppler', palette: ['#e6195b', '#a11ad6', '#ff6ec7', '#2d3a8c'] } },
  { id: 'knife_karambit_fade', weapon: '★ Karambit', skin: 'Fade', price: 149432, rarity: 'gold', art: { type: 'knife-karambit', pattern: 'fade', palette: ['#ff4d9a', '#ffc24a', '#9a5cff', '#4ac8ff'] } },
  { id: 'knife_butterfly_fade', weapon: '★ Butterfly Knife', skin: 'Fade', price: 199655, rarity: 'gold', art: { type: 'knife-butterfly', pattern: 'fade', palette: ['#ff4d9a', '#ffc24a', '#9a5cff', '#4ac8ff'] } },
  { id: 'knife_butterfly_doppler', weapon: '★ Butterfly Knife', skin: 'Doppler', price: 211649, rarity: 'gold', art: { type: 'knife-butterfly', pattern: 'doppler', palette: ['#e6195b', '#a11ad6', '#ff6ec7', '#2d3a8c'] } },
  { id: 'knife_m9_lore', weapon: '★ M9 Bayonet', skin: 'Lore', price: 36568, rarity: 'gold', art: { type: 'knife-m9', pattern: 'lore', palette: ['#d4a843', '#b8860b', '#8b6914', '#ffd700'] } },
  { id: 'knife_m9_crimson', weapon: '★ M9 Bayonet', skin: 'Crimson Web', price: 40401, rarity: 'gold', art: { type: 'knife-m9', pattern: 'web', palette: ['#5c0b14', '#a11a24', '#ff7a86', '#e5c2c2'] } },
  { id: 'knife_skeleton_fade', weapon: '★ Skeleton Knife', skin: 'Fade', price: 40704, rarity: 'gold', art: { type: 'knife-skeleton', pattern: 'fade', palette: ['#ff4d9a', '#ffc24a', '#9a5cff', '#4ac8ff'] } },
  { id: 'knife_nomad_bluesteel', weapon: '★ Nomad Knife', skin: 'Blue Steel', price: 10629, rarity: 'gold', art: { type: 'knife-nomad', pattern: 'bluesteel', palette: ['#496a8c', '#7da4c8', '#cfe3f5', '#1e334b'] } },
  { id: 'knife_nomad_crimson', weapon: '★ Nomad Knife', skin: 'Crimson Web', price: 14930, rarity: 'gold', art: { type: 'knife-nomad', pattern: 'web', palette: ['#5c0b14', '#a11a24', '#ff7a86', '#e5c2c2'] } },
  { id: 'knife_survival_fade', weapon: '★ Survival Knife', skin: 'Fade', price: 13125, rarity: 'gold', art: { type: 'knife-survival', pattern: 'fade', palette: ['#ff4d9a', '#ffc24a', '#9a5cff', '#4ac8ff'] } },
  { id: 'knife_talon_tiger', weapon: '★ Talon Knife', skin: 'Tiger Tooth', price: 38501, rarity: 'gold', art: { type: 'knife-talon', pattern: 'tiger', palette: ['#ff8c1a', '#e8b53a', '#1b130b', '#ffe38a'] } },
  { id: 'knife_stiletto_bluegem', weapon: '★ Stiletto Knife', skin: 'Case Hardened (Blue Gem)', price: 390000, rarity: 'gold', art: { type: 'knife-stiletto', pattern: 'bluegem', palette: ['#1b4fd6', '#3f7dff', '#d6b35a', '#9fb8d8'] } },
  { id: 'knife_huntsman_doppler', weapon: '★ Huntsman Knife', skin: 'Doppler', price: 22429, rarity: 'gold', art: { type: 'knife-huntsman', pattern: 'doppler', palette: ['#e6195b', '#a11ad6', '#ff6ec7', '#2d3a8c'] } },
  { id: 'gloves_pandoras_box', weapon: '★ Sport Gloves', skin: "Pandora's Box", price: 368784, rarity: 'gold', art: { type: 'gloves', pattern: 'pandoras_box', palette: ['#ff3b30', '#ff9500', '#ffcc00', '#1a1a2e'] } },
  { id: 'gloves_crimson_kimono', weapon: '★ Specialist Gloves', skin: 'Crimson Kimono', price: 177314, rarity: 'gold', art: { type: 'gloves', pattern: 'crimson_kimono', palette: ['#ff3b30', '#8b0000', '#ffd700', '#ffffff'] } },
  { id: 'gloves_king_snake', weapon: '★ Driver Gloves', skin: 'King Snake', price: 16327, rarity: 'gold', art: { type: 'gloves', pattern: 'king_snake', palette: ['#1a1a2e', '#4a4a8a', '#8a8aff', '#e8e8ff'] } }
];

const PRICE_MARKET_MAP = {
  p250_dune: { name: 'P250 | Sand Dune (Field-Tested)' },
  mp9_storm: { name: 'MP9 | Storm (Field-Tested)' },
  dual_colony: { name: 'Dual Berettas | Colony (Field-Tested)' },
  nova_predator: { name: 'Nova | Predator (Field-Tested)' },
  galil_sage: { name: 'Galil AR | Sage Spray (Field-Tested)' },
  fiveseven_forest: { name: 'Five-SeveN | Forest Night (Field-Tested)' },
  tec9_ddpat: { name: 'Tec-9 | Urban DDPAT (Field-Tested)' },
  sg553_wave: { name: 'SG 553 | Wave Spray (Field-Tested)' },
  famas_cyanospatter: { name: 'FAMAS | Cyanospatter (Field-Tested)' },
  mag7_seabird: { name: 'MAG-7 | Seabird (Field-Tested)' },
  ump_corporal: { name: 'UMP-45 | Corporal (Field-Tested)' },
  m4a1_nightterror: { name: 'M4A1-S | Night Terror (Field-Tested)' },
  glock_water: { name: 'Glock-18 | Water Elemental (Field-Tested)' },
  deagle_corinthian: { name: 'Desert Eagle | Corinthian (Field-Tested)' },
  mac10_neon: { name: 'MAC-10 | Neon Rider (Field-Tested)' },
  awp_atheris: { name: 'AWP | Atheris (Field-Tested)' },
  usp_cortex: { name: 'USP-S | Cortex (Field-Tested)' },
  awp_wormgod: { name: 'AWP | Worm God (Field-Tested)' },
  ak_slate: { name: 'AK-47 | Slate (Field-Tested)' },
  ak_redline: { name: 'AK-47 | Redline (Field-Tested)' },
  m4a4_desolate: { name: 'M4A4 | Desolate Space (Field-Tested)' },
  awp_neonoir: { name: 'AWP | Neo-Noir (Field-Tested)' },
  deagle_printstream: { name: 'Desert Eagle | Printstream (Field-Tested)' },
  r8_fade: { name: 'R8 Revolver | Fade (Factory New)' },
  awp_asiimov: { name: 'AWP | Asiimov (Field-Tested)' },
  deagle_blaze: { name: 'Desert Eagle | Blaze (Factory New)' },
  ak_vulcan: { name: 'AK-47 | Vulcan (Field-Tested)' },
  m4a1_printstream: { name: 'M4A1-S | Printstream (Field-Tested)' },
  awp_dragonlore: { name: 'AWP | Dragon Lore (Field-Tested)' },
  awp_gungnir: { name: 'AWP | Gungnir (Field-Tested)' },
  ak_wildlotus: { name: 'AK-47 | Wild Lotus (Field-Tested)' },
  ak_fireserpent: { name: 'AK-47 | Fire Serpent (Field-Tested)' },
  ak_bloodsport: { name: 'AK-47 | Bloodsport (Field-Tested)' },
  m4a1_hotrod: { name: 'M4A1-S | Hot Rod (Factory New)' },
  m4a4_howl: { name: 'M4A4 | Howl (Field-Tested)' },
  usp_killconfirmed: { name: 'USP-S | Kill Confirmed (Field-Tested)' },
  glock_fade: { name: 'Glock-18 | Fade (Factory New)' },
  p250_see_you_later: { name: 'P250 | See Ya Later (Field-Tested)' },
  mac10_neon_rider: { name: 'MAC-10 | Neon Rider (Field-Tested)' },
  mp9_starlight: { name: 'MP9 | Starlight Protector (Field-Tested)' },
  ak_redline_2: { name: 'AK-47 | Redline (Field-Tested)' },
  m4a1_decimator: { name: 'M4A1-S | Decimator (Field-Tested)' },
  usp_cortex_2: { name: 'USP-S | Cortex (Field-Tested)' },
  glock_water_2: { name: 'Glock-18 | Water Elemental (Field-Tested)' },
  deagle_mecha: { name: 'Desert Eagle | Mecha Industries (Field-Tested)' },
  p90_asiimov: { name: 'P90 | Asiimov (Field-Tested)' },
  ssg08_dragonfire: { name: 'SSG 08 | Dragonfire (Field-Tested)' },
  fiveseven_hyperbeast: { name: 'Five-SeveN | Hyper Beast (Field-Tested)' },
  knife_karambit_doppler: { name: '★ Karambit | Doppler (Factory New)' },
  knife_karambit_fade: { name: '★ Karambit | Fade (Factory New)' },
  knife_butterfly_fade: { name: '★ Butterfly Knife | Fade (Factory New)' },
  knife_butterfly_doppler: { name: '★ Butterfly Knife | Doppler (Factory New)' },
  knife_m9_lore: { name: '★ M9 Bayonet | Lore (Field-Tested)' },
  knife_m9_crimson: { name: '★ M9 Bayonet | Crimson Web (Field-Tested)' },
  knife_skeleton_fade: { name: '★ Skeleton Knife | Fade (Factory New)' },
  knife_nomad_bluesteel: { name: '★ Nomad Knife | Blue Steel (Field-Tested)' },
  knife_nomad_crimson: { name: '★ Nomad Knife | Crimson Web (Field-Tested)' },
  knife_survival_fade: { name: '★ Survival Knife | Fade (Factory New)' },
  knife_talon_tiger: { name: '★ Talon Knife | Tiger Tooth (Factory New)' },
  knife_stiletto_bluegem: { name: '★ Stiletto Knife | Case Hardened (Field-Tested)', factor: 15 },
  knife_huntsman_doppler: { name: '★ Huntsman Knife | Doppler (Factory New)' },
  gloves_pandoras_box: { name: "★ Sport Gloves | Pandora's Box (Field-Tested)" },
  gloves_crimson_kimono: { name: '★ Specialist Gloves | Crimson Kimono (Field-Tested)' },
  gloves_king_snake: { name: '★ Driver Gloves | King Snake (Field-Tested)' }
};

const PRICE_SYNC = {
  rtpTarget: 0.8,
  probFloor: 0.0001,
  githubUrls: [
    'https://raw.githubusercontent.com/Gamer6MD/CS2_SkinsMarket_Price/main/prices.json',
    'https://cdn.jsdelivr.net/gh/Gamer6MD/CS2_SkinsMarket_Price@main/prices.json'
  ],
  fxUrls: ['https://www.cbr-xml-daily.ru/daily_json.js', 'https://open.er-api.com/v6/latest/USD'],
  intervalMs: 15 * 60 * 1000,
  timeoutMs: 7000
};

const MARKET_SYNC_CONFIG = {
  apiUrls: [
    'https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/ru/',
    'https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/'
  ],
  priceUrls: [
    'https://prices.csgotrader.app/latest/prices_v6.json',
    'https://raw.githubusercontent.com/Gamer6MD/CS2_SkinsMarket_Price/main/prices.json'
  ],
  fxUrls: ['https://www.cbr-xml-daily.ru/daily_json.js', 'https://open.er-api.com/v6/latest/USD'],
  fxFallback: 83.5,
  ttlMs: 12 * 60 * 60 * 1000,
  timeoutMs: 15000
};

const SKIN_IMAGES = {
  p250_dune: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLhzMOwwjFU0OGvZqBSLPmUBnPelesn5-RrSXDlwRhx5TjSwtmocCifPwQpDpshReBfsxPrk4DhNu3jshue1dy8VcXxuA',
  mp9_storm: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8js_f7i1k_OaheqlrMv-dGlicyOl-pK8_S3zjxRh_5mmGn9epIymQPQBxDpQlFuUJ5xa6kt2yZLjkswLY2ooT02yg2WH9Y1dp',
  dual_colony: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL0kp_0-B1I4M29eKVuJc-eD3WZz-tJvOhuRz39wRx2smzVyIqtJ3OQaARzDschFO5esxm5mtHiM-7l5wCN3ohBxSz63zQJsHg_UethgQ',
  nova_predator: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL_kYDhwjFL0OirarZsI_GeMWuZxuZi_rE8Fy2xx0h25z-Eyt77eSnEbw8mXJEmQeMP5EXrx4ezN7jgtAKNjIlbjXKpxHjTAt0',
  galil_sage: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2n5rp8SNJ0OG-V7d9MvGKMWOV0utkpN56Ti62qhEutDWR1N6qcCqSOgEiCsMhQLZftxnpxtfkP-Ph71eMjYtDmCX3jytO5nlt5OkcEf1yc_oaZQU',
  fiveseven_forest: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL3l4Dl7idN6vyRYL1SJv-BC3SE_uB_t-l9cCW6khUz_T7Untv9cXmfPAEnCZFwRLUJtEXtxN3iN-mz7gffjtkRnir-2nkauyx1o7FVpfrK-Xo',
  tec9_ddpat: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLlm5W5wipC0PaqeKV5H-WBDFicyOl-pK89HC3iwkwh522Dm9qqIijEbQN1XJt1TOZb5kbtkIbkZr7l4QTeiYIQ02yg2SkrOr2J',
  sg553_wave: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLimcO1qx1I_829eLZsOc-ED3GV0tF0ouB_QBa_nBovp3PcwoqtdC3BOwQkCZB3QOIIsxm_kNyyZuzg7w3f2YNEnn6qjS0Y6Clq_a9cBmkkHSs4',
  famas_cyanospatter: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL3n5vh7h1T9s28baFrH_yaCW-Ej7olsbNsG3rmzEoj5m6Hz9atJC2WOg8iDJchR7JeuhfuwIbnZO3k4FHAy9USioZeSPo',
  mag7_seabird: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8n5G3wjFU0PO_faVSLPmUBnPel-oj5LhsTnniwRx15TmDn9esdXLGPFIlW5QiRuRftEG8xNTgMuLrtRue1dzd1mVtfQ',
  ump_corporal: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLkk4a0qB1Y-s27ZbRSI_-BHmiCwOJJvOhuRz39wUUi4W6Bzdipd3KWOwInXJFyTbEKuhbtloHlMbzm5AbW2YkWzSv5jjQJsHiIsauxOw',
  m4a1_nightterror: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwjFS4_ega6F_H_eAMWrEwL9lj-hnXCa-mxQmjDGMnYftby3FPFVxA5ZwRecOtUXuxtPiNL_jsQLc2NkTzS38jC5L7ydj5u8EUKo7uvqAgGSM4LM',
  glock_water: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1Y-s2pZKtuK72fB3aFxP11te99cCW6khUz_TjVyompc3-QOFR2DJQkFOMJtBbqk9LlY-7n5QLZjtkTxCWqhixPv311o7FVIf8eASQ',
  deagle_corinthian: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL1m5fn8Sdk7uORbKFsJ_yWMWSf0-d4pOlgTieMmRQguynLzNz4Iy2ebgUmDZB4QeEDskO5ktWzMrjm7wPd2IlGmCr_3XxBuClr4PFCD_To4zX47g',
  mac10_neon: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8n5WxrR1Y-s2jaac8cM-dC2ie0-dytfNWQyC0nQlp5DzTntmgdC7COABxX5NxQrUOtUS5w4LgMu6zsVCK2IJCmyisjitM6DErvbicsEA0SQ',
  awp_atheris: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwiYbf_jdk7uW-V7JkMPWBMWuZxuZi_rZsS3zgzU8isW3dnIr6eHKfPVAhDpojEe9YsUW4xta1Nuzm5FDci4NbjXKpmWVQppo',
  usp_cortex: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLkjYbf7itX6vytbbZSI-WsG3SA_u1jpN5lRi67gVNz4G7Qm938cS_Da1AhXpB1EeVb4xm4mtDjN7vj4A3b2NpGyCr52i4Y8G81tMzdoYZ7',
  awp_wormgod: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwiYbf_DNk7uW-V7B6Kf6WMWuZxuZi_uRoGH3iw0wh4j7cnt6ucSqSZwUkCMB5TLIPsES_kNbuYeOwtgXai4NbjXKpZ4kj0o0',
  ak_slate: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiVI0POlPPNSMOKcCGKD0ud5vuBlcCW6khUz_W3Sytb4cCqTOFUpWJtzTOUD5hPsw9a0Yrnrs1SK3ooXzy6shilM5311o7FVYrIufmI',
  ak_redline: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiFO0POlPPNSI_-RHGavzedxuPUnFniykEtzsWWBzoyuIiifaAchDZUjTOZe4RC_w4buM-6z7wzbgokUyzK-0H08hRGDMA',
  m4a4_desolate: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwiFO0P_6afBSJPWAAWuR1etJo_FoTCyMmRQguynLnNepJXPEaQJyDZJ0QOdbsxi7ktS0Y-Li4ADegthGn32ojCJJ7CxosfFCD_SyjfEkHg',
  awp_neonoir: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwiYbf_jdk7uW-V6poL_6cB3WvzedxuPUnHirrxR4l423SyI39I3KXPwdxWZclQeNZ5EXskYfnNeyw71OMi9lNzDK-0H3r66pOTw',
  deagle_printstream: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL1m5fn8Sdk7OeRbKFsJ8-DHG6e1f1iouRoQha_nBovp3OGmdeqInyVP1V0XsYlRbEI50a5wNyzZr605AyI3t5MmCSohylAuC89_a9cBoMY9UkV',
  r8_fade: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLjm4Dv8TRe_c2vaZtrIfSWMXWV1-F6puR7cCW6khUz_W2EnIuheSiVZgIgX8F3Ee9YthLuw9LjMePqswCL34kQzHj6iypPu351o7FV6jjqgC8',
  awp_asiimov: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwiYbf_jdk7uW-V6V-Kf2cGFidxOp_pewnF3nhxEt0sGnSzN76dH3GOg9xC8FyEORftRe-x9PuYurq71bW3d8UnjK-0H0YSTpMGQ',
  deagle_blaze: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL1m5fn8Sdk7vORbqhsLfWAMWuZxuZi_uI_TX6wxxkjsGXXnImsJ37COlUoWcByEOMOtxa5kdXmNu3htVPZjN1bjXKpkHLRfQU',
  ak_vulcan: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiFO0POlPPNSMuWRDGKC_uJ_t-l9AXCxxEh14zjTztivci2ePQZ2W8NzTecD4BKwloLiYeqxtAOIj9gUyyngznQeF7I6QE8',
  m4a1_printstream: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwjFS4_ega6F_H_OGMWrEwL9lj_F7Rienhgk1tjyIpYPwJiPTcAAoCpsiEO5ZsUbpm9C2Zuni4VHW3o5EzSX62HxP7Sg96-hWVqYi_6TJz1aW0nxrkGs',
  awp_dragonlore: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwiYbf_jdk4veqYaF7IfysCnWRxuF4j-B-Xxa_nBovp3Pdwtj9cC_GaAd0DZdwQu9fuhS4kNy0NePntVTbjYpCyyT_3CgY5i9j_a9cBkcCWUKV',
  awp_gungnir: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwiYbf-jFk7uW-V6N4LvedB3WvzedxuPUnHnjnzUl0sWrdztitI3rDZgJzAsZ1QOFY4UPqldDgMO_l41HXit9AmTK-0H227dAsvQ',
  ak_wildlotus: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiFO0POlV61-LPGdCliWzeFkse1WQyC0nQlpsDuGyt-pdnyRPA4hDcYkR-QPuhi-wdPuYbyx5AaMidkQnC_-2ilIuzErvbi4ijV5Mw',
  ak_fireserpent: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiFO0PSneqF-JeKDC2mE_u995LZWTTuygxIYvzSCkpu3cnvFPQB2DpUkROFY4Rntw93lP7i241DbiI1BxSuviHlKunk_6-sHU71lpPMTRLyP4Q',
  ak_bloodsport: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiVI0POlPPNSIvycAWOD0eFkpN5lRi67gVN15mmDw9egci_EPFAkDMQlTeZe4EXplNa0Yrvr5wbd345GyHioiC4b8G81tFuqg_k_',
  m4a1_hotrod: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwjFS4_ega6F_H_GdMXWVxdF75OA4XBa_nBovp3PXyt2uJ32QaQciDZUhReUM5hLskdy2Pu_n4wLe2doXm3j-2i5A7X5i_a9cBuWkb97d',
  m4a4_howl: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwiFO0P_6afVSKP-EAm6extF6ueZhW2exwkl2tmTXwt39eCiUPQR2DMN4TOVetUK8xoLgM-K341eM2otDnC6okGoXufBz_TAB',
  usp_killconfirmed: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLkjYbf7itX6vytbbZSI-WsG3SA_uV_vO1WTCa9kxQ1vjiBpYPwJiPTcFB2Xpp5TO5cskG9lYCxZu_jsVCL3o4Xnij23ClO5ik9tegFA_It8qHJz1aWe-uc160',
  glock_fade: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1a7s2oaaBoH_yaCW-Ej-8u5bZvHnq1w0Vz62TUzNj4eCiVblMmXMAkROJeskLpkdXjMrzksVTAy9US8PY25So',
  p250_see_you_later: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLhzMOwwiFO0OL8PfRSI-mRC3WT0-F1j-1gSCGn2x9ytmzWnN6pInjGOwMlDZp0EORe5BHsx93lP7zr5wzbiI5AyXr_jS9XrnE8gQrIgng',
  mac10_neon_rider: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8n5WxrR1Y-s2jaac8cM-dC2ie0-dytfNWQyC0nQlp5DzTntmgdC7COABxX5NxQrUOtUS5w4LgMu6zsVCK2IJCmyisjitM6DErvbicsEA0SQ',
  mp9_starlight: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8js_f-jFk4uL3V7d5IeKfB2CY1dF6ueZhW2flkUtztz_SzYypJSqRalUhDJNwQO4PsBXtx9HkN-K37w3bgohGmHn3kGoXuZ3lRdvF',
  ak_redline_2: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiFO0POlPPNSI_-RHGavzedxuPUnFniykEtzsWWBzoyuIiifaAchDZUjTOZe4RC_w4buM-6z7wzbgokUyzK-0H08hRGDMA',
  m4a1_decimator: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwjFS4_ega6F_H_eAMWrEwL9JtORqRiSygRI1jDGMnYftb3iUb1dxW5ImFLNftxCxktflZLm2tgaP2otGyn_-hytOvy9q5elQV_A7uvqA6CRSoZY',
  usp_cortex_2: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLkjYbf7itX6vytbbZSI-WsG3SA_u1jpN5lRi67gVNz4G7Qm938cS_Da1AhXpB1EeVb4xm4mtDjN7vj4A3b2NpGyCr52i4Y8G81tMzdoYZ7',
  glock_water_2: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1Y-s2pZKtuK72fB3aFxP11te99cCW6khUz_TjVyompc3-QOFR2DJQkFOMJtBbqk9LlY-7n5QLZjtkTxCWqhixPv311o7FVIf8eASQ',
  deagle_mecha: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL1m5fn8Sdk6OGRbKFsJ_yWMWqVwuZ3j-1gSCGn20h042vSyY2tdyjCZwIlXJBxQeNe4EWxxoHkMOq0sQGIid5Fnyr42HtXrnE8p4gbgvE',
  p90_asiimov: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLhx8bf_jdk_6v-JaV-KfmeAXGvzedxuPUnTSjikRgksjuBzoz4dXLFb1QoC8QlTLQD4EPqk4LvN-Pns1aMioNBzTK-0H3gQVv65g',
  ssg08_dragonfire: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLijZGwpR1Y-s29e6M9eM-XHGaXzuBwufNscDqwmg0ijDGMnYftbyrFPVAoWcQjELQOuxO4k4e1N-nnsQfW2I5Mz3ivi3wb7Stj5ukAUKY7uvqAqS55_Pw',
  fiveseven_hyperbeast: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL3l4Dl7idN6vyRa7FSJvmFC3SV1-t4j-lwXyyhlxgmoCm6lob-KT-JO1QgWZVyELEPu0W4l9KzYbzn5Fbf3YkTzn_8hihIvXxtsOoFUKYirLqX0V_f6-eqCw',
  knife_karambit_doppler: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Q7uCvZaZkNM-SA1iSze91u_FsTju_qhAmoT-Jn4bjJC_4Ml93UtZuRLQPsBawkNfiMbnl5AKMiopCnin7iCJBv31j4rkBBKEg-6zUjV3GY6p9v8dpLWT3Fg',
  knife_karambit_fade: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Q7uCvZaZkNM-SD1iWwOpzj-1gSCGn20tztm_UyIn_JHKUbgYlWMcmQ-ZcskSwldS0MOnntAfd3YlMzH35jntXrnE8SOGRGG8',
  knife_butterfly_fade: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Z-ua6bbZrLOmsD2avx-9ytd5lRi67gVNwsDvSwtqqc3iXZg4kCZYjReYLtRbum9XgYuvm5wbWjtgUzCn3iSsf8G81tFEeH9rw',
  knife_butterfly_doppler: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Z-ua6bbZrLOmsD2qvw-J3s-p5SiihmSIqsi-HlorwOy7DAVRPVssnHaMUuhe9xIHlMuvqtgPf2IoTyC383Sod7CY-sr4DVfZ2qKPU3g-TNuE-545DeqjFvb87vg',
  knife_m9_lore: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Wts2sab1iLvWHMWSF_uMvj-NoVha_mg8ijDGMnYftbyrBOw52D5R0FOYPtkG6ltOxNrjl4FPdiN0WzC723SxP6ypp6u8LVKY7uvqAFpeI3XY',
  knife_m9_crimson: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Wts2sab1iLvWHMW-J_vlzsvJWRCe6kxgYvzSCkpu3cymVOwYnXJVxE-Rb4xa6kYLiYr-z5AfZjYxEnnn-hi0a6y1p674GUL1lpPONdOoa4g',
  knife_skeleton_fade: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1I5PeibbBiLs-SD1iWwOpzj-1gSCGn20kjt2-En9mpcCmQag8hXsciQeJYthW9kILkMLji4g3Ygo8Uznj6jX9XrnE8raC5r1M',
  knife_nomad_bluesteel: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1U-uaqZ6t_H_GCMWWc1Otyj-pnRi-2qhEutDWR1N7_J3yfP1MmC8N0Qu9bsRTumtPlNrzqslbciYtGmyn8ii5Aun5tt7wcEf1yB60PYUo',
  knife_nomad_crimson: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1U-uaqZ6t_H_iKMXCVw_1Ju-9gSSyMmRQguynLmYr4IynCbgMkDMF0E-8M5xO7wdTiYbu3sgzf2otMnyj5iiJJ5ixvsPFCD_RmA7l_yA',
  knife_survival_fade: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Y7vyne5tsIc-VD2OV_uJ_t-l9AXuwwBh0sT-BydarInPGPQUpCMcjELJY5xm4xIG0NLy241Dag9hNzirgznQeOQeAleU',
  knife_talon_tiger: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1M5vahf6lsK_WBMWae_vp_t-R7cCahlBMgtgKJk4jxNWXFOFN1XMF0Q7FfukW7moCyN-nq7gfejopDmSn73S4c7Ctu4esDBaUt5OSJ2J-DVBrR',
  knife_stiletto_bluegem: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1I-_uibbB5L8-SH1ifyOJztN5iQSC1kCIrujqNjsGreC6RalcnC8BzRucMuxm_kdGzN-7n5VSMgokTzS6q3Cgd7Htq4O8CT-N7re5q3ydZ',
  knife_huntsman_doppler: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1P7vG6YadsLM-SA1iSze91u_FsTju_qhAmoT-Jn4bjJC_4Ml93UtZuE7UDuhC-mtbnNb-xtFfZ3YtGzSv6hisauns-5b5WVqIgqKDfjwjEYKp9v8eb6jzRvA',
  gloves_pandoras_box: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Tk5UvzWCL2kpn2-DFk_OKherB0H-CGHHecxNF6ueZhW2exk01w4j7cmYn4eHPCbAMhApdwTOIN5BPsx9yyYu605FTeid0Uy3j3kGoXueKyz5wo',
  gloves_crimson_kimono: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Tk71ruQBH4jYLf-i5U-fe9V7d9JfOaD2uZ0vpJu-hkQCe8qhkusjCKlIvqHjnCOml8U8UoAfkItBLswdbuNbjr5FHdjNkUzSv73C1K5y46tu4EUvAg-6bU3FrBMOE4_9BdcyhkRns5',
  gloves_king_snake: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5T441rsfhr9kYDl7h1I4_utY5t-LvGYC3SbyOBJp-lgWyyMmRQguynLz4r6Iy7EbFchApNyR-dbtEbuw4XkN7jq7gHdjtoQzi37hiwYvytvt_FCD_Ql24JgJg'
};

Object.assign(SKIN_IMAGES, {
  awp_neonoir_bomzh: SKIN_IMAGES.awp_neonoir,
  ak_redline_jackpot: SKIN_IMAGES.ak_redline,
  m4a1_nitro: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwjFS4_ega6F_H-OcMWiCwOBxtd5oTCq2mwk0jDGMnYftb3nFaVQgApQiQuEOukS-x4KxP-PjsQOLjt9HzS6t2CpB6C0_4LxWBaA7uvqANEieesU',
  ak_elite: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiFO0POlPPNSLfGAGmKC2NF6ueZhW2e2wh9y5GjTztirdSqfP1dyCpclR7FZ5xe9wNbhZei25FGPjokXxC2vkGoXuQLr5jvs',
  glock_candy: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1I4M28baBSLPmUBnPelb93teA-FivjzB5wsjzTyI2pIn_CPAMoW8N3ROJZshm5w9zgNbnk5xue1dyMA9ZU_Q',
  usp_ticket: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLkjYbf7itX6vytbbZSI-WsG3SA_vp5j-lsQyWMmRQguynLzt_8JXiVOwF2AsF4R-ECshftltKxZe6x41CKjotExST8jn8f7ilr5PFCD_TZVvgG5g',
  p250_dune_bomzh: SKIN_IMAGES.p250_dune,
  mp9_oxide: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8js_f_Cxk_feqV6hkJ_iHQD7Cl7ou5rlsGyi2wBgh4WyDytmqcC6fbQAhC8chEeZZtRLrw4LlNLz8p1uJeM3XA-E',
  nova_forest: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL_kYDhwjFL0P6rabJoM8-fB2CY1aAjseU6Tn21xk934GzSw9mhcn2RbQB0X5d0R7JfuxPrxoK0Y7zi4QHXlcsbmmjVmTHk',
  sg553_army: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLimcO1qx1a4s2veql0H-ObB2mV_uJ_t-l9AS3qxBgh4jnTyNr4eHKRbwEoWZd0F-RZtkG-lN3gMeix41Tdi98RyXrgznQeaSRFZ6A',
  tec9_groundwater: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLlm5W5wjFU0P2iYbJoH_yaCW-Ej7om4eQ6H3zrxEwk4T-HmN78dirCb1MmA8Z3Re8D5hS5x9KzYrvkslPAy9USDDHRuWI',
  famas_colony: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL3n5vh7h1I4M29eKVuJc-eD3WZz-tJvOhuRz39xExw5GXTw4qod3uUaQ91ApZ3QbMItxDrxtK2ZbuxtAaLg4hDxS76hjQJsHgze9LmZw'
});

const ITEM_MAP = Object.create(null);

ITEMS.forEach((item) => { ITEM_MAP[item.id] = item; });

const TARGETS = ITEMS.filter((item) => item.price > 1500).sort((a, b) => a.price - b.price);

const MAX_TARGET_PRICE = TARGETS[TARGETS.length - 1].price;

const CASES = [
  {
    id: 'starter',
    index: '01',
    category: 'farm',
    name: 'Стартовый',
    price: 250,
    accent: '#4d7cff',
    accent2: '#9dbbff',
    tagline: 'Понятный старт и первые скины',
    desc: 'Самый доступный кейс: базовые скины, редкие «Тайные» и крошечный шанс поймать нож Nomad | Blue Steel.',
    crate: { body: '#263c69', dark: '#0e1934', trim: '#7aa2ff', glow: '#4d7cff', emblem: 'bolt' },
    pool: [
      ['p250_dune', 14],
      ['mp9_storm', 14],
      ['dual_colony', 13.36],
      ['galil_sage', 9],
      ['tec9_ddpat', 9],
      ['fiveseven_forest', 8],
      ['famas_cyanospatter', 12],
      ['ump_corporal', 10.5],
      ['glock_water', 4.5],
      ['ak_slate', 3.7],
      ['ak_redline', 1.8],
      ['knife_nomad_bluesteel', 0.14]
    ]
  },
  {
    id: 'hunter',
    index: '02',
    category: 'weapon',
    name: 'Охотничий',
    price: 750,
    accent: '#ff8a3d',
    accent2: '#ffc68f',
    tagline: 'Яркие скины для охоты за прибылью',
    desc: 'Больше стволов среднего класса, «Тайные» и «Скрытые» скины, а также нож Nomad | Crimson Web.',
    crate: { body: '#4a2c17', dark: '#1d1108', trim: '#ffad5c', glow: '#ff8a3d', emblem: 'crosshair' },
    pool: [
      ['nova_predator', 14],
      ['sg553_wave', 11],
      ['mag7_seabird', 11],
      ['m4a1_nightterror', 11],
      ['deagle_corinthian', 7],
      ['awp_atheris', 6.5],
      ['mac10_neon', 6],
      ['usp_cortex', 5.5],
      ['awp_wormgod', 4],
      ['m4a4_desolate', 4.3],
      ['awp_neonoir', 2.0],
      ['knife_nomad_crimson', 0.28]
    ]
  },
  {
    id: 'elite',
    index: '03',
    category: 'vip',
    name: 'Ножевой Элитный',
    price: 2500,
    accent: '#c66bff',
    accent2: '#eab5ff',
    tagline: 'Тайные, Скрытые и четыре ножа',
    desc: 'Пулы «Тайных» и «Скрытых» скинов, «Тайное» оружие и 4 ножа, включая Huntsman Knife | Doppler.',
    crate: { body: '#362154', dark: '#160d27', trim: '#d891ff', glow: '#c66bff', emblem: 'knife' },
    pool: [
      ['mag7_seabird', 10],
      ['m4a1_nightterror', 9.5],
      ['glock_water', 9],
      ['mac10_neon', 9],
      ['awp_atheris', 9],
      ['usp_cortex', 9],
      ['ak_slate', 9],
      ['ak_redline', 12],
      ['m4a4_desolate', 11],
      ['deagle_printstream', 7],
      ['r8_fade', 2.0],
      ['awp_asiimov', 1.6],
      ['knife_nomad_bluesteel', 0.40],
      ['knife_nomad_crimson', 0.28],
      ['knife_survival_fade', 0.20],
      ['knife_huntsman_doppler', 0.12]
    ]
  },
  {
    id: 'gold',
    index: '04',
    category: 'vip',
    name: 'Тайный Золотой',
    price: 5000,
    accent: '#ffc247',
    accent2: '#ffe7a6',
    tagline: 'Лучшие скины и шесть ножей',
    desc: 'Премиальный пул: «Скрытые» скины, топовые ножи и самый высокий шанс на «Тайное» оружие.',
    crate: { body: '#4a3a17', dark: '#1d1608', trim: '#ffd76e', glow: '#ffc247', emblem: 'star' },
    pool: [
      ['m4a1_nightterror', 10],
      ['glock_water', 15],
      ['usp_cortex', 15],
      ['ak_slate', 15],
      ['m4a4_desolate', 9.5],
      ['awp_neonoir', 8.5],
      ['deagle_printstream', 7.5],
      ['r8_fade', 3.0],
      ['awp_asiimov', 3.4],
      ['deagle_blaze', 2.5],
      ['ak_vulcan', 2.3],
      ['m4a1_printstream', 1.8],
      ['knife_nomad_bluesteel', 0.35],
      ['knife_nomad_crimson', 0.28],
      ['knife_survival_fade', 0.20],
      ['knife_huntsman_doppler', 0.15],
      ['knife_talon_tiger', 0.09],
      ['knife_stiletto_bluegem', 0.035]
    ]
  },
  {
    id: 'army',
    index: '05',
    category: 'farm',
    name: 'Армейский',
    price: 150,
    accent: '#8fbc8f',
    accent2: '#c8e6c9',
    tagline: 'Бюджетный старт для новичков',
    desc: 'Самый дешёвый кейс: базовые скины низкой редкости, шанс на первые «Армейские» и «Запрещённые» пушки.',
    crate: { body: '#2d5a2d', dark: '#1a3a1a', trim: '#6bbf6b', glow: '#8fbc8f', emblem: 'bolt' },
    pool: [
      ['p250_dune', 18],
      ['mp9_storm', 17],
      ['dual_colony', 16],
      ['nova_predator', 14],
      ['galil_sage', 10],
      ['fiveseven_forest', 9],
      ['tec9_ddpat', 8],
      ['sg553_wave', 7],
      ['famas_cyanospatter', 5],
      ['mag7_seabird', 4],
      ['glock_water', 1.5],
      ['ak_slate', 0.5]
    ]
  },
  {
    id: 'classified',
    index: '06',
    category: 'weapon',
    name: 'Тайный',
    price: 1500,
    accent: '#e24bd8',
    accent2: '#f8a5f0',
    tagline: 'Упор на красные винтовки и AWP',
    desc: 'Специализированный кейс: повышенный шанс на «Тайные» и «Скрытые» AK, M4, AWP и Desert Eagle.',
    crate: { body: '#5a1a5a', dark: '#2d0a2d', trim: '#d86eff', glow: '#e24bd8', emblem: 'star' },
    pool: [
      ['ak_redline', 14],
      ['m4a4_desolate', 13],
      ['awp_neonoir', 12],
      ['deagle_printstream', 10],
      ['r8_fade', 6],
      ['awp_asiimov', 5],
      ['deagle_blaze', 4],
      ['ak_vulcan', 3.5],
      ['m4a1_printstream', 2.5],
      ['awp_dragonlore', 0.8],
      ['awp_gungnir', 0.5],
      ['ak_wildlotus', 0.6],
      ['ak_fireserpent', 0.4],
      ['ak_bloodsport', 0.3],
      ['m4a1_hotrod', 0.25],
      ['m4a4_howl', 0.1]
    ]
  },
  {
    id: 'gloves',
    index: '07',
    category: 'vip',
    name: 'Кейс Перчаток',
    price: 3500,
    accent: '#ff8c1a',
    accent2: '#ffcc80',
    tagline: 'Перчатки, ножи и скрытые скины',
    desc: 'Уникальный кейс с перчатками в редких выпадениях. Топовые ножи, «Скрытые» AWP и AK, перчатки Pandora\'s Box и Crimson Kimono.',
    crate: { body: '#5a3a1a', dark: '#2d1e0a', trim: '#ffad5c', glow: '#ff8c1a', emblem: 'spark' },
    pool: [
      ['awp_atheris', 14],
      ['usp_cortex', 13],
      ['mac10_neon', 12],
      ['awp_wormgod', 11],
      ['ak_slate', 10],
      ['glock_water', 9],
      ['deagle_corinthian', 8],
      ['p90_asiimov', 7],
      ['ssg08_dragonfire', 6],
      ['fiveseven_hyperbeast', 5],
      ['m4a1_decimator', 4],
      ['p250_see_you_later', 3.5],
      ['mac10_neon_rider', 3],
      ['mp9_starlight', 2.5],
      ['gloves_pandoras_box', 0.8],
      ['gloves_crimson_kimono', 0.6],
      ['gloves_king_snake', 0.4],
      ['knife_karambit_doppler', 0.25],
      ['knife_karambit_fade', 0.15],
      ['knife_butterfly_fade', 0.12],
      ['knife_butterfly_doppler', 0.1],
      ['knife_m9_lore', 0.08],
      ['knife_m9_crimson', 0.06],
      ['knife_skeleton_fade', 0.04]
    ]
  },
  {
    id: 'dragonlore',
    index: '08',
    category: 'vip',
    name: 'Драконий Лор (Dragon Lore)',
    price: 10000,
    accent: '#ffd700',
    accent2: '#fff8dc',
    tagline: 'Легендарный кейс с топовым лутом',
    desc: 'Самый дорогой кейс: AWP Dragon Lore, Gungnir, топовые ножи (Karambit, Butterfly, M9), перчатки, легендарные снайперки. Максимальный шанс на золото.',
    crate: { body: '#8b6914', dark: '#3d2f0a', trim: '#ffd700', glow: '#ffd700', emblem: 'star' },
    pool: [
      ['awp_asiimov', 15],
      ['deagle_blaze', 12],
      ['ak_vulcan', 10],
      ['m4a1_printstream', 8],
      ['awp_dragonlore', 3.0],
      ['awp_gungnir', 2.5],
      ['ak_wildlotus', 2.0],
      ['ak_fireserpent', 1.5],
      ['ak_bloodsport', 1.2],
      ['m4a1_hotrod', 1.0],
      ['m4a4_howl', 0.6],
      ['usp_killconfirmed', 0.5],
      ['glock_fade', 0.4],
      ['knife_karambit_doppler', 0.35],
      ['knife_karambit_fade', 0.3],
      ['knife_butterfly_fade', 0.25],
      ['knife_butterfly_doppler', 0.2],
      ['knife_m9_lore', 0.15],
      ['knife_m9_crimson', 0.12],
      ['knife_skeleton_fade', 0.1],
      ['gloves_pandoras_box', 0.08],
      ['gloves_crimson_kimono', 0.06],
      ['gloves_king_snake', 0.04]
    ]
  },
  {
    id: 'bomzhfarm',
    index: '09',
    category: 'farm',
    name: 'Бомж-фарм',
    price: 5,
    accent: '#a3e635',
    accent2: '#d9ff8a',
    tagline: 'Копеечный вход и лёгкий фарм',
    desc: 'Раскрутка с самых копеек — шанс поймать x100',
    crate: { body: '#354a12', dark: '#131c06', trim: '#c6ff4d', glow: '#a3e635', emblem: 'bolt' },
    pool: [
      ['awp_neonoir_bomzh', 0.2],
      ['ak_redline_jackpot', 0.5],
      ['m4a1_nitro', 1.3],
      ['ak_elite', 3.5],
      ['glock_candy', 5.5],
      ['usp_ticket', 9],
      ['p250_dune_bomzh', 12],
      ['mp9_oxide', 14],
      ['nova_forest', 14],
      ['sg553_army', 14],
      ['tec9_groundwater', 13],
      ['famas_colony', 13]
    ]
  },
  {
    id: 'novice',
    index: '10',
    category: 'farm',
    name: 'Новичок',
    price: 99,
    accent: '#2dd4bf',
    accent2: '#99f6e4',
    tagline: 'Первый лут для новичка',
    desc: 'Доступный старт для новичка: базовые скины, «Армейские» пушки и небольшой шанс на Glock-18 Water Elemental.',
    crate: { body: '#0f4a45', dark: '#052321', trim: '#5eead4', glow: '#2dd4bf', emblem: 'bolt' },
    pool: [
      ['p250_dune', 16],
      ['dual_colony', 15],
      ['nova_predator', 14],
      ['galil_sage', 12],
      ['fiveseven_forest', 12],
      ['tec9_ddpat', 12],
      ['mp9_storm', 9],
      ['famas_cyanospatter', 9],
      ['ump_corporal', 7],
      ['m4a1_nightterror', 7],
      ['deagle_corinthian', 6],
      ['mag7_seabird', 3.5],
      ['sg553_wave', 2.2],
      ['awp_wormgod', 2.6],
      ['usp_cortex', 2],
      ['glock_water', 1.2]
    ]
  },
  {
    id: 'fiftyfifty',
    index: '11',
    category: 'farm',
    name: '50/50 Окуп',
    price: 490,
    accent: '#8b5cf6',
    accent2: '#c4b5fd',
    tagline: 'Либо ширпотреб, либо x2–x3 скин',
    desc: 'Кейс-лотерея: половина пула — ширпотреб, а вторая половина — скины стоимостью x2–x3 от цены кейса. Рискни и окупи вход.',
    crate: { body: '#331b66', dark: '#140a2b', trim: '#b79cff', glow: '#8b5cf6', emblem: 'star' },
    pool: [
      ['p250_dune', 8],
      ['dual_colony', 8],
      ['nova_predator', 8],
      ['galil_sage', 7],
      ['fiveseven_forest', 7],
      ['tec9_ddpat', 7],
      ['mp9_storm', 6],
      ['famas_cyanospatter', 6],
      ['ump_corporal', 5],
      ['deagle_corinthian', 5],
      ['m4a1_decimator', 8],
      ['ak_pointdisarray', 8],
      ['m4a1_basilisk', 8],
      ['usp_neonoir', 8],
      ['glock_water', 6]
    ]
  },
  {
    id: 'asiimov',
    index: '12',
    category: 'weapon',
    name: 'Серия Азимов',
    price: 1490,
    accent: '#ff7b1f',
    accent2: '#ffd0a0',
    tagline: 'Упор на P250, M4A4 и AWP Asiimov',
    desc: 'Оружейный кейс серии Asiimov: повышенный шанс на P250, M4A4, AWP и P90 Asiimov в фирменной бело-оранжевой расцветке.',
    crate: { body: '#6b5a45', dark: '#241c12', trim: '#ffc078', glow: '#ff7b1f', emblem: 'crosshair' },
    pool: [
      ['p250_dune', 8],
      ['galil_sage', 7],
      ['famas_cyanospatter', 7],
      ['deagle_corinthian', 5],
      ['m4a1_nightterror', 5],
      ['ump_corporal', 4],
      ['usp_cortex', 4],
      ['awp_atheris', 3],
      ['m4a4_desolate', 3],
      ['deagle_printstream', 2],
      ['awp_neonoir', 2],
      ['ak_redline', 2.5],
      ['p250_asiimov', 8],
      ['m4a4_asiimov', 4],
      ['awp_asiimov', 2.8],
      ['p90_asiimov', 1.2]
    ]
  },
  {
    id: 'awpsniper',
    index: '13',
    category: 'weapon',
    name: 'Снайперский AWP',
    price: 3200,
    accent: '#38bdf8',
    accent2: '#bae6fd',
    tagline: 'Только снайперские винтовки',
    desc: 'Кейс для снайперов: исключительно AWP и SSG 08. Внутри Redline, Hyper Beast, Neo-Noir, Asiimov и шанс на Dragon Lore с Gungnir.',
    crate: { body: '#123a5a', dark: '#06182a', trim: '#7dd3fc', glow: '#38bdf8', emblem: 'crosshair' },
    pool: [
      ['awp_wormgod', 18],
      ['awp_atheris', 18],
      ['awp_redline', 16],
      ['awp_neonoir', 14],
      ['awp_hyperbeast', 9],
      ['awp_asiimov', 6],
      ['ssg08_dragonfire', 3.5],
      ['awp_dragonlore', 0.8],
      ['awp_gungnir', 0.6]
    ]
  },
  {
    id: 'glockusp',
    index: '14',
    category: 'weapon',
    name: 'Глок & ЮСП Элит',
    price: 890,
    accent: '#ef4444',
    accent2: '#fca5a5',
    tagline: 'Пистолетная элита: Glock и USP-S',
    desc: 'Пистолетный кейс с упором на Glock-18 и USP-S: Water Elemental, Bullet Queen, Cortex, Kill Confirmed и элитный Printstream.',
    crate: { body: '#5a1414', dark: '#220707', trim: '#ff8a8a', glow: '#ef4444', emblem: 'crosshair' },
    pool: [
      ['p250_dune', 12],
      ['dual_colony', 12],
      ['fiveseven_forest', 12],
      ['tec9_ddpat', 12],
      ['deagle_corinthian', 8],
      ['deagle_mecha', 7],
      ['usp_cortex', 8],
      ['glock_water', 8],
      ['glock_bullet_queen', 7.5],
      ['usp_printstream', 4],
      ['usp_killconfirmed', 3],
      ['p250_see_you_later', 1.6],
      ['glock_fade', 0.6]
    ]
  },
  {
    id: 'karambitbutterfly',
    index: '15',
    category: 'vip',
    name: 'Керамбит и Бабочка',
    price: 14500,
    accent: '#d946ef',
    accent2: '#f5b8ff',
    tagline: 'Легендарные ножи Karambit и Butterfly',
    desc: 'VIP-кейс с главной целью: Karambit Doppler, Karambit Fade, Butterfly Fade и Butterfly Doppler. Также внутри топовые AWP, AK и другие ножи.',
    crate: { body: '#3d0f4a', dark: '#18051f', trim: '#f0a8ff', glow: '#d946ef', emblem: 'knife' },
    pool: [
      ['m4a4_desolate', 10],
      ['awp_neonoir', 9],
      ['deagle_printstream', 8],
      ['ak_redline', 9],
      ['usp_killconfirmed', 7],
      ['r8_fade', 6],
      ['awp_asiimov', 6],
      ['m4a1_printstream', 5],
      ['ak_vulcan', 4],
      ['knife_m9_lore', 4],
      ['knife_talon_tiger', 4],
      ['knife_skeleton_fade', 3.5],
      ['deagle_blaze', 2.5],
      ['glock_fade', 2],
      ['knife_karambit_doppler', 3],
      ['knife_karambit_fade', 2.4],
      ['knife_butterfly_fade', 1.8],
      ['knife_butterfly_doppler', 1.4]
    ]
  },
  {
    id: 'ultramillionaire',
    index: '16',
    category: 'vip',
    name: 'Ультра Миллионер',
    price: 35000,
    accent: '#e5b84b',
    accent2: '#fff0b8',
    tagline: 'Топ-ножи, перчатки, Dragon Lore и Howl',
    desc: 'Премиальный кейс для миллионеров: повышенный шанс на топ-ножи, перчатки, AWP Dragon Lore, M4A4 Howl, Gungnir и Wild Lotus.',
    crate: { body: '#17191f', dark: '#050608', trim: '#e8c66a', glow: '#ffcf5c', emblem: 'star', finish: 'carbon' },
    pool: [
      ['awp_asiimov', 2],
      ['ak_bloodsport', 2],
      ['m4a1_printstream', 2],
      ['ak_vulcan', 2],
      ['knife_huntsman_doppler', 2],
      ['gloves_king_snake', 2],
      ['knife_m9_lore', 3],
      ['knife_talon_tiger', 3],
      ['knife_skeleton_fade', 3],
      ['knife_m9_crimson', 3],
      ['deagle_blaze', 2],
      ['ak_fireserpent', 3],
      ['knife_karambit_doppler', 8],
      ['glock_fade', 3],
      ['gloves_crimson_kimono', 8],
      ['m4a1_hotrod', 3],
      ['knife_karambit_fade', 8],
      ['knife_butterfly_fade', 10],
      ['knife_butterfly_doppler', 10],
      ['gloves_pandoras_box', 10],
      ['knife_stiletto_bluegem', 10],
      ['m4a4_howl', 14],
      ['awp_dragonlore', 14],
      ['ak_wildlotus', 10],
      ['awp_gungnir', 10]
    ]
  }
];

const CASE_CATEGORIES = [
  { id: 'all', label: 'Все кейсы' },
  { id: 'farm', label: 'Фарм-кейсы' },
  { id: 'weapon', label: 'Оружейные' },
  { id: 'vip', label: 'Ножи и VIP' },
  { id: 'original', label: 'Оригинальные кейсы CS2' }
];

const CASE_IMAGES = {
  starter: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJKz2lu_XsnXwtmkJjSU91dh8bj35VTqVBP4io_frnEVvqf_a6VoIfGSXz7Hlbwg57QwSS_mxhl15jiGyN37c3_GZw91W8BwRflK7EfKsa2sfw',
  hunter: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJKz2lu_XsnXwtmkJjSU91dh8bj35VTqVBP4io_frmxY6qr9OqU0cvbKCGTDk7dys7k-S36yzU114GrRmNaoeSmXaVV0WJp0W6dU5Q_KKWwm',
  elite: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJKz2lu_XsnXwtmkJjSU91dh8bj35VTqVBP4io_frHAVuKf7PaJucPLHW2TExb9z4OdvHirixEomtW7cyduvci2VZ1AiCsR2Q_lK7EdW_VBhrw',
  gold: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJKz2lu_XsnXwtmkJjSU91dh8bj35VTqVBP4io_frHMVu6r9MaA6ePPAWjbGwrwm47dtTnu2kUl14mzUnomudnqQaQ4iApF5TPlK7Ee3MsZV-w',
  army: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJKz2lu_XsnXwtmkJjSU91dh8bj35VTqVBP4io_fqGwPtvP9MKA_JKOSCGGWmL8useQ6TXywwB8k4T-EyImgeCmXbA4oAsRzW6dU5QwRm5UL',
  classified: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJKz2lu_XsnXwtmkJjSU91dh8bj35VTqVBP4io_frHoVu6D7PaA0JaDACjKUwOom47VrTSzrw0Vx4W_Sydz9JC7FZgckCZYjRPlK7EcPuDAQzw',
  gloves: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJKz2lu_XsnXwtmkJjSU91dh8bj35VTqVBP4io_frHcVuPaoafU1JqiVWWSVkux15OQ8Giiylk0k5mvTnIqpd3PCaQIhWMYkE_lK7EcNeCKW-w',
  dragonlore: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJKz2lu_XsnXwtmkJjSU91dh8bjx-VW2FSLhjJnt8h1f6s2taqZhJb7GCmXDwLp057U8SSiwkxt1tz_Sw46qJC6RZgcpXJJwQrVf5xe7lIfnKaq8sA1qTP9C'
};

const CASE_MAP = Object.create(null);

CASES.forEach((c) => { CASE_MAP[c.id] = c; });

const TYPE_LABELS = {
  ak: 'Винтовка',
  m4: 'Винтовка',
  awp: 'Снайперская',
  pistol: 'Пистолет',
  deagle: 'Пистолет',
  r8: 'Револьвер',
  smg: 'ПП',
  shotgun: 'Дробовик',
  'knife-nomad': 'Нож',
  'knife-survival': 'Нож',
  'knife-huntsman': 'Нож',
  'knife-talon': 'Нож',
  'knife-stiletto': 'Нож',
  'knife-karambit': 'Нож',
  'knife-butterfly': 'Нож',
  'knife-m9': 'Нож',
  'knife-skeleton': 'Нож',
  gloves: 'Перчатки'
};

/* ============================================================
   ICONS
   ============================================================ */

const ICONS = {
  case: '<path d="M4 8.5 12 4l8 4.5v8L12 21l-8-4.5z"/><path d="M4 8.5 12 13l8-4.5M12 13v8"/>',
  upgrade: '<path d="M4 16.5 9.2 11.3l3.4 3.4L20 7.2"/><path d="M14.8 7.2H20v5.2"/>',
  inventory: '<rect x="4" y="7" width="16" height="13" rx="2.5"/><path d="M8 7V5.5A2.5 2.5 0 0 1 10.5 3h3A2.5 2.5 0 0 1 16 5.5V7M4 12h16M9.5 12v2.6h5V12"/>',
  wallet: '<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6.5A2.5 2.5 0 0 1 4 16.5z"/><path d="M4 8h13.5A2.5 2.5 0 0 1 20 10.5v4"/><circle cx="16.4" cy="13" r="1.2" fill="currentColor" stroke="none"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  soundOn: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.6a7.6 7.6 0 0 1 0 10.8"/>',
  soundOff: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" fill="currentColor" stroke="none"/>',
  bolt: '<path d="M13 2 5 13.5h6L10 22l8-11.5h-6z" fill="currentColor" stroke="none"/>',
  shield: '<path d="M12 3 19 6v5.5c0 4.3-2.9 7.7-7 9.5-4.1-1.8-7-5.2-7-9.5V6z"/><path d="m9 12 2.2 2.2L15.2 10"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  coins: '<circle cx="9" cy="9" r="5.5"/><path d="M15.5 5.8a5.5 5.5 0 1 1-7.7 6.9"/><path d="M9 6.8v4.4M7.3 9h3.4"/>',
  tag: '<path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1.5 1.5 0 0 1 0 2.1l-6.4 6.4a1.5 1.5 0 0 1-2.1 0z"/><circle cx="8" cy="8" r="1.3" fill="currentColor" stroke="none"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 6.5"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.5v2.5"/>',
  spark: '<path d="m12 3 1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6z"/><path d="m18.5 15 .8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowUp: '<path d="M12 19V5M6 11l6-6 6 6"/>'
};

function icon(name) {
  const body = ICONS[name] || ICONS.info;
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + body + '</svg>';
}

function fillIcons(root) {
  if (!root) return;
  const nodes = root.querySelectorAll('[data-icon]');
  for (let i = 0; i < nodes.length; i += 1) {
    const node = nodes[i];
    const name = node.getAttribute('data-icon');
    if (name && ICONS[name]) node.innerHTML = icon(name);
  }
}

/* ============================================================
   ART (inline SVG, no external images)
   ============================================================ */

let artSeq = 0;

function nextArtId(prefix) {
  artSeq += 1;
  return prefix + artSeq;
}

function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const PATTERN_OVERLAY = {};

function camoBlobs(p, opacity) {
  const o = opacity == null ? 0.8 : opacity;
  return [
    '<ellipse cx="62" cy="58" rx="38" ry="18" transform="rotate(-18 62 58)" fill="' + p[2] + '" opacity="' + o + '"/>',
    '<ellipse cx="170" cy="44" rx="46" ry="16" transform="rotate(14 170 44)" fill="' + p[3] + '" opacity="' + (o + 0.08) + '"/>',
    '<ellipse cx="248" cy="80" rx="40" ry="19" transform="rotate(-10 248 80)" fill="' + p[1] + '" opacity="' + o + '"/>',
    '<ellipse cx="108" cy="106" rx="44" ry="17" transform="rotate(12 108 106)" fill="' + p[2] + '" opacity="' + (o - 0.18) + '"/>',
    '<ellipse cx="42" cy="124" rx="30" ry="14" transform="rotate(-8 42 124)" fill="' + p[1] + '" opacity="' + o + '"/>',
    '<ellipse cx="206" cy="118" rx="38" ry="15" transform="rotate(10 206 118)" fill="' + p[3] + '" opacity="' + (o - 0.15) + '"/>',
    '<ellipse cx="284" cy="32" rx="28" ry="13" transform="rotate(24 284 32)" fill="' + p[2] + '" opacity="' + (o - 0.2) + '"/>'
  ].join('');
}

function stripeSet(mainColor, secondColor, opacity) {
  const shapes = [
    'M14 72 Q48 44 88 56 Q54 58 30 90 Z',
    'M78 34 Q116 10 152 30 Q116 30 92 54 Z',
    'M138 88 Q180 58 224 72 Q186 78 156 108 Z',
    'M196 34 Q238 16 276 38 Q238 36 212 60 Z',
    'M242 94 Q272 76 304 92 Q272 96 252 118 Z',
    'M44 120 Q66 100 96 108 Q70 114 56 138 Z',
    'M104 128 Q126 110 150 118 Q126 124 116 142 Z'
  ];
  return shapes.map(function (d, i) {
    return '<path d="' + d + '" fill="' + (i % 2 ? secondColor : mainColor) + '" opacity="' + opacity + '"/>';
  }).join('');
}

Object.assign(PATTERN_OVERLAY, {
  sand: function (p) {
    const dots = [[34, 36], [72, 92], [116, 58], [158, 100], [196, 44], [238, 86], [272, 52], [62, 132], [144, 128], [226, 126], [288, 118], [18, 84]];
    return dots.map(function (d, i) {
      return '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="' + (i % 3 === 0 ? 3 : 1.7) + '" fill="' + (i % 2 ? p[3] : p[2]) + '" opacity=".5"/>';
    }).join('') + '<path d="M0 108 L120 6 M90 144 L240 18 M190 144 L300 44" stroke="' + p[3] + '" stroke-width="2" opacity=".26"/>';
  },
  storm: function (p) {
    return '<path d="M48 0 L22 52 H52 L26 104 H68 L44 54 H18 Z" fill="' + p[2] + '" opacity=".82"/>' +
      '<path d="M184 8 L164 48 H188 L162 98 L204 48 H178 L198 8 Z" fill="' + p[3] + '" opacity=".92"/>' +
      '<path d="M94 78 L112 34 H130 L110 78 Z" fill="' + p[2] + '" opacity=".5"/>' +
      '<path d="M250 70 L262 40 H278 L262 86 Z" fill="' + p[2] + '" opacity=".55"/>';
  },
  camo: function (p) { return camoBlobs(p, 0.8); },
  predator: function (p) {
    return stripeSet('#18200f', p[2], 0.86) + '<path d="M0 110 Q70 84 140 102 T300 84" fill="none" stroke="' + p[3] + '" stroke-width="5" opacity=".35"/>';
  },
  sage: function (p) {
    let out = '<path d="M-10 118 L128 -4 H176 L38 144Z" fill="' + p[2] + '" opacity=".18"/>';
    for (let i = 0; i < 26; i += 1) {
      const x = (i * 47 + 13) % 294;
      const y = (i * 29 + 17) % 132;
      out += '<circle cx="' + x + '" cy="' + y + '" r="' + (i % 3 === 0 ? 2.4 : 1.4) + '" fill="' + (i % 2 ? p[3] : p[2]) + '" opacity=".48"/>';
    }
    return out;
  },
  forest: function (p) {
    return camoBlobs(p, 0.85) + '<ellipse cx="236" cy="60" rx="28" ry="13" transform="rotate(-22 236 60)" fill="#0a140e" opacity=".65"/>';
  },
  wave: function (p) {
    return '<path d="M-20 40 Q30 12 80 40 T180 40 T280 40 T380 40" fill="none" stroke="' + p[2] + '" stroke-width="10" opacity=".55"/>' +
      '<path d="M-20 88 Q30 52 80 88 T180 88 T280 88 T380 88" fill="none" stroke="' + p[2] + '" stroke-width="15" opacity=".75"/>' +
      '<path d="M-20 114 Q30 82 80 114 T180 114 T280 114 T380 114" fill="none" stroke="' + p[3] + '" stroke-width="5" opacity=".75"/>' +
      '<path d="M-20 64 Q30 36 80 64 T180 64 T280 64 T380 64" fill="none" stroke="' + p[3] + '" stroke-width="3" opacity=".55"/>';
  },
  splash: function (p) {
    const blobs = [
      [58, 66, 30, 18, -20, p[2], 0.75], [150, 44, 38, 15, 12, p[3], 0.7], [238, 78, 34, 20, -8, p[2], 0.7],
      [104, 110, 42, 17, 15, p[2], 0.5], [206, 120, 30, 13, -12, p[3], 0.6], [286, 36, 22, 11, 22, p[2], 0.6]
    ];
    let out = '';
    blobs.forEach(function (b) {
      out += '<ellipse cx="' + b[0] + '" cy="' + b[1] + '" rx="' + b[2] + '" ry="' + b[3] + '" transform="rotate(' + b[4] + ' ' + b[0] + ' ' + b[1] + ')" fill="' + b[5] + '" opacity="' + b[6] + '"/>';
    });
    const drops = [[26, 102, 5], [86, 30, 4], [132, 126, 6], [186, 82, 4], [256, 54, 5], [278, 108, 3], [168, 132, 3]];
    drops.forEach(function (d) {
      out += '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="' + d[2] + '" fill="' + p[3] + '" opacity=".75"/>';
    });
    return out;
  },
  corporate: function (p) {
    return '<path d="M0 84 H64 L94 52 H160 V74 H120 L90 106 H0 Z" fill="' + p[2] + '" opacity=".62"/>' +
      '<path d="M196 38 H256 V56 H224 L204 76 H164 V56 Z" fill="' + p[3] + '" opacity=".48"/>' +
      '<path d="M220 104 H300 V118 H240 L220 136 Z" fill="' + p[2] + '" opacity=".72"/>' +
      '<path d="M0 54 H104" stroke="' + p[3] + '" stroke-width="3" opacity=".4"/>';
  },
  night: function (p) {
    let stars = '';
    const pts = [[60, 24], [92, 86], [246, 102], [270, 28], [40, 104], [156, 34], [190, 122], [282, 70]];
    pts.forEach(function (s, i) { stars += '<circle cx="' + s[0] + '" cy="' + s[1] + '" r="' + (i % 2 ? 1.6 : 2.2) + '" fill="' + p[3] + '" opacity=".8"/>'; });
    return '<path d="M-10 118 L128 -10 H154 L16 132Z" fill="' + p[2] + '" opacity=".9"/>' +
      '<path d="M112 144 L250 4 H264 L126 144Z" fill="' + p[3] + '" opacity=".55"/>' +
      '<circle cx="214" cy="58" r="30" fill="' + p[2] + '"/><circle cx="228" cy="48" r="26" fill="' + p[0] + '"/>' +
      stars;
  },
  water: function (p) {
    let out = '';
    [24, 48, 72, 96, 120, 136].forEach(function (y, i) {
      const col = i % 2 ? p[3] : p[2];
      out += '<path d="M-20 ' + y + ' Q20 ' + (y - 16) + ' 60 ' + y + ' T140 ' + y + ' T220 ' + y + ' T300 ' + y + ' T380 ' + y + '" fill="none" stroke="' + col + '" stroke-width="' + (i % 3 === 0 ? 6 : 3) + '" opacity="' + (i % 3 === 0 ? 0.55 : 0.65) + '" stroke-linecap="round"/>';
    });
    const bubbles = [[54, 34, 7], [82, 102, 5], [162, 58, 9], [190, 116, 5], [244, 36, 6], [268, 92, 8], [124, 30, 4]];
    bubbles.forEach(function (b) {
      out += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" fill="none" stroke="' + p[3] + '" stroke-width="2" opacity=".7"/>';
    });
    return out;
  },
  corinthian: function (p) {
    return '<path d="M0 86 H24 V62 H48 V86 H72 V62 H96 V86 H120 V62 H144 V86 H168 V62 H192 V86 H216 V62 H240 V86 H264 V62 H288 V86 H300" fill="none" stroke="' + p[2] + '" stroke-width="7" opacity=".82"/>' +
      '<rect x="0" y="102" width="300" height="9" fill="' + p[3] + '" opacity=".62"/>' +
      '<path d="M0 52 H300" stroke="' + p[3] + '" stroke-width="3" opacity=".48"/>' +
      '<path d="M0 122 H300" stroke="' + p[2] + '" stroke-width="2" opacity=".5"/>';
  },
  neon: function (p) {
    return '<path d="M-10 104 H90 L120 60 H250" stroke="' + p[2] + '" stroke-width="9" fill="none" opacity=".86" stroke-linejoin="round"/>' +
      '<path d="M40 130 H180 L214 92 H300" stroke="' + p[3] + '" stroke-width="5" fill="none" opacity=".9" stroke-linejoin="round"/>' +
      '<path d="M190 20 L230 20 L210 54 Z" fill="' + p[3] + '" opacity=".8"/>' +
      '<rect x="16" y="30" width="44" height="10" rx="3" fill="' + p[2] + '" opacity=".8"/>' +
      '<path d="M132 24 H174" stroke="' + p[2] + '" stroke-width="4" stroke-linecap="round" opacity=".7"/>';
  },
  snake: function (p) {
    let scales = '';
    for (let row = 0; row < 8; row += 1) {
      const y = row * 20 + 4;
      for (let col = 0; col < 15; col += 1) {
        const x = col * 24 + (row % 2 ? 12 : 0) - 8;
        scales += '<path d="M' + x + ' ' + y + ' q11 13 22 0" fill="none" stroke="' + (col % 3 === 0 ? p[3] : p[2]) + '" stroke-width="2.5" opacity=".5" stroke-linecap="round"/>';
      }
    }
    return scales +
      '<path d="M-10 112 C40 30 80 132 130 62 S210 20 310 90" fill="none" stroke="' + p[2] + '" stroke-width="9" opacity=".72" stroke-linecap="round"/>' +
      '<path d="M-10 98 C40 20 82 118 134 50 S212 10 310 76" fill="none" stroke="' + p[3] + '" stroke-width="3" opacity=".75" stroke-linecap="round"/>';
  },
  cortex: function (p) {
    return '<g fill="none" stroke-linecap="round">' +
      '<path d="M10 92 C40 40 80 44 74 84 C70 112 112 122 128 88 C142 56 98 34 146 40 C190 46 180 100 214 96 C242 92 232 48 272 54" stroke="' + p[2] + '" stroke-width="8" opacity=".62"/>' +
      '<path d="M38 122 C60 94 90 104 98 122 M160 118 C180 94 212 104 224 128 M244 108 C258 88 280 92 292 112" stroke="' + p[3] + '" stroke-width="4" opacity=".68"/>' +
      '<path d="M16 52 C38 26 76 26 90 50 M188 24 C210 8 242 14 252 36" stroke="' + p[3] + '" stroke-width="4" opacity=".55"/>' +
      '</g>';
  }
});

Object.assign(PATTERN_OVERLAY, {
  flame: function (p) {
    return '<path d="M-10 120 C30 86 54 106 80 68 C88 100 120 44 142 84 C152 52 198 88 218 44 C232 82 262 64 310 106 L310 144 H-10 Z" fill="' + p[2] + '" opacity=".78"/>' +
      '<path d="M0 138 C44 110 66 122 100 96 C114 122 144 92 164 116 C184 96 226 120 258 90 C274 112 292 106 310 128 L310 144 H0 Z" fill="' + p[3] + '" opacity=".9"/>' +
      '<path d="M92 34 C102 46 108 58 104 72 C116 64 118 48 112 32 Z" fill="' + p[3] + '" opacity=".7"/>';
  },
  slate: function (p) {
    return stripeSet(p[2], p[3], 0.55) +
      '<path d="M0 62 L300 96 M0 96 L300 62" stroke="' + p[3] + '" stroke-width="1.5" opacity=".42"/>' +
      '<path d="M20 130 L280 14" stroke="' + p[3] + '" stroke-width="2" opacity=".28"/>';
  },
  redline: function (p) {
    return '<path d="M-20 106 L110 28 L152 28 L22 112 Z" fill="' + p[2] + '" opacity=".95"/>' +
      '<path d="M118 116 L250 28 L266 28 L134 120 Z" fill="' + p[2] + '" opacity=".95"/>' +
      '<path d="M-20 78 L60 28 H78 L-20 88 Z" fill="' + p[3] + '" opacity=".8"/>' +
      '<path d="M232 108 L300 68 V80 L250 114 Z" fill="' + p[3] + '" opacity=".8"/>';
  },
  desolate: function (p) {
    return '<rect x="0" y="0" width="300" height="144" fill="none"/>' +
      '<path d="M0 92 Q50 76 92 92 T190 92 T300 92 V120 Q230 116 180 122 T70 120 T0 124 Z" fill="' + p[2] + '" opacity=".35"/>' +
      camoBlobs(p, 0.45) +
      '<path d="M48 122 L66 36 M132 126 L120 24 M214 120 L232 40 M276 126 L262 52" stroke="' + p[3] + '" stroke-width="2" opacity=".32"/>';
  },
  neonoir: function (p) {
    return '<rect x="0" y="78" width="300" height="9" fill="' + p[2] + '" opacity=".8"/>' +
      '<path d="M28 0 V78 H98 V144 M164 0 V144 H232 V78 H300" fill="none" stroke="' + p[3] + '" stroke-width="5" opacity=".72"/>' +
      '<path d="M56 40 L56 78 L98 78 M158 104 H226 M224 78 V112 H288" fill="none" stroke="' + p[2] + '" stroke-width="11" opacity=".55" stroke-linejoin="round"/>' +
      '<circle cx="72" cy="38" r="18" fill="none" stroke="' + p[2] + '" stroke-width="3" opacity=".62"/>' +
      '<path d="M142 22 H204 M204 22 V42" stroke="' + p[3] + '" stroke-width="4" opacity=".6"/>';
  },
  printstream: function (p) {
    return '<path d="M-10 120 L110 12 H182 L62 132 Z" fill="' + p[2] + '" opacity=".55"/>' +
      '<path d="M52 144 L190 6 H214 L76 144 Z" fill="#ffffff" opacity=".16"/>' +
      '<path d="M196 122 L286 36 H310 V65 L230 132 Z" fill="' + p[2] + '" opacity=".5"/>' +
      '<path d="M28 30 H72 M142 26 H158 M236 98 H284 M46 112 H74 M252 58 H268" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" opacity=".85"/>' +
      '<path d="M92 20 L104 20 L96 36 Z" fill="' + p[3] + '" opacity=".9"/>' +
      '<path d="M206 54 L218 54 L210 70 Z" fill="#ffffff" opacity=".85"/>';
  },
  fade: function (p) {
    let out = '';
    const bands = ['#d63d3d', '#e58b3b', '#f3cf4f', '#56b870', '#3ca9d8', '#6e62d9', '#b55bd6'];
    bands.forEach(function (c, i) {
      out += '<rect x="0" y="' + (i * 21 - 6) + '" width="300" height="24" fill="' + c + '" opacity=".38"/>';
    });
    return out + '<path d="M0 0 H300 V144 H0 Z" fill="url(#' + p[4] + ')"/>';
  },
  asiimov: function (p) {
    return '<path d="M-10 120 L110 14 H142 L22 132 Z" fill="' + p[2] + '" opacity=".95"/>' +
      '<path d="M132 132 L246 14 H266 L152 138 Z" fill="' + p[2] + '" opacity=".95"/>' +
      '<path d="M236 122 L296 60 V88 L266 128 Z" fill="' + p[2] + '" opacity=".95"/>' +
      '<rect x="0" y="133" width="300" height="6" fill="' + p[2] + '" opacity=".9"/>' +
      '<path d="M18 44 H48 M186 104 H230 M106 104 H128" stroke="' + p[2] + '" stroke-width="4" opacity=".85"/>';
  },
  blaze: function (p) {
    return '<path d="M-10 132 C24 96 50 118 70 84 C80 60 58 42 82 28 C84 58 108 62 112 94 C118 120 140 128 168 112 C152 92 170 66 184 48 C198 78 224 84 236 112 C250 96 278 102 310 122 V144 H-10 Z" fill="' + p[2] + '" opacity=".92"/>' +
      '<path d="M28 136 C56 112 74 128 94 108 C108 94 106 76 124 68 C122 96 146 104 152 124 C166 132 190 128 210 116 C214 132 240 126 262 134 Z" fill="' + p[3] + '" opacity=".88"/>' +
      '<path d="M150 18 C170 32 176 48 170 66 C186 52 186 32 178 16 Z" fill="' + p[2] + '" opacity=".75"/>';
  },
  vulcan: function (p) {
    return '<path d="M-10 104 L98 14 H130 L22 118 Z" fill="' + p[2] + '" opacity=".92"/>' +
      '<path d="M124 136 L246 18 H274 L152 142 Z" fill="' + p[2] + '" opacity=".92"/>' +
      '<path d="M-10 128 H310" stroke="' + p[2] + '" stroke-width="5" opacity=".85"/>' +
      '<path d="M30 118 H58 M186 36 H216 M230 96 H262" stroke="' + p[3] + '" stroke-width="5" opacity=".85"/>' +
      '<circle cx="252" cy="42" r="10" fill="none" stroke="' + p[3] + '" stroke-width="4" opacity=".85"/>';
  },
  bluesteel: function (p) {
    return '<path d="M0 44 Q40 18 82 44 T164 44 T246 44 T328 44 V74 Q288 100 246 74 T164 74 T82 74 T0 74 Z" fill="' + p[2] + '" opacity=".42"/>' +
      '<path d="M0 92 Q40 66 82 92 T164 92 T246 92 T328 92 V114 Q288 140 246 114 T164 114 T82 114 T0 114 Z" fill="' + p[3] + '" opacity=".5"/>' +
      '<path d="M26 34 Q72 64 126 36 M168 58 Q214 34 262 60 M52 100 Q98 76 148 102" fill="none" stroke="#ffffff" stroke-width="2.5" opacity=".38" stroke-linecap="round"/>';
  },
  web: function (p) {
    let spokes = '';
    for (let i = 0; i < 9; i += 1) {
      const a = (i * 42 - 40) * Math.PI / 180;
      spokes += '<path d="M10 128 L' + (150 + Math.cos(a) * 170) + ' ' + (130 + Math.sin(a) * 170) + '" stroke="' + p[2] + '" stroke-width="1.8" opacity=".55"/>';
    }
    let arcs = '';
    [46, 84, 124, 168, 214].forEach(function (r) {
      arcs += '<path d="M' + (12 + r * 0.7) + ' ' + (128 - r * 0.24) + ' Q' + (12 + r * 0.32) + ' ' + (128 - r * 0.88) + ' ' + (12 + r * 0.2) + ' 128" fill="none" stroke="' + p[3] + '" stroke-width="2" opacity=".48"/>' +
        '<path d="M12 128 Q' + (12 + r * 0.68) + ' ' + (128 - r * 0.78) + ' ' + (12 + r * 1.45) + ' ' + (128 - r * 0.22) + '" fill="none" stroke="' + p[3] + '" stroke-width="2" opacity=".48"/>';
    });
    return spokes + arcs + '<path d="M246 118 L300 86 M252 64 L300 48 M204 102 L238 138" stroke="' + p[2] + '" stroke-width="2.5" opacity=".55"/>';
  },
  doppler: function (p) {
    return '<path d="M-20 100 L120 -10 H190 L50 120 Z" fill="' + p[2] + '" opacity=".48"/>' +
      '<path d="M70 154 L230 0 H264 L104 154 Z" fill="' + p[6] + '" opacity=".55"/>' +
      '<path d="M196 144 L316 28 V82 L260 144 Z" fill="' + p[3] + '" opacity=".5"/>' +
      '<path d="M-20 132 L58 60 V96 L22 134 Z" fill="' + p[3] + '" opacity=".42"/>' +
      '<path d="M136 28 Q170 46 210 22" fill="none" stroke="#ffffff" stroke-width="2" opacity=".35"/>' +
      '<path d="M38 108 Q70 90 96 104" fill="none" stroke="#ffffff" stroke-width="2" opacity=".3"/>';
  },
  tiger: function (p) {
    return '<path d="M-10 96 C30 68 52 88 78 60 M40 136 C62 104 92 114 112 84 M110 134 C132 100 160 108 182 74 M186 126 C208 96 236 100 258 62 M250 46 C270 28 288 32 310 12" fill="none" stroke="' + p[2] + '" stroke-width="8" stroke-linecap="round" opacity=".9"/>' +
      '<path d="M20 38 C40 24 62 30 80 12 M148 18 C170 6 190 16 212 0 M232 112 C252 98 280 104 304 84" fill="none" stroke="' + p[3] + '" stroke-width="4" stroke-linecap="round" opacity=".8"/>' +
      '<path d="M60 72 L78 80 M140 62 L160 72 M208 42 L226 52 M118 24 L134 32" stroke="' + p[3] + '" stroke-width="3" opacity=".55"/>';
  },
  bluegem: function (p) {
    return '<path d="M-20 110 L96 -10 H150 L28 132 Z" fill="' + p[2] + '" opacity=".68"/>' +
      '<path d="M86 144 L238 -10 H284 L126 144 Z" fill="' + p[3] + '" opacity=".72"/>' +
      '<path d="M210 144 L320 24 V70 L270 144 Z" fill="' + p[2] + '" opacity=".64"/>' +
      '<path d="M20 116 L84 48 L64 104 L122 62 L106 126 L188 44 L172 112 L246 48 L238 98 L296 50" fill="none" stroke="#ffffff" stroke-width="2.6" opacity=".42" stroke-linejoin="round"/>' +
      '<path d="M40 64 L62 46 L54 74 L98 44 L88 78 Z" fill="#ffffff" opacity=".22"/>' +
      '<circle cx="242" cy="32" r="10" fill="#ffffff" opacity=".28"/>';
  }
});

Object.assign(PATTERN_OVERLAY, {
  dragonlore: function (p) {
    return '<path d="M-10 120 C30 86 54 106 80 68 C88 100 120 44 142 84 C152 52 198 88 218 44 C232 82 262 64 310 106 L310 144 H-10 Z" fill="' + p[2] + '" opacity=".78"/>' +
      '<path d="M0 138 C44 110 66 122 100 96 C114 122 144 92 164 116 C184 96 226 120 258 90 C274 112 292 106 310 128 L310 144 H0 Z" fill="' + p[3] + '" opacity=".9"/>' +
      '<path d="M110 50 C130 60 155 55 175 70 C195 85 220 80 240 65 C260 50 280 55 300 40" fill="none" stroke="' + p[0] + '" stroke-width="2" opacity=".5" stroke-linecap="round"/>' +
      '<circle cx="180" cy="60" r="28" fill="none" stroke="' + p[1] + '" stroke-width="3" opacity=".4"/>' +
      '<path d="M100 100 Q140 80 180 100 T260 80" fill="none" stroke="#ffd700" stroke-width="1.5" opacity=".6"/>';
  },
  gungnir: function (p) {
    return '<rect x="0" y="0" width="300" height="144" fill="' + p[0] + '"/>' +
      '<path d="M-20 72 L150 -10 H180 L10 162 Z" fill="' + p[1] + '" opacity=".8"/>' +
      '<path d="M150 154 L270 28 H300 V58 L180 184 Z" fill="' + p[2] + '" opacity=".7"/>' +
      '<path d="M50 40 L50 104 M100 20 L100 84 M200 10 L200 70 M250 30 L250 90" stroke="#ffffff" stroke-width="1.5" opacity=".3"/>' +
      '<circle cx="165" cy="72" r="22" fill="none" stroke="#8a8aff" stroke-width="2" opacity=".5"/>';
  },
  wildlotus: function (p) {
    return '<path d="M-10 120 C30 86 54 106 80 68 C88 100 120 44 142 84 C152 52 198 88 218 44 C232 82 262 64 310 106 L310 144 H-10 Z" fill="' + p[2] + '" opacity=".7"/>' +
      '<ellipse cx="150" cy="72" rx="100" ry="40" transform="rotate(-8 150 72)" fill="' + p[1] + '" opacity=".4"/>' +
      '<ellipse cx="150" cy="72" rx="70" ry="28" transform="rotate(-8 150 72)" fill="' + p[2] + '" opacity=".5"/>' +
      '<ellipse cx="150" cy="72" rx="40" ry="16" transform="rotate(-8 150 72)" fill="' + p[3] + '" opacity=".6"/>' +
      '<circle cx="150" cy="72" r="10" fill="' + p[0] + '"/>' +
      '<path d="M60 100 Q100 60 150 80 T240 60" fill="none" stroke="#e8c56d" stroke-width="2" opacity=".5"/>';
  },
  fireserpent: function (p) {
    return '<path d="M-10 120 C30 86 54 106 80 68 C88 100 120 44 142 84 C152 52 198 88 218 44 C232 82 262 64 310 106 L310 144 H-10 Z" fill="' + p[3] + '" opacity=".8"/>' +
      '<path d="M20 130 Q60 90 100 110 T180 90 T260 110 T340 90" fill="none" stroke="' + p[0] + '" stroke-width="8" opacity=".9" stroke-linecap="round"/>' +
      '<path d="M20 110 Q60 70 100 90 T180 70 T260 90 T340 70" fill="none" stroke="' + p[1] + '" stroke-width="5" opacity=".7" stroke-linecap="round"/>' +
      '<path d="M20 90 Q60 50 100 70 T180 50 T260 70 T340 50" fill="none" stroke="' + p[2] + '" stroke-width="3" opacity=".5" stroke-linecap="round"/>' +
      '<circle cx="150" cy="80" r="25" fill="none" stroke="' + p[0] + '" stroke-width="3" opacity=".6"/>';
  },
  bloodsport: function (p) {
    return '<rect x="0" y="0" width="300" height="144" fill="' + p[0] + '"/>' +
      '<path d="M-20 120 L150 -10 H180 L10 162 Z" fill="' + p[1] + '" opacity=".9"/>' +
      '<path d="M150 154 L270 28 H300 V58 L180 184 Z" fill="' + p[2] + '" opacity=".7"/>' +
      '<circle cx="165" cy="72" r="35" fill="none" stroke="#ff1744" stroke-width="3" opacity=".5"/>' +
      '<path d="M100 40 L100 104 M200 20 L200 84 M50 60 L50 120 M250 30 L250 90" stroke="#ffcccc" stroke-width="1" opacity=".3"/>';
  },
  hotrod: function (p) {
    return '<rect x="0" y="0" width="300" height="144" fill="' + p[0] + '"/>' +
      '<path d="M-20 120 L150 -10 H180 L10 162 Z" fill="' + p[1] + '" opacity=".9"/>' +
      '<path d="M150 154 L270 28 H300 V58 L180 184 Z" fill="' + p[2] + '" opacity=".7"/>' +
      '<path d="M60 130 Q120 80 180 110 T300 70" fill="none" stroke="#ffcc00" stroke-width="4" opacity=".8" stroke-linecap="round"/>' +
      '<path d="M60 110 Q120 60 180 90 T300 50" fill="none" stroke="#ff3b30" stroke-width="2" opacity=".6" stroke-linecap="round"/>';
  },
  howl: function (p) {
    return '<rect x="0" y="0" width="300" height="144" fill="' + p[0] + '"/>' +
      '<path d="M80 20 C120 0 180 20 220 40 C260 60 280 100 260 140 C240 180 180 180 140 140 C100 100 60 60 80 20 Z" fill="' + p[1] + '" opacity=".9"/>' +
      '<path d="M150 40 C180 20 220 40 240 80 C260 120 240 160 200 160 C160 160 120 120 150 80 C180 40 220 40 150 40 Z" fill="' + p[2] + '" opacity=".7"/>' +
      '<circle cx="150" cy="90" r="40" fill="none" stroke="#ffd700" stroke-width="2" opacity=".5"/>' +
      '<path d="M150 50 V130 M110 90 H190" stroke="#ffffff" stroke-width="1.5" opacity=".3"/>';
  },
  killconfirmed: function (p) {
    return '<rect x="0" y="0" width="300" height="144" fill="' + p[0] + '"/>' +
      '<path d="M50 40 L150 20 L250 40 L250 104 L150 124 L50 104 Z" fill="' + p[1] + '" opacity=".9"/>' +
      '<path d="M100 48 L100 96 M150 38 L150 116 M200 48 L200 96" stroke="#ffffff" stroke-width="2" opacity=".4"/>' +
      '<circle cx="150" cy="72" r="20" fill="none" stroke="#ff3b30" stroke-width="3" opacity=".7"/>' +
      '<path d="M130 72 L150 92 L170 52" stroke="#ffffff" stroke-width="4" opacity=".9" stroke-linecap="round" stroke-linejoin="round"/>';
  },
  mecha: function (p) {
    return '<rect x="0" y="0" width="300" height="144" fill="' + p[0] + '"/>' +
      '<rect x="20" y="20" width="260" height="104" fill="none" stroke="' + p[1] + '" stroke-width="2" opacity=".5"/>' +
      '<path d="M60 50 L60 94 M120 50 L120 94 M180 50 L180 94 M240 50 L240 94" stroke="#8a8aff" stroke-width="3" opacity=".5"/>' +
      '<circle cx="150" cy="72" r="28" fill="none" stroke="#4a4a8a" stroke-width="2" opacity=".5"/>' +
      '<rect x="130" y="52" width="40" height="40" fill="#e8e8ff" opacity=".3"/>';
  },
  decimator: function (p) {
    return '<path d="M-20 100 L120 -10 H190 L50 120 Z" fill="' + p[2] + '" opacity=".48"/>' +
      '<path d="M70 154 L230 0 H264 L104 154 Z" fill="' + p[6] + '" opacity=".55"/>' +
      '<path d="M196 144 L316 28 V82 L260 144 Z" fill="' + p[3] + '" opacity=".5"/>' +
      '<path d="M-20 132 L58 60 V96 L22 134 Z" fill="' + p[3] + '" opacity=".42"/>' +
      '<rect x="80" y="40" width="140" height="64" fill="none" stroke="#ff3b30" stroke-width="2" opacity=".6"/>';
  },
  starlight: function (p) {
    let stars = '';
    for (let i = 0; i < 30; i += 1) {
      const x = (i * 97 + 13) % 294;
      const y = (i * 43 + 17) % 132;
      stars += '<circle cx="' + x + '" cy="' + y + '" r="' + (i % 4 === 0 ? 2.2 : 1.2) + '" fill="' + (i % 3 ? p[2] : p[3]) + '" opacity=".6"/>';
    }
    return stars + '<path d="M150 10 C150 10 200 50 150 90 C100 130 50 90 150 10 Z" fill="none" stroke="#8a8aff" stroke-width="2" opacity=".4"/>';
  },
  see_you_later: function (p) {
    return '<rect x="0" y="0" width="300" height="144" fill="' + p[0] + '"/>' +
      '<path d="M50 40 L150 20 L250 40 L250 104 L150 124 L50 104 Z" fill="' + p[1] + '" opacity=".8"/>' +
      '<path d="M150 20 L150 124 M50 72 L250 72" stroke="#ffffff" stroke-width="2" opacity=".4"/>' +
      '<circle cx="150" cy="72" r="22" fill="none" stroke="#ff3b30" stroke-width="3" opacity=".7"/>';
  },
  neon_rider: function (p) {
    return '<rect x="0" y="0" width="300" height="144" fill="' + p[0] + '"/>' +
      '<path d="M-10 104 H90 L120 60 H250" stroke="' + p[1] + '" stroke-width="9" fill="none" opacity=".86" stroke-linejoin="round"/>' +
      '<path d="M40 130 H180 L214 92 H300" stroke="' + p[2] + '" stroke-width="5" fill="none" opacity=".9" stroke-linejoin="round"/>' +
      '<circle cx="150" cy="72" r="35" fill="none" stroke="#ffff00" stroke-width="2" opacity=".5"/>';
  },
  pandoras_box: function (p) {
    return '<rect x="0" y="0" width="300" height="144" fill="' + p[0] + '"/>' +
      '<ellipse cx="150" cy="72" rx="120" ry="60" fill="none" stroke="' + p[1] + '" stroke-width="3" opacity=".5"/>' +
      '<ellipse cx="150" cy="72" rx="90" ry="45" fill="none" stroke="' + p[2] + '" stroke-width="2" opacity=".4"/>' +
      '<ellipse cx="150" cy="72" rx="60" ry="30" fill="none" stroke="' + p[3] + '" stroke-width="1.5" opacity=".3"/>' +
      '<circle cx="150" cy="72" r="15" fill="#ff3b30" opacity=".3"/>';
  },
  crimson_kimono: function (p) {
    return '<rect x="0" y="0" width="300" height="144" fill="' + p[0] + '"/>' +
      '<path d="M0 72 L300 72" stroke="' + p[1] + '" stroke-width="4" opacity=".6"/>' +
      '<path d="M60 30 L240 114 M60 114 L240 30" stroke="#ffd700" stroke-width="2.5" opacity=".6"/>' +
      '<ellipse cx="150" cy="72" rx="80" ry="40" fill="none" stroke="#8b0000" stroke-width="3" opacity=".5"/>';
  },
  king_snake: function (p) {
    return '<rect x="0" y="0" width="300" height="144" fill="' + p[0] + '"/>' +
      '<path d="M-20 100 L150 -10 H180 L10 162 Z" fill="' + p[1] + '" opacity=".7"/>' +
      '<path d="M150 154 L270 28 H300 V58 L180 184 Z" fill="' + p[2] + '" opacity=".6"/>' +
      '<path d="M50 130 Q120 80 180 110 T300 70" fill="none" stroke="#8a8aff" stroke-width="3" opacity=".6" stroke-linecap="round"/>' +
      '<circle cx="150" cy="72" r="20" fill="none" stroke="#e8e8ff" stroke-width="2" opacity=".4"/>';
  }
});

function hexToRgb(hex) {
  let h = String(hex || '#888888').replace('#', '');
  if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  const n = parseInt(h, 16);
  if (isNaN(n)) return [136, 136, 136];
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function mixColor(a, b, weight) {
  const ca = hexToRgb(a);
  const cb = hexToRgb(b);
  const w = Math.max(0, Math.min(1, weight));
  const mix = function (i) { return Math.round(ca[i] + (cb[i] - ca[i]) * w); };
  return 'rgb(' + mix(0) + ',' + mix(1) + ',' + mix(2) + ')';
}

function patternOverlay(item, uid) {
  const art = item.art || {};
  const fn = PATTERN_OVERLAY[art.pattern];
  if (!fn) return '';
  return fn((art.palette || ['#888888', '#555555', '#cccccc', '#ffffff']).concat([uid + 'f']));
}

function weaponGradientStops(item) {
  const art = item.art || {};
  const c = art.palette || ['#888888', '#555555', '#cccccc', '#ffffff'];
  const pattern = art.pattern;
  if (pattern === 'fade') {
    return [['0%', '#f6d365'], ['28%', '#fda085'], ['52%', '#f6e6c2'], ['76%', '#84fab0'], ['100%', '#8fd3f4']];
  }
  if (pattern === 'doppler') {
    return [['0%', mixColor(c[0], '#ffffff', 0.28)], ['35%', c[0]], ['62%', c[1]], ['82%', c[2]], ['100%', mixColor(c[2], '#05030a', 0.55)]];
  }
  if (pattern === 'bluegem') {
    return [['0%', mixColor(c[0], '#ffffff', 0.45)], ['28%', c[0]], ['55%', c[1]], ['78%', c[2]], ['100%', mixColor(c[2], '#020b1f', 0.5)]];
  }
  if (pattern === 'bluesteel') {
    return [['0%', '#eef4fb'], ['22%', '#b9c7d8'], ['46%', '#6f8197'], ['60%', '#d7e1ec'], ['80%', '#8394a8'], ['100%', '#3d4a5c']];
  }
  return [['0%', mixColor(c[0], '#ffffff', 0.3)], ['34%', c[0]], ['68%', c[1]], ['100%', mixColor(c[0], '#05070c', 0.62)]];
}

const SILHOUETTES = {};

Object.assign(SILHOUETTES, {
  pistol: function (c) {
    const body = '<path d="M90 36 H224 L246 44 L242 64 H118 L98 54 Z"/>' +
      '<path d="M120 62 L170 62 L158 122 L126 130 L112 114 Z"/>' +
      '<path d="M174 64 H204 V72 H180 L174 92 Z"/>';
    const details = '<path d="M104 44 H214 L222 48 H104 Z" fill="' + c.soft + '"/>' +
      '<path d="M102 54 H238" stroke="' + c.dark + '" stroke-width="2.5" opacity=".7"/>' +
      '<path d="M128 78 L146 78 M126 90 L144 90 M124 102 L142 102" stroke="' + c.dark + '" stroke-width="3" opacity=".45" stroke-linecap="round"/>' +
      '<path d="M182 70 H196 V76 H182 Z" fill="' + c.dark + '"/>' +
      '<path d="M132 118 L150 114" stroke="' + c.soft + '" stroke-width="2" opacity=".45"/>' +
      '<path d="M210 38 V46 M218 38 V46" stroke="' + c.dark + '" stroke-width="4"/>' +
      '<circle cx="152" cy="84" r="2.2" fill="' + c.dark + '"/>';
    return { body: body, details: details };
  },
  deagle: function (c) {
    const body = '<path d="M78 34 H230 L256 42 V62 H112 L90 52 Z"/>' +
      '<path d="M116 60 H186 L172 130 L130 132 L114 116 Z"/>' +
      '<path d="M186 62 H214 V72 H192 L186 90 Z"/>';
    const details = '<path d="M92 41 H226 L238 46 H92 Z" fill="' + c.soft + '"/>' +
      '<path d="M96 52 H252" stroke="' + c.dark + '" stroke-width="2.5" opacity=".7"/>' +
      '<path d="M106 40 V50 M118 40 V50 M130 40 V50 M142 40 V50 M154 40 V50 M166 40 V50" stroke="' + c.dark + '" stroke-width="2.5" opacity=".35"/>' +
      '<path d="M128 76 L146 76 M126 90 L144 90 M124 104 L142 104" stroke="' + c.dark + '" stroke-width="3.5" opacity=".45" stroke-linecap="round"/>' +
      '<path d="M228 34 L234 26 H242 L240 42" fill="' + c.dark + '"/>' +
      '<circle cx="152" cy="88" r="2.6" fill="' + c.dark + '"/>' +
      '<path d="M116 118 Q136 126 162 116" fill="none" stroke="' + c.dark + '" stroke-width="3" opacity=".5"/>';
    return { body: body, details: details };
  },
  r8: function (c) {
    const body = '<path d="M88 44 H218 L244 50 V72 H170 L152 78 L124 74 L98 62 Z"/>' +
      '<path d="M126 44 H162 V76 H126 Z"/>' +
      '<path d="M120 68 L162 68 L148 128 L118 130 Z"/>' +
      '<circle cx="142" cy="58" r="17"/>';
    const details = '<circle cx="142" cy="58" r="17" fill="none" stroke="' + c.dark + '" stroke-width="2.5" opacity=".7"/>' +
      '<path d="M142 42 V74 M126 58 H158 M131 47 L153 69 M153 47 L131 69" stroke="' + c.dark + '" stroke-width="2" opacity=".4"/>' +
      '<path d="M96 52 H120 M170 52 H234" stroke="' + c.soft + '" stroke-width="3" opacity=".55" stroke-linecap="round"/>' +
      '<path d="M198 72 L206 86 L196 88" fill="none" stroke="' + c.dark + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M202 38 L212 22 H220 L214 40" fill="' + c.dark + '"/>' +
      '<path d="M232 50 H246 V60 H232 Z" fill="' + c.soft + '"/>' +
      '<path d="M126 84 L142 82 M124 98 L140 96" stroke="' + c.dark + '" stroke-width="3" opacity=".45"/>';
    return { body: body, details: details };
  },
  smg: function (c) {
    const body = '<path d="M86 42 H218 L242 50 L238 74 H150 L130 80 H112 L104 66 H86 Z"/>' +
      '<path d="M174 74 H204 L194 136 H170 Z"/>' +
      '<path d="M86 42 H104 V58 H86 Z"/>' +
      '<path d="M106 74 L130 76 L114 118 L94 112 Z"/>';
    const details = '<path d="M96 48 H210" stroke="' + c.soft + '" stroke-width="3" opacity=".55" stroke-linecap="round"/>' +
      '<path d="M112 56 H154 M112 64 H148" stroke="' + c.dark + '" stroke-width="3" opacity=".45"/>' +
      '<path d="M176 88 H194 M174 100 H192 M172 112 H190" stroke="' + c.dark + '" stroke-width="3" opacity=".4"/>' +
      '<path d="M230 54 L252 58 V66 L232 66 Z" fill="' + c.dark + '"/>' +
      '<path d="M214 34 L222 24 H232 L226 44" fill="' + c.dark + '"/>' +
      '<path d="M150 80 H168 V86 H150 Z" fill="' + c.dark + '" opacity=".7"/>' +
      '<circle cx="130" cy="70" r="2" fill="' + c.dark + '"/>';
    return { body: body, details: details };
  },
  shotgun: function (c) {
    const body = '<path d="M18 54 H76 L102 60 H236 L258 66 V78 H200 L176 92 H120 L100 84 H44 L18 78 Z"/>' +
      '<path d="M148 78 H210 L204 96 H148 Z"/>' +
      '<path d="M96 74 L108 74 L100 102 L86 98 Z"/>';
    const details = '<path d="M196 82 H208 M192 88 H204 M148 82 H154 M148 88 H154" stroke="' + c.dark + '" stroke-width="3" opacity=".5" stroke-linecap="round"/>' +
      '<path d="M34 60 H96" stroke="' + c.soft + '" stroke-width="3" opacity=".5" stroke-linecap="round"/>' +
      '<path d="M236 64 H270 V72 H236 Z" fill="' + c.dark + '"/>' +
      '<path d="M236 54 H244 V64 H236 Z" fill="' + c.dark + '"/>' +
      '<rect x="118" y="68" width="28" height="8" rx="2" fill="' + c.dark + '" opacity=".6"/>' +
      '<path d="M44 78 Q54 100 70 94" fill="none" stroke="' + c.dark + '" stroke-width="4" stroke-linecap="round" opacity=".7"/>';
    return { body: body, details: details };
  },
  ak: function (c) {
    const body = '<path d="M18 50 H70 L102 60 L98 82 H56 L26 76 Z"/>' +
      '<path d="M96 52 H238 V84 H112 L96 84 Z"/>' +
      '<path d="M188 60 H270 V82 H188 Z"/>' +
      '<path d="M222 46 H280 V55 H222 Z"/>' +
      '<path d="M262 64 H294 V72 H262 Z"/>' +
      '<path d="M284 42 H293 V66 H284 Z"/>' +
      '<path d="M146 82 H178 Q168 106 178 128 L152 134 Q142 106 146 82 Z"/>' +
      '<path d="M102 84 L128 84 L116 120 L94 114 Z"/>';
    const details = '<path d="M110 62 H232" stroke="' + c.soft + '" stroke-width="3" opacity=".5" stroke-linecap="round"/>' +
      '<path d="M196 68 V78 M208 68 V78 M220 68 V78 M232 68 V78 M244 68 V78 M256 68 V78" stroke="' + c.dark + '" stroke-width="3" opacity=".45"/>' +
      '<path d="M158 96 Q152 112 160 126 M170 96 Q166 110 170 122" fill="none" stroke="' + c.dark + '" stroke-width="2.5" opacity=".4"/>' +
      '<path d="M34 58 H76 L92 64" fill="none" stroke="' + c.soft + '" stroke-width="2.5" opacity=".45"/>' +
      '<path d="M126 68 H138 V76 H126 Z" fill="' + c.dark + '"/>' +
      '<path d="M230 40 H238 V46 H230 Z" fill="' + c.dark + '"/>' +
      '<path d="M274 56 H288 V64 H274 Z" fill="' + c.dark + '"/>';
    return { body: body, details: details };
  },
  m4: function (c) {
    const body = '<path d="M14 54 H74 L102 62 V84 H60 L30 78 H14 Z"/>' +
      '<path d="M96 52 H214 V84 H108 Z"/>' +
      '<path d="M208 58 H272 V80 H208 Z"/>' +
      '<path d="M268 64 H294 V72 H268 Z"/>' +
      '<path d="M110 38 H180 V52 H110 Z"/>' +
      '<path d="M150 84 H176 L170 126 L146 120 Z"/>' +
      '<path d="M104 84 L128 84 L114 118 L94 110 Z"/>';
    const details = '<path d="M112 45 H174" stroke="' + c.dark + '" stroke-width="4" opacity=".55" stroke-linecap="round"/>' +
      '<path d="M112 60 H204" stroke="' + c.soft + '" stroke-width="3" opacity=".5" stroke-linecap="round"/>' +
      '<path d="M218 64 V74 M230 64 V74 M242 64 V74 M254 64 V74 M264 64 V74" stroke="' + c.dark + '" stroke-width="2.5" opacity=".5"/>' +
      '<path d="M158 94 L166 120" stroke="' + c.dark + '" stroke-width="2" opacity=".35"/>' +
      '<path d="M214 46 H226 V58 H214 Z M204 66 H214 V74 H204 Z" fill="' + c.dark + '"/>' +
      '<path d="M280 56 H288 V64 H280 Z" fill="' + c.dark + '"/>' +
      '<circle cx="118" cy="72" r="2.4" fill="' + c.dark + '"/>';
    return { body: body, details: details };
  },
  awp: function (c) {
    const body = '<path d="M10 118 L40 76 L92 66 L120 54 H152 V84 L104 92 L112 122 L76 134 L48 126 L28 128 Z"/>' +
      '<path d="M116 54 H250 V76 H116 Z"/>' +
      '<path d="M196 60 H274 V82 H196 Z"/>' +
      '<path d="M270 62 H298 V72 H270 Z"/>' +
      '<path d="M130 26 H224 V40 H130 Z"/>' +
      '<path d="M120 30 H134 V42 H120 Z M222 24 H238 V44 H222 Z"/>' +
      '<path d="M146 76 H182 L178 98 H146 Z"/>' +
      '<path d="M108 88 L130 90 L114 124 L96 116 Z"/>';
    const details = '<path d="M138 32 H214" stroke="' + c.soft + '" stroke-width="3" opacity=".55" stroke-linecap="round"/>' +
      '<line x1="150" y1="40" x2="150" y2="54" stroke="' + c.dark + '" stroke-width="5"/>' +
      '<line x1="200" y1="40" x2="200" y2="54" stroke="' + c.dark + '" stroke-width="5"/>' +
      '<path d="M158 56 L164 46 H174 L178 56" fill="' + c.dark + '"/>' +
      '<path d="M126 64 H238" stroke="' + c.soft + '" stroke-width="2.5" opacity=".45"/>' +
      '<path d="M206 68 V76 M218 68 V76 M230 68 V76 M242 68 V76 M254 68 V76 M266 68 V76" stroke="' + c.dark + '" stroke-width="2.5" opacity=".5"/>' +
      '<path d="M156 82 H174 M154 90 H172" stroke="' + c.dark + '" stroke-width="3" opacity=".45"/>' +
      '<path d="M38 82 L72 74 L90 72" fill="none" stroke="' + c.soft + '" stroke-width="2.5" opacity=".4"/>' +
      '<path d="M58 100 L76 96" stroke="' + c.dark + '" stroke-width="3" opacity=".45"/>';
    return { body: body, details: details };
  }
});

Object.assign(SILHOUETTES, {
  'knife-nomad': function (c) {
    const body = '<path d="M112 78 L186 40 L256 24 L282 34 L266 56 L200 84 L152 100 L124 98 Z"/>' +
      '<path d="M254 24 L282 34 L274 46 L250 38 Z"/>';
    const details = '<path d="M30 94 L102 66 L132 78 L120 102 L50 124 L26 114 Z" fill="' + c.dark + '"/>' +
      '<path d="M42 92 L98 72" stroke="' + c.soft + '" stroke-width="3" opacity=".55" stroke-linecap="round"/>' +
      '<circle cx="62" cy="98" r="3.4" fill="' + c.soft + '" opacity=".55"/>' +
      '<circle cx="92" cy="84" r="3.4" fill="' + c.soft + '" opacity=".55"/>' +
      '<path d="M126 80 L190 46 L250 30" fill="none" stroke="' + c.soft + '" stroke-width="2" opacity=".5"/>' +
      '<path d="M142 94 L186 74" stroke="' + c.dark + '" stroke-width="2" opacity=".45"/>';
    return { body: body, details: details };
  },
  'knife-survival': function (c) {
    const body = '<path d="M118 72 L202 42 L268 46 L290 62 L258 88 L180 102 L130 96 Z"/>' +
      '<path d="M270 46 L290 62 L280 70 L262 58 Z"/>';
    const details = '<path d="M28 88 L98 64 L130 78 L118 104 L46 122 L26 112 Z" fill="' + c.dark + '"/>' +
      '<path d="M38 92 L94 72" stroke="' + c.soft + '" stroke-width="3" opacity=".5" stroke-linecap="round"/>' +
      '<circle cx="58" cy="100" r="3.2" fill="' + c.soft + '" opacity=".5"/>' +
      '<circle cx="88" cy="88" r="3.2" fill="' + c.soft + '" opacity=".5"/>' +
      '<path d="M142 64 L230 48 L268 54" fill="none" stroke="' + c.soft + '" stroke-width="2.2" opacity=".5"/>' +
      '<path d="M206 58 L262 56 L238 76 L186 88 Z" fill="' + c.dark + '" opacity=".28"/>';
    return { body: body, details: details };
  },
  'knife-huntsman': function (c) {
    const body = '<path d="M108 80 L168 36 L240 20 L286 34 L270 58 L222 86 L158 102 L124 100 Z"/>' +
      '<path d="M240 20 L286 34 L282 46 L246 32 Z"/>';
    const details = '<path d="M24 100 L100 68 L132 80 L118 104 L44 130 L22 120 Z" fill="' + c.dark + '"/>' +
      '<path d="M36 100 L96 74" stroke="' + c.soft + '" stroke-width="3.5" opacity=".55" stroke-linecap="round"/>' +
      '<circle cx="58" cy="106" r="3.6" fill="' + c.soft + '" opacity=".55"/>' +
      '<circle cx="90" cy="92" r="3.6" fill="' + c.soft + '" opacity=".55"/>' +
      '<path d="M130 72 L178 42 L232 28" fill="none" stroke="' + c.soft + '" stroke-width="2.2" opacity=".55"/>' +
      '<path d="M252 40 L272 50 M248 48 L264 58" stroke="' + c.dark + '" stroke-width="2.5" opacity=".5"/>' +
      '<path d="M126 86 L150 62" stroke="' + c.dark + '" stroke-width="2" opacity=".4"/>';
    return { body: body, details: details };
  },
  'knife-talon': function (c) {
    const body = '<path d="M100 88 C142 112 198 116 264 88 L290 62 C238 86 182 84 128 60 Z"/>' +
      '<path d="M258 92 L288 66 L292 78 L270 100 Z"/>';
    const details = '<path d="M46 42 L92 56 L122 86 L104 112 L72 96 L40 66 Z" fill="' + c.dark + '"/>' +
      '<circle cx="38" cy="40" r="17" fill="none" stroke="' + c.dark + '" stroke-width="8"/>' +
      '<circle cx="38" cy="40" r="13.5" fill="none" stroke="' + c.soft + '" stroke-width="2" opacity=".5"/>' +
      '<path d="M56 58 L100 84" stroke="' + c.soft + '" stroke-width="3" opacity=".5" stroke-linecap="round"/>' +
      '<circle cx="80" cy="72" r="3" fill="' + c.soft + '" opacity=".55"/>' +
      '<circle cx="100" cy="88" r="3" fill="' + c.soft + '" opacity=".55"/>' +
      '<path d="M122 76 C164 98 212 102 260 84" fill="none" stroke="' + c.soft + '" stroke-width="2.2" opacity=".55"/>' +
      '<path d="M200 104 L222 94 M226 98 L244 84" stroke="' + c.dark + '" stroke-width="2.5" opacity=".5"/>';
    return { body: body, details: details };
  },
  'knife-stiletto': function (c) {
    const body = '<path d="M110 74 L220 34 L280 20 L294 28 L260 48 L154 94 L122 92 Z"/>' +
      '<path d="M270 24 L294 28 L286 38 L266 34 Z"/>';
    const details = '<path d="M30 88 L104 62 L128 74 L116 96 L46 116 L28 106 Z" fill="' + c.dark + '"/>' +
      '<path d="M40 92 L100 68" stroke="' + c.soft + '" stroke-width="2.5" opacity=".55" stroke-linecap="round"/>' +
      '<circle cx="58" cy="98" r="2.8" fill="' + c.soft + '" opacity=".55"/>' +
      '<circle cx="86" cy="86" r="2.8" fill="' + c.soft + '" opacity=".55"/>' +
      '<path d="M128 78 L128 88 M138 74 L138 84 M148 70 L148 80" stroke="' + c.dark + '" stroke-width="2.4" opacity=".55"/>' +
      '<path d="M134 80 L224 42 L278 26" fill="none" stroke="' + c.soft + '" stroke-width="2" opacity=".55"/>' +
      '<path d="M160 86 L242 46" fill="none" stroke="' + c.dark + '" stroke-width="1.6" opacity=".35"/>';
    return { body: body, details: details };
  }
});

function fallbackWeaponArt(item) {
  const art = item.art || {};
  const palette = art.palette || ['#888888', '#555555', '#cccccc', '#ffffff'];
  const silDef = SILHOUETTES[art.type] || SILHOUETTES.pistol;
  const uid = nextArtId('w');
  const c = {
    main: 'url(#' + uid + 'g)',
    dark: '#0b0f17',
    soft: mixColor(palette[0], '#ffffff', 0.55),
    accent: palette[2]
  };
  const shape = silDef(c);
  let stops = '';
  weaponGradientStops(item).forEach(function (s) {
    stops += '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"/>';
  });
  let extraDefs = '';
  if (art.pattern === 'fade') {
    extraDefs = '<linearGradient id="' + uid + 'f" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#d63d3d" stop-opacity=".25"/>' +
      '<stop offset=".28" stop-color="#f3cf4f" stop-opacity=".3"/>' +
      '<stop offset=".52" stop-color="#56b870" stop-opacity=".25"/>' +
      '<stop offset=".76" stop-color="#3ca9d8" stop-opacity=".3"/>' +
      '<stop offset="1" stop-color="#b55bd6" stop-opacity=".3"/>' +
      '</linearGradient>';
  }
  const overlay = patternOverlay(item, uid);
  return '<svg class="weapon-svg" viewBox="0 0 300 144" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">' +
    '<defs>' +
    '<linearGradient id="' + uid + 'g" x1="0" y1="0" x2="1" y2="1">' + stops + '</linearGradient>' +
    '<clipPath id="' + uid + 'c">' + shape.body + '</clipPath>' +
    '<linearGradient id="' + uid + 's" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#ffffff" stop-opacity=".24"/>' +
    '<stop offset=".4" stop-color="#ffffff" stop-opacity="0"/>' +
    '<stop offset=".58" stop-color="#ffffff" stop-opacity=".08"/>' +
    '<stop offset="1" stop-color="#ffffff" stop-opacity="0"/>' +
    '</linearGradient>' +
    extraDefs +
    '</defs>' +
    '<g fill="' + c.main + '" stroke="rgba(4,7,12,.55)" stroke-width="1.6" stroke-linejoin="round">' + shape.body + '</g>' +
    '<g clip-path="url(#' + uid + 'c)">' + overlay +
    '<rect x="0" y="0" width="300" height="144" fill="url(#' + uid + 's)"/>' +
    '<rect x="0" y="114" width="300" height="30" fill="#000000" opacity=".2"/>' +
    '</g>' +
    '<g>' + shape.details + '</g>' +
    '</svg>';
}

function weaponArt(item) {
  const src = SKIN_IMAGES[item.id];
  if (!src) return fallbackWeaponArt(item);
  return '<img class="weapon-svg weapon-img" src="' + esc(src) + '" data-item-id="' + esc(item.id) + '" alt="" aria-hidden="true" decoding="async" draggable="false" referrerpolicy="no-referrer">';
}

function handleWeaponImageError(event) {
  const target = event.target;
  if (!target || target.tagName !== 'IMG' || !target.classList) return;
  if (target.classList.contains('weapon-img')) {
    const item = ITEM_MAP[target.getAttribute('data-item-id')];
    if (!item) return;
    const tpl = document.createElement('template');
    tpl.innerHTML = fallbackWeaponArt(item);
    const svg = tpl.content.firstChild;
    if (svg && target.parentNode) target.parentNode.replaceChild(svg, target);
  } else if (target.classList.contains('crate-img')) {
    const caseDef = CASE_MAP[target.getAttribute('data-case-id')];
    if (!caseDef) return;
    const tpl = document.createElement('template');
    tpl.innerHTML = fallbackCaseCrateArt(caseDef);
    const svg = tpl.content.firstChild;
    if (svg && target.parentNode) target.parentNode.replaceChild(svg, target);
  }
}

function caseEmblem(kind, color, dark) {
  if (kind === 'crosshair') {
    return '<circle cx="0" cy="0" r="17" fill="none" stroke="' + color + '" stroke-width="4"/>' +
      '<circle cx="0" cy="0" r="5" fill="' + color + '"/>' +
      '<path d="M-25 0 H-9 M9 0 H25 M0 -25 V-9 M0 9 V25" stroke="' + color + '" stroke-width="4" stroke-linecap="round"/>';
  }
  if (kind === 'knife') {
    return '<path d="M-22 14 L4 -14 L20 -20 L26 -14 L12 2 L-8 18 L-22 20 Z" fill="' + color + '"/>' +
      '<path d="M-24 12 L-10 22 L-18 28 L-30 20 Z" fill="' + dark + '" stroke="' + color + '" stroke-width="2"/>';
  }
  if (kind === 'star') {
    return '<path d="M0 -25 L7 -8 L25 -7 L11 5 L16 23 L0 13 L-16 23 L-11 5 L-25 -7 L-7 -8 Z" fill="' + color + '"/>';
  }
  return '<path d="M-6 -26 H4 L2 -7 L24 12 L16 22 L2 8 L-2 26 H-12 L-8 8 L-24 18 L-30 8 L-10 -7 Z" fill="' + color + '"/>';
}

function fallbackCaseCrateArt(caseDef) {
  const cr = caseDef.crate;
  const uid = nextArtId('crate');
  const carbon = cr.finish === 'carbon';
  const bodyHi = mixColor(cr.body, '#ffffff', 0.4);
  const bodyMid = mixColor(cr.body, '#ffffff', 0.16);
  const bodyLo = mixColor(cr.body, '#000000', 0.3);
  const trimHi = mixColor(cr.trim, '#ffffff', 0.65);
  const trimLo = mixColor(cr.trim, '#000000', 0.45);
  const steelMid = mixColor(cr.trim, '#8b95a6', 0.55);
  const steelDark = mixColor(cr.dark, '#000000', 0.2);
  const emblemColor = mixColor(cr.glow, '#ffffff', 0.3);

  const topPath = 'M26 60 L106 22 Q110 20 114 22 L194 60 L114 98 Q110 100 106 98 Z';
  const leftPath = 'M26 60 L110 99 L110 174 Q110 179 106 177 L30 141 Q26 139 26 135 Z';
  const rightPath = 'M110 99 L194 60 L194 135 Q194 139 190 141 L114 177 Q110 179 110 174 Z';
  const topClip = uid + 'kt';
  const leftClip = uid + 'kl';
  const rightClip = uid + 'kr';

  function latch(x, y, rot) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')">' +
      '<rect x="-9" y="-10" width="20" height="27" rx="4" fill="#000000" opacity=".45" transform="translate(1.6 2.6)"/>' +
      '<rect x="-10" y="-12" width="20" height="27" rx="4" fill="url(#' + uid + 'm)" stroke="' + steelDark + '" stroke-width="1.1"/>' +
      '<rect x="-7" y="-9" width="14" height="9" rx="2" fill="url(#' + uid + 'm)" stroke="#000000" stroke-opacity=".35" stroke-width=".8"/>' +
      '<path d="M-6 -10.2 H6" stroke="#ffffff" stroke-width="1.2" opacity=".8" stroke-linecap="round"/>' +
      '<rect x="-5.5" y="3" width="11" height="9" rx="2" fill="url(#' + uid + 'r)" stroke="#000000" stroke-opacity=".45" stroke-width=".8"/>' +
      '<circle cx="0" cy="5.6" r="2" fill="url(#' + uid + 'm)"/>' +
      '<rect x="-.9" y="6" width="1.8" height="4" rx=".9" fill="url(#' + uid + 'm)"/>' +
      '<circle cx="0" cy="-8" r="1.6" fill="#ffffff" opacity=".9"/>' +
      '<path d="M-7 12 H7" stroke="#000000" stroke-opacity=".35" stroke-width="1.2"/>' +
      '</g>';
  }

  function rib(x, y1, y2) {
    return '<path d="M' + x + ' ' + y1 + ' L' + x + ' ' + y2 + '" stroke="#000000" stroke-opacity=".45" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M' + (x - 1.7) + ' ' + y1 + ' L' + (x - 1.7) + ' ' + y2 + '" stroke="' + trimHi + '" stroke-opacity=".42" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path d="M' + (x + 1.7) + ' ' + y1 + ' L' + (x + 1.7) + ' ' + y2 + '" stroke="' + cr.dark + '" stroke-opacity=".75" stroke-width="1.3" stroke-linecap="round"/>';
  }

  function spark(x, y, s, op) {
    return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0 -8 Q1.2 -1.2 8 0 Q1.2 1.2 0 8 Q-1.2 1.2 -8 0 Q-1.2 -1.2 0 -8 Z" fill="#ffffff" opacity="' + op + '"/>';
  }

  return '<svg class="crate-svg" viewBox="0 0 220 190" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">' +
    '<defs>' +
    '<linearGradient id="' + uid + 'm" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#ffffff"/>' +
    '<stop offset=".14" stop-color="' + trimHi + '"/>' +
    '<stop offset=".32" stop-color="' + cr.trim + '"/>' +
    '<stop offset=".48" stop-color="' + steelMid + '"/>' +
    '<stop offset=".62" stop-color="' + steelDark + '"/>' +
    '<stop offset=".78" stop-color="' + trimHi + '"/>' +
    '<stop offset=".9" stop-color="' + cr.trim + '"/>' +
    '<stop offset="1" stop-color="' + trimLo + '"/>' +
    '</linearGradient>' +
    '<linearGradient id="' + uid + 'f" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="' + bodyMid + '"/>' +
    '<stop offset=".38" stop-color="' + cr.body + '"/>' +
    '<stop offset=".78" stop-color="' + bodyLo + '"/>' +
    '<stop offset="1" stop-color="' + cr.dark + '"/>' +
    '</linearGradient>' +
    '<linearGradient id="' + uid + 's" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="' + cr.body + '"/>' +
    '<stop offset=".55" stop-color="' + bodyLo + '"/>' +
    '<stop offset="1" stop-color="' + cr.dark + '"/>' +
    '</linearGradient>' +
    '<linearGradient id="' + uid + 't" x1="0" y1="0" x2=".8" y2="1">' +
    '<stop offset="0" stop-color="' + bodyHi + '"/>' +
    '<stop offset=".42" stop-color="' + bodyMid + '"/>' +
    '<stop offset="1" stop-color="' + cr.body + '"/>' +
    '</linearGradient>' +
    '<linearGradient id="' + uid + 'sh" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#ffffff" stop-opacity="0"/>' +
    '<stop offset=".34" stop-color="#ffffff" stop-opacity=".06"/>' +
    '<stop offset=".44" stop-color="#ffffff" stop-opacity=".28"/>' +
    '<stop offset=".5" stop-color="#ffffff" stop-opacity=".05"/>' +
    '<stop offset=".72" stop-color="#ffffff" stop-opacity="0"/>' +
    '<stop offset=".84" stop-color="#ffffff" stop-opacity=".12"/>' +
    '<stop offset="1" stop-color="#ffffff" stop-opacity="0"/>' +
    '</linearGradient>' +
    '<linearGradient id="' + uid + 'ao" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset=".5" stop-color="#000000" stop-opacity="0"/>' +
    '<stop offset="1" stop-color="#000000" stop-opacity=".5"/>' +
    '</linearGradient>' +
    '<radialGradient id="' + uid + 'g" cx=".5" cy=".5" r=".5">' +
    '<stop offset="0" stop-color="' + cr.glow + '" stop-opacity=".7"/>' +
    '<stop offset=".55" stop-color="' + cr.glow + '" stop-opacity=".22"/>' +
    '<stop offset="1" stop-color="' + cr.glow + '" stop-opacity="0"/>' +
    '</radialGradient>' +
    '<radialGradient id="' + uid + 'gnd" cx=".5" cy=".5" r=".5">' +
    '<stop offset="0" stop-color="#000000" stop-opacity=".6"/>' +
    '<stop offset=".6" stop-color="#000000" stop-opacity=".28"/>' +
    '<stop offset="1" stop-color="#000000" stop-opacity="0"/>' +
    '</radialGradient>' +
    '<radialGradient id="' + uid + 'r" cx=".42" cy=".36" r=".7">' +
    '<stop offset="0" stop-color="' + mixColor(cr.dark, cr.glow, 0.3) + '"/>' +
    '<stop offset=".55" stop-color="' + cr.dark + '"/>' +
    '<stop offset="1" stop-color="#000000"/>' +
    '</radialGradient>' +
    (carbon ? '<pattern id="' + uid + 'cb" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">' +
      '<rect width="4" height="4" fill="#ffffff" opacity=".14"/>' +
      '<rect x="4" y="4" width="4" height="4" fill="#ffffff" opacity=".14"/>' +
      '<rect x="4" y="0" width="4" height="4" fill="#000000" opacity=".3"/>' +
      '<rect x="0" y="4" width="4" height="4" fill="#000000" opacity=".3"/>' +
      '</pattern>' : '') +
    '<clipPath id="' + topClip + '"><path d="' + topPath + '"/></clipPath>' +
    '<clipPath id="' + leftClip + '"><path d="' + leftPath + '"/></clipPath>' +
    '<clipPath id="' + rightClip + '"><path d="' + rightPath + '"/></clipPath>' +
    '</defs>' +
    '<ellipse cx="110" cy="166" rx="102" ry="24" fill="url(#' + uid + 'g)"/>' +
    '<ellipse cx="110" cy="166" rx="86" ry="16" fill="url(#' + uid + 'gnd)"/>' +
    '<path d="' + topPath + '" fill="url(#' + uid + 't)"/>' +
    (carbon ? '<path d="' + topPath + '" fill="url(#' + uid + 'cb)"/>' : '') +
    '<path d="' + topPath + '" fill="none" stroke="' + trimLo + '" stroke-width="2"/>' +
    '<path d="M52 60 L110 32 L168 60 L110 88 Z" fill="#000000" opacity=".22"/>' +
    '<path d="M52 60 L110 32 L168 60 L110 88 Z" fill="none" stroke="' + cr.trim + '" stroke-width="1.2" opacity=".5"/>' +
    '<path d="M60 60 L110 36.5 L160 60" fill="none" stroke="' + trimHi + '" stroke-width="1" opacity=".35"/>' +
    '<rect x="82" y="48" width="56" height="16" rx="8" fill="#000000" opacity=".4"/>' +
    '<rect x="78" y="47" width="64" height="20" rx="10" fill="' + cr.dark + '" opacity=".65" stroke="' + trimLo + '" stroke-width="1"/>' +
    '<rect x="83" y="43" width="54" height="16" rx="8" fill="url(#' + uid + 'm)" stroke="' + steelDark + '" stroke-width="1.1"/>' +
    '<rect x="89" y="47" width="42" height="8" rx="4" fill="url(#' + uid + 'r)" stroke="#000000" stroke-opacity=".4" stroke-width=".8"/>' +
    '<path d="M88 45.5 H132" stroke="#ffffff" stroke-width="1.6" opacity=".8" stroke-linecap="round"/>' +
    '<circle cx="88" cy="51" r="2.2" fill="url(#' + uid + 'm)" stroke="' + steelDark + '" stroke-width=".6"/>' +
    '<circle cx="132" cy="51" r="2.2" fill="url(#' + uid + 'm)" stroke="' + steelDark + '" stroke-width=".6"/>' +
    '<circle cx="110" cy="78" r="8.5" fill="url(#' + uid + 'm)" stroke="' + steelDark + '" stroke-width=".8"/>' +
    '<circle cx="110" cy="78" r="5.6" fill="url(#' + uid + 'r)"/>' +
    '<circle cx="110" cy="78" r="2.6" fill="' + cr.glow + '"/>' +
    '<circle cx="110" cy="78" r="2.6" fill="none" stroke="' + trimHi + '" stroke-width=".7" opacity=".8"/>' +
    '<path d="' + leftPath + '" fill="url(#' + uid + 'f)"/>' +
    '<path d="' + rightPath + '" fill="url(#' + uid + 's)"/>' +
    (carbon ? '<path d="' + leftPath + '" fill="url(#' + uid + 'cb)"/><path d="' + rightPath + '" fill="url(#' + uid + 'cb)"/>' : '') +
    '<g clip-path="url(#' + leftClip + ')"><rect x="0" y="90" width="220" height="100" fill="url(#' + uid + 'ao)"/></g>' +
    '<g clip-path="url(#' + rightClip + ')"><rect x="0" y="90" width="220" height="100" fill="url(#' + uid + 'ao)" opacity=".8"/></g>' +
    '<g clip-path="url(#' + topClip + ')"><rect width="220" height="190" fill="url(#' + uid + 'sh)" opacity=".9"/><path d="M66 28 L92 22 L152 64 L126 70 Z" fill="#ffffff" opacity=".22"/></g>' +
    '<g clip-path="url(#' + leftClip + ')"><rect width="220" height="190" fill="url(#' + uid + 'sh)" opacity=".55"/></g>' +
    '<g clip-path="url(#' + rightClip + ')"><rect width="220" height="190" fill="url(#' + uid + 'sh)" opacity=".35"/></g>' +
    '<path d="M26 80 L110 119 L194 80 L194 86 L110 125 L26 86 Z" fill="#000000" opacity=".5"/>' +
    '<path d="M26 80 L110 119 L194 80" fill="none" stroke="' + trimHi + '" stroke-width="1.4" opacity=".6"/>' +
    '<path d="M26 86 L110 125 L194 86" fill="none" stroke="#000000" stroke-opacity=".55" stroke-width="1.4"/>' +
    rib(34, 91, 136) +
    rib(101, 128, 167) +
    rib(134, 115, 160) +
    rib(172, 97, 143) +
    '<path d="M26 60 L42 67.4 L42 86 L26 80 Z" fill="url(#' + uid + 'm)" stroke="' + steelDark + '" stroke-width=".8"/>' +
    '<path d="M27.5 62.5 L40 68.4" stroke="#ffffff" stroke-width="1.1" opacity=".7" stroke-linecap="round"/>' +
    '<path d="M194 60 L178 67.4 L178 86 L194 80 Z" fill="url(#' + uid + 'm)" stroke="' + steelDark + '" stroke-width=".8"/>' +
    '<path d="M192.5 62.5 L180 68.4" stroke="#ffffff" stroke-width="1.1" opacity=".6" stroke-linecap="round"/>' +
    '<path d="M26 139 L26 126 L40 132.5 L40 145.5 Z" fill="url(#' + uid + 'm)" stroke="' + steelDark + '" stroke-width=".8"/>' +
    '<path d="M194 139 L194 126 L180 132.5 L180 145.5 Z" fill="url(#' + uid + 'm)" stroke="' + steelDark + '" stroke-width=".8"/>' +
    '<path d="M104 96.5 L110 99 L110 150 L104 147.3 Z" fill="url(#' + uid + 'm)" stroke="' + steelDark + '" stroke-width=".7"/>' +
    '<path d="M116 96.5 L110 99 L110 150 L116 147.3 Z" fill="url(#' + uid + 'm)" stroke="' + steelDark + '" stroke-width=".7"/>' +
    latch(40, 86.5, 24.9) +
    latch(94, 111.5, 24.9) +
    latch(152, 99.5, -24.9) +
    '<g transform="translate(67 133)">' +
    '<circle r="23" fill="url(#' + uid + 'g)" opacity=".8"/>' +
    '<circle r="19" fill="url(#' + uid + 'm)" stroke="' + steelDark + '" stroke-width="1"/>' +
    '<circle r="15.5" fill="url(#' + uid + 'r)"/>' +
    '<circle r="15.5" fill="none" stroke="' + cr.glow + '" stroke-width="1.4" opacity=".9"/>' +
    '<circle r="12.5" fill="none" stroke="' + cr.trim + '" stroke-width="1.1" opacity=".5" stroke-dasharray="2.5 3"/>' +
    '<g transform="translate(1.1 1.7)" opacity=".55">' + caseEmblem(cr.emblem, '#000000', '#000000') + '</g>' +
    '<g transform="scale(.58)">' + caseEmblem(cr.emblem, emblemColor, cr.dark) + '</g>' +
    '<path d="M-13.4 -13.4 A19 19 0 0 1 13.4 -13.4" fill="none" stroke="#ffffff" stroke-width="1.8" opacity=".65" stroke-linecap="round"/>' +
    '</g>' +
    '<g transform="translate(152 141)">' +
    '<circle r="14" fill="url(#' + uid + 'g)" opacity=".6"/>' +
    '<circle r="11" fill="url(#' + uid + 'm)" stroke="' + steelDark + '" stroke-width=".8"/>' +
    '<circle r="8.2" fill="url(#' + uid + 'r)"/>' +
    '<circle r="8.2" fill="none" stroke="' + cr.glow + '" stroke-width="1.1" opacity=".85"/>' +
    '<circle r="3.4" fill="' + cr.glow + '"/>' +
    '<circle cx="-1" cy="-1" r="1.2" fill="#ffffff" opacity=".8"/>' +
    '<path d="M-11 0 H-14 M11 0 H14 M0 -11 V-14 M0 11 V14" stroke="' + cr.trim + '" stroke-width="1.4" opacity=".7" stroke-linecap="round"/>' +
    '</g>' +
    '<path d="M26 60 L110 99 L194 60" fill="none" stroke="#ffffff" stroke-width="1.6" opacity=".5" stroke-linejoin="round"/>' +
    '<path d="M110 99 L110 174" fill="none" stroke="#ffffff" stroke-width="1.2" opacity=".4"/>' +
    '<path d="M28 62 L106 98" fill="none" stroke="' + trimHi + '" stroke-width="1" opacity=".5"/>' +
    '<path d="M112 99 L192 62" fill="none" stroke="' + cr.trim + '" stroke-width="1" opacity=".45"/>' +
    '<path d="M30 141 L106 177 L190 141" fill="none" stroke="' + cr.trim + '" stroke-width="1" opacity=".25"/>' +
    spark(150, 36, 0.7, 0.9) +
    spark(186, 76, 0.45, 0.7) +
    spark(34, 104, 0.5, 0.75) +
    spark(120, 30, 0.45, 0.8) +
    '</svg>';
}

function caseCrateArt(caseDef) {
  const src = CASE_IMAGES[caseDef.id];
  if (!src) return fallbackCaseCrateArt(caseDef);
  return '<img class="crate-svg crate-img" src="' + esc(src) + '" data-case-id="' + esc(caseDef.id) + '" alt="" aria-hidden="true" decoding="async" draggable="false" referrerpolicy="no-referrer">';
}

function wheelNeedleSvg() {
  return '<svg class="wheel-needle-svg" viewBox="0 0 320 320" aria-hidden="true" focusable="false">' +
    '<defs>' +
    '<linearGradient id="wheelNeedleGrad" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0" stop-color="#fff3f8"/>' +
    '<stop offset=".5" stop-color="#ff5fa2"/>' +
    '<stop offset="1" stop-color="#c2185b"/>' +
    '</linearGradient>' +
    '</defs>' +
    '<rect x="152" y="4" width="16" height="32" rx="7" fill="#ffd7e8" stroke="#5c1035" stroke-width="3"/>' +
    '<path d="M160 62 L184 24 Q186 10 174 10 H146 Q134 10 136 24 Z" fill="url(#wheelNeedleGrad)" stroke="#5c1035" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M160 54 L174 28 H146 Z" fill="#ffffff" opacity=".38"/>' +
    '<circle cx="160" cy="18" r="4.5" fill="#ffffff" opacity=".85"/>' +
    '</svg>';
}

function byId(id) {
  return document.getElementById(id);
}

function clampNumber(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function formatMoney(value) {
  const n = Math.round(Number(value) || 0);
  return n.toLocaleString('ru-RU') + ' ₽';
}

function formatChance(value) {
  const n = Number(value) || 0;
  const digits = n >= 10 ? (Math.abs(n - Math.round(n)) > 0.0001 ? 1 : 0) : n >= 1 ? 2 : 3;
  return n.toLocaleString('ru-RU', { maximumFractionDigits: digits, minimumFractionDigits: 0 });
}

function rarityLabel(rarity) {
  const r = RARITIES[rarity] || RARITIES.consumer;
  return r.label;
}

function rarityFullLabel(rarity) {
  const r = RARITIES[rarity] || RARITIES.consumer;
  return r.fullLabel || r.label;
}

function rarityColor(rarity) {
  const r = RARITIES[rarity] || RARITIES.consumer;
  return r.color;
}

function makeUid() {
  return 'it_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
}

function reduceMotion() {
  return typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function pickWeighted(pool) {
  const total = pool.reduce(function (sum, entry) { return sum + entry.weight; }, 0);
  let roll = Math.random() * total;
  for (let i = 0; i < pool.length; i += 1) {
    roll -= pool[i].weight;
    if (roll <= 0) return pool[i].item;
  }
  return pool[pool.length - 1].item;
}

const CASE_POOLS = Object.create(null);

CASES.forEach(function (c) {
  let total = 0;
  const items = c.pool.map(function (entry) {
    const item = ITEM_MAP[entry[0]];
    const weight = entry[1];
    total += weight;
    return { item: item, weight: weight, baseWeight: weight, chance: 0 };
  });
  items.forEach(function (entry) { entry.chance = total > 0 ? (entry.weight / total) * 100 : 0; });
  CASE_POOLS[c.id] = { items: items, total: total };
});

const ITEM_CASE_MAP = Object.create(null);

CASES.forEach(function (c) {
  c.pool.forEach(function (entry) {
    if (!ITEM_CASE_MAP[entry[0]]) ITEM_CASE_MAP[entry[0]] = c.id;
  });
});

const CONTRACT_POOL = ITEMS.filter(function (item) { return !!ITEM_CASE_MAP[item.id]; });

const LIVE_TIER_POOLS = { classified: [], covert: [], gold: [] };

const LIVE_SEEN = Object.create(null);

CASES.forEach(function (c) {
  CASE_POOLS[c.id].items.forEach(function (entry) {
    const item = entry.item;
    if (!LIVE_TIER_POOLS[item.rarity] || LIVE_SEEN[item.id]) return;
    LIVE_SEEN[item.id] = true;
    LIVE_TIER_POOLS[item.rarity].push(item);
  });
});
