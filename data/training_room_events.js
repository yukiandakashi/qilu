(function(root){
  "use strict";
  const api = root.QiluRPG = root.QiluRPG || {};

  // 训练室日常小剧场（纯剧情彩蛋，不附带任何属性/心态/好感收益）
  const EVENTS = [
    // ==================== 齐延煜（1） ====================
    {
      id: "tr_fan_01",
      title: "训练室 · 棋感不错",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["fan"],
      actors: ["齐延煜"],
      steps: [
        { speaker: "旁白", text: "齐延煜正在复盘室里摆自己的棋。" },
        { speaker: "齐延煜", text: "「来，考考你。」" },
        { speaker: "齐延煜", text: "「这你会下哪？」" },
        { speaker: "旁白", text: "你看了一会儿，伸手在棋盘上点了点。" },
        { speaker: "齐延煜", text: "「嗯，跟我下的一样。」" },
        { speaker: "{{player}}", text: "「真的呀！」" },
        { speaker: "齐延煜", text: "「嗯。」" },
        { speaker: "齐延煜", text: "「我就是从这开始下坏的。」" },
        { speaker: "{{player}}", text: "「……」" }
      ]
    },

    // ==================== 柏笃 & 秦惟礼（1） ====================
    {
      id: "tr_ding_li_01",
      title: "训练室 · 观棋",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["ding", "li"],
      actors: ["柏笃", "秦惟礼"],
      steps: [
        { speaker: "旁白", text: "柏笃和秦惟礼正在下棋。" },
        { speaker: "旁白", text: "你轻手轻脚地搬了把椅子，在两人旁边坐下。" },
        { speaker: "旁白", text: "没过多久，秦惟礼便投了子。" },
        { speaker: "{{player}}", text: "「啊？我才刚坐下。」" },
        { speaker: "秦惟礼", text: "「我都想认输好久了。」" },
        { speaker: "柏笃", text: "「再来一盘？」" },
        { speaker: "秦惟礼", text: "「行啊。」" }
      ]
    },

    // ==================== 柏笃（1） ====================
    {
      id: "tr_ding_01",
      title: "训练室 · 左边那块棋",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["ding"],
      actors: ["柏笃"],
      steps: [
        { speaker: "旁白", text: "你刚结束一盘训练棋，坐在你身后的柏笃便拖着椅子凑了过来。" },
        { speaker: "柏笃", text: "「刚才左边那块棋，你是怎么算的呀？」" },
        { speaker: "{{player}}", text: "「这里吗？」" },
        { speaker: "柏笃", text: "「对，我看你下得特别快，还以为是我哪里算错了。」" },
        { speaker: "旁白", text: "你将自己当时的想法摆给他看。" },
        { speaker: "柏笃", text: "「哦……你是准备这么走啊。」" },
        { speaker: "旁白", text: "他若有所思地点了点头。" },
        { speaker: "柏笃", text: "「那我没算错。」" },
        { speaker: "{{player}}", text: "「……啊？」" }
      ]
    },
    {
      id: "tr_ding_02",
      title: "训练室 · 谁下的呀",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["ding"],
      actors: ["柏笃"],
      steps: [
        { speaker: "旁白", text: "柏笃叫住了正准备离开训练室的你。" },
        { speaker: "柏笃", text: "「有空吗？帮我看一手棋。」" },
        { speaker: "{{player}}", text: "「好呀。」" },
        { speaker: "旁白", text: "你在他身边坐下，研究了一会儿电脑上的局面。" },
        { speaker: "{{player}}", text: "「感觉没什么道理啊，直接断掉不就好了？」" },
        { speaker: "柏笃", text: "「我也觉得。」" },
        { speaker: "{{player}}", text: "「谁下的呀？」" },
        { speaker: "柏笃", text: "「你哥。」" },
        { speaker: "旁白", text: "………" },
        { speaker: "旁白", text: "你重新坐直了身体。" },
        { speaker: "{{player}}", text: "「等一下，我再看看。」" },
        { speaker: "旁白", text: "身旁传来一声轻笑。" },
        { speaker: "柏笃", text: "「我刚才也是这么想的。」" },
        { speaker: "柏笃", text: "「已经替他想了半个小时了。」" }
      ]
    },
    {
      id: "tr_ding_03",
      title: "训练室 · 顺便路过",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["ding"],
      actors: ["柏笃", "柯桔"],
      steps: [
        { speaker: "旁白", text: "哥哥正在给几位年轻棋手讲解前些日子的比赛。" },
        { speaker: "旁白", text: "你在外围发现了柏笃。" },
        { speaker: "旁白", text: "他抱着胳膊，安安静静地站在人群后面。" },
        { speaker: "{{player}}", text: "「你怎么不过去坐呀？前面还有位置。」" },
        { speaker: "柏笃", text: "「不用，我就是路过，顺便听两句。」" },
        { speaker: "旁白", text: "你点了点头，回到自己的座位上。" },
        { speaker: "旁白", text: "……" },
        { speaker: "旁白", text: "四十分钟后，哥哥结束了今天的讲解。" },
        { speaker: "旁白", text: "柏笃也终于结束了他的路过。" }
      ]
    },
    {
      id: "tr_ding_04",
      title: "训练室 · 提前准备",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["ding"],
      actors: ["柏笃"],
      steps: [
        { speaker: "旁白", text: "柏笃最近似乎在集中研究哥哥的棋谱。" },
        { speaker: "旁白", text: "今天已经是你第三次在他的电脑屏幕上看见哥哥的名字了。" },
        { speaker: "{{player}}", text: "「你最近要和我哥下比赛吗？」" },
        { speaker: "柏笃", text: "「没有。」" },
        { speaker: "{{player}}", text: "「那怎么一直在研究他的棋？」" },
        { speaker: "柏笃", text: "「提前准备一下。」" },
        { speaker: "{{player}}", text: "「提前多久呀？」" },
        { speaker: "柏笃", text: "「这就不好说了。」" },
        { speaker: "旁白", text: "他点开了下一份棋谱。" },
        { speaker: "柏笃", text: "「主要取决于我什么时候能从预选赛里打出来。」" }
      ]
    },

    // ==================== 秦惟礼（3） ====================
    {
      id: "tr_li_01",
      title: "训练室 · 接水与橘子",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["li"],
      actors: ["秦惟礼"],
      steps: [
        { speaker: "旁白", text: "你和秦惟礼正在复盘上午的训练棋。" },
        { speaker: "秦惟礼", text: "「其实你下到这儿的时候，我就已经觉得自己不太行了。」" },
        { speaker: "{{player}}", text: "「啊？可是我当时觉得你挺有把握的呀。」" },
        { speaker: "秦惟礼", text: "「为什么？」" },
        { speaker: "{{player}}", text: "「因为你还出去接了杯水，回来又慢悠悠地剥了个橘子。」" },
        { speaker: "旁白", text: "秦惟礼忍不住笑了起来。" },
        { speaker: "秦惟礼", text: "「我那是坐在这实在想不出棋了，想出去走走。」" }
      ]
    },
    {
      id: "tr_li_02",
      title: "训练室 · 没用上的倒扑",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["li"],
      actors: ["秦惟礼"],
      steps: [
        { speaker: "旁白", text: "复盘的时候，秦惟礼兴致勃勃地给你摆了一个实战中并未出现的变化。" },
        { speaker: "{{player}}", text: "「哇，这里还有个倒扑啊！」" },
        { speaker: "秦惟礼", text: "「对。」" },
        { speaker: "{{player}}", text: "「你下的时候就已经看到了吗？」" },
        { speaker: "秦惟礼", text: "「嗯，我当时算了好久。」" },
        { speaker: "旁白", text: "你忽然想起了一件事。" },
        { speaker: "{{player}}", text: "「怪不得我刚才一脱先，你就叹了口气。」" },
        { speaker: "旁白", text: "秦惟礼有些不好意思地笑了。" },
        { speaker: "秦惟礼", text: "「有点可惜嘛，好不容易算出来的。」" }
      ]
    },
    {
      id: "tr_li_03",
      title: "训练室 · 两根雪糕",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["li", "ding"],
      actors: ["秦惟礼", "柏笃"],
      steps: [
        { speaker: "旁白", text: "秦惟礼拿着两根雪糕走进了训练室。" },
        { speaker: "秦惟礼", text: "「{{playerShort}}，你吃巧克力的还是牛奶的？」" },
        { speaker: "{{player}}", text: "「给我的吗？」" },
        { speaker: "秦惟礼", text: "「嗯，刚才下楼买水，顺便买的。」" },
        {
          type: "choice",
          prompt: "你想选哪一根雪糕？",
          options: [
            {
              text: "巧克力的",
              steps: [{ speaker: "{{player}}", text: "「那我要巧克力的！」" }]
            },
            {
              text: "牛奶的",
              steps: [{ speaker: "{{player}}", text: "「那我要牛奶的！」" }]
            }
          ]
        },
        { speaker: "旁白", text: "你接过雪糕，撕开了包装。" },
        { speaker: "柏笃", text: "「我的呢？」" },
        { speaker: "旁白", text: "秦惟礼回过头去，显然有些意外。" },
        { speaker: "秦惟礼", text: "「你不是回去了吗？」" },
        { speaker: "柏笃", text: "「我上了个厕所。」" }
      ]
    },

    // ==================== 何源桓（4） ====================
    {
      id: "tr_liao_01",
      title: "训练室 · 逗你的",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["liao"],
      actors: ["何源桓"],
      steps: [
        { speaker: "旁白", text: "你刚在训练室里坐下，何源桓便搬着椅子坐到了你旁边。" },
        { speaker: "何源桓", text: "「你哥今天来吗？」" },
        { speaker: "{{player}}", text: "「不来。」" },
        { speaker: "何源桓", text: "「哦。」" },
        { speaker: "旁白", text: "他又搬着椅子回去了。" },
        { speaker: "{{player}}", text: "「……何源桓！」" },
        { speaker: "何源桓", text: "「哈哈哈哈哈哈，逗你的！」" },
        { speaker: "旁白", text: "他连人带椅子又挪了回来。" },
        { speaker: "何源桓", text: "「来来来，下棋下棋。」" }
      ]
    },
    {
      id: "tr_liao_02",
      title: "训练室 · 三缺一",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["liao", "li"],
      actors: ["何源桓", "秦惟礼"],
      steps: [
        { speaker: "旁白", text: "午休时间，何源桓正在训练室里四处找人凑数。" },
        { speaker: "何源桓", text: "「{{playerShort}}，打不打斗地主？三缺一！」" },
        { speaker: "{{player}}", text: "「还有谁呀？」" },
        { speaker: "何源桓", text: "「秦惟礼。」" },
        { speaker: "{{player}}", text: "「他答应了吗？」" },
        { speaker: "何源桓", text: "「他说你要是打他就打。」" },
        { speaker: "{{player}}", text: "「那行呀。」" },
        { speaker: "旁白", text: "何源桓扭头便朝训练室另一头喊道。" },
        { speaker: "何源桓", text: "「秦惟礼！她说你打她就打！」" },
        { speaker: "{{player}}", text: "「……？」" }
      ]
    },
    {
      id: "tr_liao_03",
      title: "训练室 · 上个月的截图",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["liao"],
      actors: ["何源桓"],
      steps: [
        { speaker: "旁白", text: "何源桓神神秘秘地朝你招了招手。" },
        { speaker: "何源桓", text: "「快来快来，给你看个好东西。」" },
        { speaker: "旁白", text: "你凑过去一看，是一张网棋对局结束时的截图。" },
        { speaker: "{{player}}", text: "「你赢我哥哥啦？」" },
        { speaker: "何源桓", text: "「嗯！」" },
        { speaker: "旁白", text: "你将手机拿近了一些。" },
        { speaker: "{{player}}", text: "「诶，这个日期……不是上个月的吗？」" },
        { speaker: "何源桓", text: "「对啊。」" },
        { speaker: "{{player}}", text: "「那你怎么今天才给我看？」" },
        { speaker: "何源桓", text: "「上个月给你看过一次了呀。」" },
        { speaker: "{{player}}", text: "「………」" }
      ]
    },
    {
      id: "tr_liao_04",
      title: "训练室 · 吃他一条大龙",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["liao"],
      actors: ["何源桓"],
      steps: [
        { speaker: "旁白", text: "午休的时候，何源桓趴在桌子上，忽然问了你一个问题。" },
        { speaker: "何源桓", text: "「你小时候跟你哥下棋，他让你几个子啊？」" },
        { speaker: "{{player}}", text: "「最开始的时候让九个呀。」" },
        { speaker: "何源桓", text: "「那你能赢吗？」" },
        { speaker: "{{player}}", text: "「能呀，偶尔还能把他的大龙吃掉呢。」" },
        { speaker: "何源桓", text: "「真好啊……」" },
        { speaker: "{{player}}", text: "「你也想让我哥哥让你九个子？」" },
        { speaker: "何源桓", text: "「我也想吃他一条大龙。」" }
      ]
    },

    // ==================== 于者辽（5） ====================
    {
      id: "tr_tu_01",
      title: "训练室 · 吃完了还下吗",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["tu"],
      actors: ["于者辽"],
      steps: [
        { speaker: "旁白", text: "你和于者辽已经接连下了三盘快棋。" },
        { speaker: "于者辽", text: "「再下一盘吗？」" },
        { speaker: "{{player}}", text: "「不下了，我有点饿了。」" },
        { speaker: "于者辽", text: "「哦。」" },
        { speaker: "旁白", text: "你正准备起身，于者辽忽然从书包里拿出了一小袋面包，递给你。" },
        { speaker: "{{player}}", text: "「给我吃的呀？」" },
        { speaker: "于者辽", text: "「嗯。」" },
        { speaker: "旁白", text: "你拆开包装，咬了一口。" },
        { speaker: "于者辽", text: "「那吃完了还下吗？」" }
      ]
    },
    {
      id: "tr_tu_02",
      title: "训练室 · 四目相对",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["tu"],
      actors: ["于者辽"],
      steps: [
        { speaker: "旁白", text: "你和于者辽约好了今天上午下棋。" },
        { speaker: "旁白", text: "然而，等你赶到训练室的时候，他已经和别人下上了。" },
        { speaker: "旁白", text: "你看了一眼时间，又翻了翻昨天的聊天记录。" },
        { speaker: "旁白", text: "没记错呀。" },
        { speaker: "旁白", text: "恰好此时，于者辽抬起头来，与你四目相对。" },
        { speaker: "于者辽", text: "「……啊。」" },
        { speaker: "旁白", text: "看来有人想起来了。" }
      ]
    },
    {
      id: "tr_tu_03",
      title: "训练室 · 两瓶鱼食",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["tu"],
      actors: ["于者辽"],
      steps: [
        { speaker: "于者辽", text: "「你今天怎么来得这么早？」" },
        { speaker: "{{player}}", text: "「哥哥早上有事，顺路把我送过来了。你呢？」" },
        { speaker: "于者辽", text: "「我家里今天要来客人。」" },
        { speaker: "{{player}}", text: "「所以呢？」" },
        { speaker: "于者辽", text: "「有两个小孩。」" },
        { speaker: "{{player}}", text: "「哦——怕他们翻你东西呀？」" },
        { speaker: "于者辽", text: "「上次他们来我家，把我一整瓶鱼食全倒进去了。」" },
        { speaker: "{{player}}", text: "「那你今天还敢出来？」" },
        { speaker: "于者辽", text: "「没事。」" },
        { speaker: "旁白", text: "他拉开书包侧面的拉链，给你看了一眼。" },
        { speaker: "旁白", text: "里面放着两瓶鱼食。" }
      ]
    },
    {
      id: "tr_tu_04",
      title: "训练室 · 习题册进度",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["tu"],
      actors: ["于者辽"],
      steps: [
        { speaker: "旁白", text: "你正在训练室里做死活题，于者辽拿着一本和你一模一样的习题册走了过来。" },
        { speaker: "于者辽", text: "「你做到第几题了？」" },
        { speaker: "{{player}}", text: "「四十六。你呢？」" },
        { speaker: "于者辽", text: "「五十二。」" },
        { speaker: "旁白", text: "你顿时坐直了身子。" },
        { speaker: "{{player}}", text: "「你昨天不是才做到三十几题吗？」" },
        { speaker: "于者辽", text: "「嗯，昨天晚上回去又做了一点。」" },
        { speaker: "旁白", text: "你决定今晚回去也做一点。" }
      ]
    },
    {
      id: "tr_tu_05",
      title: "训练室 · 左上角的劫材",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["tu"],
      actors: ["于者辽"],
      steps: [
        { speaker: "旁白", text: "于者辽在你的棋盘旁边站了好一会儿。" },
        { speaker: "旁白", text: "等到对局结束，他才俯下身来，小声问你。" },
        { speaker: "于者辽", text: "「你刚才是不是忘了左上角还有个劫材？」" },
        { speaker: "{{player}}", text: "「没有呀，那个劫材我留着有用的。」" },
        { speaker: "于者辽", text: "「哦，我还以为你没看见呢。」" },
        { speaker: "旁白", text: "他点了点头，放心地走了。" },
        { speaker: "旁白", text: "你重新看向棋盘的左上角。" },
        { speaker: "旁白", text: "……还真有个劫材。" }
      ]
    },

    // ==================== 柯桔（10） ====================
    {
      id: "tr_ke_01",
      title: "训练室 · 没带钥匙",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: [],
      actors: ["柯桔"],
      steps: [
        { speaker: "旁白", text: "你在训练室里找了一圈，终于在一群围观别人下棋的人里找到了哥哥。" },
        { speaker: "{{player}}", text: "「哥哥，你今天出门带钥匙了吗？」" },
        { speaker: "柯桔", text: "「没带啊，怎么了？」" },
        { speaker: "旁白", text: "你没有说话。" },
        { speaker: "旁白", text: "哥哥慢慢转过头来。" },
        { speaker: "柯桔", text: "「……你也没带啊？」" },
        { speaker: "{{player}}", text: "「嗯。」" },
        { speaker: "柯桔", text: "「………」" },
        { speaker: "柯桔", text: "「你给妈妈打个电话，问问她今天几点回来。」" }
      ]
    },
    {
      id: "tr_ke_02",
      title: "训练室 · 这边宽敞",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["lian"],
      actors: ["柯桔", "乐步庭"],
      steps: [
        { speaker: "旁白", text: "哥哥正在和乐步庭下快棋。" },
        { speaker: "旁白", text: "你搬了把椅子，十分自然地在乐步庭身边坐了下来。" },
        { speaker: "柯桔", text: "「哎，你怎么坐那边去了？」" },
        { speaker: "{{player}}", text: "「这边宽敞呀。」" },
        { speaker: "旁白", text: "哥哥低头看了看自己身旁的空位，将书包拿到了地上。" },
        { speaker: "柯桔", text: "「现在呢？」" },
        { speaker: "乐步庭", text: "「柯桔，你下不下了？」" }
      ]
    },
    {
      id: "tr_ke_03",
      title: "训练室 · 揉头发",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: [],
      actors: ["柯桔"],
      steps: [
        { speaker: "旁白", text: "路过哥哥身边的时候，你顺手揉了一把他的头发。" },
        { speaker: "柯桔", text: "「哎哎哎，干嘛呢？」" },
        { speaker: "{{player}}", text: "「没干嘛呀。」" },
        { speaker: "旁白", text: "你若无其事地继续往前走。" },
        { speaker: "旁白", text: "走出两步，头顶也被人揉了一把。" }
      ]
    },
    {
      id: "tr_ke_04",
      title: "训练室 · 看看你",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: [],
      actors: ["柯桔"],
      steps: [
        { speaker: "柯桔", text: "「{{playerShort}}，过来一下。」" },
        { speaker: "{{player}}", text: "「怎么啦？」" },
        { speaker: "柯桔", text: "「没事，看看你。」" },
        { speaker: "{{player}}", text: "「……你好无聊啊。」" },
        { speaker: "柯桔", text: "「哈哈哈哈哈。」" }
      ]
    },
    {
      id: "tr_ke_05",
      title: "训练室 · 有棋要问你",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: [],
      actors: ["柯桔"],
      steps: [
        { speaker: "旁白", text: "你在哥哥身边坐了下来。" },
        { speaker: "柯桔", text: "「怎么了，有棋要问我啊？」" },
        { speaker: "{{player}}", text: "「没有呀，来看看你在干嘛。」" },
        { speaker: "柯桔", text: "「哦，那正好。」" },
        { speaker: "旁白", text: "哥哥将面前的棋盘往你这边推了推。" },
        { speaker: "柯桔", text: "「我有棋要问你。」" }
      ]
    },
    {
      id: "tr_ke_06",
      title: "训练室 · 帮忙接水",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: [],
      actors: ["柯桔"],
      steps: [
        { speaker: "旁白", text: "哥哥拿着水杯从你身边经过。" },
        { speaker: "{{player}}", text: "「哥哥，帮我也接一下水。」" },
        { speaker: "柯桔", text: "「自己去。」" },
        { speaker: "旁白", text: "你十分熟练地将水杯递了过去。" },
        { speaker: "旁白", text: "哥哥也十分熟练地接了过去。" }
      ]
    },
    {
      id: "tr_ke_07",
      title: "训练室 · 想问什么来着",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: [],
      actors: ["柯桔"],
      steps: [
        { speaker: "柯桔", text: "「哎，{{playerShort}}，哥哥问你个事。」" },
        { speaker: "{{player}}", text: "「嗯？」" },
        { speaker: "旁白", text: "哥哥看着你，沉默了几秒。" },
        { speaker: "柯桔", text: "「……我刚才想问你什么来着？」" },
        { speaker: "{{player}}", text: "「我怎么知道呀！」" }
      ]
    },
    {
      id: "tr_ke_08",
      title: "训练室 · 拍左肩",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: [],
      actors: ["柯桔"],
      steps: [
        { speaker: "旁白", text: "你正低着头摆棋，忽然有人从身后轻轻拍了拍你的左肩。" },
        { speaker: "旁白", text: "你熟练地向右转过头去。" },
        { speaker: "柯桔", text: "「啧。」" },
        { speaker: "{{player}}", text: "「哥哥，你能不能换个花样呀？」" },
        { speaker: "柯桔", text: "「你小时候明明每次都上当的。」" }
      ]
    },
    {
      id: "tr_ke_09",
      title: "训练室 · 这谁的棋",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: [],
      actors: ["柯桔"],
      steps: [
        { speaker: "旁白", text: "哥哥俯下身来看了一会儿你面前的棋盘。" },
        { speaker: "柯桔", text: "「这谁的棋啊？」" },
        { speaker: "{{player}}", text: "「我的呀。」" },
        { speaker: "柯桔", text: "「黑的白的？」" },
        { speaker: "{{player}}", text: "「白的。」" },
        { speaker: "柯桔", text: "「可以啊，这几手下得挺好的。」" },
        { speaker: "旁白", text: "你忍不住弯起了嘴角。" }
      ]
    },
    {
      id: "tr_ke_10",
      title: "训练室 · 半袋饼干",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: [],
      actors: ["柯桔"],
      steps: [
        { speaker: "{{player}}", text: "「哥哥，你有没有什么吃的呀？」" },
        { speaker: "柯桔", text: "「你翻翻我包，应该还有。」" },
        { speaker: "旁白", text: "你从哥哥的书包里翻出了半袋饼干。" },
        { speaker: "{{player}}", text: "「那我拿走啦。」" },
        { speaker: "柯桔", text: "「嗯，拿去吧。」" },
        { speaker: "旁白", text: "等你走出去好一段距离，身后才传来哥哥的声音。" },
        { speaker: "柯桔", text: "「哎！给我留两块啊！」" }
      ]
    },

    // ==================== 乐步庭（5） ====================
    {
      id: "tr_lian_01",
      title: "训练室 · 挑零食",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["lian"],
      actors: ["乐步庭"],
      steps: [
        { speaker: "旁白", text: "乐步庭拎着一袋零食走进训练室，经过你身边时，十分自然地将袋口撑开了些。" },
        { speaker: "乐步庭", text: "「来，挑一个。」" },
        { speaker: "{{player}}", text: "「可以挑两个吗？」" },
        { speaker: "乐步庭", text: "「可以啊。」" },
        { speaker: "旁白", text: "你心满意足地挑了两样。" },
        { speaker: "乐步庭", text: "「哈哈，我就知道你要拿这个。」" }
      ]
    },
    {
      id: "tr_lian_02",
      title: "训练室 · 乐乐哥要干嘛",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["lian"],
      actors: ["乐步庭"],
      steps: [
        { speaker: "旁白", text: "隔着训练室里好几排桌子，你看见乐步庭正笑眯眯地朝你走来。" },
        { speaker: "{{player}}", text: "「……乐乐哥要干嘛？」" },
        { speaker: "乐步庭", text: "「我还没说话呢！」" },
        { speaker: "{{player}}", text: "「总觉得你又要捉弄我了。」" },
        { speaker: "乐步庭", text: "「不是，你哥平时到底跟你说了我多少坏话啊？」" }
      ]
    },
    {
      id: "tr_lian_03",
      title: "训练室 · 打招呼",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["lian"],
      actors: ["乐步庭"],
      steps: [
        { speaker: "旁白", text: "你刚踏进训练室，便被乐步庭叫住了。" },
        { speaker: "乐步庭", text: "「{{playerShort}}，今天怎么不跟我打招呼呀？」" },
        { speaker: "{{player}}", text: "「我这不是还没走到你那嘛！」" },
        { speaker: "乐步庭", text: "「哦，那你走吧。」" },
        { speaker: "旁白", text: "你继续往前走了几步。" },
        { speaker: "{{player}}", text: "「乐乐哥早！」" },
        { speaker: "乐步庭", text: "「诶，早！」" }
      ]
    },
    {
      id: "tr_lian_04",
      title: "训练室 · 想到一块去了",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["lian"],
      actors: ["乐步庭"],
      steps: [
        { speaker: "旁白", text: "训练室里，乐步庭正弯着腰，饶有兴致地看着你面前的棋局。" },
        { speaker: "乐步庭", text: "「哎，这儿要是我来下的话……」" },
        { speaker: "{{player}}", text: "「乐乐哥，你先别说！」" },
        { speaker: "乐步庭", text: "「好好好，你自己想。」" },
        { speaker: "旁白", text: "片刻之后，你落下了一颗黑子。" },
        { speaker: "乐步庭", text: "「哎呀，咱俩想到一块去了。」" }
      ]
    },
    {
      id: "tr_lian_05",
      title: "训练室 · 落下的外套",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["lian"],
      actors: ["乐步庭"],
      steps: [
        { speaker: "旁白", text: "你在训练室里捡到了一件不知道是谁落下的外套。" },
        { speaker: "{{player}}", text: "「乐乐哥，你知道这是谁的吗？」" },
        { speaker: "乐步庭", text: "「我看看。」" },
        { speaker: "旁白", text: "乐步庭接过去，翻来覆去地看了两眼。" },
        { speaker: "乐步庭", text: "「这不我的嘛！」" },
        { speaker: "{{player}}", text: "「………」" },
        { speaker: "乐步庭", text: "「我就说我好像少了件衣服。」" }
      ]
    },

    // ==================== 明毓行（6） ====================
    {
      id: "tr_mi_01",
      title: "训练室 · 刚才那手棋",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["mi"],
      actors: ["明毓行"],
      steps: [
        { speaker: "旁白", text: "训练室里，明毓行正端着水杯，慢悠悠地从你身后经过。" },
        { speaker: "旁白", text: "走出去几步，他又退了回来。" },
        { speaker: "明毓行", text: "「哎？你刚才那手棋怎么下的？」" },
        { speaker: "旁白", text: "你指了指棋盘。" },
        { speaker: "明毓行", text: "「哦，有意思。」" },
        { speaker: "旁白", text: "他放下水杯，拉了把椅子坐了下来。" }
      ]
    },
    {
      id: "tr_mi_02",
      title: "训练室 · 看看敢不敢断",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["mi"],
      actors: ["明毓行"],
      steps: [
        { speaker: "旁白", text: "你在训练室里看明毓行下了一会儿网棋。" },
        { speaker: "{{player}}", text: "「明哥，你这里直接退一个不就好了吗？」" },
        { speaker: "明毓行", text: "「是啊。」" },
        { speaker: "{{player}}", text: "「那你为什么还要扳出去呀？」" },
        { speaker: "明毓行", text: "「我想看看他敢不敢断。」" },
        { speaker: "旁白", text: "话音刚落，对方便断了上来。" },
        { speaker: "明毓行", text: "「哟，还真敢。」" }
      ]
    },
    {
      id: "tr_mi_03",
      title: "训练室 · 能下的地方多",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["mi"],
      actors: ["明毓行"],
      steps: [
        { speaker: "旁白", text: "训练室里，你正对着棋盘上的两种变化犹豫不决。" },
        { speaker: "{{player}}", text: "「明哥，这两个图你喜欢哪个呀？」" },
        { speaker: "明毓行", text: "「我啊？后面这个。」" },
        { speaker: "{{player}}", text: "「后面这个黑棋不是要稍微差一点吗？」" },
        { speaker: "明毓行", text: "「嗯，是差一点。」" },
        { speaker: "{{player}}", text: "「那你还选这个？」" },
        { speaker: "明毓行", text: "「后面这个能下的地方多啊，换了前面那个图，我都不知道上哪去找机会了。」" }
      ]
    },
    {
      id: "tr_mi_04",
      title: "训练室 · 闭目养神",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["mi"],
      actors: ["明毓行"],
      steps: [
        { speaker: "旁白", text: "你刚走进训练室，便看见明毓行正靠在椅背上闭目养神。" },
        { speaker: "旁白", text: "你放轻了脚步，准备从他身旁绕过去。" },
        { speaker: "明毓行", text: "「干嘛呢，鬼鬼祟祟的。」" },
        { speaker: "{{player}}", text: "「……我以为你睡着了！」" },
        { speaker: "旁白", text: "他睁开眼睛，笑眯眯地看了你一眼。" },
        { speaker: "明毓行", text: "「差一点。」" }
      ]
    },
    {
      id: "tr_mi_05",
      title: "训练室 · 轻松一点的棋",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["mi"],
      actors: ["明毓行"],
      steps: [
        { speaker: "旁白", text: "你抱着棋罐，在训练室里物色今天的对手。" },
        { speaker: "明毓行", text: "「找人下棋啊？」" },
        { speaker: "{{player}}", text: "「嗯嗯。」" },
        { speaker: "明毓行", text: "「来，跟我下。」" },
        { speaker: "旁白", text: "你有些犹豫。" },
        { speaker: "{{player}}", text: "「可是我今天想下盘轻松一点的……」" },
        { speaker: "明毓行", text: "「我今天也想下盘轻松一点的。」" },
        { speaker: "{{player}}", text: "「………」" },
        { speaker: "旁白", text: "他倒是挺会挑对手的。" }
      ]
    },
    {
      id: "tr_mi_06",
      title: "训练室 · 拍下饼干",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["mi"],
      actors: ["明毓行"],
      steps: [
        { speaker: "旁白", text: "你在训练室里拆了一包新买的饼干，顺手分给明毓行一块。" },
        { speaker: "明毓行", text: "「谢谢啊。」" },
        { speaker: "旁白", text: "过了一会儿。" },
        { speaker: "明毓行", text: "「你这个饼干还有吗？」" },
        { speaker: "{{player}}", text: "「有呀。」" },
        { speaker: "旁白", text: "你索性将整包饼干递了过去。" },
        { speaker: "旁白", text: "明毓行却只是翻到背面，拿出手机拍了张照片。" },
        { speaker: "明毓行", text: "「挺好吃的，我也买点。」" }
      ]
    },

    // ==================== 齐延煜 & 柯桔（7） ====================
    {
      id: "tr_fan_ke_01",
      title: "训练室 · 互相等",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["fan"],
      actors: ["柯桔", "齐延煜"],
      steps: [
        { speaker: "旁白", text: "你走进训练室的时候，哥哥和齐延煜正面对面坐着，各自低头玩着手机。" },
        { speaker: "旁白", text: "桌上的棋盘干干净净，一颗棋子也没有。" },
        { speaker: "{{player}}", text: "「你们俩在干嘛呀？」" },
        { speaker: "柯桔", text: "「等他下棋啊。」" },
        { speaker: "齐延煜", text: "「……我在等你啊。」" },
        { speaker: "旁白", text: "两个人同时抬起了头。" }
      ]
    },
    {
      id: "tr_fan_ke_02",
      title: "训练室 · 桌上的手机",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["fan"],
      actors: ["齐延煜", "柯桔"],
      steps: [
        { speaker: "旁白", text: "你在训练室里找到了正在独自摆棋的齐延煜。" },
        { speaker: "{{player}}", text: "「齐老板，你看见我哥哥了吗？」" },
        { speaker: "齐延煜", text: "「刚出去。」" },
        { speaker: "{{player}}", text: "「去哪里啦？」" },
        { speaker: "齐延煜", text: "「不知道，你等会儿吧，他马上就回来了。」" },
        { speaker: "{{player}}", text: "「你怎么知道呀？」" },
        { speaker: "旁白", text: "齐延煜指了指桌上的手机。" },
        { speaker: "齐延煜", text: "「他没拿这个。」" }
      ]
    },
    {
      id: "tr_fan_ke_03",
      title: "训练室 · 不用收棋",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["fan"],
      actors: ["齐延煜", "柯桔"],
      steps: [
        { speaker: "旁白", text: "你在训练室里看齐延煜下了一会儿网棋。" },
        { speaker: "{{player}}", text: "「对面是我哥哥吗？」" },
        { speaker: "齐延煜", text: "「嗯。」" },
        { speaker: "{{player}}", text: "「你们俩怎么不直接面对面下呀？」" },
        { speaker: "旁白", text: "毕竟，哥哥就坐在离你们不到三米远的地方。" },
        { speaker: "齐延煜", text: "「你问他。」" },
        { speaker: "旁白", text: "你扭头看向哥哥。" },
        { speaker: "柯桔", text: "「网上下不用收棋啊。」" }
      ]
    },
    {
      id: "tr_fan_ke_04",
      title: "训练室 · 也不行",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["fan"],
      actors: ["柯桔", "齐延煜"],
      steps: [
        { speaker: "旁白", text: "你路过训练室后排的时候，哥哥和齐延煜正凑在一起研究一盘棋。" },
        { speaker: "柯桔", text: "「不对不对，你这个地方再摆一遍。」" },
        { speaker: "旁白", text: "齐延煜依言又摆了一遍。" },
        { speaker: "柯桔", text: "「哦——」" },
        { speaker: "旁白", text: "哥哥盯着棋盘看了一会。" },
        { speaker: "柯桔", text: "「那我要是……」" },
        { speaker: "齐延煜", text: "「也不行。」" },
        { speaker: "柯桔", text: "「我都还没说呢！」" },
        { speaker: "旁白", text: "齐延煜伸手在棋盘上点了一下。" },
        { speaker: "齐延煜", text: "「你是不是想下这？」" },
        { speaker: "柯桔", text: "「……对。」" }
      ]
    },
    {
      id: "tr_fan_ke_05",
      title: "训练室 · 旁边的空位",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["fan"],
      actors: ["齐延煜", "柯桔"],
      steps: [
        { speaker: "旁白", text: "你抱着棋罐走进训练室，恰好看见齐延煜身边有个空位。" },
        { speaker: "{{player}}", text: "「齐老板，这里有人吗？」" },
        { speaker: "齐延煜", text: "「有，你哥的。」" },
        { speaker: "{{player}}", text: "「哦……」" },
        { speaker: "旁白", text: "你正准备去找别的位置。" },
        { speaker: "齐延煜", text: "「你坐吧。」" },
        { speaker: "{{player}}", text: "「那我哥哥呢？」" },
        { speaker: "齐延煜", text: "「他自己会找地方坐的。」" }
      ]
    },
    {
      id: "tr_fan_ke_06",
      title: "训练室 · 插不上话",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["fan"],
      actors: ["齐延煜", "柯桔"],
      steps: [
        { speaker: "旁白", text: "训练室里，你正向齐延煜请教一盘棋。" },
        { speaker: "旁白", text: "哥哥不知什么时候也搬了把椅子过来，很快便加入了讨论。" },
        { speaker: "旁白", text: "十分钟后。" },
        { speaker: "旁白", text: "你已经彻底插不上话了。" },
        { speaker: "旁白", text: "又过了一会儿，齐延煜忽然停下了手里的动作。" },
        { speaker: "齐延煜", text: "「哎，等一下。」" },
        { speaker: "齐延煜", text: "「你妹妹刚才问的什么来着？」" },
        { speaker: "旁白", text: "……谢天谢地，终于有人想起你了。" }
      ]
    },
    {
      id: "tr_fan_ke_07",
      title: "训练室 · 真就两句话",
      badge: "训练室日常",
      scene: "复盘训练室",
      noReward: true,
      requireContacts: ["fan"],
      actors: ["柯桔", "齐延煜"],
      steps: [
        { speaker: "旁白", text: "训练结束以后，你在训练室门口等哥哥收拾东西。" },
        { speaker: "旁白", text: "等了半天，却见他又在齐延煜身边坐了下来。" },
        { speaker: "{{player}}", text: "「哥哥——」" },
        { speaker: "柯桔", text: "「马上马上，我跟齐老板说个事。」" },
        { speaker: "旁白", text: "齐延煜闻言，抬头看向你。" },
        { speaker: "齐延煜", text: "「你先进来坐吧。」" },
        { speaker: "柯桔", text: "「真就两句话！」" },
        { speaker: "旁白", text: "齐延煜伸手替你拉开了旁边的椅子。" }
      ]
    }
  ];

  function findById(id){
    return EVENTS.find(x => x.id === id) || null;
  }

  function pickForReview(state){
    if(!state || state.week < 2) return null;
    const rnd = api.engine && api.engine.random ? api.engine.random(state) : Math.random();
    if(rnd >= 0.45) return null; // 约 45% 概率在训练室触发一条日常小剧场
    const unlocked = new Set(state.unlockedContacts || []);
    const isBusy = name => !!(api.social && api.social.busy && api.social.busy(name, state.date));
    const eligible = EVENTS.filter(ev => {
      if((ev.requireContacts || []).some(cid => !unlocked.has(cid))) return false;
      if((ev.actors || []).some(nm => isBusy(nm))) return false;
      return true;
    });
    if(!eligible.length) return null;
    state.trainingRoomSeen = Array.isArray(state.trainingRoomSeen) ? state.trainingRoomSeen : [];
    let fresh = eligible.filter(ev => !state.trainingRoomSeen.includes(ev.id));
    if(!fresh.length){
      state.trainingRoomSeen = state.trainingRoomSeen.filter(id => !eligible.some(ev => ev.id === id));
      fresh = eligible;
    }
    const rnd2 = api.engine && api.engine.random ? api.engine.random(state) : Math.random();
    const pick = fresh[Math.floor(rnd2 * fresh.length)] || fresh[0];
    if(pick) state.trainingRoomSeen.push(pick.id);
    return pick || null;
  }

  api.trainingRoomEvents = {
    EVENTS,
    findById,
    pickForReview
  };
})(window);
