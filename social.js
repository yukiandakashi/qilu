(function (root) {
  "use strict";
  const api = root.QiluRPG = root.QiluRPG || {};
  let activeState = null;
  const names = ["柯桔", "何源桓", "于者辽", "段云远", "乐步庭", "齐延煜", "戈故", "明毓行", "秦惟礼", "柏笃"];
  const groups = [
    { name: "饭醉团伙", label: "饭醉团伙", mark: "饭", icon: "🍲" },
    { name: "职业棋手交流群", label: "职业棋手交流群（218）", mark: "群", icon: "🏆" },
    { name: "00后让天下一先", label: "00后让天下一先（6）", mark: "00", icon: "🐣" }
  ];
  const groupNames = groups.map(g => g.name);
  function isGroup(name){ return groupNames.includes(name); }
  const ids = {"柯桔":"kejie", "何源桓":"liao", "于者辽":"tu", "段云远":"dang", "乐步庭":"lian", "齐延煜":"fan", "戈故":"yang", "明毓行":"mi", "秦惟礼":"li", "柏笃":"ding"};
  const topics = ["聊最近比赛", "问问近况", "约见面 / 下棋", "随口吐槽"];
  const onlineNames = [
    {name:"柯桔",id:"kejie",handle:"骑士",rating:2800}, {name:"段云远",id:"dang",handle:"蜀道行",rating:2650},
    {name:"何源桓",id:"liao",handle:"破军",rating:2540}, {name:"于者辽",id:"tu",handle:"秋水濠上",rating:2240},
    {name:"乐步庭",id:"lian",handle:"快哉风",rating:2604}, {name:"齐延煜",id:"fan",handle:"溪山行旅",rating:2610},
    {name:"戈故",id:"yang",handle:"西西弗斯",rating:2500}, {name:"明毓行",id:"mi",handle:"天钺",rating:2659},
    {name:"秦惟礼",id:"li",handle:"清风明月",rating:2500}, {name:"柏笃",id:"ding",handle:"夜航船",rating:2550}
  ];
  function pack(name) { const data=(api.socialPacks||{})[name]||{}; return new Proxy(data,{get(target,property,receiver){
    if((property==="foxAfterWin"||property==="foxAfterLose")&&activeState&&activeState.lastFoxGame&&activeState.lastFoxGame.opponent===name&&activeState.lastFoxGame.postgameText)return activeState.lastFoxGame.postgameText;
    return Reflect.get(target,property,receiver);
  }}); }
  const DEFAULT_PINS = ["柯桔", "00后让天下一先", "饭醉团伙"];
  function ensure(s) { s.messages=s.messages||[]; s.topicWeek=s.topicWeek||{}; s.readMessages=s.readMessages||{}; s.inviteWeek=s.inviteWeek||{}; s.foxRefusedWeek=s.foxRefusedWeek||{}; s.wechatRotation=s.wechatRotation||{}; s.foxResultRotation=s.foxResultRotation||{}; s.socialActivityWeek=s.socialActivityWeek||{}; if(!Array.isArray(s.pinnedContacts))s.pinnedContacts=DEFAULT_PINS.slice(); }
  function isPinned(s,name){ ensure(s); return s.pinnedContacts.includes(name); }
  function togglePin(s,name){ ensure(s); const idx=s.pinnedContacts.indexOf(name); if(idx>=0)s.pinnedContacts.splice(idx,1); else s.pinnedContacts.push(name); if(api.engine&&api.engine.save)api.engine.save(s); return idx<0; }
  function messageTime(s,longGap,minGap,baseMessage){const today=String(s.date||"");let clock=s.wechatClock;if(baseMessage&&Number.isFinite(Number(minGap))){const baseDate=String(baseMessage.date||today),parts=String(baseMessage.time||"12:00").split(":"),baseMinutes=Number(parts[0])*60+Number(parts[1]);clock=s.wechatClock={date:baseDate,minutes:Number.isFinite(baseMinutes)?baseMinutes:720};const gap=Number(minGap)+Math.floor((api.engine.random(s)||0)*121);clock.minutes+=gap;while(clock.minutes>1410){clock.minutes-=1440;const d=new Date(`${clock.date}T00:00:00`);d.setDate(d.getDate()+1);clock.date=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;} }else if(!clock||clock.date!==today||!Number.isFinite(Number(clock.minutes))){const start=540+Math.floor((api.engine.random(s)||0)*301);clock=s.wechatClock={date:today,minutes:start};}else{const step=longGap?15+Math.floor((api.engine.random(s)||0)*31):1+Math.floor((api.engine.random(s)||0)*4);clock.minutes=Math.min(1410,Number(clock.minutes)+step);}const minutes=Math.min(1410,Math.max(0,Number(clock.minutes)));return `${String(Math.floor(minutes/60)).padStart(2,"0")}:${String(minutes%60).padStart(2,"0")}`;}
  function weekCount(s){s.weeklyWechatSends=s.weeklyWechatSends||{};return Number(s.weeklyWechatSends[s.week]||0);}
  function dynamicName(name,s){const g=groups.find(x=>x.name===name);if(g)return g.label;const id=ids[name];if(name==="柯桔")return "哥哥";if(name==="乐步庭")return "乐乐哥";if(name==="戈故")return "戈故";if(id&&api.danHistory){const dan=api.danHistory.getDan(name,s.date);return dan?`${name}${api.danHistory.danText(dan)}`:name;}return name;}
  function thread(s,name) { ensure(s); return s.messages.filter(m=>m.contact===name).slice(-80); }
  function preview(s,name) { const t=thread(s,name); if(!t.length)return "还没有聊天记录"; const last=t[t.length-1]; if(last.system)return last.system; const body=last.image?"[图片]":last.voice?`[语音 ${last.voice}]`:last.card?`[${last.card.tag||"卡片"}]`:last.text; return isGroup(name)&&last.from&&!last.outgoing?`${last.from}: ${body}`:body; }
  function contacts(s) { ensure(s); const single=names.filter(name=>name==="柯桔"||(s.unlockedContacts||[]).includes(ids[name])).map(name=>({name,label:dynamicName(name,s),mark:name.slice(-1),preview:preview(s,name),time:(thread(s,name).slice(-1)[0]||{}).time||"",unread:s.messages.filter(m=>m.contact===name&&!m.outgoing&&!m.system&&m.status!=="read").length,isGroup:false,pinned:isPinned(s,name)})); const activeGroups=groups.filter(g=>s.messages.some(m=>m.contact===g.name)).map(g=>({name:g.name,label:g.label,mark:g.mark,icon:g.icon,preview:preview(s,g.name),time:(thread(s,g.name).slice(-1)[0]||{}).time||"",unread:s.messages.filter(m=>m.contact===g.name&&!m.outgoing&&!m.system&&m.status!=="read").length,isGroup:true,pinned:isPinned(s,g.name)})); const all=single.concat(activeGroups),pins=s.pinnedContacts||[]; return all.sort((a,b)=>{const pa=pins.indexOf(a.name),pb=pins.indexOf(b.name);if(pa>=0&&pb>=0)return pa-pb;if(pa>=0)return -1;if(pb>=0)return 1;return 0;}); }
  function addGroupMessage(s,groupName,entry,fixedDate,fixedTime){ ensure(s); const d=fixedDate||s.date,t=fixedTime||entry.time||"18:00"; const msg={date:d,time:t,contact:groupName,from:entry.from||"",text:entry.text||"",image:entry.image||"",caption:entry.caption||"",voice:entry.voice||"",card:entry.card||null,system:entry.system||"",outgoing:!!entry.outgoing,status:(entry.outgoing||entry.system)?"read":"unread",isGroup:true}; s.messages.push(msg); return msg; }
  function addIncomingImage(s,name,image,caption,fixedStamp){ ensure(s); const stamp=fixedStamp||messageTime(s,true),date=typeof stamp==="object"?stamp.date:s.date,time=typeof stamp==="object"?stamp.time:stamp; const msg={date,time,contact:name,from:name,text:"",image,caption:caption||"",outgoing:false,status:"unread"}; s.messages.push(msg); api.engine.save(s); return msg; }
  function markRead(s,name) { ensure(s); s.readMessages[name]=true;s.messages.forEach(m=>{if(m.contact===name&&!m.outgoing)m.status="read";});api.engine.save(s); }
  function pairEligible(s,name,row){if(!row)return true;if(row.minYear){const y=Number(String((s&&s.date)||"2015").slice(0,4))||2015;if(y<Number(row.minYear))return false;}if(!row.condition)return true;if(/对局获胜/.test(row.condition)){const rec=(s.records||[]).find(r=>r&&r.opponent===name);return !!(rec&&rec.won);}return true;}
  function sentOpeningsSet(s,name){const set=new Set();(s.messages||[]).forEach(m=>{if(m&&m.contact===name&&m.outgoing&&m.text)set.add(String(m.text).trim());});return set;}
  function openingOptions(s,name){const rows=((api.wechatPairs||{})[name]||[]);if(!rows.length)return [];const eligible=rows.map((x,i)=>({row:x,index:i})).filter(x=>pairEligible(s,name,x.row));if(!eligible.length)return [];s.wechatPairBags=s.wechatPairBags||{};let bag=s.wechatPairBags[name];const eligSet=new Set(eligible.map(x=>x.index));if(!bag||!Array.isArray(bag.order)||bag.totalRows!==rows.length){const seen=sentOpeningsSet(s,name);let fresh=eligible.filter(x=>!seen.has(String(x.row.player_opening||"").trim())).map(x=>x.index);if(!fresh.length)fresh=eligible.map(x=>x.index);for(let i=fresh.length-1;i>0;i--){const j=Math.floor(api.engine.random(s)*(i+1));[fresh[i],fresh[j]]=[fresh[j],fresh[i]];}if(bag&&bag.last===fresh[0]&&fresh.length>1)[fresh[0],fresh[1]]=[fresh[1],fresh[0]];bag=s.wechatPairBags[name]={order:fresh,cursor:0,last:bag?bag.last:null,totalRows:rows.length};}let rem=bag.order.slice(bag.cursor||0).filter(idx=>eligSet.has(idx));if(!rem.length){const allIdx=eligible.map(x=>x.index);for(let i=allIdx.length-1;i>0;i--){const j=Math.floor(api.engine.random(s)*(i+1));[allIdx[i],allIdx[j]]=[allIdx[j],allIdx[i]];}if(bag.last===allIdx[0]&&allIdx.length>1)[allIdx[0],allIdx[1]]=[allIdx[1],allIdx[0]];bag=s.wechatPairBags[name]={order:allIdx,cursor:0,last:bag.last,totalRows:rows.length};rem=allIdx;}return rem.slice(0,3).map(idx=>({index:idx,text:rows[idx].player_opening,reply:rows[idx].npc_reply,turns:rows[idx].turns||null}));}
  function sendOpening(s,name,index){ensure(s);const count=weekCount(s);if(count>=2)return {blocked:true,replies:[]};const rows=((api.wechatPairs||{})[name]||[]);const opts=openingOptions(s,name),pick=opts.find(x=>x.index===index);if(!pick)return {blocked:true,replies:[]};const stamp=messageTime(s,true);s.weeklyWechatSends[s.week]=count+1;s.wechatPairCursor=s.wechatPairCursor||{};s.wechatPairCursor[name]=(pick.index+1)%rows.length;const bag=s.wechatPairBags&&s.wechatPairBags[name];if(bag&&Array.isArray(bag.order)){const pos=bag.order.indexOf(pick.index,bag.cursor||0);if(pos>=0)bag.order.splice(pos,1);bag.last=pick.index;}s.messages.push({date:s.date,time:stamp,contact:name,from:"妹妹",text:pick.text,outgoing:true,status:"unread"});const id=ids[name];if(id&&name!=="柯桔"){api.engine.addAffinity(id,s,.5,"wechat");s.socialActivityWeek[id]=s.week;}api.engine.save(s);const rest=Array.isArray(pick.turns)&&pick.turns.length?pick.turns.slice(1):(pick.reply||[]);return {blocked:false,replies:rest,opening:pick.text};}
  function sendReply(s,name,text,fixedStamp){const stamp=fixedStamp||messageTime(s,false),date=typeof stamp==="object"?stamp.date:s.date,time=typeof stamp==="object"?stamp.time:stamp;s.messages.push({date,time,contact:name,from:"妹妹",text,outgoing:true,status:"read",replyToIncoming:true});api.engine.save(s);return true;}
  function affinityBand(s,name){if(name==="柯桔")return "high";const id=ids[name],value=id?api.engine.getAffinity(id,s):0;return value>=70?"high":value>=40?"mid":"low";}
  function replyList(s,name,topic) { const key=topic===topics[0]?"match":topic===topics[2]?"invite":"daily",record=pack(name),tier=affinityBand(s,name),list=record.wechat&&record.wechat[key]&&record.wechat[key][tier]; if(!list||!list.length)return ["最近还好，刚复盘完一盘。", "棋院见面再慢慢聊。"];
    // Persist a shuffled bag for each contact/topic; a saved game hears every
    // bubble group once before a new cycle begins.
    const rotationKey=name+"|"+key+"|"+tier; let state=s.wechatRotation[rotationKey];
    if(!state||state.order.length!==list.length||state.cursor>=state.order.length) {
      const order=list.map((_,i)=>i);
      for(let i=order.length-1;i>0;i--){const j=Math.floor(api.engine.random(s)*(i+1));[order[i],order[j]]=[order[j],order[i]];}
      if(state&&state.last===order[0]&&order.length>1)[order[0],order[1]]=[order[1],order[0]];
      state=s.wechatRotation[rotationKey]={order:order,cursor:0,last:state?state.last:null};
    }
    const index=state.order[state.cursor++]; state.last=index;
    const pick=list[index]; return Array.isArray(pick)?pick.slice():[pick]; }
  function outgoingText(topic) { return ({"聊最近比赛":"最近比赛感觉怎么样？","问问近况":"最近过得怎么样？","约见面 / 下棋":"有空见面下一盘吗？","随口吐槽":"今天训练有点累，随便聊聊。"})[topic]||topic; }
  function send(s,name,topic) { activeState=s; ensure(s); const key=`${s.date}|${name}|${topic}`; if(s.topicWeek[key])return {duplicate:true,replies:[]}; s.topicWeek[key]=true;
    s.messages.push({date:s.date,time:messageTime(s,true),contact:name,from:"妹妹",text:outgoingText(topic),outgoing:true,status:"unread"});
    const list=replyList(s,name,topic);const id=ids[name],count=s.chatAffinityWeek[id]||0;if(id&&name!=="柯桔")s.socialActivityWeek[id]=s.week;if(id&&name!=="柯桔"&&count<2){api.engine.addAffinity(id,s,.5,"wechat");s.chatAffinityWeek[id]=count+1;}
    api.engine.save(s); return {duplicate:false,replies:list}; }
  function addIncoming(s,name,text,fixedStamp) { ensure(s);const stamp=fixedStamp||messageTime(s,true),date=typeof stamp==="object"?stamp.date:s.date,time=typeof stamp==="object"?stamp.time:stamp;s.messages.push({date,time,contact:name,from:name,text,outgoing:false,status:"unread"});api.engine.save(s);return s.messages[s.messages.length-1]; }
  function busy(name,date) { const h=api.history2015_2020; return !!(h&&h.npcBusyByWeek&&(h.npcBusyByWeek[name]||[]).includes(date)); }
  function onlineStatus(s,p) { activeState=s; if(s.foxPlaying&&s.foxPlaying.name===p.name&&s.foxPlaying.date===s.date)return "对局中";if(busy(p.name,s.date))return "赛事忙";if(s.foxIncomingInvite&&s.foxIncomingInvite.date===s.date&&s.foxIncomingInvite.name===p.name)return "空闲";const hour=(s.week*7)%24;return (hour>=19||hour<1)?"空闲":"离线"; }
  function spectatorCount(s,id){const top=id==="kejie",popular=["dang","lian","mi"].includes(id),min=top?14000:popular?5000:1000,max=top?20000:popular?14000:5000;return Math.max(1000,Math.min(20000,min+Math.floor(api.engine.random(s)*(max-min+1))));}
  function inviteCount(s) { ensure(s); return s.inviteWeek[s.date+"|count"]||0; }
  const FOX_INCOMING_LINES = {
    "柯桔": ["{{playerShort}}，哥刚热完身，来一盘快棋给你指点指点？", "上线了？正好缺个对手，来下两手？"],
    "乐步庭": ["{{playerShort}}在不在？刚吃完饭有点手痒，来一盘快棋？", "正好撞见你在线，咱们杀一盘呗？"],
    "段云远": ["刚好有空，下一盘？", "刚复完盘，方便的话来一盘网棋。"],
    "柏笃": ["正好在线，要不要一起练一盘？", "刚做完死活题，来一盘快棋活动活动思路？"],
    "秦惟礼": ["{{playerShort}}！来杀一盘快棋啊，我等你！", "刚下完一盘正手热呢，要不要来一局？"],
    "齐延煜": ["正好有时间，来一盘网棋？", "看到你在线了，方便的话切磋一盘。"],
    "明毓行": ["刚看你上线了，来切磋一盘？", "正好闲着，来试两手新变化？"],
    "何源桓": ["在星系看到你了，来一盘？", "刚练完，要不要一起下盘快棋？"],
    "戈故": ["正好闲着，要不要练一盘？", "看你在线，来下一盘网棋吧。"],
    "于者辽": ["有空吗？一起下一盘网棋。", "正好在星系上，要不要切磋一局？"]
  };
  function startFoxMatch(s,p){
    const band=affinityBand(s,p.name);
    const won=api.engine.random(s)<api.engine.winProbability(api.engine.basePower(s.A)+.25*(s.E-70)+.5*(s.F-50)+.25*(s.M-50),p.rating);
    const resultPack=(api.socialPacks||{})[p.name]||{};
    const resultKey=won?"whenPlayerWins":"whenPlayerLoses";
    const resultList=resultPack.fox&&resultPack.fox[resultKey]&&resultPack.fox[resultKey][band]||["这盘下完了，回头再复盘。"];
    const rotationKey=p.name+"|"+resultKey,rotation=s.foxResultRotation[rotationKey]||(s.foxResultRotation[rotationKey]={order:[],cursor:0,last:null});
    if(rotation.order.length!==resultList.length||rotation.cursor>=rotation.order.length){const order=resultList.map((_,i)=>i);for(let i=order.length-1;i>0;i--){const j=Math.floor(api.engine.random(s)*(i+1));[order[i],order[j]]=[order[j],order[i]];}if(rotation.last===order[0]&&order.length>1)[order[0],order[1]]=[order[1],order[0]];rotation.order=order;rotation.cursor=0;}
    const picked=resultList[rotation.order[rotation.cursor++]],postgameText=Array.isArray(picked)?picked.join(" "):picked;rotation.last=rotation.order[rotation.cursor-1];
    s.lastFoxGame={opponent:p.name,won,date:s.date,postgameText:postgameText,completed:false};s.E=Math.max(0,s.E-2);api.engine.save(s);return {accepted:true,won,margin:won?(Math.floor(api.engine.random(s)*5)+1)+"目":(Math.floor(api.engine.random(s)*5)+1)+"目"};
  }
  function maybeIncomingFoxInvite(s){
    activeState=s; ensure(s);
    if(s.foxIncomingInvite&&s.foxIncomingInvite.date!==s.date)s.foxIncomingInvite=null;
    if(s.week<2||s.foxIncomingWeek===s.week)return null;
    s.foxIncomingWeek=s.week;
    const unlocked=onlineNames.filter(p=>(p.id==="kejie"||(s.unlockedContacts||[]).includes(p.id))&&!busy(p.name,s.date));
    if(!unlocked.length){api.engine.save(s);return null;}
    const lastHit=Number(s.foxIncomingLastWeek)||0,chance=s.week-lastHit>=3?.6:.34;
    if(api.engine.random(s)>=chance){api.engine.save(s);return null;}
    const weighted=unlocked.map(p=>{const aff=api.engine.getAffinity(p.id,s),recent=Number(s.socialActivityWeek[p.id])===Number(s.week)-1;return {p,w:(p.id==="kejie"?1.15:aff>=60?1.8:aff>=40?1.35:1)+(recent?.7:0)};});
    const total=weighted.reduce((n,x)=>n+x.w,0);let roll=api.engine.random(s)*total,chosen=weighted[0].p;
    for(const item of weighted){if(roll<item.w){chosen=item.p;break;}roll-=item.w;}
    const lines=FOX_INCOMING_LINES[chosen.name]||["正好在线，来一盘快棋？"];
    const line=lines[Math.floor(api.engine.random(s)*lines.length)];
    const handle=(chosen.id==="kejie"&&s&&s.broHandle)?s.broHandle:((pack(chosen.name).foxId)||chosen.handle);
    s.foxIncomingInvite={name:chosen.name,id:chosen.id,handle,line,date:s.date,week:s.week};
    s.foxIncomingLastWeek=s.week;
    api.engine.save(s);
    return s.foxIncomingInvite;
  }
  function acceptIncomingFoxInvite(s){
    activeState=s; ensure(s);
    const inv=s.foxIncomingInvite;
    if(!inv||inv.date!==s.date){s.foxIncomingInvite=null;api.engine.save(s);return {accepted:false,expired:true};}
    const p=onlineNames.find(x=>x.name===inv.name);
    s.foxIncomingInvite=null;
    if(!p){api.engine.save(s);return {accepted:false,expired:true};}
    if(p.id&&p.id!=="kejie")s.socialActivityWeek[p.id]=s.week;
    const res=startFoxMatch(s,p);
    return Object.assign(res,{opponent:p});
  }
  function declineIncomingFoxInvite(s){
    activeState=s; ensure(s);
    const inv=s.foxIncomingInvite;
    s.foxIncomingInvite=null;
    api.engine.save(s);
    return inv?`你礼貌婉拒了 ${dynamicName(inv.name,s)} 的网棋邀请，改天再约。`:"";
  }
  function invite(s,p) { activeState=s; ensure(s); const key=s.date+"|count",count=s.inviteWeek[key]||0;
    if(count>=2)return {accepted:false,blocked:true,response:"本周的两次邀请已经用完了，下周再约。"};
    if(s.foxRefusedWeek[s.date+"|"+p.name])return {accepted:false,blocked:true,response:"这周已经问过了，给对方留点时间吧。"};
    s.inviteWeek[key]=count+1;if(p.id&&p.id!=="kejie")s.socialActivityWeek[p.id]=s.week; const isBusy=busy(p.name,s.date),band=affinityBand(s,p.name),record=pack(p.name),refused=(record.fox&&record.fox.decline&&record.fox.decline[band])||["今天安排有点满，改天再下。"],affinity=api.engine.getAffinity(p.id,s),chance=p.id==="kejie"?.88:affinity>=60?.88:affinity>=40?.72:.5;
    const accepted=!isBusy&&api.engine.random(s)<chance; if(!accepted){s.foxRefusedWeek[s.date+"|"+p.name]=true;const picked=refused[Math.floor(api.engine.random(s)*refused.length)],response=Array.isArray(picked)?picked.join(" "):picked;api.engine.save(s);return {accepted:false,response};}
    return startFoxMatch(s,p); }
  function completeFoxGame(s,name){const game=s.lastFoxGame;if(!game||game.opponent!==name||game.date!==s.date||game.completed)return false;game.completed=true;const step=s.A<70?.05:s.A<85?.03:s.A<92?.02:.01;s.A=Math.min(100,s.A+step);const id=ids[name];if(id&&name!=="柯桔"){if(api.engine.getAffinity(id,s)>=60){s.M=Math.min(100,s.M+2);s.F=Math.min(100,s.F+2);}api.engine.addAffinity(id,s,1.5,"fox");s.socialActivityWeek[id]=s.week;}api.engine.save(s);return true;}
  api.social={names,ids,topics,contacts,thread,markRead,send,sendOpening,sendReply,openingOptions,weekCount,dynamicName,addIncoming,addGroupMessage,addIncomingImage,isGroup,isPinned,togglePin,messageTime,onlineNames,onlineStatus,busy,invite,inviteCount,maybeIncomingFoxInvite,acceptIncomingFoxInvite,declineIncomingFoxInvite,completeFoxGame,spectatorCount,pack};
})(window);
