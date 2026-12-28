(function(root){
  "use strict";
  const api = root.QiluRPG = root.QiluRPG || {};
  // 年度棋士总结卡片全部文案（同步导出于 docs/ANNUAL_SUMMARY_TEXTS.md，供随时润色）
  api.annualSummaryTexts = {
    tiers: {
      breakout: {
        badge: "破茧之年",
        subtitle: "这一年，棋盘上的每一步沉淀都开出了花。",
        brotherComments: [
          "行啊{{playerShort}}，今年这成绩我都快挑不出刺了。不过别骄傲，明年我还等着在赛场上再跟你较量呢。",
          "今年棋下得真硬气！回头把今年最得意那几张谱找出来，哥陪你再摆一遍。"
        ]
      },
      rising: {
        badge: "稳步精进",
        subtitle: "不疾不徐，你的名字正在被越来越多对手记住。",
        brotherComments: [
          "今年整体稳多了，该赢的棋基本没手软。保持这个节奏，明年还能再往上冲一截。",
          "看你今年等级分一点点涨上来，哥心里其实挺替你高兴的。过年回家多吃点，别光顾着摆谱。"
        ]
      },
      grit: {
        badge: "砥砺沉淀",
        subtitle: "所有咬牙撑过的苦战，都会变成来年最厚的底气。",
        brotherComments: [
          "今年碰上的硬仗不少，输几盘太正常了。把那些可惜的官子和中盘记下来，明年一个个赢回来。",
          "职业赛场本来就没哪一年是顺风顺水的。别垂头丧气，走，哥请你吃顿好的，明年接着干！"
        ]
      },
      chill: {
        badge: "静水蓄力",
        subtitle: "放慢脚步的日子里，棋感与心境都在悄悄扎根。",
        brotherComments: [
          "今年比赛打得不算多，不过我看你在棋院训练挺踏实的。先把根基打牢，来年上场才不慌。",
          "劳逸结合也挺好，棋是一辈子的事，不用急在一时。新的一年我们继续加油。"
        ]
      }
    },
    highlightTemplates: {
      beatBrother: "在{{event}}正式赛场战胜哥哥柯桔九段，成为这一年最难忘的一盘棋。",
      upset: "在{{event}}力克{{opponent}}，一战打出令人侧目的冷门胜局。",
      bestWin: "在{{event}}拿下对阵{{opponent}}的关键胜利，展现了扎实的中后盘功力。",
      none: "这一年更多在棋院复盘与日常磨砺中积蓄力量，静待来年赛场绽放。"
    },
    companionTemplates: {
      hasFriend: "这一年和{{friend}}在棋院与赛场交集最多，一起度过了不少难忘时光。",
      brotherOnly: "这一年最常陪在身边的依然是哥哥柯桔，训练、斗嘴、复盘一样没落。"
    },
    buttonText: "✨ 收好报告，翻开新的一年"
  };
})(window);
