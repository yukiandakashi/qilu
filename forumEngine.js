(function (root) {
  "use strict";
  const api=root.QiluRPG=root.QiluRPG||{};
  const packs=()=>api.forumPacks||{userIds100:[],packs:{}};
  const fallback=[{author:"棋友",text:"棋局还是得等复盘。"}];
  function ensure(s){s.forumState=s.forumState||{};const f=s.forumState;s.forumState.posts=f.posts||[];s.forumState.flagMemory=f.flagMemory||[];s.forumState.dugFlags=f.dugFlags||[];s.forumState.authorAppearances=f.authorAppearances||{};s.forumState.usedPacks=f.usedPacks||{};s.worldOpenChampionForumCursor=Number(s.worldOpenChampionForumCursor)||0;s.leagueFirstWinDone=!!s.leagueFirstWinDone;}
  function championDateText(value){const m=String(value||"").match(/^(\d{4})-(\d{2})-(\d{2})$/);return m?`${m[1]}年${Number(m[2])}月${Number(m[3])}日`:String(value||"");}
  function playerStyleOf(s){return (s&&(s.styleNow||(s.styleProfile&&s.styleProfile.name)))||"均衡型";}
  function substitute(text,vars){let out=String(text||"").replace(/\{\{(player|playerShort|event|opponent|rating|rank|flagTarget|style)\}\}/g,(_,key)=>String(vars[key]??"" )).replace(/【赛事名称】/g,String(vars.eventName??"")).replace(/【头衔名称】/g,String(vars.titleName??"")).replace(/【对手】/g,String(vars.opponent??"")).replace(/【履历前缀】/g,String(vars.careerPrefix??"")).replace(/【兄妹对比】/g,String(vars.siblingCompare??"")).replace(/【己方队伍】/g,String(vars.teamName??"")).replace(/【队友】/g,String(vars.teammate??"")).replace(/【对手队伍】/g,String(vars.opponentTeam??"")).replace(/20XX年X月X日/g,championDateText(vars.championDate));if(vars&&vars.player&&vars.player!=="林橘")out=out.replaceAll("林橘",String(vars.player));return out;}
  function isWorldOpenChampion(match){if(!match||!match.event||!Array.isArray(match.results))return false;if(match.isChampion!==true||match.isFinalStage===false)return false;const e=match.event,title=e.title||"",women=/青岚杯|素心杯|世界女子|女子世冠/.test(title)||/women|女子/.test(e.tier||"");const world=e.tier==="world_open"||/三辰|青霄|栖云|鸣鹤|玄素|幽兰|观弈杯世界|启明|锦川|沧海新弈/.test(title);const need=Number(match.seriesRounds||match.effectiveRounds||e.rounds)||0;return world&&!women&&(match.isWorldFinal===true||match.finalSeriesPlayed===true||need>=4)&&match.results.length>0;}
  function isWorldOpenRunnerUp(match){if(!match||!match.event||!Array.isArray(match.results))return false;if(match.isChampion===true||match.finalLoss!==true||match.isFinalStage===false)return false;const e=match.event,title=e.title||"",women=/青岚杯|素心杯|世界女子|女子世冠/.test(title)||/women|女子/.test(e.tier||"");const world=e.tier==="world_open"||/三辰|青霄|栖云|鸣鹤|玄素|幽兰|观弈杯世界|启明|锦川|沧海新弈/.test(title);const need=Number(match.seriesRounds||match.effectiveRounds||e.rounds)||0;return world&&!women&&(match.isWorldFinal===true||match.finalSeriesPlayed===true||need>=4)&&match.results.length>0;}
  function playerShortOf(s){return (s&&s.nickname)||((s&&s.name)==="林橘"?"静静":(s&&s.name)||"静静");}
  function createChampionPost(s,item,index){const f=s.forumState,vars={player:s.name,playerShort:playerShortOf(s),broHandle:(s&&s.broHandle)||"骑士",style:playerStyleOf(s),event:s.worldOpenChampionTitle||"公开组世界大赛",opponent:"棋友",rating:Number(s.R||0).toFixed(1),rank:`职业${s.rank||1}段`,flagTarget:"冠军",championDate:s.worldOpenChampionDate||s.date};let seed=(s.seed^(s.week+index)*2654435761)>>>0;const used=new Set(),author=nextAuthor(s,used,seed++),title=substitute(item.title,vars),text=substitute(item.body,vars),raw=item.floors||[],floorAuthors=raw.map(()=>nextAuthor(s,used,seed++));const comments=raw.map((floor,i)=>({author:floorAuthors[i],role:"reply",level:i+1,text:substitute(floor.text,vars),quote:substitute(floor.quote||"",vars),quoteAuthor:floor.quoteAuthor||"",isFlag:false}));const key=`world-open-champion:${s.worldOpenChampionDate}:${index}`;const post={v:5,id:key,key,author,title,text,date:s.worldOpenChampionDate,comments,likes:Math.floor((s.seed+seed)%4000)+1800,packKey:"world_open_champion",triggerBucket:"world_open_champion"};f.posts.unshift(post);return post;}
  function choosePack(s,match,forced){ensure(s);const all=packs().packs||{};
    const rs=match&&Array.isArray(match.results)?match.results:[],lastR=rs[rs.length-1],ft=match&&match.formatInfo&&match.formatInfo.format_type;
    const won=rs.length?(ft==="swiss"||ft==="league"?rs.filter(r=>r.won).length*2>=rs.length:!!(lastR&&lastR.won)):false;
    let category=match?(won?"win_normal":"lose"):"daily";
    if(match&&/联棋|混双|双人/.test(match.event&&match.event.title||""))category="pair_go";
    const winRec=rs.slice().reverse().find(r=>r.won);
    if(match&&won&&winRec&&winRec.probability<.35&&all.win_upset)category="win_upset";
    const directBuckets=["upset_win","player_win","player_lose","pair_go","brother_daily","general_daily","controversy"];
    if(forced&&directBuckets.includes(forced))category=forced;
    const bucket=directBuckets.includes(category)?category:(api.forumBucketMap||{})[category]||"general_daily";
    const imported=category==="daily"?[...(api.forumBuckets||{}).general_daily||[],...(api.forumBuckets||{}).brother_daily||[]]:(api.forumBuckets||{})[bucket]||[];
    const curYear=Number(String(s.date||"2015").slice(0,4))||2015,nick=playerShortOf(s),list=(directBuckets.includes(category)?[]:(all[category]||[])).concat(imported).filter(it=>!it||((!it.requiresNickname||it.requiresNickname===nick)&&(!it.minYear||curYear>=Number(it.minYear))));if(!list.length)return [category,null];
    const f=s.forumState,used=f.usedPacks[category]||(f.usedPacks[category]=[]);
    let available=list.map((item,index)=>({item,index})).filter(x=>!used.includes(x.index));
    if(!available.length){used.length=0;available=list.map((item,index)=>({item,index}));}
    const slot=(s.seed+s.week+f.posts.length)%available.length,chosen=available[slot];used.push(chosen.index);
    return [category,chosen.item];}
  function nextAuthor(s,used,seed){const ids=packs().userIds100||[];if(!ids.length)return "棋友";
    let min=Infinity,candidates=[];ids.forEach((id,i)=>{if(used.has(id))return;const n=s.forumState.authorAppearances[id]||0;if(n<min){min=n;candidates=[{id,i}]}else if(n===min)candidates.push({id,i});});
    if(!candidates.length)return "匿名棋友";const chosen=candidates[Math.abs(seed)%candidates.length].id;used.add(chosen);s.forumState.authorAppearances[chosen]=(s.forumState.authorAppearances[chosen]||0)+1;return chosen;}
  function titleName(title){const value=String(title||"");for(const [pattern,name] of [[/名人战/,"名人"],[/棋圣战/,"棋圣"],[/国手赛/,"国手"],[/潮湾杯/,"大棋士"],[/清风杯/,"棋王"],[/凌星战/,"凌星"]])if(pattern.test(value))return name;return `${value}冠军`;}
  function isDomesticTitle(match){const e=match&&match.event;if(!e||match.isChampion===false||match.isFinalStage===false)return false;const need=Number(match.seriesRounds||match.effectiveRounds||e.rounds)||0;return e.tier==="domestic_major"&&!/女子|女.|女棋手/.test(e.title||"")&&(need>=4||match.challengeWon===true)&&(match.isChampion===true||(match.results&&match.results.length>0&&match.results.every(r=>r.won===true)));}
  function leagueTeammate(s,year){const roster=api.leagueRosters,rawPlayers=roster&&roster.getTeammates?roster.getTeammates(s.teamName,year):[],players=rawPlayers.filter(n=>n&&!/^pro_\d+$/.test(String(n)));if(players.includes("柯桔"))return "柯桔";const ids=api.social&&api.social.ids||{};const unlocked=s.unlockedContacts||[];const familiar=players.filter(n=>ids[n]&&unlocked.includes(ids[n])&&Number((s.affinity||{})[ids[n]])>=60).sort((a,b)=>Number((s.affinity||{})[ids[b]])-Number((s.affinity||{})[ids[a]]));return familiar[0]||players[0]||"队友";}
  function createMilestonePost(s,item,bucket,index,vars){const f=s.forumState,used=new Set();let seed=(s.seed^(s.week+index)*2654435761)>>>0;const author=item.author||nextAuthor(s,used,seed++),raw=item.floors||[];const floorAuthors=raw.map(fl=>fl.author||nextAuthor(s,used,seed++));const comments=raw.map((floor,i)=>{const target=Number(floor.replyTo),actual=Number.isInteger(target)?target-1:-1;return {author:floorAuthors[i],role:"reply",level:i+1,text:substitute(floor.text,vars),quote:actual>=0&&actual<raw.length?substitute(raw[actual].text,vars):"",quoteAuthor:actual>=0&&actual<floorAuthors.length?floorAuthors[actual]:"",isFlag:false};});const key=`milestone:${bucket}:${s.date}:${index}`;const post={v:5,id:key,key,author,title:substitute(item.title,vars),text:substitute(item.body,vars),date:s.date,comments,likes:bucket==="domestic_title"?Math.floor((s.seed+seed)%3000)+2500:bucket==="world_open_runnerup"?Math.floor((s.seed+seed)%3200)+1600:Math.floor((s.seed+seed)%4000)+4500,packKey:bucket,triggerBucket:bucket};f.posts.unshift(post);return post;}
  function createRunnerUpPost(s,item,index){const vars={player:s.name,playerShort:playerShortOf(s),broHandle:(s&&s.broHandle)||"骑士",style:playerStyleOf(s),event:s.worldOpenRunnerUpTitle||"公开组世界大赛",opponent:"对手",rating:Number(s.R||0).toFixed(1),rank:`职业${s.rank||1}段`,flagTarget:"世界冠军"};return createMilestonePost(s,item,"world_open_runnerup",index,vars);}
  function publishDomesticTitle(s,match){const e=match.event,last=match.results[match.results.length-1],name=titleName(e.title||"国内公开大赛"),opponent=api.danHistory&&api.danHistory.formatNameWithDan?api.danHistory.formatNameWithDan(last.opponent,last.date):last.opponent||"对手",hasWorld=!!s.worldOpenChampionDate;const vars={player:s.name,playerShort:playerShortOf(s),broHandle:(s&&s.broHandle)||"骑士",style:playerStyleOf(s),eventName:e.title,titleName:name,opponent,careerPrefix:hasWorld?`本来就已经有世界冠军在手，现在又把含金量拉满的国内传统头衔${name}收入囊中。`:`以前还有人说她缺个硬邦邦的公开大赛冠军压阵，现在直接把含金量拉满的${name}收入囊中。`,siblingCompare:hasWorld?`哥是世界冠军，妹现在世界冠军加上国内${name}全齐活了。`:`哥是世界冠军，妹现在也实打实拿下国内公开${name}了。`};const posts=(api.milestoneForumPosts||{}).domestic_title||[];for(let i=Math.min(3,posts.length)-1;i>=0;i--)createMilestonePost(s,posts[i],"domestic_title",i,vars);s.domesticTitleMilestone={date:s.date,eventTitle:e.title,titleName:name,opponent};}
  function publishLeagueFirstWin(s,match){const e=match.event,win=match.results.find(r=>r.won),year=Number(String(win.date||s.date).slice(0,4)),roster=api.leagueRosters;let otherTeam=roster&&roster.getPlayerTeam?roster.getPlayerTeam(win.opponent,year):null;if(!otherTeam||otherTeam===s.teamName){const season=roster&&roster.getSeason?roster.getSeason(year):null;otherTeam=Object.keys(season&&season.teams||{}).find(t=>t!==s.teamName)||"对手队伍";}const opponent=api.danHistory&&api.danHistory.formatNameWithDan?api.danHistory.formatNameWithDan(win.opponent,win.date):win.opponent||"对手",vars={player:s.name,playerShort:playerShortOf(s),broHandle:(s&&s.broHandle)||"骑士",style:playerStyleOf(s),teamName:s.teamName||"所属围甲队",teammate:leagueTeammate(s,year),opponent,opponentTeam:otherTeam};const posts=(api.milestoneForumPosts||{}).league_first_win||[];for(let i=posts.length-1;i>=0;i--)createMilestonePost(s,posts[i],"league_first_win",i,vars);s.leagueFirstWinDone=true;s.leagueFirstWinDetails={date:s.date,eventTitle:e.title,opponent,opponentTeam:otherTeam};}
  function pinLatestMilestone(s){const d=s.domesticTitleMilestone,l=s.leagueFirstWinDetails,useLeague=!!l&&(!d||String(l.date)>=String(d.date)),bucket=useLeague?"league_first_win":d?"domestic_title":"",date=useLeague?l&&l.date:d&&d.date;if(!bucket)return;const prefix=`milestone:${bucket}:${date}:`,posts=s.forumState.posts,pinned=posts.filter(p=>p.key&&p.key.startsWith(prefix));if(pinned.length)s.forumState.posts=pinned.concat(posts.filter(p=>!p.key||!p.key.startsWith(prefix)));}
  function hasEarlierLeagueWin(s,match){const current=new Set((match.results||[]).map(r=>`${r.date}|${r.opponent}`));return (s.records||[]).some(r=>r.won&&(r.tier==="league"||(/围甲/.test(r.event||"")&&!/女子/.test(r.event||"")))&&!current.has(`${r.date}|${r.opponent}`));}
  function publishDerbyIfNeeded(s,match){
    const derbyHit=match&&Array.isArray(match.results)&&match.results.slice().reverse().find(r=>r.opponent==="柯桔");
    if(!derbyHit||!api.brotherDerby)return false;
    const dKey=`derby:${s.date}:${match.event.title}`;
    if(s.forumState.posts.some(p=>p.key===dKey))return false;
    const pool=derbyHit.won?(api.brotherDerby.forumWin||[]):(api.brotherDerby.forumLoss||[]);
    if(!pool.length)return false;
    const idx=(Number(s.week)||1)%pool.length,tpl=pool[idx],used=new Set();
    let seed=(s.seed^s.week*2654435761)>>>0;
    const vars={player:s.name,playerShort:playerShortOf(s),broHandle:(s&&s.broHandle)||"骑士",style:playerStyleOf(s),event:match.event.title||"正式大赛"};
    const author=nextAuthor(s,used,seed++);
    const comments=(tpl.floors||[]).map((t,i)=>({author:nextAuthor(s,used,seed++),role:"reply",level:i+1,text:substitute(t,vars),quote:"",quoteAuthor:"",isFlag:false}));
    s.forumState.posts.unshift({v:5,id:dKey,key:dKey,author,title:substitute(tpl.title,vars),text:substitute(tpl.body,vars),date:s.date,comments,likes:Math.floor((s.seed+seed)%2800)+1600,packKey:"brother_derby",triggerBucket:derbyHit.won?"player_win":"player_lose"});
    return true;
  }
  function publishNemesisIfNeeded(s,match){
    ensure(s);
    if(!match||!Array.isArray(match.results)||!match.results.length)return false;
    const coreList=(api.npcProfiles&&Array.isArray(api.npcProfiles.players)&&api.npcProfiles.players.length)?api.npcProfiles.players.map(p=>p.name):["柯桔","明毓行","乐步庭","齐延煜","戈故","段云远","何源桓","柏笃","秦惟礼","于者辽"];
    const coreSet=new Set(coreList);
    const lostOpps=[...new Set(match.results.filter(r=>r&&!r.won&&coreSet.has(r.opponent)).map(r=>r.opponent))];
    if(!lostOpps.length)return false;
    let posted=false;
    for(const opp of lostOpps){
      const seen=new Set();
      let total=0,wins=0,expectedWins=0;
      for(const r of (s.records||[])){
        if(!r||r.opponent!==opp)continue;
        if(opp==="于者辽"&&String(r.date||"")<"2015-07-25")continue;
        const k=`${r.date||""}|${r.event||""}|${r.round||0}|${r.opponent}`;
        if(seen.has(k))continue;
        seen.add(k);
        total++;
        if(r.won)wins++;
        const bp=Number.isFinite(Number(r.baseProbability))?Number(r.baseProbability):(Number.isFinite(Number(r.probability))?Number(r.probability):0.5);
        expectedWins+=bp;
      }
      const tier=(total>=12&&wins<=3)?"m12":(total>=10&&wins<=2)?"m10":(total>=5&&wins===0)?"m5":"";
      if(!tier||wins>expectedWins-2)continue;
      const nKey=`nemesis:${opp}:${tier}`;
      if(s.forumState.posts.some(p=>p.key===nKey))continue;
      const used=new Set();
      let seed=(s.seed^(s.week+total)*2654435761)>>>0;
      const author=nextAuthor(s,used,seed++);
      const vars={player:s.name,playerShort:playerShortOf(s),broHandle:(s&&s.broHandle)||"骑士",style:playerStyleOf(s),opponent:opp,event:(match.event&&match.event.title)||"正式赛"};
      const title=wins===0
        ?`【讨论】{{player}}到底什么时候才能赢${opp}啊？正式赛已经${total}连败了`
        :`【讨论】{{player}}是不是有点怵${opp}啊？交手${total}次才赢了${wins}盘`;
      const body=wins===0
        ?`刚翻了一下历史交手记录，算上今天{{event}}这盘，{{player}}正式赛碰上${opp}已经0胜${total}负了。明明打别人下得挺顺的，一遇上${opp}节奏就容易被对方牵着走，后半盘总差那么一口气。`
        :`刚去翻了一下两人正式赛战绩，算上今天{{event}}这盘，交手${total}次，{{player}}只拿到${wins}胜${total-wins}负。看棋谱也不是实力差得多远，就是一碰上${opp}的行棋节奏，经常感觉哪儿都不太舒服。`;
      const rawFloors=[
        `抽签表出来的时候我就隐约觉得这盘不好下，结果还真应验了。`,
        `其实{{player}}打别人状态挺好的，就是碰上${opp}好像总会被拖进对方熟悉的步调里。`,
        `棋坛里本来就讲究个一物降一物，谁还没一两个看着就头疼的对手啊。`,
        `别急，慢慢来吧，哪天真把${opp}这关啃下来，肯定比赢普通比赛还痛快。`
      ];
      const comments=rawFloors.map((t,i)=>({author:nextAuthor(s,used,seed++),role:"reply",level:i+1,text:substitute(t,vars),quote:"",quoteAuthor:"",isFlag:false}));
      s.forumState.posts.unshift({v:5,id:nKey,key:nKey,author,title:substitute(title,vars),text:substitute(body,vars),date:s.date,comments,likes:Math.floor((s.seed+seed)%380)+95,packKey:"nemesis",triggerBucket:"player_lose"});
      posted=true;
    }
    return posted;
  }
  function generate(s,match,forcedPack,options){ensure(s);options=options||{};
    const postedDerby=publishDerbyIfNeeded(s,match);
    const postedNemesis=publishNemesisIfNeeded(s,match);
    if(match&&isDomesticTitle(match)){const key=`milestone:domestic_title:${s.date}`;if(!s.forumState.posts.some(p=>p.key===key)){publishDomesticTitle(s,match);s.forumState.posts=s.forumState.posts.slice(0,100);api.engine.save(s);}return s.forumState.posts;}
    if(match&&match.event&&match.event.tier==="league"&&!/女子/.test(match.event.title||"")&&!s.leagueFirstWinDone&&Array.isArray(match.results)&&match.results.some(r=>r.won)){if(hasEarlierLeagueWin(s,match)){s.leagueFirstWinDone=true;}else{publishLeagueFirstWin(s,match);s.forumState.posts=s.forumState.posts.slice(0,100);api.engine.save(s);return s.forumState.posts;}}
    const wcKey=match&&match.event?`${s.date}|${match.event.title}`:"";
    if(isWorldOpenChampion(match)&&s.worldOpenChampionKey!==wcKey){
      s.worldOpenChampionKey=wcKey;s.worldOpenChampionDate=s.date;s.worldOpenChampionTitle=match.event.title;
      s.worldOpenChampionCount=(Number(s.worldOpenChampionCount)||0)+1;
      s.milestoneCounts=s.milestoneCounts||{semifinal:0,worldChamp:0,domesticTitle:0,beatBrother:0};
      s.milestoneCounts.worldChamp=Math.max(Number(s.milestoneCounts.worldChamp)||0,s.worldOpenChampionCount);
      const tier=Math.min(3,s.worldOpenChampionCount);
      s.worldOpenChampionTier=tier;s.worldOpenChampionForumCursor=0;s.worldOpenChampionForumLastWeek=(Number(s.week)||1)+1;
      const tierPosts=(api.worldOpenChampionPosts||[]).filter(p=>(p.champTier||1)===tier);
      for(let i=Math.min(3,tierPosts.length)-1;i>=0;i--){createChampionPost(s,tierPosts[i],`${tier}-${i}`);s.worldOpenChampionForumCursor++;}
      if(api.newsEngine&&api.newsEngine.addWorldChampion)api.newsEngine.addWorldChampion(s);
    }else if(isWorldOpenRunnerUp(match)&&s.worldOpenRunnerUpKey!==wcKey){
      s.worldOpenRunnerUpKey=wcKey;s.worldOpenRunnerUpDate=s.date;s.worldOpenRunnerUpTitle=match.event.title;
      s.worldOpenRunnerUpForumCursor=0;s.worldOpenRunnerUpForumLastWeek=(Number(s.week)||1)+1;
      const ruPosts=(api.milestoneForumPosts&&api.milestoneForumPosts.world_open_runnerup)||[];
      for(let i=Math.min(3,ruPosts.length)-1;i>=0;i--){createRunnerUpPost(s,ruPosts[i],i);s.worldOpenRunnerUpForumCursor++;}
      s.forumState.posts=s.forumState.posts.slice(0,100);api.engine.save(s);return s.forumState.posts;
    }
    const curTier=Number(s.worldOpenChampionTier)||Math.min(3,Math.max(1,Number(s.worldOpenChampionCount)||1));
    const archive=(api.worldOpenChampionPosts||[]).filter(p=>(p.champTier||1)===curTier);
    if(s.worldOpenChampionDate&&archive.length>s.worldOpenChampionForumCursor&&Number(s.week)>Number(s.worldOpenChampionForumLastWeek||s.week)){createChampionPost(s,archive[s.worldOpenChampionForumCursor],`${curTier}-${s.worldOpenChampionForumCursor}`);s.worldOpenChampionForumCursor++;s.worldOpenChampionForumLastWeek=Number(s.week);}
    const ruArchive=(api.milestoneForumPosts&&api.milestoneForumPosts.world_open_runnerup)||[];
    if(s.worldOpenRunnerUpDate&&ruArchive.length>Number(s.worldOpenRunnerUpForumCursor||0)&&Number(s.week)>Number(s.worldOpenRunnerUpForumLastWeek||s.week)){createRunnerUpPost(s,ruArchive[s.worldOpenRunnerUpForumCursor],s.worldOpenRunnerUpForumCursor);s.worldOpenRunnerUpForumCursor++;s.worldOpenRunnerUpForumLastWeek=Number(s.week);}
    if(postedDerby||postedNemesis){s.forumState.posts=s.forumState.posts.slice(0,100);api.engine.save(s);return s.forumState.posts;}
    const weekKey=`${s.date}|${match?match.event.title:forcedPack||"daily"}${options.allowSameWeek?`|refresh-${s.forumState.posts.length}`:""}`;if(!options.allowSameWeek&&s.forumState.posts.some(p=>p.key===weekKey))return s.forumState.posts;const [packKey,item]=choosePack(s,match,forcedPack);
    if(!item)return s.forumState.posts;
    const records=match&&match.results||[],last=records[records.length-1]||{},isWinPost=packKey==="win_normal"||packKey==="win_upset"||packKey==="player_win"||packKey==="upset_win",isLosePost=packKey==="lose"||packKey==="player_lose";
    const matchedRec=isWinPost?(records.slice().reverse().find(r=>r.won)||last):isLosePost?(records.slice().reverse().find(r=>!r.won)||last):last;
    const nick=playerShortOf(s),vars={player:s.name,playerShort:nick,style:playerStyleOf(s),event:match?match.event.title:(forcedPack||"棋院日常"),opponent:(matchedRec&&matchedRec.opponent)||"棋友",rating:Number(s.R||0).toFixed(1),rank:`职业${s.rank||1}段`,flagTarget:"升段或赢下一位强手"};
    let seed=(s.seed^s.week*2654435761)>>>0,used=new Set();const author=nextAuthor(s,used,seed++);const title=substitute(item.title,vars),text=substitute(item.body,vars),rawFloors=(item.floors||fallback).filter(fl=>!fl||!fl.requiresNickname||fl.requiresNickname===nick);
    const floorAuthors=rawFloors.map(()=>nextAuthor(s,used,seed++));
    const floors=rawFloors.map((floor,i)=>{const target=Number.isInteger(floor.replyTo)?floor.replyTo:(i>0?i-1:null),reply=target===null?null:rawFloors[target];return {author:floorAuthors[i],role:floor.role||"reply",level:i+1,text:substitute(floor.text,vars),quote:reply?substitute(reply.text,vars):"",quoteAuthor:reply?floorAuthors[target]:"",isFlag:!!floor.isFlag};});
    const triggerBucket=item.triggerBucket||(directBuckets.includes(packKey)?packKey:(api.forumBucketMap||{})[packKey])||"general_daily";const post={v:5,id:weekKey,key:weekKey,author,title,text,date:s.date,comments:floors,likes:Math.floor((s.seed+seed)%28)+3,packKey,triggerBucket};s.forumState.posts.unshift(post);
    const flag=floors.find(f=>f.isFlag);if(flag)s.forumState.flagMemory.push({author:flag.author,claim:flag.text,targetType:s.rank<2?"rank":"strong_win",targetValue:s.rank<2?2:(last.opponent||"柯桔"),createdWeek:s.week});
    pinLatestMilestone(s);s.forumState.posts=s.forumState.posts.slice(0,100);api.engine.save(s);return s.forumState.posts;}
  function checkMilestones(s){ensure(s);const hit=[];s.forumState.flagMemory.forEach((f,i)=>{if(s.forumState.dugFlags.includes(i))return;const yes=f.targetType==="rank"?s.rank>=f.targetValue:f.targetType==="rating"?s.R>=f.targetValue:f.targetType==="strong_win"?s.records.some(r=>r.won&&r.opponent===f.targetValue):false;if(!yes)return;s.forumState.dugFlags.push(i);hit.push({id:"dig-"+i,key:"dig-"+i,author:"围棋论坛考古队",title:"洛阳铲挖坟：原帖还在",date:s.date,text:`当时「${f.author}」说：“${f.claim}”——现在${s.name}已经达成目标，原帖挖出来了。`,comments:[{author:f.author,text:"这帖我认，后面确实下出来了。",level:1},{author:"数据流棋迷",text:"时间线和结果都对上了，记录一下。",level:2}],likes:42});});if(hit.length)s.forumState.posts=hit.concat(s.forumState.posts).slice(0,100);api.engine.save(s);return hit;}
  function addInterviewPost(s,note,player){ensure(s);const id=`interview:${s.date}:${s.pendingInterview&&s.pendingInterview.sceneKey||"scene"}`;if(s.forumState.posts.some(x=>x.id===id))return;const post={v:5,id,key:id,author:"\u68cb\u9662\u91c7\u8bbf\u73b0\u573a",title:`\u8d5b\u540e\u91c7\u8bbf\u98ce\u5411\uff1a${player}\u7684\u56de\u7b54\u5f15\u70ed\u8bae`,text:note,date:s.date,comments:[],likes:1288,triggerBucket:"interview"};s.forumState.posts.unshift(post);s.forumState.posts=s.forumState.posts.slice(0,100);api.engine.save(s);return post;}
  api.forumEngine={authors:[],generate,checkMilestones,substitute,choosePack,addInterviewPost,publishNemesisIfNeeded};
})(window);
