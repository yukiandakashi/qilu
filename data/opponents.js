(function (root) {
  "use strict";
  const api = root.QiluRPG = root.QiluRPG || {};
  const stylePresets = [
    { name: "厚实稳健", axes: { influence: 50, combat: 45, solidity: 70, complexity: 45, initiative: 40 } },
    { name: "均衡灵活", axes: { influence: 50, combat: 50, solidity: 50, complexity: 50, initiative: 50 } },
    { name: "擅长攻杀", axes: { influence: 50, combat: 80, solidity: 50, complexity: 70, initiative: 65 } },
    { name: "布局细腻", axes: { influence: 40, combat: 50, solidity: 55, complexity: 35, initiative: 45 } },
    { name: "快棋敏锐", axes: { influence: 50, combat: 55, solidity: 40, complexity: 55, initiative: 70 } }
  ];
  const tierAnchors = [
    { year: 2015, S: [2589, 2663], A: [2490, 2588], B: [2358, 2489], C: [2248, 2357], D: [2160, 2247] },
    { year: 2018, S: [2680, 2700], A: [2580, 2680], B: [2480, 2580], C: [2360, 2480], D: [2240, 2359] },
    { year: 2021, S: [2636, 2754], A: [2550, 2635], B: [2450, 2549], C: [2350, 2449], D: [2240, 2349] }
  ];
  const stages = {
    2015:{regular:[2180,2350],peer:[2350,2489],strong:[2490,2663]},
    2016:{regular:[2210,2380],peer:[2380,2520],strong:[2520,2680]},
    2017:{regular:[2240,2420],peer:[2420,2550],strong:[2550,2690]},
    2018:{regular:[2280,2460],peer:[2460,2580],strong:[2580,2700]},
    2019:{regular:[2300,2480],peer:[2480,2600],strong:[2600,2720]},
    2020:{regular:[2320,2490],peer:[2490,2620],strong:[2620,2740]},
    2021:{regular:[2330,2500],peer:[2500,2635],strong:[2635,2754]},
    2022:{regular:[2330,2500],peer:[2500,2635],strong:[2635,2754]},
    2023:{regular:[2330,2500],peer:[2500,2635],strong:[2635,2754]},
    2024:{regular:[2330,2500],peer:[2500,2635],strong:[2635,2754]},
    2025:{regular:[2330,2500],peer:[2500,2635],strong:[2635,2754]}
  };
  function hashStr(str){
    let h = 2166136261 >>> 0;
    const s = String(str || "");
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }
  function parseMonthPos(dateStr){
    const m = String(dateStr || "2015-06-08").match(/^(\d{4})-(\d{2})(?:-(\d{2}))?/);
    const y = m ? Number(m[1]) : 2015;
    const mo = m ? Number(m[2]) : 6;
    const d = m && m[3] ? Number(m[3]) : 15;
    return y * 12 + (mo - 1) + (d - 1) / 30;
  }
  function npcProfileMap(){
    const map = Object.create(null);
    const list = api.npcProfiles && Array.isArray(api.npcProfiles.players) ? api.npcProfiles.players : [];
    for (const p of list) if (p && p.name) map[p.name] = p;
    return map;
  }
  function interpolatedNpcRating(profile, dateStr){
    const hist = profile && profile.history;
    if (!hist || typeof hist !== "object") return null;
    const pts = [];
    for (const ym of Object.keys(hist)) {
      const entry = hist[ym];
      if (!entry || !Number.isFinite(Number(entry.rating))) continue;
      const m = ym.match(/^(\d{4})-(\d{2})$/);
      if (!m) continue;
      pts.push({ pos: Number(m[1]) * 12 + (Number(m[2]) - 1) + 0.9, rating: Number(entry.rating) });
    }
    if (!pts.length) return null;
    pts.sort((a, b) => a.pos - b.pos);
    const target = parseMonthPos(dateStr);
    if (target <= pts[0].pos) return Math.round(pts[0].rating);
    if (target >= pts[pts.length - 1].pos) return Math.round(pts[pts.length - 1].rating);
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      if (target >= a.pos && target <= b.pos) {
        const t = (target - a.pos) / Math.max(0.001, b.pos - a.pos);
        return Math.round(a.rating + (b.rating - a.rating) * t);
      }
    }
    return Math.round(pts[pts.length - 1].rating);
  }
  function yearTierBands(dateStr){
    const m = String(dateStr || "2015-06-08").match(/^(\d{4})-(\d{2})/);
    const yf = m ? (Number(m[1]) + (Number(m[2]) - 1) / 12) : 2015.4;
    if (yf <= tierAnchors[0].year) return tierAnchors[0];
    const last = tierAnchors[tierAnchors.length - 1];
    if (yf >= last.year) return last;
    for (let i = 0; i < tierAnchors.length - 1; i++) {
      const a = tierAnchors[i], b = tierAnchors[i + 1];
      if (yf >= a.year && yf <= b.year) {
        const t = (yf - a.year) / (b.year - a.year);
        const out = { year: yf };
        for (const k of ["S", "A", "B", "C", "D"]) {
          out[k] = [
            Math.round(a[k][0] + (b[k][0] - a[k][0]) * t),
            Math.round(a[k][1] + (b[k][1] - a[k][1]) * t)
          ];
        }
        return out;
      }
    }
    return last;
  }
  function fixedStyleFor(idKey){
    const p = stylePresets[hashStr(idKey) % stylePresets.length];
    return { style: p.name, axes: Object.assign({}, p.axes) };
  }
  function tierForNonCore(idKey, dan){
    const h = hashStr(idKey);
    const u = (h % 1000) / 1000;
    const d = Math.max(1, Math.min(9, Number(dan) || 1));
    if (d >= 9) return u < 0.25 ? "S" : "A";
    if (d >= 7) return u < 0.45 ? "A" : "B";
    if (d >= 5) return u < 0.50 ? "B" : "C";
    if (d >= 3) return u < 0.55 ? "C" : "D";
    return "D";
  }
  function realTopRating(dateStr){
    const list = api.npcProfiles && Array.isArray(api.npcProfiles.players) ? api.npcProfiles.players : [];
    let top = Infinity;
    if (list.length) {
      let mx = 0;
      for (const p of list) {
        const r = interpolatedNpcRating(p, dateStr);
        if (r !== null && r > mx) mx = r;
      }
      if (mx > 0) top = mx;
    }
    return top;
  }
  function ratingForNonCore(idKey, dan, dateStr, stageMode, isPromotion){
    const bands = yearTierBands(dateStr);
    const tier = tierForNonCore(idKey, dan);
    const [lo, hi] = bands[tier] || bands.C;
    const frac = ((hashStr(idKey + "|r") % 1000) / 1000);
    let rating = Math.round(lo + (hi - lo) * frac);
    if (!isPromotion && stageMode === "qualifier") rating = Math.max(bands.D[0], rating - 25);
    return Math.min(bands.S[1], realTopRating(dateStr), rating);
  }
  function danForRating(rating){if(rating<2300)return rating<2240?1:2;if(rating<2400)return rating<2350?3:4;if(rating<2550)return rating<2500?5:6;if(rating<2650)return 7;if(rating<2700)return 8;return 9;}
  function pickOpponent(year,eventObjOrTitle,roundIdx,state){
    const y=Math.max(2015,Math.min(2025,Math.floor(Number(year)||2015))), stagesForYear=stages[y]||stages[2025];
    const dateStr=(state&&state.date)||`${y}-06-08`;
    const event=eventObjOrTitle&&typeof eventObjOrTitle==="object"?eventObjOrTitle:{title:String(eventObjOrTitle||""),pool:[]};
    const round=Math.max(0,Number(roundIdx)||0),rounds=Math.max(1,Number(event.rounds)||4),progress=round/Math.max(1,rounds-1);
    const ratingBand=progress<.34?stagesForYear.regular:progress<.67?stagesForYear.peer:stagesForYear.strong;
    const names=Array.isArray(event.pool)?event.pool:[],isLeague=event.tier==="league"||/围甲/.test(event.title||""),teammates=new Set(isLeague&&api.leagueRosters?api.leagueRosters.getTeammates(state.teamName,year):[]),excluded=n=>n===state.name||teammates.has(n);
    const isPromotion=event.kind==="升段赛"||event.tier==="promotion"||/升段赛/.test(event.title||"");
    const isDomesticOnly=event.tier==="domestic_major"||event.tier==="promotion"||event.tier==="women_domestic"||(/国内|全国|弈林|飞虹|清风|落星|潮湾|榆里|松风|陉城|升段赛/.test(event.title||"")&&!/世界/.test(event.title||"")&&!isLeague);
    const isWomenOnly=event.tier==="women_domestic"||event.tier==="world_women"||/女子|飞虹杯|青岚杯|素心杯/.test(event.title||"");
    const playersMap=api.danHistory&&api.danHistory.players||{};
    const coreMap=npcProfileMap();
    const matchesScope=n=>{
      if(n==="于者辽"&&dateStr<"2015-07-25")return false;
      const prof=coreMap[n];
      if(prof&&prof.proSince&&dateStr<prof.proSince)return false;
      const info=playersMap[n];
      if(!info)return false;
      if(isDomesticOnly&&info.country!=="CN")return false;
      if(isWomenOnly&&info.gender!=="F")return false;
      return true;
    };
    const playerRank=Math.max(1,Number(state.rank)||1);
    const used=state._eventOpponents&&state._eventOpponents.key===event.date+"|"+event.title?state._eventOpponents.names:[];
    let candidates=names.filter(n=>n&&!excluded(n)&&!used.includes(n)&&matchesScope(n));
    if(!candidates.length&&api.danHistory)candidates=Object.keys(playersMap).filter(n=>!excluded(n)&&!used.includes(n)&&matchesScope(n)&&api.danHistory.isActivePro(n,dateStr));
    const eligible=candidates.map(name=>({name,dan:api.danHistory?api.danHistory.getDan(name,dateStr):null})).filter(x=>x.dan!==null&&x.dan>0);

    function buildOpponent(rawName, exactDan, stageMode){
      const dLabel = api.danHistory ? api.danHistory.danText(exactDan) : (exactDan===1?"初段":exactDan===2?"二段":exactDan+"段");
      const pubName = /^pro_\d+$/.test(rawName) ? `职业${dLabel}棋手` : rawName;
      const prof = coreMap[rawName];
      if (prof) {
        const realRating = interpolatedNpcRating(prof, dateStr);
        return {
          name: pubName,
          dan: exactDan,
          level: exactDan,
          rating: realRating !== null ? realRating : ratingForNonCore(rawName, exactDan, dateStr, stageMode, isPromotion),
          style: prof.description || "均衡灵活",
          axes: Object.assign({}, prof.axes)
        };
      }
      const st = fixedStyleFor(rawName);
      return {
        name: pubName,
        dan: exactDan,
        level: exactDan,
        rating: ratingForNonCore(rawName, exactDan, dateStr, stageMode, isPromotion),
        style: st.style,
        axes: st.axes
      };
    }

    if(isPromotion){
      const promotionPool=eligible.filter(x=>x.dan>=1&&x.dan<=8&&Math.abs(x.dan-playerRank)<=1);
      const selected=promotionPool.length?promotionPool[Math.floor(Math.random()*promotionPool.length)]:null;
      if(selected){
        if(!state._eventOpponents||state._eventOpponents.key!==event.date+"|"+event.title)state._eventOpponents={key:event.date+"|"+event.title,names:[]};
        state._eventOpponents.names.push(selected.name);
        return buildOpponent(selected.name, selected.dan, "normal");
      }
      const dan=Math.max(1,Math.min(8,playerRank)),label=dan===1?"初段":dan===2?"二段":dan+"段";
      const fbKey=`promo_${y}_${round}_${dan}`;
      const st=fixedStyleFor(fbKey);
      return {name:`同组职业${label}棋手`,dan,level:dan,rating:ratingForNonCore(fbKey,dan,dateStr,"normal",true),style:st.style,axes:st.axes};
    }
    const stageMode=event._stage||"normal";
    const target=stageMode==="qualifier"?Math.min(6,Math.max(1,playerRank)+1+Math.floor(progress*2)):stageMode==="main"?Math.min(9,Math.max(5,playerRank+2)+Math.floor(progress*3)):(progress<.34?Math.min(6,Math.max(1,Number(state.rank)||1)+1):progress<.67?Math.min(8,Math.max(2,Number(state.rank)||1)+2):9);
    const pool=eligible.filter(x=>stageMode==="qualifier"?(x.dan>=1&&x.dan<=6&&x.dan>=target-2&&x.dan<=target+1):(x.dan>=target-1&&x.dan<=target+2));
    let picked;
    if(pool.length){picked=pool[Math.floor(Math.random()*pool.length)];}
    else if(eligible.length){const nearest=Math.min(...eligible.map(x=>Math.abs(x.dan-target))),close=eligible.filter(x=>Math.abs(x.dan-target)===nearest);picked=close[Math.floor(Math.random()*close.length)];}
    if(picked){
      if(!state._eventOpponents||state._eventOpponents.key!==event.date+"|"+event.title)state._eventOpponents={key:event.date+"|"+event.title,names:[]};
      state._eventOpponents.names.push(picked.name);
      const exact=api.danHistory.getDan(picked.name,dateStr);
      return buildOpponent(picked.name, exact, stageMode);
    }
    const [min,max]=ratingBand,firstRoundAdj=round===0&&!/世界|三辰|青霄杯|栖云|鸣鹤|玄素|幽兰/.test(event.title||"")?25:0;
    const bands=yearTierBands(dateStr);
    const rating=Math.min(bands.S[1],Math.round(min+Math.random()*(max-min)-firstRoundAdj)),dan=danForRating(rating);
    const fLabel = api.danHistory ? api.danHistory.danText(dan) : (dan===1?"初段":dan===2?"二段":dan+"段");
    const fbKey=`fallback_${y}_${event.title||""}_${round}`;
    const st=fixedStyleFor(fbKey);
    return {name:`职业${fLabel}棋手`,dan,level:dan,rating,style:st.style,axes:st.axes};
  }
  api.opponents={stages,pickOpponent,danForRating,interpolatedNpcRating,yearTierBands,fixedStyleFor};
})(typeof window!=="undefined"?window:globalThis);
