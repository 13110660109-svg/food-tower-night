/* =========================================================
   美食塔 · Food Tower
   A tiny, dependency-free stacked match-3 game.
   ========================================================= */
(() => {
  "use strict";

  /* ---------------------------------------------------------
     Data
     --------------------------------------------------------- */
  const iconMarkup = (type) =>
    `<img class="icon-img" src="icons/${type.file}.png" alt="" draggable="false">`;

  // 180 icons across five themes: food, fantasy, adventure, furniture, home.
  // `dark: true` uses the original white drawing on a black tile; light tiles
  // flip it to black with a CSS invert.
  const TYPES = [
    { file: "apple", name: "苹果" },
    { file: "banana", name: "香蕉", dark: true },
    { file: "strawberry", name: "草莓" },
    { file: "cherry", name: "樱桃", dark: true },
    { file: "watermelon", name: "西瓜" },
    { file: "grape", name: "葡萄", dark: true },
    { file: "burger", name: "汉堡" },
    { file: "pizza", name: "披萨", dark: true },
    { file: "fries", name: "薯条" },
    { file: "hotdog", name: "热狗", dark: true },
    { file: "taco", name: "塔可" },
    { file: "drumstick", name: "鸡腿", dark: true },
    { file: "sushi", name: "寿司" },
    { file: "onigiri", name: "饭团", dark: true },
    { file: "ramen", name: "拉面" },
    { file: "dumpling", name: "饺子", dark: true },
    { file: "bao", name: "包子" },
    { file: "fried-egg", name: "煎蛋", dark: true },
    { file: "cupcake", name: "纸杯蛋糕" },
    { file: "donut", name: "甜甜圈", dark: true },
    { file: "icecream", name: "冰淇淋" },
    { file: "cake", name: "蛋糕", dark: true },
    { file: "croissant", name: "可颂" },
    { file: "lollipop", name: "棒棒糖", dark: true },
    { file: "coffee", name: "咖啡" },
    { file: "bubble-tea", name: "珍珠奶茶", dark: true },
    { file: "milk", name: "牛奶" },
    { file: "bread", name: "面包", dark: true },
    { file: "cheese", name: "芝士" },
    { file: "pretzel", name: "椒盐卷饼", dark: true },
    { file: "pineapple", name: "菠萝" },
    { file: "avocado", name: "牛油果", dark: true },
    { file: "carrot", name: "胡萝卜" },
    { file: "corn", name: "玉米", dark: true },
    { file: "chili", name: "辣椒" },
    { file: "mushroom", name: "蘑菇", dark: true },
    { file: "peach", name: "桃子" },
    { file: "lemon", name: "柠檬", dark: true },
    { file: "coconut-drink", name: "椰子饮" },
    { file: "eggplant", name: "茄子", dark: true },
    { file: "tomato", name: "番茄" },
    { file: "broccoli", name: "西兰花", dark: true },
    { file: "steak", name: "牛排" },
    { file: "skewer", name: "烤串", dark: true },
    { file: "sandwich", name: "三明治" },
    { file: "pancakes", name: "松饼", dark: true },
    { file: "waffle", name: "华夫饼" },
    { file: "popcorn", name: "爆米花", dark: true },
    { file: "shrimp", name: "虾" },
    { file: "fish", name: "鱼", dark: true },
    { file: "crab", name: "螃蟹" },
    { file: "pot", name: "汤锅", dark: true },
    { file: "dango", name: "团子" },
    { file: "bento", name: "便当", dark: true },
    { file: "chocolate", name: "巧克力" },
    { file: "cookie", name: "曲奇", dark: true },
    { file: "pudding", name: "布丁" },
    { file: "macaron", name: "马卡龙", dark: true },
    { file: "teapot", name: "茶壶" },
    { file: "soda", name: "汽水", dark: true }
  ];

  const THEMES = [
    { id: "food", label: "美食" },
    { id: "fantasy", label: "奇幻" },
    { id: "adventure", label: "冒险" },
    { id: "furniture", label: "家居" },
    { id: "home", label: "厨房" },
  ];

  // Extra icon sets extracted from the four supplied sheets.
  const EXTRA_TYPES = [
    { file: "fantasy-01", name: "钻石" },
    { file: "fantasy-02", name: "水晶" },
    { file: "fantasy-03", name: "宝石" },
    { file: "fantasy-04", name: "水滴宝石" },
    { file: "fantasy-05", name: "祖母绿" },
    { file: "fantasy-06", name: "月亮" },
    { file: "fantasy-07", name: "魔杖" },
    { file: "fantasy-08", name: "女巫帽" },
    { file: "fantasy-09", name: "魔法书" },
    { file: "fantasy-10", name: "药水" },
    { file: "fantasy-11", name: "水晶球" },
    { file: "fantasy-12", name: "坩埚" },
    { file: "fantasy-13", name: "小龙" },
    { file: "fantasy-14", name: "独角兽" },
    { file: "fantasy-15", name: "猫头鹰" },
    { file: "fantasy-16", name: "史莱姆" },
    { file: "fantasy-17", name: "蝙蝠" },
    { file: "fantasy-18", name: "小幽灵" },
    { file: "fantasy-19", name: "太阳" },
    { file: "fantasy-20", name: "流星" },
    { file: "fantasy-21", name: "闪电" },
    { file: "fantasy-22", name: "火焰" },
    { file: "fantasy-23", name: "雪花" },
    { file: "fantasy-24", name: "风" },
    { file: "fantasy-25", name: "沙漏" },
    { file: "fantasy-26", name: "指南针" },
    { file: "fantasy-27", name: "羽毛" },
    { file: "fantasy-28", name: "蜡烛" },
    { file: "fantasy-29", name: "骷髅" },
    { file: "fantasy-30", name: "眼睛" },
    { file: "adventure-01", name: "长剑" },
    { file: "adventure-02", name: "盾牌" },
    { file: "adventure-03", name: "弓箭" },
    { file: "adventure-04", name: "战斧" },
    { file: "adventure-05", name: "头盔" },
    { file: "adventure-06", name: "铁手套" },
    { file: "adventure-07", name: "王冠" },
    { file: "adventure-08", name: "宝箱" },
    { file: "adventure-09", name: "金币" },
    { file: "adventure-10", name: "钥匙" },
    { file: "adventure-11", name: "锁" },
    { file: "adventure-12", name: "戒指" },
    { file: "adventure-13", name: "地图" },
    { file: "adventure-14", name: "提灯" },
    { file: "adventure-15", name: "营火" },
    { file: "adventure-16", name: "背包" },
    { file: "adventure-17", name: "靴子" },
    { file: "adventure-18", name: "船锚" },
    { file: "adventure-19", name: "城堡" },
    { file: "adventure-20", name: "松树" },
    { file: "adventure-21", name: "蛛网" },
    { file: "adventure-22", name: "山峰" },
    { file: "adventure-23", name: "木桶" },
    { file: "adventure-24", name: "炸弹" },
    { file: "adventure-25", name: "竖琴" },
    { file: "adventure-26", name: "号角" },
    { file: "adventure-27", name: "铃铛" },
    { file: "adventure-28", name: "骰子" },
    { file: "adventure-29", name: "奖杯" },
    { file: "adventure-30", name: "旗帜" },
    { file: "furniture-01", name: "沙发" },
    { file: "furniture-02", name: "单人椅" },
    { file: "furniture-03", name: "床" },
    { file: "furniture-04", name: "椅子" },
    { file: "furniture-05", name: "衣柜" },
    { file: "furniture-06", name: "书架" },
    { file: "furniture-07", name: "台灯" },
    { file: "furniture-08", name: "落地灯" },
    { file: "furniture-09", name: "挂钟" },
    { file: "furniture-10", name: "盆栽" },
    { file: "furniture-11", name: "挂画" },
    { file: "furniture-12", name: "窗帘" },
    { file: "furniture-13", name: "电视" },
    { file: "furniture-14", name: "风扇" },
    { file: "furniture-15", name: "空调" },
    { file: "furniture-16", name: "洗衣机" },
    { file: "furniture-17", name: "吸尘器" },
    { file: "furniture-18", name: "冰箱" },
    { file: "furniture-19", name: "枕头" },
    { file: "furniture-20", name: "被子" },
    { file: "furniture-21", name: "闹钟" },
    { file: "furniture-22", name: "拖鞋" },
    { file: "furniture-23", name: "衣架" },
    { file: "furniture-24", name: "镜子" },
    { file: "furniture-25", name: "书桌" },
    { file: "furniture-26", name: "笔记本电脑" },
    { file: "furniture-27", name: "剪刀" },
    { file: "furniture-28", name: "雨伞" },
    { file: "furniture-29", name: "钥匙" },
    { file: "furniture-30", name: "垃圾桶" },
    { file: "home-01", name: "煎锅" },
    { file: "home-02", name: "水壶" },
    { file: "home-03", name: "微波炉" },
    { file: "home-04", name: "烤面包机" },
    { file: "home-05", name: "电饭煲" },
    { file: "home-06", name: "搅拌机" },
    { file: "home-07", name: "咖啡杯" },
    { file: "home-08", name: "餐盘" },
    { file: "home-09", name: "汤碗" },
    { file: "home-10", name: "水壶壶" },
    { file: "home-11", name: "水杯" },
    { file: "home-12", name: "筷子" },
    { file: "home-13", name: "浴缸" },
    { file: "home-14", name: "花洒" },
    { file: "home-15", name: "马桶" },
    { file: "home-16", name: "洗手池" },
    { file: "home-17", name: "牙刷" },
    { file: "home-18", name: "香皂" },
    { file: "home-19", name: "毛巾" },
    { file: "home-20", name: "熨斗" },
    { file: "home-21", name: "扫帚" },
    { file: "home-22", name: "拖把" },
    { file: "home-23", name: "喷壶" },
    { file: "home-24", name: "海绵" },
    { file: "home-25", name: "卷纸" },
    { file: "home-26", name: "吹风机" },
    { file: "home-27", name: "发梳" },
    { file: "home-28", name: "手电筒" },
    { file: "home-29", name: "扳手" },
    { file: "home-30", name: "线轴" },
  ];
  TYPES.push(...EXTRA_TYPES.map((type, index) => ({ ...type, dark: index % 2 === 1 })));

  function typeTheme(type) {
    if (type.file.startsWith("fantasy-")) return "fantasy";
    if (type.file.startsWith("adventure-")) return "adventure";
    if (type.file.startsWith("furniture-")) return "furniture";
    if (type.file.startsWith("home-")) return "home";
    return "food";
  }

  /* ---------------------------------------------------------
     Planet meta / permanent progression
     --------------------------------------------------------- */
  const META_KEY = "qtan-planet-meta-v1";
  const PLANET_STAGES = [
    { name: "初生星核", desc: "在黑暗里凝成的第一颗星。收集星尘，让地壳逐渐稳定。", cost: 0 },
    { name: "冷却地壳", desc: "表面渐渐稳定，起伏的山脉在光下显现。下一步：寻找第一滴水。", cost: 160 },
    { name: "原始海洋", desc: "低洼处积起海洋，白色浪带在黑色大陆间流动。下一步：形成大气。", cost: 340 },
    { name: "厚重大气", desc: "一层白色大气包住行星，昼夜温差开始收敛。下一步：播撒生命。", cost: 620 },
    { name: "宜居行星", desc: "海洋、大气与微小生命同时存在，行星终于亮起来了。", cost: 1100 }
  ];
  const RELICS = [
    { id: "ember", file: "chili", name: "余烬辣椒", desc: "每次三消固定 +35 分。", kind: "flat", value: 35 },
    { id: "tide", file: "fish", name: "潮汐鱼", desc: "连击达到 3 后，本次三消 ×1.15。", kind: "combo", value: 0.15 },
    { id: "core", file: "fantasy-01", name: "星核钻石", desc: "所有三消得分 ×1.12。", kind: "gem", value: 0.12 },
    { id: "crown", file: "adventure-07", name: "空位王冠", desc: "收集盘每空 1 格，三消 +12 分。", kind: "empty", value: 12 },
    { id: "hourglass", file: "fantasy-25", name: "冷却沙漏", desc: "本关用时不足 150 秒时，三消 ×1.15。", kind: "time", value: 0.15 },
    { id: "mycelium", file: "mushroom", name: "菌毯", desc: "三消中每高一层，额外 +6 分。", kind: "layer", value: 6 },
    { id: "compass", file: "fantasy-26", name: "星盘", desc: "本关步数越少，每次三消额外 +2 分/步差。", kind: "steps", value: 2 },
    { id: "coffee", file: "coffee", name: "浓缩咖啡", desc: "每次三消固定 +22 分。", kind: "flat", value: 22 }
  ];
  const DEFAULT_META = {
    stardust: 0,
    coins: 0,
    stage: 0,
    planetSeed: 0,
    introSeen: false,
    clears: 0,
    upgrades: { tray: 0, undo: 0, lens: 0 },
    owned: [],
    equipped: []
  };

  /* ---------------------------------------------------------
     Save engine
     One payload is written to four places at once:
       ① localStorage 主键  ② localStorage 备份键  ③ Cookie  ④ 内存
     If the system wipes any of them (QQ / WeChat 内置浏览器很常见),
     the newest healthy copy is promoted and every channel is healed.
     --------------------------------------------------------- */
  const SAVE_KEY = "qtan-save-v3";
  const SAVE_MIRROR_KEY = "qtan-save-v3.bak";
  const SAVE_COOKIE = "qtan_save";
  const SAVE_VERSION = 3;
  const SAVE_BUILD = "20261211";

  function saveHash(text) {
    let hash = 0x811c9dc5;
    for (let index = 0; index < text.length; index += 1) {
      hash ^= text.charCodeAt(index);
      hash = Math.imul(hash, 0x01000193);
    }
    return (hash >>> 0).toString(36);
  }

  function parseSavePayload(raw) {
    if (typeof raw !== "string" || !raw) return null;
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      return { corrupt: true, raw };
    }
    if (parsed && typeof parsed === "object" && Object.prototype.hasOwnProperty.call(parsed, "d")) {
      if (parsed.s && parsed.s !== saveHash(JSON.stringify(parsed.d))) return { corrupt: true, raw };
      return { data: parsed.d, stamp: Number(parsed.t) || 0, version: Number(parsed.v) || 0, raw };
    }
    return { data: parsed, stamp: 0, version: 1, raw, legacy: true };
  }

  const SaveStore = (() => {
    const ctx = {
      local: false,
      cookie: false,
      wroteAt: 0,
      source: "内存",
      restoredFrom: "",
      corrupt: 0,
      migrated: false
    };
    let data = { meta: null, best: 0, sound: true };
    let stamp = 0;

    const readLocal = (key) => {
      try { return localStorage.getItem(key); } catch (err) { return null; }
    };
    const writeLocal = (key, value) => {
      try {
        localStorage.setItem(key, value);
        if (readLocal(key) === value) ctx.local = true;
        return true;
      } catch (err) { return false; }
    };
    const dropLocal = (key) => {
      try { localStorage.removeItem(key); } catch (err) { /* ignore */ }
    };
    const readCookie = () => {
      try {
        const jar = String(document.cookie || "").split(";");
        for (const entry of jar) {
          const piece = entry.replace(/^\s+/, "");
          const cut = piece.indexOf("=");
          if (cut < 0) continue;
          if (piece.slice(0, cut) === SAVE_COOKIE) return decodeURIComponent(piece.slice(cut + 1));
        }
      } catch (err) { /* ignore */ }
      return null;
    };
    const writeCookie = (value) => {
      try {
        const encoded = encodeURIComponent(value);
        if (encoded.length > 3500) return false;
        const secure = location.protocol === "https:" ? "; Secure" : "";
        document.cookie = `${SAVE_COOKIE}=${encoded}; path=/; max-age=${730 * 86400}; SameSite=Lax${secure}`;
        if (readCookie() === null) return false;
        ctx.cookie = true;
        return true;
      } catch (err) { return false; }
    };

    const normalize = (incoming) => {
      if (!incoming || typeof incoming !== "object") return null;
      const meta = incoming.meta && typeof incoming.meta === "object"
        ? incoming.meta
        : (incoming.stardust !== undefined || incoming.stage !== undefined ? incoming : null);
      return {
        meta,
        best: Math.max(0, Math.round(Number(incoming.best) || 0)),
        sound: incoming.sound !== false
      };
    };

    const adopt = (parsed, source) => {
      const next = normalize(parsed.data);
      if (!next) return false;
      data = next;
      stamp = parsed.stamp || 0;
      ctx.source = source;
      return true;
    };

    const flush = () => {
      const now = Date.now();
      const payload = JSON.stringify({ v: SAVE_VERSION, t: now, d: data, s: saveHash(JSON.stringify(data)) });
      writeLocal(SAVE_KEY, payload);
      writeLocal(SAVE_MIRROR_KEY, payload);
      writeCookie(payload);
      stamp = now;
      ctx.wroteAt = now;
      return payload;
    };

    const probe = () => {
      try {
        localStorage.setItem("qtan.probe", "1");
        ctx.local = localStorage.getItem("qtan.probe") === "1";
        localStorage.removeItem("qtan.probe");
      } catch (err) { ctx.local = false; }
      try {
        document.cookie = "qtan_probe=1; path=/; max-age=60; SameSite=Lax";
        ctx.cookie = String(document.cookie || "").indexOf("qtan_probe=") >= 0;
      } catch (err) { ctx.cookie = false; }
    };

    const load = () => {
      probe();
      const sources = [
        ["本地存储", parseSavePayload(readLocal(SAVE_KEY))],
        ["备份位", parseSavePayload(readLocal(SAVE_MIRROR_KEY))],
        ["Cookie", parseSavePayload(readCookie())]
      ];
      const usable = [];
      for (const [name, parsed] of sources) {
        if (!parsed) continue;
        if (parsed.corrupt) {
          ctx.corrupt += 1;
          try { localStorage.setItem(`${SAVE_KEY}.corrupt-${Date.now()}`, String(parsed.raw).slice(0, 4000)); } catch (err) { /* ignore */ }
          continue;
        }
        usable.push({ name, parsed });
      }
      if (usable.length) {
        usable.sort((left, right) => (right.parsed.stamp || 0) - (left.parsed.stamp || 0));
        const winner = usable[0];
        adopt(winner.parsed, winner.name);
        if (winner.name !== "本地存储") ctx.restoredFrom = winner.name;
        flush();
        return data;
      }
      const legacyMeta = parseSavePayload(readLocal(META_KEY));
      const legacyBest = parseSavePayload(readLocal("qtan-best"));
      const legacySound = parseSavePayload(readLocal("qtan-sound"));
      if (legacyMeta || legacyBest || legacySound) {
        data = {
          meta: legacyMeta && !legacyMeta.corrupt && legacyMeta.data && typeof legacyMeta.data === "object" ? legacyMeta.data : null,
          best: legacyBest && !legacyBest.corrupt ? Math.max(0, Math.round(Number(legacyBest.data) || 0)) : 0,
          sound: legacySound && !legacySound.corrupt ? legacySound.data !== false : true
        };
        ctx.migrated = Boolean(data.meta);
        flush();
      }
      return data;
    };

    const adoptExternal = (raw) => {
      const parsed = parseSavePayload(raw);
      if (!parsed || parsed.corrupt) return false;
      if ((parsed.stamp || 0) <= stamp) return false;
      return adopt(parsed, "另一个标签页");
    };

    const clear = () => {
      dropLocal(SAVE_KEY);
      dropLocal(SAVE_MIRROR_KEY);
      dropLocal(META_KEY);
      dropLocal("qtan-best");
      dropLocal("qtan-sound");
      try { document.cookie = `${SAVE_COOKIE}=; path=/; max-age=0; SameSite=Lax`; } catch (err) { /* ignore */ }
      data = { meta: null, best: 0, sound: true };
      stamp = 0;
      ctx.wroteAt = 0;
    };

    return {
      ctx,
      load,
      flush,
      clear,
      adoptExternal,
      get data() { return data; },
      set(field, value) {
        data[field] = value;
        flush();
      }
    };
  })();

  function sanitizeMeta(source) {
    const parsed = source && typeof source === "object" ? source : DEFAULT_META;
    return {
      stardust: Math.max(0, Math.round(Number(parsed.stardust) || 0)),
      coins: Math.max(0, Math.round(Number(parsed.coins) || 0)),
      stage: Math.min(4, Math.max(0, Math.round(Number(parsed.stage) || 0))),
      planetSeed: Math.max(0, Math.round(Number(parsed.planetSeed) || 0)),
      introSeen: Boolean(parsed.introSeen),
      clears: Math.max(0, Math.round(Number(parsed.clears) || 0)),
      upgrades: {
        tray: Math.min(2, Math.max(0, Number(parsed.upgrades && parsed.upgrades.tray) || 0)),
        undo: Math.min(2, Math.max(0, Number(parsed.upgrades && parsed.upgrades.undo) || 0)),
        lens: Math.min(2, Math.max(
          0,
          Number(parsed.upgrades && parsed.upgrades.lens) || Number(parsed.upgrades && parsed.upgrades.peek) || 0
        ))
      },
      owned: Array.isArray(parsed.owned) ? parsed.owned.filter((id) => RELICS.some((relic) => relic.id === id)) : [],
      equipped: Array.isArray(parsed.equipped)
        ? parsed.equipped.filter((id) => RELICS.some((relic) => relic.id === id)).slice(0, 3)
        : []
    };
  }

  function loadMeta() {
    const clean = sanitizeMeta(SaveStore.data.meta);
    SaveStore.data.meta = clean;
    return clean;
  }

  function saveMeta() {
    if (saveSuspended) return;
    SaveStore.set("meta", meta);
  }

  SaveStore.load();
  const restoredMeta = SaveStore.data.meta;
  let meta = loadMeta();
  let saveSuspended = false;
  if (!meta.planetSeed) {
    // 每份存档一颗自己的星球：同一个阶段，不同玩家看到的表面也不一样。
    meta.planetSeed = Math.floor(Math.random() * 99991) + 7;
    // 老存档缺这个字段就顺手补写；全新玩家等第一次真正保存时再落盘。
    if (restoredMeta) SaveStore.set("meta", meta);
  }

  function relicScore(matchedTiles, combo) {
    let flat = 0;
    let mult = 1;
    const maxLayer = matchedTiles.reduce((max, tile) => Math.max(max, tile.layer), 0);
    const elapsed = (performance.now() - state.levelStartTime) / 1000;
    const targetMoves = Math.max(12, Math.ceil((state.levelTileCount || 60) / 3) + 4);
    for (const id of meta.equipped) {
      const relic = RELICS.find((item) => item.id === id);
      if (!relic) continue;
      if (relic.kind === "flat") flat += relic.value;
      else if (relic.kind === "combo" && combo >= 3) mult += relic.value;
      else if (relic.kind === "gem") mult += relic.value;
      else if (relic.kind === "empty") flat += Math.max(0, state.traySize - state.tray.length) * relic.value;
      else if (relic.kind === "time" && elapsed < 150) mult += relic.value;
      else if (relic.kind === "layer") flat += (maxLayer + 1) * relic.value;
      else if (relic.kind === "steps") flat += Math.max(1, targetMoves - state.levelMoves) * relic.value;
    }
    return { flat, mult };
  }

  function planetScoreMult() {
    return 1 + meta.stage * 0.05;
  }


  const CFG = {
    tile: 76,
    step: 80,
    boardW: 668,
    boardH: 450,
    traySize: 7,
    layerMin: 6,
    layerMax: 9
  };

  const REVIVE_COST = 200;
  const COIN_TOOL_COST = { undo: 15, shuffle: 20 };

  const params = new URLSearchParams(location.search);
  const REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const rand = (a, b) => a + Math.random() * (b - a);
  const randInt = (a, b) => Math.floor(rand(a, b + 1));

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function storeGet(key, fallback) {
    if (key === "qtan-best") return Number.isFinite(SaveStore.data.best) ? SaveStore.data.best : fallback;
    if (key === "qtan-sound") return typeof SaveStore.data.sound === "boolean" ? SaveStore.data.sound : fallback;
    return fallback;
  }

  function storeSet(key, value) {
    if (key === "qtan-best") {
      SaveStore.set("best", Math.max(0, Math.round(Number(value) || 0)));
      return;
    }
    if (key === "qtan-sound") {
      SaveStore.set("sound", value !== false);
    }
  }

  const dom = {};
  const audio = {
    ctx: null,
    master: null,
    noiseBuffer: null,
    enabled: true,

    init() {
      if (this.ctx) {
        if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
        return;
      }
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return;
      try {
        this.ctx = new AudioCtor();
        if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
        const comp = this.ctx.createDynamicsCompressor();
        comp.threshold.value = -20;
        comp.knee.value = 18;
        comp.ratio.value = 4;
        comp.attack.value = 0.003;
        comp.release.value = 0.22;
        this.master = this.ctx.createGain();
        this.master.gain.value = 0.72;
        this.master.connect(comp);
        comp.connect(this.ctx.destination);

        const length = Math.floor(this.ctx.sampleRate * 0.45);
        const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < length; i += 1) data[i] = Math.random() * 2 - 1;
        this.noiseBuffer = buffer;
      } catch (err) {
        this.ctx = null;
      }
    },

    unlock() {
      this.init();
      if (!this.ctx || !this.enabled) return;
      const ctx = this.ctx;
      const startMusic = () => {
        if (!this.enabled) return;
        // A 1-sample silent buffer reliably unlocks Web Audio on iOS Safari.
        try {
          const buffer = ctx.createBuffer(1, 1, 22050);
          const source = ctx.createBufferSource();
          source.buffer = buffer;
          source.connect(ctx.destination);
          source.start(0);
        } catch (err) { /* ignore */ }
        music.start();
      };
      if (ctx.state === "suspended") {
        ctx.resume().then(startMusic).catch(() => {});
      } else {
        startMusic();
      }
    },

    tone(opts) {
      if (!this.ctx || !this.enabled) return;
      const {
        freq,
        endFreq,
        dur = 0.16,
        type = "sine",
        gain = 0.06,
        attack = 0.004,
        when = 0,
        pan = 0
      } = opts || {};
      const ctx = this.ctx;
      const t = ctx.currentTime + when;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      let tail = g;
      osc.type = type;
      osc.frequency.setValueAtTime(Math.max(20, freq), t);
      if (endFreq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t + dur * 0.92);
      }
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t + Math.min(attack, dur * 0.5));
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

      if (pan && ctx.createStereoPanner) {
        const p = ctx.createStereoPanner();
        p.pan.value = clamp(pan, -1, 1);
        tail.connect(p);
        p.connect(this.master);
      } else {
        tail.connect(this.master);
      }
      osc.connect(g);
      osc.start(t);
      osc.stop(t + dur + 0.04);
    },

    noise(opts = {}) {
      if (!this.ctx || !this.enabled || !this.noiseBuffer) return;
      const { dur = 0.2, gain = 0.025, from = 1200, to = 380, when = 0 } = opts;
      const ctx = this.ctx;
      const t = ctx.currentTime + when;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.Q.value = 1.1;
      filter.frequency.setValueAtTime(from, t);
      filter.frequency.exponentialRampToValueAtTime(Math.max(40, to), t + dur);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(gain, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(filter);
      filter.connect(g);
      g.connect(this.master);
      src.start(t);
      src.stop(t + dur + 0.03);
    },

    ui() {
      this.tone({ freq: 760, endFreq: 880, dur: 0.07, type: "sine", gain: 0.022 });
    },

    pick(typeIndex, combo = 0) {
      const type = TYPES[typeIndex] || TYPES[0];
      const theme = typeTheme(type);
      const themeBase = { food: 220, fantasy: 440, adventure: 130.81, furniture: 196, home: 523.25 };
      const pitchClass = (typeIndex * 7) % 12;
      const octave = Math.floor(typeIndex / 36) % 2;
      const cents = ((typeIndex * 29) % 13 - 6) * 2.2;
      const base = (themeBase[theme] || 220) * Math.pow(2, octave) * Math.pow(2, pitchClass / 12) * (1 + cents / 1200);
      const pan = ((typeIndex * 11) % 5 - 2) * 0.16;
      const variant = typeIndex % 3;
      const recipes = {
        food: [
          { type: "triangle", dur: 0.18, gain: 0.06, harm: 2, noise: 0.007 },
          { type: "sine", dur: 0.12, gain: 0.055, harm: 3, noise: 0 },
          { type: "triangle", dur: 0.09, gain: 0.065, harm: 0, noise: 0.012 }
        ],
        fantasy: [
          { type: "sine", dur: 0.5, gain: 0.036, harm: 2.01, noise: 0.003 },
          { type: "triangle", dur: 0.3, gain: 0.044, harm: 3, noise: 0 },
          { type: "sine", dur: 0.38, gain: 0.032, harm: 2.76, noise: 0.005 }
        ],
        adventure: [
          { type: "triangle", dur: 0.1, gain: 0.065, harm: 0, noise: 0.016 },
          { type: "sine", dur: 0.16, gain: 0.06, harm: 0, noise: 0.008, low: 0.5 },
          { type: "triangle", dur: 0.07, gain: 0.07, harm: 0, noise: 0.02 }
        ],
        furniture: [
          { type: "triangle", dur: 0.24, gain: 0.055, harm: 2, noise: 0.003 },
          { type: "sine", dur: 0.18, gain: 0.05, harm: 3, noise: 0 },
          { type: "triangle", dur: 0.12, gain: 0.055, harm: 0, noise: 0.007 }
        ],
        home: [
          { type: "sine", dur: 0.42, gain: 0.034, harm: 2.01, noise: 0.002 },
          { type: "sine", dur: 0.3, gain: 0.032, harm: 3.99, noise: 0 },
          { type: "triangle", dur: 0.25, gain: 0.04, harm: 2, noise: 0.004 }
        ]
      };
      const recipe = (recipes[theme] || recipes.food)[variant];
      const motifs = [[0], [0, 7], [0, 4], [0, 3, 7], [0, 5], [0, 12], [0, -5], [0, 2, 7]];
      const motif = motifs[(typeIndex * 3 + (combo || 0)) % motifs.length];
      const at = (semi) => base * Math.pow(2, semi / 12) * (recipe.low || 1);
      const stepDelay = recipe.dur * 0.3;

      motif.forEach((semi, i) => {
        const freq = at(semi);
        this.tone({
          freq,
          endFreq: freq * 1.006,
          dur: recipe.dur,
          type: recipe.type,
          gain: recipe.gain * (i === 0 ? 1 : 0.68),
          when: i * stepDelay,
          pan
        });
        if (recipe.harm) {
          this.tone({
            freq: freq * recipe.harm,
            endFreq: freq * recipe.harm * 1.004,
            dur: recipe.dur * 0.55,
            type: "sine",
            gain: recipe.gain * 0.22,
            when: i * stepDelay + 0.004,
            pan: -pan * 0.5
          });
        }
      });
      if (recipe.noise) {
        this.noise({ dur: 0.035, gain: recipe.noise, from: theme === "adventure" ? 1600 : 4600, to: theme === "adventure" ? 420 : 1800, when: 0.002 });
      }
      if (combo >= 3) {
        this.tone({ freq: at(7), endFreq: at(7) * 1.006, dur: recipe.dur * 0.7, type: recipe.type, gain: 0.014, when: 0.02, pan: -pan });
      }
    },

    drop() {
      this.tone({ freq: 660, endFreq: 920, dur: 0.1, type: "sine", gain: 0.028 });
    },

    match(combo = 1, typeIndex = 0) {
      const type = TYPES[typeIndex] || TYPES[0];
      const theme = typeTheme(type);
      const base = 261.63 * Math.pow(2, ((typeIndex * 5 + (combo - 1) * 2) % 12) / 12);
      let notes;
      if (theme === "fantasy") {
        notes = [base * 2, base * 3, base * 4, base * 6];
        notes.forEach((freq, i) => this.tone({ freq, endFreq: freq * 1.008, dur: 0.32, type: "sine", gain: 0.032 - i * 0.004, when: i * 0.055 }));
        this.noise({ dur: 0.22, gain: 0.008, from: 6200, to: 2800, when: 0.03 });
      } else if (theme === "adventure") {
        notes = [base * 0.75, base, base * 1.5, base * 2];
        notes.forEach((freq, i) => this.tone({ freq, endFreq: freq * 0.99, dur: 0.12, type: i === 0 ? "triangle" : "sine", gain: 0.038 - i * 0.005, when: i * 0.04 }));
        this.noise({ dur: 0.12, gain: 0.011, from: 1800, to: 520, when: 0.01 });
      } else if (theme === "furniture") {
        notes = [base, base * 1.5, base * 2, base * 2.5];
        notes.forEach((freq, i) => this.tone({ freq, endFreq: freq * 1.01, dur: 0.2, type: i === 0 ? "triangle" : "sine", gain: 0.038 - i * 0.005, when: i * 0.048 }));
      } else if (theme === "home") {
        notes = [base * 2, base * 3, base * 4, base * 5];
        notes.forEach((freq, i) => this.tone({ freq, endFreq: freq * 1.006, dur: 0.3, type: "sine", gain: 0.027 - i * 0.004, when: i * 0.06 }));
      } else {
        notes = [base, base * 1.25, base * 1.5, base * 2];
        notes.forEach((freq, i) => this.tone({ freq, endFreq: freq * 1.01, dur: 0.22, type: i === 0 ? "triangle" : "sine", gain: 0.042 - i * 0.006, when: i * 0.045 }));
        this.noise({ dur: 0.14, gain: 0.009, from: 4200, to: 1800, when: 0.02 });
      }
      this.tone({ freq: base * 3, endFreq: base * 3.4, dur: 0.16, type: "sine", gain: 0.014, when: 0.12 });
    },

    levelUp() {
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach((freq, i) => {
        this.tone({ freq, dur: 0.28, type: i === 0 ? "triangle" : "sine", gain: 0.045, when: i * 0.085 });
      });
      this.noise({ dur: 0.5, gain: 0.012, from: 3800, to: 1600, when: 0.05 });
    },

    fail() {
      [392, 349.23, 293.66, 220].forEach((freq, i) => {
        this.tone({ freq, endFreq: freq * 0.97, dur: 0.34, type: "sawtooth", gain: 0.025, when: i * 0.11 });
      });
      this.noise({ dur: 0.3, gain: 0.012, from: 700, to: 180, when: 0.18 });
    },

    undo() {
      this.tone({ freq: 620, endFreq: 320, dur: 0.18, type: "triangle", gain: 0.035 });
    },

    shuffle() {
      this.noise({ dur: 0.32, gain: 0.02, from: 600, to: 2400 });
      [880, 740, 988].forEach((freq, i) => {
        this.tone({ freq, dur: 0.13, type: "triangle", gain: 0.025, when: 0.08 + i * 0.07 });
      });
    },

    start() {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        this.tone({ freq, dur: 0.2, type: "triangle", gain: 0.04, when: i * 0.055 });
      });
    },

    boot() {
      this.tone({ freq: 110, endFreq: 82, dur: 0.8, type: "sine", gain: 0.032 });
      this.tone({ freq: 220, endFreq: 164, dur: 0.7, type: "triangle", gain: 0.012, when: 0.03 });
      this.noise({ dur: 0.4, gain: 0.008, from: 500, to: 180 });
    },

    typeTick() {
      this.tone({ freq: 1280, endFreq: 1180, dur: 0.026, type: "sine", gain: 0.007 });
    },

    introLine() {
      this.tone({ freq: 196, endFreq: 174, dur: 0.26, type: "sine", gain: 0.024 });
    },

    wipe() {
      this.noise({ dur: 0.52, gain: 0.019, from: 360, to: 2100 });
      this.tone({ freq: 160, endFreq: 300, dur: 0.5, type: "triangle", gain: 0.028 });
    }
  };

  /* ---------------------------------------------------------
     Original cozy background loop (procedural, no samples)
     --------------------------------------------------------- */
  const music = {
    running: false,
    timer: 0,
    nextTime: 0,
    bar: 0,
    gain: null,
    tempo: 64,
    notes: {
      C2: 65.41, D2: 73.42, E2: 82.41, F2: 87.31, G2: 98.0, A2: 110.0, B2: 123.47,
      C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.0, A3: 220.0, B3: 246.94,
      C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
      C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880.0
    },
    chords: [
      ["C3", "E3", "G3", "B3"],
      ["A2", "C3", "E3", "G3"],
      ["F2", "A2", "C3", "E3"],
      ["G2", "B2", "D3", "E3"],
      ["C3", "E3", "G3", "B3"],
      ["A2", "C3", "E3", "G3"],
      ["F2", "A2", "C3", "E3"],
      ["G2", "B2", "D3", "E3"]
    ],
    melody: [
      ["E5", "G5"], ["D5", "C5"], ["A4", "C5"], ["D5", "E5"],
      ["G5", "E5"], ["D5", "C5"], ["A4", "G4"], ["A4", "B4"]
    ],

    ensureGain() {
      if (!audio.ctx) return null;
      if (!this.gain) {
        this.gain = audio.ctx.createGain();
        this.gain.gain.value = 0.0001;
        this.gain.connect(audio.master);
      }
      return this.gain;
    },

    pluck(freq, when, dur = 1.1, vol = 0.032) {
      const ctx = audio.ctx;
      const out = this.ensureGain();
      if (!ctx || !out) return;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, when);
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(2200, when);
      filter.Q.value = 0.4;
      g.gain.setValueAtTime(0.0001, when);
      g.gain.linearRampToValueAtTime(vol, when + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
      osc.connect(filter);
      filter.connect(g);
      g.connect(out);
      osc.start(when);
      osc.stop(when + dur + 0.04);
    },

    pad(freq, when, dur = 3.8, vol = 0.011) {
      const ctx = audio.ctx;
      const out = this.ensureGain();
      if (!ctx || !out) return;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, when);
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(900, when);
      g.gain.setValueAtTime(0.0001, when);
      g.gain.linearRampToValueAtTime(vol, when + 0.7);
      g.gain.setValueAtTime(vol, when + dur - 0.5);
      g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
      osc.connect(filter);
      filter.connect(g);
      g.connect(out);
      osc.start(when);
      osc.stop(when + dur + 0.05);
    },

    bass(freq, when, dur = 2.9, vol = 0.026) {
      const ctx = audio.ctx;
      const out = this.ensureGain();
      if (!ctx || !out) return;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, when);
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(420, when);
      g.gain.setValueAtTime(0.0001, when);
      g.gain.linearRampToValueAtTime(vol, when + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
      osc.connect(filter);
      filter.connect(g);
      g.connect(out);
      osc.start(when);
      osc.stop(when + dur + 0.04);
    },

    bell(freq, when, vol = 0.018) {
      const ctx = audio.ctx;
      const out = this.ensureGain();
      if (!ctx || !out) return;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, when);
      g.gain.setValueAtTime(0.0001, when);
      g.gain.linearRampToValueAtTime(vol, when + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, when + 2.4);
      osc.connect(g);
      g.connect(out);
      osc.start(when);
      osc.stop(when + 2.45);
    },

    scheduleBar(when, index) {
      const chord = this.chords[index % this.chords.length].map((name) => this.notes[name]);
      const melody = this.melody[index % this.melody.length];
      const beat = 60 / this.tempo;
      const bar = beat * 4;

      // Very sparse: one pad, one bass every two bars, three arpeggio notes
      // and a melody only on even bars. The gaps are for icon SFX.
      this.pad(chord[0] * 2, when, bar * 1.15, 0.006);
      if (index % 2 === 0) this.bass(chord[0] / 2, when, bar * 1.8, 0.016);

      const pattern = [0, 2, 1];
      pattern.forEach((step, i) => {
        this.pluck(chord[step] * 2, when + i * beat * 1.35 + 0.03, 1.6, i === 0 ? 0.018 : 0.012);
      });

      if (index % 2 === 0) {
        this.bell(this.notes[melody[0]], when + beat * 2.6, 0.009);
      }
    },

    tick() {
      if (!this.running || !audio.ctx) return;
      const now = audio.ctx.currentTime;
      while (this.nextTime < now + 0.8) {
        this.scheduleBar(this.nextTime, this.bar);
        this.nextTime += (60 / this.tempo) * 4;
        this.bar = (this.bar + 1) % this.chords.length;
      }
      this.timer = window.setTimeout(() => this.tick(), 180);
    },

    start() {
      if (!audio.ctx || !audio.enabled || this.running) return;
      const out = this.ensureGain();
      if (!out) return;
      this.running = true;
      this.bar = 0;
      this.nextTime = audio.ctx.currentTime + 0.25;
      out.gain.cancelScheduledValues(audio.ctx.currentTime);
      out.gain.setValueAtTime(0.0001, audio.ctx.currentTime);
      out.gain.linearRampToValueAtTime(0.38, audio.ctx.currentTime + 1.6);
      this.tick();
    },

    stop() {
      this.running = false;
      clearTimeout(this.timer);
      if (this.gain && audio.ctx) {
        this.gain.gain.cancelScheduledValues(audio.ctx.currentTime);
        this.gain.gain.setValueAtTime(this.gain.gain.value, audio.ctx.currentTime);
        this.gain.gain.linearRampToValueAtTime(0.0001, audio.ctx.currentTime + 0.35);
      }
    }
  };

  /* ---------------------------------------------------------
     Opening pixel planet (procedural, no external assets)
     --------------------------------------------------------- */
  const planetEngine = {
    canvas: null,
    ctx: null,
    image: null,
    raf: 0,
    angle: 0.4,
    lastDraw: 0,
    palette: [
      [8, 8, 8],
      [34, 34, 34],
      [78, 78, 78],
      [128, 128, 128],
      [188, 188, 188],
      [246, 246, 246]
    ],
    craters: [
      { x: -0.46, y: -0.16, z: 0.87, r: 0.33, depth: 0.34 },
      { x: 0.42, y: 0.22, z: 0.88, r: 0.26, depth: 0.28 },
      { x: 0.08, y: -0.52, z: 0.85, r: 0.2, depth: 0.22 },
      { x: -0.22, y: 0.58, z: 0.78, r: 0.22, depth: 0.2 },
      { x: 0.62, y: -0.35, z: 0.7, r: 0.16, depth: 0.18 }
    ],

    hash3(x, y, z) {
      let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 1274126177);
      h = Math.imul(h ^ (h >>> 13), 1274126177);
      return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
    },

    noise3(x, y, z) {
      const xi = Math.floor(x);
      const yi = Math.floor(y);
      const zi = Math.floor(z);
      const xf = x - xi;
      const yf = y - yi;
      const zf = z - zi;
      const u = xf * xf * (3 - 2 * xf);
      const v = yf * yf * (3 - 2 * yf);
      const w = zf * zf * (3 - 2 * zf);
      const n000 = this.hash3(xi, yi, zi);
      const n100 = this.hash3(xi + 1, yi, zi);
      const n010 = this.hash3(xi, yi + 1, zi);
      const n110 = this.hash3(xi + 1, yi + 1, zi);
      const n001 = this.hash3(xi, yi, zi + 1);
      const n101 = this.hash3(xi + 1, yi, zi + 1);
      const n011 = this.hash3(xi, yi + 1, zi + 1);
      const n111 = this.hash3(xi + 1, yi + 1, zi + 1);
      const x00 = n000 + (n100 - n000) * u;
      const x10 = n010 + (n110 - n010) * u;
      const x01 = n001 + (n101 - n001) * u;
      const x11 = n011 + (n111 - n011) * u;
      const y0 = x00 + (x10 - x00) * v;
      const y1 = x01 + (x11 - x01) * v;
      return y0 + (y1 - y0) * w;
    },

    init(canvas) {
      this.canvas = canvas;
      if (!canvas) return;
      this.ctx = canvas.getContext("2d", { alpha: true });
      if (!this.ctx) return;
      this.image = this.ctx.createImageData(canvas.width, canvas.height);
      if (REDUCED) {
        this.draw(0.4);
      } else {
        this.start();
      }
    },

    start() {
      if (this.raf || !this.ctx) return;
      this.raf = requestAnimationFrame((time) => this.loop(time));
    },

    stop() {
      if (this.raf) cancelAnimationFrame(this.raf);
      this.raf = 0;
    },

    loop(time) {
      const visible = dom.startOverlay && !dom.startOverlay.hidden && !document.hidden;
      if (visible && time - this.lastDraw > 72) {
        this.angle += 0.0085;
        this.draw(this.angle);
        this.lastDraw = time;
      }
      this.raf = requestAnimationFrame((next) => this.loop(next));
    },

    draw(angle) {
      if (!this.canvas || !this.ctx) return;
      // 标题旁那颗保持原来的像素星球，不跟着换。
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      drawPlanetPixels(this.ctx, this.canvas.width, 48, angle, meta.stage || 0, meta.planetSeed || 0);
    }
  };

  /* ---------------------------------------------------------
     State
     --------------------------------------------------------- */
  const state = {
    started: false,
    ready: false,
    phase: "idle", // idle | playing | resolving | win | over
    level: 1,
    score: 0,
    best: 0,
    combo: 0,
    maxCombo: 0,
    comboExpiresAt: 0,
    comboHideTimer: 0,
    traySize: CFG.traySize,
    tray: [],
    trayEls: new Map(),
    tiles: [],
    tileMap: new Map(),
    palette: [],
    theme: "",
    themeBag: [],
    seenTypes: new Set(),
    busy: true,
    undos: 3,
    shuffles: 1,
    undoStack: [],
    levelMoves: 0,
    levelStartScore: 0,
    levelStartTime: 0,
    levelTileCount: 0,
    layerTotal: 0,
    levelYield: 0,
    levelBreakdown: null,
    spawnUntil: 0,
    spawnTimer: 0,
    timeLimit: 0,
    timeDeadline: 0,
    timedTimer: 0,
    toastTimer: 0,
    hintTimer: 0,
    fast: params.has("fast"),
    resultMode: "win",
    revived: false,
    hasStartedOnce: false,
    lastPickAt: 0,
    introLineIndex: 0,
    introTyping: false,
    introTimer: 0,
    introChar: 0,
    transitioning: false,
    gameplayStarted: false,
    mode: params.get("mode") === "night" ? "night" : params.get("mode") === "spotlight" ? "spotlight" : params.get("mode") === "easy" ? "easy" : params.get("mode") === "timed" ? "timed" : "classic",
    cursor: { x: -1000, y: -1000, active: false, moved: false, nx: 0, ny: 0, clientX: -1000, clientY: -1000 },
    lightRAF: 0,
    lightLastFrame: 0,
    litIds: new Set(),
    beamAnchor: null,
    scanCursor: 0,
    charge: 0,
    pulseUntil: 0,
    pulseTimer: 0,
    memoryPreviewUntil: 0,
    memoryPreviewTimer: 0,
    memoryTutorialDone: false,
    peekActive: false,
    nightRounds: [],
    nightRoundIndex: 0,
    nightRoundIds: [],
    nightRoundMatches: 0,
    nightRoundTimer: 0,
    peekIds: new Set(),
    peekTimer: 0,
    peekSeen: false,
    peekCharges: 0,
    peekRevealUntil: 0,
    peekRevealTimer: 0,
    hoverX: -999,
    hoverY: -999,
    hoverRaf: 0,
    spotlightX: -999,
    spotlightY: -999,
    spotlightInside: false,
    spotlightRadius: 150,
    nightStreak: 0,
    nightRoundMisses: 0,
    spotCharge: 0,
    spotRevealUntil: 0,
    matches: 0,
    nextUpgrade: 6,
    perks: [],
    pendingPerks: [],
    runCards: [],
    runGains: {},
    recipeNext: null,
    rules: [],
    lastRules: [],
    ruleCap: 0,
    ruleGoal: 1,
    ruleLayers: 0,
    runDepth: 1,
    nodeType: "fight",
    nodeGoalMult: 1,
    runWon: false,
    bossHp: 0,
    bossMax: 0,
    selfHp: 100,
    selfMax: 100,
    attackCount: 0,
    bossAtk: 12,
    bossName: "饿肚子的小行星",
    mods: { lights: 0, battery: 0, pulse: 0, combo: 0, score: 0, echo: 0, lens: 0 },
    layerStats: { unique: 0, total: 0, diversity: 0, minDiversity: 0 }
  };

  const INTRO_LINES = [
    "夜航第七天，一颗饿坏的小行星停在窗外。",
    "厨房里的食物自己叠成一座塔，塔顶亮着一颗星。",
    "拆掉美食塔，把味道喂给行星。它亮一点，你就离家近一点。"
  ];

  // 通关剧情：一条按关卡推进的长线故事（古树），后面关卡循环用短句。
  const STORY_BEATS = [
    ["……好暖。这是什么味道？", "再来一点，我还没吃饱。"],
    ["我想起来了，我身上本来长着一棵树。", "树早就枯了，只剩根，埋在很深的地壳里。"],
    ["你每喂我一次，根就往上长一点。", "别急，它睡了很多年。"],
    ["地壳暖了，根碰到了水。", "有水，树就会醒。"],
    ["它记得风。以前风一吹，整棵树都会响。", "……你听，根在响。"],
    ["第一片叶子。它认得你的味道。", "再喂它一点，它会长得更快。"],
    ["云的影子落在树冠上，像很久以前那样。", "那时候我还没离开轨道。"],
    ["树梢够到天了。它在等一场雨。", "雨会替它把味道送到根里。"],
    ["花苞。原来它开花是这个声音。", "很轻，像有人在很远的地方敲碗。"],
    ["花开了。整颗星球都是味道。", "只要你还来，它每年都会开。"]
  ];
  const STORY_POOL = [
    ["树影落在海上，风替它数着年轮。", "你今晚喂的味道，它记住了。"],
    ["年轮多了一圈，树在夜里发亮。", "下一顿，也拜托了。"],
    ["它开始把味道分给路过的小行星。", "像你当初分给我那样。"],
    ["树根在很深的地方说着什么。", "我听不清，但应该是谢谢。"]
  ];
  const FAIL_LORE = [
    "……没关系，我还能等。",
    "盘子满了？那我先舔一口。",
    "别急，我们再来一次。"
  ];

  const PERKS = [
    { id: "pocket", symbol: "⊞", name: "弹性口袋", description: "收集盘增加 1 格，容错更从容。", can: () => state.traySize < (state.mode === "easy" ? 11 : 9), apply: () => { state.traySize += 1; buildTraySlots(); layoutTray(); } },
    { id: "rewind", symbol: "↶", name: "时光糖", description: "撤回 +2、洗牌 +1。", can: () => true, apply: () => { state.undos += 2; state.shuffles += 1; } },
    { id: "shuffle", symbol: "⤨", name: "再洗一次", description: "本关额外获得 2 次洗牌。", can: () => state.shuffles < 6, apply: () => { state.shuffles += 2; } },
    { id: "score", symbol: "✧", name: "风味加成", description: "本关三消得分 +12%，可叠加。", can: () => state.mods.score < 1.2, apply: () => { state.mods.score += 0.12; } },
    { id: "combo", symbol: "❖", name: "连击延时", description: "连击窗口 +2 秒，可叠加。", can: () => state.mods.combo < 3, apply: () => { state.mods.combo += 1; } },
    { id: "wide", symbol: "◉", name: "广角灯芯", description: "同时多照亮 1 张牌，比较起来更从容。", can: () => state.mode === "night" && state.mods.lights < 3, apply: () => { state.mods.lights += 1; } },
    { id: "battery", symbol: "ϟ", name: "高能电池", description: "光爆充能需求减少 1，立即补满。", can: () => state.mode === "night" && state.mods.battery < 2, apply: () => { state.mods.battery += 1; state.charge = chargeTarget(); } },
    { id: "afterglow", symbol: "✺", name: "长明光爆", description: "光爆全亮延长 5 秒，立即充满一次。", can: () => state.mode === "night" && state.mods.pulse < 2, apply: () => { state.mods.pulse += 1; state.charge = chargeTarget(); } },
    { id: "echo", symbol: "◌", name: "记忆余光", description: "换束后，之前照亮的牌多留 0.8 秒。", can: () => state.mode === "night" && state.mods.echo < 1600, apply: () => { state.mods.echo += 800; } },
    { id: "lens", symbol: "◎", name: "广角镜片", description: "下一层图标更清楚，看得更远。", can: () => (state.mode === "classic" || state.mode === "spotlight") && state.mods.lens < 2, apply: () => { state.mods.lens += 1; state.spotlightRadius = spotlightBaseRadius() + state.mods.lens * 28; } },
    { id: "peek", symbol: "✦", name: "一次性透视", description: "获得 1 次透视，可短暂查看下一层图标。", can: () => state.mode === "classic", apply: () => { state.peekCharges += 1; updatePeekUI(); } },
    { id: "reach", symbol: "⌖", name: "探照增程", description: "探照光圈半径 +40。", can: () => state.mode === "spotlight", apply: () => { state.mods.lens += 1; state.spotlightRadius = spotlightBaseRadius() + state.mods.lens * 40; } }
  ];

  // 每个模式只发自己用得上的增益卡，避免出现"选了没反应"的卡。
  const PERK_POOL = {
    classic: ["peek", "lens", "pocket", "rewind", "shuffle", "score", "combo"],
    easy: ["pocket", "rewind", "shuffle", "score", "combo"],
    night: ["wide", "battery", "afterglow", "echo", "pocket", "rewind", "shuffle", "score"],
    spotlight: ["reach", "lens", "pocket", "rewind", "shuffle", "score", "combo"],
    timed: ["pocket", "rewind", "shuffle", "score", "combo"]
  };

  function spotlightBaseRadius() {
    return 150 + meta.upgrades.lens * 12;
  }

  function pickLevelRules(level) {
    if (level <= 1) return [];
    const info = NODE_INFO[state.nodeType] || NODE_INFO.fight;
    if (!info.rules) return [];
    const pool = LEVEL_RULES.filter((rule) => !(state.lastRules || []).includes(rule.id));
    const picks = shuffle(pool).slice(0, info.rules);
    state.lastRules = picks.map((rule) => rule.id);
    return picks;
  }

  /* 局内配方卡（小丑牌式）：每清一关抽一张，整局叠加，越叠越强。 */
  const RECIPES = [
    { id: "chili", symbol: "✹", name: "辣椒粉", tag: "火", kind: "flat", value: 30, grow: 4, desc: "每次三消 +30 分，每触发一次永久 +4。" },
    { id: "hotpot", symbol: "♨", name: "火锅底料", tag: "火", kind: "combo", value: 0.2, grow: 0.03, desc: "连击 ≥3 时 ×1.2，每触发一次永久 +0.03。" },
    { id: "skewer", symbol: "≡", name: "烤串", tag: "火", kind: "synergy", value: 12, grow: 2, desc: "每多一张火系配方 +12 分，每触发一次 +2。" },
    { id: "broth", symbol: "◒", name: "高汤", tag: "鲜", kind: "empty", value: 12, grow: 2, desc: "收集盘每空 1 格 +12 分，每触发一次 +2。" },
    { id: "kelp", symbol: "≋", name: "海带", tag: "鲜", kind: "layer", value: 7, grow: 1, desc: "三消中每高一层 +7 分，每触发一次 +1。" },
    { id: "lemon", symbol: "✧", name: "柠檬", tag: "鲜", kind: "time", value: 0.12, grow: 0.02, desc: "本关用时 <120 秒时 ×1.12，每触发一次 +0.02。" },
    { id: "ice", symbol: "❄", name: "冰糖", tag: "甜", kind: "coin", value: 1, grow: 0, desc: "每次三消额外 +1 金币。" },
    { id: "cream", symbol: "☁", name: "奶油", tag: "甜", kind: "coin", value: 2, grow: 0, desc: "每次三消额外 +2 金币。" },
    { id: "cocoa", symbol: "◆", name: "可可", tag: "甜", kind: "mult", value: 0.1, grow: 0.02, desc: "所有三消 ×1.1，每触发一次永久 +0.02。" },
    { id: "knife", symbol: "†", name: "主厨刀", tag: "工", kind: "flat", value: 22, grow: 3, desc: "每次三消 +22 分，每触发一次永久 +3。" },
    { id: "timer", symbol: "◷", name: "秒表", tag: "工", kind: "combo2", value: 18, grow: 3, desc: "连击 ≥2 时 +18 分，每触发一次 +3。" },
    { id: "ladle", symbol: "◔", name: "汤勺", tag: "工", kind: "mult", value: 0.06, grow: 0.015, desc: "所有三消 ×1.06，每触发一次永久 +0.015。" },
    { id: "salt", symbol: "⁂", name: "海盐", tag: "鲜", kind: "flat", value: 16, grow: 2, desc: "每次三消 +16 分，每触发一次 +2。" },
    { id: "sugar", symbol: "⁕", name: "糖霜", tag: "甜", kind: "synergy", value: 10, grow: 2, desc: "每多一张甜系配方 +10 分，每触发一次 +2。" }
  ];
  const RECIPE_MAX = 8;

  /* 一局 8 站：普通战斗 / 精英（2 条规则、目标更高）/ 商店 / 事件，第 8 站固定 boss */
  const RUN_LENGTH = 8;
  const NODE_INFO = {
    fight: { icon: "⚔", name: "普通战斗", desc: "1 条规则 · 正常目标", goal: 1, rules: 1 },
    elite: { icon: "☠", name: "精英", desc: "2 条规则 · 目标 ×1.5 · 多给金币", goal: 1.5, rules: 2 },
    shop: { icon: "◎", name: "补给站", desc: "花金币买配方卡", goal: 1, rules: 0 },
    event: { icon: "✧", name: "事件", desc: "三选一，有赚有赔", goal: 1, rules: 0 },
    boss: { icon: "♛", name: "BOSS", desc: "3 条规则 · 目标 ×1.8", goal: 1.8, rules: 3 }
  };

  /* 每关规则：一条就能改打法，第 4/8 关叠两条 */
  const LEVEL_RULES = [
    { id: "narrow", name: "窄盘", desc: "收集盘少 1 格", apply: () => { state.traySize = Math.max(5, state.traySize - 1); } },
    { id: "tight", name: "手紧", desc: "同屏可点少 2 张", apply: () => { state.ruleCap = (state.ruleCap || 0) - 2; } },
    { id: "noshuffle", name: "禁洗", desc: "本关没有洗牌", apply: () => { state.shuffles = 0; } },
    { id: "noundo", name: "禁撤", desc: "本关没有撤回", apply: () => { state.undos = 0; } },
    { id: "fast", name: "断火", desc: "连击窗口少 2 秒", apply: () => { state.mods.combo -= 2; } },
    { id: "longcombo", name: "久火", desc: "连击窗口 +3 秒，但目标 ×1.2", apply: () => { state.mods.combo += 3; state.ruleGoal = (state.ruleGoal || 1) * 1.2; } },
    { id: "highbar", name: "高标", desc: "目标 ×1.3，但收集盘 +1 格", apply: () => { state.ruleGoal = (state.ruleGoal || 1) * 1.3; state.traySize += 1; } },
    { id: "shallow", name: "矮塔", desc: "少一层，但目标 ×1.15", apply: () => { state.ruleLayers = -1; state.ruleGoal = (state.ruleGoal || 1) * 1.15; } }
  ];

  function recipeScore(matchedTiles, combo) {
    let flat = 0;
    let mult = 1;
    let coins = 0;
    const cards = state.runCards.map((id) => RECIPES.find((item) => item.id === id)).filter(Boolean);
    if (!cards.length) return { flat, mult, coins };
    if (!state.runGains) state.runGains = {};
    const gains = state.runGains;
    const tags = {};
    for (const recipe of cards) tags[recipe.tag] = (tags[recipe.tag] || 0) + 1;
    const maxLayer = matchedTiles.reduce((max, tile) => Math.max(max, tile.layer), 0);
    const elapsed = (performance.now() - state.levelStartTime) / 1000;
    const fired = [];
    for (const recipe of cards) {
      const value = recipe.value + (gains[recipe.id] || 0);
      let did = false;
      if (recipe.kind === "flat") {
        flat += value;
        did = true;
      } else if (recipe.kind === "mult") {
        mult += value;
        did = true;
      } else if (recipe.kind === "combo") {
        if (combo >= 3) {
          mult += value;
          did = true;
        }
      } else if (recipe.kind === "combo2") {
        if (combo >= 2) {
          flat += value;
          did = true;
        }
      } else if (recipe.kind === "layer") {
        flat += (maxLayer + 1) * value;
        did = true;
      } else if (recipe.kind === "empty") {
        flat += Math.max(0, state.traySize - state.tray.length) * value;
        did = true;
      } else if (recipe.kind === "time") {
        if (elapsed < 120) {
          mult += value;
          did = true;
        }
      } else if (recipe.kind === "coin") {
        coins += value;
        did = true;
      } else if (recipe.kind === "synergy") {
        const extra = Math.max(0, (tags[recipe.tag] || 0) - 1);
        if (extra > 0) {
          flat += extra * value;
          did = true;
        }
      }
      if (did && recipe.grow) fired.push(recipe);
    }
    // 触发即成长：这张卡下一关就更强（小丑牌的滚雪球感）
    for (const recipe of fired) gains[recipe.id] = (gains[recipe.id] || 0) + recipe.grow;
    return { flat: Math.round(flat), mult, coins };
  }

  const byId = (id) => state.tileMap.get(id);
  const typeOf = (tile) => TYPES[tile.type];
  const typeInk = (type) => (type && type.dark ? "#fffdf6" : "#161616");
  const INK_BURST = ["#111111", "#3a3a3a", "#767676", "#bdb9ad", "#fffdf6"];
  const ms = (value) => (state.fast ? Math.max(8, Math.round(value * 0.1)) : value);
  const wait = (value) => new Promise((resolve) => setTimeout(resolve, ms(value)));

  function boardCount() {
    let n = 0;
    for (const tile of state.tiles) if (tile.place === "board") n += 1;
    return n;
  }

  function freeTiles() {
    return state.tiles.filter((tile) => tile.place === "board" && !tile.blocked);
  }

  function topLayerCount() {
    const board = state.tiles.filter((tile) => tile.place === "board");
    if (!board.length) return 0;
    const top = Math.max(...board.map((tile) => tile.layer));
    return board.filter((tile) => tile.layer === top).length;
  }

  /* ---------------------------------------------------------
     Layout / generation
     --------------------------------------------------------- */
  function overlaps(a, b) {
    const ox = Math.min(a.x + CFG.tile, b.x + CFG.tile) - Math.max(a.x, b.x);
    const oy = Math.min(a.y + CFG.tile, b.y + CFG.tile) - Math.max(a.y, b.y);
    return ox > 5 && oy > 5;
  }

  function sampleCluster(x0, x1, y0, y1, count, minDistance) {
    const points = [];
    for (let i = 0; i < count; i += 1) {
      let placed = null;
      for (let attempt = 0; attempt < 110; attempt += 1) {
        const x = rand(x0, x1 - CFG.tile);
        const y = rand(y0, y1 - CFG.tile);
        const ok = points.every((point) => {
          const dx = point.x - x;
          const dy = point.y - y;
          return Math.hypot(dx, dy) >= minDistance;
        });
        if (ok) {
          placed = { x, y };
          break;
        }
      }
      if (!placed) break;
      points.push(placed);
    }
    return points;
  }

  function makePositions() {
    const positions = [];
    const layerCounts = new Map();
    // Jittered 7x4 cloud of anchors; every mode draws its layers from it.
    const anchors = [];
    for (let i = 0; i < 32; i += 1) {
      let best = null;
      for (let attempt = 0; attempt < 30; attempt += 1) {
        const candidate = {
          x: rand(20, CFG.boardW - CFG.tile - 20),
          y: rand(20, CFG.boardH - CFG.tile - 20)
        };
        let nearest = 999;
        for (const other of anchors) {
          nearest = Math.min(nearest, Math.hypot(candidate.x - other.x, candidate.y - other.y));
        }
        if (!best || nearest > best.nearest) best = { ...candidate, nearest };
        if (nearest > 66) break;
      }
      anchors.push(best || { x: rand(20, CFG.boardW - CFG.tile - 20), y: rand(20, CFG.boardH - CFG.tile - 20) });
    }

    const classic = state.mode === "classic";
    const easy = state.mode === "easy";
    const timed = state.mode === "timed";
    const memory = state.mode === "night";
    const plan = [];

    if (memory) {
      for (let layer = 0; layer < 12; layer += 1) plan.push(8);
    } else if (classic || easy || timed) {
      // 120 cards, split across a random number of layers, small top layer.
      // 每层张数也随机（不是均匀摊开），否则每次塔的形状都一样。
      const layerTotal = Math.max(5, (timed ? randInt(6, 7) : classic ? randInt(6, 8) : randInt(5, 6)) + (state.ruleLayers || 0));
      const topCount = timed ? randInt(9, 11) : classic ? randInt(8, 10) : randInt(9, 11);
      const lower = layerTotal - 1;
      const minPer = 12;
      const maxPer = 32;
      // 随机分配每层张数：先给每层保底，再把余量随机塞进去（保证总数正好 120）
      const counts = new Array(lower).fill(minPer);
      let extra = 120 - topCount - lower * minPer;
      let guard = 0;
      while (extra > 0 && guard < 6000) {
        guard += 1;
        const index = randInt(0, lower - 1);
        if (counts[index] < maxPer || counts.every((count) => count >= maxPer)) {
          counts[index] += 1;
          extra -= 1;
        }
      }
      plan.push(...counts, topCount);
    } else {
      const layerTotal = randInt(6, 7);
      for (let layer = 0; layer < layerTotal; layer += 1) {
        plan.push(layer === layerTotal - 1 ? 8 : randInt(8, 12));
      }
    }

    plan.forEach((count, layer) => {
      const cells = shuffle(anchors).slice(0, Math.min(count, anchors.length));
      const shiftX = rand(-28, 28);
      const shiftY = rand(-18, 18);
      layerCounts.set(String(layer), cells.length);
      cells.forEach((anchor) => {
        positions.push({
          layer,
          x: Math.max(0, Math.min(CFG.boardW - CFG.tile, anchor.x + shiftX + rand(-5, 5))),
          y: Math.max(0, Math.min(CFG.boardH - CFG.tile, anchor.y + shiftY + rand(-5, 5)))
        });
      });
    });

    // Keep the level divisible by three, trimming only from layers that stay non-empty.
    let remainder = positions.length % 3;
    while (remainder > 0) {
      const candidates = positions.filter(
        (position) => layerCounts.get(String(position.layer)) > 1 && position.layer !== plan.length - 1
      );
      if (!candidates.length) break;
      const victim = candidates[Math.floor(Math.random() * candidates.length)];
      const key = String(victim.layer);
      positions.splice(positions.indexOf(victim), 1);
      layerCounts.set(key, layerCounts.get(key) - 1);
      remainder -= 1;
    }

    return positions;
  }

  function setupNightRounds(tiles) {
    const rounds = [];
    for (let i = 0; i < tiles.length; i += 8) {
      const chunk = tiles.slice(i, i + 8);
      const types = shuffle(state.palette).slice(0, 3);
      chunk.forEach((tile, index) => {
        if (index < 3) tile.type = types[0];
        else if (index < 6) tile.type = types[1];
        else tile.type = types[2];
      });
      rounds.push(chunk.map((tile) => tile.id));
    }
    state.nightRounds = rounds;
  }

  function isFreeIn(tile, remaining) {
    for (const other of remaining) {
      if (other !== tile && other.layer > tile.layer && overlaps(tile, other)) return false;
    }
    return true;
  }

  function computeRemovalOrder(tiles) {
    const remaining = new Set(tiles);
    const order = [];

    // Make the opening friendly: the first three removable cards become a
    // guaranteed triple.
    const initialFree = tiles.filter((tile) => isFreeIn(tile, remaining));
    const forced = shuffle(initialFree).slice(0, 3);

    while (remaining.size > 0) {
      const available = [];
      for (const tile of remaining) {
        if (isFreeIn(tile, remaining)) available.push(tile);
      }

      if (!available.length) {
        // Safety valve: this should not happen with the tower geometry.
        available.push(Array.from(remaining).sort((a, b) => b.layer - a.layer)[0]);
      }

      const chosen = available[Math.floor(Math.random() * available.length)];
      remaining.delete(chosen);
      order.push(chosen);
    }

    if (forced.length < 3) return order;
    const forcedSet = new Set(forced);
    return forced.concat(order.filter((tile) => !forcedSet.has(tile)));
  }

  function layerSignatureStats(tiles) {
    const layers = new Map();
    for (const tile of tiles) {
      const key = String(tile.layer);
      let list = layers.get(key);
      if (!list) {
        list = [];
        layers.set(key, list);
      }
      list.push(tile.type);
    }

    const signatures = new Set();
    let diversity = 0;
    let minDiversity = 5;
    for (const list of layers.values()) {
      const sorted = list.slice().sort((a, b) => a - b);
      signatures.add(sorted.join(","));
      const distinct = new Set(sorted).size;
      diversity += distinct;
      minDiversity = Math.min(minDiversity, distinct);
    }
    return {
      unique: signatures.size,
      total: layers.size,
      diversity,
      minDiversity
    };
  }

  function makeTypeBag(palette, tripleCount) {
    const bag = [];
    const base = Math.floor(tripleCount / palette.length);
    const extra = tripleCount - base * palette.length;
    palette.forEach((type) => {
      for (let i = 0; i < base; i += 1) bag.push(type);
    });
    shuffle(palette).slice(0, extra).forEach((type) => bag.push(type));
    return shuffle(bag);
  }

  function choosePalette(level) {
    // Fully random每关：图案种类数也随机，而不是随关卡线性增长。
    const target = state.mode === "easy" ? randInt(8, 12) : randInt(12, 20);
    const theme = state.theme || "food";
    const themeTypes = TYPES.map((_, i) => i).filter((i) => typeTheme(TYPES[i]) === theme);
    const unseen = shuffle(themeTypes.filter((i) => !state.seenTypes.has(i)));
    const picked = unseen.slice(0, Math.min(5, unseen.length));
    const pool = shuffle(themeTypes.filter((i) => !picked.includes(i)));
    while (picked.length < target && pool.length) picked.push(pool.pop());
    const palette = shuffle(picked);
    palette.forEach((i) => state.seenTypes.add(i));
    return palette;
  }

  function assignTypes(tiles, palette) {
    const tripleCount = Math.floor(tiles.length / 3);
    const bag = makeTypeBag(palette, tripleCount);
    let best = null;
    let bestScore = -1;

    // The type labels are only permuted between whole removal-order triples,
    // so every candidate still has the same guaranteed solution path.
    for (let outer = 0; outer < 22; outer += 1) {
      const order = computeRemovalOrder(tiles);
      for (let attempt = 0; attempt < 160; attempt += 1) {
        const labels = shuffle(bag);
        order.forEach((tile, index) => {
          tile.type = labels[Math.floor(index / 3)];
        });
        const stats = layerSignatureStats(tiles);
        const score =
          stats.unique * 100000 +
          (stats.unique === stats.total ? 20000 : 0) +
          stats.diversity * 100 +
          stats.minDiversity * 10;
        if (score > bestScore) {
          bestScore = score;
          best = { order: order.slice(), labels: labels.slice(), stats };
        }
        if (stats.unique === stats.total) {
          best = { order: order.slice(), labels: labels.slice(), stats };
          bestScore = score;
          break;
        }
      }
      if (best && best.stats.unique === best.stats.total) {
        break;
      }
    }

    best.order.forEach((tile, index) => {
      tile.type = best.labels[Math.floor(index / 3)];
      tile.rank = index;
    });
    state.layerStats = best.stats;
  }

  /* ---------------------------------------------------------
     DOM construction
     --------------------------------------------------------- */
  function cacheDom() {
    dom.stage = $("#stage");
    dom.gameCard = $("#gameCard");
    dom.score = $("#scoreValue");
    dom.coin = $("#coinValue");
    dom.level = $("#levelValue");
    dom.remaining = $("#remainingValue");
    dom.topCount = $("#topCount");
    dom.goalRow = $("#goalRow");
    dom.goalFill = $("#goalFill");
    dom.goalValue = $("#goalValue");
    dom.goalLabel = $("#goalLabel");
    dom.selfHp = $("#selfHp");
    dom.ruleRow = $("#ruleRow");
    dom.boardModeLabel = $("#boardModeLabel");
    dom.boardTip = $("#boardTip");
    dom.soundBtn = $("#soundBtn");
    dom.galleryBtn = $("#galleryBtn");
    dom.galleryOverlay = $("#galleryOverlay");
    dom.galleryGrid = $("#galleryGrid");
    dom.galleryClose = $("#galleryClose");
    dom.bootGalleryBtn = $("#bootGalleryBtn");
    dom.board = $("#board");
    dom.tiles = $("#tiles");
    dom.boardClearFlash = $("#boardClearFlash");
    dom.comboBadge = $("#comboBadge");
    dom.trayShell = $("#trayShell");
    dom.tray = $("#tray");
    dom.trayCount = $("#trayCount");
    dom.traySlots = $("#traySlots");
    dom.trayItems = $("#trayItems");
    dom.undoBtn = $("#undoBtn");
    dom.undoCount = $("#undoCount");
    dom.shuffleBtn = $("#shuffleBtn");
    dom.shuffleCount = $("#shuffleCount");
    dom.peekBtn = $("#peekBtn");
    dom.peekCount = $("#peekCount");
    dom.planetBtn = $("#planetBtn");
    dom.bootPlanetBtn = $("#bootPlanetBtn");
    dom.bootSpireBtn = $("#bootSpireBtn");
    dom.resultPlanetBtn = $("#resultPlanetBtn");
    dom.planetOverlay = $("#planetOverlay");
    dom.planetClose = $("#planetClose");
    dom.metaPlanet = $("#metaPlanet");
    dom.planetStageLabel = $("#planetStageLabel");
    dom.planetName = $("#planetName");
    dom.planetDesc = $("#planetDesc");
    dom.planetProgress = $("#planetProgress");
    dom.planetOutput = $("#planetOutput");
    dom.stardustValue = $("#stardustValue");
    dom.coinsValue = $("#coinsValue");
    dom.growBtn = $("#growBtn");
    dom.drawRelicBtn = $("#drawRelicBtn");
    dom.relicShelf = $("#relicShelf");
    dom.relicPrev = $("#relicPrev");
    dom.relicNext = $("#relicNext");
    dom.relicPage = $("#relicPage");
    dom.relicTitle = $("#relicTitle");
    dom.relicTip = $("#relicTip");
    dom.planetNote = $("#planetNote");
    dom.planetPanel = $(".planet-panel");
    dom.saveBtn = $("#saveBtn");
    dom.bootSaveBtn = $("#bootSaveBtn");
    dom.saveOverlay = $("#saveOverlay");
    dom.saveClose = $("#saveClose");
    dom.saveStatus = $("#saveStatus");
    dom.saveTime = $("#saveTime");
    dom.saveDust = $("#saveDust");
    dom.saveBest = $("#saveBest");
    dom.saveCode = $("#saveCode");
    dom.saveCopy = $("#saveCopy");
    dom.saveImport = $("#saveImport");
    dom.saveDownload = $("#saveDownload");
    dom.saveReset = $("#saveReset");
    dom.saveHint = $("#saveHint");
    dom.shopCards = $$(".planet-upgrade");
    dom.supplyBtns = $$(".planet-supply-btn");
    dom.supplyTip = $("#supplyTip");
    dom.startOverlay = $("#startOverlay");
    dom.startBest = $("#startBest");
    dom.bootLore = $("#bootLore");
    dom.startBtn = $("#startBtn");
    dom.startStrip = $("#startStrip");
    dom.bootScreen = $("#bootScreen");
    dom.bootSoundBtn = $("#bootSoundBtn");
    dom.bootTitleRow = $("#bootTitleRow");
    dom.planetCanvas = $("#planetCanvas");
    dom.planetTree = $("#planetTree");
    dom.planetRock = $("#planetRock");
    dom.introOverlay = $("#introOverlay");
    dom.introLevel = $(".intro-level");
    dom.introTitle = $("#introTitle");
    dom.introText = $("#introText");
    dom.introArrow = $("#introArrow");
    dom.introEnter = $("#introEnter");
    dom.introCounter = $("#introCounter");
    dom.skipIntro = $("#skipIntro");
    dom.wipeLayer = $("#wipeLayer");
    dom.wipeCanvas = $("#wipeCanvas");
    dom.wipeCircle = $("#wipeCircle");
    dom.resultOverlay = $("#resultOverlay");
    dom.resultKicker = $("#resultKicker");
    dom.resultTitle = $("#resultTitle");
    dom.resultSub = $("#resultSub");
    dom.resultLore = $("#resultLore");
    dom.resultScore = $("#resultScore");
    dom.resultBest = $("#resultBest");
    dom.resultCombo = $("#resultCombo");
    dom.resultYield = $("#resultYield");
    dom.resultRevive = $("#resultRevive");
    dom.resultPrimary = $("#resultPrimary");
    dom.resultSecondary = $("#resultSecondary");
    dom.resultMascot = $("#resultMascot");
    dom.toast = $("#toast");
    dom.fxLayer = $("#fxLayer");
  }

  function sizeTray() {
    if (!dom.tray) return;
    const width = dom.tray.clientWidth;
    if (!width) return;
    const count = Math.max(1, state.traySize);
    const gap = width < 430 || count >= 9 ? 6 : 10;
    const slot = clamp(Math.floor((width - (count - 1) * gap - 2) / count), 20, 70);
    dom.tray.style.setProperty("--slot", `${slot}px`);
    dom.tray.style.setProperty("--gap", `${gap}px`);
  }

  function buildTraySlots() {
    dom.traySlots.innerHTML = "";
    dom.tray.style.setProperty("--tray-size", String(state.traySize));
    const trayColumns = `repeat(${state.traySize}, var(--slot))`;
    dom.traySlots.style.gridTemplateColumns = trayColumns;
    dom.trayItems.style.gridTemplateColumns = trayColumns;
    for (let i = 0; i < state.traySize; i += 1) {
      const slot = document.createElement("div");
      slot.className = "tray-slot";
      slot.dataset.index = String(i);
      dom.traySlots.appendChild(slot);
    }
    sizeTray();
  }

  function mountNightUI() {
    const modes = document.createElement("div");
    modes.className = "mode-switch";
    modes.setAttribute("aria-label", "选择玩法");
    modes.innerHTML = `
      <button type="button" data-mode="classic">✧ 经典叠塔</button>
      <button type="button" data-mode="easy">◐ 简单模式</button>
      <button type="button" data-mode="night">◉ 夜航记忆</button>
      <button type="button" data-mode="spotlight">⌖ 鼠标探照</button>
      <button type="button" data-mode="timed">⏱ 限时冲刺</button>`;
    const modeDesc = document.createElement("p");
    modeDesc.className = "mode-desc";
    modeDesc.id = "modeDesc";
    dom.bootScreen.querySelector(".boot-actions").before(modes);
    modes.after(modeDesc);
    modes.querySelectorAll("button").forEach((button) => {
      button.addEventListener("click", () => {
        if (state.started) return;
        state.mode = button.dataset.mode;
        state.litIds.clear();
        state.beamAnchor = null;
        state.spotlightInside = false;
        state.spotlightX = -999;
        state.spotlightY = -999;
        clearSpotlight();
        buildLevel(1, { preview: true });
        refreshLighting();
        updateNightUI();
        updateHUD();
        audio.ui();
      });
    });
    dom.modeSwitch = modes;
    dom.modeDesc = modeDesc;

    const halo = document.createElement("div");
    halo.className = "spotlight-halo";
    halo.setAttribute("aria-hidden", "true");
    halo.style.pointerEvents = "none";
    dom.board.prepend(halo);
    dom.spotlightHalo = halo;

    const veil = document.createElement("div");
    veil.className = "spotlight-veil";
    veil.setAttribute("aria-hidden", "true");
    dom.board.appendChild(veil);
    dom.spotlightVeil = veil;

    const toolbar = document.createElement("div");
    toolbar.className = "night-toolbar";
    toolbar.innerHTML = `<div class="light-status"><span class="light-symbol" aria-hidden="true">◉</span><span id="nightHint">移动鼠标，照亮暗处</span></div><div class="light-actions"><button id="scanBtn" type="button" title="免费切换探照的图案">换束 <span>↻</span></button><button id="pulseBtn" type="button" title="三消充能，充满后照亮全部顶层">光爆 <b id="lightCharge">0 / 3</b></button></div>`;
    dom.board.closest(".board-shell").querySelector(".board-meta").after(toolbar);
    dom.nightToolbar = toolbar;
    dom.scanBtn = $("#scanBtn");
    dom.pulseBtn = $("#pulseBtn");
    dom.lightCharge = $("#lightCharge");
    dom.nightHint = $("#nightHint");
    dom.scanBtn.addEventListener("click", scanNext);
    dom.pulseBtn.addEventListener("click", activatePulse);

    const perks = document.createElement("div");
    perks.className = "run-perks";
    perks.setAttribute("aria-label", "本关增效");
    dom.trayShell.after(perks);
    dom.runPerks = perks;

    const overlay = document.createElement("div");
    overlay.className = "upgrade-overlay overlay";
    overlay.id = "upgradeOverlay";
    overlay.hidden = true;
    overlay.innerHTML = `<section class="upgrade-panel" role="dialog" aria-modal="true" aria-labelledby="upgradeTitle"><p class="upgrade-kicker">PICK ONE / 三选一</p><h2 class="upgrade-title" id="upgradeTitle">挑一张增效卡</h2><p class="upgrade-copy">本关持续生效 · 选择时暂停连击计时</p><div class="upgrade-options"></div></section>`;
    document.body.appendChild(overlay);
    dom.upgradeOverlay = overlay;
    dom.upgradeOptions = overlay.querySelector(".upgrade-options");
    updateNightUI();
  }

  function chargeTarget() { return Math.max(1, 3 - state.mods.battery); }
  function lightCount() { return 3 + state.mods.lights; }
  function cursorLighting() { return false; }
  function lightRadius() { return 125 + state.mods.lights * 20; }
  function pulseActive() { return state.pulseUntil > performance.now(); }
  function previewActive() { return state.memoryPreviewUntil > performance.now(); }

  function updateNightUI() {
    const night = state.mode === "night";
    const spotlight = state.mode === "spotlight";
    document.body.classList.toggle("is-night", night);
    document.body.classList.toggle("is-spotlight", spotlight);
    document.body.classList.toggle("is-easy", state.mode === "easy");
    document.body.classList.toggle("is-cursor-light", night && cursorLighting());
    document.body.classList.toggle("is-light-burst", night && (pulseActive() || previewActive()));
    document.body.classList.toggle("is-peeking", night && (state.peekActive || previewActive()));
    if (dom.modeDesc) {
      dom.modeDesc.textContent =
        state.mode === "night"
          ? "记住短暂亮起的 8 张牌，再用同款配对推进"
          : spotlight
            ? "鼠标照到哪里，哪里才出现图标"
            : state.mode === "easy"
              ? "120 张牌 · 5–6 层 · 9 格收集盘，随便点都能消"
              : state.mode === "timed"
                ? "90 秒倒计时 · 能消多少算多少"
                : "看清顶层，收集三个同款";
    }
    if (!dom.nightToolbar) return;
    dom.nightToolbar.hidden = !night;
    dom.modeSwitch.querySelectorAll("button").forEach((button) => {
      const active = button.dataset.mode === state.mode;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    const canUse = state.phase === "playing" && !state.busy && dom.galleryOverlay.hidden;
    dom.scanBtn.hidden = !night || cursorLighting();
    dom.pulseBtn.hidden = !night;
    dom.scanBtn.disabled = !canUse;
    dom.pulseBtn.disabled = !canUse || state.charge < chargeTarget() || pulseActive();
    dom.pulseBtn.classList.toggle("is-ready", state.charge >= chargeTarget() && !pulseActive());
    dom.lightCharge.textContent = pulseActive() ? "全亮中" : `${state.charge} / ${chargeTarget()}`;
    const roundNo = state.nightRoundIndex + 1;
    const roundTotal = state.nightRounds.length;
    dom.nightHint.textContent = !night
      ? state.mode === "spotlight"
        ? "鼠标探照 · 移开即隐藏，光圈外全黑"
        : "经典叠塔 · 三个同款，弹掉烦恼"
      : roundTotal
        ? state.peekActive
          ? `第 ${roundNo}/${roundTotal} 轮 · 记住这 8 张`
          : `第 ${roundNo}/${roundTotal} 轮 · 配对 ${state.nightRoundMatches}/2 次进入下一轮${state.nightStreak > 0 ? ` · 连段 ×${state.nightStreak}` : ""}`
        : previewActive()
          ? "记忆时间 · 先记住这些图案"
          : state.peekActive
            ? `记住这 ${state.peekIds.size} 张 · 熄灭后凭记忆点击`
            : pulseActive()
              ? "光爆全亮中 · 趁现在连消"
              : "凭记忆点一张 · 忘了就换束";
    dom.runPerks.hidden = !night && !state.perks.length && !state.runCards.length && !meta.equipped.length;
    const recipeHtml = state.runCards
      .map((id) => {
        const recipe = RECIPES.find((item) => item.id === id);
        if (!recipe) return "";
        const grown = state.runGains[id] || 0;
        const shown = recipe.grow ? ` +${Math.round(recipe.value + grown)}` : "";
        const grownTip = grown ? `${recipe.desc}（已经长到 +${Math.round(recipe.value + grown)}）` : recipe.desc;
        return `<span class="run-perk is-recipe" title="${grownTip}">${recipe.symbol} ${recipe.name}${shown}</span>`;
      })
      .join("");
    const perkHtml = state.perks.length
      ? state.perks.map((id) => { const perk = PERKS.find((item) => item.id === id); return `<span class="run-perk" title="${perk.description}">${perk.symbol} ${perk.name}</span>`; }).join("")
      : `<span class="perk-progress">${state.matches < 6 ? `再消 ${6 - state.matches} 组，选择第一张增效卡` : `再消 ${Math.max(0, state.nextUpgrade - state.matches)} 组，获得新增效卡`}</span>`;
    const relicHtml = meta.equipped.map((id) => {
      const relic = RELICS.find((item) => item.id === id);
      return relic ? `<span class="relic-chip" title="${relic.desc}"><img src="icons/${relic.file}.png" alt="">${relic.name}</span>` : "";
    }).join("");
    dom.runPerks.innerHTML = recipeHtml + perkHtml + relicHtml;
    const sub = dom.bootScreen.querySelector(".boot-sub");
    const tag = dom.bootScreen.querySelector(".boot-tag");
    if (sub) {
      sub.textContent = night
        ? "在黑暗里，收集发光的味道"
        : state.mode === "easy"
          ? "慢慢来，这一塔不会为难你"
          : state.mode === "timed"
            ? "九十秒，看看你能拆多快"
            : "60 种美食 · 10 层叠叠三消";
    }
    if (tag) {
      tag.textContent = night
        ? "鼠标探照 / 三消充能 / 局内三选一"
        : state.mode === "easy"
          ? "120 张牌 / 9 格收集盘 / 12 张可点"
          : state.mode === "timed"
            ? "90 秒 / 12 张可点 / 一把分数"
            : "点掉上层 / 三个同款 / 七格收集盘";
    }
  }

  function refreshLighting(options = {}) {
    if (state.mode === "night" && cursorLighting()) {
      renderCursorLight(performance.now(), true);
      updateNightUI();
      return;
    }
    const free = freeTiles();
    const roundSet =
      state.mode === "night" && state.nightRoundIds.length
        ? new Set(state.nightRoundIds)
        : null;
    const available = roundSet || new Set(free.map((tile) => tile.id));
    const previous = new Set(state.litIds);
    state.litIds = new Set([...state.litIds].filter((id) => available.has(id)));
    if (state.mode === "classic" || state.mode === "easy" || pulseActive() || previewActive()) {
      available.forEach((id) => state.litIds.add(id));
    } else if (state.peekActive) {
      state.litIds = new Set([...state.peekIds].filter((id) => available.has(id)));
    } else {
      state.litIds.clear();
    }
    for (const tile of state.tiles) {
      if (!tile.el) continue;
      const lit = state.mode === "classic" || state.mode === "easy" || (available.has(tile.id) && state.litIds.has(tile.id));
      const echo =
        state.mode === "night" &&
        !lit &&
        tile.place === "board" &&
        previous.has(tile.id) &&
        !previewActive();
      tile.el.classList.toggle("is-lit", lit);
      tile.el.classList.toggle("is-unlit", state.mode === "night" && !lit);
      tile.el.classList.toggle("is-echo", echo);
      tile.el.style.setProperty("--beam-strength", lit ? "1" : "0");
      if (echo) {
        clearTimeout(tile.echoTimer);
        tile.echoTimer = window.setTimeout(() => {
          if (tile.el) tile.el.classList.remove("is-echo");
        }, ms(900 + state.mods.echo));
      }
      if (state.mode === "night" && !lit) {
        tile.el.setAttribute("aria-label", tile.blocked ? "被遮挡的暗处图案" : "未照亮的图案，轻点探照");
      } else {
        tile.el.setAttribute("aria-label", `${typeOf(tile).name}图案，第 ${tile.layer + 1} 层`);
      }
    }
    updateNightUI();
  }

  function moveCursorLight(clientX, clientY, active = true) {
    if (!dom.board) return;
    const rect = dom.board.getBoundingClientRect();
    const scale = rect.width / CFG.boardW;
    const x = (clientX - rect.left) / scale;
    const y = (clientY - rect.top) / scale;
    Object.assign(state.cursor, {
      x, y, clientX, clientY,
      active: active && x >= -20 && x <= CFG.boardW + 20 && y >= -20 && y <= CFG.boardH + 20,
      moved: true,
      nx: clamp((clientX - (rect.left + rect.width / 2)) / (rect.width / 2), -1, 1),
      ny: clamp((clientY - (rect.top + rect.height / 2)) / (rect.height / 2), -1, 1)
    });
    renderCursorLight(performance.now(), true);
    startLightLoop();
  }

  function renderCursorLight(time, force = false) {
    if (!dom.board || !cursorLighting()) return;
    if (!force && time - state.lightLastFrame < 24) return;
    state.lightLastFrame = time;
    const night = state.mode === "night";
    const ready = state.gameplayStarted && dom.startOverlay.hidden && dom.introOverlay.hidden;
    const active = night && ready && state.cursor.active && !document.hidden;
    const flood = night && (pulseActive() || previewActive());
    const radius = lightRadius();
    const rect = dom.board.getBoundingClientRect();
    const scale = rect.width / CFG.boardW;
    const maxLayer = Math.max(1, ...state.tiles.map((tile) => tile.layer));
    const litIds = new Set();
    dom.board.style.setProperty("--spot-x", `${state.cursor.x * scale}px`);
    dom.board.style.setProperty("--spot-y", `${state.cursor.y * scale}px`);
    dom.board.style.setProperty("--spot-radius", `${radius * scale}px`);
    dom.board.style.setProperty("--spot-active", active ? "1" : "0");
    dom.board.classList.toggle("has-spotlight", active);
    if (dom.spotlightHalo) {
      dom.spotlightHalo.style.setProperty("--spot-x", `${state.cursor.x * scale}px`);
      dom.spotlightHalo.style.setProperty("--spot-y", `${state.cursor.y * scale}px`);
      dom.spotlightHalo.style.setProperty("--spot-radius", `${radius * scale}px`);
      dom.spotlightHalo.style.setProperty("--spot-active", active ? "1" : "0");
    }
    for (const tile of state.tiles) {
      if (!tile.el || tile.place !== "board") continue;
      const depth = tile.layer / maxLayer;
      const depthX = !REDUCED && ready && state.cursor.moved ? state.cursor.nx * (2 + depth * 13) : 0;
      const depthY = !REDUCED && ready && state.cursor.moved ? state.cursor.ny * (1 + depth * 9) : 0;
      tile.depthX = depthX;
      tile.depthY = depthY;
      tile.el.style.setProperty("--depth-x", `${depthX.toFixed(2)}px`);
      tile.el.style.setProperty("--depth-y", `${depthY.toFixed(2)}px`);
      // Individual translate composes with the existing spawn/pick transforms.
      tile.el.style.translate = "var(--depth-x) var(--depth-y)";
      const distance = Math.hypot(tile.x + CFG.tile / 2 + depthX - state.cursor.x, tile.y + CFG.tile / 2 + depthY - state.cursor.y);
      const spatial = active ? clamp((radius + 34 - distance) / 76, 0, 1) : 0;
      if (spatial > 0.04) {
        tile.lastLitAt = time;
        tile.lastLitStrength = spatial;
      }
      const afterglow = ready && tile.lastLitAt ? Math.max(0, 1 - (time - tile.lastLitAt) / 820) * (tile.lastLitStrength || 0) * 0.72 : 0;
      const strength = night ? Math.max(flood && ready ? 1 : 0, spatial, afterglow) : 1;
      const lit = !night || strength > 0.12;
      tile.beamStrength = strength;
      if (lit && !tile.blocked) litIds.add(tile.id);
      tile.el.style.setProperty("--beam-strength", strength.toFixed(3));
      tile.el.classList.toggle("is-lit", lit);
      tile.el.classList.toggle("is-unlit", !lit);
      if (night && !lit) tile.el.setAttribute("aria-label", tile.blocked ? "被遮挡的暗处图案" : "暗处图案，移动鼠标探照");
      else tile.el.setAttribute("aria-label", `${typeOf(tile).name}图案，第 ${tile.layer + 1} 层`);
    }
    state.litIds = litIds;
  }

  function startLightLoop() {
    if (state.lightRAF) return;
    const loop = (time) => {
      state.lightRAF = 0;
      renderCursorLight(time);
      if (state.gameplayStarted && !document.hidden) state.lightRAF = requestAnimationFrame(loop);
    };
    state.lightRAF = requestAnimationFrame(loop);
  }

  function focusLight(tile, quiet = false) {
    if (state.mode !== "night" || pulseActive()) return;
    if (cursorLighting()) {
      const point = tileOriginPoint(tile);
      if (point) moveCursorLight(point.x, point.y);
      return;
    }
    state.beamAnchor = tile.id;
    refreshLighting({ replace: true, anchor: tile });
    if (!quiet) {
      audio.tone({ freq: 270, endFreq: 760, dur: 0.16, type: "sine", gain: 0.035 });
      const point = tileOriginPoint(tile);
      if (point) spawnRipple(point.x, point.y, "#f4ecbd");
      tile.el.classList.remove("is-scanned");
      void tile.el.offsetWidth;
      tile.el.classList.add("is-scanned");
      setTimeout(() => tile.el && tile.el.classList.remove("is-scanned"), 650);
      showToast("照亮了 · 再点一次收进盘子", 1400);
    }
  }

  function scanNext() {
    if (state.phase !== "playing" || state.busy || state.mode !== "night") return;
    startPeek(1300);
  }

  function clearEchoes() {
    for (const tile of state.tiles) {
      if (tile.el) tile.el.classList.remove("is-echo");
      clearTimeout(tile.echoTimer);
    }
  }

  function startPeek(duration = 1300) {
    if (state.mode !== "night" || state.phase !== "playing" || previewActive() || pulseActive()) return;
    if (state.nightRoundIds.length) {
      state.peekIds = new Set(state.nightRoundIds);
      state.peekActive = true;
      state.peekSeen = true;
      clearTimeout(state.peekTimer);
      refreshLighting();
      updateNightUI();
      state.peekTimer = window.setTimeout(() => {
        state.peekActive = false;
        state.litIds.clear();
        refreshLighting();
        updateNightUI();
      }, ms(duration));
      return;
    }
    const free = freeTiles();
    if (!free.length) return;
    const ordered = free.slice().sort((a, b) => a.rank - b.rank);
    const count = Math.min(lightCount(), ordered.length);
    const start = state.scanCursor % ordered.length;
    const picked = [];
    for (let i = 0; i < count; i += 1) {
      picked.push(ordered[(start + i) % ordered.length]);
    }
    state.scanCursor = (start + count) % ordered.length;
    state.peekIds = new Set(picked.map((tile) => tile.id));
    state.peekActive = true;
    state.peekSeen = true;
    clearTimeout(state.peekTimer);
    refreshLighting();
    updateNightUI();
    state.peekTimer = window.setTimeout(() => {
      state.peekActive = false;
      state.litIds.clear();
      refreshLighting();
      updateNightUI();
    }, ms(duration));
  }

  function startNightRound(index = 0) {
    if (state.mode !== "night" || state.phase !== "playing") return;
    const rounds = state.nightRounds;
    if (!rounds.length) return;
    if (index >= rounds.length) {
      finishLevel();
      return;
    }
    clearTimeout(state.nightRoundTimer);
    state.nightRoundIndex = index;
    state.nightRoundIds = rounds[index].slice();
    state.nightRoundMatches = 0;
    const ids = new Set(state.nightRoundIds);
    for (const tile of state.tiles) {
      if (!tile.el) continue;
      const active = ids.has(tile.id) && tile.place === "board";
      tile.el.classList.toggle("is-round", active);
      if (active) tile.el.disabled = false;
    }
    state.peekIds = new Set(state.nightRoundIds);
    state.peekActive = true;
    state.peekSeen = true;
    state.litIds = new Set(state.nightRoundIds);
    state.nightRoundMisses = 0;
    refreshLighting();
    updateNightUI();
    // 越往后亮的时间越短，逼玩家提速
    const flashMs = ms(Math.max(1100, 2400 - index * 110));
    state.nightRoundTimer = window.setTimeout(() => {
      state.peekActive = false;
      state.litIds.clear();
      refreshLighting();
      updateNightUI();
    }, flashMs);
  }

  function advanceNightRound() {
    if (state.mode !== "night") return;
    // 整轮没点错：连段 +1，给分给金币
    if (state.nightRoundMisses === 0) {
      state.nightStreak += 1;
      const bonus = 80 * state.nightStreak;
      addScore(bonus, null, null);
      meta.coins += 1;
      saveMeta();
      showToast(`完美一轮 ×${state.nightStreak} · +${bonus} 分`, 1700);
    }
    const ids = new Set(state.nightRoundIds);
    for (const id of ids) {
      const tile = byId(id);
      if (!tile) continue;
      tile.place = "cleared";
      if (tile.el) tile.el.remove();
      state.trayEls.delete(id);
    }
    state.tray = state.tray.filter((id) => !ids.has(id));
    layoutTray();
    state.nightRoundIds = [];
    const next = state.nightRoundIndex + 1;
    if (next >= state.nightRounds.length) {
      state.busy = false;
      finishLevel();
      return;
    }
    state.phase = "playing";
    state.busy = false;
    startNightRound(next);
    updateHUD();
  }

  function startMemoryPreview(duration = 2200) {
    if (state.mode !== "night" || state.phase !== "playing") return;
    clearEchoes();
    state.memoryPreviewUntil = performance.now() + duration;
    clearTimeout(state.memoryPreviewTimer);
    refreshLighting();
    state.memoryPreviewTimer = window.setTimeout(() => {
      state.memoryPreviewUntil = 0;
      state.litIds.clear();
      clearEchoes();
      refreshLighting();
      startPeek(1400);
    }, ms(duration));
  }

  function activatePulse() {
    if (state.phase !== "playing" || state.busy || state.mode !== "night" || state.charge < chargeTarget() || pulseActive()) return;
    state.charge = 0;
    state.undoStack = [];
    state.peekActive = false;
    clearTimeout(state.peekTimer);
    state.peekIds.clear();
    state.pulseUntil = performance.now() + 8000 + state.mods.pulse * 5000;
    refreshLighting();
    flashBoard();
    audio.tone({ freq: 110, endFreq: 550, dur: 0.4, type: "triangle", gain: 0.08 });
    audio.noise({ from: 300, to: 4200, gain: 0.028, dur: 0.32 });
    const rect = dom.board.getBoundingClientRect();
    spawnRipple(rect.left + rect.width / 2, rect.top + rect.height / 2, "#fff4ad");
    showToast("光爆！全部顶层已照亮", 1800);
    clearTimeout(state.pulseTimer);
    schedulePulseEnd(8000 + state.mods.pulse * 5000);
    updateHUD();
  }

  function schedulePulseEnd(duration) {
    clearTimeout(state.pulseTimer);
    state.pulseTimer = setTimeout(() => {
      state.pulseUntil = 0;
      state.litIds.clear();
      refreshLighting();
    }, duration + 20);
  }

  function pausePlayClock() {
    if (state.clockPausedAt) return;
    state.clockPausedAt = performance.now();
    state.pausedPulse = Math.max(0, state.pulseUntil - performance.now());
    clearTimeout(state.pulseTimer);
    if (state.pausedPulse > 0) state.pulseUntil = Infinity;
    clearTimeout(state.comboHideTimer);
  }

  function resumePlayClock() {
    if (!state.clockPausedAt) return;
    const elapsed = performance.now() - state.clockPausedAt;
    if (state.comboExpiresAt > state.clockPausedAt) state.comboExpiresAt += elapsed;
    state.levelStartTime += elapsed;
    if (state.mode === "timed" && state.timeDeadline) state.timeDeadline += elapsed;
    if (state.pausedPulse > 0) {
      state.pulseUntil = performance.now() + state.pausedPulse;
      schedulePulseEnd(state.pausedPulse);
    }
    state.clockPausedAt = 0;
    state.pausedPulse = 0;
    if (state.combo >= 2) scheduleComboHide();
  }

  /* 限时冲刺模式：90 秒倒计时 */
  function stopTimedClock() {
    if (state.timedTimer) window.clearInterval(state.timedTimer);
    state.timedTimer = 0;
  }

  function timedRemaining() {
    if (!state.timeDeadline) return state.timeLimit || 0;
    return Math.max(0, state.timeDeadline - performance.now());
  }

  function startTimedClock() {
    stopTimedClock();
    if (state.mode !== "timed") return;
    if (!state.timeLimit) state.timeLimit = 90000;
    state.timeDeadline = performance.now() + state.timeLimit;
    state.timedTimer = window.setInterval(() => {
      if (state.mode !== "timed" || state.phase !== "playing" || state.clockPausedAt) return;
      if (timedRemaining() <= 0) {
        stopTimedClock();
        timeUp();
        return;
      }
      updateHUD();
    }, 200);
  }

  function timeUp() {
    if (state.phase !== "playing") return;
    stopTimedClock();
    state.phase = "timeout";
    state.busy = true;
    updateBest();
    audio.fail();
    updateHUD();
    showResult("timeout");
  }

  function offerUpgrade() {
    pausePlayClock();
    state.phase = "upgrade";
    state.busy = true;
    const kicker = dom.upgradeOverlay.querySelector(".upgrade-kicker");
    const title = dom.upgradeOverlay.querySelector(".upgrade-title");
    const copy = dom.upgradeOverlay.querySelector(".upgrade-copy");
    if (kicker) kicker.textContent = "PICK ONE / 三选一";
    if (title) title.textContent = "挑一张增效卡";
    if (copy) copy.textContent = "本关持续生效 · 选择时暂停连击计时";
    const seen = new Set();
    const candidates = [];
    const addPerk = (id) => {
      if (seen.has(id)) return;
      const perk = PERKS.find((item) => item.id === id);
      if (!perk || !perk.can()) return;
      seen.add(id);
      candidates.push(perk);
    };
    (PERK_POOL[state.mode] || PERK_POOL.classic).forEach(addPerk);
    // 保底：可叠加的分数/连击卡，保证永远能凑出 3 个选项
    ["score", "combo", "rewind"].forEach(addPerk);
    state.pendingPerks = shuffle(candidates).slice(0, 3);
    dom.upgradeOptions.innerHTML = state.pendingPerks.map((perk) => `<button type="button" class="upgrade-card" data-perk="${perk.id}"><span class="perk-symbol">${perk.symbol}</span><strong class="perk-name">${perk.name}</strong><span class="perk-description">${perk.description}</span><span class="perk-select">选择这颗 <i>↗</i></span></button>`).join("");
    dom.upgradeOptions.querySelectorAll("button").forEach((button) => button.addEventListener("click", () => chooseUpgrade(button.dataset.perk)));
    dom.upgradeOverlay.hidden = false;
    audio.levelUp();
    updateHUD();
    setTimeout(() => dom.upgradeOptions.querySelector("button")?.focus({ preventScroll: true }), 80);
  }

  function chooseUpgrade(id) {
    if (state.phase !== "upgrade") return;
    const perk = state.pendingPerks.find((item) => item.id === id);
    if (!perk) return;
    perk.apply();
    state.perks.push(perk.id);
    state.pendingPerks = [];
    state.nextUpgrade = state.matches + 12;
    state.undoStack = [];
    state.phase = "playing";
    state.busy = false;
    resumePlayClock();
    state.comboExpiresAt = performance.now() + 5200 + state.mods.combo * 4000;
    dom.upgradeOverlay.hidden = true;
    refreshLighting();
    updateHUD();
    updateTrayUI();
    fitStage();
    audio.start();
    showToast(`${perk.name} · 本关增效已生效`, 2100);
    scheduleHint();
  }

  function buildStartStrip() {
    const sample = shuffle(TYPES).slice(0, 60);
    const html = sample.concat(sample)
      .map((type) => {
        const rotate = rand(-7, 7).toFixed(1);
        return `<span class="strip-icon${type.dark ? " is-dark" : ""}" style="transform:rotate(${rotate}deg)" title="${type.name}">${iconMarkup(type)}</span>`;
      })
      .join("");
    dom.startStrip.innerHTML = html;
  }

  function buildGallery() {
    dom.galleryGrid.innerHTML = TYPES.map(
      (type, index) => `
        <div class="gallery-item${type.dark ? " is-dark" : ""}" data-type="${index}">
          <span class="gallery-emoji">${iconMarkup(type)}</span>
          <span class="gallery-name">${type.name}</span>
        </div>`
    ).join("");
  }

  function refreshGallery() {
    const active = new Set(state.palette);
    $$(".gallery-item", dom.galleryGrid).forEach((item) => {
      item.classList.toggle("is-active", active.has(Number(item.dataset.type)));
    });
  }

  function applyTypeVisual(el, type) {
    el.classList.toggle("is-dark", Boolean(type.dark));
    const icon = el.querySelector(".tile-icon, .tray-item-icon");
    if (icon) icon.innerHTML = iconMarkup(type);
  }

  function createTileElement(tile, index) {
    const type = typeOf(tile);
    const el = document.createElement("button");
    el.type = "button";
    el.className = "tile is-spawning";
    el.dataset.id = tile.id;
    el.style.setProperty("--x", `${tile.x}px`);
    el.style.setProperty("--y", `${tile.y}px`);
    el.style.setProperty("--z", String(10 + tile.layer * 10));
    el.style.setProperty("--rot", `${rand(-1.35, 1.35).toFixed(2)}deg`);
    const drop = state.fast ? 0 : tile.layer * 90 + index * 5 + rand(0, 130);
    el.style.setProperty("--drop-delay", `${drop}ms`);
    el.style.setProperty("--float-delay", `${Math.round(rand(-3200, 0))}ms`);
    applyTypeVisual(el, type);
    el.innerHTML = `
      <span class="tile-inner">
        <span class="tile-body">
          <span class="tile-icon"></span>
        </span>
      </span><span class="tile-beam" aria-hidden="true"></span><span class="tile-mystery" aria-hidden="true">·</span>`;
    el.querySelector(".tile-icon").innerHTML = iconMarkup(type);
    el.setAttribute("aria-label", `${type.name}图案，第 ${tile.layer + 1} 层`);
    el.addEventListener("click", () => {
      const nightRound = state.mode === "night" && state.nightRoundIds.includes(tile.id);
      if (state.phase !== "playing" || state.busy || tile.place !== "board" || (tile.blocked && !nightRound)) return;
      if (!spotlightAllows(tile)) return;
      pickTile(tile).catch(() => {});
    });
    const press = () => {
      const nightRound = state.mode === "night" && state.nightRoundIds.includes(tile.id);
      if (state.phase !== "playing" || state.busy || tile.place !== "board" || (tile.blocked && !nightRound)) return;
      if (!spotlightAllows(tile)) return;
      el.classList.add("is-pressing");
    };
    const release = () => el.classList.remove("is-pressing");
    el.addEventListener("pointerdown", press);
    el.addEventListener("pointerup", release);
    el.addEventListener("pointercancel", release);
    el.addEventListener("pointerleave", release);
    tile.el = el;
    return el;
  }

  /* ---------------------------------------------------------
     Level build
     --------------------------------------------------------- */
  function buildLevel(level, options = {}) {
    const { preview = false } = options;
    clearTimeout(state.spawnTimer);
    clearTimeout(state.comboHideTimer);
    clearTimeout(state.pulseTimer);
    clearTimeout(state.memoryPreviewTimer);
    clearTimeout(state.peekTimer);
    state.memoryPreviewUntil = 0;
    state.peekActive = false;
    state.peekIds.clear();
    state.peekSeen = false;
    state.peekCharges = 0;
    state.nightRounds = [];
    state.nightRoundIndex = 0;
    state.nightRoundIds = [];
    state.nightRoundMatches = 0;
    clearTimeout(state.nightRoundTimer);
    state.peekRevealUntil = 0;
    clearTimeout(state.peekRevealTimer);
    document.body.classList.remove("is-lower-reveal");
    clearHoverGhosts();
    state.clockPausedAt = 0;
    state.pausedPulse = 0;
    state.traySize = CFG.traySize + meta.upgrades.tray + (state.mode === "easy" ? 2 : state.mode === "timed" ? 1 : 0);
    state.mods = { lights: 0, battery: 0, pulse: 0, combo: 0, score: 0, echo: 0, lens: 0 };
    state.perks = [];
    state.pendingPerks = [];
    state.matches = 0;
    state.ruleCap = 0;
    state.ruleGoal = 1;
    state.ruleLayers = 0;
    state.rules = pickLevelRules(level);
    state.level = level;
    state.goal = state.mode === "timed" ? 0 : Math.round(700 * Math.pow(1.3, level - 1) * state.ruleGoal * (state.nodeGoalMult || 1));
    state.bossMax = state.goal;
    state.bossHp = state.goal;
    state.selfMax = 100;
    state.selfHp = 100;
    state.attackCount = 0;
    state.bossAtk = 10 + Math.round(level * 2.2);
    state.bossName = [ "饿肚子的小行星", "贪吃的小行星", "结壳的小行星", "长树的小行星" ][Math.min(3, Math.floor((level - 1) / 2))];
    state.nightStreak = 0;
    state.nightRoundMisses = 0;
    state.spotCharge = 0;
    state.spotRevealUntil = 0;
    if (dom.spotlightVeil) dom.spotlightVeil.style.opacity = "1";
    state.nextUpgrade = 6;
    state.charge = 0;
    state.pulseUntil = 0;
    state.scanCursor = 0;
    state.beamAnchor = null;
    state.litIds.clear();
    Object.assign(state.cursor, { active: false, moved: false, x: -1000, y: -1000, nx: 0, ny: 0 });
    if (dom.upgradeOverlay) dom.upgradeOverlay.hidden = true;
    buildTraySlots();

    state.level = level;
    state.phase = preview ? "idle" : "playing";
    state.busy = true;
    state.ready = true;
    state.combo = 0;
    state.maxCombo = 0;
    state.comboExpiresAt = 0;
    state.tray = [];
    state.trayEls.clear();
    state.tiles = [];
    state.tileMap.clear();
    state.undoStack = [];
    state.undos = 3 + meta.upgrades.undo + (state.mode === "easy" ? 1 : state.mode === "timed" ? -1 : 0);
    state.shuffles = 1 + (state.mode === "easy" ? 1 : 0);
    state.undos += state.bonusUndo || 0;
    state.shuffles += state.bonusShuffle || 0;
    state.bonusUndo = 0;
    state.bonusShuffle = 0;
    state.rules.forEach((rule) => rule.apply());
    state.timeLimit = state.mode === "timed" ? 90000 : 0;
    state.timeDeadline = 0;
    stopTimedClock();
    state.revived = false;
    state.peekCharges = 0;
    state.spotlightRadius = spotlightBaseRadius();
    state.spotlightX = -999;
    state.spotlightY = -999;
    state.spotlightInside = false;
    if (typeof clearSpotlight === "function") clearSpotlight();
    state.levelMoves = 0;
    const THEMES = ["food", "fantasy", "adventure", "furniture", "home"];
    const themePool = state.theme ? THEMES.filter((theme) => theme !== state.theme) : THEMES.slice();
    state.theme = themePool[Math.floor(Math.random() * themePool.length)] || "food";
    state.themeBag = [];
    state.palette = choosePalette(level);
    if (!preview) state.levelStartScore = state.score;
    state.levelStartTime = performance.now();

    dom.trayItems.innerHTML = "";
    dom.tiles.innerHTML = "";
    dom.comboBadge.classList.remove("is-show", "is-pop");
    dom.trayShell.classList.remove("is-danger");
    dom.boardClearFlash.classList.remove("is-on");
    if (dom.boardClearFlash.getAnimations) dom.boardClearFlash.getAnimations().forEach((a) => a.cancel());
    dom.undoBtn.disabled = true;
    dom.shuffleBtn.disabled = true;

    let tiles;
    for (let layoutAttempt = 0; layoutAttempt < 6; layoutAttempt += 1) {
      const positions = makePositions();
      tiles = positions.map((position, index) => ({
        ...position,
        id: `tile-${level}-${index}-${Math.random().toString(36).slice(2, 7)}`,
        type: 0,
        rank: index,
        blocked: false,
        place: "board",
        el: null
      }));
      const tripleCount = Math.floor(tiles.length / 3);
      if (state.palette.length > tripleCount) {
        state.palette = state.palette.slice(0, tripleCount);
      }
      assignTypes(tiles, state.palette);
      if (state.layerStats.unique === state.layerStats.total) break;
    }

    if (state.mode === "night") setupNightRounds(tiles);
    state.tiles = tiles;
    state.levelTileCount = tiles.length;
    state.layerTotal = tiles.reduce((max, tile) => Math.max(max, tile.layer), 0) + 1;
    tiles.forEach((tile) => state.tileMap.set(tile.id, tile));

    const fragment = document.createDocumentFragment();
    tiles.forEach((tile, index) => {
      fragment.appendChild(createTileElement(tile, index));
    });
    dom.tiles.appendChild(fragment);

    const maxDelay = state.fast ? 0 : tiles.reduce((max, tile) => Math.max(max, tile.layer * 90 + 130), 0);
    state.spawnUntil = performance.now() + maxDelay + (state.fast ? 120 : 700);

    // A first blocked-state pass before the tower is shown.
    computeBlocked(true);
    updateHUD();
    updateTrayUI();
    refreshGallery();

    state.spawnTimer = setTimeout(() => {
      tiles.forEach((tile) => {
        if (!tile.el) return;
        tile.el.classList.remove("is-spawning");
        tile.el.classList.add("is-settled");
      });
    }, maxDelay + (state.fast ? 80 : 690));

    if (!preview) {
      const waitForSpawn = Math.max(0, state.spawnUntil - performance.now());
      setTimeout(() => {
        if (state.phase !== "playing") return;
        state.busy = false;
        updateHUD();
        if (state.rules.length) {
          showToast(`本关规则 · ${state.rules.map((rule) => `${rule.name}（${rule.desc}）`).join(" + ")}`, 2600);
        }
        if (state.mode === "night" && state.gameplayStarted && state.nightRounds.length && !state.nightRoundIds.length) {
          startNightRound(0);
        }
      }, waitForSpawn + 60);
    }
  }

  /* ---------------------------------------------------------
     Blocking / HUD
     --------------------------------------------------------- */
  function computeBlocked(initial = false) {
    const board = state.tiles.filter((tile) => tile.place === "board");
    for (const tile of state.tiles) {
      if (tile.place !== "board") continue;
      let blocked = false;
      for (const other of board) {
        if (other !== tile && other.layer > tile.layer && overlaps(tile, other)) {
          blocked = true;
          break;
        }
      }
      const wasBlocked = tile.blocked;
      const wasFree = !tile.blocked;
      tile.blocked = blocked;
      if (tile.el) {
        tile.el.classList.toggle("is-blocked", blocked);
        tile.el.classList.toggle("is-free", !blocked);
        tile.el.disabled = blocked;
        if (!blocked && wasBlocked && !initial && tile.el.classList.contains("is-settled")) {
          tile.el.classList.remove("just-free");
          void tile.el.offsetWidth;
          tile.el.classList.add("just-free");
          setTimeout(() => tile.el && tile.el.classList.remove("just-free"), 520);
        }
        if (blocked && wasFree && !initial) {
          // A theoretical re-block after undo/shuffle; keep the visual honest.
          tile.el.classList.remove("just-free");
        }
      }
    }
    // Classic is a deliberate bottleneck: never more than 8 pickable cards.
    // Easy/timed widen the window so there is always something to clear.
    if (state.mode === "classic" || state.mode === "easy" || state.mode === "timed") {
      const pickableCap = (state.mode === "classic" ? 8 : 12) + (state.ruleCap || 0);
      const freeNow = board.filter((tile) => !tile.blocked);
      if (freeNow.length > pickableCap) {
        freeNow.sort((a, b) => b.layer - a.layer || b.rank - a.rank);
        for (const extra of freeNow.slice(pickableCap)) {
          extra.blocked = true;
          if (extra.el) {
            extra.el.classList.remove("is-free", "just-free");
            extra.el.classList.add("is-blocked");
            extra.el.disabled = true;
          }
        }
      }
    }

    if (state.mode === "night" && state.nightRoundIds.length) {
      const roundIds = new Set(state.nightRoundIds);
      for (const tile of state.tiles) {
        if (!tile.el || !roundIds.has(tile.id)) continue;
        tile.el.classList.add("is-round");
        tile.el.disabled = false;
      }
    }

    refreshLighting();
    updateHUD();
  }

  function bump(el) {
    if (!el) return;
    el.classList.remove("is-bumping");
    void el.offsetWidth;
    el.classList.add("is-bumping");
  }

  function setNumber(el, value, animate = true) {
    const text = typeof value === "number" ? value.toLocaleString("zh-CN") : String(value);
    if (el.textContent !== text) {
      el.textContent = text;
      if (animate) bump(el);
    }
  }

  function updatePeekUI() {
    if (!dom.peekBtn) return;
    const available = state.mode === "classic" && state.peekCharges > 0;
    dom.peekBtn.hidden = !available;
    dom.peekCount.textContent = String(state.peekCharges);
    dom.peekBtn.disabled = state.busy || state.phase !== "playing";
  }

  function usePeek() {
    if (state.mode !== "classic" || state.phase !== "playing" || state.busy) return;
    if (state.peekCharges <= 0) return;
    state.peekCharges -= 1;
    state.peekRevealUntil = performance.now() + 2600;
    clearTimeout(state.peekRevealTimer);
    $$(".tile.is-peek-ghost", dom.tiles).forEach((el) => el.classList.remove("is-peek-ghost"));
    const info = nextLayerInfo();
    if (info) info.tiles.forEach((tile) => tile.el.classList.add("is-peek-ghost"));
    audio.tone({ freq: 320, endFreq: 900, dur: 0.18, type: "sine", gain: 0.035 });
    state.peekRevealTimer = window.setTimeout(() => {
      state.peekRevealUntil = 0;
      $$(".tile.is-peek-ghost", dom.tiles).forEach((el) => el.classList.remove("is-peek-ghost"));
      updatePeekUI();
    }, ms(2600));
    updatePeekUI();
  }

  function clearHoverGhosts() {
    if (dom.board) dom.board.classList.remove("is-xray");
    $$(".tile.is-hover-ghost", dom.tiles).forEach((el) => el.classList.remove("is-hover-ghost"));
  }

  function nextLayerInfo() {
    const boardTiles = state.tiles.filter((tile) => tile.place === "board");
    if (!boardTiles.length) return null;
    const topLayer = Math.max(...boardTiles.map((tile) => tile.layer));
    const nextLayer = topLayer - 1;
    return {
      topLayer,
      nextLayer,
      tiles: boardTiles.filter((tile) => tile.layer === nextLayer && tile.blocked && tile.el)
    };
  }

  function updateHoverGhosts() {
    state.hoverRaf = 0;
    if (state.mode !== "classic" || !state.gameplayStarted || !dom.startOverlay.hidden || !dom.introOverlay.hidden) {
      clearHoverGhosts();
      return;
    }

    // Exactly one card under the pointer, from any layer. If it is dark,
    // float only that card's icon; the top/free card is already visible.
    let hoverTile = null;
    for (const tile of state.tiles) {
      if (tile.place !== "board" || !tile.el) continue;
      if (
        state.hoverX >= tile.x &&
        state.hoverX <= tile.x + CFG.tile &&
        state.hoverY >= tile.y &&
        state.hoverY <= tile.y + CFG.tile
      ) {
        if (!hoverTile || tile.layer > hoverTile.layer) hoverTile = tile;
      }
    }

    const keep = new Set();
    if (hoverTile && hoverTile.blocked) keep.add(hoverTile.id);
    for (const tile of state.tiles) {
      if (!tile.el || tile.place !== "board") continue;
      tile.el.classList.toggle("is-hover-ghost", keep.has(tile.id));
    }
  }

  function onBoardPointerMove(event) {
    if (state.mode === "spotlight") {
      updateSpotlight(event);
      return;
    }
    if (state.mode !== "classic") return;
    if (dom.board && event) {
      const rect = dom.board.getBoundingClientRect();
      if (rect.width && rect.height) {
        state.hoverX = ((event.clientX - rect.left) / rect.width) * CFG.boardW;
        state.hoverY = ((event.clientY - rect.top) / rect.height) * CFG.boardH;
      }
    }
    if (!state.hoverRaf) state.hoverRaf = requestAnimationFrame(updateHoverGhosts);
  }

  function onBoardPointerLeave() {
    clearHoverGhosts();
    clearSpotlight();
  }

  function clearSpotlight() {
    state.spotlightInside = false;
    state.spotlightX = -999;
    state.spotlightY = -999;
    if (dom.spotlightVeil) dom.spotlightVeil.style.background = "#000";
    if (dom.board) dom.board.classList.remove("is-spotlight-on");
  }

  /* 探照模式：连点 4 张充能一次「全亮扫描」 */
  function applySpotReveal() {
    if (!dom.spotlightVeil) return;
    state.spotRevealUntil = performance.now() + 2000;
    dom.spotlightVeil.style.opacity = "0";
    showToast("扫描充能 · 全亮 2 秒", 1500);
    audio.levelUp();
    window.setTimeout(() => {
      state.spotRevealUntil = 0;
      if (dom.spotlightVeil) dom.spotlightVeil.style.opacity = "1";
    }, 2000);
  }

  function updateSpotlight(event) {
    if (state.mode !== "spotlight" || !dom.board || !event) return;
    if (state.spotRevealUntil > performance.now()) return;
    const rect = dom.board.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const scale = rect.width / CFG.boardW;
    const localX = event.clientX - rect.left;
    const localY = event.clientY - rect.top;
    const designX = localX / scale;
    const designY = localY / scale;
    if (designX < 0 || designY < 0 || designX > CFG.boardW || designY > CFG.boardH) {
      clearSpotlight();
      return;
    }
    state.spotlightX = designX;
    state.spotlightY = designY;
    state.spotlightInside = true;
    dom.board.classList.add("is-spotlight-on");
    if (dom.spotlightVeil) {
      const radius = Math.max(1, state.spotlightRadius * scale);
      const soft = Math.max(8, 28 * scale);
      dom.spotlightVeil.style.background = `radial-gradient(circle at ${localX}px ${localY}px, transparent 0 ${Math.max(0, radius - soft)}px, rgba(0,0,0,.72) ${Math.max(1, radius - 5)}px, #000 ${radius}px)`;
    }
  }

  function spotlightAllows(tile) {
    if (state.mode !== "spotlight") return true;
    if (state.spotRevealUntil > performance.now()) return true;
    if (!state.spotlightInside) return false;
    const dx = tile.x + CFG.tile / 2 - state.spotlightX;
    const dy = tile.y + CFG.tile / 2 - state.spotlightY;
    return Math.hypot(dx, dy) <= state.spotlightRadius;
  }

  function hash3(x, y, z) {
    const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
    return n - Math.floor(n);
  }

  function noise3(x, y, z) {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const iz = Math.floor(z);
    let fx = x - ix;
    let fy = y - iy;
    let fz = z - iz;
    fx = fx * fx * (3 - 2 * fx);
    fy = fy * fy * (3 - 2 * fy);
    fz = fz * fz * (3 - 2 * fz);
    const lerp = (a, b, t) => a + (b - a) * t;
    return lerp(
      lerp(
        lerp(hash3(ix, iy, iz), hash3(ix + 1, iy, iz), fx),
        lerp(hash3(ix, iy + 1, iz), hash3(ix + 1, iy + 1, iz), fx),
        fy
      ),
      lerp(
        lerp(hash3(ix, iy, iz + 1), hash3(ix + 1, iy, iz + 1), fx),
        lerp(hash3(ix, iy + 1, iz + 1), hash3(ix + 1, iy + 1, iz + 1), fx),
        fy
      ),
      fz
    );
  }

  function fbm3(x, y, z) {
    let value = 0;
    let amp = 0.5;
    for (let i = 0; i < 4; i += 1) {
      value += amp * noise3(x, y, z);
      x = x * 2.03 + 11.7;
      y = y * 2.03 + 7.3;
      z = z * 2.03 + 5.1;
      amp *= 0.5;
    }
    return value;
  }

  function planetShade(value) {
    const v = Math.max(0, Math.min(0.999, value));
    const palette = ["#000", "#1c1c1c", "#3c3c3c", "#666", "#929292", "#c4c4c4", "#fff"];
    return palette[Math.floor(v * palette.length)];
  }

  let metaPlanetRaf = 0;
  let metaPlanetAngle = 0;

  /* Blender 渲的 5 个阶段 × 16 帧旋转序列；加载失败时退回程序化像素球 */
  const PLANET_FRAMES = 16;
  const planetSprites = new Map();

  function planetSprite(stage) {
    const index = Math.max(0, Math.min(4, Math.round(stage) || 0));
    if (!planetSprites.has(index)) {
      const img = new Image();
      img.src = `planet-${index}.png`;
      planetSprites.set(index, img);
    }
    return planetSprites.get(index);
  }

  function drawPlanetFrame(ctx, canvas, stage) {
    const img = planetSprite(stage);
    if (!img || !img.complete || !img.naturalWidth) return false;
    const frameW = img.naturalWidth / PLANET_FRAMES;
    const frame = Math.floor(performance.now() / 110) % PLANET_FRAMES;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, frame * frameW, 0, frameW, img.naturalHeight, 0, 0, canvas.width, canvas.height);
    return true;
  }

  /* 标题星球和星球酒馆共用同一个像素渲染器：
     阶段决定地貌（星核 → 地壳 → 海洋 → 大气 → 宜居 + 行星环），
     seed 决定同一阶段下每个玩家自己那颗星球的表面。 */
  function drawPlanetPixels(ctx, size, cells, angle, stage, seed) {
    const cell = size / cells;
    const tilt = 0.28 + ((seed % 13) / 13) * 0.12;
    const cosT = Math.cos(tilt);
    const sinT = Math.sin(tilt);
    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);
    const light = [-0.6, 0.5, 0.6];
    const lightLen = Math.hypot(light[0], light[1], light[2]);
    const spin = (seed % 997) * 0.011;

    for (let py = 0; py < cells; py += 1) {
      for (let px = 0; px < cells; px += 1) {
        const u = ((px + 0.5) / cells) * 2 - 1;
        const v = ((py + 0.5) / cells) * 2 - 1;
        const d = u * u + v * v;

        // 「宜居行星」外面那圈倾斜的环：球外画，球面前半圈压在上面。
        const rr = Math.hypot(u, v / 0.24);
        const onRing = stage >= 4 && rr > 0.6 && rr < 1.02;
        const ringLum = onRing
          ? (1 - (Math.abs(rr - 0.81) / 0.21) * 0.5) * (0.62 + hash3(Math.floor((rr - 0.6) * 26) + spin, 2.3, 5.1) * 0.38)
          : 0;

        if (d > 1) {
          if (onRing) {
            ctx.fillStyle = planetShade(ringLum);
            ctx.fillRect(px * cell, py * cell, Math.ceil(cell), Math.ceil(cell));
            continue;
          }
          if (stage >= 2 && d < 1.045) {
            const side = Math.max(0, u * -0.45 + v * 0.55 + 0.35);
            if (side > 0.42) {
              ctx.fillStyle = planetShade(0.5 + side * 0.35);
              ctx.fillRect(px * cell, py * cell, Math.ceil(cell), Math.ceil(cell));
            }
          }
          continue;
        }

        const nz = Math.sqrt(1 - d);
        const p = [
          u * cosA + nz * sinA,
          v,
          -u * sinA + nz * cosA
        ];
        const tilted = [
          p[0],
          p[1] * cosT + p[2] * sinT,
          -p[1] * sinT + p[2] * cosT
        ];

        let lum = 0.1;
        if (stage === 0) {
          const h = fbm3(tilted[0] * 2.1 + spin + 4.2, tilted[1] * 2.1 + 8.3, tilted[2] * 2.1 + 1.7);
          const crack = Math.abs(h - 0.48);
          lum = crack < 0.02 ? 1 : crack < 0.05 ? 0.66 : 0.4 + h * 0.32;
        } else if (stage === 1) {
          const h = fbm3(tilted[0] * 2.6 + spin, tilted[1] * 2.6, tilted[2] * 2.6);
          lum = 0.25 + h * 0.48;
          if (h > 0.62) lum = 0.7;
          if (Math.abs(tilted[1]) > 0.82) lum *= 0.72;
        } else {
          const h = fbm3(tilted[0] * 2.3 + spin + 2.7, tilted[1] * 2.3 + 1.1, tilted[2] * 2.3 + 6.2);
          const sea = stage === 2 ? 0.5 : 0.42;
          if (h < sea) lum = 0.035 + (h / sea) * 0.12;
          else lum = 0.48 + (h - sea) * 0.9;
          if (Math.abs(tilted[1]) > 0.78) lum = 0.92;
          const cloud = fbm3(tilted[0] * 4.1 + 9 + spin, tilted[1] * 4.1 + 2, tilted[2] * 4.1 + 4);
          const cover = stage === 2 ? 0.16 : stage === 3 ? 0.5 : 0.32;
          if (cloud > 0.7 - cover * 0.22) lum = 0.94;
        }

        const ndl = Math.max(0, (u * light[0] + v * light[1] + nz * light[2]) / lightLen);
        const band = Math.floor(ndl * 3 + 0.35) / 3;
        lum *= stage === 0 ? 0.82 + band * 0.3 : 0.62 + band * 0.5;
        if (d > 0.92 && ndl > 0.12) lum = Math.max(lum, stage >= 2 ? 0.86 : 0.68);
        if (stage === 0) lum = Math.max(lum, 0.24);
        // 环的前半圈压在球面上，这样「宜居行星」一眼能和上一阶区分开。
        if (onRing && v > 0.05) lum = Math.max(lum, ringLum * 0.95);
        ctx.fillStyle = planetShade(lum);
        ctx.fillRect(px * cell, py * cell, Math.ceil(cell), Math.ceil(cell));
      }
    }
  }

  function drawMetaPlanet(angle = metaPlanetAngle) {
    const canvas = dom.metaPlanet;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (drawPlanetFrame(ctx, canvas, meta.stage)) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawPlanetPixels(ctx, canvas.width, 72, angle, meta.stage, meta.planetSeed || 0);
  }

  function startMetaPlanetLoop() {
    if (metaPlanetRaf || !dom.planetOverlay || dom.planetOverlay.hidden) return;
    let last = 0;
    const frame = (now) => {
      if (!dom.planetOverlay || dom.planetOverlay.hidden) {
        metaPlanetRaf = 0;
        return;
      }
      if (now - last > 42) {
        metaPlanetAngle += 0.045;
        drawMetaPlanet(metaPlanetAngle);
        last = now;
      }
      metaPlanetRaf = requestAnimationFrame(frame);
    };
    metaPlanetRaf = requestAnimationFrame(frame);
  }

  let planetPage = 0;
  let planetDustShown = 0;
  let planetDustRaf = 0;
  let planetNewRelic = "";

  function animatePlanetDust(target) {
    const from = planetDustShown;
    const started = performance.now();
    cancelAnimationFrame(planetDustRaf);
    const frame = (now) => {
      const t = Math.min(1, (now - started) / 420);
      const eased = 1 - Math.pow(1 - t, 3);
      planetDustShown = from + (target - from) * eased;
      if (dom.stardustValue) {
        dom.stardustValue.textContent = Math.round(planetDustShown).toLocaleString("zh-CN");
      }
      if (t < 1) planetDustRaf = requestAnimationFrame(frame);
      else planetDustShown = target;
    };
    planetDustRaf = requestAnimationFrame(frame);
  }

  function showPlanetNote(message) {
    if (!dom.planetNote) return;
    dom.planetNote.textContent = message;
    dom.planetNote.hidden = false;
    clearTimeout(planetNoteTimer);
    planetNoteTimer = window.setTimeout(() => {
      if (dom.planetNote) dom.planetNote.hidden = true;
    }, 2400);
  }
  let planetNoteTimer = 0;

  function renderPlanetPanel() {
    if (!dom.planetOverlay) return;
    const stage = PLANET_STAGES[meta.stage] || PLANET_STAGES[0];
    const next = PLANET_STAGES[meta.stage + 1];
    if (dom.planetName) dom.planetName.textContent = stage.name;
    if (dom.planetDesc) dom.planetDesc.textContent = stage.desc;
    if (dom.planetStageLabel) {
      dom.planetStageLabel.textContent = `${String(meta.stage + 1).padStart(2, "0")} / ${String(PLANET_STAGES.length).padStart(2, "0")}`;
    }
    if (dom.planetOutput) dom.planetOutput.textContent = `产出加成 +${Math.round(meta.stage * 5)}%`;
    animatePlanetDust(Math.round(meta.stardust));
    if (dom.coinsValue) dom.coinsValue.textContent = Math.round(meta.coins).toLocaleString("zh-CN");

    // 星球上那棵树跟着通关次数长大；过了几关才有石头。
    const clears = meta.clears || 0;
    const treeByClears = [0, 0, 1, 1, 2, 2, 3, 3, 3, 4];
    const treeStage = treeByClears[Math.min(clears, treeByClears.length - 1)];
    if (dom.planetTree) {
      dom.planetTree.src = `tree-${treeStage}.png`;
      dom.planetTree.hidden = false;
    }
    if (dom.planetRock) {
      dom.planetRock.src = "rock.png";
      dom.planetRock.hidden = clears < 4;
    }
    if (dom.planetProgress) {
      dom.planetProgress.innerHTML = PLANET_STAGES.map((_, index) => `<i class="${index <= meta.stage ? "is-on" : ""}"></i>`).join("");
    }
    if (dom.growBtn) {
      if (!next) {
        dom.growBtn.textContent = "已演化完成";
        dom.growBtn.disabled = true;
      } else {
        dom.growBtn.textContent = `进化　✦ ${next.cost}`;
        dom.growBtn.disabled = meta.stardust < next.cost;
      }
    }

    const upgradeInfo = {
      tray: { max: 2, cost: 160 },
      undo: { max: 2, cost: 140 },
      lens: { max: 2, cost: 220 }
    };
    for (const key of Object.keys(upgradeInfo)) {
      const card = dom.shopCards && dom.shopCards.find((item) => item.dataset.upgrade === key);
      if (!card) continue;
      const info = upgradeInfo[key];
      const level = meta.upgrades[key] || 0;
      const maxed = level >= info.max;
      card.disabled = maxed || meta.stardust < info.cost;
      const levelEl = card.querySelector(".planet-upgrade-meta i");
      const costEl = card.querySelector(".planet-upgrade-meta em");
      if (levelEl) levelEl.textContent = `${level} / ${info.max}`;
      if (costEl) costEl.textContent = maxed ? "已满级" : `✦ ${info.cost}  +`;
    }
    if (dom.drawRelicBtn) {
      dom.drawRelicBtn.disabled = meta.stardust < 90 || meta.owned.length >= RELICS.length;
      dom.drawRelicBtn.textContent = meta.owned.length >= RELICS.length ? "已集齐" : "抽取遗物　✦ 90";
    }
    const canSupply = state.phase === "playing";
    dom.supplyBtns?.forEach((btn) => {
      const price = SUPPLY_PRICE[btn.dataset.supply] || 0;
      btn.disabled = !canSupply || meta.coins < price;
    });
    if (dom.supplyTip) {
      dom.supplyTip.textContent = canSupply
        ? `金币 ${meta.coins} · 买了立刻生效`
        : "对局中打开星球酒馆才能补给";
    }

    if (dom.relicShelf) {
      const pages = Math.max(1, Math.ceil(meta.owned.length / 5));
      planetPage = clamp(planetPage, 0, pages - 1);
      const visible = meta.owned.slice(planetPage * 5, planetPage * 5 + 5);
      const slots = [];
      for (let index = 0; index < 5; index += 1) {
        const id = visible[index];
        const relic = id ? RELICS.find((item) => item.id === id) : null;
        if (!relic) {
          slots.push(`<span class="relic-slot is-empty"><small>未发现</small></span>`);
          continue;
        }
        const equipped = meta.equipped.includes(relic.id);
        const fresh = relic.id === planetNewRelic ? " is-new" : "";
        slots.push(`<button class="relic-slot${equipped ? " is-equipped" : ""}${fresh}" data-relic="${relic.id}" type="button" title="${relic.desc}">
          <img src="icons/${relic.file}.png" alt="">
          <strong>${relic.name}</strong>
          <small>${equipped ? "已装备" : "点击装备"}</small>
        </button>`);
      }
      dom.relicShelf.innerHTML = slots.join("");
      if (dom.relicTitle) dom.relicTitle.textContent = `遗物 · 已装备 ${meta.equipped.length} / 3`;
      if (dom.relicPage) dom.relicPage.textContent = `${planetPage + 1} / ${pages}`;
      if (dom.relicPrev) dom.relicPrev.disabled = planetPage <= 0;
      if (dom.relicNext) dom.relicNext.disabled = planetPage >= pages - 1;
      if (dom.relicTip) {
        const focused = visible.map((id) => RELICS.find((item) => item.id === id)).find(Boolean);
        dom.relicTip.textContent = meta.owned.length
          ? focused
            ? `${focused.name} · ${focused.desc}`
            : "点击遗物装备或卸下，最多带上 3 件。"
          : "花费 90 星尘，发现你的第一件遗物。";
      }
    }
    if (dom.planetOverlay && !dom.planetOverlay.hidden) startMetaPlanetLoop();
    else drawMetaPlanet(metaPlanetAngle);
  }

  function spawnPlanetParticles(count = 20) {
    if (!dom.planetPanel) return;
    for (let i = 0; i < count; i += 1) {
      const particle = document.createElement("span");
      particle.className = "planet-particle";
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.3;
      const dist = 90 + Math.random() * 140;
      particle.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      particle.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
      particle.style.setProperty("--delay", `${Math.random() * 100}ms`);
      dom.planetPanel.appendChild(particle);
      window.setTimeout(() => particle.remove(), 900);
    }
  }

  function openPlanet() {
    if (!dom.planetOverlay) return;
    if (!dom.galleryOverlay.hidden) closeGallery();
    if (state.phase === "playing" && !state.busy) pausePlayClock();
    planetPage = 0;
    planetDustShown = 0;
    planetNewRelic = "";
    dom.planetOverlay.hidden = false;
    if (dom.planetPanel) {
      dom.planetPanel.classList.remove("is-open");
      void dom.planetPanel.offsetWidth;
      dom.planetPanel.classList.add("is-open");
    }
    renderPlanetPanel();
    startMetaPlanetLoop();
    audio.ui();
  }

  function closePlanet() {
    if (!dom.planetOverlay) return;
    dom.planetOverlay.hidden = true;
    if (dom.planetPanel) dom.planetPanel.classList.remove("is-open");
    if (metaPlanetRaf) cancelAnimationFrame(metaPlanetRaf);
    metaPlanetRaf = 0;
    cancelAnimationFrame(planetDustRaf);
    clearTimeout(planetNoteTimer);
    if (state.phase === "playing") resumePlayClock();
    updateHUD();
    audio.ui();
  }

  /* ---------------------------------------------------------
     Save panel · 存档码
     --------------------------------------------------------- */
  const SAVE_CODE_PREFIX = "FTN1.";

  function encodeBase64(text) {
    try {
      const bytes = new TextEncoder().encode(text);
      let binary = "";
      bytes.forEach((byte) => { binary += String.fromCharCode(byte); });
      return btoa(binary);
    } catch (err) {
      return btoa(unescape(encodeURIComponent(text)));
    }
  }

  function decodeBase64(text) {
    try {
      const binary = atob(text);
      const bytes = new Uint8Array(binary.length);
      for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
      return new TextDecoder().decode(bytes);
    } catch (err) {
      return decodeURIComponent(escape(atob(text)));
    }
  }

  function saveSnapshot() {
    return {
      app: "food-tower",
      v: SAVE_VERSION,
      t: Date.now(),
      d: {
        meta,
        best: Math.max(0, Math.round(Number(state.best) || 0)),
        sound: state.soundOn !== false
      }
    };
  }

  function buildSaveCode() {
    return SAVE_CODE_PREFIX + encodeBase64(JSON.stringify(saveSnapshot())).replace(/=+$/, "");
  }

  function importSaveCode(raw) {
    const text = String(raw || "").replace(/\s+/g, "");
    if (!text) return "empty";
    const body = text.indexOf(SAVE_CODE_PREFIX) === 0 ? text.slice(SAVE_CODE_PREFIX.length) : text;
    let parsed;
    try {
      parsed = JSON.parse(decodeBase64(body));
    } catch (err) {
      return "bad-code";
    }
    const incoming = parsed && parsed.d ? parsed.d : parsed;
    if (!incoming || typeof incoming !== "object" || !incoming.meta || typeof incoming.meta !== "object") {
      return "bad-code";
    }
    meta = sanitizeMeta(incoming.meta);
    state.best = Math.max(0, Math.round(Number(incoming.best) || 0));
    state.soundOn = incoming.sound !== false;
    audio.enabled = state.soundOn;
    SaveStore.data.meta = meta;
    SaveStore.data.best = state.best;
    SaveStore.data.sound = state.soundOn;
    SaveStore.flush();
    return "ok";
  }

  function saveStatusText() {
    const ctx = SaveStore.ctx;
    if (ctx.local && ctx.cookie) return "已保存 · 本地存储 + 备份位 + Cookie 三份";
    if (ctx.local) return "已保存 · 本地存储 + 备份位（Cookie 不可用）";
    if (ctx.cookie) return "已保存 · Cookie 备份（本地存储被浏览器禁用）";
    return "⚠ 本机禁止写入存储 · 请复制存档码自己保管";
  }

  function refreshSavePanel() {
    if (!dom.saveOverlay) return;
    if (dom.saveStatus) dom.saveStatus.textContent = saveStatusText();
    if (dom.saveTime) {
      dom.saveTime.textContent = SaveStore.ctx.wroteAt
        ? new Date(SaveStore.ctx.wroteAt).toLocaleString("zh-CN", { hour12: false })
        : "尚未保存";
    }
    if (dom.saveDust) dom.saveDust.textContent = String(Math.round(meta.stardust));
    if (dom.saveBest) dom.saveBest.textContent = (Number(state.best) || 0).toLocaleString("zh-CN");
    if (dom.saveHint) {
      const notes = [];
      if (SaveStore.ctx.migrated) notes.push("已从旧版存档迁移");
      if (SaveStore.ctx.restoredFrom) notes.push(`已从${SaveStore.ctx.restoredFrom}恢复`);
      if (SaveStore.ctx.corrupt) notes.push(`跳过 ${SaveStore.ctx.corrupt} 份损坏数据`);
      notes.push(`存档引擎 v${SAVE_VERSION} · 构建 ${SAVE_BUILD}`);
      dom.saveHint.textContent = notes.join(" · ");
    }
  }

  function openSavePanel() {
    if (!dom.saveOverlay) return;
    dom.saveOverlay.hidden = false;
    if (dom.saveCode) dom.saveCode.value = buildSaveCode();
    refreshSavePanel();
    audio.ui();
  }

  function closeSavePanel() {
    if (!dom.saveOverlay) return;
    dom.saveOverlay.hidden = true;
    audio.ui();
  }

  function copySaveCode() {
    if (!dom.saveCode) return;
    if (!dom.saveCode.value) dom.saveCode.value = buildSaveCode();
    const code = dom.saveCode.value;
    const fallback = () => {
      try {
        dom.saveCode.focus();
        dom.saveCode.select();
        document.execCommand("copy");
        showToast("存档码已复制", 1800);
      } catch (err) {
        showToast("请长按存档码手动复制", 2400);
      }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(() => showToast("存档码已复制", 1800)).catch(fallback);
    } else {
      fallback();
    }
  }

  function submitSaveCode() {
    if (!dom.saveCode) return;
    const result = importSaveCode(dom.saveCode.value);
    if (result === "empty") {
      showToast("先把存档码粘贴到框里", 2200);
      return;
    }
    if (result !== "ok") {
      showToast("存档码不完整或已损坏", 2400);
      return;
    }
    showToast("存档已导入，正在重新加载…", 1600);
    window.setTimeout(() => window.location.reload(), 700);
  }

  function downloadSave() {
    try {
      const blob = new Blob([JSON.stringify(saveSnapshot(), null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `food-tower-save-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 2000);
      showToast("存档文件已下载", 1800);
    } catch (err) {
      showToast("这台设备不支持下载，请用存档码", 2400);
    }
  }

  function resetSave() {
    if (!window.confirm("确定清空本机存档？星尘、行星和遗物都会归零。")) return;
    saveSuspended = true;
    SaveStore.clear();
    window.location.reload();
  }

  function syncExternalSave(raw) {
    if (!SaveStore.adoptExternal(raw)) return;
    meta = sanitizeMeta(SaveStore.data.meta);
    state.best = SaveStore.data.best;
    if (dom.startBest) dom.startBest.textContent = `最高分 ${state.best.toLocaleString("zh-CN")}`;
    if (typeof renderPlanetPanel === "function") renderPlanetPanel();
    updateHUD();
    showToast("存档已从另一个标签页同步", 2000);
  }


  function growPlanet() {
    const next = PLANET_STAGES[meta.stage + 1];
    if (!next || meta.stardust < next.cost) return;
    meta.stardust -= next.cost;
    meta.stage += 1;
    planetNewRelic = "";
    saveMeta();
    const wrap = dom.planetPanel && dom.planetPanel.querySelector(".planet-canvas-wrap");
    if (wrap) {
      wrap.classList.remove("is-evolving");
      void wrap.offsetWidth;
      wrap.classList.add("is-evolving");
      window.setTimeout(() => wrap.classList.remove("is-evolving"), 650);
    }
    renderPlanetPanel();
    spawnPlanetParticles(26);
    showPlanetNote(`行星演化 · ${next.name}`);
    audio.levelUp();
  }

  function buyUpgrade(key) {
    const info = { tray: { max: 2, cost: 160 }, undo: { max: 2, cost: 140 }, lens: { max: 2, cost: 220 } }[key];
    if (!info || (meta.upgrades[key] || 0) >= info.max || meta.stardust < info.cost) return;
    meta.stardust -= info.cost;
    meta.upgrades[key] = (meta.upgrades[key] || 0) + 1;
    saveMeta();
    renderPlanetPanel();
    showPlanetNote("永久强化已生效");
    audio.ui();
  }

  const SUPPLY_PRICE = { undo: 40, shuffle: 60, peek: 80 };

  function buySupply(kind) {
    const price = SUPPLY_PRICE[kind];
    if (!price) return;
    if (state.phase !== "playing") {
      showToast("补给要在一局里买", 1600);
      return;
    }
    if (meta.coins < price) {
      showToast(`金币还差 ${price - meta.coins}`, 1600);
      return;
    }
    meta.coins -= price;
    if (kind === "undo") state.undos += 1;
    else if (kind === "shuffle") state.shuffles += 1;
    else if (kind === "peek") {
      state.peekCharges += 1;
      updatePeekUI();
    }
    saveMeta();
    updateHUD();
    renderPlanetPanel();
    audio.ui();
    showToast(`${kind === "undo" ? "撤回" : kind === "shuffle" ? "洗牌" : "透视"} +1`, 1500);
  }

  function drawRelic() {
    if (meta.stardust < 90) return;
    const unowned = RELICS.filter((relic) => !meta.owned.includes(relic.id));
    if (!unowned.length) return;
    meta.stardust -= 90;
    const relic = unowned[Math.floor(Math.random() * unowned.length)];
    meta.owned.push(relic.id);
    if (meta.equipped.length < 3) meta.equipped.push(relic.id);
    planetNewRelic = relic.id;
    planetPage = Math.floor((meta.owned.length - 1) / 5);
    saveMeta();
    renderPlanetPanel();
    updateHUD();
    spawnPlanetParticles(16);
    showPlanetNote(`获得遗物 · ${relic.name}`);
    audio.levelUp();
  }

  function toggleRelic(id) {
    if (!meta.owned.includes(id)) return;
    const index = meta.equipped.indexOf(id);
    if (index >= 0) {
      meta.equipped.splice(index, 1);
    } else if (meta.equipped.length < 3) {
      meta.equipped.push(id);
    }
    planetNewRelic = "";
    saveMeta();
    renderPlanetPanel();
    updateHUD();
    showPlanetNote(index >= 0 ? "已卸下遗物" : meta.equipped.includes(id) ? "已装备遗物" : "最多装备 3 件，请先卸下一件");
    audio.ui();
  }

  function changeRelicPage(direction) {
    planetPage += direction;
    planetNewRelic = "";
    renderPlanetPanel();
    audio.ui();
  }

  function onPlanetPointerMove(event) {
    if (!dom.planetPanel || dom.planetOverlay.hidden) return;
    const rect = dom.planetPanel.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (event.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const ny = (event.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    dom.planetPanel.style.setProperty("--planet-px", `${clamp(nx, -1, 1) * 8}px`);
    dom.planetPanel.style.setProperty("--planet-py", `${clamp(ny, -1, 1) * 6}px`);
  }

  /* 敌方回合：每 3 次三消，它咬一口 */
  async function bossTurn() {
    const dmg = state.bossAtk;
    state.selfHp = Math.max(0, state.selfHp - dmg);
    updateHUD();
    shake(10);
    flashBoard();
    floatScore(`-${dmg}`, CFG.boardW / 2, 60, "#ff8d7a");
    showToast(`${state.bossName} 咬了一口 · -${dmg}`, 1500);
    audio.fail();
    await wait(420);
  }

  function updateHUD() {
    if (!dom.score) return;
    setNumber(dom.score, Math.round(state.score));
    setNumber(dom.level, state.level);
    setNumber(dom.remaining, boardCount());
    if (dom.coin) setNumber(dom.coin, meta.coins);
    if (dom.topCount) dom.topCount.textContent = String(topLayerCount());
    if (dom.boardModeLabel) {
      dom.boardModeLabel.textContent =
        state.mode === "night" ? "夜航" : state.mode === "spotlight" ? "探照" : state.mode === "easy" ? "简单" : state.mode === "timed" ? "限时" : "经典";
    }
    if (dom.goalRow) {
      const max = state.bossMax || 0;
      dom.goalRow.hidden = !max;
      if (max) {
        if (dom.goalLabel) dom.goalLabel.textContent = state.bossName || "BOSS";
        const pct = Math.max(0, Math.min(1, state.bossHp / max));
        if (dom.goalFill) dom.goalFill.style.width = `${(pct * 100).toFixed(1)}%`;
        if (dom.goalValue) dom.goalValue.textContent = `${Math.ceil(state.bossHp)} / ${max}`;
        if (dom.selfHp) dom.selfHp.textContent = `我方 ${Math.ceil(state.selfHp)}`;
        dom.goalRow.classList.toggle("is-clear", pct <= 0.001);
        dom.goalRow.classList.toggle("is-short", pct > 0.66);
      }
    }
    if (dom.ruleRow) {
      const rules = state.rules || [];
      dom.ruleRow.hidden = !rules.length;
      if (rules.length) {
        dom.ruleRow.innerHTML = rules.map((rule) => `<span class="rule-chip"><b>${rule.name}</b><small>${rule.desc}</small></span>`).join("");
      }
    }
    if (dom.boardTip) {
      if (state.mode === "timed" && state.phase === "playing") {
        const left = Math.max(0, Math.ceil(timedRemaining() / 1000));
        const mm = String(Math.floor(left / 60)).padStart(2, "0");
        const ss = String(left % 60).padStart(2, "0");
        dom.boardTip.textContent = `倒计时 ${mm}:${ss} · 尽量多消`;
      } else {
        dom.boardTip.textContent =
          state.mode === "night"
            ? "每轮 8 张 · 两次三消翻轮"
            : state.mode === "spotlight"
              ? `鼠标照到哪里，哪里才出现 · 扫描 ${state.spotCharge}/4`
              : state.mode === "easy"
                ? `${state.levelTileCount} 张 · ${state.layerTotal || 6} 层 · 好消除`
                : state.mode === "timed"
                  ? "90 秒 · 能消多少算多少"
                  : `${state.levelTileCount} 张 · 三个同款`;
      }
    }

    const canUseTools = state.phase === "playing" && !state.busy && (!dom.galleryOverlay || dom.galleryOverlay.hidden);
    const canBuyUndo = meta.coins >= COIN_TOOL_COST.undo;
    const canBuyShuffle = meta.coins >= COIN_TOOL_COST.shuffle;
    dom.undoCount.textContent = String(state.undos);
    dom.shuffleCount.textContent = String(state.shuffles);
    dom.undoBtn.disabled = !canUseTools || (state.undos <= 0 && !canBuyUndo) || state.undoStack.length === 0;
    dom.shuffleBtn.disabled = !canUseTools || (state.shuffles <= 0 && !canBuyShuffle) || boardCount() < 3;
    dom.undoBtn.classList.toggle("is-coin-buy", state.undos <= 0 && canBuyUndo);
    dom.shuffleBtn.classList.toggle("is-coin-buy", state.shuffles <= 0 && canBuyShuffle);
    document.body.dataset.lens = String(state.mods.lens || 0);
    updatePeekUI();
    updateNightUI();
  }

  function updateTrayUI() {
    const length = state.tray.length;
    dom.trayCount.textContent = `${length} / ${state.traySize}`;
    dom.trayShell.classList.toggle("is-danger", length >= state.traySize - 1);
    const slots = $$(".tray-slot", dom.traySlots);
    slots.forEach((slot, index) => {
      slot.classList.toggle("is-next", index === length && length < state.traySize);
    });
  }

  /* ---------------------------------------------------------
     Tray
     --------------------------------------------------------- */
  function trayTypeIndex(id) {
    const tile = byId(id);
    return tile ? tile.type : 99;
  }

  function sortTray() {
    state.tray.sort((a, b) => trayTypeIndex(a) - trayTypeIndex(b));
  }

  function createTrayItem(tile) {
    const type = typeOf(tile);
    const el = document.createElement("div");
    el.className = `tray-item${type.dark ? " is-dark" : ""}`;
    el.dataset.id = tile.id;
    el.style.setProperty("--jelly-delay", `${Math.round(rand(-3200, 0))}ms`);
    el.innerHTML = `
      <span class="tray-item-body">
        <span class="tray-item-icon"></span>
      </span>`;
    el.querySelector(".tray-item-icon").innerHTML = iconMarkup(type);
    return el;
  }

  function ensureTrayItem(tile) {
    if (state.trayEls.has(tile.id)) return state.trayEls.get(tile.id);
    const el = createTrayItem(tile);
    state.trayEls.set(tile.id, el);
    return el;
  }

  function layoutTray(newId = null) {
    const before = new Map();
    for (const [id, el] of state.trayEls) {
      if (el.isConnected) before.set(id, el.getBoundingClientRect());
    }

    sortTray();
    for (const id of state.tray) {
      const el = state.trayEls.get(id);
      if (el) dom.trayItems.appendChild(el);
    }

    for (const [id, el] of state.trayEls) {
      if (!state.tray.includes(id)) {
        el.remove();
        state.trayEls.delete(id);
      }
    }

    for (const [id, oldRect] of before) {
      if (id === newId) continue;
      const el = state.trayEls.get(id);
      if (!el || !el.isConnected) continue;
      const newRect = el.getBoundingClientRect();
      const dx = oldRect.left - newRect.left;
      const dy = oldRect.top - newRect.top;
      if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
        el.animate(
          [
            { transform: `translate(${dx}px, ${dy}px)` },
            { transform: "translate(0, 0)" }
          ],
          { duration: ms(230), easing: "cubic-bezier(.2,1.45,.4,1)" }
        );
      }
    }

    updateTrayUI();
  }

  function getSlotRect(index) {
    const slots = $$(".tray-slot", dom.traySlots);
    const slot = slots[clamp(index, 0, slots.length - 1)];
    return slot ? slot.getBoundingClientRect() : dom.tray.getBoundingClientRect();
  }

  function animateTrayPop(el) {
    if (!el) return;
    el.style.opacity = "1";
    if (el.getAnimations) el.getAnimations().forEach((a) => a.cancel());
    el.animate(
      [
        { transform: "translateY(-22px) scale(.18)", opacity: 0, offset: 0 },
        { transform: "translateY(5px) scale(1.22, .78)", opacity: 1, offset: 0.56 },
        { transform: "translateY(-4px) scale(.9, 1.12)", opacity: 1, offset: 0.74 },
        { transform: "translateY(1px) scale(1.06, .95)", opacity: 1, offset: 0.88 },
        { transform: "translateY(0) scale(1)", opacity: 1, offset: 1 }
      ],
      { duration: ms(400), easing: "cubic-bezier(.16,1.15,.3,1)" }
    );
    const icon = el.querySelector(".tray-item-icon");
    if (icon) {
      icon.animate(
        [
          { transform: "scale(1) rotate(0deg)" },
          { transform: "scale(1.26) rotate(-8deg)", offset: 0.52 },
          { transform: "scale(.9) rotate(5deg)", offset: 0.78 },
          { transform: "scale(1) rotate(0deg)" }
        ],
        { duration: ms(420), easing: "cubic-bezier(.2,1.5,.35,1)" }
      );
    }
  }

  /* ---------------------------------------------------------
     Picking
     --------------------------------------------------------- */
  function snapshot() {
    return {
      places: state.tiles.map((tile) => [tile.id, tile.place]),
      tray: state.tray.slice(),
      score: state.score,
      combo: state.combo,
      comboExpiresAt: state.comboExpiresAt,
      maxCombo: state.maxCombo,
      moves: state.levelMoves,
      matches: state.matches,
      charge: state.charge,
      litIds: [...state.litIds],
      beamAnchor: state.beamAnchor,
      pulseUntil: state.pulseUntil,
      scanCursor: state.scanCursor,
      nextUpgrade: state.nextUpgrade
    };
  }

  function pushUndo() {
    state.undoStack.push(snapshot());
    if (state.undoStack.length > 20) state.undoStack.shift();
  }

  function flyToTray(tile, fromRect, toRect) {
    return new Promise((resolve) => {
      const wrap = document.createElement("div");
      wrap.className = "fly-tile";
      wrap.classList.toggle("is-dark", Boolean(typeOf(tile).dark));
      wrap.style.left = `${fromRect.left}px`;
      wrap.style.top = `${fromRect.top}px`;
      wrap.style.width = `${fromRect.width}px`;
      wrap.style.height = `${fromRect.height}px`;

      const body = tile.el.querySelector(".tile-body").cloneNode(true);
      body.style.position = "absolute";
      body.style.inset = "0";
      body.style.width = "100%";
      body.style.height = "100%";
      wrap.appendChild(body);
      dom.fxLayer.appendChild(wrap);

      const startX = fromRect.left + fromRect.width / 2;
      const startY = fromRect.top + fromRect.height / 2;
      const endX = toRect.left + toRect.width / 2;
      const endY = toRect.top + toRect.height / 2;
      const dx = endX - startX;
      const dy = endY - startY;
      const scale = toRect.width / fromRect.width;

      const animation = wrap.animate(
        [
          { transform: "translate(0, 0) scale(1) rotate(0deg)", opacity: 1, offset: 0 },
          {
            transform: `translate(${dx * 0.04}px, ${dy * 0.04 + 3}px) scale(1.19, .81) rotate(-3deg)`,
            opacity: 1,
            offset: 0.12
          },
          {
            transform: `translate(${dx * 0.43}px, ${dy * 0.43 - 55}px) scale(.92, 1.1) rotate(-9deg)`,
            opacity: 1,
            offset: 0.44
          },
          {
            transform: `translate(${dx * 0.82}px, ${dy * 0.82 - 18}px) scale(1.08, .94) rotate(4deg)`,
            opacity: 1,
            offset: 0.74
          },
          {
            transform: `translate(${dx}px, ${dy}px) scale(${scale * 0.96}) rotate(7deg)`,
            opacity: 0.96,
            offset: 1
          }
        ],
        { duration: ms(245), easing: "cubic-bezier(.3,.02,.2,1)" }
      );

      animation.finished
        .catch(() => {})
        .then(() => {
          wrap.remove();
          resolve();
        });
    });
  }

  async function pickTile(tile) {
    const nightRound = state.mode === "night" && state.nightRoundIds.includes(tile.id);
    if (state.phase !== "playing" || state.busy || !dom.galleryOverlay.hidden || tile.place !== "board") return;
    if (tile.blocked && !nightRound) return;
    if (!spotlightAllows(tile)) return;
    if (state.mode === "night" && !pulseActive()) {
      if (previewActive() || state.peekActive) return;
      if (state.nightRoundIds.length && !nightRound) {
        state.nightRoundMisses += 1;
        if (state.nightStreak > 0) {
          state.nightStreak = 0;
          showToast("手滑了 · 连段清零", 1400);
        }
        shake(3);
        return;
      }
      if (!state.peekSeen) {
        startPeek(1300);
        return;
      }
    }

    if (state.mode === "spotlight") {
      state.spotCharge += 1;
      if (state.spotCharge >= 4) {
        state.spotCharge = 0;
        applySpotReveal();
      }
    }

    state.busy = true;
    state.lastPickAt = performance.now();
    state.levelMoves += 1;
    clearTimeout(state.hintTimer);
    $$(".tile.is-hint", dom.tiles).forEach((el) => el.classList.remove("is-hint"));
    pushUndo();

    const type = typeOf(tile);
    const fromRect = tile.el.getBoundingClientRect();
    audio.pick(tile.type, state.combo);
    if (navigator.vibrate) {
      try { navigator.vibrate(6); } catch (err) { /* ignore */ }
    }
    const fromX = fromRect.left + fromRect.width / 2;
    const fromY = fromRect.top + fromRect.height / 2;
    spawnRipple(fromX, fromY, typeInk(type));
    spawnTriangles(fromX, fromY, 9, 0.72);

    tile.el.classList.remove("is-pressing");
    tile.el.classList.add("is-clicked");
    await wait(90);

    tile.place = "tray";
    tile.el.classList.add("is-picked");
    tile.el.disabled = true;
    window.setTimeout(() => {
      if (tile.place !== "board" && tile.el) tile.el.style.display = "none";
    }, ms(170));

    state.tray.push(tile.id);
    const el = ensureTrayItem(tile);
    el.style.opacity = "0";
    state.trayEls.set(tile.id, el);
    sortTray();
    const index = state.tray.indexOf(tile.id);
    const slotRect = getSlotRect(index);
    layoutTray(tile.id);
    updateTrayUI();
    computeBlocked();
    nudgeNearby(fromX, fromY);
    updateHUD();

    await flyToTray(tile, fromRect, slotRect);
    animateTrayPop(el);
    thumpTray();
    audio.drop();
    await wait(25);

    const sameType = state.tray.filter((id) => byId(id) && byId(id).type === tile.type);
    if (sameType.length >= 3) {
      await resolveTriple(tile.type);
      return;
    }

    if (boardCount() === 0) {
      await finishLevel();
      return;
    }

    if (state.tray.length >= state.traySize) {
      await gameOver();
      return;
    }

    if (state.phase === "playing") {
      state.busy = false;
      updateHUD();
    }
  }

  /* ---------------------------------------------------------
     Triple / score / effects
     --------------------------------------------------------- */
  function scheduleComboHide() {
    clearTimeout(state.comboHideTimer);
    state.comboHideTimer = window.setTimeout(() => {
      dom.comboBadge.classList.remove("is-show");
    }, 4400);
  }

  function showCombo(combo) {
    dom.comboBadge.textContent = combo < 2 ? "啵！漂亮三消" : `连击 ×${combo}`;
    dom.comboBadge.classList.remove("is-show", "is-pop");
    void dom.comboBadge.offsetWidth;
    dom.comboBadge.classList.add("is-show", "is-pop");
    scheduleComboHide();
  }

  function shake(power = 5) {
    if (REDUCED || state.fast) return;
    const dir = Math.random() > 0.5 ? 1 : -1;
    dom.board.animate(
      [
        { transform: "translate(0, 0) scale(1, 1) rotate(0deg)" },
        {
          transform: `translate(${dir * power * 0.5}px, ${power * 0.35}px) scale(1.008, .992) rotate(${dir * 0.2}deg)`,
          offset: 0.22
        },
        {
          transform: `translate(${-dir * power * 0.45}px, ${-power * 0.2}px) scale(.996, 1.004) rotate(${-dir * 0.13}deg)`,
          offset: 0.52
        },
        { transform: `translate(${dir * power * 0.2}px, 0) scale(1.002, .998)`, offset: 0.76 },
        { transform: "translate(0, 0) scale(1, 1) rotate(0deg)" }
      ],
      { duration: 360, easing: "cubic-bezier(.2,.8,.3,1)" }
    );
    dom.trayShell.animate(
      [
        { transform: "scale(1, 1)" },
        { transform: "scale(1.006, .994)", offset: 0.35 },
        { transform: "scale(.998, 1.002)", offset: 0.7 },
        { transform: "scale(1, 1)" }
      ],
      { duration: 280, easing: "cubic-bezier(.2,1.3,.3,1)" }
    );
  }

  function thumpTray() {
    if (REDUCED) return;
    dom.trayShell.animate(
      [
        { transform: "scale(1, 1)" },
        { transform: "scale(1.007, .993)", offset: 0.35 },
        { transform: "scale(.998, 1.002)", offset: 0.7 },
        { transform: "scale(1, 1)" }
      ],
      { duration: 250, easing: "cubic-bezier(.2,1.4,.3,1)" }
    );
  }

  function nudgeNearby(x, y) {
    if (REDUCED || state.fast) return;
    const candidates = [];
    for (const tile of state.tiles) {
      if (tile.place !== "board" || tile.blocked || !tile.el || tile.el.style.display === "none") continue;
      const rect = tile.el.getBoundingClientRect();
      const dx = rect.left + rect.width / 2 - x;
      const dy = rect.top + rect.height / 2 - y;
      const distance = Math.hypot(dx, dy);
      if (distance < 170) candidates.push({ tile, distance });
    }
    candidates.sort((a, b) => a.distance - b.distance);
    candidates.slice(0, 6).forEach(({ tile }) => {
      tile.el.classList.remove("is-nudged");
      void tile.el.offsetWidth;
      tile.el.classList.add("is-nudged");
      setTimeout(() => {
        if (tile.el) tile.el.classList.remove("is-nudged");
      }, 380);
    });
  }

  function burst(x, y, colors, count = 16, power = 1) {
    if (REDUCED) count = Math.min(4, count);
    for (let i = 0; i < count; i += 1) {
      const particle = document.createElement("span");
      const star = Math.random() < 0.27;
      particle.className = `particle${star ? " is-star" : ""}${!star && Math.random() < 0.24 ? " is-square" : ""}`;
      const size = star ? rand(9, 17) : rand(5, 12);
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      particle.style.background = colors[Math.floor(Math.random() * colors.length)];
      particle.style.boxShadow = `0 0 8px ${particle.style.background}55`;
      dom.fxLayer.appendChild(particle);

      const angle = rand(0, Math.PI * 2);
      const distance = rand(30, 118) * power;
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance - rand(10, 56);
      const spin = rand(-220, 220);
      const duration = rand(460, 820);

      particle
        .animate(
          [
            { transform: "translate(-50%, -50%) scale(.7) rotate(0deg)", opacity: 1 },
            { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(${rand(0.4, 1.15)}) rotate(${spin}deg)`, opacity: 0 }
          ],
          { duration, easing: "cubic-bezier(.12,.65,.3,1)" }
        )
        .finished.catch(() => {})
        .then(() => particle.remove());
    }
  }

  function spawnTriangles(x, y, count = 10, power = 1) {
    if (REDUCED) count = Math.min(3, count);
    for (let i = 0; i < count; i += 1) {
      const shard = document.createElement("span");
      shard.className = "triangle-particle";
      const size = rand(8, 17);
      shard.style.width = `${size}px`;
      shard.style.height = `${size * rand(0.85, 1.2)}px`;
      shard.style.left = `${x}px`;
      shard.style.top = `${y}px`;
      dom.fxLayer.appendChild(shard);

      const angle = rand(0, Math.PI * 2);
      const distance = rand(28, 112) * power;
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance - rand(8, 38);
      const spin = rand(-560, 560);
      const duration = rand(500, 920);

      shard
        .animate(
          [
            { transform: "translate(-50%, -50%) scale(.25) rotate(0deg)", opacity: 0 },
            {
              transform: `translate(calc(-50% + ${dx * 0.22}px), calc(-50% + ${dy * 0.22}px)) scale(1.18) rotate(${spin * 0.18}deg)`,
              opacity: 1,
              offset: 0.17
            },
            {
              transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.2) rotate(${spin}deg)`,
              opacity: 0
            }
          ],
          { duration, easing: "cubic-bezier(.1,.65,.3,1)" }
        )
        .finished.catch(() => {})
        .then(() => shard.remove());
    }
  }

  function tileOriginPoint(tile) {
    if (!tile || !dom.board) return null;
    const rect = dom.board.getBoundingClientRect();
    const scale = rect.width / CFG.boardW;
    return {
      x: rect.left + (tile.x + CFG.tile / 2 + (tile.depthX || 0)) * scale,
      y: rect.top + (tile.y + CFG.tile / 2 + (tile.depthY || 0)) * scale
    };
  }

  function spawnRipple(x, y, color) {
    if (REDUCED) return;
    const ring = document.createElement("span");
    ring.className = "ripple";
    ring.style.left = `${x}px`;
    ring.style.top = `${y}px`;
    ring.style.setProperty("--rc", color);
    dom.fxLayer.appendChild(ring);
    ring
      .animate(
        [
          { transform: "translate(-50%, -50%) scale(.4)", opacity: 0.9 },
          { transform: "translate(-50%, -50%) scale(3.1)", opacity: 0 }
        ],
        { duration: 480, easing: "cubic-bezier(.2,.7,.4,1)" }
      )
      .finished.catch(() => {})
      .then(() => ring.remove());
  }

  function floatScore(text, x, y, color = "#161616") {
    const el = document.createElement("span");
    el.className = "float-score";
    el.textContent = text;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.color = color;
    dom.fxLayer.appendChild(el);
    el.animate(
      [
        { transform: "translate(-50%, -50%) scale(.55) rotate(-5deg)", opacity: 0 },
        { transform: "translate(-50%, -75%) scale(1.16) rotate(2deg)", opacity: 1, offset: 0.28 },
        { transform: "translate(-50%, -130%) scale(1) rotate(0deg)", opacity: 1, offset: 0.7 },
        { transform: "translate(-50%, -190%) scale(.92)", opacity: 0 }
      ],
      { duration: ms(920), easing: "cubic-bezier(.18,.8,.3,1)" }
    )
      .finished.catch(() => {})
      .then(() => el.remove());
  }

  function addScore(amount, x, y, color) {
    state.score += amount;
    setNumber(dom.score, Math.round(state.score));
    bump(dom.score);
    if (x != null) floatScore(`+${amount}`, x, y, color);
  }

  async function resolveTriple(typeIndex) {
    state.busy = true;
    const ids = state.tray
      .filter((id) => byId(id) && byId(id).type === typeIndex)
      .slice(0, 3);
    if (ids.length < 3) {
      state.busy = false;
      updateHUD();
      return;
    }

    const type = TYPES[typeIndex];
    const els = ids.map((id) => state.trayEls.get(id)).filter(Boolean);
    const now = performance.now();
    const within = state.comboExpiresAt > now;
    const combo = within ? state.combo + 1 : 1;
    const matchedTiles = ids.map((id) => byId(id)).filter(Boolean);
    const relic = relicScore(matchedTiles, combo);
    const recipe = recipeScore(matchedTiles, combo);
    const baseGain = 120 * Math.min(5, combo) * (1 + (state.level - 1) * 0.015) * (1 + state.mods.score);
    const gain = Math.round((baseGain + relic.flat + recipe.flat) * relic.mult * recipe.mult * planetScoreMult());

    els.forEach((el) => el.classList.add("is-matching"));
    const targetRect = els[Math.floor(els.length / 2)].getBoundingClientRect();
    const impactX = targetRect.left + targetRect.width / 2;
    const impactY = targetRect.top + targetRect.height / 2;
    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const dx = (impactX - rect.left - rect.width / 2) * 0.22;
      el.animate([
        { transform: "translate(0,0) scale(1)" },
        { transform: `translate(${dx}px,7px) scale(1.25,.65)`, offset: 0.5 },
        { transform: `translate(${dx}px,-3px) scale(.88,1.22)` }
      ], { duration: ms(130), easing: "cubic-bezier(.5,0,.5,1)", fill: "forwards" });
    });
    await wait(130);
    // A short anticipation hold gives the burst a distinct contact frame.
    await wait(45);
    audio.match(combo, typeIndex);
    audio.tone({ freq: 148 + Math.min(combo, 5) * 12, endFreq: 46, dur: 0.17, type: "sine", gain: 0.17 });
    audio.noise({ dur: 0.055, gain: 0.07, from: 3600, to: 950 });
    if (navigator.vibrate) {
      try { navigator.vibrate(REDUCED ? 0 : [13, 18, 20]); } catch (err) { /* ignore */ }
    }
    shake(4 + Math.min(5, combo));
    flashBoard();
    spawnRipple(impactX, impactY, "#fff2b5");

    const centers = [];
    for (let i = 0; i < els.length; i += 1) {
      const el = els[i];
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      centers.push([cx, cy]);
      spawnRipple(cx, cy, typeInk(type));
      burst(cx, cy, INK_BURST, 13 + Math.min(8, combo * 2), 0.9 + combo * 0.06);
      spawnTriangles(cx, cy, 8 + Math.min(4, combo), 1.18);
      const origin = tileOriginPoint(byId(ids[i]));
      if (origin) spawnTriangles(origin.x, origin.y, 5, 1.08);
      el.classList.remove("is-matching");
      el.classList.add("is-out");
      el.animate(
        [
          { transform: "translateY(-2px) scale(1.08)", opacity: 1 },
          { transform: "translateY(-18px) scale(1.5) rotate(8deg)", opacity: 0 }
        ],
        { duration: ms(180), delay: ms(i * 18), easing: "cubic-bezier(.2,.8,.3,1)", fill: "forwards" }
      );
    }

    await wait(210);

    ids.forEach((id) => {
      const tile = byId(id);
      if (tile) tile.place = "cleared";
      const el = state.trayEls.get(id);
      if (el) {
        el.remove();
        state.trayEls.delete(id);
      }
    });
    state.tray = state.tray.filter((id) => !ids.includes(id));
    layoutTray();

    state.combo = combo;
    state.maxCombo = Math.max(state.maxCombo, combo);
    state.comboExpiresAt = performance.now() + 5200 + state.mods.combo * 4000;
    state.matches += 1;
    meta.coins += 1 + recipe.coins;
    saveMeta();
    state.charge = Math.min(chargeTarget(), state.charge + 1);
    addScore(gain, centers[1][0], centers[1][1] - 12, "#fff2b5");
    state.bossHp = Math.max(0, state.bossHp - gain);
    state.attackCount += 1;
    floatScore("◎ +1", centers[1][0] + 36, centers[1][1] - 30, "#fff2b5");
    showCombo(combo);
    if (recipe.flat || recipe.mult > 1.001) {
      floatScore(`配方 +${recipe.flat}${recipe.mult > 1.001 ? ` ×${recipe.mult.toFixed(2)}` : ""}`, centers[1][0] + 8, centers[1][1] - 58, "#b9b3a2");
    }

    updateHUD();
    await wait(45);

    if (state.mode === "night" && state.nightRoundIds.length) {
      state.nightRoundMatches += 1;
      updateNightUI();
      if (state.nightRoundMatches >= 2) {
        state.busy = true;
        window.setTimeout(() => advanceNightRound(), ms(460));
        return;
      }
    }

    if (state.bossHp <= 0) {
      state.winByGoal = true;
      await finishLevel();
      return;
    }
    if (state.attackCount >= 3) {
      state.attackCount = 0;
      await bossTurn();
      if (state.selfHp <= 0) {
        await gameOver();
        return;
      }
    }
    if (boardCount() === 0) {
      await finishLevel();
      return;
    }

    if (state.matches >= state.nextUpgrade && dom.upgradeOptions) {
      offerUpgrade();
      return;
    }

    if (state.phase === "playing") {
      state.busy = false;
      updateHUD();
      scheduleHint();
    }
  }

  function flashBoard() {
    dom.boardClearFlash.classList.remove("is-on");
    void dom.boardClearFlash.offsetWidth;
    dom.boardClearFlash.classList.add("is-on");
  }

  /* ---------------------------------------------------------
     Win / lose / result
     --------------------------------------------------------- */
  function updateBest() {
    if (state.score > state.best) {
      state.best = Math.round(state.score);
      storeSet("qtan-best", state.best);
    }
    if (dom.startBest) dom.startBest.textContent = `最高分 ${state.best.toLocaleString("zh-CN")}`;
  }

  async function finishLevel() {
    if (state.phase === "win" || state.phase === "resolving") return;
    state.phase = "resolving";
    state.busy = true;
    state.resultByGoal = state.winByGoal === true;
    state.winByGoal = false;
    stopTimedClock();
    updateHUD();

    const leftovers = state.tray.slice();
    const perfect = leftovers.length === 0;
    const bonus = perfect ? 300 : 120 + leftovers.length * 40;

    if (leftovers.length) {
      showToast("整塔清空 · 收集盘自动清盘！", 1800);
      leftovers.forEach((id, i) => {
        const el = state.trayEls.get(id);
        const tile = byId(id);
        if (!el || !tile) return;
        const type = typeOf(tile);
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        el.classList.add("is-matching");
        window.setTimeout(() => {
          spawnRipple(cx, cy, typeInk(type));
          burst(cx, cy, INK_BURST, 12, 0.8);
          spawnTriangles(cx, cy, 12, 1.05);
          el.animate(
            [
              { transform: "scale(1.08)", opacity: 1 },
              { transform: "translateY(-14px) scale(1.45)", opacity: 0 }
            ],
            { duration: ms(260), easing: "cubic-bezier(.2,.8,.3,1)", fill: "forwards" }
          );
        }, ms(i * 28));
      });
      await wait(420 + leftovers.length * 24);
      leftovers.forEach((id) => {
        const tile = byId(id);
        if (tile) tile.place = "cleared";
        const el = state.trayEls.get(id);
        if (el) el.remove();
        state.trayEls.delete(id);
      });
      state.tray = [];
      layoutTray();
    } else {
      showToast("完美清盘 · 一颗都没剩！", 1600);
    }

    addScore(bonus, null, null);

    const elapsed = Math.max(1, Math.round((performance.now() - state.levelStartTime) / 1000));
    const targetMoves = Math.max(12, Math.ceil((state.levelTileCount || 60) / 3) + 4);
    const timeBonus = Math.max(0, Math.round((240 - elapsed) * 6));
    const stepBonus = Math.max(0, Math.round((targetMoves - state.levelMoves) * 30));
    const comboBonus = (state.maxCombo || 0) * 50;
    const merit = Math.round((timeBonus + stepBonus + comboBonus) * planetScoreMult());
    if (merit > 0) addScore(merit, null, null);
    state.levelBreakdown = { time: elapsed, targetMoves, timeBonus, stepBonus, comboBonus, merit };

    flashBoard();
    shake(6);
    audio.levelUp();
    updateHUD();
    updateBest();
    updateTrayUI();

    state.phase = "win";
    state.busy = true;
    state.levelScore = Math.max(0, Math.round(state.score - state.levelStartScore));
    state.levelYield = Math.max(1, Math.floor(state.levelScore / 55) + meta.stage * 2);
    meta.stardust += state.levelYield;
    meta.coins += 10 + Math.min(24, state.level * 2);
    saveMeta();
    const storyIndex = meta.clears || 0;
    meta.clears = storyIndex + 1;
    saveMeta();
    if (typeof renderPlanetPanel === "function") renderPlanetPanel();

    await wait(420);
    const beat = STORY_BEATS[storyIndex]
      || STORY_POOL[Math.max(0, storyIndex - STORY_BEATS.length) % STORY_POOL.length]
      || STORY_BEATS[0];
    const clearLore = beat.map((line) => `「${line}」`);
    startStory(clearLore, () => showResult("win"), {
      level: `LEVEL ${String(state.level).padStart(2, "0")} / CLEAR`,
      title: "整塔清空",
      enter: "看看战果",
      wipe: false
    });
  }

  async function gameOver() {
    if (state.phase !== "playing") return;
    state.phase = "over";
    state.busy = true;
    stopTimedClock();
    dom.trayShell.classList.add("is-danger");
    audio.fail();
    shake(8);
    updateHUD();
    updateBest();

    const rect = dom.tray.getBoundingClientRect();
    burst(rect.left + rect.width / 2, rect.top + rect.height / 2, INK_BURST, 24, 1.25);
    spawnTriangles(rect.left + rect.width / 2, rect.top + rect.height / 2, 28, 1.3);
    await wait(620);
    showResult("lose");
  }

  function showResult(mode) {
    state.resultMode = mode;
    const win = mode === "win";
    const timeout = mode === "timeout";
    const levelScore = Math.max(0, Math.round(state.score - state.levelStartScore));
    const time = Math.max(1, Math.round((performance.now() - state.levelStartTime) / 1000));
    const minutes = String(Math.floor(time / 60)).padStart(2, "0");
    const seconds = String(time % 60).padStart(2, "0");

    dom.resultMascot.classList.toggle("is-sad", !win);
    dom.resultKicker.textContent = win ? "ENEMY DOWN" : timeout ? "TIME UP" : "RUN OVER";
    dom.resultTitle.textContent = win ? "击杀！" : timeout ? "时间到" : state.selfHp <= 0 ? "被打倒" : "收集盘塞满啦";
    dom.resultSub.textContent = win
      ? `第 ${state.runDepth} 站，${state.bossName} 被吃掉了。`
      : timeout
        ? `90 秒到，还剩 ${boardCount()} 张牌。这一局拿了 ${levelScore.toLocaleString("zh-CN")} 分。`
        : `这一局走到第 ${state.runDepth} 站，${state.selfHp <= 0 ? "被它咬倒了" : `${state.traySize} 格被塞满`}。`;
    dom.resultScore.textContent = levelScore.toLocaleString("zh-CN");
    dom.resultBest.textContent = Math.max(state.best, Math.round(state.score)).toLocaleString("zh-CN");
    dom.resultCombo.textContent = `×${state.maxCombo || 0}`;
    if (dom.resultLore) {
      if (win) {
        dom.resultLore.hidden = true;
      } else {
        const line = timeout ? "时间到了……下次跑快一点。" : FAIL_LORE[state.level % FAIL_LORE.length];
        dom.resultLore.innerHTML = `<span class="result-lore-who">小行星</span><span class="result-lore-line">「${line}」</span>`;
        dom.resultLore.hidden = false;
      }
    }
    dom.resultPrimary.innerHTML = win ? "继续 <i>→</i>" : "再来一局 <i>→</i>";
    dom.resultSecondary.textContent = "回主菜单";

    if (dom.resultRevive) {
      const canRevive = !win && !timeout && !state.revived;
      dom.resultRevive.hidden = !canRevive;
      dom.resultRevive.disabled = meta.stardust < REVIVE_COST;
      dom.resultRevive.innerHTML = meta.stardust >= REVIVE_COST
        ? `复活 · ✦ ${REVIVE_COST}<small>清掉收集盘 3 格，接着打</small>`
        : `复活 · ✦ ${REVIVE_COST}<small>星尘还差 ${REVIVE_COST - Math.round(meta.stardust)}</small>`;
    }
    if (dom.resultYield) {
      if (win && state.levelBreakdown) {
        const b = state.levelBreakdown;
        dom.resultYield.hidden = false;
        dom.resultYield.innerHTML = `星尘 <b>+${state.levelYield}</b> · 用时奖励 ${b.timeBonus} / 步数奖励 ${b.stepBonus} / 连击奖励 ${b.comboBonus}`;
      } else {
        dom.resultYield.hidden = true;
      }
    }

    dom.toast.classList.remove("is-show");
    dom.resultOverlay.hidden = false;
    if (win) {
      confetti();
    }
    setTimeout(() => dom.resultPrimary.focus({ preventScroll: true }), 60);
  }

  function hideResult() {
    dom.resultOverlay.hidden = true;
  }

  function nextLevel() {
    if (state.resultMode !== "win") return;
    hideResult();
    audio.ui();
    if (state.runDepth >= RUN_LENGTH) {
      runComplete();
      return;
    }
    showMap();
  }

  /* ---------- 一局：选路地图 ---------- */
  function ensureChoiceOverlay() {
    if (dom.choiceOverlay) return;
    const overlay = document.createElement("div");
    overlay.className = "upgrade-overlay overlay";
    overlay.id = "choiceOverlay";
    overlay.hidden = true;
    overlay.innerHTML = `<section class="upgrade-panel"><p class="upgrade-kicker"></p><h2 class="upgrade-title"></h2><p class="upgrade-copy"></p><div class="upgrade-options"></div></section>`;
    document.body.appendChild(overlay);
    dom.choiceOverlay = overlay;
  }

  function showChoice(kicker, title, copy, options) {
    ensureChoiceOverlay();
    const overlay = dom.choiceOverlay;
    overlay.querySelector(".upgrade-kicker").textContent = kicker;
    overlay.querySelector(".upgrade-title").textContent = title;
    overlay.querySelector(".upgrade-copy").textContent = copy;
    const box = overlay.querySelector(".upgrade-options");
    box.innerHTML = options
      .map((opt, index) => `<button type="button" class="upgrade-card choice-card" data-choice="${index}"><span class="perk-symbol">${opt.icon || "▸"}</span><strong class="perk-name">${opt.label}</strong><span class="perk-description">${opt.desc}</span></button>`)
      .join("");
    box.querySelectorAll("button").forEach((button) => {
      button.addEventListener("click", () => {
        const opt = options[Number(button.dataset.choice)];
        overlay.hidden = true;
        if (opt && opt.onPick) opt.onPick();
      });
    });
    overlay.hidden = false;
    audio.levelUp();
  }

  function runChoices(depth) {
    if (depth >= RUN_LENGTH) return ["boss"];
    const bag = ["fight", "fight"];
    if (depth >= 2) bag.push("elite", "shop", "event");
    const picked = new Set(["fight"]);
    const target = randInt(2, 3);
    for (const type of shuffle(bag)) {
      if (picked.size >= target) break;
      picked.add(type);
    }
    return shuffle([...picked]);
  }

  function showMap() {
    const depth = state.runDepth + 1;
    const types = runChoices(depth);
    const options = types.map((type) => {
      const info = NODE_INFO[type];
      return { icon: info.icon, label: info.name, desc: `${info.desc}　· 第 ${depth} 站`, onPick: () => enterNode(type) };
    });
    showChoice("ROUTE / 选路", `第 ${depth} 站，走哪条`, `一局 ${RUN_LENGTH} 站 · 第 ${RUN_LENGTH} 站是 BOSS`, options);
  }

  function enterNode(type) {
    state.runDepth += 1;
    state.nodeType = type;
    state.nodeGoalMult = (NODE_INFO[type] && NODE_INFO[type].goal) || 1;
    if (type === "shop") {
      offerRecipe(() => showMap());
      return;
    }
    if (type === "event") {
      showEvent();
      return;
    }
    buildLevel(state.runDepth);
  }

  const EVENT_POOL = [
    { icon: "✦", label: "白捡一张配方", desc: "随机获得一张配方卡。", onPick: () => { const pool = RECIPES.filter((recipe) => !state.runCards.includes(recipe.id)); if (pool.length) { state.runCards.push(shuffle(pool)[0].id); updateNightUI(); showToast("白捡一张配方", 1600); } showMap(); } },
    { icon: "◎", label: "卖一点目标", desc: "立刻 +80 金币，但下一站目标 +20%。", onPick: () => { meta.coins += 80; state.nodeGoalMult *= 1.2; saveMeta(); updateHUD(); showMap(); } },
    { icon: "◇", label: "小行星的馈赠", desc: "立刻 +40 星尘。", onPick: () => { meta.stardust += 40; saveMeta(); updateHUD(); showMap(); } },
    { icon: "↶", label: "补给包", desc: "下一站多 1 次撤回和 1 次洗牌。", onPick: () => { state.bonusUndo = (state.bonusUndo || 0) + 1; state.bonusShuffle = (state.bonusShuffle || 0) + 1; showMap(); } },
    { icon: "♨", label: "加辣", desc: "下一站目标 -15%，但金币 -40。", onPick: () => { meta.coins = Math.max(0, meta.coins - 40); state.nodeGoalMult *= 0.85; saveMeta(); updateHUD(); showMap(); } }
  ];

  function showEvent() {
    const picks = shuffle(EVENT_POOL).slice(0, 3);
    showChoice("EVENT / 事件", "路上遇到点事", "三选一，选完继续赶路", picks);
  }

  function runComplete() {
    state.runWon = true;
    showChoice("RUN CLEAR / 通关", "这一局通关了", `8 站走完 · 星尘 ${Math.round(meta.stardust)} · 金币 ${meta.coins}`, [
      { icon: "⌂", label: "回主菜单", desc: "结算入库，再来一局", onPick: () => goHome() }
    ]);
  }

  /* 清关后的配方商店：金币买卡、换一批、跳过回血 */
  const RECIPE_REROLL_COST = 30;
  const RECIPE_SKIP_BONUS = 30;

  function recipePrice(recipe) {
    if (recipe.kind === "mult") return 80;
    if (recipe.kind === "synergy") return 65;
    if (recipe.kind === "coin") return 40;
    return 55;
  }

  function offerRecipe(onDone) {
    const pool = RECIPES.filter((recipe) => !state.runCards.includes(recipe.id));
    if (!pool.length) {
      onDone();
      return;
    }
    state.recipeNext = onDone;
    state.recipePool = pool;
    renderRecipePicks();
  }

  function renderRecipePicks() {
    const kicker = dom.upgradeOverlay.querySelector(".upgrade-kicker");
    const title = dom.upgradeOverlay.querySelector(".upgrade-title");
    const copy = dom.upgradeOverlay.querySelector(".upgrade-copy");
    if (kicker) kicker.textContent = "SHOP / 补给站";
    if (title) title.textContent = "买一张配方卡";
    if (copy) copy.textContent = `已带 ${state.runCards.length} / ${RECIPE_MAX} · 金币 ◎${meta.coins}`;
    const picks = shuffle(state.recipePool || []).slice(0, 3);
    const cardsHtml = picks
      .map((recipe) => {
        const price = recipePrice(recipe);
        const affordable = meta.coins >= price;
        return `<button type="button" class="upgrade-card" data-recipe="${recipe.id}" ${affordable ? "" : "disabled"}><span class="perk-symbol">${recipe.symbol}</span><strong class="perk-name">${recipe.name}<small>${recipe.tag}系</small></strong><span class="perk-description">${recipe.desc}</span><span class="perk-select">◎ ${price} <i>↗</i></span></button>`;
      })
      .join("");
    const footer = `<button type="button" class="recipe-reroll" data-reroll="1" ${meta.coins < RECIPE_REROLL_COST ? "disabled" : ""}>换一批　◎${RECIPE_REROLL_COST}</button><button type="button" class="recipe-skip" data-skip="1">跳过　+${RECIPE_SKIP_BONUS} 金币</button>`;
    dom.upgradeOptions.innerHTML = cardsHtml + footer;
    dom.upgradeOptions.querySelectorAll("button[data-recipe]").forEach((button) => button.addEventListener("click", () => chooseRecipe(button.dataset.recipe)));
    dom.upgradeOptions.querySelector("button[data-reroll]")?.addEventListener("click", () => {
      if (meta.coins < RECIPE_REROLL_COST) return;
      meta.coins -= RECIPE_REROLL_COST;
      saveMeta();
      updateHUD();
      audio.ui();
      renderRecipePicks();
    });
    dom.upgradeOptions.querySelector("button[data-skip]")?.addEventListener("click", () => {
      meta.coins += RECIPE_SKIP_BONUS;
      saveMeta();
      updateHUD();
      audio.ui();
      closeRecipeShop();
    });
    dom.upgradeOverlay.hidden = false;
    audio.levelUp();
  }

  function closeRecipeShop() {
    dom.upgradeOverlay.hidden = true;
    const next = state.recipeNext;
    state.recipeNext = null;
    if (next) next();
  }

  function chooseRecipe(id) {
    if (!state.recipeNext) return;
    const recipe = RECIPES.find((item) => item.id === id);
    if (!recipe) return;
    const price = recipePrice(recipe);
    if (meta.coins < price) return;
    meta.coins -= price;
    state.runCards.push(id);
    saveMeta();
    updateNightUI();
    showToast(`买到 · ${recipe.name}`, 1600);
    audio.ui();
    closeRecipeShop();
  }

  function restartRun() {
    hideResult();
    audio.ui();
    goHome();
    window.setTimeout(() => {
      if (!state.started) startGame();
    }, 80);
  }

  function retryLevel() {
    if (state.resultMode !== "lose" && state.resultMode !== "timeout") return;
    hideResult();
    audio.ui();
    state.score = state.levelStartScore;
    buildLevel(state.level);
  }

  function revive() {
    if (state.resultMode !== "lose" || state.revived) return;
    if (meta.stardust < REVIVE_COST) {
      showToast(`复活要 ${REVIVE_COST} 星尘，还差 ${REVIVE_COST - Math.round(meta.stardust)}`, 2000);
      return;
    }
    meta.stardust -= REVIVE_COST;
    saveMeta();
    renderPlanetPanel();
    hideResult();
    state.revived = true;

    const strip = Math.min(3, state.tray.length);
    if (strip > 0) {
      for (const id of state.tray.slice(-strip)) {
        const tile = byId(id);
        if (tile) tile.place = "cleared";
        const el = state.trayEls.get(id);
        if (el) el.remove();
        state.trayEls.delete(id);
      }
      state.tray = state.tray.slice(0, state.tray.length - strip);
    }

    layoutTray();
    state.phase = "playing";
    state.busy = false;
    state.combo = 0;
    state.comboExpiresAt = 0;
    dom.trayShell.classList.remove("is-danger");
    computeBlocked(true);
    updateTrayUI();
    updateHUD();
    audio.levelUp();
    showToast(`复活成功 · 收集盘清掉 ${strip} 格`, 1900);
    scheduleHint();
  }

  function buyTool(kind) {
    const cost = COIN_TOOL_COST[kind];
    if (!cost || meta.coins < cost) return false;
    meta.coins -= cost;
    if (kind === "undo") state.undos += 1;
    else state.shuffles += 1;
    saveMeta();
    updateHUD();
    showToast(`花 ${cost} 金币续了 1 次${kind === "undo" ? "撤回" : "洗牌"}`, 1600);
    return true;
  }

  function goHome() {
    hideResult();
    stopTimedClock();
    state.runCards = [];
    state.runGains = {};
    state.recipeNext = null;
    dom.galleryOverlay.hidden = true;
    clearTimeout(state.introTimer);
    state.introTyping = false;
    state.transitioning = false;
    state.gameplayStarted = false;
    state.started = false;
    state.phase = "idle";
    state.score = 0;
    state.level = 1;
    state.combo = 0;
    state.comboExpiresAt = 0;
    state.maxCombo = 0;
    state.levelStartScore = 0;
    state.busy = true;
    buildLevel(1, { preview: true });
    dom.introOverlay.hidden = true;
    dom.wipeLayer.hidden = true;
    dom.wipeLayer.classList.remove("is-fading");
    if (dom.wipeCircle.getAnimations) dom.wipeCircle.getAnimations().forEach((anim) => anim.cancel());
    dom.wipeCircle.style.transform = "scale(0)";
    dom.startOverlay.hidden = false;
    updateBest();
    audio.ui();
    fitStage();
  }

  /* ---------------------------------------------------------
     Undo / shuffle
     --------------------------------------------------------- */
  function restoreSnapshot(snap) {
    const places = new Map(snap.places);
    state.score = snap.score;
    state.combo = snap.combo;
    state.comboExpiresAt = snap.comboExpiresAt;
    state.maxCombo = snap.maxCombo;
    state.levelMoves = snap.moves;
    state.matches = snap.matches;
    state.charge = snap.charge;
    state.litIds = new Set(snap.litIds);
    state.beamAnchor = snap.beamAnchor;
    state.scanCursor = snap.scanCursor;
    state.nextUpgrade = snap.nextUpgrade;
    state.pulseUntil = snap.pulseUntil;
    if (pulseActive()) schedulePulseEnd(state.pulseUntil - performance.now());
    else clearTimeout(state.pulseTimer);
    state.tray = snap.tray.slice();

    for (const tile of state.tiles) {
      tile.place = places.get(tile.id) || "cleared";
      if (!tile.el) continue;
      tile.el.classList.remove("is-picked", "is-matching", "just-free", "is-clicked", "is-pressing");
      if (tile.el.getAnimations) tile.el.getAnimations().forEach((a) => a.cancel());
      if (tile.place === "board") {
        tile.el.style.display = "";
        tile.el.classList.remove("is-spawning");
        tile.el.classList.add("is-settled");
      } else {
        tile.el.style.display = "none";
      }
    }

    state.trayEls.clear();
    dom.trayItems.innerHTML = "";
    state.tray.forEach((id) => {
      const tile = byId(id);
      if (!tile) return;
      const el = createTrayItem(tile);
      el.style.opacity = "1";
      state.trayEls.set(id, el);
      dom.trayItems.appendChild(el);
    });
    layoutTray();
    computeBlocked(true);
    state.busy = false;
    dom.trayShell.classList.remove("is-danger");
    dom.comboBadge.classList.remove("is-show", "is-pop");
    updateHUD();
    updateTrayUI();
  }

  function undo() {
    if (state.phase !== "playing" || state.busy) return;
    if (state.undos <= 0) {
      if (!buyTool("undo")) {
        showToast(`撤回用完啦 · ${COIN_TOOL_COST.undo} 金币可以续一次`, 1900);
        return;
      }
    }
    if (!state.undoStack.length) {
      showToast("还没有可以撤回的一步。", 1600);
      return;
    }
    const snap = state.undoStack.pop();
    restoreSnapshot(snap);
    state.undos -= 1;
    state.combo = 0;
    state.comboExpiresAt = 0;
    audio.undo();
    showToast(`撤回成功 · 还剩 ${state.undos} 次`, 1300);
    updateHUD();
  }

  function setTileType(tile, typeIndex) {
    tile.type = typeIndex;
    if (tile.el) {
      applyTypeVisual(tile.el, TYPES[typeIndex]);
      tile.el.setAttribute("aria-label", `${TYPES[typeIndex].name}图案，第 ${tile.layer + 1} 层`);
    }
  }

  async function shuffleBoard() {
    if (state.phase !== "playing" || state.busy) return;
    if (state.shuffles <= 0) {
      if (!buyTool("shuffle")) {
        showToast(`洗牌用完啦 · ${COIN_TOOL_COST.shuffle} 金币可以续一次`, 1900);
        return;
      }
    }
    const board = state.tiles.filter((tile) => tile.place === "board");
    if (board.length < 3) return;

    state.busy = true;
    state.shuffles -= 1;
    state.combo = 0;
    state.comboExpiresAt = 0;
    state.undoStack = [];
    dom.comboBadge.classList.remove("is-show");
    dom.tiles.classList.add("is-shuffling");
    audio.shuffle();
    updateHUD();

    await wait(190);

    const free = board.filter((tile) => !tile.blocked);
    let guaranteed = false;

    if (free.length >= 3) {
      const counts = new Map();
      for (const tile of board) counts.set(tile.type, (counts.get(tile.type) || 0) + 1);

      let candidateTypes = Array.from(counts.entries())
        .filter(([, count]) => count >= 3)
        .map(([type]) => type);
      candidateTypes.sort((a, b) => {
        const trayA = state.tray.filter((id) => byId(id) && byId(id).type === a).length;
        const trayB = state.tray.filter((id) => byId(id) && byId(id).type === b).length;
        return trayB - trayA || Math.random() - 0.5;
      });

      if (candidateTypes.length) {
        guaranteed = true;
        const targetType = candidateTypes[0];
        const chosenFree = shuffle(free).slice(0, 3);
        const chosenSet = new Set(chosenFree);
        const others = board.filter((tile) => !chosenSet.has(tile));
        const restCounts = new Map(counts);
        restCounts.set(targetType, restCounts.get(targetType) - 3);

        const restTypes = [];
        restCounts.forEach((count, typeIndex) => {
          for (let i = 0; i < count; i += 1) restTypes.push(typeIndex);
        });
        shuffle(restTypes);
        others.forEach((tile, index) => setTileType(tile, restTypes[index]));
        chosenFree.forEach((tile) => setTileType(tile, targetType));
      }
    }

    if (!guaranteed) {
      const types = board.map((tile) => tile.type);
      shuffle(types);
      board.forEach((tile, index) => setTileType(tile, types[index]));
    }

    await wait(230);
    dom.tiles.classList.remove("is-shuffling");
    computeBlocked(true);
    state.busy = false;
    updateHUD();
    showToast(guaranteed ? "洗牌完成 · 出现一组三连！" : "图案重新排队啦。", 1600);
  }

  /* ---------------------------------------------------------
     Toast / hints
     --------------------------------------------------------- */
  function showToast(message, duration = 2300) {
    clearTimeout(state.toastTimer);
    dom.toast.textContent = message;
    dom.toast.classList.add("is-show");
    state.toastTimer = setTimeout(() => dom.toast.classList.remove("is-show"), duration);
  }

  function scheduleHint() {
    clearTimeout(state.hintTimer);
    if (REDUCED) return;
    state.hintTimer = setTimeout(() => {
      if (state.phase !== "playing" || state.busy) return;
      const free = freeTiles();
      if (!free.length) return;
      const tile = free[Math.floor(Math.random() * free.length)];
      if (!tile || !tile.el) return;
      tile.el.classList.add("is-hint");
      setTimeout(() => tile.el && tile.el.classList.remove("is-hint"), 2200);
    }, 9000);
  }

  /* ---------------------------------------------------------
     Confetti
     --------------------------------------------------------- */
  function confetti() {
    if (REDUCED) return;
    const colors = ["#111111", "#3d3d3d", "#7b7b7b", "#bdb9ad", "#fffdf6"];
    for (let i = 0; i < 54; i += 1) {
      const piece = document.createElement("span");
      piece.className = "confetti";
      piece.style.left = `${rand(4, 96)}vw`;
      piece.style.top = `${rand(-12, -2)}vh`;
      piece.style.background = colors[i % colors.length];
      piece.style.width = `${rand(6, 11)}px`;
      piece.style.height = `${rand(10, 18)}px`;
      dom.resultOverlay.appendChild(piece);
      const dx = rand(-120, 120);
      const dy = rand(80, 150);
      piece
        .animate(
          [
            { transform: "translate(0, 0) rotate(0deg)", opacity: 0 },
            { transform: `translate(${dx * 0.3}px, ${dy}px) rotate(${rand(120, 320)}deg)`, opacity: 1, offset: 0.25 },
            { transform: `translate(${dx}px, ${innerHeight + 80}px) rotate(${rand(420, 900)}deg)`, opacity: 0.85 }
          ],
          { duration: rand(1800, 3200), delay: rand(0, 420), easing: "cubic-bezier(.1,.6,.4,1)" }
        )
        .finished.catch(() => {})
        .then(() => piece.remove());
    }
  }

  /* ---------------------------------------------------------
     Start / flow
     --------------------------------------------------------- */
  function startGame() {
    if (state.started) return;
    state.started = true;
    state.hasStartedOnce = true;
    state.runCards = [];
    state.runGains = {};
    state.recipeNext = null;
    state.runDepth = 1;
    state.nodeType = "fight";
    state.nodeGoalMult = 1;
    state.runWon = false;
    state.bonusUndo = 0;
    state.bonusShuffle = 0;
    if (state.soundOn) audio.unlock();
    audio.ui();

    if (params.has("autostart") || state.fast) {
      dom.startOverlay.hidden = true;
      enterGameplay();
      return;
    }

    audio.boot();
    // 序章只在第一次开局时演一遍，之后直接进牌局。
    if (meta.introSeen) {
      runDarkWipe(() => {
        dom.startOverlay.hidden = true;
        enterGameplay();
      });
      return;
    }
    meta.introSeen = true;
    saveMeta();
    runDarkWipe(() => beginIntro());
  }

  function enterGameplay() {
    if (state.gameplayStarted) return;
    state.gameplayStarted = true;
    dom.startOverlay.hidden = true;
    dom.introOverlay.hidden = true;
    state.cursor.active = false;
    state.cursor.moved = false;
    state.tiles.forEach((tile) => { tile.lastLitAt = 0; });
    refreshLighting();
    startLightLoop();

    if (state.phase === "idle") {
      state.phase = "playing";
      state.levelStartScore = state.score;
      state.levelStartTime = performance.now();
      state.levelMoves = 0;
      const waitForSpawn = Math.max(0, state.spawnUntil - performance.now());
      setTimeout(() => {
        if (state.phase !== "playing") return;
        state.busy = false;
        updateHUD();
        audio.start();
        scheduleHint();
      }, waitForSpawn + 100);
    } else if (state.phase === "playing") {
      state.busy = false;
      updateHUD();
      audio.start();
    }

    if (state.mode === "night" && state.nightRounds.length && !state.nightRoundIds.length) {
      setTimeout(() => {
        if (state.phase === "playing" && state.mode === "night" && !state.nightRoundIds.length) {
          startNightRound(0);
        }
      }, 420);
    }

    if (state.mode === "timed" && state.phase === "playing") startTimedClock();
  }

  let storyLines = INTRO_LINES.slice();
  let storyNext = null;
  let storyWipe = true;

  function startStory(lines, onDone, options = {}) {
    storyLines = (lines || []).slice();
    storyNext = typeof onDone === "function" ? onDone : null;
    storyWipe = options.wipe !== false;
    if (dom.introLevel) dom.introLevel.textContent = options.level || "LEVEL 01 / 美食塔";
    if (dom.introTitle) dom.introTitle.textContent = options.title || "美食塔";
    if (dom.introEnter) {
      const label = dom.introEnter.querySelector("span");
      if (label) label.textContent = options.enter || "进入第 1 关";
    }
    dom.introOverlay.hidden = false;
    resetIntroUI();
    state.introTimer = window.setTimeout(() => typeIntroLine(0), 320);
  }

  function resetIntroUI() {
    clearTimeout(state.introTimer);
    state.introTyping = false;
    state.introLineIndex = 0;
    state.introChar = 0;
    state.transitioning = false;
    dom.introText.textContent = "";
    dom.introText.classList.remove("is-typing");
    dom.introArrow.classList.add("is-off");
    dom.introEnter.hidden = true;
    dom.skipIntro.disabled = false;
    dom.introCounter.textContent = `1 / ${Math.max(1, storyLines.length)}`;
  }

  function beginIntro() {
    dom.startOverlay.hidden = true;
    startStory(INTRO_LINES, enterGameplay, { level: "LEVEL 01 / 美食塔", title: "美食塔", enter: "进入第 1 关", wipe: true });
  }

  function typeIntroLine(index) {
    if (state.transitioning) return;
    if (index >= storyLines.length) {
      finishIntro();
      return;
    }
    clearTimeout(state.introTimer);
    state.introLineIndex = index;
    state.introChar = 0;
    state.introTyping = true;
    dom.introText.textContent = "";
    dom.introText.classList.add("is-typing");
    dom.introArrow.classList.add("is-off");
    dom.introEnter.hidden = true;
    dom.introCounter.textContent = `${index + 1} / ${Math.max(1, storyLines.length)}`;
    audio.introLine();

    const line = storyLines[index] || "";
    const tick = () => {
      if (!state.introTyping || state.transitioning) return;
      state.introChar += 1;
      dom.introText.textContent = line.slice(0, state.introChar);
      if (state.introChar >= line.length) {
        finishIntroTyping();
        return;
      }
      if (state.introChar % 3 === 0) audio.typeTick();
      const ch = line[state.introChar - 1];
      const pause = /[，。！？、…]/.test(ch) ? 165 : 34;
      state.introTimer = window.setTimeout(tick, pause);
    };

    state.introTimer = window.setTimeout(tick, 220);
  }

  function finishIntroTyping() {
    if (!state.introTyping) return;
    state.introTyping = false;
    clearTimeout(state.introTimer);
    const line = storyLines[state.introLineIndex] || "";
    dom.introText.textContent = line;
    dom.introText.classList.remove("is-typing");
    if (state.introLineIndex >= storyLines.length - 1) {
      dom.introArrow.classList.add("is-off");
      dom.introEnter.hidden = false;
    } else {
      dom.introArrow.classList.remove("is-off");
    }
  }

  function advanceIntro() {
    if (dom.introOverlay.hidden || state.transitioning) return;
    if (state.introTyping) {
      finishIntroTyping();
      return;
    }
    if (state.introLineIndex < storyLines.length - 1) {
      typeIntroLine(state.introLineIndex + 1);
      return;
    }
    finishIntro();
  }

  const wipeNoise = (() => {
    const data = new Uint8Array(32 * 32);
    let seed = 9137;
    for (let i = 0; i < data.length; i += 1) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      data[i] = seed >>> 24;
    }
    return data;
  })();

  function runDarkWipe(onCovered) {
    dom.wipeLayer.hidden = false;
    dom.wipeLayer.classList.remove("is-fading");
    const canvas = dom.wipeCanvas;
    const ctx = canvas && canvas.getContext("2d");
    if (!ctx) {
      dom.wipeLayer.classList.add("is-fading");
      if (typeof onCovered === "function") onCovered();
      return;
    }

    const scale = 4;
    const w = Math.max(1, Math.ceil(window.innerWidth / scale));
    const h = Math.max(1, Math.ceil(window.innerHeight / scale));
    canvas.width = w;
    canvas.height = h;
    ctx.clearRect(0, 0, w, h);
    const image = ctx.createImageData(w, h);
    const data = image.data;
    const duration = ms(1500);
    const start = performance.now();

    const frame = (now) => {
      const t = Math.min(1, (now - start) / Math.max(1, duration));
      const threshold = 1.2 - t * 1.65;
      const scroll = Math.floor(t * 11);
      let offset = 0;
      for (let y = 0; y < h; y += 1) {
        for (let x = 0; x < w; x += 1) {
          const nx = (x / w) * 2 - 1;
          const ny = (y / h) * 2 - 1;
          const g = 1 - Math.min(1, Math.hypot(nx, ny) / 1.05);
          const n = wipeNoise[(((y / 3) | 0) + (scroll % 32)) % 32 * 32 + ((((x / 3) | 0) + scroll) % 32)] / 255;
          const alpha = Math.max(0, Math.min(1, (g + (n - 0.5) * 0.34 - threshold) / 0.18));
          data[offset] = 0;
          data[offset + 1] = 0;
          data[offset + 2] = 0;
          data[offset + 3] = alpha * 255;
          offset += 4;
        }
      }
      ctx.putImageData(image, 0, 0);
      if (t < 1) {
        requestAnimationFrame(frame);
        return;
      }
      state.transitioning = false;
      if (typeof onCovered === "function") onCovered();
      window.setTimeout(() => {
        dom.wipeLayer.classList.add("is-fading");
        window.setTimeout(() => {
          dom.wipeLayer.hidden = true;
          dom.wipeLayer.classList.remove("is-fading");
        }, ms(460));
      }, ms(80));
    };
    requestAnimationFrame(frame);
  }

  function finishIntro() {
    if (dom.introOverlay.hidden || state.transitioning) return;
    state.transitioning = true;
    state.introTyping = false;
    clearTimeout(state.introTimer);
    dom.skipIntro.disabled = true;
    dom.introEnter.hidden = true;
    dom.introArrow.classList.add("is-off");
    const next = storyNext;
    storyNext = null;

    // 通关后的剧情不做过场遮罩，收起来直接看战果。
    if (!storyWipe) {
      dom.introOverlay.hidden = true;
      state.transitioning = false;
      if (next) next();
      return;
    }

    audio.wipe();
    runDarkWipe(() => {
      dom.introOverlay.hidden = true;
      if (next) next();
      else enterGameplay();
    });
  }

  function openGallery() {
    pausePlayClock();
    refreshGallery();
    dom.galleryOverlay.hidden = false;
    audio.ui();
    updateHUD();
    setTimeout(() => dom.galleryClose.focus({ preventScroll: true }), 40);
  }

  function closeGallery() {
    dom.galleryOverlay.hidden = true;
    audio.ui();
    if (state.phase === "playing") resumePlayClock();
    updateHUD();
  }

  function setSound(on) {
    state.soundOn = Boolean(on);
    audio.enabled = state.soundOn;
    storeSet("qtan-sound", state.soundOn);
    [dom.soundBtn, dom.bootSoundBtn].forEach((btn) => {
      if (!btn) return;
      btn.classList.toggle("is-muted", !state.soundOn);
      btn.setAttribute("aria-label", state.soundOn ? "关闭声音" : "开启声音");
    });
    if (state.soundOn) {
      audio.unlock();
      audio.ui();
    } else {
      music.stop();
    }
  }

  function fitStage() {
    if (!dom.stage) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    const mobile = width <= 700;

    if (mobile) {
      dom.stage.style.transform = "";
      // The board keeps its internal 668x450 design space and is scaled
      // down as one unit, so every tile stays perfectly aligned on a phone.
      const boardWidth = dom.board.clientWidth;
      const boardScale = boardWidth > 0 ? boardWidth / CFG.boardW : 1;
      dom.tiles.style.transform = `scale(${boardScale})`;
      dom.tiles.style.transformOrigin = "0 0";
    } else {
      dom.tiles.style.transform = "";
      const cardW = dom.gameCard ? dom.gameCard.offsetWidth || 760 : 760;
      const cardH = dom.gameCard ? dom.gameCard.offsetHeight || 845 : 845;
      const scale = Math.min((width - 18) / (cardW + 18), (height - 18) / (cardH + 18), 1.22);
      dom.stage.style.transform = `scale(${Math.max(0.28, scale)})`;
    }
    sizeTray();
  }

  /* ---------------------------------------------------------
     Testing hooks (harmless in normal play)
     --------------------------------------------------------- */
  function debugSnapshot() {
    return {
      phase: state.phase,
      level: state.level,
      score: Math.round(state.score),
      best: state.best,
      board: boardCount(),
      tray: state.tray.length,
      free: freeTiles().length,
      busy: state.busy,
      undos: state.undos,
      shuffles: state.shuffles,
      palette: state.palette.slice(),
      startOpen: !dom.startOverlay.hidden,
      introOpen: !dom.introOverlay.hidden,
      transition: state.transitioning,
      gameplayStarted: state.gameplayStarted,
      layerUnique: state.layerStats.unique,
      layerTotal: state.layerStats.total,
      layerDiversity: state.layerStats.diversity,
      resultOpen: !dom.resultOverlay.hidden,
      typeCounts: state.tiles.reduce((acc, tile) => {
        acc[tile.type] = (acc[tile.type] || 0) + (tile.place === "board" ? 1 : 0);
        return acc;
      }, {})
    };
  }

  async function waitUntil(fn, timeout = 5000) {
    const started = performance.now();
    while (!fn()) {
      if (performance.now() - started > timeout) return false;
      await new Promise((resolve) => setTimeout(resolve, 20));
    }
    return true;
  }

  async function autoSolve() {
    let guard = 0;
    while (state.phase === "playing" && guard < 240) {
      guard += 1;
      await waitUntil(() => !state.busy, 6000);
      if (state.phase !== "playing") break;
      const free = freeTiles().slice().sort((a, b) => a.rank - b.rank);
      if (!free.length) break;
      await pickTile(free[0]);
      await wait(20);
    }
    return debugSnapshot();
  }

  /* ---------------------------------------------------------
     Events / init
     --------------------------------------------------------- */
  function bindEvents() {
    dom.board.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      moveCursorLight(event.clientX, event.clientY);
    });
    dom.board.addEventListener("pointerleave", () => {
      state.cursor.active = false;
      startLightLoop();
    });
    // 手机上探照模式没有鼠标：按下时先把光圈挪到手指位置，再判定这张牌。
    dom.board.addEventListener("pointerdown", (event) => {
      if (state.mode !== "spotlight") return;
      updateSpotlight(event);
    }, { passive: true });
    dom.board.addEventListener("focusin", (event) => {
      // Keyboard focus receives the same light as a pointer, with no blind pick.
      if (!event.target.matches(".tile:focus-visible")) return;
      const tile = byId(event.target.dataset.id);
      if (tile) focusLight(tile, true);
    });
    dom.startBtn.addEventListener("click", startGame);
    dom.galleryBtn.addEventListener("click", openGallery);
    dom.bootGalleryBtn.addEventListener("click", openGallery);
    dom.galleryClose.addEventListener("click", closeGallery);
    dom.galleryOverlay.addEventListener("click", (event) => {
      if (event.target === dom.galleryOverlay) closeGallery();
    });
    dom.planetBtn?.addEventListener("click", openPlanet);
    dom.bootPlanetBtn?.addEventListener("click", openPlanet);
    dom.bootSpireBtn?.addEventListener("click", () => {
      if (window.SpireMode) window.SpireMode.open();
    });
    dom.resultPlanetBtn?.addEventListener("click", openPlanet);
    dom.planetClose?.addEventListener("click", closePlanet);
    dom.planetOverlay?.addEventListener("click", (event) => {
      if (event.target === dom.planetOverlay) closePlanet();
    });
    dom.growBtn?.addEventListener("click", growPlanet);
    dom.drawRelicBtn?.addEventListener("click", drawRelic);
    dom.relicPrev?.addEventListener("click", () => changeRelicPage(-1));
    dom.relicNext?.addEventListener("click", () => changeRelicPage(1));
    dom.planetPanel?.addEventListener("pointermove", onPlanetPointerMove);
    dom.saveBtn?.addEventListener("click", openSavePanel);
    dom.bootSaveBtn?.addEventListener("click", openSavePanel);
    dom.saveClose?.addEventListener("click", closeSavePanel);
    dom.saveOverlay?.addEventListener("click", (event) => {
      if (event.target === dom.saveOverlay) closeSavePanel();
    });
    dom.saveCopy?.addEventListener("click", copySaveCode);
    dom.saveImport?.addEventListener("click", submitSaveCode);
    dom.saveDownload?.addEventListener("click", downloadSave);
    dom.saveReset?.addEventListener("click", resetSave);
    dom.shopCards?.forEach((card) => card.addEventListener("click", () => buyUpgrade(card.dataset.upgrade)));
    dom.supplyBtns?.forEach((btn) => btn.addEventListener("click", () => buySupply(btn.dataset.supply)));
    dom.relicShelf?.addEventListener("click", (event) => {
      const card = event.target.closest("[data-relic]");
      if (card) toggleRelic(card.dataset.relic);
    });

    dom.soundBtn.addEventListener("click", () => setSound(!state.soundOn));
    dom.bootSoundBtn.addEventListener("click", () => setSound(!state.soundOn));
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && state.started && state.soundOn) audio.unlock();
    });
    document.addEventListener("pointerdown", () => {
      if (state.started && state.soundOn && (!music.running || (audio.ctx && audio.ctx.state === "suspended"))) {
        audio.unlock();
      }
    }, { passive: true });
    dom.undoBtn.addEventListener("click", undo);
    dom.shuffleBtn.addEventListener("click", () => {
      shuffleBoard().catch(() => {});
    });
    dom.peekBtn.addEventListener("click", usePeek);
    dom.board.addEventListener("pointermove", onBoardPointerMove);
    dom.board.addEventListener("pointerenter", onBoardPointerMove);
    dom.board.addEventListener("pointerleave", onBoardPointerLeave);
    dom.skipIntro.addEventListener("click", finishIntro);
    dom.introEnter.addEventListener("click", finishIntro);
    dom.introOverlay.addEventListener("click", (event) => {
      if (event.target.closest("button")) return;
      advanceIntro();
    });
    if (dom.resultPrimary) {
      dom.resultPrimary.addEventListener("click", () => {
        if (state.resultMode === "win") nextLevel();
        else restartRun();
      });
    }
    dom.resultRevive?.addEventListener("click", revive);
    dom.resultSecondary.addEventListener("click", goHome);
    document.addEventListener("keydown", (event) => {
      if (!dom.introOverlay.hidden) {
        if (event.key === "Escape") {
          event.preventDefault();
          finishIntro();
          return;
        }
        if ((event.key === " " || event.key === "Enter") && !event.target.closest("button")) {
          event.preventDefault();
          advanceIntro();
          return;
        }
      }
      if (event.key === "Escape" && dom.saveOverlay && !dom.saveOverlay.hidden) {
        closeSavePanel();
        return;
      }
      if (event.key === "Escape" && dom.planetOverlay && !dom.planetOverlay.hidden) {
        closePlanet();
        return;
      }
      if (event.key === "Escape" && !dom.galleryOverlay.hidden) {
        closeGallery();
        return;
      }
      if (event.key === "u" || event.key === "U") {
        if (
          !dom.resultOverlay.hidden ||
          !dom.startOverlay.hidden ||
          !dom.introOverlay.hidden ||
          !dom.galleryOverlay.hidden ||
          (dom.planetOverlay && !dom.planetOverlay.hidden) ||
          (dom.saveOverlay && !dom.saveOverlay.hidden)
        ) return;
        undo();
      }
    });
    window.addEventListener("resize", () => {
      window.requestAnimationFrame(fitStage);
    });
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", () => {
        window.requestAnimationFrame(fitStage);
      });
    }
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) startLightLoop();
      if (!document.hidden && audio.ctx && audio.ctx.state === "suspended") {
        audio.ctx.resume().catch(() => {});
      }
      if (document.hidden) saveMeta();
    });
    window.addEventListener("pagehide", () => saveMeta());
    window.addEventListener("storage", (event) => {
      if (!event.key || (event.key !== SAVE_KEY && event.key !== SAVE_MIRROR_KEY)) return;
      syncExternalSave(event.newValue);
    });
  }

  function init() {
    cacheDom();
    state.best = Number(storeGet("qtan-best", 0)) || 0;
    state.soundOn = storeGet("qtan-sound", true) !== false;
    audio.enabled = state.soundOn;
    if (state.fast) document.body.classList.add("is-fast");

    if (location.protocol === "http:" || location.protocol === "https:") {
      const manifest = document.createElement("link");
      manifest.rel = "manifest";
      manifest.href = "manifest.webmanifest";
      document.head.appendChild(manifest);
    }

    buildTraySlots();
    buildStartStrip();
    buildGallery();
    mountNightUI();
    bindEvents();
    fitStage();

    dom.soundBtn.classList.toggle("is-muted", !state.soundOn);
    dom.soundBtn.setAttribute("aria-label", state.soundOn ? "关闭声音" : "开启声音");
    dom.bootSoundBtn.classList.toggle("is-muted", !state.soundOn);
    dom.bootSoundBtn.setAttribute("aria-label", state.soundOn ? "关闭声音" : "开启声音");
    dom.startBest.textContent = `最高分 ${state.best.toLocaleString("zh-CN")}`;
    dom.resultBest.textContent = state.best.toLocaleString("zh-CN");

    buildLevel(1, { preview: true });
    planetEngine.init(dom.planetCanvas);

    if (!SaveStore.ctx.local && !SaveStore.ctx.cookie) {
      window.setTimeout(() => {
        showToast("这台浏览器禁止本地存档：请到「行星 → 存档」复制存档码保存进度", 6200);
      }, 1600);
    } else if (SaveStore.ctx.migrated) {
      window.setTimeout(() => showToast("旧存档已升级到新版存档系统", 2600), 1200);
    } else if (SaveStore.ctx.restoredFrom) {
      window.setTimeout(() => showToast(`存档已从${SaveStore.ctx.restoredFrom}恢复`, 2600), 1200);
    }

    if (params.has("autostart")) {
      setTimeout(() => {
        startGame();
      }, state.fast ? 60 : 160);
    }
  }

  window.__QTAN__ = {
    state,
    meta,
    types: TYPES,
    start: startGame,
    undo,
    shuffle: () => shuffleBoard(),
    pickFree: () => {
      const free = freeTiles();
      if (!free.length) return null;
      return pickTile(free[Math.floor(Math.random() * free.length)]);
    },
    pickRank: (rank) => {
      const tile = state.tiles.find((item) => item.place === "board" && item.rank === Number(rank));
      return tile ? pickTile(tile) : null;
    },
    solve: autoSolve,
    upgrade: () => { if (state.phase === "playing") offerUpgrade(); },
    complete: () => { if (state.phase === "playing" && !state.busy) finishLevel(); },
    snapshot: debugSnapshot,
    build: (level) => buildLevel(level || 1),
    skipIntro: finishIntro,
    enter: enterGameplay,
    advanceIntro,
    setFast: (value) => {
      state.fast = Boolean(value);
      document.body.classList.toggle("is-fast", state.fast);
    },
    save: () => { saveMeta(); return buildSaveCode(); },
    fit: fitStage
  };

  init();
})();





