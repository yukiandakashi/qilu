(function(root){
  "use strict";
  const api=root.QiluRPG=root.QiluRPG||{};
  function make(s){
    const seen=new Set(),out=[];
    const add=(id,title,summary,heat,tag)=>{if(!id||seen.has(id))return;seen.add(id);out.push({id,title,summary,heat:Math.max(100000,Number(heat)||120000),tag:tag||"新"});};
    if(Number(s.week||1)===1){const bm=String(s.birthDate||"2003-06-05").match(/^(\d{4})-(\d{2})-(\d{2})$/),by=bm?Number(bm[1]):2003,bmo=bm?Number(bm[2]):6,bd=bm?Number(bm[3]):5,cur=new Date((s.date||"2015-06-08")+"T12:00:00");let a=cur.getFullYear()-by;if(cur.getMonth()+1<bmo||(cur.getMonth()+1===bmo&&cur.getDate()<bd))a--;const ageStr=Math.max(10,a);add("opening-rank-success",`${s.name}定段成功！柯桔${ageStr}岁亲妹妹正式开启职业棋路`,`${s.name}在定段赛中脱颖而出，成为职业初段棋手。年仅${ageStr}岁的她将从纹枰市出发，开启自己的职业棋路。`,864000,"热");}
    (s.interviewHotSearches||[]).forEach(x=>add(x.id,x.title,x.summary,x.heat,x.tag||"\u70ed"));
    (s.logs||[]).forEach(x=>{if(x.type==="news")add(`history:${x.date}|${x.title}`,x.title,x.text,220000,"热");});
    (s.records||[]).forEach((r,i)=>{const eventId=`match:${r.date}|${r.event}|${i}`,isBro=r.opponent==="柯桔",db=api.brotherDerby&&api.brotherDerby.news;if(isBro&&db){const t=(r.won?db.winTitle:db.lossTitle).replaceAll("{{player}}",s.name).replaceAll("{{event}}",r.event||"正式赛"),sum=(r.won?db.winSummary:db.lossSummary).replaceAll("{{player}}",s.name).replaceAll("{{event}}",r.event||"正式赛");add(eventId,t,sum,r.won?5200000:2800000,r.won?"爆":"热");return;}const tag=r.won?"热":"新",heat=r.won?650000:150000;add(eventId,r.won?`${s.name}在${r.event}拿下一胜`:`${s.name}完成${r.event}一战`,`${r.opponent||"对手"}一局结束，赛后讨论聚焦在棋局的关键转换。`,heat,tag);});
    if(s.domesticTitleMilestone){const m=s.domesticTitleMilestone;add(`domestic-title:${m.date}:${m.eventTitle}`,`${s.name}夺得国内公开传统头衔${m.titleName}`,`${s.name}在${m.eventTitle}决赛战胜${m.opponent}，全胜夺得${m.titleName}。`,4200000,"爆");}
    if(s.leagueFirstWinDetails){const m=s.leagueFirstWinDetails;add(`league-first-win:${m.date}`,`打破零胜魔咒！${s.name}斩获围甲女棋手历史首胜`,`历史时刻：${s.name}在${m.eventTitle}为${s.teamName}赢下围甲对局。`,6000000,"爆");}
    (s.career||[]).forEach((c,i)=>{if(/晋升|升段/.test(c.text||""))add(`rank:${c.date}|${i}`,`${s.name}段位晋升`,c.text,720000,"热");});
    if(s.worldOpenChampionDate&&s.worldOpenChampionTitle){const id=`world-open-champion:${s.worldOpenChampionDate}:${s.worldOpenChampionTitle}`,wc=Math.max(Number(s.worldOpenChampionCount)||0,Number(s.milestoneCounts&&s.milestoneCounts.worldChamp)||0,1),wcTitle=wc>1?`再夺世界冠军！${s.name}问鼎${s.worldOpenChampionTitle}（生涯第${wc}冠）`:`人类首位公开组女子世界冠军诞生！${s.name}夺得${s.worldOpenChampionTitle}`,wcSum=wc>1?`传奇延续：${s.name}在${s.worldOpenChampionDate}拿下生涯第${wc}座公开组世界冠军。`:`历史时刻：${s.name}在${s.worldOpenChampionDate}夺得公开组世界冠军。`;add(id,wcTitle,wcSum,10000000,"爆");const index=out.findIndex(x=>x.id===id);if(index>0)out.unshift(out.splice(index,1)[0]);}
    [s.domesticTitleMilestone&&`domestic-title:${s.domesticTitleMilestone.date}:${s.domesticTitleMilestone.eventTitle}`,s.leagueFirstWinDetails&&`league-first-win:${s.leagueFirstWinDetails.date}`].filter(Boolean).reverse().forEach(id=>{const i=out.findIndex(x=>x.id===id);if(i>0)out.unshift(out.splice(i,1)[0]);});return out.slice(0,30);
  }
  function addWorldChampion(s){s.worldOpenChampionNewsId=`world-open-champion:${s.worldOpenChampionDate}:${s.worldOpenChampionTitle}`;}
  api.newsEngine={make,addWorldChampion};
})(window);
