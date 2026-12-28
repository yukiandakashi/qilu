(function(root){
  "use strict";
  var api=root.QiluRPG=root.QiluRPG||{};
  var files={
    scenes:{
      academy:"场景/春日围棋学院入口-1.webp",aquarium:"场景/观赏鱼店铺.webp",claw:"场景/Gemini_Generated_Image_po46mepo46mepo46.webp",
      corridor:"场景/新棋院长廊.webp",lounge:"场景/棋院暖阳休息室.webp",review:"场景/温暖明亮的围棋复盘教室.webp",
      bakery:"场景/温暖阳光下的甜点烘焙坊.webp",badminton:"场景/阳光下的校园羽毛球场.webp",tableTennis:"场景/阳光下的乒乓球训练馆.webp",
      garden:"场景/阳光下的围棋学院庭院小径.webp",living:"场景/阳光花园里的温馨客厅.webp",cafe:"场景/阳光下的温馨奶茶咖啡馆.webp",
      foodStreet:"场景/黄昏美食街的温暖灯光.webp",street:"场景/暖秋街角.webp",bookstore:"场景/阳光下的围棋书店一隅-2.webp",
      dining:"场景/阳光下的棋院食堂餐厅-3.webp",dorm:"场景/阳光下的围棋主题宿舍-5.webp",arcade:"场景/新电玩城.webp",
      bench:"场景/暖阳樱花庭院长椅.webp",badmintonBench:"场景/初夏羽球场的暖阳光影.webp",oldLiving:"场景/午后暖阳下的围棋客厅-4.webp",oldCafe:"场景/暖阳咖啡馆一隅-1.webp",
      kitchen:"场景/阳光里的温馨厨房.webp",kitchenNight:"场景/夜幕下的温馨餐厨.webp",noodles:"场景/暖灯下的双蛋面.webp",newYearLiving:"场景/除夕夜的暖灯客厅.webp",snowyCourtyard:"场景/初雪中的围棋学院庭院.webp",
      amusementPark:"场景/树荫下的盛夏游园大道.webp",hauntedHouse:"场景/鬼屋.webp",souvenirShop:"场景/夏日游乐园纪念品店.webp",orangeOrchard:"场景/秋日蜜橘果园小径.webp",autumnLake:"场景/初秋湖畔银杏晴光.webp",hospital:"场景/病房.webp"
    },
    portraits:{
      long:{normal:"立绘/红缎带长发少女 unerquicklich.webp",happy:"立绘/长发妹妹开心.webp",angry:"立绘/长发妹妹生气.webp",sad:"立绘/长发妹难过.webp",surprise:"立绘/长发妹妹惊讶.webp",think:"立绘/红缎带长发少女 unerquicklich.webp",sweat:"立绘/长发妹妹无奈.webp"},
      short:{happy:"立绘/欢笑的校园少女-4.webp",angry:"立绘/披散刘海的傲娇少女-2.webp",sad:"立绘/遮眼短发少女的忧郁肖像-3.webp",normal:"立绘/短发妹妹立绘.webp",surprise:"立绘/短发妹妹惊讶.webp",think:"立绘/短发妹妹思考.webp",sweat:"立绘/短发妹妹无奈.webp"},
      kejie:{normal:"立绘/雪豹眼镜男孩贴纸肖像.webp",happy:"立绘/开心雪豹男孩头像.webp",angry:"立绘/愤怒雪豹眼镜少年贴纸.webp",surprise:"立绘/Gemini_Generated_Image_8dr4rr8dr4rr8dr4.webp",sad:"立绘/Gemini_Generated_Image_ax80fxax80fxax80.webp",smug:"立绘/雪豹得意 pose.webp",tease:"立绘/雪豹得意.webp",think:"立绘/雪豹思考.webp",sweat:"立绘/心虚雪豹.webp"}
    }
  };
  var base="图片/";
  function src(file){return encodeURI(base+file);}
  function getSceneBackground(key){var text=String(key||"");var scene="academy";
    if(/飘雪棋院|初雪|雪天庭院|雪仗/.test(text))scene="snowyCourtyard";
    else if(/鬼屋/.test(text))scene="hauntedHouse";
    else if(/纪念品商店|纪念品店/.test(text))scene="souvenirShop";
    else if(/游乐园|游园大道|摩天轮/.test(text))scene="amusementPark";
    else if(/橘园|橘子果园|蜜橘果园/.test(text))scene="orangeOrchard";
    else if(/湖滨公园|湖畔公园|初秋湖畔|十秒钟/.test(text))scene="autumnLake";
    else if(/医院|病房/.test(text))scene="hospital";
    else if(/(羽毛球|球场).*长椅|长椅.*(羽毛球|球场)/.test(text))scene="badmintonBench";
    else if(/长椅/.test(text))scene="bench";
    else if(/抓娃娃机|抓娃娃/.test(text))scene="claw";
    else if(/观赏鱼|水族/.test(text))scene="aquarium";
    else if(/长寿面|双蛋面/.test(text))scene="noodles";
    else if(/厨房|餐桌|洗碗|剥虾|年夜饭/.test(text))scene=/夜|晚|除夕|年夜饭|宵夜|归家|天色已暗|灯/.test(text)?"kitchenNight":"kitchen";
    else if(/春节|除夕|春联|守岁|拜年|新年|初一/.test(text))scene="newYearLiving";
    else if(/柯家客厅|客厅/.test(text))scene="living";
    else if(/羽毛球|球场/.test(text))scene="badminton";
    else if(/乒乓|活动室/.test(text))scene="tableTennis";
    else if(/复盘室|复盘教室|训练室/.test(text))scene="review";
    else if(/休息室/.test(text))scene="lounge";
    else if(/书店|棋谱室/.test(text))scene="bookstore";
    else if(/食堂/.test(text))scene="dining";
    else if(/走廊/.test(text))scene="corridor";
    else if(/棋院花园|庭院|小公园/.test(text))scene="garden";
    else if(/蛋糕店|甜品店|烘焙坊/.test(text))scene="bakery";
    else if(/奶茶店|咖啡馆|饮品店/.test(text))scene="cafe";
    else if(/小吃街|烤肉|美食街/.test(text))scene="foodStreet";
    else if(/电玩城/.test(text))scene="arcade";
    else if(/棋院入口|棋院门口|棋院大门/.test(text))scene="academy";
    else if(/街角|长椅|人行道|街道/.test(text))scene="street";
    else if(/宿舍/.test(text))scene="dorm";
    else if(/商业街/.test(text))scene="claw";
    return src(files.scenes[scene]);
  }
  function getPortrait(role,hairStyle,mood){var text=String(mood||""),isBro=role==="kejie",key="normal";
    if(/^(happy|angry|sad|normal|surprise|think|sweat|smug|tease|shy)$/.test(text)){
      key=text;
    }else if(text){
      var sc={smug:0,tease:0,angry:0,sad:0,surprise:0,sweat:0,think:0,happy:0};
      var noNames=text.replace(/乐步庭|乐乐哥|乐乐哥|哭笑不得|苦笑|冷笑/g,"");
      if(/赢不了|挺想赢|哪怕就赢|要是赢了|梦见自己赢|想看我赢|不开心|不高兴|笑不出来/.test(noNames))sc.sad+=3;
      var clean=noNames.replace(/(?:别|不要|不用|没|不是|不想|不|才没|才不|可没|你)(?:难过|伤心|哭|生气|喜欢|开心|高兴|笑|赢|得意|气|慌|紧张|讨厌)/g,"");
      if(isBro){
        if(/快夸|厉害吧|天下第一|算你有眼光|那必须|表扬|优秀/.test(clean))sc.smug+=3;
        if(/逗你|看热闹|笑死|小傻瓜|行啊你|猜猜|偷看|打赌|怎么这么得意/.test(clean))sc.tease+=3;
      }
      if(/气死|炸毛|火大|可恶|烦死了|闭嘴|生气了|混蛋|少抓着/.test(clean))sc.angry+=3;
      if(/输了|输得|难受|委屈|低落|不甘心|失落|难过|伤心|失望|憋屈|想哭|哭了|眼眶|发酸|遗憾|唉……/.test(clean))sc.sad+=3;
      if(/！？|？！|真的假的|卧槽|居然|竟然|没想到|怎么可能|不会吧/.test(clean))sc.surprise+=3;
      if(/无奈|无语|真拿你没办法|心虚|尴尬|被发现了|咳咳/.test(clean))sc.sweat+=3;
      if(/让我算算|我想想|仔细想想|琢磨|算路|仔细分析|复盘看看/.test(clean))sc.think+=3;
      if(/哈哈|太好了|好开心|真开心|很高兴|真高兴|好厉害|真厉害|很厉害|太棒了|赢啦|赢下来了|嘻嘻|开心死了|也喜欢你|挺喜欢|好吃！|舒服！/.test(clean))sc.happy+=3;
      var order=["sad","angry","surprise","smug","tease","sweat","think","happy"],best=2.5;
      for(var i=0;i<order.length;i++){var k=order[i];if(sc[k]>best){best=sc[k];key=k;}}
    }
    var group=isBro?files.portraits.kejie:(files.portraits[hairStyle]||files.portraits.long);return src(group[key]||group.normal);
  }
  var avatarKeyMap={
    "主角":"player","player":"player","林橘":"player","你":"player",
    "柯桔":"bro","哥哥":"bro","kejie":"bro",
    "何源桓":"npc01","liao":"npc01",
    "乐步庭":"npc02","lian":"npc02",
    "戈故":"npc03","yang":"npc03",
    "于者辽":"npc04","tu":"npc04",
    "齐延煜":"npc05","fan":"npc05",
    "明毓行":"npc06","mi":"npc06",
    "段云远":"npc07","dang":"npc07",
    "秦惟礼":"npc08","li":"npc08",
    "柏笃":"npc09","ding":"npc09"
  };
  var PLAYER_AVATARS=[
    {id:"ribbon_go",label:"红缎带棋子"},{id:"book",label:"书签笔记"},{id:"sakura",label:"樱花枝"},{id:"crescent",label:"弯月小星"},
    {id:"succulent",label:"多肉盆栽"},{id:"cake",label:"草莓蛋糕"},{id:"raindrop",label:"云朵雨滴"},{id:"blueberry",label:"蓝莓"},
    {id:"mushroom",label:"小红蘑菇"},{id:"dandelion",label:"蒲公英"},{id:"lavender",label:"薰衣草"},{id:"letter",label:"火漆信封"},
    {id:"fountain_pen",label:"复古钢笔"},{id:"pocket_watch",label:"金色怀表"},{id:"guitar",label:"木吉他"},{id:"toast",label:"黄油吐司"},
    {id:"umbrella",label:"蓝色雨伞"},{id:"daisy",label:"白雏菊"},{id:"tulip",label:"粉郁金香"},{id:"lily_valley",label:"铃兰"},
    {id:"forget_me_not",label:"勿忘我"},{id:"rose",label:"粉橘玫瑰"},{id:"magnolia",label:"白玉兰"},{id:"sunflower",label:"向日葵"},
    {id:"pansy",label:"三色堇"},{id:"hydrangea",label:"蓝绣球"},{id:"chamomile",label:"洋甘菊"},{id:"camellia",label:"红山茶"},
    {id:"cosmos",label:"波斯菊"},{id:"eucalyptus",label:"尤加利叶"},{id:"clover",label:"四叶草"},{id:"fern",label:"青蕨叶"},
    {id:"sunny",label:"小太阳"},{id:"clouds",label:"蓬松白云"},{id:"partly_sunny",label:"云间晴日"},{id:"overcast",label:"软灰阴云"},
    {id:"light_rain",label:"温柔小雨"},{id:"heavy_rain",label:"阵雨"},{id:"thunder",label:"雷阵雨"},{id:"rainbow",label:"雨后彩虹"},
    {id:"snowflake",label:"冰晶雪花"},{id:"snow_cloud",label:"落雪云"},{id:"breeze",label:"秋风落叶"},{id:"misty_hills",label:"远山薄雾"},
    {id:"sea_sunset",label:"海面日落"},{id:"hill_sunrise",label:"山间日出"},{id:"night_moon",label:"满月夜云"},{id:"sleet",label:"雨夹雪"}
  ];
  function getAvatar(who,mode,customId){
    var key=avatarKeyMap[String(who||"").trim()]||"player";
    if(key==="player"&&mode!=="fox"){
      var cid=customId||(root.QiluRPG&&root.QiluRPG._playerAvatarId)||"ribbon_go";
      if(PLAYER_AVATARS.some(function(x){return x.id===cid;}))return encodeURI(base+"avatars/player/"+cid+".png");
      return encodeURI(base+"avatars/wx_player.png");
    }
    var prefix=mode==="fox"?"fox_":"wx_";
    return encodeURI(base+"avatars/"+prefix+key+".png");
  }
  api.ASSETS={base:base,files:files,playerAvatars:PLAYER_AVATARS,getSceneBackground:getSceneBackground,getPortrait:getPortrait,getAvatar:getAvatar};root.ASSETS=api.ASSETS;
  api.playerAvatars=PLAYER_AVATARS;api.getSceneBackground=getSceneBackground;api.getPortrait=getPortrait;api.getAvatar=getAvatar;
})(window);
