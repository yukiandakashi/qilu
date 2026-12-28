(function(root){
  const api = root.QiluRPG = root.QiluRPG || {};
  const COLS = "ABCDEFGHJKLMNOPQRST";
  const N = 19;

  // ====== 围观路人弹幕库（按用户润色版原汁原味收录，静静动态替换为 {{playerShort}}） ======
  const DANMAKU = {
    opening: [
      "前排瓜子已备好，这俩今天怎么在星系撞上了？",
      "刚进直播间，现在谁占优？胜率多少了？",
      "开局都这么和平？快进到中盘互砍！",
      "这房间人气涨得好快，一下进来好几千人👀",
      "打卡打卡，下班摸鱼看{{playerShort}}杀网棋",
      "今天落子好果断啊，两边都不用长考的吗？",
      "押分了押分了！全压妹妹💰",
      "刚把全部星系币押了黑棋，千万别浪啊🙏",
      "星系3D前来报到，这步我觉得应该点三三（狗头）",
      "弹幕里全是九段高手，实际星系18K😂",
      "刚输光豆子来这回血，{{playerShort}}带我飞一把！"
    ],
    mid: [
      "右边这块味道好坏，感觉马上要动手了👀",
      "妹妹这大局观真舒服，不贪不躁先走厚",
      "典型均衡型控盘，看着平淡其实对面很难受",
      "来了来了，温水煮青蛙模式正式启动🐸",
      "这波转换好果断，一点没被带进乱战节奏",
      "看似退了一步，其实全局厚得跟铁板一样",
      "对面想拼刺刀，结果妹妹根本不接招，太老道了👍",
      "中腹这步消长太关键了，谁抢到要点谁主动",
      "妹妹现在这棋风是真稳，一点不心急",
      "看妹妹下棋不用备降压药，看她哥费心脏💦",
      "别老提哥哥啦，{{playerShort}}现在自己棋力就够硬了🔥"
    ],
    lead: [
      "胜率快起飞了，这盘已经进入{{playerShort}}的安全驾驶模式🚗",
      "典型温水煮青蛙，对面看着实空没差多少，其实早就贴不出目了🐸",
      "铁板一块！对面想找地方搅局都找不到缝，下得太绝望了",
      "押妹妹的兄弟们可以提前把星系币收进兜里了，这把稳吃肉💰",
      "别奶别奶！稳住最后几十手，千万别学你哥玩心跳🙏",
      "直播间已经提前开始刷 666 了，这盘稳了"
    ],
    behind: [
      "坏了，胜率掉下去不少，前面那步还是走得太温和了💦",
      "押妹妹的兄弟们先别急着上天台，还有官子能追！",
      "呼叫哥哥！快把祖传等勺流秘籍传授一下😂",
      "这局势得拼命了，再按部就班收官真贴不出目了",
      "别慌，只要把局面拖进读秒，一切皆有可能🙏",
      "刚把全部身家押了妹妹，我现在手心全是汗🤡"
    ],
    close: [
      "胜率五五开，这哪是下棋，这是在刀尖上跳舞啊💀",
      "押黑棋和押白棋的现在一起在天台边缘疯狂仰卧起坐😂",
      "来了来了，均衡型棋手的终极主场——官子绞肉机正式启动🔥",
      "别眨眼！这种局面谁手一抖多损一目直接当场去世👀",
      "救命，看这盘棋比看世界大赛决赛还费降压药🙏"
    ],
    gradeA: [
      "卧槽？！这手也太狠了吧！！",
      "666666，这手直接把对面看沉默了",
      "绝了！一选妙手！这步一出来胜率直接起飞🚀",
      "妹妹这算路也太毒了吧，看着平平无奇全是杀机！",
      "？这步也能算到？建议查查是不是连了后台（狗头）",
      "漂亮！！这手直接卡在全局最难受的点上了！",
      "弹幕全体起立！这手棋能吹一星期！"
    ],
    gradeB: [
      "很稳，典型的均衡控盘，一点不给机会",
      "不贪不躁，先把自己走厚再说，太老道了",
      "这手看着平淡，其实难缠得要死，温水煮青蛙啊",
      "稳扎稳打，妹妹这是要把对面拖进后半盘官子磨死",
      "实战下出这步最让人放心👍",
      "滴水不漏！对面想搅局都找不到地方借力",
      "均衡型棋手的浪漫：不跟你拼命，但你就是贴不出目"
    ],
    gradeC: [
      "？？？这步是不是滑标了？？",
      "卧槽，这步有点上头了吧，旁边还没补干净啊！",
      "嘶，大勺子预警！这下可能要被对面反打一波💦",
      "胜率掉了一截！快看看后面能不能搅回来",
      "坏了，妹妹这步走太急了，对面肯定要动手了",
      "押妹妹的兄弟们先别慌，还有机会翻！",
      "这步棋味道太差了，复盘肯定要被哥哥拎出来说😂"
    ],
    npc: {
      "柯桔": [
        "哥哥又上线虐菜……哦不对，是打亲妹妹啊哈哈哈",
        "经典式挑劫，这棋马上要乱成一锅粥了",
        "妹妹这棋风跟她哥完全是两个极端啊哈哈哈"
      ],
      "乐步庭": [
        "乐乐哥今天怎么这么早就在星系摸鱼？",
        "看见这凌厉的扳断就知道是乐步庭本人了"
      ],
      "段云远": [
        "这棋厚得滴水不漏，段云远的标准节奏"
      ],
      "齐延煜": [
        "齐老板的棋风太稳了，想在他手里占便宜真难",
        "这盘估计要拼到最后半目官子了"
      ],
      "明毓行": [
        "明刀出鞘了？中盘这几步也太凶了吧",
        "老明在星系从来不讲武德，见面就干架"
      ],
      "戈故": [
        "戈故的节奏看着慢悠悠的，其实刀刀见血",
        "这步棋好轻灵啊，不愧是戈故"
      ],
      "何源桓": [
        "源桓怎么天天泡在星系拉人杀快棋啊哈哈哈",
        "这攻杀气势太足了，年轻人精力真好"
      ],
      "于者辽": [
        "于者辽下网棋也这么认真，每步都算好深",
        "00后内战！这盘含金量不低啊"
      ],
      "秦惟礼": [
        "小秦又来打快棋了，这手速真快",
        "这波转换看着好爽，双方都不肯退让"
      ],
      "柏笃": [
        "柏笃这大局观是真的舒服，看着不紧不慢的",
        "这步冷静，夜航船一贯的作风"
      ]
    }
  };

  // ====== 正式赛场文字播报库（专供 formalMatch，避免混入星系网棋弹幕） ======
  const FORMAL_COMMENTARY = {
    opening: [
      "赛场播报：双方落子沉稳，布局阶段各取实地与外势。",
      "赛场播报：开局步调紧凑，{{player}}执黑率先抢占大场。",
      "赛场播报：对局室气氛安静，双方在角部定型后展开全局配置。",
      "赛场播报：前几十手行棋流畅，双方在用时与局面上均势相持。",
      "赛场播报：双方在边路试探应手，中盘战斗一触即发。"
    ],
    mid: [
      "棋局进程：局面进入官子决胜阶段，关键一手将直接左右目数。",
      "棋局进程：棋盘上所剩大场不多，此刻的次序与计算尤为关键。",
      "棋局进程：收官阶段暗流涌动，细微的先手便宜都可能决定胜负。",
      "棋局进程：对局室只听见落子与计时钟声，迎来本局紧要关头。"
    ],
    lead: [
      "局势评述：黑棋目数逐渐明朗，只要稳健收束即可锁定优势。",
      "局势评述：{{player}}的控盘节奏非常扎实，白方难以找到逆转契机。",
      "局势评述：黑棋全局厚实无懈可击，胜率已明显向黑方倾斜。"
    ],
    behind: [
      "局势评述：黑棋实地略显吃紧，需要在后续官子中拼抢先手。",
      "局势评述：白棋近期应对精准，{{player}}正寻找局部收官的逆转机会。",
      "局势评述：局面处于下风，但官子尚有微细变化，仍未到定论之时。"
    ],
    close: [
      "局势评述：半目胜负的细棋格局，每一步官子价值都必须精确核算。",
      "局势评述：双方目数咬得极紧，现场观战棋手也在低声推演收官次序。",
      "局势评述：胜率胶着不下，本局很可能要拼到最后单官。"
    ],
    gradeA: [
      "棋评：敏锐的一手！精准抓住局部急所，黑棋形势明显好转。",
      "棋评：冷静而犀利的官子手筋，白方应对颇感棘手。",
      "棋评：这一步价值极大，既抢到实地又保留了后续先手味道。"
    ],
    gradeB: [
      "棋评：稳健本手，先把自身补厚，将比赛拖入扎实的官子较量。",
      "棋评：步调沉稳，不给对手制造乱战的机会，是职业棋手的标准判断。",
      "棋评：中规中矩的稳着，牢牢守住既有目数。"
    ],
    gradeC: [
      "棋评：此手略显急躁，局部留下些许味道，白方立刻抓住机会反击。",
      "棋评：次序上稍有亏损，官子目数被对方扳回一城。",
      "棋评：选择略微保守，让白棋抢到了更舒展的收官步调。"
    ]
  };

  let activeCleanup = null;
  let audioCtx = null;
  let muted = false;

  function playStoneSound(isCapture){
    if(muted || (api.sfx && api.sfx.isMuted && api.sfx.isMuted())) return;
    if(api.sfx && api.sfx.play){
      api.sfx.play(isCapture ? "stone" : "pieceMove", isCapture ? 0.68 : 0.50);
      return;
    }
    try{
      const AC = root.AudioContext || root.webkitAudioContext;
      if(!AC) return;
      audioCtx = audioCtx || new AC();
      if(audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(isCapture ? 920 : 660 + Math.random()*90, now);
      osc.frequency.exponentialRampToValueAtTime(155, now + 0.042);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.052);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(now); osc.stop(now + 0.056);
    }catch(_){}
  }

  function gtpToXY(gtp){
    if(!gtp || gtp === "pass") return null;
    const x = COLS.indexOf(gtp[0].toUpperCase());
    const row = parseInt(gtp.slice(1), 10);
    if(x < 0 || !row || row < 1 || row > N) return null;
    return { x, y: N - row };
  }

  function pickGame(oppName, state){
    // 星系网棋只抽轻快对局（prefix < 100），180+ 手超长满局专供正式比赛
    const trees = api.foxKatagoTrees;
    if(trees && Array.isArray(trees.games) && trees.games.length >= 40){
      const shortGames = trees.games.filter(g => !Array.isArray(g.prefix) || g.prefix.length < 100);
      const basePool = shortGames.length ? shortGames : trees.games;
      const pool = basePool.filter(g => g.npc === oppName);
      const list = pool.length ? pool : basePool;
      const used = (state && state.foxUsedGameIds) || [];
      const fresh = list.filter(g => !used.includes(g.id));
      const pickFrom = fresh.length ? fresh : list;
      const chosen = pickFrom[Math.floor(Math.random() * pickFrom.length)];
      if(state){
        const cap = basePool.length;
        state.foxUsedGameIds = (used.length >= cap ? [] : used.slice(-(cap - 1))).concat(chosen.id);
      }
      return chosen;
    }
    const bank = api.foxKatagoGames;
    if(!bank || !bank.games || !bank.games.length) return null;
    const style = (bank.styleByNpc && bank.styleByNpc[oppName]) || "aggressive";
    const pool = bank.games.filter(g => g.style === style);
    const list = pool.length ? pool : bank.games;
    const used = (state && state.foxUsedGameIds) || [];
    const fresh = list.filter(g => !used.includes(g.id));
    const pickFrom = fresh.length ? fresh : list;
    const idx = Math.floor(Math.random() * pickFrom.length);
    const chosen = pickFrom[idx];
    if(state){
      state.foxUsedGameIds = (used.length >= bank.games.length ? [] : used.slice(-16)).concat(chosen.id);
    }
    return chosen;
  }

  function pickSpectator(id){
    const trees = api.foxKatagoTrees, bank = api.foxKatagoGames;
    if(!trees || !Array.isArray(trees.spectator) || !bank || !Array.isArray(bank.games)) return null;
    const meta = trees.spectator.find(x => x.id === id);
    if(!meta) return null;
    const base = bank.games.find(g => g.id === meta.gameId);
    if(!base) return null;
    return Object.assign({}, base, {
      spectate: true,
      black: meta.black, white: meta.white,
      winner: meta.winner, winnerColor: meta.winnerColor,
      result: meta.result, h2h: meta.h2h, title: meta.title
    });
  }

  function pickOne(arr){
    return arr && arr.length ? arr[Math.floor(Math.random() * arr.length)] : "";
  }

  function describeMoveRegion(gtp){
    const pt = gtpToXY(gtp);
    if(!pt) return "全局要点";
    const h = pt.x <= 5 ? "左" : pt.x >= 13 ? "右" : "中";
    const v = pt.y <= 5 ? "上" : pt.y >= 13 ? "下" : "腹";
    if(h === "中" && v === "腹") return "中腹消长";
    if(h === "中") return (v === "上" ? "上边" : "下边") + "要点";
    if(v === "腹") return (h === "左" ? "左边" : "右边") + "急所";
    return h + v + "角部";
  }

  let activeFormal = false;

  function isFormalActive(){
    return activeFormal;
  }

  function unmount(force){
    if(activeFormal && !force) return;
    if(typeof activeCleanup === "function"){
      try{ activeCleanup(); }catch(_){}
      activeCleanup = null;
    }
    if(force) activeFormal = false;
  }

  function esc(s){
    return String(s == null ? "" : s).replace(/[&<>"']/g, m => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[m]));
  }

  function markup(opts){
    const oppName = esc(opts.oppName || "对手");
    const oppHandle = esc(opts.oppHandle || opts.oppName || "对手");
    const playerName = esc(opts.playerName || "林橘");
    const playerHandle = esc(opts.playerHandle || "");
    const spectators = Number(opts.spectators || 6800);
    const styleLabel = esc(opts.styleLabel || "职业快棋");
    const gameTitle = esc(opts.gameTitle || "19路标准对局");
    const spectate = !!opts.spectate;
    const formalMatch = !!opts.formalMatch;
    return `
      <section class="fox-board-shell card${formalMatch ? " formal-match-shell" : ""}" id="foxBoardShell">
        <div class="fox-b-top">
          <div class="fox-b-title">
            ${formalMatch ? `<span class="fox-b-badge">🏆 正式赛场 · 19路满局</span>` : (spectate ? "" : `<span class="fox-b-badge">19路真棋盘 · ${styleLabel}</span>`)}
            <strong>${gameTitle}</strong>
          </div>
          <div class="fox-b-tools">
            ${formalMatch ? `<span class="fox-b-watch" id="foxWatchPill">⏳ 正式对局计时</span>` : `<span class="fox-b-watch" id="foxWatchPill">👀 围观 ${spectators.toLocaleString()} 人</span>`}
            <button type="button" class="fox-b-mini" id="foxMuteBtn">${muted ? "🔇 静音" : "🔊 落子声"}</button>
          </div>
        </div>

        <div class="fox-b-players">
          <div class="fox-b-side">
            <i class="fox-stone-dot black"></i>
            <div><b>${spectate && playerHandle ? playerHandle : playerName}（执黑）</b><small>${formalMatch ? "正式参赛" : (spectate ? (playerHandle ? playerName + " · 观战" : "") : "你的主场")}</small></div>
          </div>
          <span class="fox-b-vs">VS</span>
          <div class="fox-b-side right">
            <div><b>${formalMatch ? oppName : oppHandle}（执白）</b><small>${formalMatch ? "本轮对手" : (spectate ? oppName + " · 观战" : oppName)}</small></div>
            <i class="fox-stone-dot white"></i>
          </div>
        </div>

        <div class="fox-b-winwrap">
          <div class="fox-b-winhead">
            <span id="foxWrB">黑方胜率 50%</span>
            <span id="foxMoveNum">第 0 手</span>
            <span id="foxWrW">白方胜率 50%</span>
          </div>
          <div class="fox-b-winbar"><div class="fox-b-winfill" id="foxWrFill" style="width:50%"></div></div>
        </div>

        <div class="fox-b-grid">
          <div class="fox-b-stage">
            <canvas id="foxGoCanvas" width="760" height="760"></canvas>
            <div class="fox-b-danmaku" id="foxDanmakuLayer"></div>
          </div>
          <aside class="fox-b-panel">
            <div class="fox-b-card">
              <h4 id="foxPhaseTitle">${formalMatch ? "♟️ 对局进行中" : "♟️ 布局演播中…"}</h4>
              <p id="foxPhaseDesc">${formalMatch ? "布局与中盘演播中，即将进入关键官子。" : (spectate ? "正在自动演播这盘 19 路对局，落子与提子都会依次呈现。" : "正在重现本局 19 路开局与中盘攻防，马上进入关键胜负手。")}</p>
              <div class="fox-b-actions" id="foxChoiceArea">
                ${formalMatch ? "" : `<button type="button" class="secondary-button wide" id="foxSkipBtn">${spectate ? "⏩ 跳过演示，直达终局" : "⏩ 跳过演示，直达胜负手"}</button>`}
              </div>
            </div>
            <div class="fox-b-card fox-b-logcard">
              <h5>${formalMatch ? "📋 赛场棋局播报" : "💬 对局室实时弹幕"}</h5>
              <div class="fox-b-log" id="foxChatLog"></div>
            </div>
          </aside>
        </div>
      </section>
    `;
  }

  function mount(opts){
    const formalMatch = !!opts.formalMatch;
    if(!formalMatch && activeFormal) return;
    unmount(formalMatch);
    const scope = opts.container || document;
    const byId = id => (scope && scope.querySelector ? scope.querySelector("#" + id) : null) || document.getElementById(id);
    const shell = byId("foxBoardShell");
    const canvas = byId("foxGoCanvas");
    if(!shell || !canvas) return;
    if(formalMatch) activeFormal = true;
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const PAD = 42;
    const CELL = (W - PAD * 2) / (N - 1);

    const gData = opts.gameData;
    const state = opts.state;
    const oppName = opts.oppName || "对手";
    const playerNameFull = (state && state.name) || opts.playerName || "林橘";
    const nick = (state && state.nickname) || (playerNameFull === "林橘" ? "静静" : playerNameFull);
    const defaultFill = s => String(s == null ? "" : s)
      .replace(/\{\{player\}\}/g, playerNameFull)
      .replace(/\{\{playerShort\}\}/g, nick);
    const fill = typeof opts.fill === "function" ? (s => defaultFill(opts.fill(s))) : defaultFill;
    const isJingjing = nick === "静静";
    const dmBank = formalMatch ? FORMAL_COMMENTARY : DANMAKU;

    let board = Array.from({length: N}, () => Array(N).fill(0));
    let lastMove = null;
    let moveCount = 0;
    let captureFX = [];
    let candidates = []; // [{label:'A'|'B'|'C', grade:'A'|'B'|'C', move, x, y, wr, pv, hint}]
    let hoverPt = null;
    let timers = [];
    let rafId = 0;
    let destroyed = false;
    let stage = "opening"; // opening | choosing | followup | done
    let currentNodeId = null;
    const spectate = !!opts.spectate;
    const isTree = !!(gData && gData.nodes && gData.prefix);
    const openingMoves = isTree ? gData.prefix.map(m => Array.isArray(m) ? m[1] : m) : (gData.moves || []);

    function addTimer(fn, ms){
      const id = setTimeout(() => {
        timers = timers.filter(t => t !== id);
        if(!destroyed) fn();
      }, ms);
      timers.push(id);
      return id;
    }

    function clearTimers(){
      timers.forEach(clearTimeout);
      timers = [];
    }

    function neighbors(x, y){
      const res = [];
      if(x > 0) res.push([x - 1, y]);
      if(x < N - 1) res.push([x + 1, y]);
      if(y > 0) res.push([x, y - 1]);
      if(y < N - 1) res.push([x, y + 1]);
      return res;
    }

    function getGroup(x, y){
      const c = board[y][x];
      const vis = new Set([x + "," + y]);
      const stones = [[x, y]];
      const libs = new Set();
      let head = 0;
      while(head < stones.length){
        const [cx, cy] = stones[head++];
        for(const [nx, ny] of neighbors(cx, cy)){
          if(board[ny][nx] === 0) libs.add(nx + "," + ny);
          else if(board[ny][nx] === c && !vis.has(nx + "," + ny)){
            vis.add(nx + "," + ny);
            stones.push([nx, ny]);
          }
        }
      }
      return { stones, libs: libs.size };
    }

    function placeGtp(gtp, color, silent){
      const pt = gtpToXY(gtp);
      if(!pt) return false;
      const { x, y } = pt;
      if(board[y][x] !== 0) return false;
      board[y][x] = color;
      const opp = color === 1 ? 2 : 1;
      let captured = 0;
      for(const [nx, ny] of neighbors(x, y)){
        if(board[ny][nx] === opp){
          const g = getGroup(nx, ny);
          if(g.libs === 0){
            g.stones.forEach(([sx, sy]) => {
              board[sy][sx] = 0;
              if(!silent) captureFX.push({ x: sx, y: sy, color: opp, alpha: 1 });
              captured++;
            });
          }
        }
      }
      if(getGroup(x, y).libs === 0){
        board[y][x] = 0;
        return false;
      }
      lastMove = { x, y, color };
      moveCount++;
      const elNum = byId("foxMoveNum");
      if(elNum) elNum.textContent = `第 ${moveCount} 手`;
      if(!silent) playStoneSound(captured > 0);
      return true;
    }

    function setWinrate(wrBlack){
      const b = Math.max(5, Math.min(95, Math.round(wrBlack)));
      const elB = byId("foxWrB");
      const elW = byId("foxWrW");
      const elFill = byId("foxWrFill");
      if(elB) elB.textContent = `黑方胜率 ${b}%`;
      if(elW) elW.textContent = `白方胜率 ${100 - b}%`;
      if(elFill) elFill.style.width = b + "%";
    }

    function shootDanmaku(rawText, hot){
      if(destroyed || !rawText) return;
      const text = fill(rawText);
      const layer = byId("foxDanmakuLayer");
      if(layer && !formalMatch){
        const div = document.createElement("div");
        div.className = "fox-dm" + (hot ? " hot" : "");
        div.textContent = text;
        div.style.top = (8 + Math.floor(Math.random() * 68)) + "%";
        layer.appendChild(div);
        addTimer(() => div.remove(), 6000);
      }
      const log = byId("foxChatLog");
      if(log){
        const item = document.createElement("div");
        item.className = "fox-log-item" + (hot ? " hot" : "");
        item.textContent = text;
        log.appendChild(item);
        while(log.children.length > 18) log.removeChild(log.firstChild);
        log.scrollTop = log.scrollHeight;
      }
    }

    function npcDanmakuPool(){
      const list = (DANMAKU.npc[oppName] || []).slice();
      return list;
    }

    function drawStone(x, y, color, alpha){
      const cx = PAD + x * CELL, cy = PAD + y * CELL, R = CELL * 0.46;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(cx + 1.8, cy + 2.4, R, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(25, 16, 6, 0.34)";
      ctx.fill();
      const g = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.08, cx, cy, R);
      if(color === 1){
        g.addColorStop(0, "#5c6468");
        g.addColorStop(0.36, "#222629");
        g.addColorStop(1, "#090b0c");
      }else{
        g.addColorStop(0, "#ffffff");
        g.addColorStop(0.68, "#f0ece2");
        g.addColorStop(1, "#cbc4b5");
      }
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.restore();
    }

    function draw(){
      if(destroyed) return;
      const grad = ctx.createLinearGradient(0, 0, W, W);
      grad.addColorStop(0, "#e9c585");
      grad.addColorStop(0.5, "#dfa95c");
      grad.addColorStop(1, "#cf9547");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, W);

      // 细腻榧木纹
      ctx.strokeStyle = "rgba(120, 72, 20, 0.055)";
      ctx.lineWidth = 1.6;
      for(let i = 0; i < 40; i++){
        const y = (i / 40) * W;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(W * 0.3, y + Math.sin(i) * 6, W * 0.7, y - Math.cos(i) * 6, W, y);
        ctx.stroke();
      }

      // 19 路网格
      ctx.strokeStyle = "rgba(44, 28, 12, 0.80)";
      ctx.lineWidth = 1.15;
      for(let i = 0; i < N; i++){
        const p = PAD + i * CELL;
        ctx.beginPath(); ctx.moveTo(PAD, p); ctx.lineTo(W - PAD, p); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(p, PAD); ctx.lineTo(p, W - PAD); ctx.stroke();
      }
      ctx.lineWidth = 2.1;
      ctx.strokeRect(PAD, PAD, W - PAD * 2, W - PAD * 2);

      // 标准 19 路 9 星位
      ctx.fillStyle = "#2c1c0c";
      for(const sx of [3, 9, 15]){
        for(const sy of [3, 9, 15]){
          ctx.beginPath();
          ctx.arc(PAD + sx * CELL, PAD + sy * CELL, 3.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 坐标
      ctx.fillStyle = "rgba(64, 42, 18, 0.68)";
      ctx.font = "600 12px system-ui, sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      for(let i = 0; i < N; i++){
        const p = PAD + i * CELL;
        ctx.fillText(COLS[i], p, PAD - 20);
        ctx.fillText(String(N - i), PAD - 22, p);
      }

      // 棋子
      for(let y = 0; y < N; y++){
        for(let x = 0; x < N; x++){
          if(board[y][x]) drawStone(x, y, board[y][x], 1);
        }
      }

      // 提子淡出
      if(captureFX.length){
        captureFX.forEach(fx => {
          drawStone(fx.x, fx.y, fx.color, fx.alpha);
          fx.alpha -= 0.09;
        });
        captureFX = captureFX.filter(fx => fx.alpha > 0);
        if(captureFX.length) rafId = requestAnimationFrame(draw);
      }

      // 最后一手红点
      const R = CELL * 0.46;
      if(lastMove){
        const cx = PAD + lastMove.x * CELL, cy = PAD + lastMove.y * CELL;
        ctx.beginPath();
        ctx.arc(cx, cy, R * 0.30, 0, Math.PI * 2);
        ctx.fillStyle = lastMove.color === 1 ? "#ff6b57" : "#d93829";
        ctx.fill();
      }

      // 关键一手 A / B / C 高亮选点
      if(candidates.length){
        candidates.forEach(c => {
          const cx = PAD + c.x * CELL, cy = PAD + c.y * CELL;
          const isHover = hoverPt && hoverPt.x === c.x && hoverPt.y === c.y;
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, R * (isHover ? 1.18 : 0.98), 0, Math.PI * 2);
          ctx.fillStyle = isHover ? "rgba(36, 99, 70, 0.96)" : "rgba(36, 99, 70, 0.80)";
          ctx.fill();
          ctx.lineWidth = 2.6;
          ctx.strokeStyle = "#fff";
          ctx.stroke();
          ctx.fillStyle = "#fff";
          ctx.font = "800 17px system-ui, sans-serif";
          ctx.textAlign = "center"; ctx.textBaseline = "middle";
          ctx.fillText(c.label, cx, cy + 0.5);
          ctx.restore();
        });
      }
    }

    function finishSpectate(){
      stage = "done";
      clearTimers();
      const black = opts.blackName || gData.black || "黑方", white = opts.whiteName || gData.white || "白方";
      const winnerColor = opts.winnerColor || gData.winnerColor || "black";
      const wonForBlack = winnerColor === "black";
      const result = gData.result || (wonForBlack ? "黑中盘胜" : "白中盘胜");
      setWinrate(wonForBlack ? 88 : 12);
      const tEl = byId("foxPhaseTitle");
      const dEl = byId("foxPhaseDesc");
      const area = byId("foxChoiceArea");
      if(tEl) tEl.textContent = wonForBlack ? `🏆 终局 · 黑方 ${result.replace(/^黑/, "")}` : `🏆 终局 · 白方 ${result.replace(/^白/, "")}`;
      if(api.sfx) api.sfx.play("success", 0.4);
      if(dEl) dEl.textContent = `观战结束：${black}（黑） vs ${white}（白） · ${result}。本局结果取自历史交手先验。`;
      if(area){
        area.innerHTML = `<button type="button" class="primary-button wide" id="foxSpectateFinishBtn">收起棋盘 · 返回星系</button>`;
        const fin = byId("foxSpectateFinishBtn");
        if(fin) fin.onclick = () => {
          unmount();
          if(typeof opts.onFinish === "function") opts.onFinish({ won: wonForBlack, margin: "中盘胜", spectate: true, result });
        };
      }
    }

    function enterDecisionPhase(nodeId){
      clearTimers();
      stage = "choosing";
      const node = isTree ? (gData.nodes[nodeId || "root"] || gData.nodes.root) : null;
      const choices = isTree ? node.choices : gData.choices;
      const keyWr = isTree ? node.keyWr : gData.keyWr;
      const level = isTree ? Number(node.level) || 1 : 1;
      currentNodeId = isTree ? (nodeId || "root") : null;
      setWinrate(keyWr || 50);

      // 随机打乱 A/B/C 在棋盘上的显示标签，避免玩家永远盲点 A
      const raw = [
        { grade: "A", data: choices.A, tag: "局部锐利强手" },
        { grade: "B", data: choices.B, tag: "厚实均衡步调" },
        { grade: "C", data: choices.C, tag: "脱先变招试探" }
      ];
      for(let i = raw.length - 1; i > 0; i--){
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = raw[i]; raw[i] = raw[j]; raw[j] = tmp;
      }
      const labels = ["A", "B", "C"];
      candidates = raw.map((item, idx) => {
        const pt = gtpToXY(item.data.move) || { x: 9, y: 9 };
        return {
          label: labels[idx],
          grade: item.grade,
          move: item.data.move,
          x: pt.x,
          y: pt.y,
          wr: item.data.wr,
          pv: item.data.pv || [],
          next: item.data.next || null,
          finalWon: item.data.finalWon,
          region: describeMoveRegion(item.data.move)
        };
      });

      const tEl = byId("foxPhaseTitle");
      const dEl = byId("foxPhaseDesc");
      const area = byId("foxChoiceArea");
      if(tEl) tEl.textContent = isTree ? `轮到你落子（${level}/3）` : "轮到你落子";
      if(api.sfx) api.sfx.play("shine", 0.32);
      if(dEl) dEl.textContent = "选择棋盘上的 A / B / C 落子。";
      if(area){
        area.innerHTML = candidates.map(c =>
          `<button type="button" class="fox-choice-btn" data-fox-pick="${c.label}"><b>选点 ${c.label} · ${c.move}</b><small>${c.region}</small></button>`
        ).join("");
        area.querySelectorAll("[data-fox-pick]").forEach(btn => {
          btn.onclick = () => {
            const found = candidates.find(x => x.label === btn.dataset.foxPick);
            if(found) pickCandidate(found);
          };
        });
      }
      shootDanmaku(pickOne(dmBank.mid), false);
      draw();
    }

    function pickCandidate(c){
      if(stage !== "choosing") return;
      stage = "followup";
      candidates = [];
      hoverPt = null;
      placeGtp(c.move, 1, false);
      setWinrate(c.wr);
      draw();

      const tEl = byId("foxPhaseTitle");
      const dEl = byId("foxPhaseDesc");
      const area = byId("foxChoiceArea");
      const gradeMeta = c.grade === "A"
        ? { title: "✨ 妙手！正中全局急所", desc: "这手棋精准卡在对方最难受的要点上，胜率明显上扬！正在演绎后续正统攻防…", pool: dmBank.gradeA, hot: true }
        : c.grade === "B"
        ? { title: "👍 稳健！典型的均衡控盘", desc: "先走厚自身、不给对方乱战借力的机会，局势稳步推进中…", pool: dmBank.gradeB, hot: false }
        : { title: "💦 稍显冒进，对手抓住机会反击", desc: "这步棋留下了一点味道，对手立刻展开反扑，快看后续攻防…", pool: dmBank.gradeC, hot: true };

      if(tEl) tEl.textContent = gradeMeta.title;
      if(dEl) dEl.textContent = gradeMeta.desc;
      if(area) area.innerHTML = `<div class="fox-b-playing-hint">正在演绎后续 ${c.pv.length} 手攻防变化…</div>`;
      shootDanmaku(pickOne(gradeMeta.pool), gradeMeta.hot);

      // 依次落子演绎 KataGo 算出的 5 手真实 PV（白->黑->白->黑->白）
      let delay = 420;
      c.pv.forEach((mv, idx) => {
        const color = idx % 2 === 0 ? 2 : 1;
        addTimer(() => {
          placeGtp(mv, color, false);
          draw();
          if(idx === 2){
            const moodPool = c.wr >= 60 ? dmBank.lead : c.wr <= 42 ? dmBank.behind : dmBank.close;
            shootDanmaku(pickOne(moodPool), false);
          }
        }, delay);
        delay += 380;
      });

      const nextNode = c.next || null;
      addTimer(() => {
        if(isTree && nextNode) enterDecisionPhase(nextNode);
        else finishBoard(c);
      }, delay + 320);
    }

    function finishBoard(c){
      stage = "done";
      // 结合基础实力胜负与玩家中盘选点修正；真分支树按叶子胜率直接定胜负
      let won = (c.finalWon != null) ? !!c.finalWon : !!opts.baseWon;
      if(c.finalWon == null){
        if(c.grade === "A" && !won && Math.random() < 0.55) won = true;
        if(c.grade === "C" && won && Math.random() < 0.45) won = false;
      }
      const margins = won
        ? (c.grade === "A" ? ["中盘胜", "3目半胜", "2目半胜"] : ["半目胜", "1目半胜", "2目半胜"])
        : (c.grade === "C" ? ["中盘负", "3目半负", "2目半负"] : ["半目负", "1目半负", "中盘负"]);
      const rawMargin = opts.baseMargin && won === !!opts.baseWon ? opts.baseMargin : pickOne(margins);
      const margin = /[胜负]/.test(rawMargin) ? rawMargin : `${rawMargin}${won ? "胜" : "负"}`;
      setWinrate(won ? Math.max(76, c.wr + 18) : Math.min(24, c.wr - 18));

      const tEl = byId("foxPhaseTitle");
      const dEl = byId("foxPhaseDesc");
      const area = byId("foxChoiceArea");
      if(tEl) tEl.textContent = formalMatch
        ? (won ? `🏆 终局 · 关键官子发挥出色` : `📌 终局 · 官子激战落定`)
        : (won ? `🏆 终局 · 你执黑 ${margin}` : `📌 终局 · 你执黑 ${margin}`);
      if(won && api.sfx) api.sfx.play("success", 0.42);
      const scoreBonus = won ? (c.grade === "A" ? 0.18 : 0.10) : (c.grade === "C" ? -0.02 : 0.04);
      if(dEl) dEl.textContent = formalMatch
        ? `本局已收官至第 ${moveCount} 手！你的 3 手关键官子决断将直接影响本场正式比赛的最终胜负。`
        : `对阵 ${opts.oppHandle || oppName}（${oppName}）的 19 路网棋已分出胜负，本次切磋让你积累了实战手感。`;
      if(area){
        area.innerHTML = `<button type="button" class="primary-button wide" id="foxFinishBtn">${formalMatch ? "收官落定 · 查看正式赛况简报" : "收起棋盘 · 结束对局"}</button>`;
        const fin = byId("foxFinishBtn");
        if(fin) fin.onclick = () => {
          unmount(true);
          if(typeof opts.onFinish === "function") opts.onFinish({ won, margin, grade: c.grade, scoreBonus });
        };
      }
    }

    // 绑定画布鼠标悬浮与点击选点
    function eventToBoardXY(e){
      const rect = canvas.getBoundingClientRect();
      const px = (e.clientX - rect.left) * (W / rect.width);
      const py = (e.clientY - rect.top) * (W / rect.height);
      const x = Math.round((px - PAD) / CELL);
      const y = Math.round((py - PAD) / CELL);
      if(x < 0 || x >= N || y < 0 || y >= N) return null;
      return { x, y };
    }

    canvas.onmousemove = (e) => {
      if(stage !== "choosing") return;
      const pt = eventToBoardXY(e);
      hoverPt = pt;
      const hit = pt && candidates.find(c => c.x === pt.x && c.y === pt.y);
      canvas.style.cursor = hit ? "pointer" : "default";
      draw();
    };
    canvas.onmouseleave = () => {
      if(hoverPt){ hoverPt = null; draw(); }
    };
    canvas.onclick = (e) => {
      if(stage !== "choosing") return;
      const rect = canvas.getBoundingClientRect();
      const px = (e.clientX - rect.left) * (W / rect.width);
      const py = (e.clientY - rect.top) * (W / rect.height);
      const maxDist = CELL * 0.62;
      let hit = null, bestD = Infinity;
      candidates.forEach(c => {
        const cx = PAD + c.x * CELL, cy = PAD + c.y * CELL;
        const d = Math.hypot(px - cx, py - cy);
        if(d <= maxDist && d < bestD){ bestD = d; hit = c; }
      });
      if(hit) pickCandidate(hit);
    };

    const muteBtn = byId("foxMuteBtn");
    if(muteBtn){
      muteBtn.onclick = () => {
        muted = !muted;
        muteBtn.textContent = muted ? "🔇 静音" : "🔊 落子声";
      };
    }

    const skipBtn = byId("foxSkipBtn");
    if(skipBtn){
      skipBtn.onclick = () => {
        if(stage !== "opening") return;
        clearTimers();
        for(let i = moveCount; i < openingMoves.length; i++){
          placeGtp(openingMoves[i], i % 2 === 0 ? 1 : 2, true);
        }
        draw();
        if(spectate) finishSpectate();
        else if(isTree) enterDecisionPhase("root");
        else enterDecisionPhase();
      };
    }

    // 启动开局 + 中盘快进演播
    draw();
    const npcPool = formalMatch ? [] : npcDanmakuPool();
    addTimer(() => shootDanmaku(pickOne(dmBank.opening), false), 220);
    if(npcPool.length) addTimer(() => shootDanmaku(pickOne(npcPool), false), 1550);

    let stepIdx = 0;
    const stepDelay = openingMoves.length >= 100 ? 46 : openingMoves.length >= 40 ? 75 : 105;
    function playNextOpening(){
      if(destroyed || stage !== "opening") return;
      if(stepIdx >= openingMoves.length){
        if(spectate) finishSpectate();
        else if(isTree) enterDecisionPhase("root");
        else enterDecisionPhase();
        return;
      }
      const color = stepIdx % 2 === 0 ? 1 : 2;
      const silentStep = openingMoves.length >= 100 && (stepIdx % 2 === 1);
      placeGtp(openingMoves[stepIdx], color, silentStep);
      if(gData.wr && gData.wr[stepIdx] != null) setWinrate(gData.wr[stepIdx]);
      draw();
      if(stepIdx === Math.floor(openingMoves.length * 0.65)){
        shootDanmaku(pickOne(dmBank.opening), false);
      }
      stepIdx++;
      addTimer(playNextOpening, stepDelay);
    }
    addTimer(playNextOpening, 180);

    activeCleanup = () => {
      destroyed = true;
      clearTimers();
      if(rafId) cancelAnimationFrame(rafId);
      canvas.onmousemove = null;
      canvas.onmouseleave = null;
      canvas.onclick = null;
    };
  }

  function pickLongMatchGame(state){
    const bank = api.foxKatagoTrees && Array.isArray(api.foxKatagoTrees.games) ? api.foxKatagoTrees.games : [];
    const longPool = bank.filter(g => Array.isArray(g.prefix) && g.prefix.length >= 100);
    const pool = longPool.length ? longPool : bank;
    if(!pool.length) return null;
    const used = state ? (state.usedMatchGames = Array.isArray(state.usedMatchGames) ? state.usedMatchGames : []) : [];
    let avail = pool.filter(g => !used.includes(g.id));
    if(!avail.length){ if(state) state.usedMatchGames = []; avail = pool; }
    const picked = avail[Math.floor(Math.random() * avail.length)];
    if(state && picked) state.usedMatchGames.push(picked.id);
    return picked;
  }

  api.foxBoard = { pickGame, pickLongMatchGame, pickSpectator, markup, mount, unmount, isFormalActive };
})(window);
