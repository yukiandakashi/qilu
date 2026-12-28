(function(root){
  "use strict";
  const api=root.QiluRPG=root.QiluRPG||{}, KEY="qilu-save-v2", DAY=86400000;
  const bands=[[30,.12],[50,.09],[70,.052],[80,.030],[90,.016],[95,.009],[100,.005]];
  const affinityStart={kejie:100,liao:22,lian:15,yang:15,tu:12,fan:10,mi:10,dang:10,li:8,ding:8};
  const PLUSH_CHARMS=[
    {id:"leopard",rarity:"ssr",weight:5,bonusM:5,name:"西装雪豹挂件",file:"CG与纪念/西装雪豹毛绒钥匙扣.webp",card:"CG与纪念/雪豹名片.webp",text:"电玩城抓娃娃机竟然一发入魂！这只戴着黑框小眼镜的西装雪豹挂件简直和哥哥一模一样，开心得一路拎回棋院！"},
    {id:"manul",rarity:"sr",weight:7.5,bonusM:3,name:"圆滚滚兔狲挂件",file:"CG与纪念/兔狲玩偶.webp",card:"CG与纪念/兔狲名片.webp",text:"爪子稳稳勾住了毛绒兔狲的钥匙环！毛茸茸的圆脸配上粉嫩小肉垫，拿在手里软乎乎的。"},
    {id:"owl",rarity:"sr",weight:7.5,bonusM:3,name:"毛绒猫头鹰挂件",file:"CG与纪念/毛绒猫头鹰金色钥匙扣.webp",card:"CG与纪念/猫头鹰名片.webp",text:"抓到一只瞪着圆溜溜金色大眼睛的小猫头鹰！晚上复盘摆棋时放在桌角特别提神。"},
    {id:"dog",rarity:"r",weight:8.3,bonusM:2,name:"开心金毛挂件",file:"CG与纪念/可爱金毛毛绒钥匙扣.webp",card:"CG与纪念/金毛名片.webp",text:"一只吐着小舌头笑眯眯的毛绒金毛顺利掉进出口！看着它心情一下就晴朗了。"},
    {id:"koala",rarity:"r",weight:8.3,bonusM:2,name:"抱叶考拉挂件",file:"CG与纪念/可爱毛绒考拉钥匙扣.webp",card:"CG与纪念/考拉名片.webp",text:"抓到了抱着小树叶的灰毛考拉挂件，软绵绵的看着就让人想睡个好觉。"},
    {id:"fish",rarity:"r",weight:8.3,bonusM:2,name:"蓝尾小鱼挂件",file:"CG与纪念/小鱼玩偶.webp",card:"CG与纪念/小鱼名片.webp",text:"蓝白渐变的圆滚滚小鱼挂件到手啦！颜色清清爽爽的，像观赏鱼店里游来游去的小鱼。"},
    {id:"rabbit",rarity:"sr",weight:0,storyGift:true,bonusM:3,name:"面包兔挂件",file:"CG与纪念/暖烤奶油兔兔钥匙扣.webp",card:"CG与纪念/奶油兔兔淡彩印花.webp",text:"第1周傍晚在商业街抓娃娃机夹到的面包色小兔子！软乎乎的，哥哥笑着帮你挂在了棋谱包上。"}
  ];
  function splitName(fullName,surname,givenName){const nm=String(fullName||"").trim()||"林橘";const sn=String(surname||"").trim()||(nm.length>=2?nm.slice(0,1):"林");const gn=String(givenName||"").trim()||(nm.startsWith(sn)&&nm.length>sn.length?nm.slice(sn.length):(nm.length>1?nm.slice(1):nm));return {surname:sn,givenName:gn,name:surname||givenName?(sn+gn):nm};}
  function fresh(name,nickname,surname,givenName,broHandle){const sp=splitName(name,surname,givenName),nm=sp.name;const defNick=sp.givenName.length===1?"小"+sp.givenName:sp.givenName;return {version:2,name:nm,surname:sp.surname,givenName:sp.givenName,nickname:nickname||(nm==="林橘"?"小橘":defNick||nm),broHandle:String(broHandle||"").trim()||"骑士",hairStyle:"long",teamName:"暂未加入职业围甲队",leagueHonors:[],leagueInviteHandledYear:0,leagueInvited2016:false,leagueFirstWinDone:false,leagueFirstWinDetails:null,domesticTitleMilestone:null,eliminatedSeries:{},advancedSeries:{},lastWeekPlan:["review","court","dorm","hub"],streetBooksMonth:"",streetBooksCount:0,collectedCharms:[],equippedCharm:"",clawPity:0,milestoneCounts:{semifinal:0,worldChamp:0,domesticTitle:0,beatBrother:0},annualReports:[],pendingAnnualReport:null,yearStartSnapshot:{year:2015,R:2240,rank:1},mapSpeed:1,matchPracticeYear:0,matchPracticeUnits:0,incomingQueues:{},date:api.timeline.startDate,week:1,A:48,T:95,S:20,E:100,F:50,M:50,R:2240,rank:1,completedEvents:[],activeEvent:null,eventRound:0,eventDecisions:{},weeklyWechatSends:{},records:[],career:[],logs:[],messages:[],wechatClock:{date:api.timeline.startDate,minutes:540},forum:[],affinity:Object.assign({},affinityStart),weeklyAffinityGain:{},affinityWeek:1,encountersSeen:[],encounterRotation:{},chatAffinityWeek:{},interactionCount:{},topicWeek:{},inviteWeek:{},dialogueChoices:{},rankState:{responsibilityGames:0,responsibilityScore:0,lastEvaluatedMatchKey:"",history:[]},unlockedContacts:["kejie"],weeklyEncounterPool:[],emptyEncounterStreak:0,socialActivityWeek:{},weeklyEncounterWeek:1,pendingRankPopup:null,aiUnlocked:false,lastScene:api.timeline.story,sceneId:"opening",actionCount:0,weekCompetition:false,seed:Math.floor(Math.random()*2147483646)+1,foxInvites:[],forumState:{posts:[],flagMemory:[],dugFlags:[]},readMessages:{}};}
  const dateObj=s=>new Date(s+"T12:00:00"), dateStr=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
  const currentEvent=s=>{const e=s.activeEvent&&api.events.find(x=>x.date===s.activeEvent.date&&x.title===s.activeEvent.title)||null;return e&&eligibleEvent(e,s)?e:null;};
  const inLeagueTeam=s=>{if(!s||!s.teamName||s.teamName==="暂未加入职业围甲队")return false;const y=Number(String(s.date||"2015").slice(0,4));return !api.leagueRosters||!api.leagueRosters.isTeamActive||api.leagueRosters.isTeamActive(s.teamName,y);};
  const isMenLeague=e=>!!e&&(e.tier==="league"||/围甲/.test(e.title||""))&&!/女子/.test(e.title||"");
  const isSeriesTrackable=e=>!!e&&e.rounds>0&&!isMenLeague(e)&&e.kind!=="升段赛"&&!/历史新闻|制度新闻|训练解锁|平行世界赛事|围甲/.test((e.kind||"")+(e.title||""));
  function seriesCluster(e){if(!isSeriesTrackable(e))return {key:"",list:[e],idx:0};const startD=(api.timeline&&api.timeline.startDate)||"2015-06-08",title=String(e.title||"").trim(),all=(api.events||[]).filter(x=>isSeriesTrackable(x)&&x.date>=startD&&String(x.title||"").trim()===title).sort((a,b)=>a.date.localeCompare(b.date));let groups=[],cur=[];for(const item of all){if(!cur.length){cur=[item];continue;}const gap=(dateObj(item.date)-dateObj(cur[cur.length-1].date))/DAY;if(gap<=105)cur.push(item);else{groups.push(cur);cur=[item];}}if(cur.length)groups.push(cur);const grp=groups.find(g=>g.some(x=>x.date===e.date&&x.title===e.title))||[e];const idx=Math.max(0,grp.findIndex(x=>x.date===e.date&&x.title===e.title));return {key:`${grp[0].date.slice(0,7)}|${title}`,list:grp,idx};}
  const seriesKey=e=>seriesCluster(e).key;
  function seriesMeta(e){if(!isSeriesTrackable(e))return {key:"",stageIndex:0,stageTotal:1,isFinalStage:true,totalSeriesRounds:Number(e&&e.rounds)||0,nextStageDate:""};const {key,list,idx}=seriesCluster(e),totalSeriesRounds=list.reduce((n,x)=>n+(Number(x.rounds)||0),0),nextStageDate=(list[idx+1]&&list[idx+1].date)||"";return {key,stageIndex:idx,stageTotal:Math.max(1,list.length),isFinalStage:idx>=list.length-1,totalSeriesRounds,nextStageDate};}
  function isSeedExempt(s){if(!s)return false;const mc=s.milestoneCounts||{};return Number(s.rank||1)>=7||Number(s.R||0)>=2560||Number(mc.worldChamp||0)>0||Number(mc.domesticTitle||0)>0||(Number(mc.semifinal||0)>0&&Number(s.rank||1)>=5);}
  function stageInfo(e,s){
    if(!e)return {stage:"normal",label:"",badge:"",seedExempt:false,combined:false};
    const isWorld=e.tier==="world_open",isDomestic=e.tier==="domestic_major";
    if((!isWorld&&!isDomestic)||isMenLeague(e)||e.kind==="升段赛"||/历史新闻|制度新闻|训练解锁|平行世界赛事/.test(e.kind||"")){
      return {stage:"normal",label:"",badge:"",seedExempt:false,combined:false};
    }
    const year=Number(String(e.date||(s&&s.date)||"2015").slice(0,4)),meta=seriesMeta(e),seed=isSeedExempt(s);
    const qualName=isWorld?(year>=2020&&year<=2022?"线上预选赛":"综合预选赛"):"本选赛";
    if(meta.stageTotal>1){
      if(meta.stageIndex===0){
        if(seed)return {stage:"main",label:"本赛",badge:"✨ 种子免选 · 直通本赛",seedExempt:true,combined:false,qualName};
        return {stage:"qualifier",label:qualName,badge:qualName,seedExempt:false,combined:false,qualName};
      }
      return {stage:"main",label:"本赛",badge:seed?"✨ 种子免选 · 本赛":"本赛",seedExempt:seed,combined:false,qualName};
    }
    if(seed)return {stage:"main",label:"本赛",badge:"✨ 种子免选 · 直通本赛",seedExempt:true,combined:false,qualName};
    return {stage:"combined",label:`${qualName} → 本赛`,badge:`${qualName} → 本赛`,seedExempt:false,combined:true,qualName};
  }
  function effectiveRoundsFor(e,format,s){const base=Number(e&&e.rounds)||0;if(!base)return 0;const meta=seriesMeta(e),ft=format&&format.format_type,st=s?stageInfo(e,s):null;if(meta.stageTotal===1&&!isMenLeague(e)&&e.kind!=="升段赛"&&ft!=="swiss"&&ft!=="league"){if(e.tier==="world_open")return st&&st.seedExempt?Math.max(base,4):Math.max(base,5);if(e.tier==="domestic_major"||e.tier==="women_domestic")return st&&st.seedExempt?Math.max(base,3):Math.max(base,4);}return base;}
  const eligibleLeague=(e,s)=>!isMenLeague(e)||inLeagueTeam(s);
  const eligibleSeries=(e,s)=>{if(!isSeriesTrackable(e))return true;const meta=seriesMeta(e);if(s.eliminatedSeries&&s.eliminatedSeries[meta.key])return false;if(meta.stageTotal>1&&meta.stageIndex>0)return !!(s.advancedSeries&&s.advancedSeries[meta.key]);return true;};
  const eligibleEvent=(e,s)=>eligibleLeague(e,s)&&eligibleSeries(e,s);
  const due=s=>api.events.filter(e=>eligibleEvent(e,s)&&!s.completedEvents.includes(e.date+"|"+e.title)&&dateObj(e.date)>=dateObj(s.date)&&dateObj(e.date)<=new Date(dateObj(s.date).getTime()+6*DAY));
  function upcomingEvent(s){const from=new Date(dateObj(s.date).getTime()+7*DAY),to=new Date(dateObj(s.date).getTime()+13*DAY);return api.events.find(e=>eligibleEvent(e,s)&&!isMenLeague(e)&&!(isSeriesTrackable(e)&&s.advancedSeries&&s.advancedSeries[seriesKey(e)])&&e.rounds>0&&!/历史新闻|制度新闻|训练解锁|平行世界赛事/.test(e.kind||"")&&!s.completedEvents.includes(e.date+"|"+e.title)&&dateObj(e.date)>=from&&dateObj(e.date)<=to)||null;}
  function pendingAdvancedStages(s){if(!s||!s.advancedSeries)return [];const cur=currentEvent(s),curKey=cur?(cur.date+"|"+cur.title):"",seen=new Set(),out=[];const list=(api.events||[]).filter(e=>isSeriesTrackable(e)&&!s.completedEvents.includes(e.date+"|"+e.title)&&(e.date+"|"+e.title)!==curKey&&e.date>=s.date).sort((a,b)=>a.date.localeCompare(b.date));for(const e of list){const meta=seriesMeta(e);if(meta.stageTotal>1&&meta.stageIndex>0&&meta.key&&s.advancedSeries[meta.key]&&!(s.eliminatedSeries&&s.eliminatedSeries[meta.key])&&!seen.has(meta.key)){seen.add(meta.key);const d=dateObj(e.date);out.push({key:meta.key,title:e.title,date:e.date,year:d.getFullYear(),month:d.getMonth()+1});}}return out;}
  function save(s){try{const out=(s&&s.playback&&s.playback._ending)?Object.assign({},s,{playback:null}):s;root.localStorage.setItem(KEY,JSON.stringify(out));}catch(_){} }
  function cleanMomentsFeed(s){s.momentsFeed=Array.isArray(s.momentsFeed)?s.momentsFeed:[];const latest=new Map((api.moments||[]).map(x=>[x.id,x]));s.momentsFeed.forEach(p=>{const clean=latest.get(p.id);if(clean){p.photo=clean.photo;p.photoLabel=clean.photoLabel;p.text=clean.text;p.likes=Array.isArray(clean.likes)?[...clean.likes]:[];p.comments=(clean.comments||[]).map(c=>({...c}));p.options=(clean.options||[]).map(o=>({...o}));}else{p.comments=(p.comments||[]).filter(c=>!["**正文**","正文","A","B"].includes(c.from));p.text=String(p.text||"").replace(/安安\{\{playerShort\}\}/g,"安安静静");}p.newComments=(p.newComments||[]).filter(c=>!["**正文**","正文","A","B"].includes(c.from)).map(c=>{if(p.author==="柏笃"&&String(c.text||"").includes("别复太晚了"))return {...c,text:"早点休息。"};if(p.author==="柯桔"&&String(c.text||"").includes("手感好跟下得好是两码事"))return {...c,text:"早上是挺好的呀，谁知道下着下着就不对了……"};return c;});});}
  function isObj(v){return !!v&&typeof v==="object"&&!Array.isArray(v);}
  function load(){try{const raw=root.localStorage.getItem(KEY)||root.localStorage.getItem("qilu-save-v1");if(!raw)return null;let s;try{s=JSON.parse(raw);}catch(err){try{root.localStorage.setItem("qilu-save-corrupt-backup",raw);}catch(_){}return null;}if(!isObj(s))return null;const m=migrate(s);if(m.version===2){const fs=m.forumState;
      if(!fs.posts.length||fs.posts.some(post=>post.v!==5)){fs.posts=[];fs.usedPacks={};if(api.forumEngine&&typeof api.forumEngine.generate==="function"){api.forumEngine.generate(m,null,undefined,{allowSameWeek:true});api.forumEngine.generate(m,null,undefined,{allowSameWeek:true});}}
      save(m);
    }return m;}catch(_){return null;}}
  function migrate(s){if(s&&s.playback&&s.playback._ending)s.playback=null;const origVer=Number(s.version)||1;const hadWeeklyEncounterPool=Array.isArray(s.weeklyEncounterPool);s.version=2;const sp=splitName(s.name,s.surname,s.givenName),baseName=sp.name;s.surname=sp.surname;s.givenName=sp.givenName;const baseDate=(typeof s.date==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(s.date))?s.date:api.timeline.startDate;const baseA=Number.isFinite(Number(s.A))?Number(s.A):48;const baseT=Number.isFinite(Number(s.T))?Number(s.T):95;const validLocs=new Set(["review","court","dorm","canteen","hub","match","shop_book","shop_cake","shop_tea","shop_arcade","shop_pingpong","shop_fish"]);const prevPlan=(Array.isArray(s.lastWeekPlan)?s.lastWeekPlan:[]).map(x=>validLocs.has(x)?x:"review");const normPlan=prevPlan.length===4?prevPlan:prevPlan.length===3?[...prevPlan,"hub"]:["review","court","dorm","hub"];const recArr=Array.isArray(s.records)?s.records:[];const inferredBroWins=recArr.filter(r=>r&&r.opponent==="柯桔"&&r.won).length;const inferredWc=Math.max(Number(s.worldOpenChampionCount)||0,s.worldOpenChampionDate?1:0);Object.assign(s,{name:baseName,date:baseDate,A:baseA,T:baseT,completedEvents:Array.isArray(s.completedEvents)?s.completedEvents:[],records:recArr,career:Array.isArray(s.career)?s.career:[],logs:Array.isArray(s.logs)?s.logs:[],forum:Array.isArray(s.forum)?s.forum:[],completedChapters:Array.isArray(s.completedChapters)?s.completedChapters:[],week:Number(s.week)||1,rank:Number(s.rank)||1,R:Number.isFinite(Number(s.R))?Number(s.R):2240,E:Number.isFinite(Number(s.E))?Number(s.E):100,F:Number.isFinite(Number(s.F))?Number(s.F):50,M:Number.isFinite(Number(s.M))?Number(s.M):50,S:Number.isFinite(Number(s.S))?Number(s.S):20,seed:Number(s.seed)||20150608,streetBooksMonth:String(s.streetBooksMonth||""),streetBooksCount:Number(s.streetBooksCount)||0,collectedCharms:Array.isArray(s.collectedCharms)?s.collectedCharms:(s.plushCharmUnlocked?["leopard"]:[]),equippedCharm:String(s.equippedCharm||""),clawPity:Number(s.clawPity)||0,annualReports:Array.isArray(s.annualReports)?s.annualReports:[],pendingAnnualReport:s.pendingAnnualReport||null,yearStartSnapshot:isObj(s.yearStartSnapshot)?s.yearStartSnapshot:{year:Number(baseDate.slice(0,4))||2015,R:Number.isFinite(Number(s.R))?Number(s.R):2240,rank:Number(s.rank)||1},milestoneCounts:isObj(s.milestoneCounts)?Object.assign({semifinal:0,worldChamp:inferredWc,domesticTitle:s.domesticTitleMilestone?1:0,beatBrother:inferredBroWins},s.milestoneCounts,{worldChamp:Math.max(Number(s.milestoneCounts.worldChamp)||0,inferredWc),beatBrother:Math.max(Number(s.milestoneCounts.beatBrother)||0,inferredBroWins)}):{semifinal:0,worldChamp:inferredWc,domesticTitle:s.domesticTitleMilestone?1:0,beatBrother:inferredBroWins},nickname:s.nickname||(baseName==="林橘"?"小橘":baseName),broHandle:String(s.broHandle||"").trim()||"骑士",teamName:s.teamName||"\u6682\u672a\u52a0\u5165\u804c\u4e1a\u56f4\u7532\u961f",leagueHonors:Array.isArray(s.leagueHonors)?s.leagueHonors:[],leagueInviteHandledYear:Number.isInteger(s.leagueInviteHandledYear)?s.leagueInviteHandledYear:(s.leagueInvited2016?2016:0),leagueInvited2016:!!s.leagueInvited2016,leagueFirstWinDone:!!s.leagueFirstWinDone,leagueFirstWinDetails:s.leagueFirstWinDetails||null,domesticTitleMilestone:s.domesticTitleMilestone||null,eliminatedSeries:isObj(s.eliminatedSeries)?s.eliminatedSeries:{},advancedSeries:isObj(s.advancedSeries)?s.advancedSeries:{},lastWeekPlan:normPlan,mapSpeed:[0,1,2].includes(Number(s.mapSpeed))?Number(s.mapSpeed):1,matchPracticeYear:Number(s.matchPracticeYear)||0,matchPracticeUnits:Number(s.matchPracticeUnits)||0,incomingQueues:isObj(s.incomingQueues)?s.incomingQueues:{},hairStyle:s.hairStyle==="short"?"short":"long",weeklyEncounterPool:Array.isArray(s.weeklyEncounterPool)?s.weeklyEncounterPool:[],emptyEncounterStreak:Number(s.emptyEncounterStreak)||0,socialActivityWeek:isObj(s.socialActivityWeek)?s.socialActivityWeek:{},weeklyEncounterWeek:Number.isInteger(s.weeklyEncounterWeek)?s.weeklyEncounterWeek:(hadWeeklyEncounterPool?s.week:0),sceneId:s.sceneId||"opening",topicWeek:isObj(s.topicWeek)?s.topicWeek:{},inviteWeek:isObj(s.inviteWeek)?s.inviteWeek:{},eventDecisions:isObj(s.eventDecisions)?s.eventDecisions:{},weeklyWechatSends:isObj(s.weeklyWechatSends)?s.weeklyWechatSends:{},dialogueChoices:isObj(s.dialogueChoices)?s.dialogueChoices:{},foxInvites:Array.isArray(s.foxInvites)?s.foxInvites:[],forumState:isObj(s.forumState)?s.forumState:{posts:[],flagMemory:[],dugFlags:[]},readMessages:isObj(s.readMessages)?s.readMessages:{},weeklyAffinityGain:isObj(s.weeklyAffinityGain)?s.weeklyAffinityGain:{},affinityWeek:s.affinityWeek||s.week||1,encountersSeen:Array.isArray(s.encountersSeen)?s.encountersSeen:[],encounterRotation:isObj(s.encounterRotation)?s.encounterRotation:{},chatAffinityWeek:isObj(s.chatAffinityWeek)?s.chatAffinityWeek:{}});if((s.week1ChainDone||(s.completedChapters||[]).includes("ch_2015_06_liao_visit")||Number(s.week||1)>=2)&&!s.collectedCharms.includes("rabbit"))s.collectedCharms.push("rabbit");cleanMomentsFeed(s);if(s.activeEvent){const ae=api.events.find(x=>x.date===s.activeEvent.date&&x.title===s.activeEvent.title);if(ae&&!eligibleEvent(ae,s)){s.activeEvent=null;s.eventRound=0;s.weekCompetition=false;}}s.messages=Array.isArray(s.messages)?s.messages:[];s.messages.forEach(m=>{if(m&&m.contact==="乐步庭的饭醉团伙")m.contact="饭醉团伙";});if(Array.isArray(s.pinnedContacts))s.pinnedContacts=s.pinnedContacts.map(x=>x==="乐步庭的饭醉团伙"?"饭醉团伙":x);s.messages=s.messages.filter(m=>!(!m.outgoing&&typeof m.text==="string"&&m.text.length>95&&/(\u662f\u4ec0\u4e48\u662f\u4ec0\u4e48|\u7ed9\u6211\u4e70\u7684\u5417|\u6709\u6c34\u679c\uff0c\u8fd8\u6709\u5988\u5988\u6628\u5929\u4e70\u7684\u70b9\u5fc3|\u54e5\u54e5\u4f60\u600e\u4e48\u8fd9\u4e48\u80fd\u5403)/.test(m.text)));if(Number(s.week)<=10&&Number(s.A)<48)s.A=48;const validClock=s.wechatClock&&s.wechatClock.date===s.date&&Number.isFinite(Number(s.wechatClock.minutes));if(!validClock)s.wechatClock={date:s.date,minutes:540};s.affinity=isObj(s.affinity)?s.affinity:{};Object.keys(affinityStart).forEach(id=>{let value=s.affinity[id];if(typeof value!=="number")value=affinityStart[id];else if(origVer<2&&value>=0&&value<=1)value*=100;s.affinity[id]=id==="kejie"?100:Math.max(0,Math.min(100,value));});const legacy={liao:"liao",tu:"tu",dang:"dang",lian:"lian",fan:"fan",yang:"yang",mi:"mi",li:"li",ding:"ding"};Object.keys(legacy).forEach(id=>{if(typeof s.affinity[id]!=="number")s.affinity[id]=affinityStart[id];});const old=isObj(s.responsibility)?s.responsibility:{};s.rankState=isObj(s.rankState)?s.rankState:{responsibilityGames:Number(old.games)||0,responsibilityScore:Number(old.score)||0,lastEvaluatedMatchKey:"",history:[]};s.rankState.history=Array.isArray(s.rankState.history)?s.rankState.history:[];s.rankState.responsibilityGames=Number(s.rankState.responsibilityGames)||0;s.rankState.responsibilityScore=Number(s.rankState.responsibilityScore)||0;s.rankState.lastEvaluatedMatchKey=s.rankState.lastEvaluatedMatchKey||"";s.rankState.recentScores=Array.isArray(s.rankState.recentScores)?s.rankState.recentScores:[];s.unlockedContacts=Array.isArray(s.unlockedContacts)?s.unlockedContacts:["kejie"];if(!s.unlockedContacts.includes("kejie"))s.unlockedContacts.unshift("kejie");const interacted=new Set();(s.messages||[]).forEach(m=>{const n=api.social&&api.social.names&&api.social.names.indexOf(m.contact);if(n>=0)interacted.add(api.social.ids[m.contact]);});(s.encountersSeen||[]).forEach(id=>interacted.add(String(id).split("-")[0]));if((Number(s.week)||1)>1)Object.keys(affinityStart).forEach(id=>{if(id!=="kejie"&&Number(s.affinity[id])>affinityStart[id])interacted.add(id);});interacted.forEach(id=>{if(id!=="kejie"&&!s.unlockedContacts.includes(id))s.unlockedContacts.push(id);});s.pendingRankPopup=s.pendingRankPopup||null;const f=s.forumState;f.posts=Array.isArray(f.posts)?f.posts:[];f.flagMemory=f.flagMemory||[];f.dugFlags=f.dugFlags||[];f.authorAppearances=f.authorAppearances||{};f.usedPacks=f.usedPacks||{};return s;}
  function getAffinity(npcId,s){if(npcId==="kejie")return 100;return Math.max(0,Math.min(100,Number(s&&s.affinity&&s.affinity[npcId])||0));}
  function getAffinityTier(npcId,s){const a=getAffinity(npcId,s);return a>=80?4:a>=60?3:a>=40?2:a>=20?1:0;}
  function addAffinity(npcId,s,base,source){if(npcId==="kejie"){s.affinity.kejie=100;return 0;}if(s.affinityWeek!==s.week){s.affinityWeek=s.week;s.weeklyAffinityGain={};s.chatAffinityWeek={};}const used=Number(s.weeklyAffinityGain[npcId])||0,cap=Math.max(0,4-used),a=getAffinity(npcId,s),factor=a>80?.5:a>60?.7:1,amount=Math.min(cap,Math.max(0,base)*factor,100-a);s.affinity[npcId]=a+amount;s.weeklyAffinityGain[npcId]=used+amount;return amount;}
  function pickEncounter(npcId,s){const unlocked=(api.encountersTiered||[]).filter(e=>e.npcId===npcId&&(e.tier===-1||e.tier<=getAffinityTier(npcId,s)));if(!unlocked.length)return null;const unseen=unlocked.filter(e=>!s.encountersSeen.includes(e.id));let pool=unseen;if(unseen.length){const tier=Math.max(...pool.map(e=>e.tier));pool=pool.filter(e=>e.tier===tier);}else pool=unlocked;const rotation=s.encounterRotation[npcId]||{};const pick=pool.find(e=>e.id!==rotation.last)||pool[0];s.encounterRotation[npcId]={last:pick.id};return pick;}
  function reset(name){const s=fresh(name);save(s);return s;}
  function basePower(a){return 1800+10*a;}
  function actualPower(s,h){const c=h*(4.4-.025*s.S),e=Math.max(0,s.E-c),eb=(s.E+e)/2,mod=Math.max(-35,Math.min(42,.22*(eb-85)+.50*(s.F-50)+.35*(s.M-50)));return {power:basePower(s.A)+mod,energy:e,averageEnergy:eb};}
  function prob(a,b){return 1/(1+Math.pow(10,(b-a)/400));}
  function random(s){let x=s.seed|0;x^=x<<13;x^=x>>>17;x^=x<<5;s.seed=x>>>0;return s.seed/4294967296;}
  function energyWord(s){return s.E>=75?"精力充沛":s.E>=50?"状态尚可":s.E>=30?"略感疲惫":"相当疲惫";}
  function gain(s,u){let out=0,a=s.A,remain=u;while(remain>0&&a<100){const b=bands.find(x=>a<x[0]);if(!b)break;const units=Math.min(remain,(b[0]-a)/b[1]),g=units*b[1];out+=g;a+=g;remain-=units;}return out*(s.aiUnlocked?1.10:1);}
  function refreshWeeklyEncounterPool(s){
    const ids=api.social&&api.social.ids||{},history=api.history2015_2020&&api.history2015_2020.npcBusyByWeek||{},unlocked=(s.unlockedContacts||[]).filter(id=>id!=="kejie").map(id=>{const name=Object.keys(ids).find(n=>ids[n]===id);return name?{id,name,weight:Number(s.socialActivityWeek[id])===Number(s.week)-1?2.2:1}:null;}).filter(Boolean),eligible=unlocked.filter(x=>!((history[x.name]||[]).includes(s.date))),forced=(Number(s.emptyEncounterStreak)||0)>=2;
    // The two-empty-week safeguard only falls back to a busy contact when no unlocked person is otherwise available.
    const candidates=forced&&!eligible.length?unlocked:eligible;let pool=[];
    if(candidates.length){const r=random(s),size=forced?(1+(random(s)<.5?0:1)):(r<.30?0:r<.68?1:r<.91?2:3);while(pool.length<Math.min(size,candidates.length)){const total=candidates.reduce((n,x)=>n+x.weight,0);let pick=random(s)*total,index=0;for(;index<candidates.length-1&&pick>=candidates[index].weight;index++)pick-=candidates[index].weight;pool.push(candidates.splice(index,1)[0].id);}}
    s.weeklyEncounterPool=pool;s.weeklyEncounterWeek=s.week;if(pool.length)s.emptyEncounterStreak=0;else s.emptyEncounterStreak=(Number(s.emptyEncounterStreak)||0)+1;return pool;
  }
  function beginWeek(s){s.eventDecisions=s.eventDecisions||{};s.eliminatedSeries=s.eliminatedSeries||{};s.advancedSeries=s.advancedSeries||{};const events=due(s);if(events.length){events.forEach(e=>{s.logs.unshift({date:e.date,type:"news",title:e.title,text:e.news});if(e.kind==="训练解锁")s.aiUnlocked=true;});const playable=events.find(e=>e.rounds>0&&!/历史新闻|制度新闻|训练解锁|平行世界赛事/.test(e.kind||""));if(playable){const key=playable.date+"|"+playable.title,meta=seriesMeta(playable),autoEnter=(isMenLeague(playable)&&inLeagueTeam(s))||(meta.stageIndex>0&&s.advancedSeries[meta.key]);if(autoEnter&&!s.eventDecisions[key])s.eventDecisions[key]="entered";if(s.eventDecisions[key]==="entered"||!s.eventDecisions[key]){s.activeEvent={date:playable.date,title:playable.title};s.eventRound=0;s.weekCompetition=true;}}events.filter(e=>e!==playable).forEach(e=>{if(!e.rounds||/历史新闻|制度新闻|训练解锁/.test(e.kind||""))s.completedEvents.push(e.date+"|"+e.title);});s.lastScene=events.map(e=>e.news).join(" ");}if(s.week>=2)refreshWeeklyEncounterPool(s);return events;}
  function decideEvent(s,participate,eventObj){const e=eventObj||currentEvent(s);if(!e)return false;const key=e.date+"|"+e.title;s.eventDecisions=s.eventDecisions||{};s.eliminatedSeries=s.eliminatedSeries||{};if(s.eventDecisions[key])return false;s.eventDecisions[key]=participate?"entered":"skipped";if(!participate){const meta=seriesMeta(e);if(meta.key&&meta.stageTotal>1)s.eliminatedSeries[meta.key]=true;s.completedEvents.push(key);s.activeEvent=null;s.eventRound=0;s.weekCompetition=false;s.lastScene=`你决定这站先歇着，本周安排照常进行。`;}save(s);return true;}
  const promotionRules=[[ [12,75],[16,70],[20,67.5] ],[[14,75],[18,70],[22,67.5]],[[16,75],[20,70],[24,67.5]],[[18,75],[22,70],[26,67.5]],[[20,75],[24,70],[28,67.5]],[[22,75],[26,70],[30,67.5]],[[24,75],[28,70],[32,67.5]],[[26,75],[30,70],[34,67.5]]];
  function rankLabel(rank){return `职业${["初段","二段","三段","四段","五段","六段","七段","八段","九段"][Math.max(0,Math.min(8,rank-1))]}`;}
  function addRankHistory(s,reason,oldRank){s.career.unshift({date:s.date,text:`${reason}：${rankLabel(oldRank)}晋升至${rankLabel(s.rank)}。`});s.rankState.history.unshift({date:s.date,from:oldRank,to:s.rank,reason});}
  function promote(s){const rs=s.rankState;if(s.rank>=9)return false;const avg=rs.responsibilityGames?rs.responsibilityScore/rs.responsibilityGames:0,rules=promotionRules[s.rank-1]||[],recent=Array.isArray(rs.recentScores)?rs.recentScores:[];const byTotal=rules.some(([games,score])=>rs.responsibilityGames>=games&&avg>=score);const byWindow=rules.some(([games,score])=>{if(recent.length<games)return false;const sl=recent.slice(-games);return sl.reduce((a,b)=>a+b,0)/games>=score;});if(byTotal||byWindow){const old=s.rank;s.rank++;addRankHistory(s,"等级分责任局达标",old);rs.responsibilityGames=0;rs.responsibilityScore=0;rs.recentScores=[];return true;}return false;}
  function opponentDan(o,date){const historical=api.danHistory&&o&&o.name?api.danHistory.getDan(o.name,date):null;if(historical!==null)return historical;const n=Number(o&&(o.level||o.dan||o.rank));if(Number.isFinite(n)&&n>0)return n;const m=String(o&&(o.opponentRank||o.rank||o.name)||"").match(/([1-9])段/);return m?Number(m[1]):(api.opponents&&api.opponents.danForRating?api.opponents.danForRating(Number(o&&o.rating)||2240):1);}
  function responsibilityPoints(playerRank,oppRank,won){const gap=oppRank-playerRank;if(gap===0)return won?100:0;if(gap===1)return won?110:10;if(gap>=2)return won?120:20;if(gap===-1)return won?90:0;return won?80:0;}
  function maybeRankReward(s,event,allWon,finalLoss){const title=event.title||"",isWorldFinal=event.isWorldFinal===true,women=/青岚杯|素心杯|世界女子/.test(title),openWorld=/三辰|青霄|栖云|鸣鹤|玄素|幽兰|观弈杯世界|启明|锦川|沧海新弈/.test(title);if(!isWorldFinal)return "";if(women&&allWon){const target=s.rank<5?5:Math.min(9,s.rank+1);if(target>s.rank){const old=s.rank;s.rank=target;addRankHistory(s,"世界女子个人大赛全胜夺冠",old);s.rankState.responsibilityGames=0;s.rankState.responsibilityScore=0;s.rankState.recentScores=[];return "世界女子个人大赛全胜夺冠";}}if(openWorld&&(allWon||finalLoss)){let target=s.rank,reason=allWon?"公开世界大赛夺冠":"公开世界大赛决赛亚军";if(allWon){target=9;}else{s.worldOpenRunnerUpCount=(Number(s.worldOpenRunnerUpCount)||0)+1;if(s.worldOpenRunnerUpCount>=2){target=9;reason="两度夺得公开世界大赛亚军";}else if(s.rank<7){target=7;}}if(target>s.rank){const old=s.rank;s.rank=target;addRankHistory(s,reason,old);s.rankState.responsibilityGames=0;s.rankState.responsibilityScore=0;s.rankState.recentScores=[];return reason;}}return "";}
  function isLeagueEligible(s){return Array.isArray(s.leagueHonors)&&s.leagueHonors.length>0;}
  function recordLeagueHonor(s,e,allWon,finalLoss){
    const title=e.title||"",rounds=Number(e.rounds)||0,isWorldFinal=e.isWorldFinal===true,women=/青岚杯|素心杯|世界女子/.test(title),worldOpen=e.tier==="world_open"||/三辰|青霄|栖云|鸣鹤|玄素|幽兰|观弈杯世界|启明|锦川|沧海新弈/.test(title),worldWomen=women&&(e.tier==="world_women"||e.tier==="women_world"||/青岚杯|素心杯|世界女子/.test(title)),domestic=(e.tier==="domestic_major"||e.tier==="women_domestic")&&!worldWomen;
    let kind="";if((worldOpen||worldWomen)&&isWorldFinal&&(allWon||finalLoss))kind="world_final";else if(domestic&&(rounds>=4||e.challengeWon===true)&&allWon)kind="domestic_title";if(!kind)return;
    s.leagueHonors=Array.isArray(s.leagueHonors)?s.leagueHonors:[];if(!s.leagueHonors.some(h=>h.date===e.date&&h.title===title&&h.kind===kind))s.leagueHonors.push({date:e.date,title,kind,result:kind==="world_final"?(allWon?"冠军":"亚军"):"冠军"});
  }
  function playEvent(s,matchBonus,boardWon){
    const e=currentEvent(s);if(!e)return null;
    const matchKey=e.date+"|"+e.title;if(s.rankState.lastEvaluatedMatchKey===matchKey)return null;
    const oldR=s.R,oldRank=s.rank,results=[],year=Number(String(e.date||s.date).slice(0,4)),format=api.tournamentFormats.resolveFormat(e,year),meta=seriesMeta(e),stInfo=stageInfo(e,s),totalRounds=effectiveRoundsFor(e,format,s),startRound=s.eventRound;let totalDeltaR=0,losses=0;
    const qualCut=stInfo.stage==="qualifier"?totalRounds:(stInfo.stage==="combined"?Math.min(2,Math.max(1,totalRounds-2)):0);
    const isChallengeFinal=format.format_type==="challenge"&&meta.isFinalStage;
    const isElimFinal=meta.isFinalStage&&format.format_type!=="swiss"&&format.format_type!=="league"&&format.format_type!=="challenge";
    const semiSeries=isElimFinal&&Number(format.semi_series)>=3?3:1;
    const finalSeries=isElimFinal&&Number(format.final_series)>=3?(Number(format.final_series)>=5?5:3):1;
    const playSingle=(o,hours,rBonus,useBoardWin,rLabel,rStage)=>{
      const self=actualPower(s,hours),rawP=prob(self.power,o.rating),baseP=Math.max(.08,Math.min(.96,rawP+rBonus));
      const ownAxes=s.styleNowAxes||(s.styleProfile&&s.styleProfile.axes)||null;
      let p=baseP;
      if(ownAxes&&o.axes&&!useBoardWin&&root.QiluAffinity&&typeof root.QiluAffinity.apply==="function"){
        try{p=Math.max(.08,Math.min(.96,root.QiluAffinity.apply(baseP,ownAxes,o.axes).probability));}catch(_){p=baseP;}
      }
      const won=useBoardWin?true:(random(s)<p);
      s.E=self.energy<=0?0:Math.min(100,self.energy+4);s.F=Math.max(0,Math.min(100,s.F+(won?2:-4)));s.M=Math.max(0,Math.min(100,s.M+(won?2:-4)));
      const official=!/历史新闻|制度新闻|训练解锁|平行世界赛事/.test(e.kind||"");let delta=0;
      if(official&&e.rated!==false){
        delta=10*((won?1:0)-prob(s.R,o.rating));s.R+=delta;s.peakR=Math.max(Number(s.peakR)||2240,Number(s.R)||2240);totalDeltaR+=delta;
        const dan=opponentDan(o,s.date),isRankMeet=e.kind==="升段赛";
        if(s.date>="2016-01-01"&&(isRankMeet||dan===9||(dan>0&&dan>=s.rank-2))){
          const pts=responsibilityPoints(s.rank,dan,won)+(isRankMeet?10:0);
          s.rankState.responsibilityGames++;
          s.rankState.responsibilityScore+=pts;
          s.rankState.recentScores=Array.isArray(s.rankState.recentScores)?s.rankState.recentScores:[];
          s.rankState.recentScores.push(pts);
          if(s.rankState.recentScores.length>36)s.rankState.recentScores=s.rankState.recentScores.slice(-36);
          promote(s);
        }
      }
      const actualDan=opponentDan(o,s.date),r={date:s.date,event:e.title,opponent:o.name,opponentRank:actualDan?api.danHistory.danText(actualDan):"",won,probability:p,baseProbability:baseP,deltaR:delta,round:results.length+1,roundLabel:rLabel,roundStage:rStage,dan:actualDan};
      s.records.unshift(r);results.push(r);if(!won)losses++;
      return won;
    };
    let semiSeriesPlayed=false,semiSeriesWon=false,semiSeriesScore="";
    let finalSeriesPlayed=false,finalSeriesWon=false,finalSeriesScore="";
    let roundsCleared=0,withdrewHospital=false;
    for(let i=startRound;i<totalRounds;i++){
      const roundStage=i<qualCut?"qualifier":(stInfo.stage==="normal"?"normal":"main");
      const oppEvent=Object.assign({},e,{_stage:roundStage,rounds:totalRounds});
      const o=api.opponents?api.opponents.pickOpponent(year,oppEvent,i,s):(e.opponents&&e.opponents[i])||{name:"职业棋手",rating:2460};
      const isSemiBo3=semiSeries>=3&&totalRounds>=2&&i===totalRounds-2;
      const isFinalBoN=finalSeries>=3&&i===totalRounds-1;
      if(isSemiBo3){
        semiSeriesPlayed=true;
        let sW=0,sL=0;
        for(let g=1;g<=3&&sW<2&&sL<2;g++){
          const useBW=(i===startRound&&g===1&&boardWon===true);
          const rBonus=(Number(matchBonus)||0)*(i===startRound&&g===1?1:.5);
          const w=playSingle(o,4,rBonus,useBW,`半决赛三番棋第${g}局`,"main");
          if(w)sW++;else sL++;
          if(s.E<=0&&sW<2&&sL<2){withdrewHospital=true;break;}
        }
        semiSeriesWon=!withdrewHospital&&sW>=2;semiSeriesScore=`${sW}:${sL}`;s.eventRound=i+1;
        if(withdrewHospital)break;
        if(semiSeriesWon){roundsCleared++;if(s.E<=0&&i+1<totalRounds){withdrewHospital=true;break;}}else break;
        continue;
      }
      if(isFinalBoN){
        finalSeriesPlayed=true;
        const needW=Math.ceil(finalSeries/2),sName=finalSeries>=5?"决赛五番棋":"决赛三番棋";
        let fW=0,fL=0;
        for(let g=1;g<=finalSeries&&fW<needW&&fL<needW;g++){
          const useBW=(i===startRound&&g===1&&boardWon===true);
          const rBonus=(Number(matchBonus)||0)*(i===startRound&&g===1?1:.5);
          const w=playSingle(o,4,rBonus,useBW,`${sName}第${g}局`,"final");
          if(w)fW++;else fL++;
          if(s.E<=0&&fW<needW&&fL<needW){withdrewHospital=true;break;}
        }
        finalSeriesWon=!withdrewHospital&&fW>=needW;finalSeriesScore=`${fW}:${fL}`;s.eventRound=i+1;
        if(!withdrewHospital&&finalSeriesWon)roundsCleared++;
        break;
      }
      const roundLabel=roundStage==="qualifier"?`${stInfo.qualName||"预选赛"}第${i+1}轮`:(stInfo.stage==="normal"?`第${i+1}轮`:(i===totalRounds-1&&meta.isFinalStage&&totalRounds>=3?(isChallengeFinal?"挑战者决定战":"本赛决赛"):(i===totalRounds-2&&meta.isFinalStage&&totalRounds>=3&&!isChallengeFinal?"本赛半决赛":`本赛第${i-qualCut+1}轮`)));
      const hours=totalRounds>=3?4:3.5,rBonus=(Number(matchBonus)||0)*(i===startRound?1:.7);
      const won=playSingle(o,hours,rBonus,i===startRound&&boardWon===true,roundLabel,roundStage);
      s.eventRound=i+1;if(won)roundsCleared++;
      if(s.E<=0&&i+1<totalRounds){withdrewHospital=true;break;}
      if(format.format_type==="swiss"||format.format_type==="league")continue;
      if(format.format_type==="double_elim_then_knockout"){if(losses>=2)break;continue;}
      if(format.format_type==="group_knockout"){if(i>=2&&!won)break;continue;}
      if((format.format_type==="single_elim"||format.format_type==="challenge")&&!won)break;
    }
    let challengePlayed=false,challengeWon=false,challengeScore="";
    if(!withdrewHospital&&isChallengeFinal&&roundsCleared===totalRounds&&losses===0){
      challengePlayed=true;
      const seriesLen=Number(format.final_series)>=5?5:3,needWins=Math.ceil(seriesLen/2),seriesName=seriesLen>=5?"五番棋挑战赛":"三番棋挑战赛";
      const oppEvent=Object.assign({},e,{_stage:"main",rounds:totalRounds+1});
      const champOpp=api.opponents?api.opponents.pickOpponent(year,oppEvent,totalRounds,s):{name:"在位头衔持有者",rating:2580};
      let cWins=0,cLosses=0;
      for(let g=1;g<=seriesLen&&cWins<needWins&&cLosses<needWins;g++){
        const won=playSingle(champOpp,4,0,false,`${seriesName}第${g}局`,"challenge");
        if(won)cWins++;else cLosses++;
        if(s.E<=0&&cWins<needWins&&cLosses<needWins){withdrewHospital=true;break;}
      }
      challengeWon=!withdrewHospital&&cWins>=needWins;
      challengeScore=`${cWins}:${cLosses}`;
    }
    const wins=results.filter(x=>x.won).length,lastWon=!!(results.length&&results[results.length-1].won);
    const allWon=withdrewHospital?false:(challengePlayed?challengeWon:finalSeriesPlayed?finalSeriesWon:(semiSeriesPlayed&&!semiSeriesWon?false:(roundsCleared===totalRounds&&losses===0)));
    const finalLoss=withdrewHospital?false:(challengePlayed?!challengeWon:finalSeriesPlayed?!finalSeriesWon:(meta.isFinalStage&&!semiSeriesPlayed&&results.length===totalRounds&&wins===totalRounds-1&&!lastWon));
    const isChampion=withdrewHospital?false:(challengePlayed?challengeWon:finalSeriesPlayed?finalSeriesWon:(meta.isFinalStage&&allWon&&!isMenLeague(e)&&e.kind!=="升段赛"&&format.format_type!=="swiss"&&format.format_type!=="league"));
    const stageAdvanced=withdrewHospital?false:(format.format_type==="double_elim_then_knockout"?(wins>=2&&losses<2):format.format_type==="group_knockout"?(results.length<=2?allWon:(wins>=2&&wins>losses&&lastWon)):allWon);
    s.eliminatedSeries=s.eliminatedSeries||{};s.advancedSeries=s.advancedSeries||{};
    if(meta.key&&meta.stageTotal>1&&!meta.isFinalStage){
      if(stageAdvanced)s.advancedSeries[meta.key]=true;
      else s.eliminatedSeries[meta.key]=true;
    }
    const seriesRounds=Math.max(totalRounds,meta.totalSeriesRounds||totalRounds),isWorldEvent=(e.tier==="world_open"||e.tier==="world_women"||e.tier==="women_world"||/三辰|青霄|栖云|鸣鹤|玄素|幽兰|观弈杯世界|启明|锦川|沧海新弈|青岚杯|素心杯|世界女子/.test(e.title||"")),isWorldFinal=meta.isFinalStage&&(e.isWorldFinal===true||(isWorldEvent&&(finalSeries>=3||finalSeriesPlayed||seriesRounds>=4)));
    const eForHonor={...e,rounds:seriesRounds,isWorldFinal,challengeWon};
    if(meta.isFinalStage)recordLeagueHonor(s,eForHonor,allWon,finalLoss);
    let promoteReason="";
    if(e.kind==="升段赛"&&/2015/.test(e.title)&&s.rank===1&&results.length===4&&(wins>=3||results.reduce((n,x)=>n+responsibilityPoints(s.rank,x.dan,x.won),0)/4>=75)){
      const old=s.rank;s.rank=2;addRankHistory(s,"2015年全国升段赛达标",old);promoteReason="2015年全国升段赛达标";
      s.rankState.responsibilityGames=0;s.rankState.responsibilityScore=0;
    }
    if(!promoteReason&&meta.isFinalStage)promoteReason=maybeRankReward(s,eForHonor,allWon,finalLoss);
    s.rankState.lastEvaluatedMatchKey=matchKey;
    const respGames=s.rankState.responsibilityGames,respAvg=respGames?s.rankState.responsibilityScore/respGames:0;
    if(s.rank!==oldRank&&!promoteReason)promoteReason="等级分责任局达标";
    const lastOpponent=results[results.length-1];
    s.lastScene=`${wins?"拿下":"遗憾告负"}本轮，对手是${api.danHistory.formatNameWithDan(lastOpponent.opponent,lastOpponent.date)}。赛场总有起伏，先把棋局记下来。`;
    s.activeEvent=null;s.eventRound=0;s.completedEvents.push(matchKey);
    s.career.unshift({date:e.date,text:`${e.title}：${wins}胜${results.length-wins}负。`});
    if(s.matchPracticeYear!==year){s.matchPracticeYear=year;s.matchPracticeUnits=0;}
    const mpAdd=Math.min(.8,Math.max(0,20-(Number(s.matchPracticeUnits)||0)));
    if(mpAdd>0){s.A=Math.min(100,s.A+gain(s,mpAdd));s.matchPracticeUnits=(Number(s.matchPracticeUnits)||0)+mpAdd;}
    if(withdrewHospital){s.pendingHospitalEvent={kind:"match",eventTitle:e.title};}else if(s.E<=0){s.pendingHospitalEvent={kind:"train"};}else{s.E=Math.min(100,s.E+6);}s.F+=(50-s.F)*.25;s.M+=(50-s.M)*.25;
    if(totalDeltaR!==0||s.rank!==oldRank)s.pendingRankPopup={id:matchKey,date:e.date,eventTitle:e.title,oldR,newR:s.R,deltaR:totalDeltaR,oldRank,newRank:s.rank,promoted:s.rank>oldRank,promoteReason,respGames,respAvg};
    save(s);const didAdvanceStage=!!(meta.key&&meta.stageTotal>1&&!meta.isFinalStage&&stageAdvanced);return {event:e,results,totalDeltaR,effectiveRounds:totalRounds,seriesRounds,isWorldFinal,isFinalStage:meta.isFinalStage,stageTotal:meta.stageTotal,stageAdvanced:didAdvanceStage,nextStageDate:didAdvanceStage?meta.nextStageDate:"",withdrewHospital,isChampion,finalLoss,challengePlayed,challengeWon,challengeScore,semiSeriesPlayed,semiSeriesWon,semiSeriesScore,finalSeriesPlayed,finalSeriesWon,finalSeriesScore,stageInfo:stInfo,formatInfo:{format_type:format.format_type,format_cn:format.format_cn,time_type:format.time_type}};
  }
  function rollClaw(s,skipSave){
    const addSoft=(key,amt)=>{const cur=Number(s[key])||0;const gainAmt=cur>=75?amt*.5:amt;s[key]=Math.max(0,Math.min(100,cur+gainAmt));};
    const pity=Number(s.clawPity)||0;
    const hit=pity>=3||random(s)<.45;
    if(hit){
      s.clawPity=0;
      const owned=new Set(s.collectedCharms||[]);
      const clawPool=PLUSH_CHARMS.filter(c=>!c.storyGift);
      const weighted=clawPool.map(c=>({c,w:owned.has(c.id)?c.weight:(c.weight*1.35)}));
      const totalW=weighted.reduce((n,x)=>n+x.w,0);
      let roll=random(s)*totalW,picked=clawPool[0];
      for(const x of weighted){if(roll<x.w){picked=x.c;break;}roll-=x.w;}
      const isNew=!owned.has(picked.id);
      if(isNew){s.collectedCharms=Array.isArray(s.collectedCharms)?s.collectedCharms:[];s.collectedCharms.push(picked.id);if(!s.equippedCharm)s.equippedCharm=picked.id;}
      if(picked.id==="leopard")s.plushCharmUnlocked=true;
      addSoft("M",4+(isNew?picked.bonusM:2));
      const popup={date:s.date,id:picked.id,rarity:picked.rarity,name:picked.name,file:picked.file,isNew,title:`✨ 抓中${picked.name}！`,text:picked.text+(isNew?"（已解锁对应限定名片主题！）":"")};
      if(!skipSave)save(s);
      return {hit:true,popup,note:`在电玩城抓娃娃机一发抓中了「${picked.name}」，开心得一路拎回棋院！`};
    }else{
      s.clawPity=pity+1;
      addSoft("M",4);
      const left=Math.max(1,4-s.clawPity);
      const popup={date:s.date,id:"miss",rarity:"miss",name:"差一点点",file:"",isNew:false,title:"🕹️ 差一点点！爪子松开了…",text:`爪子刚刚勾住毛绒挂件的耳朵，升到一半又轻轻滑回娃娃堆里了……不过玩得很开心！（再试 ${left} 次必出毛绒挂件）`};
      if(!skipSave)save(s);
      return {hit:false,popup,note:"在电玩城抓娃娃机试了两把，虽然差一点点勾上来，但玩得很开心"};
    }
  }
  function applySchedulePlan(s,slots,hadMatch,shopChoices){
    const raw=Array.isArray(slots)&&slots.length?slots:["review","court","dorm","hub"];
    const plan=raw.length===4?raw:raw.length===3?[...raw,"hub"]:["review","court","dorm","hub"];
    const weights=hadMatch?[1.5,0,1.5,1.5]:[2,2,2,2];
    const picks=shopChoices||{};
    const notes=[];
    const curMonth=String(s.date||"2015-06").slice(0,7);
    if(s.streetBooksMonth!==curMonth){s.streetBooksMonth=curMonth;s.streetBooksCount=0;}
    const addSoft=(key,delta)=>{const cur=Number(s[key])||0;const eff=cur>75?delta*.5:delta;s[key]=Math.max(0,Math.min(100,cur+eff));};
    plan.forEach((loc,idx)=>{
      const u=weights[idx]||0;
      if(loc==="match"){notes.push("完成了本周正式赛程");return;}
      const lowM=s.M<40;
      if(loc==="review"){
        const g=gain(s,u),eCost=u*(6.5-.03*(Number(s.S)||20));s.A=Math.min(100,s.A+g);s.E=Math.max(0,s.E-eCost);
        if(hadMatch&&idx>=2){s.M=Math.min(100,s.M+(lowM?7:3));notes.push("赛后及时复盘，心里稳了不少");}
        else notes.push("在复盘训练室沉心摆谱，棋感扎实了些");
      }else if(loc==="court"){
        s.S=Math.min(100,s.S+.15*u);s.E=Math.min(100,s.E+u*2.5);s.F=Math.min(100,s.F+2);
        notes.push("在羽毛球场畅快挥拍，步子和呼吸都轻快起来");
      }else if(loc==="dorm"){
        s.E=Math.min(100,s.E+14+u*4);s.M=Math.min(100,s.M+(lowM?6:2));
        notes.push("在宿舍睡了个好觉，精力慢慢回满");
      }else if(loc==="canteen"){
        s.E=Math.min(100,s.E+8+u*2);addSoft("F",5);
        notes.push("在棋院食堂吃了顿热乎的，临场手感活络不少");
      }else if(loc==="hub"){
        s.E=Math.min(100,s.E+6);addSoft("M",lowM?9:5);
        notes.push("在樱花庭院散步透气，紧绷的神经松快了许多");
      }else if(loc==="shop_book"){
        const ch=picks[idx]||{item:"comic"};
        if(ch.item==="kifu"&&Number(s.streetBooksCount)<2){
          s.streetBooksCount=(Number(s.streetBooksCount)||0)+1;
          s.A=Math.min(100,s.A+gain(s,1.5));s.E=Math.max(0,s.E-2);addSoft("F",4);
          notes.push("在街角书店挑了一本精选棋谱现场翻完，棋感明显通透了许多");
        }else{
          addSoft("M",lowM?9:4);
          notes.push("在街角书店翻了本喜欢的漫画与科幻故事，紧绷的脑袋松快了许多");
        }
      }else if(loc==="shop_cake"){
        const ch=picks[idx]||{item:"strawberry"};
        if(ch.item==="tiramisu"){
          addSoft("F",4);addSoft("M",3);
          notes.push("在甜品蛋糕店点了份提拉米苏配热可可，指尖和心情都暖和起来");
        }else{
          addSoft("M",5);addSoft("E",5);
          if(ch.giftId&&ch.giftId!=="kejie"){addAffinity(ch.giftId,s,1.5,"shop_gift");const nm=Object.keys(api.social&&api.social.ids||{}).find(n=>api.social.ids[n]===ch.giftId)||"熟人";notes.push(`在蛋糕店吃了草莓小蛋糕，还顺路多带了一块送给${nm}`);}
          else if(ch.giftId==="kejie"){notes.push("在蛋糕店吃了草莓小蛋糕，顺路带了一块回去给哥哥，他嘴上嫌甜还是几口吃光了");}
          else notes.push("在甜品蛋糕店吃了块草莓奶油小蛋糕，甜滋滋的很治愈");
        }
      }else if(loc==="shop_tea"){
        const ch=picks[idx]||{item:"tea"};
        addSoft("E",7);addSoft("M",3);
        if(ch.giftId&&ch.giftId!=="kejie"){addAffinity(ch.giftId,s,1,"shop_gift");const nm=Object.keys(api.social&&api.social.ids||{}).find(n=>api.social.ids[n]===ch.giftId)||"熟人";notes.push(`在街角奶茶小食亭买了热乎饮品，顺路给${nm}也带了一杯`);}
        else if(ch.giftId==="kejie"){notes.push("在街角奶茶小食亭给哥哥顺路带了杯奶茶，他乐呵呵地收下了");}
        else notes.push("在街角奶茶小食亭喝了杯应季饮品配小食，体力舒舒服服补了回来");
      }else if(loc==="shop_arcade"){
        const ch=picks[idx]||{item:"claw"};
        const slotKey=`${s.date}|${idx}`;
        const savedRoll=s.clawRolledWeek&&s.clawRolledWeek[slotKey];
        if(ch.item==="rhythm"){
          addSoft("F",4);s.E=Math.max(0,s.E-2);
          notes.push("去街角电玩城打了几局节奏街机，反应和手感都被调动起来");
        }else if(ch.preRolled||savedRoll){
          const used=ch.preRolled||savedRoll;
          notes.push(used.note||"在电玩城玩了抓娃娃机");
        }else{
          const res=rollClaw(s,true);
          s.pendingPlushQueue=Array.isArray(s.pendingPlushQueue)?s.pendingPlushQueue:[];
          if(!s.pendingPlushPopup)s.pendingPlushPopup=res.popup;
          else s.pendingPlushQueue.push(res.popup);
          notes.push(res.note);
        }
      }else if(loc==="shop_pingpong"){
        s.S=Math.min(100,s.S+(s.S>=75?.22:.45));addSoft("F",3);s.E=Math.max(0,s.E-3);
        notes.push("在乒乓球活动馆酣畅打了一局，体能和步法又扎实了一截");
      }else if(loc==="shop_fish"){
        addSoft("M",s.M<45?11:5);addSoft("E",4);
        notes.push("在街角观赏鱼店静静看了会儿蓝尾孔雀鱼、撒了点鱼食，心境彻底平静下来");
      }
    });
    if(!hadMatch)s.lastWeekPlan=plan.slice();
    else s.lastWeekPlan=[plan[0]==="match"?"review":plan[0],s.lastWeekPlan&&s.lastWeekPlan[1]||"court",plan[2]==="match"?"dorm":plan[2],plan[3]==="match"?"hub":plan[3]];
    s.F+=(50-s.F)*.08;s.M+=(50-s.M)*.08;
    const text=notes.length?notes.join("；")+"。":"这一周按自己的节奏平稳度过。";
    s.lastScene=text;
    const prevDate=s.date,d=dateObj(s.date);d.setDate(d.getDate()+7);s.date=dateStr(d);s.week++;
    s.clawRolledWeek={};
    if(s.date>="2022-01-01"){s.date="2021-12-31";s.endingTriggered=true;s.pendingAnnualReport=null;s.pendingHospitalEvent=null;s.activeEvent=null;s.weekCompetition=false;save(s);return {text,events:[]};}
    maybeGenerateAnnualReport(s,prevDate,s.date);
    s.affinityWeek=s.week;s.weeklyAffinityGain={};s.chatAffinityWeek={};s.actionCount++;s.weekCompetition=false;
    const events=beginWeek(s);
    if(!events.length)s.logs.unshift({date:s.date,type:"week",title:"棋院与街区行程",text});
    s.E=Math.max(0,Math.min(100,s.E));if(s.E<=0&&!s.pendingHospitalEvent)s.pendingHospitalEvent={kind:"train"};save(s);return {text,events};
  }
  function buildAnnualReport(s,year){
    const yStr=String(year),recs=(s.records||[]).filter(r=>String(r.date||"").startsWith(yStr));
    const wins=recs.filter(r=>r.won).length,losses=recs.length-wins,rate=recs.length?Math.round((wins/recs.length)*100):0;
    const snap=isObj(s.yearStartSnapshot)&&Number(s.yearStartSnapshot.year)===year?s.yearStartSnapshot:{year,R:s.R,rank:s.rank};
    const startR=Number.isFinite(Number(snap.R))?Number(snap.R):s.R,endR=Number(s.R)||startR,deltaR=endR-startR;
    const startRank=Number(snap.rank)||s.rank,endRank=Number(s.rank)||startRank;
    const texts=api.annualSummaryTexts||{tiers:{},highlightTemplates:{},companionTemplates:{},buttonText:"✨ 收好报告，翻开新的一年"};
    const hasTitle=(s.worldOpenChampionDate&&String(s.worldOpenChampionDate).startsWith(yStr))||(s.domesticTitleMilestone&&String(s.domesticTitleMilestone.date||"").startsWith(yStr));
    const tierKey=(hasTitle||(endRank>startRank&&rate>=55))?"breakout":(recs.length>=4&&(rate>=50||deltaR>=20))?"rising":(recs.length>=6)?"grit":"chill";
    const tObj=(texts.tiers&&texts.tiers[tierKey])||{badge:"年度足迹",subtitle:"又一年棋路落子有声。",brotherComments:["今年辛苦啦，新的一年继续加油！"]};
    const broList=tObj.brotherComments||["新的一年继续加油！"];
    const brotherComment=broList[year%broList.length];
    const winRecs=recs.filter(r=>r.won);
    let highlightKind="none",highlightVars={};
    const broWin=winRecs.find(r=>r.opponent==="柯桔");
    if(broWin){highlightKind="beatBrother";highlightVars={event:broWin.event||"正式赛",opponent:"柯桔九段"};}
    else if(winRecs.length){
      const best=winRecs.slice().sort((a,b)=>(Number(b.dan||0)-Number(a.dan||0))||(Number(a.probability||.5)-Number(b.probability||.5)))[0];
      const oppLabel=api.danHistory&&api.danHistory.formatNameWithDan?api.danHistory.formatNameWithDan(best.opponent,best.date):(best.opponent+(best.opponentRank||""));
      highlightKind=Number(best.probability)<.30?"upset":"bestWin";
      highlightVars={event:best.event||"正式赛",opponent:oppLabel};
    }
    const hlTpl=(texts.highlightTemplates&&texts.highlightTemplates[highlightKind])||"";
    const highlightText=hlTpl.replaceAll("{{event}}",highlightVars.event||"").replaceAll("{{opponent}}",highlightVars.opponent||"");
    const msgCounts={};
    (s.messages||[]).forEach(m=>{if(m&&m.contact&&m.contact!=="柯桔"&&String(m.date||"").startsWith(yStr))msgCounts[m.contact]=(msgCounts[m.contact]||0)+1;});
    let topFriend="",topScore=0;
    Object.keys(msgCounts).forEach(n=>{if(msgCounts[n]>topScore){topScore=msgCounts[n];topFriend=n;}});
    if(!topFriend){
      const ids=api.social&&api.social.ids||{};
      const bestNpc=Object.keys(ids).filter(n=>n!=="柯桔"&&(s.unlockedContacts||[]).includes(ids[n])).sort((a,b)=>getAffinity(ids[b],s)-getAffinity(ids[a],s))[0];
      if(bestNpc&&getAffinity(ids[bestNpc],s)>=25)topFriend=bestNpc;
    }
    const compTpl=topFriend?((texts.companionTemplates&&texts.companionTemplates.hasFriend)||"这一年和{{friend}}交集最多。"):((texts.companionTemplates&&texts.companionTemplates.brotherOnly)||"这一年最常陪在身边的依然是哥哥柯桔。");
    const companionText=compTpl.replaceAll("{{friend}}",topFriend);
    return {year,wins,losses,total:recs.length,rate,startR,endR,deltaR,startRank,endRank,tierKey,badge:tObj.badge,subtitle:tObj.subtitle,highlightText,companionText,topFriend,brotherComment,buttonText:texts.buttonText||"✨ 收好报告，翻开新的一年"};
  }
  function maybeGenerateAnnualReport(s,prevDate,nextDate){
    const py=Number(String(prevDate||"").slice(0,4)),ny=Number(String(nextDate||"").slice(0,4));
    if(!py||!ny||ny<=py||py>=2021)return;
    s.annualReports=Array.isArray(s.annualReports)?s.annualReports:[];
    if(!s.annualReports.some(r=>Number(r.year)===py)){
      const report=buildAnnualReport(s,py);
      s.annualReports.unshift(report);
      s.pendingAnnualReport=report;
    }
    s.yearStartSnapshot={year:ny,R:s.R,rank:s.rank};
  }
  function advanceWeek(s,id){const actions=api.timeline.weekActions,a=actions.find(x=>x.id===id)||actions[0],units=Math.min(s.weekCompetition?4:8,a.units);let text="";if(["train","team","online"].includes(id)){const g=gain(s,units),eCost=units*(6.5-.03*(Number(s.S)||20));s.A=Math.min(100,s.A+g);s.E=Math.max(0,s.E-eCost);text=`一周投入训练，棋感慢慢沉淀下来。`;}if(id==="fitness"){s.S=Math.min(100,s.S+.15*units);s.E=Math.min(100,s.E+18);text="体能训练结束，步子和呼吸都轻快些了。";}if(id==="rest"){s.E=Math.min(100,s.E+35);s.F=Math.min(100,s.F+4);s.M=Math.min(100,s.M+(s.M<40?7:3));text="这一周留给休息，精神和体力都缓过来一些。";}if(id==="visit"){s.E=Math.min(100,s.E+8);text="见了熟人，聊棋也聊了些日常。";}s.F+=(50-s.F)*.08;s.M+=(50-s.M)*.08;s.lastScene=text;const prevDate=s.date,d=dateObj(s.date);d.setDate(d.getDate()+7);s.date=dateStr(d);s.week++;if(s.date>="2022-01-01"){s.date="2021-12-31";s.endingTriggered=true;s.pendingAnnualReport=null;s.pendingHospitalEvent=null;s.activeEvent=null;s.weekCompetition=false;save(s);return {action:a,units,events:[]};}maybeGenerateAnnualReport(s,prevDate,s.date);s.affinityWeek=s.week;s.weeklyAffinityGain={};s.chatAffinityWeek={};s.actionCount++;s.weekCompetition=false;const events=beginWeek(s);if(!events.length)s.logs.unshift({date:s.date,type:"week",title:a.label,text});s.E=Math.max(0,Math.min(100,s.E));if(s.E<=0&&!s.pendingHospitalEvent)s.pendingHospitalEvent={kind:"train"};save(s);return {action:a,units,events};}
  function publicState(s){return {name:s.name,date:s.date,week:s.week,R:s.R,rank:s.rank,records:s.records,career:s.career,rankState:s.rankState};}
  api.engine={newState:fresh,load,save,reset,beginWeek,decideEvent,advanceWeek,applySchedulePlan,rollClaw,playEvent,getEventForWeek:due,upcomingEvent,currentEvent,stageInfo,isSeedExempt,isLeagueEligible,pendingAdvancedStages,refreshWeeklyEncounterPool,basePower,actualPower,gain,winProbability:prob,random,energyWord,getAffinity,getAffinityTier,addAffinity,pickEncounter,publicState,PLUSH_CHARMS,exportState:s=>JSON.stringify(s,null,2),importState(raw){const s=JSON.parse(raw);if(!s||![1,2].includes(s.version)||typeof s.name!=="string"||typeof s.A!=="number"||!s.date)throw new Error("存档格式不正确");return migrate(s);}};
})(window);

