(function(root){
  "use strict";
  const api = root.QiluRPG = root.QiluRPG || {};
  const MUTE_KEY = "qilu-sfx-muted";

  const FILES = {
    click:    "決定ボタンを押す53.mp3",
    confirm:  "決定ボタンを押す1.mp3",
    advance:  "決定ボタンを押す31.mp3",
    back:     "決定ボタンを押す32.mp3",
    pop:      "決定ボタンを押す7.mp3",
    cursor:   "カーソル移動2.mp3",
    success:  "成功音.mp3",
    shine:    "シャキーン3.mp3",
    applause: "小さなホールでの拍手1.mp3",
    footstep: "脚步声.mp3",
    stone:    "在棋盘上落子的声音_耳聆网_[声音ID：39400] (1).mp3",
    badminton:"羽毛球场馆_耳聆网_[声音ID：35764].mp3",
    pingpong: "乒乓球比赛_耳聆网_[声音ID：11855].wav",
    street:   "街道_耳聆网_[声音ID：39965].mp3",
    door:     "freesound_community-main-door-opening-closing-38280.mp3",
    coinInsert:"edr-insert-coins-washing-machine-01-629230.mp3",
    coinWin:  "ribhavagrawal-coin-recieved-230517.mp3",
    prize:    "prize.mp3",
    choice:   "choice.mp3",
    pieceMove:"piece-move.mp3",
    msgNotify:"liecio-message-notification-190034.mp3",
    notify:   "m-notify.mp3",
    fireworks:"烟花_耳聆网_[声音ID：36261].mp3",
    shutter:  "相机快门_耳聆网_[声音ID：33585].mp3",
    pageFlip: "page_flip.wav",
    vibrate:  "se_vibrate.wav",
    typing:   "se_typing.wav"
  };

  const DEFAULT_VOL = {
    click:    0.34,
    confirm:  0.40,
    advance:  0.34,
    back:     0.34,
    pop:      0.38,
    cursor:   0.30,
    success:  0.48,
    shine:    0.38,
    applause: 0.45,
    footstep: 0.36,
    stone:    0.58,
    badminton:0.42,
    pingpong: 0.40,
    street:   0.26,
    door:     0.48,
    coinInsert:0.52,
    coinWin:  0.48,
    prize:    0.46,
    choice:   0.36,
    pieceMove:0.48,
    msgNotify:0.40,
    notify:   0.36,
    fireworks:0.34,
    shutter:  0.46,
    pageFlip: 0.52,
    vibrate:  0.38,
    typing:   0.34
  };

  let muted = false;
  try { muted = root.localStorage.getItem(MUTE_KEY) === "1"; } catch (_) {}

  const pool = {};
  const lastPlayedAt = {};
  const activeSnippets = new Set();
  let footstepAudio = null;

  function srcOf(name){
    const file = FILES[name];
    return file ? encodeURI("音效/" + file) : "";
  }

  function isMuted(){ return muted; }

  function setMuted(val){
    muted = !!val;
    try { root.localStorage.setItem(MUTE_KEY, muted ? "1" : "0"); } catch (_) {}
    if(muted){
      stopFootsteps();
      activeSnippets.forEach(a => { try { a.pause(); a.currentTime = 0; } catch (_) {} });
      activeSnippets.clear();
    }
    updateToggleBtn();
    return muted;
  }

  function toggleMuted(){
    const next = setMuted(!muted);
    if(!next) play("pop");
    return next;
  }

  function play(name, volOverride){
    if(muted || !FILES[name]) return;
    const now = Date.now();
    // 轻微防抖，避免同一毫秒叠播破音
    if(lastPlayedAt[name] && now - lastPlayedAt[name] < 45) return;
    lastPlayedAt[name] = now;
    try {
      const src = srcOf(name);
      let base = pool[name];
      if(!base){
        base = new Audio(src);
        base.preload = "auto";
        pool[name] = base;
      }
      const inst = base.paused ? base : base.cloneNode(true);
      inst.volume = Math.max(0, Math.min(1, volOverride != null ? volOverride : (DEFAULT_VOL[name] || 0.36)));
      inst.currentTime = 0;
      const p = inst.play();
      if(p && typeof p.catch === "function") p.catch(() => {});
    } catch (_) {}
  }

  function playSnippet(name, durationMs, volOverride){
    if(muted || !FILES[name]) return;
    try {
      const inst = new Audio(srcOf(name));
      inst.volume = Math.max(0, Math.min(1, volOverride != null ? volOverride : (DEFAULT_VOL[name] || 0.36)));
      activeSnippets.add(inst);
      const cleanup = () => {
        activeSnippets.delete(inst);
        try { inst.pause(); inst.currentTime = 0; } catch (_) {}
      };
      inst.onended = cleanup;
      const p = inst.play();
      if(p && typeof p.catch === "function") p.catch(() => activeSnippets.delete(inst));
      setTimeout(cleanup, durationMs || 1100);
    } catch (_) {}
  }

  // 街机/抓娃娃机真实投币音（优先播放新下载的真实投币录音）
  function playCoin(){
    if(muted) return;
    play("coinInsert", 0.52);
  }

  function startFootsteps(){
    if(muted) return;
    try {
      if(!footstepAudio){
        footstepAudio = new Audio(srcOf("footstep"));
        footstepAudio.loop = true;
      }
      footstepAudio.volume = DEFAULT_VOL.footstep;
      footstepAudio.currentTime = 0;
      const p = footstepAudio.play();
      if(p && typeof p.catch === "function") p.catch(() => {});
    } catch (_) {}
  }

  function stopFootsteps(){
    try {
      if(footstepAudio && !footstepAudio.paused){
        footstepAudio.pause();
        footstepAudio.currentTime = 0;
      }
    } catch (_) {}
  }

  function updateToggleBtn(){
    const btn = document.getElementById("sfxToggleBtn");
    if(!btn) return;
    btn.textContent = muted ? "🔇 音效关" : "🔊 音效";
    btn.setAttribute("aria-pressed", String(!muted));
  }

  // 全局轻量点击音效委托：按按钮语义自动匹配最合适音色
  function bindGlobalClicks(){
    document.addEventListener("click", (e) => {
      const target = e.target && e.target.closest ? e.target.closest("button, [data-advance], [data-story-choice], [data-qmap-bldg], [data-qmap-slot], [data-qmap-enc], [data-qmap-bro]") : null;
      if(!target || target.disabled) return;
      if(target.id === "sfxToggleBtn") return;
      if(target.id === "foxMuteBtn") return;
      if(target.matches("[data-shop-pick]")) return;

      // 1. 返回 / 关闭 / 婉拒
      if(target.matches("[data-close-app], [data-chat-back], [data-forum-back], [data-fox-decline], [data-qmap-shop-close]")){
        play("back");
        return;
      }
      // 2. 地图建筑点 / 槽位切换 / 切街区 -> 新下载移动选项音
      if(target.matches("[data-qmap-bldg], [data-qmap-slot], [data-qmap-tab], [data-qmap-speed]")){
        play("choice");
        return;
      }
      // 3. 点赞 / 换挂件 / 店铺选商品 / 选话题
      if(target.matches("[data-moment-like], [data-moment-option], [data-equip-charm], [data-qmap-shop-pick], [data-qmap-enc], [data-qmap-bro], [data-open-annual]")){
        play("pop");
        return;
      }
      // 4. 剧情选项 -> choice 音效；剧情推进 -> advance
      if(target.matches("[data-story-choice]")){
        play("choice");
        return;
      }
      if(target.matches("[data-advance]")){
        play("advance");
        return;
      }
      // 5. 赛后采访选择回答 -> 触发礼堂掌声
      if(target.matches("[data-interview-answer]")){
        play("applause");
        return;
      }
      // 6. 主要确认按钮
      if(target.classList.contains("primary-button") || target.classList.contains("plush-btn") || target.matches("[data-qmap-go], [data-fox-accept], [data-send-pair], [data-incoming-option], [data-incoming-nudge], [data-rank-close], [data-annual-close]")){
        play("confirm");
        return;
      }
      // 7. 其余所有按钮 -> 清脆轻快点击音
      play("click");
    }, true);

    const btn = document.getElementById("sfxToggleBtn");
    if(btn) btn.onclick = () => toggleMuted();
    updateToggleBtn();
  }

  if(document.readyState === "loading"){
    document.addEventListener("DOMContentLoaded", bindGlobalClicks);
  } else {
    bindGlobalClicks();
  }

  api.sfx = { play, playSnippet, playCoin, startFootsteps, stopFootsteps, isMuted, setMuted, toggleMuted };

  // ====== 背景音乐 BGM 引擎（全站唯一单实例 Audio + Token 竞态锁，物理杜绝任何叠音） ======
  const BGM_MUTE_KEY = "qilu-bgm-muted";
  const BGM_TRACKS = {
    week1:    { src: "bgm/uchuyuei.mp3",               vol: 0.28 }, // 序幕《宇宙漫游》
    map:      { src: "bgm/nohohonkissa.mp3",           vol: 0.25 }, // 四季棋院与街区地图日常
    chapter1:     { src: "bgm/yume.mp3",                   vol: 0.30 }, // 第一幕主线《哥哥的三冠》
    chapter2:     { src: "bgm/natsukashiiegao.mp3",        vol: 0.28 }, // 第二幕主线前 3 场《怀念的笑容》
    chapter2_end: { src: "bgm/ouun.mp3",                   vol: 0.29 }, // 第二幕主线第四场·幕尾
    snow:         { src: "bgm/latenightsnow.mp3",          vol: 0.26 }, // 第 1 周棋院初遇
    liao:     { src: "bgm/nichinichikorekoujitsu.mp3", vol: 0.27 }, // 第 1 周何源桓串门《日日是好日》
    li:       { src: "bgm/chiisanaomochabako.mp3",     vol: 0.27 }, // 第 1 周秦惟礼初见《小小玩具箱》
    tu:       { src: "bgm/ashitaetudukusora.mp3",      vol: 0.27 }, // 第 1 周于者辽水族馆《延向明日的天空》
    firstSnow:{ src: "bgm/nagagutsudeodekake.mp3",     vol: 0.27 }, // 冬季限定初雪《穿长靴出门》
    parkDay:  { src: "bgm/lovelyflower.mp3",           vol: 0.27 }, // 夏日游园会日常/园区
    haunted:  { src: "bgm/mayonakanoomochabako.mp3",   vol: 0.25 }, // 夏日游园会鬼屋《午夜玩具箱》
    ferris:   { src: "bgm/hatsukoinotameiki.mp3",      vol: 0.27 }, // 夏日游园会傍晚摩天轮
    autumnOrchard:{ src: "bgm/akiurara.mp3",           vol: 0.27 }, // 秋日橘园《秋丽》
    hospital: { src: "bgm/futatsunoviolin.mp3",        vol: 0.27 }, // 体力透支医院病房《两把小提琴》
    tenSeconds:{ src: "bgm/hoshinomatataki.mp3",       vol: 0.27 }, // 2020年秋·十秒钟《星之闪烁》
    sisyphus: { src: "bgm/natsukashiifuzei.mp3",       vol: 0.27 }, // 2017年秋·永不覆灭的棋局《怀念的风情》
    ending:   { src: "bgm/tsukiakarinotodai.mp3",      vol: 0.29 }  // 2021年底终章结局《月光下的灯塔》
  };

  let bgmMuted = false;
  try { bgmMuted = root.localStorage.getItem(BGM_MUTE_KEY) === "1"; } catch (_) {}

  const bgmPlayer = new Audio();
  bgmPlayer.loop = true;
  bgmPlayer.preload = "auto";

  let bgmCurrentKey = "";   // 当前已加载/正在播放或淡入的曲目 key
  let bgmDesiredKey = "";   // 场景期望播放的曲目 key
  let bgmState = "idle";    // idle | starting | playing | fading_out
  let bgmFadeTimer = null;
  let bgmToken = 0;

  function updateBgmBtn(){
    const btn = document.getElementById("bgmToggleBtn");
    if(!btn) return;
    btn.textContent = bgmMuted ? "🔇 音乐关" : "🎵 音乐";
    btn.setAttribute("aria-pressed", String(!bgmMuted));
  }

  function clearFade(){
    if(bgmFadeTimer){ clearInterval(bgmFadeTimer); bgmFadeTimer = null; }
  }

  function fadeVolume(target, ms, token, onDone){
    clearFade();
    const start = bgmPlayer.volume;
    const steps = Math.max(1, Math.round(ms / 40));
    let cur = 0;
    bgmFadeTimer = setInterval(() => {
      if(token !== bgmToken){ clearFade(); return; }
      cur++;
      const t = Math.min(1, cur / steps);
      try { bgmPlayer.volume = Math.max(0, Math.min(1, start + (target - start) * t)); } catch (_) {}
      if(t >= 1){
        clearFade();
        if(onDone && token === bgmToken) onDone();
      }
    }, 40);
  }

  function playTrackNow(key, token){
    if(token !== bgmToken || bgmMuted) return;
    const cfg = BGM_TRACKS[key];
    if(!cfg) return;
    bgmCurrentKey = key;
    bgmState = "starting";
    try {
      clearFade();
      bgmPlayer.pause();
      bgmPlayer.src = cfg.src;
      bgmPlayer.currentTime = 0;
      bgmPlayer.volume = 0;
      const p = bgmPlayer.play();
      if(p && typeof p.then === "function"){
        p.then(() => {
          // 若已被更新的切歌请求抢占，直接放弃，绝不暂停共享播放器！
          if(token !== bgmToken) return;
          if(bgmMuted){
            try { bgmPlayer.pause(); } catch (_) {}
            bgmState = "idle";
            return;
          }
          bgmState = "playing";
          fadeVolume(cfg.vol, 1100, token);
        }).catch(() => {
          if(token !== bgmToken) return;
          bgmState = "idle";
          bgmCurrentKey = "";
        });
      } else {
        bgmState = "playing";
        fadeVolume(cfg.vol, 1100, token);
      }
    } catch (_) {
      bgmState = "idle";
      bgmCurrentKey = "";
    }
  }

  function syncBgm(key){
    const targetKey = BGM_TRACKS[key] ? key : "map";
    bgmDesiredKey = targetKey;
    if(bgmMuted) return;
    // 如果已经在播或正在启动同一首歌，直接忽略，绝不重复触发
    if(bgmCurrentKey === targetKey && (bgmState === "starting" || (bgmState === "playing" && !bgmPlayer.paused))){
      return;
    }
    const token = ++bgmToken;
    if(!bgmPlayer.paused && bgmPlayer.volume > 0.01){
      bgmState = "fading_out";
      fadeVolume(0, 700, token, () => {
        try { bgmPlayer.pause(); } catch (_) {}
        bgmState = "idle";
        playTrackNow(bgmDesiredKey, token);
      });
    } else {
      playTrackNow(targetKey, token);
    }
  }

  function fadeOutBgm(ms, onDone){
    const token = ++bgmToken;
    clearFade();
    bgmCurrentKey = "";
    if(!bgmPlayer.paused && bgmPlayer.volume > 0.01){
      bgmState = "fading_out";
      fadeVolume(0, ms || 700, token, () => {
        try { bgmPlayer.pause(); } catch (_) {}
        bgmState = "idle";
        if(onDone) onDone();
      });
    } else {
      try { bgmPlayer.pause(); } catch (_) {}
      bgmState = "idle";
      if(onDone) onDone();
    }
  }

  function setBgmMuted(val){
    bgmMuted = !!val;
    try { root.localStorage.setItem(BGM_MUTE_KEY, bgmMuted ? "1" : "0"); } catch (_) {}
    updateBgmBtn();
    bgmToken++;
    clearFade();
    if(bgmMuted){
      try { bgmPlayer.pause(); } catch (_) {}
      bgmState = "idle";
    } else {
      bgmCurrentKey = "";
      bgmState = "idle";
      syncBgm(bgmDesiredKey || "map");
    }
    return bgmMuted;
  }

  function toggleBgmMuted(){
    return setBgmMuted(!bgmMuted);
  }

  function bindBgmControls(){
    const btn = document.getElementById("bgmToggleBtn");
    if(btn) btn.onclick = () => toggleBgmMuted();
    updateBgmBtn();
    const unlock = () => {
      if(bgmMuted) return;
      if(bgmState === "idle" && bgmPlayer.paused && bgmDesiredKey){
        syncBgm(bgmDesiredKey);
      }
    };
    document.addEventListener("pointerdown", unlock, { passive: true });
    document.addEventListener("keydown", unlock, { passive: true });
  }

  if(document.readyState === "loading"){
    document.addEventListener("DOMContentLoaded", bindBgmControls);
  } else {
    bindBgmControls();
  }

  api.bgm = { sync: syncBgm, fadeOut: fadeOutBgm, isMuted: () => bgmMuted, setMuted: setBgmMuted, toggleMuted: toggleBgmMuted, tracks: BGM_TRACKS };
})(window);
