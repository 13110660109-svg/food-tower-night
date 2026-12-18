/* 深空厨房 · 三消战斗（杀戮尖塔式地图 + 血条 + 意图，战斗靠三消） */
(function (global) {
  "use strict";

    const COLS = 5;
  const ROWS = 4;
  const ACTIONS = 3;

  const FACTIONS = [
    { id: "spicy", name: "辣", icon: "♨", color: "#ff8d7a", base: 8, per: 3, up: 30 },
    { id: "sweet", name: "甜", icon: "◆", color: "#a9c2ff", base: 9, per: 3, up: 25 },
    { id: "fresh", name: "鲜", icon: "✧", color: "#9fe0a0", base: 6, per: 2, up: 25 },
    { id: "craft", name: "工", icon: "⚒", color: "#f0c27a", base: 0, per: 0, up: 40 }
  ];

  const ENEMY_POOL = {
    fight: [
      { id: "slime", name: "腐烂史莱姆", hp: 38, pattern: ["attack7", "attack7", "heavy11"] },
      { id: "fork", name: "叉子精", hp: 34, pattern: ["attack6", "attack9", "attack6"] },
      { id: "bread", name: "面包虫", hp: 42, pattern: ["attack8", "guard", "heavy12"] },
      { id: "egg", name: "煎蛋兽", hp: 36, pattern: ["attack7", "heavy11"] },
      { id: "cookie", name: "饼干兵", hp: 40, pattern: ["attack6", "attack6", "attack10"] },
      { id: "can", name: "罐头人", hp: 44, pattern: ["guard", "attack9", "heavy13"] },
      { id: "pepper", name: "辣椒炸弹", hp: 33, pattern: ["heavy14", "attack5"] },
      { id: "mushroom", name: "蘑菇怪", hp: 46, pattern: ["attack8", "attack8", "guard"] }
    ],
    elite: [
      { id: "fridge", name: "饥饿冰箱", hp: 62, pattern: ["attack10", "double8", "heavy16"] },
      { id: "spoon", name: "汤勺怪", hp: 56, pattern: ["attack9", "heavy15", "attack9"] },
      { id: "jug", name: "咖啡壶", hp: 58, pattern: ["attack11", "attack8", "heavy14"] },
      { id: "pot", name: "火锅怪", hp: 66, pattern: ["attack10", "double9", "heavy18"] },
      { id: "icecream", name: "冰淇淋雪怪", hp: 60, pattern: ["attack12", "attack7", "attack7"] },
      { id: "noodle", name: "面条触手", hp: 64, pattern: ["attack9", "attack9", "attack9", "heavy16"] }
    ],
    boss: [
      { id: "chef", name: "焦炭厨师", hp: 95, pattern: ["attack12", "double9", "guard", "heavy22"] },
      { id: "roast", name: "烤鸡王", hp: 110, pattern: ["attack14", "double10", "guard", "heavy26"] }
    ]
  };


  const CARDS = [
    { id: "chop", rarity: "common", name: "切菜", cost: 1, type: "attack", desc: "造成 6 点伤害。", dmg: 6 },
    { id: "fire", rarity: "uncommon", name: "猛火", cost: 2, type: "attack", desc: "造成 14 点伤害。", dmg: 14 },
    { id: "plate", rarity: "common", name: "装盘", cost: 1, type: "skill", desc: "获得 5 点护甲。", block: 5 },
    { id: "stew", rarity: "uncommon", name: "慢炖", cost: 2, type: "skill", desc: "获得 10 点护甲，回复 3 点。", block: 10, heal: 3 },
    { id: "spice", rarity: "common", name: "调味", cost: 0, type: "skill", desc: "抽 2 张牌。", draw: 2 },
    { id: "pickle", rarity: "uncommon", name: "腌制", cost: 1, type: "skill", desc: "敌人获得 4 层中毒。", poison: 4 },
    { id: "feast", rarity: "rare", name: "暴食", cost: 2, type: "attack", desc: "造成 8 点伤害，回复 4 点。", dmg: 8, heal: 4 },
    { id: "iron", rarity: "uncommon", name: "铁锅", cost: 2, type: "skill", desc: "获得 14 点护甲。", block: 14 },
    { id: "rage", rarity: "rare", name: "怒火", cost: 1, type: "power", desc: "本场战斗力量 +2。", power: { strength: 2 } },
    { id: "plan", rarity: "rare", name: "备菜", cost: 1, type: "power", desc: "本场战斗每回合多抽 1 张。", power: { draw: 1 } }
  ];

  // 遗物：结构照 DungeonScoundrel game-relics.js
  // { id, name, rarity, effect, value, desc }
  const RELICS = [
    { id: "heart", name: "铁心", rarity: "common", effect: "maxHp", value: 8, desc: "最大生命 +8。" },
    { id: "boots", name: "旧靴子", rarity: "common", effect: "maxHp", value: 5, desc: "最大生命 +5。" },
    { id: "whetstone", name: "磨刀石", rarity: "common", effect: "power", value: 2, desc: "造成的伤害 +2。" },
    { id: "shield", name: "铁盾", rarity: "common", effect: "block", value: 2, desc: "获得的护甲 +2。" },
    { id: "coin", name: "钱袋", rarity: "common", effect: "gold", value: 15, desc: "立刻获得 15 金币。" },
    { id: "battery", name: "电池", rarity: "uncommon", effect: "energy", value: 1, desc: "每回合能量 +1。" },
    { id: "clover", name: "四叶草", rarity: "uncommon", effect: "draw", value: 1, desc: "每回合多抽 1 张。" },
    { id: "fang", name: "尖牙", rarity: "uncommon", effect: "poison", value: 1, desc: "辣系三消额外上 1 层中毒。" },
    { id: "lantern", name: "提灯", rarity: "rare", effect: "energy", value: 1, desc: "每回合能量 +1。" },
    { id: "crown", name: "小皇冠", rarity: "rare", effect: "double", value: 0, desc: "其它遗物的数值加成翻倍。" }
  ];

  function ownedRelic(id) {
    return S.relics.some((r) => r.id === id);
  }

  // 按稀有度从未拥有的池里无放回抽样（照 relicChoicesByRarity）
  function relicChoicesByRarity(rarity, count = 1) {
    let pool = RELICS.filter((r) => r.rarity === rarity && !ownedRelic(r.id));
    if (!pool.length) pool = RELICS.filter((r) => r.rarity === rarity);
    const picks = [];
    while (pool.length && picks.length < count) picks.push(pool.splice(randInt(0, pool.length - 1), 1)[0]);
    return picks;
  }

  // 入库 → 立即生效 → 刷新（照 giveSpecificRelic）
  function giveRelic(relic) {
    if (!relic || ownedRelic(relic.id)) return;
    S.relics.push(relic);
    if (relic.effect === "maxHp") {
      S.playerMax += relic.value;
      S.playerHp += relic.value;
    }
    if (relic.effect === "gold") {
      S.gold += relic.value;
    }
    toast(`获得遗物 · ${relic.name}`);
    render();
  }

  // 按 effect 累加，皇冠翻倍（照 getRelicBonus + totalPower）
  function getRelicBonus(type) {
    let bonus = 0;
    for (const r of S.relics) {
      if (r.effect === type) bonus += r.value;
    }
    if (S.relics.some((r) => r.effect === "double")) bonus *= 2;
    return bonus;
  }

  function weightedCards(count) {
    const weights = { common: 60, uncommon: 30, rare: 10 };
    const picks = [];
    let guard = 0;
    while (picks.length < count && guard < 200) {
      guard += 1;
      const roll = Math.random() * 100;
      const rarity = roll < 60 ? "common" : roll < 90 ? "uncommon" : "rare";
      const pool = CARDS.filter((c) => (c.rarity || "common") === rarity && !picks.includes(c));
      if (pool.length) picks.push(pool[randInt(0, pool.length - 1)]);
      else if (picks.length < count) {
        const rest = CARDS.filter((c) => !picks.includes(c));
        if (!rest.length) break;
        picks.push(rest[randInt(0, rest.length - 1)]);
      }
    }
    return picks;
  }

  // 药水：一次性道具，最多 2 个
  const POTIONS = [
    { id: "heal", name: "热汤", desc: "回复 20 点生命。", heal: 20 },
    { id: "fire", name: "燃烧瓶", desc: "对目标造成 18 点伤害。", dmg: 18 },
    { id: "guard", name: "铁壁", desc: "获得 14 点护甲。", block: 14 },
    { id: "juice", name: "冰果汁", desc: "本回合 +2 能量。", energy: 2 },
    { id: "smoke", name: "烟雾弹", desc: "抽 2 张牌。", draw: 2 }
  ];

  const START_DECK = ["chop", "chop", "chop", "fire", "plate", "plate", "stew", "spice", "pickle", "rage"];

  function cardById(id) {
    return CARDS.find((c) => c.id === id);
  }

  const NODE_META = {
    fight: { icon: "†", short: "战", name: "战斗", desc: "普通敌人" },
    elite: { icon: "††", short: "精", name: "精英", desc: "更强，多给金币" },
    rest: { icon: "☾", short: "歇", name: "休息", desc: "回复 30% 生命" },
    shop: { icon: "◎", short: "店", name: "商店", desc: "花金币强化" },
    event: { icon: "?", short: "?", name: "事件", desc: "不知道会遇到什么" },
    treasure: { icon: "◇", short: "宝", name: "宝箱", desc: "白拿金币和生命" },
    boss: { icon: "♛", short: "BOSS", name: "BOSS", desc: "这一层的尽头" }
  };

  const EVENTS = [
    { title: "拾荒者", text: "一个捡垃圾的家伙伸手挡住了路。", options: [
      { label: "收下 40 金币", apply: () => { S.gold += 40; } },
      { label: "让他走（+6 最大生命）", apply: () => { S.playerMax += 6; S.playerHp += 6; } }
    ] },
    { title: "倾倒的汤锅", text: "一口大锅翻在地上，还冒着热气。", options: [
      { label: "喝一口（回 18 血）", apply: () => { S.playerHp = Math.min(S.playerMax, S.playerHp + 18); } },
      { label: "把锅扛走（+30 金币）", apply: () => { S.gold += 30; } }
    ] },
    { title: "赌局", text: "三个小行星在掷骰子，看你敢不敢押。", options: [
      { label: "押 40 金币（五成翻倍）", apply: () => { if (Math.random() < 0.5) S.gold += 40; else S.gold = Math.max(0, S.gold - 40); } },
      { label: "不赌，走人", apply: () => {} }
    ] },
    { title: "陷阱", text: "地板塌了一块，你踩了进去。", options: [
      { label: "硬扛（-10 血，+60 金币）", apply: () => { S.playerHp = Math.max(1, S.playerHp - 10); S.gold += 60; } },
      { label: "绕路（安全）", apply: () => {} }
    ] },
    { title: "老厨师的锅铲", text: "一把锅铲插在墙里，看起来还能用。", options: [
      { label: "强化「辣」（+3 伤害）", apply: () => { S.up.spicy += 3; } },
      { label: "掰下来卖钱（+45 金币）", apply: () => { S.gold += 45; } }
    ] }
  ];

  const S = {
    open: false,
    playerHp: 70,
    playerMax: 70,
    block: 0,
    gold: 0,
    enemy: null,
    enemies: [],
    target: 0,
    turn: 1,
    busy: false,
    weaken: 0,
    poison: 0,
    map: [],
    row: -1,
    path: [],
    tower: [],
    tray: [],
    actions: ACTIONS,
    up: { spicy: 0, sweet: 0, fresh: 0, craft: 0 },
    powers: { strength: 0, weak: 0, vulnerable: 0, poison: 0 },
    enemyPowers: { strength: 0, weak: 0, vulnerable: 0, poison: 0 },
    deck: [], draw: [], discard: [], hand: [], energy: 3, extraDraw: 0, relics: [],
    inBattle: false
  };

  const el = (id) => document.getElementById(id);
  const randInt = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const TYPES = (global.__QTAN__ && global.__QTAN__.types) || [];
  const iconOf = (index) => {
    const t = TYPES[index % Math.max(1, TYPES.length)];
    return t ? (t.file || "") : "";
  };

  /* ---------------- 地图 ---------------- */
  const ROW_H = 46;
  const MAP_PAD = 40;
  const MAP_COLS = 7;
  const MAP_ROWS = 15;
  const PATH_COUNT = 6;

  const TYPE_WEIGHTS = { fight: 46, event: 21, elite: 12, rest: 11, shop: 10 };

  function makeNode(row, col) {
    return { id: `n-${row}-${col}`, row, col, type: "fight", edges: [], done: false };
  }

  function crosses(a, b, c, d) {
    return (a.col < c.col && b.col > d.col) || (a.col > c.col && b.col < d.col);
  }

  function genMap() {
    const grid = Array.from({ length: MAP_ROWS }, () => new Array(MAP_COLS).fill(null));
    const edges = [];
    const nodeAt = (row, col) => {
      if (!grid[row][col]) grid[row][col] = makeNode(row, col);
      return grid[row][col];
    };
    const crossesAny = (from, to) => edges.some((e) => e.from.row === from.row && e.to.row === to.row && crosses(from, to, e.from, e.to));
    const clamp = (v) => Math.max(0, Math.min(MAP_COLS - 1, v));

    for (let pth = 0; pth < PATH_COUNT; pth += 1) {
      let col = randInt(0, MAP_COLS - 1);
      let prev = null;
      for (let row = 0; row < MAP_ROWS; row += 1) {
        let node = nodeAt(row, col);
        if (prev) {
          if (crossesAny(prev, node)) {
            const alts = [col - 1, col + 1].filter((c2) => c2 >= 0 && c2 < MAP_COLS && !crossesAny(prev, nodeAt(row, c2)));
            if (alts.length) {
              col = alts[randInt(0, alts.length - 1)];
              node = nodeAt(row, col);
            }
          }
          if (!prev.edges.includes(node.id)) {
            prev.edges.push(node.id);
            edges.push({ from: prev, to: node });
          }
        }
        prev = node;
        if (row < MAP_ROWS - 1) col = clamp(col + randInt(-1, 1));
      }
    }

    // 类型
    for (let row = 0; row < MAP_ROWS; row += 1) {
      for (let col = 0; col < MAP_COLS; col += 1) {
        const node = grid[row][col];
        if (!node) continue;
        if (row === 0) { node.type = "fight"; continue; }
        if (row === MAP_ROWS - 1) { node.type = "boss"; continue; }
        if (row === 8) { node.type = "treasure"; continue; }
        if (row === MAP_ROWS - 2) { node.type = "rest"; continue; }
        node.type = weightedType(row);
      }
    }

    // 每个节点都要有出口（能往 boss 走）
    for (let row = MAP_ROWS - 2; row >= 0; row -= 1) {
      for (let col = 0; col < MAP_COLS; col += 1) {
        const node = grid[row][col];
        if (!node || node.edges.length) continue;
        const options = [col - 1, col, col + 1].filter((c2) => c2 >= 0 && c2 < MAP_COLS && grid[row + 1][c2]);
        const target = grid[row + 1][options.length ? options[randInt(0, options.length - 1)] : 0];
        if (target) {
          node.edges.push(target.id);
          edges.push({ from: node, to: target });
        }
      }
    }

    // 平衡保证：移植自 DungeonScoundrel adventure-map.js
    const midNodes = [];
    for (let row = 1; row < MAP_ROWS - 2; row += 1) midNodes.push(...grid[row].filter(Boolean));
    if (midNodes.length) {
      let shops = midNodes.filter((n) => n.type === "shop");
      let guard = 0;
      while (shops.length < 2 && guard < 20) {
        guard += 1;
        const target = midNodes[randInt(0, midNodes.length - 1)];
        if (target.type !== "shop" && target.type !== "rest" && target.type !== "treasure") {
          target.type = "shop";
          shops = midNodes.filter((n) => n.type === "shop");
        }
      }
      let elites = midNodes.filter((n) => n.type === "elite");
      while (elites.length > 3) {
        elites.pop().type = "fight";
        elites = midNodes.filter((n) => n.type === "elite");
      }
    }
    (grid[1] || []).forEach((n) => { if (n && n.type === "elite") n.type = "fight"; });

    S.map = [];
    for (let row = 0; row < MAP_ROWS; row += 1) S.map.push(grid[row].filter(Boolean));

    // 最后一排只留一个 boss，居中
    let lastRow = S.map[MAP_ROWS - 1];
    if (lastRow.length) {
      const boss = lastRow[0];
      for (const other of lastRow.slice(1)) {
        for (const rowNodes of S.map) {
          for (const node of rowNodes) node.edges = node.edges.map((id) => (id === other.id ? boss.id : id));
        }
      }
      boss.col = 3;
      lastRow = [boss];
      S.map[MAP_ROWS - 1] = lastRow;
    }
    S.row = -1;
    S.path = [];
  }

  function weightedType(row) {
    const pool = [];
    for (const [type, weight] of Object.entries(TYPE_WEIGHTS)) {
      if (type === "elite" && row < 5) continue;
      if (type === "rest" && row < 5) continue;
      if (type === "shop" && row < 1) continue;
      for (let i = 0; i < weight; i += 1) pool.push(type);
    }
    return pool[randInt(0, pool.length - 1)];
  }

  function findNode(id) {
    for (const row of S.map) for (const node of row) if (node.id === id) return node;
    return null;
  }

  function nodePos(node) {
    return {
      left: (node.col / (MAP_COLS - 1)) * 84 + 8,
      top: MAP_PAD + (MAP_ROWS - 1 - node.row) * ROW_H
    };
  }

  function showMap() {
    S.inBattle = false;
    el("spireBattleView").hidden = true;
    el("spireMapView").hidden = false;
    el("spireHud").hidden = false;
    el("spireHudHp").textContent = `${S.playerHp} / ${S.playerMax}`;
    el("spireHudGold").textContent = `◎ ${S.gold}`;
    el("spireHudDeck").textContent = `第 ${S.act}/3 幕 · 进阶 ${S.asc} · 卡组 ${S.deck.length}`;

    const reach = new Set((S.row < 0 ? S.map[0] : S.map[S.row + 1] || []).map((n) => n.id));
    const box = el("spireMapView");
    const height = MAP_PAD * 2 + (MAP_ROWS - 1) * ROW_H;
    box.style.height = `${height}px`;

    let svg = `<svg class="spire-lines" viewBox="0 0 100 ${height}" preserveAspectRatio="none" aria-hidden="true">`;
    for (const rowNodes of S.map) {
      for (const node of rowNodes) {
        const a = nodePos(node);
        for (const targetId of node.edges) {
          const target = findNode(targetId);
          if (!target) continue;
          const b = nodePos(target);
          const walked = S.path.includes(node.id) && S.path.includes(targetId);
          svg += `<line x1="${a.left}" y1="${a.top}" x2="${b.left}" y2="${b.top}" class="${walked ? "is-walked" : ""}"/>`;
        }
      }
    }
    svg += "</svg>";

    const nodesHtml = S.map.flat().map((node) => {
      const pos = nodePos(node);
      const meta = NODE_META[node.type] || NODE_META.fight;
      const classes = ["spire-node", `is-${node.type}`, node.done ? "is-done" : "", reach.has(node.id) ? "is-reach" : "", S.path.includes(node.id) ? "is-walked" : ""].filter(Boolean).join(" ");
      return `<button type="button" class="${classes}" data-node="${node.id}" style="left:${pos.left}%;top:${pos.top}px" ${reach.has(node.id) ? "" : "disabled"}><i>${meta.icon}</i><small>${meta.short}</small></button>`;
    }).join("");

    box.innerHTML = svg + nodesHtml;
    box.querySelectorAll("button[data-node]").forEach((button) => {
      button.addEventListener("click", () => pickNode(findNode(button.dataset.node)));
    });
  }

  function pickNode(node) {
    if (S.busy || !node) return;
    S.row = node.row;
    node.done = true;
    S.path.push(node.id);
    if (node.type === "rest") {
      showCampfire();
      return;
    }
    if (node.type === "shop") { showShop(); return; }
    if (node.type === "treasure") {
      S.gold += 45;
      const pool = RELICS.filter((r) => !ownedRelic(r.id) && (r.rarity === "common" || r.rarity === "uncommon"));
      if (pool.length) {
        const pick = pool[randInt(0, pool.length - 1)];
        showRelicChoice([pick], () => showMap());
      } else {
        toast("宝箱 · +45 金币");
        showMap();
      }
      return;
    }
    if (node.type === "event") { showEvent(); return; }
    startBattle(node.type);
  }

  function toast(text) {
    const tip = el("spireMapTip");
    if (!tip) return;
    tip.textContent = text;
    tip.classList.add("is-show");
    window.setTimeout(() => tip.classList.remove("is-show"), 1400);
  }

  /* ---------------- 三消战斗 ---------------- */
  function newTile() {
    const typeIndex = randInt(0, Math.max(0, TYPES.length - 1));
    return { typeIndex, faction: typeIndex % FACTIONS.length, id: `t-${Math.random().toString(36).slice(2, 8)}` };
  }

  function buildTower() {
    S.tower = [];
    S.tray = [];
    // 8 种图案、36 张、三张一组；4 层叠塔（和主游戏一样的交互：点牌进收集盘）
    const palette = shuffle(Array.from({ length: Math.max(1, TYPES.length) }, (_, i) => i)).slice(0, 5);
    const bag = [];
    for (let i = 0; i < 12; i += 1) {
      const typeIndex = palette[i % palette.length];
      for (let k = 0; k < 3; k += 1) bag.push(typeIndex);
    }
    const tiles = shuffle(bag);
    const layers = 2;
    const perLayer = tiles.length / layers;
    tiles.forEach((typeIndex, i) => {
      const layer = Math.floor(i / perLayer);
      const inLayer = i % perLayer;
      S.tower.push({
        id: `t-${i}`,
        typeIndex,
        faction: typeIndex % FACTIONS.length,
        layer,
        x: 6 + (inLayer % 5) * 18 + layer * 7 + randInt(-1, 1),
        y: 6 + Math.floor(inLayer / 5) * 30 + layer * 9 + randInt(-1, 1),
        cleared: false
      });
    });
  }

  function blockedTiles() {
    const blocked = new Set();
    for (const a of S.tower) {
      if (a.cleared) continue;
      for (const b of S.tower) {
        if (b.cleared || b === a || b.layer <= a.layer) continue;
        if (Math.abs(a.x - b.x) < 9 && Math.abs(a.y - b.y) < 9) {
          blocked.add(a.id);
          break;
        }
      }
    }
    return blocked;
  }

  function startBattle(type) {
    S.battleType = type;
    const pool = ENEMY_POOL[type] || ENEMY_POOL.fight;
    const scale = (1 + S.row * 0.12) * (1 + (S.asc || 0) * 0.12);
    const makeEnemy = (base, mult = 1) => ({
      type,
      id: base.id,
      name: base.name,
      hp: Math.round(base.hp * scale * mult),
      max: Math.round(base.hp * scale * mult),
      pattern: base.pattern.slice(),
      step: 0
    });
    S.enemies = [];
    if (type === "elite" || type === "boss") {
      S.enemies.push(makeEnemy(pool[randInt(0, pool.length - 1)]));
      S.enemies.push(makeEnemy(ENEMY_POOL.fight[randInt(0, ENEMY_POOL.fight.length - 1)], 0.6));
    } else {
      S.enemies.push(makeEnemy(pool[randInt(0, pool.length - 1)]));
    }
    S.target = 0;
    syncTarget();
    S.block = 0;
    S.turn = 1;
    S.actions = ACTIONS;
    S.draw = shuffle(S.deck.slice());
    S.discard = [];
    S.hand = [];
    S.potions = S.potions || [];
    S.energy = 3 + getRelicBonus("energy");
    S.extraDraw = 0;
    S.weaken = 0;
    S.poison = 0;
    S.selected = [];
    S.powers = { strength: 0, weak: 0, vulnerable: 0, poison: 0 };
    S.enemyPowers = { strength: 0, weak: 0, vulnerable: 0, poison: 0 };
    S.busy = false;
    S.inBattle = true;
    buildTower();
    el("spireMapView").hidden = true;
    el("spireBattleView").hidden = false;
    el("spireHud").hidden = true;
    el("spireLog").innerHTML = "";
    pulse(el("spireEnemyRow"), "is-enter");
    drawHand();
    log(`遇到 ${S.enemies.map((e) => e.name).join(" 和 ")}`);
    render();
  }

  function target() {
    return S.enemies[S.target] || S.enemies[0] || null;
  }

  function syncTarget() {
    if (!S.enemies.length) { S.enemy = null; return; }
    S.target = Math.max(0, Math.min(S.enemies.length - 1, S.target));
    S.enemy = S.enemies[S.target];
  }

  // 伤害公式照官方文档：先加力量，再乘虚弱/易伤，最后向下取整
  function calcDamage(base, atkPowers, defPowers) {
    let dmg = base + (atkPowers.strength || 0);
    if (atkPowers === S.powers) dmg += getRelicBonus("power");
    if (dmg < 0) dmg = 0;
    if (atkPowers.weak > 0) dmg = dmg * 0.75;
    if (defPowers.vulnerable > 0) dmg = dmg * 1.5;
    return Math.max(0, Math.floor(dmg));
  }

  function tickPowers(powers) {
    ["weak", "vulnerable"].forEach((key) => {
      if (powers[key] > 0) powers[key] -= 1;
    });
  }

  function intentOf(enemy) {
    const step = enemy.pattern[enemy.step % enemy.pattern.length];
    if (step === "guard") return { label: "防御", icon: "▣", damage: 0, kind: "guard" };
    if (step.startsWith("double")) {
      const dmg = Math.max(0, Number(step.slice(6)) - S.weaken + 2 + (S.asc || 0) * 2);
      return { label: `两段 ${dmg}×2`, icon: "††", damage: dmg, kind: "double" };
    }
    if (step.startsWith("heavy")) {
      const dmg = Math.max(0, Number(step.slice(5)) - S.weaken + 2 + (S.asc || 0) * 2);
      return { label: `重击 ${dmg}`, icon: "††", damage: dmg, kind: "heavy" };
    }
    const dmg = Math.max(0, Number(step.slice(6)) - S.weaken + (S.asc || 0) * 2);
    return { label: `攻击 ${dmg}`, icon: "†", damage: dmg, kind: "attack" };
  }

  function statusText(powers) {
    const parts = [];
    if (powers.strength) parts.push(`力量 ${powers.strength > 0 ? "+" : ""}${powers.strength}`);
    if (powers.weak) parts.push(`虚弱 ${powers.weak}`);
    if (powers.vulnerable) parts.push(`易伤 ${powers.vulnerable}`);
    if (powers.poison) parts.push(`中毒 ${powers.poison}`);
    return parts.join(" · ");
  }

  function log(text) {
    const box = el("spireLog");
    if (!box) return;
    const p = document.createElement("p");
    p.textContent = text;
    box.appendChild(p);
    while (box.children.length > 3) box.removeChild(box.firstChild);
  }
  function drawHand() {
    const want = 3 + S.extraDraw + getRelicBonus("draw");
    S.hand = [];
    while (S.hand.length < want) {
      if (!S.draw.length) {
        if (!S.discard.length) break;
        S.draw = shuffle(S.discard.slice());
        S.discard = [];
      }
      S.hand.push(S.draw.pop());
    }
  }

  function cardStats(entry) {
    const base = cardById(entry.id);
    if (!base) return null;
    if (!entry.up) return base;
    const boosted = { ...base, name: `${base.name}+` };
    if (base.dmg) boosted.dmg = Math.ceil(base.dmg * 1.5);
    if (base.block) boosted.block = Math.ceil(base.block * 1.5);
    if (base.heal) boosted.heal = Math.ceil(base.heal * 1.5);
    if (base.poison) boosted.poison = base.poison + 2;
    if (base.draw) boosted.draw = base.draw + 1;
    return boosted;
  }

  function fxPanel(cls) {
    const panel = document.querySelector(".spire-battle");
    if (!panel) return;
    panel.classList.remove(cls);
    void panel.offsetWidth;
    panel.classList.add(cls);
  }

  function pulse(node, cls) {
    if (!node) return;
    node.classList.remove(cls);
    void node.offsetWidth;
    node.classList.add(cls);
  }

  function playCard(index) {
    if (S.busy || !S.inBattle) return;
    const entry = S.hand[index];
    const c = cardStats(entry);
    if (!c || S.energy < c.cost) return;
    S.energy -= c.cost;
    S.hand.splice(index, 1);
    S.discard.push(entry);
    fxPanel("fx-play");
    pulse(el("spireEnergy"), "is-pulse");
    if (c.dmg) {
      const dmg = calcDamage(c.dmg, S.powers, S.enemyPowers);
      hurtEnemy(S.enemy, dmg);
      fxHitEnemy(dmg);
      log(`${c.name}：造成 ${dmg} 点伤害`);
    }
    if (c.block) {
      S.block += c.block;
      log(`${c.name}：获得 ${c.block} 点护甲`);
    }
    if (c.heal) {
      S.playerHp = Math.min(S.playerMax, S.playerHp + c.heal);
      log(`${c.name}：回复 ${c.heal} 点`);
    }
    if (c.poison) {
      S.enemyPowers.poison += c.poison;
      log(`${c.name}：敌人获得 ${c.poison} 层中毒`);
    }
    if (c.draw) {
      for (let i = 0; i < c.draw; i += 1) {
        if (!S.draw.length) S.draw = shuffle(S.discard.splice(0));
        if (S.draw.length) S.hand.push(S.draw.pop());
      }
      log(`${c.name}：抽 ${c.draw} 张`);
    }
    if (c.power) {
      if (c.power.strength) S.powers.strength += c.power.strength;
      if (c.power.draw) S.extraDraw += c.power.draw;
      log(`${c.name}：能力生效`);
    }
    if (S.enemy && S.enemy.hp <= 0) {
      S.enemies = S.enemies.filter((e) => e.hp > 0);
      syncTarget();
    }
    render();
    if (!S.enemies.length) winBattle();
  }

  function usePotion(index) {
    if (S.busy || !S.inBattle) return;
    const potion = S.potions[index];
    if (!potion) return;
    S.potions.splice(index, 1);
    if (potion.heal) S.playerHp = Math.min(S.playerMax, S.playerHp + potion.heal);
    if (potion.block) S.block += potion.block;
    if (potion.energy) S.energy += potion.energy;
    if (potion.draw) for (let i = 0; i < potion.draw; i += 1) { if (!S.draw.length) S.draw = shuffle(S.discard.splice(0)); if (S.draw.length) S.hand.push(S.draw.pop()); }
    if (potion.dmg) {
      const t = target();
      if (t) { t.hp -= potion.dmg; fxHitEnemy(potion.dmg); }
    }
    log(`药水：${potion.name}`);
    if (S.enemy && S.enemy.hp <= 0) {
      S.enemies = S.enemies.filter((e) => e.hp > 0);
      syncTarget();
    }
    render();
    if (!S.enemies.length) winBattle();
  }

  function factionOf(tile) {
    return FACTIONS[tile.faction];
  }

  function render() {
    if (!S.open) return;
    const e = S.enemy;
    if (!e) return;
    const row = el("spireEnemyRow");
    if (row) {
      row.innerHTML = S.enemies
        .map((en, i) => {
          const intent = intentOf(en);
          const dead = en.hp <= 0;
          const active = i === S.target ? " is-target" : "";
          const poison = S.enemyPowers.poison > 0 && active ? ` · 中毒 ${S.enemyPowers.poison}` : "";
          return `<button type="button" class="spire-enemy-card is-${en.type}${active}${dead ? " is-dead" : ""}" data-target="${i}" ${dead ? "disabled" : ""}>
            <img src="enemy-${en.id}.png" alt="">
            <b>${en.name}</b>
            <span class="spire-enemy-bar"><i style="width:${Math.max(0, (en.hp / en.max) * 100)}%"></i></span>
            <small>${Math.max(0, en.hp)} / ${en.max}${en.block ? " · 甲" + en.block : ""} · ${intent.icon}${intent.damage || "防"}${poison}</small>
          </button>`;
        })
        .join("");
      row.querySelectorAll("button[data-target]").forEach((btn) => {
        btn.addEventListener("click", () => {
          S.target = Number(btn.dataset.target);
          syncTarget();
          render();
        });
      });
    }
    el("spireHp").textContent = `${Math.max(0, S.playerHp)} / ${S.playerMax}`;
    el("spireHpFill").style.width = `${Math.max(0, (S.playerHp / S.playerMax) * 100)}%`;
    el("spireBlock").textContent = S.block > 0 ? `护甲 ${S.block}` : "";
    el("spireEnergy").textContent = `能量 ${S.energy}`;
    const potionRow = el("spirePotionRow");
    if (potionRow) {
      potionRow.innerHTML = S.potions
        .map((p, i) => `<button type="button" class="spire-potion" data-potion="${i}" title="${p.desc}">${p.name}</button>`)
        .join("");
      potionRow.querySelectorAll("button[data-potion]").forEach((btn) => {
        btn.addEventListener("click", () => usePotion(Number(btn.dataset.potion)));
      });
    }
    const handBox = el("spireHand");
    if (handBox) {
      handBox.innerHTML = "";
      S.hand.forEach((entry, index) => {
        const c = cardStats(entry);
        if (!c) return;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `spire-hand-card is-${c.type} is-${c.rarity || "common"}`;
        btn.disabled = S.busy || S.energy < c.cost;
        btn.innerHTML = `<b>${c.name}</b><i>${c.cost}</i><small>${c.type === "attack" ? "攻击" : c.type === "skill" ? "技能" : "能力"}</small>`;
        btn.title = c.desc;
        btn.addEventListener("click", () => { flyCardUp(btn); playCard(index); });
        handBox.appendChild(btn);
      });
    }
    el("spireTurn").textContent = `第 ${S.turn} 回合`;
    if (el("spirePile")) el("spirePile").textContent = statusText(S.powers) || "无状态";

    const board = el("spireBoard");
    board.innerHTML = "";
    const blocked = blockedTiles();
    for (const tile of S.tower) {
      if (tile.cleared) continue;
      const f = FACTIONS[tile.faction];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `spire-tile${blocked.has(tile.id) ? " is-blocked" : ""}`;
      btn.dataset.faction = f.id;
      btn.style.left = `${tile.x}%`;
      btn.style.top = `${tile.y}%`;
      btn.innerHTML = `<img src="icons/${iconOf(tile.typeIndex)}.png" alt=""><i>${f.icon}</i>`;
      btn.disabled = S.busy;
      btn.addEventListener("click", () => { flyGhost(btn, ".spire-tray"); tapTile(tile); });
      board.appendChild(btn);
    }
    const tray = el("spireTray");
    if (tray) {
      tray.innerHTML = "";
      for (let i = 0; i < 6; i += 1) {
        const tile = S.tray[i];
        const slot = document.createElement("span");
        slot.className = "spire-slot" + (tile ? " is-filled" : "");
        if (tile) slot.innerHTML = `<img src="icons/${iconOf(tile.typeIndex)}.png" alt="">`;
        tray.appendChild(slot);
      }
    }
    el("spireEndTurn").disabled = S.busy;
  }

  /* 影子牌：点牌时克隆一份飞到收集盘（真牌随重绘消失，不影响逻辑） */
  function flyGhost(node, destSelector, scale = 0.55) {
    if (!node) return;
    const dest = document.querySelector(destSelector);
    if (!dest) return;
    const from = node.getBoundingClientRect();
    const to = dest.getBoundingClientRect();
    const ghost = node.cloneNode(true);
    ghost.className = `${node.className} spire-ghost`;
    ghost.style.cssText = `position:fixed;left:${from.left}px;top:${from.top}px;width:${from.width}px;height:${from.height}px;margin:0;z-index:3000;pointer-events:none;transition:transform .34s cubic-bezier(.22,1.7,.36,1),opacity .34s ease;`;
    document.body.appendChild(ghost);
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    requestAnimationFrame(() => {
      ghost.style.transform = `translate(${dx}px,${dy}px) scale(${scale}) rotate(-6deg)`;
      ghost.style.opacity = "0.15";
    });
    window.setTimeout(() => ghost.remove(), 380);
  }

  function flyCardUp(node) {
    if (!node) return;
    const from = node.getBoundingClientRect();
    const ghost = node.cloneNode(true);
    ghost.className = `${node.className} spire-ghost`;
    ghost.style.cssText = `position:fixed;left:${from.left}px;top:${from.top}px;width:${from.width}px;height:${from.height}px;margin:0;z-index:3000;pointer-events:none;transition:transform .3s cubic-bezier(.22,1.7,.36,1),opacity .3s ease;`;
    document.body.appendChild(ghost);
    requestAnimationFrame(() => {
      ghost.style.transform = "translateY(-42px) scale(1.18)";
      ghost.style.opacity = "0";
    });
    window.setTimeout(() => ghost.remove(), 340);
  }

  function tapTile(tile) {
    if (S.busy || tile.cleared) return;
    if (blockedTiles().has(tile.id)) {
      const board = el("spireBoard");
      board.classList.remove("is-bad");
      void board.offsetWidth;
      board.classList.add("is-bad");
      return;
    }
    tile.cleared = true;
    S.tray.push(tile);
    const counts = {};
    for (const t of S.tray) counts[t.typeIndex] = (counts[t.typeIndex] || 0) + 1;
    const hit = Object.keys(counts).find((k) => counts[k] >= 3);
    if (hit != null) {
      const same = S.tray.filter((t) => t.typeIndex === Number(hit)).slice(0, 3);
      S.tray = S.tray.filter((t) => !same.includes(t));
      resolveMatch(same[0].faction);
    } else if (S.tray.length >= 6) {
      // 收集盘塞满：被咬一口，清盘
      S.tray = [];
      S.playerHp -= 5;
      fxHurtPlayer(8);
      log("收集盘塞满了 · 被咬了一口");
      if (S.playerHp <= 0) { S.playerHp = 0; render(); loseBattle(); return; }
    }
    render();
  }

  function resolveMatch(factionIndex) {
    const f = FACTIONS[factionIndex];
    const e = S.enemy;
    fxBurst();
    if (f.id === "spicy") {
      const dmg = calcDamage(f.base + S.up.spicy, S.powers, S.enemyPowers);
      hurtEnemy(e, dmg);
      S.energy += 1;
      fxHitEnemy(dmg);
      log(`辣系三消：${dmg} 伤害 · +1 能量`);
    } else if (f.id === "sweet") {
      const block = f.base + S.up.sweet + getRelicBonus("block");
      S.block += block;
      fxFloat(el("spireHp"), `+${block} 护甲`, "is-guard");
      log(`甜系三消：${block} 护甲`);
    } else if (f.id === "fresh") {
      const heal = f.base + S.up.fresh;
      S.playerHp = Math.min(S.playerMax, S.playerHp + heal);
      fxFloat(el("spireHp"), `+${heal}`, "is-heal");
      log(`鲜系三消：回复 ${heal} 点`);
    } else {
      if (!S.draw.length) S.draw = shuffle((S.discard || []).splice(0));
      if (S.draw.length) S.hand.push(S.draw.pop());
      log("工系三消：抽 1 张牌");
    }
    if (S.enemy && S.enemy.hp <= 0) {
      S.enemies = S.enemies.filter((en) => en.hp > 0);
      syncTarget();
    }
    render();
    if (!S.enemies.length) { winBattle(); return; }
    if (!S.tower.some((t) => !t.cleared)) buildTower();
  }

  function fxFloat(target, text, cls) {
    const wrap = target.closest(".spire-me") || target.parentElement;
    const span = document.createElement("span");
    span.className = "spire-float " + (cls || "");
    span.textContent = text;
    const rect = target.getBoundingClientRect();
    const wrapRect = wrap.getBoundingClientRect();
    span.style.left = `${rect.left - wrapRect.left + rect.width / 2}px`;
    span.style.top = `${rect.top - wrapRect.top}px`;
    wrap.appendChild(span);
    window.setTimeout(() => span.remove(), 900);
  }

  function hurtEnemy(enemy, dmg) {
    if (!enemy) return 0;
    const absorbed = Math.min(enemy.block || 0, dmg);
    enemy.block = (enemy.block || 0) - absorbed;
    const real = dmg - absorbed;
    enemy.hp -= real;
    return real;
  }

  function fxBurst() {
    const tray = document.querySelector(".spire-tray");
    if (!tray) return;
    const r = tray.getBoundingClientRect();
    const ring = document.createElement("span");
    ring.className = "spire-burst";
    ring.style.cssText = `position:fixed;left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;z-index:2900;`;
    document.body.appendChild(ring);
    window.setTimeout(() => ring.remove(), 420);
  }

  function fxHitEnemy(dmg) {
    const art = el("spireEnemyArt");
    if (!art) return;
    art.classList.remove("is-hit");
    void art.offsetWidth;
    art.classList.add("is-hit");
    fxFloat(art, `-${dmg}`, "is-dmg");
  }

  function fxHurtPlayer(dmg) {
    const panel = document.querySelector(".spire-panel");
    if (panel) {
      panel.classList.remove("is-shake");
      void panel.offsetWidth;
      panel.classList.add("is-shake");
    }
    const flash = el("spireFlash");
    if (flash) {
      flash.classList.remove("is-on");
      void flash.offsetWidth;
      flash.classList.add("is-on");
    }
    const me = document.querySelector(".spire-me");
    if (me) fxFloat(me, `-${dmg}`, "is-hurt");
  }

  function endTurn() {
    if (S.busy || !S.inBattle) return;
    S.busy = true;
    render();
    window.setTimeout(() => {
      enemyTurn();
      S.busy = false;
      render();
    }, 340);
  }

  function enemyTurn() {
    S.enemies.forEach((e) => {
      if (e.hp <= 0) return;
      const intent = intentOf(e);
      if (intent.kind === "guard") {
        e.block = (e.block || 0) + 5;
        log(`${e.name} 蜷起来 · 获得 5 护甲`);
        return;
      }
      fxPanel("fx-enemy");
      const base = calcDamage(intent.damage, S.enemyPowers, S.powers);
      const hits = intent.kind === "double" ? 2 : 1;
      let total = 0;
      for (let h = 0; h < hits; h += 1) {
        let dmg = base;
        // 第二段不吃护甲（护甲收益减半）
        const absorbed = h === 0 ? Math.min(S.block, dmg) : 0;
        S.block -= absorbed;
        dmg -= absorbed;
        total += dmg;
        S.playerHp -= dmg;
      }
      log(`${e.name} ${intent.label}，你受到 ${total} 点`);
      if (total > 0) fxHurtPlayer(total);
      e.step += 1;
      // 半血狂暴：换成更凶的套路
      if (!e.rage && e.hp <= e.max / 2) {
        e.rage = true;
        e.pattern = ["attack" + Math.round(intent.damage + 4), "double" + Math.round(intent.damage + 2), "heavy" + Math.round(intent.damage + 6)];
        e.step = 0;
        log(`${e.name} 被激怒了 · 攻击变凶`);
        pulse(document.querySelector(`.spire-enemy-card[data-target="${S.enemies.indexOf(e)}"]`), "is-attacking");
      }
    });
    if (S.enemyPowers.poison > 0) {
      const victim = target();
      if (victim) {
        victim.hp -= S.enemyPowers.poison;
        log(`中毒：${victim.name} 受到 ${S.enemyPowers.poison} 点`);
      }
      S.enemyPowers.poison -= 1;
    }
    if (S.powers.poison > 0) {
      S.playerHp -= S.powers.poison;
      log(`中毒：你受到 ${S.powers.poison} 点`);
      S.powers.poison -= 1;
    }
    tickPowers(S.powers);
    tickPowers(S.enemyPowers);
    S.enemies = S.enemies.filter((e) => e.hp > 0);
    syncTarget();
    render();
    if (S.playerHp <= 0) { S.playerHp = 0; loseBattle(); return; }
    if (!S.enemies.length) { winBattle(); return; }
    S.turn += 1;
    S.energy = 3 + getRelicBonus("energy");
    S.block = 0;
    drawHand();
  }

  function winBattle() {
    S.busy = true;
    if (S.enemies.some((e) => e.hp > 0)) return;
    const battleType = S.battleType || "fight";
    const reward = battleType === "elite" ? 55 : battleType === "boss" ? 0 : 30;
    S.gold += reward;
    if (Math.random() < 0.35 && S.potions.length < 2) {
      S.potions.push(POTIONS[randInt(0, POTIONS.length - 1)]);
    }
    log(`战斗胜利${reward ? ` · +${reward} 金币` : ""}`);
    render();
    if (S.enemy.type === "boss") {
      window.setTimeout(() => {
        if (S.act < 3) {
          S.act += 1;
          S.playerHp = Math.min(S.playerMax, S.playerHp + Math.round(S.playerMax * 0.3));
          genMap();
          S.busy = false;
          toast(`第 ${S.act} 幕`);
          showMap();
          return;
        }
        localStorage.setItem("spire-asc", String(Math.min(9, (S.asc || 0) + 1)));
        showWin();
      }, 500);
      return;
    }
    if (S.enemy.type === "elite") {
      window.setTimeout(() => {
        const picks = relicChoicesByRarity("uncommon", 1).concat(relicChoicesByRarity("common", 1)).slice(0, 2);
        showRelicChoice(picks, () => showReward());
      }, 480);
      return;
    }
    window.setTimeout(showReward, 480);
  }

  function loseBattle() {
    S.busy = true;
    el("spireResultTitle").textContent = "你倒下了";
    el("spireResultSub").textContent = `倒在第 ${S.row + 1} 排。`;
    el("spireResult").hidden = false;
  }

  function showWin() {
    el("spireResultTitle").textContent = "这一局通关了";
    el("spireResultSub").textContent = `剩余生命 ${S.playerHp} · 金币 ${S.gold}`;
    el("spireResult").hidden = false;
  }

  function showRelicChoice(picks, after) {
    if (!picks.length) { after(); return; }
    el("spireRewardCards").innerHTML = picks
      .map((r, i) => `<button type="button" class="spire-card" data-relic="${i}"><b>${r.name}</b><span>${r.rarity} · ${r.desc}</span></button>`)
      .join("");
    el("spireRewardCards").querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        giveRelic(picks[Number(btn.dataset.relic)]);
        el("spireReward").hidden = true;
        S.busy = false;
        after();
      });
    });
    el("spireReward").hidden = false;
    el("spireReward").querySelector("h2").textContent = "选一个遗物";
  }

  function showReward() {
    el("spireReward").querySelector("h2").textContent = "选一张牌加入牌组";
    const picks = weightedCards(3);
    el("spireRewardCards").innerHTML = picks
      .map((c) => `<button type="button" class="spire-card" data-card="${c.id}"><b>${c.name}</b><i>${c.cost}</i><span>${c.type === "attack" ? "攻击" : c.type === "skill" ? "技能" : "能力"} · ${c.desc}</span></button>`)
      .join("");
    el("spireRewardCards").querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        S.deck.push({ id: btn.dataset.card, up: false });
        el("spireReward").hidden = true;
        S.busy = false;
        showMap();
      });
    });
    el("spireReward").hidden = false;
  }

  function showCampfire() {
    el("spireDeckTitle").textContent = "营地";
    el("spireDeckList").innerHTML = `
      <button type="button" class="spire-shop-item" data-rest="heal"><b>休息</b><span>回复 30% 生命</span></button>
      <button type="button" class="spire-shop-item" data-rest="upgrade"><b>升级一张牌</b><span>数值提升（伤害/护甲/回血 ×1.5）</span></button>
      <button type="button" class="spire-shop-item" data-rest="remove"><b>删一张牌</b><span>从牌组永久移除</span></button>`;
    el("spireDeckList").querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const kind = btn.dataset.rest;
        el("spireDeck").hidden = true;
        if (kind === "heal") {
          const heal = Math.round(S.playerMax * 0.3);
          S.playerHp = Math.min(S.playerMax, S.playerHp + heal);
          toast(`休息 · 回复 ${heal}`);
          showMap();
          return;
        }
        if (kind === "upgrade") {
          showDeckPicker("升级一张牌", (entry) => {
            if (entry) entry.up = true;
          });
          return;
        }
        showDeckPicker("删一张牌", (entry) => {
          S.deck = S.deck.filter((e) => e !== entry);
          toast("删掉了一张牌");
        });
      });
    });
    el("spireDeck").hidden = false;
  }

  function showShop() {
    const relicPool = RELICS.filter((r) => !ownedRelic(r.id));
    const relic = relicPool.length ? relicPool[randInt(0, relicPool.length - 1)] : null;
    const cards = weightedCards(3).map((c) => ({ ...c, price: 45 + c.cost * 20 }));
    const rows = [];
    cards.forEach((c) => {
      rows.push(`<button type="button" class="spire-shop-item" data-card="${c.id}" data-price="${c.price}"><b>${c.name}</b><i>◎${c.price}</i><span>${c.type === "attack" ? "攻击" : c.type === "skill" ? "技能" : "能力"} · ${c.desc}</span></button>`);
    });
    if (relic) {
      rows.push(`<button type="button" class="spire-shop-item" data-relic="${relic.id}" data-price="90"><b>遗物 · ${relic.name}</b><i>◎90</i><span>${relic.desc}</span></button>`);
    }
    if (S.potions.length < 2) {
      const potion = POTIONS[randInt(0, POTIONS.length - 1)];
      rows.push(`<button type="button" class="spire-shop-item" data-potion-buy="${potion.id}" data-price="55"><b>药水 · ${potion.name}</b><i>◎55</i><span>${potion.desc}</span></button>`);
    }
    rows.push(`<button type="button" class="spire-shop-item" data-remove="1" data-price="75"><b>删一张牌</b><i>◎75</i><span>从牌组里永远移除一张</span></button>`);
    el("spireShopList").innerHTML = rows.join("");
    el("spireShopList").querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const price = Number(btn.dataset.price);
        if (S.gold < price) return;
        if (btn.dataset.potionBuy) {
          S.gold -= price;
          S.potions.push(POTIONS.find((x) => x.id === btn.dataset.potionBuy));
          btn.disabled = true;
          el("spireShopGold").textContent = String(S.gold);
          return;
        }
        if (btn.dataset.remove) {
          S.gold -= price;
          el("spireShopGold").textContent = String(S.gold);
          btn.disabled = true;
          showDeckPicker("删一张牌", (entry) => {
            S.deck = S.deck.filter((e) => e !== entry);
            toast(`删掉了 ${cardById(entry.id).name}`);
          });
          return;
        }
        if (btn.dataset.relic) {
          S.gold -= price;
          giveRelic(RELICS.find((r) => r.id === btn.dataset.relic));
          btn.disabled = true;
          el("spireShopGold").textContent = String(S.gold);
          return;
        }
        S.gold -= price;
        S.deck.push({ id: btn.dataset.card, up: false });
        btn.disabled = true;
        el("spireShopGold").textContent = String(S.gold);
      });
    });
    el("spireShopGold").textContent = String(S.gold);
    el("spireShop").hidden = false;
  }

  /* 牌组选择弹层（删牌 / 升级） */
  function showDeckPicker(title, onPick) {
    el("spireDeckTitle").textContent = title;
    el("spireDeckList").innerHTML = S.deck
      .map((entry, i) => {
        const c = cardStats(entry);
        if (!c) return "";
        return `<button type="button" class="spire-shop-item" data-index="${i}"><b>${c.name}</b><i>${c.cost} 费</i><span>${c.type === "attack" ? "攻击" : c.type === "skill" ? "技能" : "能力"} · ${c.desc}</span></button>`;
      })
      .join("");
    el("spireDeckList").querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const entry = S.deck[Number(btn.dataset.index)];
        el("spireDeck").hidden = true;
        onPick(entry);
        render();
      });
    });
    el("spireDeck").hidden = false;
  }

  /* ---------------- 装配 ---------------- */
  function build() {
    const overlay = document.createElement("div");
    overlay.className = "overlay spire-overlay";
    overlay.id = "spireOverlay";
    overlay.hidden = true;
    overlay.innerHTML = `
      <section class="spire-panel"><div class="spire-flash" id="spireFlash"></div>
        <header class="spire-head">
          <p class="spire-kicker">DEEP KITCHEN / 深空厨房</p>
          <button type="button" class="spire-close" id="spireClose">×</button>
        </header>

        <div class="spire-hud" id="spireHud">
          <span>生命 <b id="spireHudHp"></b></span>
          <span>金币 <b id="spireHudGold"></b></span>
          <span><b id="spireHudDeck"></b></span>
        </div>

        <div class="spire-map" id="spireMapView"></div>
        <p class="spire-map-tip" id="spireMapTip"></p>

        <div class="spire-battle" id="spireBattleView" hidden>
          <div class="spire-enemy-row" id="spireEnemyRow"></div>
          <div class="spire-enemy" hidden>
            <div class="spire-enemy-art" id="spireEnemyArt"></div>
            <div class="spire-enemy-info">
              <div class="spire-enemy-name"><b id="spireEnemyName"></b><em id="spirePoison"></em></div>
              <div class="spire-bar"><i id="spireEnemyFill"></i></div>
              <div class="spire-enemy-meta"><span id="spireEnemyHp"></span><span class="spire-intent" id="spireIntent"></span></div>
            </div>
          </div>
          <div class="spire-me">
            <div class="spire-me-row"><b id="spireTurn"></b><span id="spireBlock"></span><em id="spireEnergy"></em></div>
            <div class="spire-bar is-player"><i id="spireHpFill"></i></div>
            <div class="spire-enemy-meta"><span id="spireHp"></span><span id="spirePile"></span></div>
          </div>
          <div class="spire-log" id="spireLog"></div>
          <div class="spire-board" id="spireBoard"></div>
          <div class="spire-tray" id="spireTray"></div>
          <div class="spire-potion-row" id="spirePotionRow"></div>
          <div class="spire-hand" id="spireHand"></div>
          <button type="button" class="spire-end" id="spireEndTurn">结束回合</button>
        </div>

        <div class="spire-result" id="spireResult" hidden>
          <h2 id="spireResultTitle"></h2>
          <p id="spireResultSub"></p>
          <button type="button" class="spire-end" id="spireResultBack">回主菜单</button>
        </div>

        <div class="spire-reward" id="spireReward" hidden>
          <h2>选一个派系强化</h2>
          <div class="spire-reward-cards" id="spireRewardCards"></div>
        </div>

        <div class="spire-event" id="spireEvent" hidden>
          <h2 id="spireEventTitle"></h2>
          <p id="spireEventText"></p>
          <div class="spire-shop-list" id="spireEventOptions"></div>
        </div>

        <div class="spire-deck" id="spireDeck" hidden>
          <h2 id="spireDeckTitle"></h2>
          <div class="spire-shop-list" id="spireDeckList"></div>
        </div>

        <div class="spire-shop" id="spireShop" hidden>
          <h2>补给站</h2>
          <p class="spire-shop-gold">金币 ◎<b id="spireShopGold"></b></p>
          <div class="spire-shop-list" id="spireShopList"></div>
          <button type="button" class="spire-end" id="spireShopBack">离开</button>
        </div>
      </section>`;
    document.body.appendChild(overlay);
    el("spireClose").addEventListener("click", close);
    el("spireEndTurn").addEventListener("click", endTurn);
    el("spireResultBack").addEventListener("click", close);
    el("spireShopBack").addEventListener("click", () => { el("spireShop").hidden = true; showMap(); });
  }

  function showEvent() {
    const ev = EVENTS[randInt(0, EVENTS.length - 1)];
    el("spireEventTitle").textContent = ev.title;
    el("spireEventText").textContent = ev.text;
    el("spireEventOptions").innerHTML = "";
    ev.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "spire-shop-item";
      btn.innerHTML = `<b>${opt.label}</b>`;
      btn.addEventListener("click", () => {
        opt.apply();
        el("spireEvent").hidden = true;
        showMap();
      });
      el("spireEventOptions").appendChild(btn);
    });
    el("spireEvent").hidden = false;
  }

  function resetRun() {
    S.playerHp = S.playerMax = 70;
    S.block = 0;
    S.gold = 40;
    S.up = { spicy: 0, sweet: 0, fresh: 0, craft: 0 };
    S.relics = [];
    S.potions = [];
    S.act = 1;
    S.asc = Number(localStorage.getItem("spire-asc") || 0) || 0;
    S.deck = START_DECK.map((id) => ({ id, up: false }));
    S.draw = [];
    S.discard = [];
    S.hand = [];
    S.powers = { strength: 0, weak: 0, vulnerable: 0, poison: 0 };
    S.busy = false;
    S.inBattle = false;
    genMap();
    showMap();
  }

  function open() {
    if (!el("spireOverlay")) build();
    S.open = true;
    el("spireOverlay").hidden = false;
    resetRun();
  }

  function close() {
    S.open = false;
    if (el("spireOverlay")) el("spireOverlay").hidden = true;
  }

  global.SpireMode = { open, close, state: S, calcDamage, giveRelic, getRelicBonus, RELICS, showShop, showCampfire, startBattle, render };
})(window);
























