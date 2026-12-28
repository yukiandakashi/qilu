(function (root) {
  "use strict";
  const api = (root.QiluRPG = root.QiluRPG || {});

  const SEASON_MAPS = {
    academy: {
      spring: "图片/地图与小人/地图图片.webp",
      summer: "图片/地图与小人/地图夏天.webp",
      autumn: "图片/地图与小人/地图秋天.webp",
      winter: "图片/地图与小人/地图冬天.webp"
    },
    street: {
      spring: "图片/地图与小人/新地图春天.webp",
      summer: "图片/地图与小人/新地图夏天.webp",
      autumn: "图片/地图与小人/新地图秋天.webp",
      winter: "图片/地图与小人/新地图冬天.webp"
    }
  };

  const SEASON_LABELS = { spring: "春", summer: "夏", autumn: "秋", winter: "冬" };

  const GIRL_SHEETS = {
    long: {
      spring: "图片/地图与小人/长发妹妹透明底.webp",
      summer: "图片/地图与小人/长发妹妹夏季.webp",
      autumn: "图片/地图与小人/长发妹妹秋季.webp",
      winter: "图片/地图与小人/长发妹妹冬季.webp"
    },
    short: {
      spring: "图片/地图与小人/短发妹妹春季.webp",
      summer: "图片/地图与小人/短发妹妹夏季.webp",
      autumn: "图片/地图与小人/短发妹妹秋季.webp",
      winter: "图片/地图与小人/短发妹妹冬季.webp"
    }
  };

  const BROTHER_FULL = "图片/地图与小人/西装雪豹萌系角色立绘-5.webp";

  // 两张地图均采用对齐的 6 点环形石板路
  const RING = [
    { x: 51.5, y: 38.5 }, // 0 北口
    { x: 63.0, y: 45.5 }, // 1 东北口
    { x: 63.0, y: 66.5 }, // 2 东南口
    { x: 49.5, y: 74.5 }, // 3 南口（两图衔接大门）
    { x: 37.0, y: 66.5 }, // 4 西南口
    { x: 36.2, y: 46.5 }  // 5 西北口
  ];

  const DOORS = {
    // 棋院内院
    match:   { x: 26.8, y: 37.5, ringIdx: 5 },
    review:  { x: 51.5, y: 24.5, ringIdx: 0 },
    court:   { x: 70.5, y: 39.5, ringIdx: 1 },
    canteen: { x: 27.5, y: 80.5, ringIdx: 4 },
    dorm:    { x: 74.8, y: 84.5, ringIdx: 2 },
    hub:     { x: 44.8, y: 68.0, ringIdx: 3 },
    // 棋院外街区（像素级对齐新地图 6 店）
    shop_book:     { x: 26.5, y: 36.5, ringIdx: 5 },
    shop_pingpong: { x: 51.5, y: 27.5, ringIdx: 0 },
    shop_arcade:   { x: 71.5, y: 38.0, ringIdx: 1 },
    shop_cake:     { x: 27.5, y: 79.5, ringIdx: 4 },
    shop_fish:     { x: 73.5, y: 81.5, ringIdx: 2 },
    shop_tea:      { x: 45.5, y: 67.5, ringIdx: 3 }
  };

  const ACADEMY_BUILDINGS = [
    { id: "match",   map: "academy", px: 19.0, py: 12.0, icon: "🏆", name: "比赛大厅",   act: "正式比赛", work: "对局激战中…", lockedOnly: true },
    { id: "review",  map: "academy", px: 58.0, py: 7.5,  icon: "⚫", name: "复盘训练室", act: "棋力训练", work: "认真摆谱中…" },
    { id: "court",   map: "academy", px: 80.5, py: 22.0, icon: "🏸", name: "羽毛球场",   act: "体能锻炼", work: "挥拍热身中…" },
    { id: "hub",     map: "academy", px: 49.5, py: 53.5, icon: "🌸", name: "樱花庭院",   act: "庭院散心", work: "庭院透气中…" },
    { id: "canteen", map: "academy", px: 18.0, py: 58.5, icon: "🍲", name: "棋院食堂",   act: "食堂加餐", work: "补充手感中…" },
    { id: "dorm",    map: "academy", px: 83.5, py: 56.5, icon: "🛏️", name: "棋院宿舍",   act: "宿舍休息", work: "养精蓄锐中…" }
  ];

  const STREET_BUILDINGS = [
    { id: "shop_book",     map: "street", px: 18.5, py: 12.0, icon: "📚", name: "街角书店",     act: "逛书店",   work: "翻看新书中…",   img: "图片/场景/阳光下的围棋书店一隅-2.webp" },
    { id: "shop_pingpong", map: "street", px: 53.0, py: 8.5,  icon: "🏓", name: "乒乓球活动馆", act: "打乒乓球", work: "专精练体能…",   img: "图片/场景/阳光下的乒乓球训练馆.webp" },
    { id: "shop_arcade",   map: "street", px: 82.0, py: 16.0, icon: "🕹️", name: "街角电玩城",   act: "逛电玩城", work: "抓娃娃试试手气…", img: "图片/场景/新电玩城.webp" },
    { id: "shop_tea",      map: "street", px: 50.0, py: 51.0, icon: "🧋", name: "奶茶小食亭",   act: "买奶茶小食", work: "小憩补体力…", img: "图片/场景/阳光下的温馨奶茶咖啡馆.webp" },
    { id: "shop_cake",     map: "street", px: 17.5, py: 58.0, icon: "🍰", name: "甜品蛋糕店",   act: "买小蛋糕", work: "品尝甜点中…",   img: "图片/场景/温暖阳光下的甜点烘焙坊.webp" },
    { id: "shop_fish",     map: "street", px: 83.5, py: 57.0, icon: "🐟", name: "街角观赏鱼店", act: "看鱼静心", work: "喂鱼静心中…",   img: "图片/场景/观赏鱼店铺.webp" }
  ];

  const ALL_BUILDINGS = [...ACADEMY_BUILDINGS, ...STREET_BUILDINGS];

  const SHOP_MENUS = {
    shop_book: {
      desc: "木质书架间弥漫着油墨香，挑一本现场翻完再回棋院吧。",
      items: [
        { key: "kifu",  name: "精选棋谱 / 手筋集", sub: "微微沉淀棋力（每月限 2 本）", monthlyBook: true },
        { key: "comic", name: "新出漫画 / 科幻小说", sub: "换换脑子，输棋低落时格外解压" }
      ]
    },
    shop_cake: {
      desc: "橱窗里摆着刚出炉的草莓奶油蛋糕和热可可。",
      items: [
        { key: "strawberry", name: "草莓奶油小蛋糕", sub: "甜滋滋治愈心情，还能顺路多带一块送熟人", canGift: true },
        { key: "tiramisu",   name: "提拉米苏配热可可", sub: "暖手又暖心，微微提振临场手感" }
      ]
    },
    shop_tea: {
      desc: "广场中央的小食亭飘来烤肠和奶茶的香气。",
      items: [
        { key: "tea", name: "应季饮品 + 现烤小食", sub: "快速补充体力，可顺路多带一杯给熟人", canGift: true }
      ]
    },
    shop_arcade: {
      desc: "柔和霓虹灯下，粉色抓娃娃机里摆着软乎乎的毛绒挂件。",
      items: [
        { key: "claw",   name: "抓娃娃机试两把", sub: "放松心情，有机会一发抓中毛绒雪豹挂件彩蛋！" },
        { key: "rhythm", name: "打两局节奏街机", sub: "活动指尖反应，提振手感（略耗精力）" }
      ]
    },
    shop_pingpong: {
      desc: "透明玻璃屋顶下球台排得整整齐齐，适合专精拉练体能。",
      items: [
        { key: "pingpong", name: "畅快打一局乒乓球", sub: "体能专精成长高于羽毛球场，顺带活动手感" }
      ]
    },
    shop_fish: {
      desc: "水泵发出轻柔的嗡鸣，蓝尾孔雀鱼在水草间慢慢游过。",
      items: [
        { key: "fish", name: "看一会儿鱼 / 撒点鱼食", sub: "静心恢复精力，心情低落时回血效果极佳" }
      ]
    }
  };

  // 熟人常驻分布：自然覆盖棋院内院 + 棋院外街区
  const NPC_HOME = {
    "乐步庭":   "canteen",
    "段云远": "court",
    "齐延煜": "review",
    "戈故": "hub",
    "何源桓": "shop_cake",
    "柏笃":   "shop_book",
    "于者辽": "shop_fish",
    "秦惟礼": "shop_pingpong",
    "明毓行": "shop_pingpong"
  };

  const BROTHER_CHATS = [
    {
      mood: "happy",
      line: "哥哥晃悠着凑过来，顺手塞给你一盒刚洗好的草莓：「这周排得挺满啊，练完棋别忘了吃点甜的！」",
      opts: [
        { q: "谢谢哥哥！顺便帮我看眼这手棋呗～", r: "「行行行，只看三分钟啊！」哥哥嘴上嫌麻烦，还是拉着你拆了两手妙手，思路一下亮了。", bonus: "M" },
        { q: "哥你是不是又偷跑出来摸鱼了？", r: "「胡说！我这叫战略性散步！」兄妹俩在庭院笑闹了两句，心情轻松多了。", bonus: "F" }
      ]
    },
    {
      mood: "normal",
      line: "哥哥双手插兜站在石板路边看你：「最近看你收官比前阵子稳多了，这周准备怎么练？」",
      opts: [
        { q: "想多摆几盘高段棋谱冲一冲！", r: "「有志气！碰到算不清的地方晚上拿来客厅，哥给你点拨点拨。」", bonus: "M" },
        { q: "先去球场活动下，顺便去外街区逛逛～", r: "「诶！路过蛋糕店记得给哥顺手带块提拉米苏啊！」", bonus: "F" }
      ]
    }
  ];

  const BROTHER_LOW_MOOD = {
    mood: "sad",
    line: "哥哥看你眉头紧锁，收起平时吊儿郎当的样子，轻轻拍了拍你的肩：「输几盘怕什么，我以前连输的时候比你还难受呢。缓两天，哥陪你把棋重新摆明白。」",
    opts: [
      { q: "嗯，谢谢哥哥……听你这么说踏实多了。", r: "「这才是咱家棋手嘛！晚上回去吃点好的，把坏运气全吃掉！」", bonus: "M_BIG" },
      { q: "那晚上你可不许嫌我摆得慢哦。", r: "「放心，今晚专门给你留时间，慢慢来。」", bonus: "M_BIG" }
    ]
  };

  function seasonOf(dateStr) {
    const m = Number(String(dateStr || "2015-04-01").slice(5, 7)) || 4;
    if (m >= 3 && m <= 5) return "spring";
    if (m >= 6 && m <= 8) return "summer";
    if (m >= 9 && m <= 11) return "autumn";
    return "winter";
  }

  function mapSrc(dateStr, mapId) {
    const group = SEASON_MAPS[mapId === "street" ? "street" : "academy"] || SEASON_MAPS.academy;
    return encodeURI(group[seasonOf(dateStr)] || group.spring);
  }

  function girlSheetSrc(hairStyle, dateStr) {
    const group = GIRL_SHEETS[hairStyle === "short" ? "short" : "long"] || GIRL_SHEETS.long;
    return encodeURI(group[seasonOf(dateStr)] || group.spring);
  }

  function getBldg(id) {
    return ALL_BUILDINGS.find(x => x.id === id) || ACADEMY_BUILDINGS[1];
  }

  function showInlineClawPopup(p) {
    return new Promise(resolve => {
      if (!p) { resolve(); return; }
      const rarity = p.rarity || "ssr", isMiss = rarity === "miss";
      const rCls = isMiss ? " rarity-miss" : rarity === "sr" ? " rarity-sr" : rarity === "r" ? " rarity-r" : "";
      const badge = isMiss ? "🕹️ 电玩城 · 抓娃娃结果" : rarity === "ssr" ? "SSR · 欧皇隐藏款" : rarity === "sr" ? "SR · 稀有毛绒款" : "R · 可爱毛绒款";
      const file = p.file || "CG与纪念/西装雪豹毛绒钥匙扣.webp";
      const stageHtml = isMiss
        ? `<div class="plush-miss-icon">🧸<small>差点勾住！</small></div>`
        : `<div class="plush-stage"><div class="plush-rays"></div><div class="plush-glow"></div><i class="plush-star s1">✦</i><i class="plush-star s2">✧</i><i class="plush-star s3">✦</i><i class="plush-star s4">✦</i><i class="plush-star s5">✧</i><i class="plush-star s6">✦</i><img class="plush-img" src="${encodeURI("图片/" + file)}" alt="${esc(p.name || "毛绒挂件")}"></div>`;
      const btnText = isMiss ? "下次一定抓到！" : "✨ 开心收下（挂在棋谱包上）";
      const wrap = document.createElement("div");
      wrap.className = "plush-modal-backdrop";
      wrap.setAttribute("role", "dialog");
      wrap.setAttribute("aria-modal", "true");
      wrap.innerHTML = `<section class="plush-modal${rCls}"><div class="plush-badge">${badge}</div>${stageHtml}<h2>${esc(p.title || "抓中毛绒挂件！")}</h2><p>${esc(p.text || "")}</p><button type="button" class="plush-btn" data-inline-claw-ok>${btnText}</button></section>`;
      document.body.appendChild(wrap);
      if (api.sfx && !isMiss) {
        if (rarity === "ssr" || rarity === "sr") {
          api.sfx.play("prize", 0.46);
          setTimeout(() => api.sfx.play("coinWin", 0.44), 220);
        } else {
          api.sfx.play("coinWin", 0.46);
        }
      }
      const btn = wrap.querySelector("[data-inline-claw-ok]");
      const done = () => { wrap.remove(); resolve(); };
      if (btn) btn.onclick = done;
      else done();
    });
  }

  // 复盘训练室必做小插曲（50道死活手筋题 / 50道围棋小知识 / 15道棋风抉择 + 熟人错峰点拨，无跳过）
  function drawFromBag(state, bagKey, len) {
    if (!len) return 0;
    state.trainingBags = state.trainingBags || {};
    let bag = state.trainingBags[bagKey];
    if (!bag || !Array.isArray(bag.order) || bag.order.length !== len || bag.cursor >= bag.order.length) {
      const order = Array.from({ length: len }, (_, i) => i);
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(((api.engine && api.engine.random) ? api.engine.random(state) : Math.random()) * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
      if (bag && bag.last === order[0] && order.length > 1) [order[0], order[1]] = [order[1], order[0]];
      bag = state.trainingBags[bagKey] = { order, cursor: 0, last: bag ? bag.last : null };
    }
    const idx = bag.order[bag.cursor++];
    bag.last = idx;
    return idx;
  }

  function pickTrainingMentor(state) {
    const drills = api.trainingDrills || {};
    const packs = drills.mentorPacks || {};
    const ids = (api.social && api.social.ids) || {};
    const names = (api.social && api.social.names) || Object.keys(packs);
    const unlockedIds = new Set(["kejie", ...(state.unlockedContacts || [])]);
    const poolIds = new Set(state.weeklyEncounterPool || []);
    const encName = state.weeklyEncounter && state.weeklyEncounter.date === state.date ? state.weeklyEncounter.name : "";
    const busyMap = (api.history2015_2020 && api.history2015_2020.npcBusyByWeek) || {};
    const candidates = names.filter(n => {
      if (!packs[n]) return false;
      const id = ids[n];
      if (id && !unlockedIds.has(id)) return false;
      if (n === "于者辽" && String(state.date || "") < "2015-07-25") return false;
      if (encName && n === encName) return false;
      if (id && poolIds.has(id)) return false;
      if ((busyMap[n] || []).includes(state.date)) return false;
      return true;
    });
    if (!candidates.length) return null;
    const rnd = (api.engine && api.engine.random) ? api.engine.random(state) : Math.random();
    if (rnd > 0.62) return null;
    const pickIdx = Math.floor(((api.engine && api.engine.random) ? api.engine.random(state) : Math.random()) * candidates.length);
    return candidates[pickIdx];
  }

  function applyStyleNudge(state, delta) {
    if (!delta || typeof delta !== "object") return;
    const base = state.styleNowAxes || (state.styleProfile && state.styleProfile.axes) || { influence: 50, combat: 50, solidity: 50, complexity: 50, initiative: 50 };
    const next = {};
    for (const k of ["influence", "combat", "solidity", "complexity", "initiative"]) {
      const v = Number(base[k]);
      next[k] = Math.max(0, Math.min(100, (Number.isFinite(v) ? v : 50) + (Number(delta[k]) || 0)));
    }
    state.styleNowAxes = next;
    const profiles = (typeof window !== "undefined" && window.QiluStyle && (window.QiluStyle.profiles || window.QiluStyle.PROFILES)) || [];
    const axisKeys = ["influence", "combat", "solidity", "complexity", "initiative"];
    if (profiles.length) {
      let best = profiles[0], bestDist = Infinity;
      for (const p of profiles) {
        if (!p) continue;
        let d = 0;
        for (let idx = 0; idx < axisKeys.length; idx++) {
          const k = axisKeys[idx];
          const targetVal = Array.isArray(p.center) ? Number(p.center[idx]) : (p.axes ? Number(p.axes[k]) : 50);
          const diff = next[k] - (Number.isFinite(targetVal) ? targetVal : 50);
          d += diff * diff;
        }
        if (d < bestDist) { bestDist = d; best = p; }
      }
      if (best && best.name) state.styleNow = best.name;
    }
  }

  function showInlineTrainingDrill(state, onSave) {
    return new Promise((resolve) => {
      const drills = api.trainingDrills;
      if (!drills) { resolve(); return; }
      const tsList = drills.tsumego || [], qzList = drills.quizzes || [], stList = drills.styleDrills || [];
      if (!tsList.length && !qzList.length && !stList.length) { resolve(); return; }

      const cnt = Number(state.trainingDrillCount) || 0;
      const mod = cnt % 5;
      let kind = (mod === 0 || mod === 2) ? "tsumego" : (mod === 1 || mod === 3) ? "quiz" : "style";
      if (kind === "tsumego" && !tsList.length) kind = qzList.length ? "quiz" : "style";
      if (kind === "quiz" && !qzList.length) kind = tsList.length ? "tsumego" : "style";
      if (kind === "style" && !stList.length) kind = tsList.length ? "tsumego" : "quiz";

      const item = kind === "tsumego"
        ? tsList[drawFromBag(state, "tsumego", tsList.length)]
        : kind === "quiz"
          ? qzList[drawFromBag(state, "quiz", qzList.length)]
          : stList[drawFromBag(state, "style", stList.length)];
      if (!item) { resolve(); return; }

      const mentorName = pickTrainingMentor(state);
      const mentorPack = mentorName && drills.mentorPacks && drills.mentorPacks[mentorName];
      const sn = (state && String(state.surname || "").trim()) || ((state && state.name && state.name.length >= 2) ? state.name.slice(0, 1) : "柯");
      const fmtName = s => { let out = String(s || ""); if (sn && sn !== "柯") out = out.replaceAll("柯桔", sn + "桔").replaceAll("老柯", "老" + sn).replaceAll("柯家", sn + "家"); return out; };
      const mentorDisplay = mentorName ? fmtName(api.social && api.social.dynamicName ? api.social.dynamicName(mentorName, state) : mentorName) : "";
      const mentorAv = mentorName && api.getAvatar ? api.getAvatar(mentorName, "wechat") : "";

      const old = document.querySelector(".drill-modal-backdrop");
      if (old) old.remove();
      const wrap = document.createElement("div");
      wrap.className = "plush-modal-backdrop drill-modal-backdrop";
      wrap.setAttribute("role", "dialog");
      wrap.setAttribute("aria-modal", "true");

      const badgeText = kind === "tsumego" ? `⚫ 复盘训练室 · ${item.cat || "死活手筋"}`
        : kind === "quiz" ? `📖 复盘训练室 · 围棋问答（${item.cat || "常识"}）`
        : `🧭 复盘训练室 · 棋路抉择`;

      const mentorBanner = mentorPack
        ? `<div class="drill-mentor"><img src="${mentorAv}" alt="${esc(mentorDisplay)}"><div><b>偶遇 · ${esc(mentorDisplay)}</b><small>${esc(fmtName(mentorPack.intro))}</small></div></div>`
        : "";

      const boardSection = kind === "tsumego"
        ? `<div class="drill-board-wrap"><canvas id="drillGoCanvas" width="320" height="320"></canvas><small class="drill-hint">💡 ${esc(item.hint || "直接点击棋盘上的 A / B / C 或下方按钮落子")}</small></div>`
        : "";

      const titleHtml = kind === "tsumego" ? `<h2>${esc(item.title)}</h2>`
        : kind === "quiz" ? `<h2>${esc(item.q)}</h2>`
        : `<h2>${esc(item.title)}</h2><p class="drill-prompt">${esc(item.prompt)}</p>`;

      const optsHtml = kind === "tsumego"
        ? item.choices.map((c, idx) => `<button type="button" class="drill-opt-btn" data-drill-pick="${idx}"><b>选点 ${c.label}</b><span>${esc(c.move)}</span></button>`).join("")
        : kind === "quiz"
          ? item.options.map((txt, idx) => `<button type="button" class="drill-opt-btn" data-drill-pick="${idx}"><b>${["A", "B", "C"][idx]}</b><span>${esc(txt)}</span></button>`).join("")
          : item.options.map((o, idx) => `<button type="button" class="drill-opt-btn" data-drill-pick="${idx}"><b>${["A", "B", "C"][idx]}</b><span>${esc(o.text)}</span></button>`).join("");

      wrap.innerHTML = `<section class="drill-modal">
        <div class="drill-head"><span class="drill-badge">${badgeText}</span></div>
        ${mentorBanner}
        ${titleHtml}
        ${boardSection}
        <div class="drill-opts" id="drillOpts">${optsHtml}</div>
        <div class="drill-result" id="drillResult" style="display:none"></div>
      </section>`;
      document.body.appendChild(wrap);

      const COLS = "ABCDEFGHJ";
      const fromGtp = g => [COLS.indexOf(String(g || "A9")[0].toUpperCase()), 9 - Number(String(g || "A9").slice(1))];
      let answered = false;

      function renderTsumegoCanvas(pickedIdx) {
        const cv = wrap.querySelector("#drillGoCanvas");
        if (!cv || kind !== "tsumego") return;
        const ctx = cv.getContext("2d"), W = cv.width, N = 9, pad = 26, step = (W - pad * 2) / (N - 1);
        const grd = ctx.createLinearGradient(0, 0, W, W);
        grd.addColorStop(0, "#ebd09c"); grd.addColorStop(1, "#d5ab6c");
        ctx.fillStyle = grd; ctx.fillRect(0, 0, W, W);
        ctx.strokeStyle = "rgba(66,44,22,.72)"; ctx.lineWidth = 1;
        for (let i = 0; i < N; i++) {
          const p = pad + i * step;
          ctx.beginPath(); ctx.moveTo(pad, p); ctx.lineTo(W - pad, p); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(p, pad); ctx.lineTo(p, W - pad); ctx.stroke();
        }
        ctx.fillStyle = "#462e16";
        for (const [sx, sy] of [[2, 2], [6, 2], [4, 4], [2, 6], [6, 6]]) {
          ctx.beginPath(); ctx.arc(pad + sx * step, pad + sy * step, 3.2, 0, Math.PI * 2); ctx.fill();
        }
        const r = step * 0.43;
        const drawStone = (x, y, color) => {
          const cx = pad + x * step, cy = pad + y * step;
          ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
          const g = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
          if (color === "B") { g.addColorStop(0, "#4c5058"); g.addColorStop(1, "#111317"); }
          else { g.addColorStop(0, "#ffffff"); g.addColorStop(1, "#d8dde5"); }
          ctx.fillStyle = g; ctx.shadowColor = "rgba(0,0,0,.3)"; ctx.shadowBlur = 3; ctx.shadowOffsetY = 1.5; ctx.fill();
          ctx.restore();
          if (color === "W") { ctx.strokeStyle = "rgba(80,86,98,.45)"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke(); }
        };
        (item.stones || []).forEach(([c, gtp]) => { const [x, y] = fromGtp(gtp); if (x >= 0 && y >= 0) drawStone(x, y, c); });

        if (pickedIdx === null) {
          item.choices.forEach((ch) => {
            const [x, y] = fromGtp(ch.move);
            const cx = pad + x * step, cy = pad + y * step;
            ctx.save();
            ctx.fillStyle = "rgba(184, 58, 72, 0.18)";
            ctx.beginPath(); ctx.arc(cx, cy, r * 0.82, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = "#b83a48"; ctx.lineWidth = 2; ctx.stroke();
            ctx.fillStyle = "#8f2230"; ctx.font = "bold 14px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
            ctx.fillText(ch.label, cx, cy + 0.5);
            ctx.restore();
          });
        } else {
          const ansCh = item.choices[item.answer];
          const [ax, ay] = fromGtp(ansCh.move);
          drawStone(ax, ay, item.turn || "B");
          ctx.save();
          ctx.strokeStyle = "#268a4c"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(pad + ax * step, pad + ay * step, r * 0.62, 0, Math.PI * 2); ctx.stroke();
          if (pickedIdx !== item.answer) {
            const wp = item.choices[pickedIdx];
            const [wx, wy] = fromGtp(wp.move);
            ctx.strokeStyle = "#c93845"; ctx.lineWidth = 2.6;
            ctx.beginPath(); ctx.arc(pad + wx * step, pad + wy * step, r * 0.62, 0, Math.PI * 2); ctx.stroke();
          }
          ctx.restore();
        }
      }

      function handlePick(idx) {
        if (answered) return;
        answered = true;
        if (api.sfx) api.sfx.play(kind === "tsumego" ? "stone" : "click", 0.48);
        let isRight = false, rewardText = "", bodyExplain = "", mentorQuote = "";

        if (kind === "style") {
          const opt = item.options[idx];
          applyStyleNudge(state, opt.delta);
          state.A = Math.min(100, (Number(state.A) || 48) + (api.engine && api.engine.gain ? api.engine.gain(state, 0.6) : 0.04));
          state.F = Math.min(100, (Number(state.F) || 50) + 2);
          rewardText = "🧭 复盘心得已记下";
          bodyExplain = opt.feedback || "你的落子思路又清晰了一分。";
          if (mentorPack && mentorPack.style && mentorPack.style.length) {
            mentorQuote = mentorPack.style[cnt % mentorPack.style.length];
          }
        } else {
          isRight = idx === item.answer;
          if (isRight) {
            if (api.sfx) setTimeout(() => api.sfx.play("success", 0.4), 120);
            state.A = Math.min(100, (Number(state.A) || 48) + (api.engine && api.engine.gain ? api.engine.gain(state, 1.0) : 0.06));
            state.F = Math.min(100, (Number(state.F) || 50) + 3);
            rewardText = "✨ 答对啦！这手感觉找得很准";
          } else {
            state.F = Math.min(100, (Number(state.F) || 50) + 1);
            rewardText = `💡 正解为 ${["A", "B", "C"][item.answer]}`;
          }
          bodyExplain = item.explain || "";
          if (mentorPack) {
            const arr = isRight ? mentorPack.right : mentorPack.wrong;
            if (arr && arr.length) mentorQuote = arr[cnt % arr.length];
          }
        }

        if (mentorName && mentorName !== "柯桔" && api.social && api.social.ids && api.engine && api.engine.addAffinity) {
          const mid = api.social.ids[mentorName];
          if (mid) api.engine.addAffinity(mid, state, 1, "training");
        }

        state.trainingDrillCount = cnt + 1;
        state.trainingDrillDoneDate = state.date;
        if (onSave) onSave();

        renderTsumegoCanvas(idx);
        wrap.querySelectorAll("[data-drill-pick]").forEach((b, bi) => {
          b.disabled = true;
          if (kind !== "style") {
            if (bi === item.answer) b.classList.add("is-correct");
            else if (bi === idx) b.classList.add("is-wrong");
          } else if (bi === idx) {
            b.classList.add("is-correct");
          }
        });

        const resEl = wrap.querySelector("#drillResult");
        if (resEl) {
          resEl.style.display = "block";
          resEl.innerHTML = `<div class="drill-reward ${kind === "style" || isRight ? "good" : "soft"}">${esc(rewardText)}</div>
            <p class="drill-explain">${esc(bodyExplain)}</p>
            ${mentorQuote ? `<div class="drill-mentor-quote"><b>${esc(mentorDisplay)}：</b>${esc(fmtName(mentorQuote))}</div>` : ""}
            <button type="button" class="primary-button wide" data-drill-done>完成训练，继续行程</button>`;
          const doneBtn = resEl.querySelector("[data-drill-done]");
          if (doneBtn) doneBtn.onclick = () => { wrap.remove(); resolve(); };
        }
      }

      wrap.querySelectorAll("[data-drill-pick]").forEach(b => {
        b.onclick = () => handlePick(Number(b.dataset.drillPick));
      });

      if (kind === "tsumego") {
        renderTsumegoCanvas(null);
        const cv = wrap.querySelector("#drillGoCanvas");
        if (cv) {
          cv.onclick = (ev) => {
            if (answered) return;
            const rect = cv.getBoundingClientRect();
            const mx = (ev.clientX - rect.left) * (cv.width / rect.width);
            const my = (ev.clientY - rect.top) * (cv.height / rect.height);
            const pad = 26, step = (cv.width - pad * 2) / 8;
            let bestIdx = -1, bestDist = step * 0.72;
            item.choices.forEach((ch, ci) => {
              const [gx, gy] = fromGtp(ch.move);
              const d = Math.hypot(mx - (pad + gx * step), my - (pad + gy * step));
              if (d < bestDist) { bestDist = d; bestIdx = ci; }
            });
            if (bestIdx >= 0) handlePick(bestIdx);
          };
        }
      }
    });
  }

  // 走出比赛大厅时自动展开 19 路 180+ 手正式赛场棋盘（无跳过功能，3 手官子决策直接影响本场胜负）
  function showInlineMatchBoard(state, activeEvent) {
    return new Promise((resolve) => {
      if (!api.foxBoard || !api.foxBoard.pickLongMatchGame) { resolve({ won: null, scoreBonus: 0 }); return; }
      const gameData = api.foxBoard.pickLongMatchGame(state);
      if (!gameData) { resolve({ won: null, scoreBonus: 0 }); return; }
      const old = document.querySelector(".inline-board-backdrop");
      if (old) old.remove();
      const wrap = document.createElement("div");
      wrap.className = "plush-modal-backdrop inline-board-backdrop";
      wrap.setAttribute("role", "dialog");
      wrap.setAttribute("aria-modal", "true");
      const evTitle = (activeEvent && activeEvent.title) || "正式比赛";
      const oppLabel = "本轮职业棋手";
      wrap.innerHTML = `<div class="inline-board-card">${api.foxBoard.markup({
        formalMatch: true,
        playerName: state.name || "林橘",
        oppName: oppLabel,
        oppHandle: evTitle,
        gameTitle: evTitle,
        styleLabel: "正式赛场"
      })}</div>`;
      document.body.appendChild(wrap);
      const playerFull = state.name || "林橘";
      const playerNick = state.nickname || (playerFull === "林橘" ? "小橘" : playerFull);
      api.foxBoard.mount({
        formalMatch: true,
        container: wrap,
        state,
        fill: s => String(s == null ? "" : s).replace(/\{\{player\}\}/g, playerFull).replace(/\{\{playerShort\}\}/g, playerNick),
        oppName: oppLabel,
        oppHandle: evTitle,
        playerName: playerFull,
        gameData,
        onFinish: (res) => {
          wrap.remove();
          resolve({
            won: res && typeof res.won === "boolean" ? res.won : null,
            scoreBonus: res && typeof res.scoreBonus === "number" ? res.scoreBonus : 0
          });
        }
      });
    });
  }

  // 走出比赛大厅那一刻立刻原地弹出赛况简报，不用等到 4 格行程全部结束
  function showInlineMatchPopup(r) {
    return new Promise((resolve) => {
      if (!r) { resolve(); return; }
      const old = document.querySelector(".inline-match-backdrop");
      if (old) old.remove();
      const wrap = document.createElement("div");
      wrap.className = "plush-modal-backdrop inline-match-backdrop";
      wrap.setAttribute("role", "dialog");
      wrap.setAttribute("aria-modal", "true");
      const roundsHtml = (r.rounds || []).map(x => {
        const opp = esc(x.opponent || "对手");
        const idTxt = x.identity && !String(x.opponent || "").includes(x.identity) ? esc(x.identity) : "";
        return `<article class="match-round"><div class="match-round-head"><b>第${x.round}轮</b><span class="match-badge ${x.won ? "win" : "loss"}">${x.won ? "胜" : "负"}</span></div><p>对阵 ${opp}${idTxt}——执${x.color}——${x.won ? "胜" : "负"}（${esc(x.method)}）</p><small>${esc(x.story)}</small></article>`;
      }).join("");
      const dObj = r.date ? new Date(r.date + "T12:00:00") : null;
      const ymText = dObj && !Number.isNaN(dObj.getTime()) ? `${dObj.getFullYear()}年${dObj.getMonth() + 1}月` : (r.date || "");
      const nextHtml = r.nextStageNote ? `<div class="match-next-stage">✨ ${esc(r.nextStageNote)}（届时将自动排入赛程）</div>` : "";
      wrap.innerHTML = `<section class="match-report inline-match-card ${r.wins ? "has-win" : "has-loss"}"><div class="eyebrow">赛况简报 · ${esc(ymText)}${r.stageBadge ? ` · ${esc(r.stageBadge)}` : ""}</div><h2>${esc(r.event)}</h2><div class="format-label">赛制：${esc(r.formatCn)} · ${esc(r.timeType)}</div><div class="match-rounds">${roundsHtml}</div><p class="match-summary">本次赛事 ${r.wins}胜${r.losses}负，${esc(r.outcome)}${r.ratingWord ? `；${r.ratingWord}` : ""}。</p>${nextHtml}<p class="match-feeling">${esc(r.feeling)}</p><button type="button" class="primary-button wide" data-inline-match-ok>知道了，继续行程</button></section>`;
      document.body.appendChild(wrap);
      if (api.sfx) {
        if (r.outcome === "夺冠") api.sfx.play("applause", 0.48);
        else if (r.wins > 0) api.sfx.play("success", 0.42);
      }
      const btn = wrap.querySelector("[data-inline-match-ok]");
      const done = () => { wrap.remove(); resolve(); };
      if (btn) btn.onclick = done;
      else done();
    });
  }

  function routeWaypoints(fromPlace, toPlace) {
    if (fromPlace === toPlace) return [];
    const s = (DOORS[fromPlace] || DOORS.hub).ringIdx;
    const e = (DOORS[toPlace] || DOORS.hub).ringIdx;
    const cw = (e - s + 6) % 6;
    const ccw = (s - e + 6) % 6;
    const step = cw <= ccw ? 1 : -1;
    const pts = [{ x: RING[s].x, y: RING[s].y }];
    let cur = s;
    while (cur !== e) {
      cur = (cur + step + 6) % 6;
      pts.push({ x: RING[cur].x, y: RING[cur].y });
    }
    const endDoor = DOORS[toPlace] || DOORS.hub;
    pts.push({ x: endDoor.x, y: endDoor.y });
    return pts;
  }

  const rt = {
    weekKey: "",
    activeMap: "academy", // academy | street
    plan: ["review", "court", "dorm", "hub"],
    shopChoices: {}, // { slotIdx: { item, giftId, label } }
    selectedSlot: 0,
    running: false,
    runToken: 0,
    broTimer: null,
    broBusy: false,
    broRing: 3,
    broPos: { x: RING[3].x + 2, y: RING[3].y },
    girlPos: { x: DOORS.dorm.x, y: DOORS.dorm.y },
    girlPlace: "dorm",
    broTalkedWeek: 0,
    resumeAfterEncounter: null
  };

  function ensurePlan(state, hasMatch) {
    const wk = `${state.date}|${hasMatch ? "M" : "N"}`;
    if (rt.weekKey !== wk) {
      rt.weekKey = wk;
      const saved = Array.isArray(state.lastWeekPlan) ? state.lastWeekPlan.slice() : [];
      const base = saved.length === 4 ? saved : saved.length === 3 ? [...saved, "hub"] : ["review", "court", "dorm", "hub"];
      rt.plan = hasMatch
        ? [base[0] === "match" ? "review" : base[0], "match", base[2] === "match" ? "dorm" : base[2], base[3] === "match" ? "hub" : base[3]]
        : base.map(x => (x === "match" ? "review" : x));
      rt.shopChoices = {};
      // 为继承下来的外街区槽位设默认安全商品
      rt.plan.forEach((loc, idx) => {
        if (loc.startsWith("shop_")) {
          const defItem = SHOP_MENUS[loc] && SHOP_MENUS[loc].items[0];
          if (defItem) {
            const safeKey = defItem.monthlyBook ? "comic" : defItem.key;
            const found = SHOP_MENUS[loc].items.find(x => x.key === safeKey) || defItem;
            rt.shopChoices[idx] = { item: found.key, giftId: "", label: found.name };
          }
        }
      });
      rt.selectedSlot = 0;
      rt.activeMap = "academy";
      rt.girlPlace = "dorm";
      rt.girlPos = { x: DOORS.dorm.x, y: DOORS.dorm.y };
      rt.running = false;
    }
    return rt.plan;
  }

  function isBrotherAway(state) {
    const busy = api.history2015_2020 && api.history2015_2020.npcBusyByWeek && api.history2015_2020.npcBusyByWeek["柯桔"];
    return Array.isArray(busy) && busy.includes(state.date);
  }

  function buildPresence(encounterNames) {
    const map = {};
    (encounterNames || []).forEach(name => {
      const loc = NPC_HOME[name] || "hub";
      map[loc] = map[loc] || [];
      map[loc].push(name);
    });
    return map;
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function booksUsedThisMonth(state, excludeSlot) {
    const curMonth = String(state.date || "2015-06").slice(0, 7);
    let cnt = state.streetBooksMonth === curMonth ? (Number(state.streetBooksCount) || 0) : 0;
    rt.plan.forEach((loc, idx) => {
      if (idx !== excludeSlot && loc === "shop_book" && rt.shopChoices[idx] && rt.shopChoices[idx].item === "kifu") cnt++;
    });
    return cnt;
  }

  function renderHtml(opts) {
    const { state, activeEvent, eventDecision, encounterNames, locked, encounterDone } = opts;
    const hasMatch = !!(activeEvent && eventDecision === "entered");
    const plan = ensurePlan(state, hasMatch);
    const season = seasonOf(state.date);
    const presence = buildPresence(encounterDone ? [] : encounterNames);
    const broAway = isBrotherAway(state);
    const speed = [0, 1, 2].includes(Number(state.mapSpeed)) ? Number(state.mapSpeed) : 1;
    const labels = ["周初", "周中", "周末前", "周末"];
    const curMap = rt.activeMap === "street" ? "street" : "academy";
    const curBuildings = curMap === "street" ? STREET_BUILDINGS : ACADEMY_BUILDINGS;

    const academyHasEnc = ACADEMY_BUILDINGS.some(b => (presence[b.id] || []).length > 0);
    const streetHasEnc = STREET_BUILDINGS.some(b => (presence[b.id] || []).length > 0);

    // 多人独立名签（修复同地点多人只可点第一人的 Bug）
    const markersHtml = curBuildings.map(b => {
      const isMatchTarget = hasMatch && b.id === "match";
      const here = presence[b.id] || [];
      const cls = ["qmap-marker", isMatchTarget ? "match-glow" : ""].filter(Boolean).join(" ");
      const encButtons = here.length
        ? `<div class="qmap-enc-group">${here.map(nm => `<button type="button" class="qmap-presence" data-map-enc="${esc(nm)}" title="点击直接前往偶遇 ${esc(nm)}"><span class="qmap-dot"></span>${esc(nm)}</button>`).join("")}</div>`
        : "";
      return `
        <div class="${cls}" style="left:${b.px}%;top:${b.py}%" data-map-bldg="${b.id}">
          <div class="qmap-work" data-work-for="${b.id}" style="display:none">${esc(b.work)}</div>
          <div class="qmap-plaque"><span>${b.icon}</span><span>${esc(b.name)}</span></div>
          ${encButtons}
        </div>`;
    }).join("");

    const slotsHtml = labels.map((lb, i) => {
      const b = getBldg(plan[i]);
      const isLocked = hasMatch && i === 1;
      const shopPick = !isLocked && plan[i].startsWith("shop_") ? rt.shopChoices[i] : null;
      const subText = isLocked && activeEvent
        ? activeEvent.title
        : shopPick ? shopPick.label : b.name;
      const cls = [
        "qslot",
        isLocked ? "locked" : "filled",
        !isLocked && rt.selectedSlot === i ? "selected" : ""
      ].filter(Boolean).join(" ");
      return `
        <button type="button" class="${cls}" data-map-slot="${i}" ${isLocked ? "disabled" : ""}>
          <span class="qslot-ic">${b.icon}</span>
          <span class="qslot-info">
            <b>${lb} · ${esc(isLocked ? "正式赛程" : b.act)}</b>
            <small>${esc(subText)}</small>
          </span>
        </button>`;
    }).join("");

    const quickHtml = curBuildings.filter(b => !b.lockedOnly).map(b =>
      `<button type="button" class="qquick-btn" data-map-pick="${b.id}">${b.icon} ${esc(b.act)}</button>`
    ).join("");

    const broHtml = curMap === "academy"
      ? (broAway
          ? `<div class="qmap-bro-away" title="哥哥本周外出参加正式赛事">🐆 哥哥外出比赛中</div>`
          : `<button type="button" class="qchibi qchibi-bro" id="qmapBro" style="left:${rt.broPos.x}%;top:${rt.broPos.y}%" title="点击和哥哥互动">
               <span class="qchibi-bubble" id="qmapBroBubble"></span>
               <span class="qchibi-flip">
                 <img class="qchibi-bro-img" src="${encodeURI(BROTHER_FULL)}" alt="哥哥" />
                 <span class="qchibi-shadow"></span>
               </span>
             </button>`)
      : "";

    return `
      <section class="qmap-card card">
        <div class="qmap-head">
          <div>
            <div class="eyebrow">${curMap === "street" ? "棋院外街区" : "棋院"} · ${SEASON_LABELS[season]}季日程地图</div>
            <h3>排好本周 4 格行程，出发！</h3>
          </div>
          <div class="qmap-head-right">
            <div class="qmap-tabs" role="tablist" aria-label="切换地图">
              <button type="button" class="qtab ${curMap === "academy" ? "active" : ""}" data-map-switch="academy">🏯 棋院内院${academyHasEnc && curMap !== "academy" ? `<i class="qtab-dot" title="内院有熟人"></i>` : ""}</button>
              <button type="button" class="qtab ${curMap === "street" ? "active" : ""}" data-map-switch="street">🛍️ 棋院外街区${streetHasEnc && curMap !== "street" ? `<i class="qtab-dot" title="街区有熟人"></i>` : ""}</button>
            </div>
            <div class="qmap-speeds" role="group" aria-label="跑图速度">
              <button type="button" class="qspeed ${speed === 1 ? "active" : ""}" data-map-speed="1">1×</button>
              <button type="button" class="qspeed ${speed === 2 ? "active" : ""}" data-map-speed="2">2×</button>
              <button type="button" class="qspeed ${speed === 0 ? "active" : ""}" data-map-speed="0">跳过</button>
            </div>
          </div>
        </div>

        <div class="qmap-stage" id="qmapStage">
          <img class="qmap-bg" id="qmapBgImg" src="${mapSrc(state.date, curMap)}" alt="${curMap === "street" ? "棋院外街区" : "棋院"}${SEASON_LABELS[season]}季地图" />
          <div class="qmap-layer" id="qmapLayer">${markersHtml}</div>
          <div class="qmap-sprites">
            ${broHtml}
            <div class="qchibi qchibi-girl" id="qmapGirl" style="left:${rt.girlPos.x}%;top:${rt.girlPos.y}%">
              <span class="qchibi-bubble" id="qmapGirlBubble"></span>
              <span class="qchibi-flip">
                <span class="qchibi-sheet" style="background-image:url('${girlSheetSrc(state.hairStyle, state.date)}')"></span>
                <span class="qchibi-shadow"></span>
              </span>
            </div>
          </div>
          <div class="qmap-drawer" id="qmapDrawer"></div>
        </div>

        <div class="qmap-planner">
          <div class="qslot-row qslot-row-4">${slotsHtml}</div>
          <div class="qmap-foot">
            <div class="qquick-row">${quickHtml}</div>
            <div class="qmap-run">
              <button type="button" class="primary-button" id="qmapStartBtn" ${locked || rt.running ? "disabled" : ""}>${hasMatch ? "▶ 按行程出发（含本周比赛）" : "▶ 开始本周 4 格行程"}</button>
            </div>
          </div>
        </div>
      </section>`;
  }

  const sleep = ms => new Promise(r => setTimeout(r, ms));

  function showBubble(elId, text, ms) {
    const el = document.getElementById(elId);
    if (!el) return;
    el.textContent = text;
    el.classList.add("show");
    if (ms > 0) setTimeout(() => { if (el) el.classList.remove("show"); }, ms);
  }

  async function walkActor(el, posObj, waypoints, speedMode, token) {
    if (!el || !waypoints.length) return;
    if (speedMode === 0) {
      const last = waypoints[waypoints.length - 1];
      posObj.x = last.x; posObj.y = last.y;
      el.style.transition = "none";
      el.style.left = last.x + "%";
      el.style.top = last.y + "%";
      return;
    }
    const perPct = speedMode === 2 ? 11 : 22;
    el.classList.remove("inside");
    el.classList.add("walking");
    for (const pt of waypoints) {
      if (token && rt.runToken !== token) return;
      const dx = pt.x - posObj.x, dy = pt.y - posObj.y;
      if (Math.abs(dx) > 0.5) el.classList.toggle("face-left", dx < 0);
      const dist = Math.hypot(dx, dy);
      const dur = Math.max(160, dist * perPct);
      el.style.transition = `left ${dur}ms linear, top ${dur}ms linear, opacity .25s ease`;
      el.getBoundingClientRect();
      el.style.left = pt.x + "%";
      el.style.top = pt.y + "%";
      await sleep(dur);
      if (token && rt.runToken !== token) return;
      posObj.x = pt.x; posObj.y = pt.y;
    }
    el.classList.remove("walking");
  }

  function openShopDrawer(bldgId, state, onAssign) {
    const drawer = document.getElementById("qmapDrawer");
    const menu = SHOP_MENUS[bldgId];
    const bldg = getBldg(bldgId);
    if (!drawer || !menu) { onAssign(bldgId, null); return; }

    const usedBooks = booksUsedThisMonth(state, rt.selectedSlot);
    const unlockedNames = (api.social && api.social.names || []).filter(n => n === "柯桔" || (state.unlockedContacts || []).includes(api.social.ids[n]));

    const itemsHtml = menu.items.map((it, idx) => {
      const soldOut = !!(it.monthlyBook && usedBooks >= 2);
      const giftHtml = it.canGift
        ? `<div class="qshop-gift"><label>顺路多带一份给：</label><select data-shop-gift="${idx}"><option value="">自己享用就好</option>${unlockedNames.map(n => `<option value="${esc(api.social.ids[n])}">${esc(api.social.dynamicName(n, state))}</option>`).join("")}</select></div>`
        : "";
      return `
        <div class="qshop-item ${soldOut ? "soldout" : ""}">
          <div>
            <b>${esc(it.name)}</b>
            <small>${soldOut ? "本月精选棋谱已买满 2 本，下月再来吧" : esc(it.sub)}</small>
            ${giftHtml}
          </div>
          <button type="button" class="${soldOut ? "secondary-button" : "primary-button"}" data-shop-pick="${idx}" ${soldOut ? "disabled" : ""}>${soldOut ? "本月已满" : "选定"}</button>
        </div>`;
    }).join("");

    drawer.innerHTML = `
      <div class="qdrawer-art qshop-thumb"><img src="${encodeURI(bldg.img || "")}" alt="${esc(bldg.name)}" /></div>
      <div class="qdrawer-body">
        <div class="eyebrow">${bldg.icon} ${esc(bldg.name)} · 即买即用</div>
        <p>${esc(menu.desc)}</p>
        <div class="qshop-list">${itemsHtml}</div>
        <div class="qdrawer-opts" style="margin-top:8px"><button type="button" class="secondary-button" id="qdrawerClose">先看看别家</button></div>
      </div>`;
    drawer.classList.add("open");

    drawer.querySelectorAll("[data-shop-pick]").forEach(btn => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.shopPick);
        const it = menu.items[idx];
        if (!it) return;
        if (api.sfx) {
          if (it.key === "claw") api.sfx.playCoin();
          else api.sfx.play("pop");
        }
        const sel = drawer.querySelector(`[data-shop-gift="${idx}"]`);
        const giftId = sel ? sel.value : "";
        const giftName = giftId ? (Object.keys(api.social.ids).find(n => api.social.ids[n] === giftId) || "") : "";
        const label = giftName ? `${it.name}（带给${api.social.dynamicName(giftName, state)}）` : it.name;
        drawer.classList.remove("open");
        onAssign(bldgId, { item: it.key, giftId, label });
      };
    });
    const closeBtn = document.getElementById("qdrawerClose");
    if (closeBtn) closeBtn.onclick = () => drawer.classList.remove("open");
  }

  function openBrotherDrawer(state, onSave) {
    const drawer = document.getElementById("qmapDrawer");
    if (!drawer) return;
    const season = seasonOf(state.date);
    const year = String(state.date || "2015-04-01").slice(0, 4);
    const nick = (state && state.nickname) || (state && state.name === "林橘" ? "小橘" : (state && state.name) || "小橘");
    const sn = (state && String(state.surname || "").trim()) || ((state && state.name && state.name.length >= 2) ? state.name.slice(0, 1) : "林");
    const fmt = s => { let out = String(s || "").replaceAll("{{playerShort}}", nick).replaceAll("{{player}}", (state && state.name) || "林橘"); if (sn && sn !== "柯") out = out.replaceAll("柯桔", sn + "桔").replaceAll("老柯", "老" + sn).replaceAll("柯家", sn + "家").replaceAll("柯大厨", sn + "大厨"); return out; };
    const evData = api.brotherMapEvents || {};
    state.seasonBrotherSeen = state.seasonBrotherSeen || {};
    state.brotherMapCursor = Number(state.brotherMapCursor) || 0;

    let pack = null;
    let eyebrow = "庭院小插曲 · 哥哥";
    const swKey = `${year}|${season}`;
    if (evData.seasonSwitch && evData.seasonSwitch[season] && !state.seasonBrotherSeen[swKey]) {
      pack = evData.seasonSwitch[season];
      state.seasonBrotherSeen[swKey] = true;
      eyebrow = `四季换季 · ${SEASON_LABELS[season]}季`;
    } else if (state.M < 42) {
      pack = { lines: [BROTHER_LOW_MOOD.line], opts: BROTHER_LOW_MOOD.opts, mood: "sad" };
    } else {
      const pool = [
        ...(evData.seasonalChats && evData.seasonalChats[season] || []),
        ...(evData.generalChats || []),
        ...(evData.deepChats || [])
      ];
      if (pool.length) {
        pack = pool[state.brotherMapCursor % pool.length];
        state.brotherMapCursor++;
        if (pack.title) eyebrow = `哥哥 · ${pack.title}`;
      } else {
        const fb = BROTHER_CHATS[(state.week + (state.actionCount || 0)) % BROTHER_CHATS.length];
        pack = { lines: [fb.line], opts: fb.opts, mood: fb.mood };
      }
    }

    const lineText = (pack.lines || []).map(fmt).join(" ");
    const portrait = api.getPortrait ? api.getPortrait("kejie", "long", pack.mood || lineText) : encodeURI(BROTHER_FULL);
    drawer.innerHTML = `
      <div class="qdrawer-art"><img src="${portrait}" alt="哥哥" /></div>
      <div class="qdrawer-body">
        <div class="eyebrow">${esc(eyebrow)}</div>
        <p>${esc(lineText)}</p>
        <div class="qdrawer-opts">
          ${(pack.opts || []).map((o, idx) => `<button type="button" class="secondary-button" data-bro-opt="${idx}">${esc(fmt(o.q))}</button>`).join("")}
        </div>
      </div>`;
    drawer.classList.add("open");
    if (onSave) onSave();
    drawer.querySelectorAll("[data-bro-opt]").forEach(btn => {
      btn.onclick = () => {
        const chosen = (pack.opts || [])[Number(btn.dataset.broOpt)];
        if (!chosen) return;
        const replyText = fmt(chosen.r);
        if (rt.broTalkedWeek !== state.week) {
          rt.broTalkedWeek = state.week;
          if (chosen.bonus === "M_BIG") state.M = Math.min(100, state.M + 10);
          else { state.M = Math.min(100, state.M + 4); state.F = Math.min(100, state.F + 2); }
          if (onSave) onSave();
        }
        const artImg = drawer.querySelector(".qdrawer-art img");
        if (artImg && api.getPortrait) artImg.src = api.getPortrait("kejie", "long", replyText);
        drawer.querySelector("p").textContent = replyText;
        drawer.querySelector(".qdrawer-opts").innerHTML = `<button type="button" class="primary-button" id="qdrawerClose">收下啦</button>`;
        const closeBtn = document.getElementById("qdrawerClose");
        if (closeBtn) closeBtn.onclick = () => drawer.classList.remove("open");
      };
    });
  }

  function stopBrotherRoam() {
    if (rt.broTimer) {
      clearInterval(rt.broTimer);
      rt.broTimer = null;
    }
  }

  function bind(opts) {
    const { state, activeEvent, eventDecision, encounterNames, encounterDone, locked, onRender, onSave, onEncounter, onRunMatch, onFinishWeek } = opts;
    stopBrotherRoam();
    rt.runToken++;
    rt.running = false;
    const stage = document.getElementById("qmapStage");
    if (!stage || typeof stage.querySelectorAll !== "function") return;

    const hasMatch = !!(activeEvent && eventDecision === "entered");
    const presence = buildPresence(encounterDone ? [] : encounterNames);
    ensurePlan(state, hasMatch);

    const commitAssign = (bldgId, shopPick) => {
      if (rt.running || bldgId === "match") return;
      if (hasMatch && rt.selectedSlot === 1) rt.selectedSlot = 0;
      rt.plan[rt.selectedSlot] = bldgId;
      if (shopPick) rt.shopChoices[rt.selectedSlot] = shopPick;
      else delete rt.shopChoices[rt.selectedSlot];
      const next = [0, 1, 2, 3].find(i => !(hasMatch && i === 1) && i > rt.selectedSlot);
      if (next !== undefined) rt.selectedSlot = next;
      onRender();
    };

    const assign = bldgId => {
      if (rt.running || bldgId === "match") return;
      if (bldgId.startsWith("shop_") && SHOP_MENUS[bldgId]) {
        const menu = SHOP_MENUS[bldgId];
        if (menu.items.length === 1 && !menu.items[0].canGift && !menu.items[0].monthlyBook) {
          commitAssign(bldgId, { item: menu.items[0].key, giftId: "", label: menu.items[0].name });
        } else {
          openShopDrawer(bldgId, state, commitAssign);
        }
        return;
      }
      commitAssign(bldgId, null);
    };

    document.querySelectorAll("[data-map-switch]").forEach(btn => {
      btn.onclick = () => {
        if (rt.running) return;
        const targetMap = btn.dataset.mapSwitch === "street" ? "street" : "academy";
        if (rt.activeMap === targetMap) return;
        rt.activeMap = targetMap;
        rt.girlPlace = targetMap === "street" ? "shop_tea" : "dorm";
        rt.girlPos = { x: DOORS[rt.girlPlace].x, y: DOORS[rt.girlPlace].y };
        onRender();
      };
    });

    stage.querySelectorAll("[data-map-bldg]").forEach(el => {
      el.onclick = e => {
        if (e.target.closest("[data-map-enc]")) return;
        if (typeof opts.onTourInspect === "function" && opts.onTourInspect(el.dataset.mapBldg)) return;
        assign(el.dataset.mapBldg);
      };
    });
    stage.querySelectorAll("[data-map-enc]").forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        if (rt.running || locked) return;
        if (onEncounter) onEncounter(btn.dataset.mapEnc);
      };
    });
    document.querySelectorAll("[data-map-slot]").forEach(btn => {
      btn.onclick = () => {
        if (rt.running) return;
        const idx = Number(btn.dataset.mapSlot);
        if (hasMatch && idx === 1) return;
        rt.selectedSlot = idx;
        onRender();
      };
    });
    document.querySelectorAll("[data-map-pick]").forEach(btn => {
      btn.onclick = () => {
        if (typeof opts.onTourInspect === "function" && opts.onTourInspect(btn.dataset.mapPick)) return;
        assign(btn.dataset.mapPick);
      };
    });
    document.querySelectorAll("[data-map-speed]").forEach(btn => {
      btn.onclick = () => {
        if (typeof opts.onTourInspect === "function" && opts.onTourInspect("speed")) return;
        state.mapSpeed = Number(btn.dataset.mapSpeed);
        if (onSave) onSave();
        onRender();
      };
    });

    const broEl = document.getElementById("qmapBro");
    if (broEl && rt.activeMap === "academy") {
      broEl.onclick = () => {
        if (rt.running) return;
        if (typeof opts.onTourInspect === "function" && opts.onTourInspect("hub")) return;
        openBrotherDrawer(state, onSave);
      };
      const nick = (state && state.nickname) || (state && state.name === "林橘" ? "小橘" : (state && state.name) || "小橘");
      const season = seasonOf(state.date);
      const rawIdle = (api.brotherMapEvents && api.brotherMapEvents.idleBySeason && api.brotherMapEvents.idleBySeason[season]) || ["今天食堂排骨没缩水吧？", "{{playerShort}}又跑哪摆棋了"];
      const idleLines = rawIdle.map(s => String(s).replaceAll("{{playerShort}}", nick));
      const broToken = rt.runToken;
      rt.broTimer = setInterval(async () => {
        if (rt.running || rt.broBusy || rt.runToken !== broToken) return;
        const liveBro = document.getElementById("qmapBro");
        if (!liveBro) { stopBrotherRoam(); return; }
        rt.broBusy = true;
        const dir = Math.random() < 0.5 ? 1 : -1;
        const nextIdx = (rt.broRing + dir + 6) % 6;
        await walkActor(liveBro, rt.broPos, [{ x: RING[nextIdx].x, y: RING[nextIdx].y }], 1, broToken);
        if (rt.runToken === broToken) {
          rt.broRing = nextIdx;
          if (Math.random() < 0.55) showBubble("qmapBroBubble", idleLines[Math.floor(Math.random() * idleLines.length)], 2200);
        }
        rt.broBusy = false;
      }, 3200);
    }

    const startBtn = document.getElementById("qmapStartBtn");
    async function executePlan(startIdx, planOverride, matchOverride, shopOverride) {
      if (rt.running || locked) return;
      rt.running = true;
      const myToken = ++rt.runToken;
      stopBrotherRoam();
      if (startBtn) startBtn.disabled = true;
      try {
        const speedMode = [0, 1, 2].includes(Number(state.mapSpeed)) ? Number(state.mapSpeed) : 1;
        const girlEl = document.getElementById("qmapGirl");
        const plan = (planOverride || rt.plan).slice();
        const shopChoices = Object.assign({}, shopOverride || rt.shopChoices);
        const runMatch = matchOverride !== undefined ? matchOverride : hasMatch;
        let hitEncounterName = "";

        if (speedMode > 0 && girlEl) {
          for (let i = startIdx; i < plan.length; i++) {
            if (rt.runToken !== myToken) return;
            const targetId = plan[i];
            const b = getBldg(targetId);
            const targetMap = b.map || "academy";

            // 跨地图切换（走到南门后平滑切背景）
            if (rt.activeMap !== targetMap) {
              if (api.sfx) api.sfx.startFootsteps();
              await walkActor(girlEl, rt.girlPos, [{ x: RING[3].x, y: RING[3].y }], speedMode, myToken);
              if (api.sfx) api.sfx.stopFootsteps();
              if (rt.runToken !== myToken) return;
              rt.activeMap = targetMap;
              if (targetMap === "street" && api.sfx) api.sfx.playSnippet("street", 1400, 0.24);
              const bgImg = document.getElementById("qmapBgImg");
              if (bgImg) bgImg.src = mapSrc(state.date, targetMap);
              const broNode = document.getElementById("qmapBro");
              if (broNode) broNode.style.display = targetMap === "academy" ? "" : "none";
              const layer = document.getElementById("qmapLayer");
              if (layer) {
                const list = targetMap === "street" ? STREET_BUILDINGS : ACADEMY_BUILDINGS;
                layer.innerHTML = list.map(x => `
                  <div class="qmap-marker" style="left:${x.px}%;top:${x.py}%" data-map-bldg="${x.id}">
                    <div class="qmap-work" data-work-for="${x.id}" style="display:none">${esc(x.work)}</div>
                    <div class="qmap-plaque"><span>${x.icon}</span><span>${esc(x.name)}</span></div>
                  </div>`).join("");
              }
              rt.girlPlace = targetMap === "street" ? "shop_tea" : "hub";
              rt.girlPos = { x: RING[3].x, y: RING[3].y };
              girlEl.style.transition = "none";
              girlEl.style.left = rt.girlPos.x + "%";
              girlEl.style.top = rt.girlPos.y + "%";
            }

            const slotEl = document.querySelector(`[data-map-slot="${i}"]`);
            if (slotEl) slotEl.classList.add("running");
            showBubble("qmapGirlBubble", targetId === "match" ? "出发去赛场！" : `去${b.name}咯～`, speedMode === 2 ? 650 : 1100);

            const pts = routeWaypoints(rt.girlPlace, targetId);
            if (api.sfx) api.sfx.startFootsteps();
            await walkActor(girlEl, rt.girlPos, pts, speedMode, myToken);
            if (api.sfx) api.sfx.stopFootsteps();
            if (rt.runToken !== myToken) return;
            rt.girlPlace = targetId;

            if (!hitEncounterName && !encounterDone && presence[targetId] && presence[targetId].length) {
              hitEncounterName = presence[targetId][0];
              rt.resumeAfterEncounter = { date: state.date, fromIndex: i, plan, hasMatch: runMatch, shopChoices, mapId: targetMap };
              showBubble("qmapGirlBubble", `诶？碰见${hitEncounterName}了！`, 850);
              await sleep(500);
              rt.running = false;
              if (onEncounter) onEncounter(hitEncounterName);
              return;
            }

            if (targetId !== "hub" && targetId !== "shop_tea") girlEl.classList.add("inside");
            if (api.sfx) {
              if (targetId === "shop_arcade") api.sfx.playCoin();
              else if (targetId === "court") api.sfx.playSnippet("badminton", speedMode === 2 ? 420 : 850);
              else if (targetId === "shop_pingpong") api.sfx.playSnippet("pingpong", speedMode === 2 ? 420 : 850);
              else if (targetId === "review") api.sfx.play("stone", 0.45);
              else if (targetId === "shop_book") api.sfx.play("pageFlip", 0.50);
            }
            const workTag = stage.querySelector(`[data-work-for="${targetId}"]`);
            if (workTag) workTag.style.display = "block";
            await sleep(speedMode === 2 ? 380 : 820);
            if (rt.runToken !== myToken) return;
            if (workTag) workTag.style.display = "none";
            girlEl.classList.remove("inside");
            // 走出比赛大厅那一刻：先展开 19 路 180+ 手正式赛场棋盘，下完 3 手官子胜负手后立刻弹出赛况简报
            if (targetId === "match" && runMatch && typeof onRunMatch === "function") {
              const pre = state.prePlayedMatch && state.prePlayedMatch.date === state.date ? state.prePlayedMatch : null;
              let boardRes = { won: null, scoreBonus: 0 };
              if (!pre) {
                boardRes = await showInlineMatchBoard(state, activeEvent);
                if (rt.runToken !== myToken) return;
              }
              const report = onRunMatch(boardRes);
              const needPopup = report && !(state.prePlayedMatch && state.prePlayedMatch.reportShown);
              if (needPopup) {
                await showInlineMatchPopup(report);
                if (state.prePlayedMatch && state.prePlayedMatch.date === state.date) {
                  state.prePlayedMatch.reportShown = true;
                  if (onSave) onSave();
                }
                if (rt.runToken !== myToken) return;
              }
            }
            // 走进复盘训练室后第一时间弹出本周必做训练小插曲（每周最多 1 次，无跳过）
            if (targetId === "review" && state.trainingDrillDoneDate !== state.date && api.trainingDrills) {
              await showInlineTrainingDrill(state, onSave);
              if (rt.runToken !== myToken) return;
            }
            // 走出电玩城那一刻当场弹出抓娃娃结果，并按「日期|槽位」持久化防重刷/防丢奖励
            if (targetId === "shop_arcade") {
              const sc = shopChoices[i] || (shopChoices[i] = { item: "claw" });
              if (sc.item !== "rhythm" && api.engine && typeof api.engine.rollClaw === "function") {
                state.clawRolledWeek = state.clawRolledWeek || {};
                const slotKey = `${state.date}|${i}`;
                let res = sc.preRolled || state.clawRolledWeek[slotKey];
                if (!res) {
                  res = api.engine.rollClaw(state, false);
                  state.clawRolledWeek[slotKey] = res;
                  if (onSave) onSave();
                }
                sc.preRolled = res;
                await showInlineClawPopup(res.popup);
                if (rt.runToken !== myToken) return;
              }
            }
            if (slotEl) { slotEl.classList.remove("running"); slotEl.classList.add("done"); }
          }
        } else {
          if (!encounterDone && startIdx === 0) {
            const hitSlot = plan.findIndex(id => presence[id] && presence[id].length);
            if (hitSlot >= 0) {
              rt.resumeAfterEncounter = { date: state.date, fromIndex: hitSlot, plan, hasMatch: runMatch, shopChoices, mapId: getBldg(plan[hitSlot]).map };
              rt.running = false;
              if (onEncounter) onEncounter(presence[plan[hitSlot]][0]);
              return;
            }
          }
          // 即使选了 0 速跳过走路动画，只要本周有正式比赛，也必须展开 19 路 180+ 手正式赛场棋盘
          if (runMatch && typeof onRunMatch === "function") {
            const pre = state.prePlayedMatch && state.prePlayedMatch.date === state.date ? state.prePlayedMatch : null;
            let boardRes = { won: null, scoreBonus: 0 };
            if (!pre) {
              boardRes = await showInlineMatchBoard(state, activeEvent);
              if (rt.runToken !== myToken) return;
            }
            const report = onRunMatch(boardRes);
            const needPopup = report && !(state.prePlayedMatch && state.prePlayedMatch.reportShown);
            if (needPopup) {
              await showInlineMatchPopup(report);
              if (state.prePlayedMatch && state.prePlayedMatch.date === state.date) {
                state.prePlayedMatch.reportShown = true;
                if (onSave) onSave();
              }
              if (rt.runToken !== myToken) return;
            }
          }
        }

        // 只要本周行程安排了复盘训练室，必做 1 道训练小插曲（每周最多 1 次，无跳过）
        if (plan.includes("review") && state.trainingDrillDoneDate !== state.date && api.trainingDrills) {
          await showInlineTrainingDrill(state, onSave);
          if (rt.runToken !== myToken) return;
        }
        rt.resumeAfterEncounter = null;
        rt.running = false;
        if (onFinishWeek) onFinishWeek(plan, runMatch, shopChoices);
      } finally {
        if (api.sfx) api.sfx.stopFootsteps();
        rt.running = false;
      }
    }

    if (startBtn) {
      startBtn.disabled = !!locked;
      startBtn.onclick = () => executePlan(0);
    }

    if (rt.resumeAfterEncounter && rt.resumeAfterEncounter.date === state.date && encounterDone && !locked) {
      const pending = rt.resumeAfterEncounter;
      rt.resumeAfterEncounter = null;
      if (pending.mapId) rt.activeMap = pending.mapId;
      setTimeout(() => executePlan(pending.fromIndex, pending.plan, pending.hasMatch, pending.shopChoices), 220);
    }
  }

  api.mapPlanner = {
    seasonOf,
    mapSrc,
    girlSheetSrc,
    renderHtml,
    bind,
    stopBrotherRoam,
    showInlineMatchBoard,
    showInlineMatchPopup,
    showInlineTrainingDrill
  };
})(window);
