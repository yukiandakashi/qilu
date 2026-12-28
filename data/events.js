(function(root){
  const api=root.QiluRPG=root.QiluRPG||{};
  const history=[
    {date:"2015-06-08",title:"第十届青霄杯本赛",kind:"历史新闻",rounds:0,news:"柯桔在青霄杯赛场连胜晋级，年轻棋手开始受到更多关注。"},
    {date:"2015-08-30",title:"栖云杯半决赛",kind:"历史新闻",rounds:0,news:"栖云杯进入关键阶段，柯桔继续向决赛席位发起冲击。"},
    {date:"2015-09-08",title:"三辰杯本赛",kind:"历史新闻",rounds:0,news:"三辰杯本赛展开，各地强手齐聚赛场争夺晋级名额。"},
    {date:"2015-12-08",title:"三辰杯决赛",kind:"历史新闻",rounds:0,news:"柯桔夺得三辰杯冠军，收获个人第二座世界冠军奖杯。"},
    {date:"2015-12-31",title:"职业升段制度改革公布",kind:"制度新闻",rounds:0,news:"职业围棋协会公布职业升段新规，等级分责任局制度将于2016年起实施。"},
    {date:"2016-01-01",title:"等级分责任局升段制启用",kind:"制度新闻",rounds:0,news:"职业升段新规正式生效，责任局成绩将依据对手段位评定。"},
    {date:"2016-03-09",title:"深弈AI（DeepGo）人机大战首局",kind:"历史新闻",rounds:0,news:"人机大战首局开赛，围棋界密切关注人工智能带来的新变化。"},
    {date:"2016-03-16",title:"人机大战落幕",kind:"历史新闻",rounds:0,news:"深弈AI以4比1获胜，人工智能复盘训练仍未解锁。"},
    {date:"2017-01-01",title:"AI复盘训练开放",kind:"训练解锁",rounds:0,news:"AI复盘训练正式加入训练计划，训练收益提升。"}
  ];
  api.events=(api.tournaments||[]).concat(history).sort((a,b)=>a.date.localeCompare(b.date));
})(typeof window!=="undefined"?window:globalThis);
