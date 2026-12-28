(function(root){
  "use strict";
  const api = root.QiluRPG = root.QiluRPG || {};

  // 2016–2025 农历春节（正月初一）公历日期
  const SPRING_FESTIVAL_DATES = {
    2016: "2016-02-08",
    2017: "2017-01-28",
    2018: "2018-02-16",
    2019: "2019-02-05",
    2020: "2020-01-25",
    2021: "2021-02-12",
    2022: "2022-02-01",
    2023: "2023-01-22",
    2024: "2024-02-10",
    2025: "2025-01-29"
  };

  // ==================== 一、妹妹生日事件（每年 6 月 5 日所在周） ====================
  const SISTER_BIRTHDAY = [
    {
      id: "sb_01", title: "妹妹生日 · 零点祝福", scene: "宿舍", badge: "🎂 生日特别剧情",
      steps: [
        { speaker: "旁白", text: "距离零点还有一分钟的时候，哥哥的消息就已经发了过来。" },
        { speaker: "柯桔", text: "「生日快乐！！！」" },
        { speaker: "{{player}}", text: "「哥哥，还差一分钟。」" },
        { speaker: "柯桔", text: "「？」" },
        { speaker: "柯桔", text: "「我手机快了？」" },
        { speaker: "旁白", text: "一分钟后。" },
        { speaker: "柯桔", text: "「生日快乐！！！」" },
        { speaker: "柯桔", text: "「刚才那条不算。」" }
      ]
    },
    {
      id: "sb_02", title: "妹妹生日 · 长高了没有", scene: "柯家客厅", badge: "🎂 生日特别剧情",
      maxAge: 17,
      steps: [
        { speaker: "旁白", text: "妈妈打来视频电话，聊着聊着，忽然问起你最近有没有长高。" },
        { speaker: "旁白", text: "哥哥闻言，特意找来一把卷尺。" },
        { speaker: "柯桔", text: "「站直了啊。」" },
        { speaker: "{{player}}", text: "「我已经站直了。」" },
        { speaker: "柯桔", text: "「脚后跟放下来。」" },
        { speaker: "{{player}}", text: "「……」" },
        { speaker: "旁白", text: "哥哥在电话那头向妈妈如实汇报了你的作弊行为。" },
        { speaker: "旁白", text: "真讨厌。" }
      ]
    },
    {
      id: "sb_03", title: "妹妹生日 · 异地生日", scene: "柯家客厅", badge: "🎂 生日特别剧情",
      steps: [
        { speaker: "旁白", text: "因为比赛安排，哥哥今年没能回来陪你过生日。" },
        { speaker: "旁白", text: "晚上，你接到了他的视频电话。" },
        { speaker: "柯桔", text: "「蛋糕呢？给我看看。」" },
        { speaker: "旁白", text: "你将镜头转向桌上的蛋糕。" },
        { speaker: "柯桔", text: "「哎，这个看起来不错啊。」" },
        { speaker: "{{player}}", text: "「可惜哥哥吃不到。」" },
        { speaker: "柯桔", text: "「你等一下。」" },
        { speaker: "旁白", text: "镜头一阵晃动。" },
        { speaker: "旁白", text: "再看清楚的时候，哥哥已经从酒店房间的小冰箱里拿出了一块小蛋糕。" },
        { speaker: "柯桔", text: "「行了，一起吃吧。」" }
      ]
    },
    {
      id: "sb_04", title: "妹妹生日 · 生日特权", scene: "厨房餐桌", badge: "🎂 生日特别剧情",
      steps: [
        { speaker: "旁白", text: "晚饭过后，你照例被哥哥叫去帮忙收拾桌子。" },
        { speaker: "{{player}}", text: "「哥哥。」" },
        { speaker: "柯桔", text: "「嗯？」" },
        { speaker: "{{player}}", text: "「今天是我的生日诶。」" },
        { speaker: "柯桔", text: "「……哦。」" },
        { speaker: "旁白", text: "哥哥接过你手里的碗。" },
        { speaker: "旁白", text: "过了一会儿，厨房里传来他的声音。" },
        { speaker: "柯桔", text: "「提前跟你说好啊！我生日那天也得是这个待遇！」" }
      ]
    },
    {
      id: "sb_05", title: "妹妹生日 · 小时候的照片", scene: "柯家客厅", badge: "🎂 生日特别剧情",
      steps: [
        { speaker: "旁白", text: "妈妈在家庭群里发了好几张你小时候的照片。" },
        { speaker: "旁白", text: "其中一张，你正坐在地上，怀里抱着哥哥的棋盒，身边散落着一地棋子。", cg: "CG与纪念/妹妹酱怀抱棋罐的童年.webp" },
        { speaker: "柯桔", text: "「这张我记得。」" },
        { speaker: "柯桔", text: "「那天捡棋子捡了半天。」" },
        { speaker: "{{player}}", text: "「我怎么一点印象都没有。」" },
        { speaker: "柯桔", text: "「你那时候连话都说不利索。」" },
        { speaker: "柯桔", text: "「倒是已经很会给我找事情做了。」" }
      ]
    },
    {
      id: "sb_06", title: "妹妹生日 · 又长大了一岁", scene: "柯家客厅", badge: "🎂 生日特别剧情",
      steps: [
        { speaker: "旁白", text: "吃完蛋糕，哥哥靠在沙发上翻看刚才拍的照片。" },
        { speaker: "柯桔", text: "「时间过得还真快。」" },
        { speaker: "{{player}}", text: "「怎么啦？」" },
        { speaker: "柯桔", text: "「以前带你出去玩，还得一路牵着你，走不了多远就要我背。」" },
        { speaker: "{{player}}", text: "「是吗？」" },
        { speaker: "柯桔", text: "「是啊，背着背着还睡着了。」" },
        { speaker: "旁白", text: "他将手机递给你看。" },
        { speaker: "旁白", text: "屏幕上是今天刚拍的合照。" },
        { speaker: "柯桔", text: "「现在都这么大了。」" },
        { speaker: "{{player}}", text: "「哥哥觉得不好吗？」" },
        { speaker: "柯桔", text: "「挺好的啊。」" },
        { speaker: "旁白", text: "他又看了一眼照片。" },
        { speaker: "柯桔", text: "「就是感觉也没过去多久嘛。」" }
      ]
    },
    {
      id: "sb_07", title: "妹妹生日 · 等我回来再拆", scene: "柯家客厅", badge: "🎂 生日特别剧情",
      steps: [
        { speaker: "旁白", text: "哥哥出门比赛前，特意交代你，放在书房里的快递不许拆。" },
        { speaker: "旁白", text: "今天是你的生日。" },
        { speaker: "旁白", text: "从早上开始，他已经发了三条消息确认你有没有偷看。" },
        { speaker: "{{player}}", text: "「哥哥，你就这么不相信我吗？」" },
        { speaker: "柯桔", text: "「主要是我想看看你拆礼物的时候是什么反应。」" },
        { speaker: "柯桔", text: "「你要是实在等不及了也行。」" },
        { speaker: "柯桔", text: "「给我打个视频。」" }
      ]
    },
    {
      id: "sb_08", title: "妹妹生日 · 意外泄露的惊喜", scene: "柯家客厅", badge: "🎂 生日特别剧情",
      steps: [
        { speaker: "旁白", text: "今天训练结束得比平时早一些。" },
        { speaker: "旁白", text: "你刚走到家门口，便听见屋里传来乐步庭的声音。" },
        { speaker: "乐步庭", text: "「你问问你妹妹到哪儿了啊。」" },
        { speaker: "柯桔", text: "「我刚问过，她说快到了。」" },
        { speaker: "乐步庭", text: "「那你赶紧把灯关了！」" },
        { speaker: "旁白", text: "你看着手里的钥匙。" },
        {
          type: "choice",
          prompt: "屋里的动静听得一清二楚，你决定……",
          options: [
            {
              text: "配合他们一下。",
              steps: [
                { speaker: "旁白", text: "你在门口又等了半分钟，才故意弄出一些开门的动静。" },
                { speaker: "旁白", text: "推开门的瞬间，客厅里响起了一片生日快乐。" },
                { speaker: "{{player}}", text: "「哇！」" },
                { speaker: "乐步庭", text: "「怎么样，没想到吧？」" },
                { speaker: "{{player}}", text: "「嗯！」" }
              ]
            },
            {
              text: "提醒他们小声一点。",
              steps: [
                { speaker: "旁白", text: "你敲了敲门。" },
                { speaker: "{{player}}", text: "「哥哥，你们说话的声音外面都听得见哦。」" },
                { speaker: "旁白", text: "屋里顿时安静了。" },
                { speaker: "旁白", text: "几秒钟后。" },
                { speaker: "柯桔", text: "「乐步庭！我刚才是不是叫你小点声！」" }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "sb_09", title: "妹妹生日 · 哥哥的朋友圈", scene: "柯家客厅", badge: "🎂 生日特别剧情",
      momentPost: {
        id: "moment_sister_birthday_sleep",
        author: "柯桔",
        text: "我们家小朋友又长大一岁啦！生日快乐，天天开心！🎂",
        photo: "图片/CG与纪念/妹妹酱午后围棋桌边熟睡.webp",
        location: "纹枰市 · 家",
        time: "19:20",
        likes: ["乐步庭", "齐延煜", "明毓行", "段云远", "戈故", "何源桓"],
        comments: [
          { from: "乐步庭", text: "这照片我好像见过。" },
          { from: "齐延煜", text: "你以前拿给我们看过。" },
          { from: "明毓行", text: "还有一张脸上压出棋盘印子的。" },
          { from: "柯桔", isReply: true, to: "明毓行", text: "那张我找了半天没找到。" }
        ],
        options: [
          { myText: "？？？哥哥你怎么把这张发出来了！", replyFrom: "柯桔", replyText: "这不是挺可爱的嘛，全棋院都夸！" },
          { myText: "脸上压出棋盘印子那张绝对不许找！", replyFrom: "柯桔", replyText: "放心放心，真没找到（大概）。" }
        ]
      },
      steps: [
        { speaker: "旁白", text: "今天哥哥难得发了一条与你有关的朋友圈。" },
        { speaker: "旁白", text: "「我们家小朋友又长大一岁啦！生日快乐，天天开心！🎂」", cg: "CG与纪念/妹妹酱午后围棋桌边熟睡.webp" },
        { speaker: "旁白", text: "配图是你小时候趴在棋盘旁边睡觉的照片。" },
        { speaker: "旁白", text: "底下已经有了不少评论。" },
        { speaker: "乐步庭", text: "「这照片我好像见过。」" },
        { speaker: "齐延煜", text: "「你以前拿给我们看过。」" },
        { speaker: "明毓行", text: "「还有一张脸上压出棋盘印子的。」" },
        { speaker: "{{player}}", text: "「？？？」" },
        { speaker: "柯桔", text: "（回复 明毓行）「那张我找了半天没找到。」" },
        { speaker: "旁白", text: "这条动态已经同步出现在你的朋友圈里了。" }
      ]
    },
    {
      id: "sb_10", title: "妹妹生日 · 长寿面", scene: "厨房餐桌", badge: "🎂 生日特别剧情",
      steps: [
        { speaker: "旁白", text: "早上起床的时候，哥哥正在厨房里面忙活。" },
        { speaker: "旁白", text: "听见动静，他探出头来。" },
        { speaker: "柯桔", text: "「起来啦？正好，洗个脸吃面。」" },
        { speaker: "旁白", text: "妈妈今天有事出门了，临走前特意嘱咐哥哥给你煮一碗长寿面。" },
        { speaker: "旁白", text: "等你坐到餐桌前，哥哥端着碗走了过来。" },
        { speaker: "旁白", text: "面条上卧着两个荷包蛋。" },
        { speaker: "{{player}}", text: "「为什么有两个鸡蛋？」" },
        { speaker: "柯桔", text: "「第一个煎破了。」" },
        { speaker: "{{player}}", text: "「哦。」" },
        { speaker: "柯桔", text: "「过生日嘛，给你重新煎了一个完整的。」" }
      ]
    },
    {
      id: "sb_11", title: "妹妹生日 · 家庭群里的红包", scene: "柯家客厅", badge: "🎂 生日特别剧情",
      steps: [
        { speaker: "旁白", text: "今天一早，爸爸妈妈便先后在家庭群里给你发了生日红包。" },
        { speaker: "旁白", text: "哥哥迟迟没有动静。" },
        { speaker: "旁白", text: "过了好一会儿，你收到了一笔来自哥哥的单独转账。" },
        { speaker: "旁白", text: "随后又收到一条消息。" },
        { speaker: "柯桔", text: "「别告诉妈妈。」" },
        { speaker: "{{player}}", text: "「为什么？」" },
        { speaker: "柯桔", text: "「她说我每次都给你太多钱了。」" },
        { speaker: "{{player}}", text: "「那哥哥为什么还给这么多？」" },
        { speaker: "柯桔", text: "「因为也没多少啊。」" }
      ]
    },
    {
      id: "sb_12", title: "妹妹生日 · 今天想做什么", scene: "柯家客厅", badge: "🎂 生日特别剧情",
      steps: [
        { speaker: "旁白", text: "难得碰上你过生日，兄妹俩又都没有比赛。" },
        { speaker: "旁白", text: "哥哥前一天晚上便兴致勃勃地问你，明天想去哪里玩。" },
        {
          type: "choice",
          prompt: "生日这一天，你想去哪里？",
          options: [
            {
              text: "去游乐园。",
              steps: [
                { speaker: "柯桔", text: "「可以啊，我查查几点开门。」" },
                { speaker: "旁白", text: "他低头看了一会儿手机。" },
                { speaker: "柯桔", text: "「……咱们一定要这么早去吗？」" }
              ]
            },
            {
              text: "出去逛街。",
              steps: [
                { speaker: "柯桔", text: "「好啊。」" },
                { speaker: "柯桔", text: "「先说好，逛累了得找个地方让我坐会儿。」" }
              ]
            },
            {
              text: "就在家里待着。",
              steps: [
                { speaker: "柯桔", text: "「哪儿都不去？」" },
                { speaker: "{{player}}", text: "「嗯，想睡到自然醒。」" },
                { speaker: "旁白", text: "哥哥沉思片刻。" },
                { speaker: "柯桔", text: "「挺好的，我也是这么想的。」" },
                { speaker: "旁白", text: "于是，第二天上午十一点，妈妈不得不先后敲响了你们两个的房门。" }
              ]
            }
          ]
        }
      ]
    }
  ];

  // ==================== 二、哥哥生日事件（每年 8 月 2 日所在周 · 共 11 篇覆盖 2015–2025 零重复） ====================
  const BROTHER_BIRTHDAY = [
    {
      id: "bb_01", title: "哥哥生日 · 第一个打来电话的人", scene: "宿舍", badge: "🎉 哥哥生日",
      steps: [
        { speaker: "旁白", text: "今年哥哥生日的时候，你们恰好都在外地参加比赛。" },
        { speaker: "旁白", text: "只不过一个在南方，一个在北方。" },
        { speaker: "旁白", text: "晚上十一点五十九分，你拨通了哥哥的电话。" },
        { speaker: "柯桔", text: "「喂？」" },
        { speaker: "{{player}}", text: "「哥哥，你等等。」" },
        { speaker: "柯桔", text: "「等什么？」" },
        { speaker: "{{player}}", text: "「还有十几秒。」" },
        { speaker: "旁白", text: "电话那头传来哥哥的笑声。" },
        { speaker: "柯桔", text: "「行，我等着。」" },
        { speaker: "旁白", text: "你盯着手机上方的时间。" },
        { speaker: "旁白", text: "终于，数字跳到了零点。" },
        { speaker: "{{player}}", text: "「哥哥，生日快乐！」" },
        { speaker: "柯桔", text: "「谢谢{{nickname}}！」" },
        { speaker: "{{player}}", text: "「我是第一个吧？」" },
        { speaker: "柯桔", text: "「嗯，第一个。」" },
        { speaker: "旁白", text: "你满意地躺回枕头上。" },
        { speaker: "柯桔", text: "「好了，赶紧睡觉，明天不是还要比赛吗？」" },
        { speaker: "{{player}}", text: "「知道啦，哥哥晚安。」" },
        { speaker: "旁白", text: "挂断电话没多久，你又收到了哥哥发来的消息。" },
        { speaker: "柯桔", text: "「明天比赛加油。」" },
        { speaker: "柯桔", text: "「睡醒了再回我。」" }
      ]
    },
    {
      id: "bb_02", title: "哥哥生日 · 哥哥也有哥哥吗", scene: "柯家客厅", badge: "🎉 哥哥生日",
      steps: [
        { speaker: "旁白", text: "妈妈从家里带来了一本旧相册。" },
        { speaker: "旁白", text: "趁着今天哥哥过生日，你们一家人坐在客厅里，从头翻起了哥哥小时候的照片。" },
        { speaker: "旁白", text: "其中有一张，哥哥戴着纸做的生日帽，面前摆着一个奶油蛋糕，脸颊上还沾着一点白色的奶油。", cg: "CG与纪念/复古雪豹宝宝三岁生日.webp" },
        { speaker: "旁白", text: "看起来不过三四岁的样子。" },
        { speaker: "{{player}}", text: "「哥哥小时候真的好可爱啊。」" },
        { speaker: "柯桔", text: "「那当然。」" },
        { speaker: "{{player}}", text: "「要是我比哥哥先出生就好了。」" },
        { speaker: "柯桔", text: "「为什么？」" },
        { speaker: "{{player}}", text: "「这样我就可以抱抱小时候的哥哥了呀。」" },
        { speaker: "旁白", text: "你又翻过一页。" },
        { speaker: "{{player}}", text: "「还可以带哥哥出去玩，给哥哥买好吃的。」" },
        { speaker: "柯桔", text: "「那我是不是还得叫你姐姐？」" },
        { speaker: "{{player}}", text: "「对呀。」" },
        { speaker: "柯桔", text: "「想得倒挺美。」" },
        { speaker: "旁白", text: "哥哥伸手翻了几页相册，找到了一张他抱着尚在襁褓中的你的照片。", cg: "CG与纪念/哥哥抱着婴儿妹妹.webp" },
        { speaker: "柯桔", text: "「可惜啊，还是我先当了哥哥。」" }
      ]
    },
    {
      id: "bb_03", title: "哥哥生日 · 生日限定采访", scene: "柯家客厅", badge: "🎉 哥哥生日",
      steps: [
        { speaker: "旁白", text: "你将手握成拳头，举到哥哥面前。" },
        { speaker: "{{player}}", text: "「请问柯桔九段，又长大了一岁，有什么感想吗？」" },
        { speaker: "旁白", text: "哥哥十分配合地清了清嗓子。" },
        { speaker: "柯桔", text: "「首先，非常感谢我的爸爸妈妈……」" },
        { speaker: "{{player}}", text: "「还有呢？」" },
        { speaker: "柯桔", text: "「感谢一直以来支持我的棋迷朋友们。」" },
        { speaker: "{{player}}", text: "「还有呢？」" },
        { speaker: "柯桔", text: "「感谢教过我的各位老师。」" },
        { speaker: "{{player}}", text: "「还有呢？」" },
        { speaker: "旁白", text: "哥哥终于忍不住笑了。" },
        { speaker: "柯桔", text: "「好好好，最重要的，当然是要感谢今天辛苦采访我的这位小记者。」" }
      ]
    },
    {
      id: "bb_04", title: "哥哥生日 · 礼物保密计划", scene: "柯家客厅", badge: "🎉 哥哥生日",
      steps: [
        { speaker: "旁白", text: "为了给哥哥准备生日礼物，你特意找乐步庭帮忙打听了一下他最近有什么想买的东西。" },
        { speaker: "旁白", text: "第二天。" },
        { speaker: "柯桔", text: "「听说你要给我买礼物？」" },
        { speaker: "旁白", text: "你立刻打开了和乐步庭的聊天窗口。" },
        { speaker: "{{player}}", text: "「你怎么告诉哥哥了！！！」" },
        { speaker: "乐步庭", text: "「天地良心，我可没说。」" },
        { speaker: "{{player}}", text: "「那你怎么问他的？」" },
        { speaker: "乐步庭", text: "「我就问他最近有什么想买的东西。」" },
        { speaker: "乐步庭", text: "「然后他问我是不是你让我来问的。」" },
        { speaker: "{{player}}", text: "「你怎么回答的？」" },
        { speaker: "乐步庭", text: "「我说你猜。」" },
        { speaker: "旁白", text: "……" },
        { speaker: "旁白", text: "下次还是找明毓行九段帮忙吧。" }
      ]
    },
    {
      id: "bb_05", title: "哥哥生日 · 一张兑换券", scene: "柯家客厅", badge: "🎉 哥哥生日",
      setFlag: "brotherCoupon",
      steps: [
        { speaker: "旁白", text: "你送给哥哥一张自己制作的生日兑换券。" },
        { speaker: "旁白", text: "凭借这张兑换券，哥哥可以在将来的某一天，请你帮他做一件力所能及的事情。" },
        { speaker: "旁白", text: "哥哥翻来覆去看了半天。" },
        { speaker: "柯桔", text: "「什么事情都可以？」" },
        { speaker: "{{player}}", text: "「力所能及！」" },
        { speaker: "柯桔", text: "「有使用期限吗？」" },
        { speaker: "{{player}}", text: "「没有。」" },
        { speaker: "柯桔", text: "「那我得好好留着。」" },
        { speaker: "旁白", text: "他将兑换券夹进了钱包里。" },
        { speaker: "旁白", text: "直到晚上，你都没能从哥哥嘴里打听出他究竟打算拿它来做什么。" }
      ]
    },
    {
      id: "bb_06", title: "哥哥生日 · 兑换券的用途", scene: "柯家客厅", badge: "🎉 哥哥生日",
      requireFlag: "brotherCoupon",
      steps: [
        { speaker: "旁白", text: "哥哥生日这天，你问他今年想要什么礼物。" },
        { speaker: "旁白", text: "他想了一会儿，忽然起身回了房间。" },
        { speaker: "旁白", text: "再出来时，手里拿着一张你已经有些眼熟的纸片。" },
        { speaker: "柯桔", text: "「这个还算数吧？」" },
        { speaker: "旁白", text: "竟然是你以前送他的那张兑换券。" },
        { speaker: "{{player}}", text: "「哥哥居然还留着啊。」" },
        { speaker: "柯桔", text: "「当然了。」" },
        { speaker: "{{player}}", text: "「那你想让我做什么？」" },
        { speaker: "旁白", text: "哥哥将兑换券递给你。" },
        { speaker: "柯桔", text: "「今天晚上陪我下盘棋吧。」" },
        { speaker: "{{player}}", text: "「……就这个？」" },
        { speaker: "柯桔", text: "「嗯。」" },
        { speaker: "{{player}}", text: "「这个不用兑换券也可以呀。」" },
        { speaker: "旁白", text: "哥哥闻言，立刻将纸片收了回去。" },
        { speaker: "柯桔", text: "「那正好，省下来了。」" }
      ]
    },
    {
      id: "bb_07", title: "哥哥生日 · 来自妹妹的评价", scene: "柯家客厅", badge: "🎉 哥哥生日",
      steps: [
        { speaker: "旁白", text: "晚上，哥哥正坐在沙发上回复朋友们发来的生日祝福。" },
        { speaker: "旁白", text: "忽然，他转过头问你。" },
        { speaker: "柯桔", text: "「哎，你觉得我这个哥哥当得怎么样？」" },
        { speaker: "{{player}}", text: "「怎么突然问这个？」" },
        { speaker: "柯桔", text: "「随便问问嘛。」" },
        {
          type: "choice",
          prompt: "你想怎么评价哥哥？",
          options: [
            {
              text: "世界上最好的哥哥。",
              steps: [
                { speaker: "柯桔", text: "「真的？」" },
                { speaker: "{{player}}", text: "「嗯。」" },
                { speaker: "旁白", text: "哥哥低下头继续回复消息。" },
                { speaker: "旁白", text: "过了一会儿，你发现他还在笑。" }
              ]
            },
            {
              text: "勉强及格。",
              steps: [
                { speaker: "柯桔", text: "「才及格？！」" },
                { speaker: "{{player}}", text: "「主要是经常欺负妹妹。」" },
                { speaker: "柯桔", text: "「你摸着良心说，咱俩到底谁欺负谁比较多？」" }
              ]
            },
            {
              text: "其他方面都很好，就是有点臭美。",
              steps: [
                { speaker: "柯桔", text: "「这个不能算缺点。」" },
                { speaker: "{{player}}", text: "「为什么？」" },
                { speaker: "柯桔", text: "「因为我对自己的评价还是比较客观的。」" }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "bb_08", title: "哥哥生日 · 客厅沙发", scene: "柯家客厅", badge: "🎉 哥哥生日",
      steps: [
        { speaker: "旁白", text: "今天哥哥没有出门。" },
        { speaker: "旁白", text: "乐步庭发消息问他晚上要不要一起出去玩，也被他推掉了。" },
        { speaker: "旁白", text: "吃过晚饭，你看见哥哥抱着靠枕躺在客厅的沙发上看电视。" },
        { speaker: "{{player}}", text: "「哥哥今天不出去玩吗？」" },
        { speaker: "柯桔", text: "「不去了，最近天天在外面跑。」" },
        { speaker: "旁白", text: "他往沙发里面挪了挪，给你腾出了一个位置。" },
        { speaker: "柯桔", text: "「过来坐，陪我看会儿电视。」" },
        { speaker: "旁白", text: "你在他旁边坐下。" },
        { speaker: "旁白", text: "电视里播放着一部不知道从哪里开始看的电视剧。" },
        { speaker: "旁白", text: "半个小时后，哥哥睡着了。" },
        { speaker: "旁白", text: "遥控器还紧紧地攥在手里。" }
      ]
    },
    {
      id: "bb_09", title: "哥哥生日 · 好久以前的生日礼物", scene: "柯家客厅", badge: "🎉 哥哥生日",
      steps: [
        { speaker: "旁白", text: "你去哥哥房间找东西的时候，无意间在书柜里发现了一只歪歪扭扭的黏土小动物。", cg: "社交配图/补过耳朵的黏土小狗.webp" },
        { speaker: "旁白", text: "看着有些眼熟。" },
        { speaker: "{{player}}", text: "「哥哥，这个怎么还在啊？」" },
        { speaker: "柯桔", text: "「哪个？」" },
        { speaker: "旁白", text: "你将那只小动物拿给他看。" },
        { speaker: "柯桔", text: "「哦，这个不是你以前送我的生日礼物吗？」" },
        { speaker: "旁白", text: "你终于想起来了。" },
        { speaker: "旁白", text: "那时候幼儿园里教大家做手工，你特意做了一只小狗，拿回家送给哥哥。" },
        { speaker: "旁白", text: "只是现在看来……" },
        { speaker: "{{player}}", text: "「我小时候做的东西也太丑了吧。」" },
        { speaker: "柯桔", text: "「还好啊，挺可爱的。」" },
        { speaker: "旁白", text: "哥哥从你手里接过去，将它放回了书柜。" },
        { speaker: "柯桔", text: "「就是有只耳朵后来掉了，我拿胶水粘了好几次。」" },
        { speaker: "旁白", text: "你凑近了一些。" },
        { speaker: "旁白", text: "果然，在耳朵和脑袋连接的地方，还留着一点已经发黄的胶水痕迹。" }
      ]
    },
    {
      id: "bb_10", title: "哥哥生日 · 哥哥小时候的愿望", scene: "厨房餐桌", badge: "🎉 哥哥生日",
      steps: [
        { speaker: "旁白", text: "今天是哥哥的生日。" },
        { speaker: "旁白", text: "晚饭的时候，妈妈忽然说起了哥哥小时候的一件趣事。" },
        { speaker: "妈妈", text: "「你哥哥小时候有一年过生日，许的愿望就是想要个妹妹。」" },
        { speaker: "{{player}}", text: "「真的吗？」" },
        { speaker: "妈妈", text: "「真的呀，那时候天天问我，什么时候才能有个妹妹陪他玩。」" },
        { speaker: "旁白", text: "你有些好奇地转过头去。" },
        { speaker: "{{player}}", text: "「哥哥，你还记得吗？」" },
        { speaker: "柯桔", text: "「有这么回事吧。」" },
        { speaker: "{{player}}", text: "「那后来有了妹妹，哥哥开心吗？」" },
        { speaker: "柯桔", text: "「刚开始挺开心的。」" },
        { speaker: "{{player}}", text: "「刚开始？」" },
        { speaker: "柯桔", text: "「后来发现你又不会说话，也不会陪我玩，整天就知道睡觉。」" },
        { speaker: "旁白", text: "妈妈听完笑了起来。" },
        { speaker: "妈妈", text: "「那也不知道是谁，每天放学回来书包都不放，就要先去看看妹妹醒了没有。」" }
      ]
    },
    {
      id: "bb_11", title: "哥哥生日 · 蛋糕上的蜡烛", scene: "柯家客厅", badge: "🎉 哥哥生日",
      steps: [
        { speaker: "旁白", text: "吃蛋糕之前，你帮哥哥拆开了蜡烛的包装，将两根数字蜡烛插在蛋糕上。" },
        { speaker: "{{player}}", text: "「我还是比较喜欢以前那种五颜六色的小蜡烛。」" },
        { speaker: "{{player}}", text: "「可以在蛋糕上插上满满一圈。」" },
        { speaker: "柯桔", text: "「你当然喜欢了。」" },
        { speaker: "旁白", text: "哥哥接过你递来的打火机，笑着看了你一眼。" },
        { speaker: "柯桔", text: "「反正每次都是我许愿，你吹蜡烛。」" },
        { speaker: "{{player}}", text: "「我哪有？」" },
        { speaker: "柯桔", text: "「有一年我连眼睛都还没闭上，你就已经给我吹完了。」" },
        { speaker: "{{player}}", text: "「……那时候我才多大呀。」" },
        { speaker: "旁白", text: "说话间，哥哥已经点好了蜡烛。" },
        { speaker: "旁白", text: "你起身关掉客厅的灯，重新在哥哥身边坐下。" },
        { speaker: "旁白", text: "昏黄的烛光映在哥哥的脸上。他双手合十，闭上眼睛，认认真真地许起了生日愿望。" },
        { speaker: "旁白", text: "也不知道哥哥今年许了什么愿望。" },
        { speaker: "旁白", text: "你托着下巴，安静地等着他。" },
        { speaker: "旁白", text: "过了一会儿，哥哥终于睁开了眼睛。" },
        { speaker: "旁白", text: "你正准备等他吹完蜡烛便起身去开灯，他却迟迟没有动作，反倒将蛋糕往你的方向推了推。" },
        { speaker: "旁白", text: "见你还坐在原地发呆，他笑着催促道。" },
        { speaker: "柯桔", text: "「来啊。」" },
        { speaker: "{{player}}", text: "「嗯？」" },
        { speaker: "柯桔", text: "「今年还给你吹。」" }
      ]
    }
  ];

  // ==================== 三、春节篇（每年农历春节所在周） ====================
  const SPRING_FESTIVAL = [
    {
      id: "ny_01", title: "除夕 · 到底歪没歪", scene: "春节客厅", badge: "🧧 春节特别剧情",
      steps: [
        { speaker: "旁白", text: "除夕一早，妈妈便将贴春联的任务交给了你和哥哥。" },
        { speaker: "旁白", text: "哥哥站在小凳子上，手里拿着春联，你负责站在下面指挥。" },
        { speaker: "{{player}}", text: "「往左边一点。」" },
        { speaker: "柯桔", text: "「这样？」" },
        { speaker: "{{player}}", text: "「再往右一点。」" },
        { speaker: "柯桔", text: "「现在呢？」" },
        { speaker: "{{player}}", text: "「好像还是有一点歪。」" },
        { speaker: "旁白", text: "哥哥低头看了你一眼。" },
        { speaker: "柯桔", text: "「你上来，我下去看。」" },
        { speaker: "旁白", text: "你们两个交换了位置。" },
        { speaker: "柯桔", text: "「左边一点。」" },
        { speaker: "柯桔", text: "「哎，多了多了，回来一点。」" },
        { speaker: "{{player}}", text: "「……」" },
        { speaker: "旁白", text: "十分钟后，爸爸从家里走了出来。" },
        { speaker: "爸爸", text: "「你们两个怎么才贴了一张？」" }
      ]
    },
    {
      id: "ny_02", title: "除夕 · 年货采购", scene: "街角", badge: "🧧 春节特别剧情",
      steps: [
        { speaker: "旁白", text: "超市里挤满了前来置办年货的人。" },
        { speaker: "旁白", text: "妈妈推着购物车走在前面，你和哥哥跟在后面。" },
        { speaker: "旁白", text: "路过零食区时，哥哥往购物车里放了几包薯片。" },
        { speaker: "旁白", text: "你也放了几包。" },
        { speaker: "旁白", text: "哥哥又放了两瓶饮料。" },
        { speaker: "旁白", text: "你拿了一盒巧克力。" },
        { speaker: "旁白", text: "等到妈妈准备往购物车里放水果的时候，终于发现了不对劲。" },
        { speaker: "妈妈", text: "「这些都是谁拿的？」" },
        { speaker: "旁白", text: "你和哥哥同时伸手指向了对方。" },
        { speaker: "柯桔", text: "「她。」" },
        { speaker: "{{player}}", text: "「哥哥。」" },
        { speaker: "妈妈", text: "「……」" }
      ]
    },
    {
      id: "ny_03", title: "除夕 · 大扫除的意外收获", scene: "春节客厅", badge: "🧧 春节特别剧情",
      steps: [
        { speaker: "旁白", text: "整理书柜的时候，你从最底层翻出了一本已经有些泛黄的练习册。" },
        { speaker: "旁白", text: "封面上歪歪扭扭地写着哥哥的名字。" },
        { speaker: "旁白", text: "你好奇地翻开第一页。" },
        { speaker: "{{player}}", text: "「哥哥！你小时候的字好丑啊！」" },
        { speaker: "旁白", text: "原本正在另一边收拾东西的哥哥立即走了过来。" },
        { speaker: "柯桔", text: "「什么东西？」" },
        { speaker: "旁白", text: "你将练习册递给他。" },
        { speaker: "旁白", text: "哥哥翻了几页，忽然乐了。" },
        { speaker: "柯桔", text: "「来来来，你看这里。」" },
        { speaker: "旁白", text: "最后几页的空白处，画满了奇形怪状的小人。" },
        { speaker: "柯桔", text: "「这可都是你的大作啊。」" },
        { speaker: "{{player}}", text: "「……」" },
        { speaker: "旁白", text: "半个小时后，妈妈推门进来。" },
        { speaker: "旁白", text: "你们两个正坐在地板上翻看小时候的相册，旁边的东西依旧堆得乱七八糟。" }
      ]
    },
    {
      id: "ny_04", title: "除夕 · 被征用的职业棋手", scene: "厨房餐桌", badge: "🧧 春节特别剧情",
      steps: [
        { speaker: "旁白", text: "准备年夜饭的时候，妈妈给你和哥哥安排了一盆需要剥壳的虾。" },
        { speaker: "旁白", text: "哥哥搬来两张小板凳。" },
        { speaker: "柯桔", text: "「来，比一下？」" },
        { speaker: "{{player}}", text: "「比什么？」" },
        { speaker: "柯桔", text: "「一人一半，看谁先剥完。」" },
        { speaker: "旁白", text: "你欣然接受了挑战。" },
        { speaker: "旁白", text: "几分钟后，爸爸路过厨房，看见你们两个低着头，谁也不说话，手上的动作一个比一个快。" },
        { speaker: "爸爸", text: "「剥个虾也要比赛啊？」" },
        { speaker: "妈妈", text: "「你别管他们，平时叫他们干点活哪有这么快。」" }
      ]
    },
    {
      id: "ny_05", title: "除夕 · 谁来洗碗", scene: "厨房餐桌", badge: "🧧 春节特别剧情",
      steps: [
        { speaker: "旁白", text: "年夜饭结束，爸爸妈妈忙活了一整天，洗碗的任务自然落到了你和哥哥头上。" },
        { speaker: "柯桔", text: "「猜拳吧，输的人洗碗。」" },
        { speaker: "{{player}}", text: "「那赢的人呢？」" },
        { speaker: "柯桔", text: "「当然是休息啊。」" },
        {
          type: "choice",
          prompt: "决定胜负的时刻到了，你出什么？",
          rps: true,
          options: [
            { text: "出石头。", rpsPick: "rock" },
            { text: "出剪刀。", rpsPick: "scissors" },
            { text: "出布。", rpsPick: "paper" }
          ],
          winSteps: [
            { speaker: "旁白", text: "你漂亮地赢了这一局！" },
            { speaker: "柯桔", text: "「三局两胜？」" },
            { speaker: "{{player}}", text: "「不要。」" },
            { speaker: "柯桔", text: "「五局三胜也行。」" },
            { speaker: "{{player}}", text: "「哥哥，快去洗碗。」" },
            { speaker: "旁白", text: "几分钟后，妈妈经过厨房。" },
            { speaker: "妈妈", text: "「怎么还没开始洗？一个洗一个擦，快点。」" },
            { speaker: "旁白", text: "看来胜负已经不重要了。" }
          ],
          loseSteps: [
            { speaker: "旁白", text: "哥哥险胜一招，得意地扬了扬眉。" },
            { speaker: "{{player}}", text: "「三局两胜！」" },
            { speaker: "柯桔", text: "「刚才怎么不说？」" },
            { speaker: "旁白", text: "几分钟后，妈妈经过厨房。" },
            { speaker: "妈妈", text: "「怎么还没开始洗？一个洗一个擦，快点。」" },
            { speaker: "旁白", text: "看来胜负已经不重要了。" }
          ]
        }
      ]
    },
    {
      id: "ny_06", title: "除夕守岁 · 棋手群里的除夕夜", scene: "春节客厅", badge: "🧧 春节特别剧情",
      steps: [
        { speaker: "旁白", text: "刚过晚上八点，平时用来约棋和约饭的微信群便开始热闹起来。" },
        { speaker: "乐步庭", text: "「都吃上了吗？」" },
        { speaker: "明毓行", text: "（发了一张丰盛年夜饭的照片）", cg: "社交配图/明毓行团圆年夜饭.webp" },
        { speaker: "何源桓", text: "「哇，这么丰盛！」" },
        { speaker: "秦惟礼", text: "（发了一张精致江汇年夜饭的照片）", cg: "社交配图/江汇年夜饭·金色蛋饺团圆宴.webp" },
        { speaker: "乐步庭", text: "「怎么一个个都吃这么好。」" },
        { speaker: "柯桔", text: "（发了一张自家餐桌的照片）", cg: "社交配图/柯桔家年夜饭.webp" },
        { speaker: "齐延煜", text: "「你这个拍得有点糊。」" },
        { speaker: "柯桔", text: "「拍的时候我妹在抢东西吃。」" },
        { speaker: "{{player}}", text: "「？？？」" },
        { speaker: "{{player}}", text: "「明明是哥哥自己手抖。」" },
        { speaker: "段云远", text: "「左下角那个是不是已经吃完了？」" },
        { speaker: "柯桔", text: "「那个是她吃的。」" },
        { speaker: "{{player}}", text: "「哥哥也吃了！！！」" },
        { speaker: "乐步庭", text: "「哈哈哈哈哈哈哈哈哈」" },
        { speaker: "明毓行", text: "「所以左下角那个空盘里是什么菜？」" }
      ]
    },
    {
      id: "ny_07", title: "除夕守岁 · 新年第一盘棋", scene: "春节客厅", badge: "🧧 春节特别剧情",
      steps: [
        { speaker: "旁白", text: "晚上十点多，你路过哥哥的房间，发现他已经打开了围棋软件。" },
        { speaker: "{{player}}", text: "「哥哥，大过年的你还下棋啊？」" },
        { speaker: "柯桔", text: "「有人约我。」" },
        { speaker: "旁白", text: "你凑过去看了一眼。" },
        { speaker: "旁白", text: "对方赫然是明毓行。" },
        { speaker: "{{player}}", text: "「你们两个明天不能下吗？」" },
        { speaker: "柯桔", text: "「他说今天这盘要是赢了，就算今年赢了我最后一盘。」" },
        { speaker: "{{player}}", text: "「那要是下到明年呢？」" },
        { speaker: "旁白", text: "哥哥愣了一下。" },
        { speaker: "旁白", text: "随后，他拿起手机。" },
        { speaker: "柯桔", text: "「喂，明毓行，我问你个事儿啊……」" }
      ]
    },
    {
      id: "ny_08", title: "新年零点 · 新年的第一句话", scene: "春节客厅", badge: "🧧 春节特别剧情",
      steps: [
        { speaker: "旁白", text: "电视里的主持人开始倒数。" },
        { speaker: "旁白", text: "「五、四、三、二、一！」" },
        { speaker: "旁白", text: "新年的钟声响起。" },
        { speaker: "旁白", text: "你还没来得及开口，哥哥便抢在了你前面。" },
        { speaker: "柯桔", text: "「{{nickname}}，新年快乐！」" },
        { speaker: "{{player}}", text: "「哥哥新年快乐！」" },
        { speaker: "旁白", text: "爸爸妈妈也笑着向你们道了声新年快乐。" },
        { speaker: "旁白", text: "哥哥从口袋里拿出一个红包，递到你面前。" },
        { speaker: "柯桔", text: "「来，压岁钱。」" },
        { speaker: "{{player}}", text: "「谢谢哥哥！」" },
        { speaker: "柯桔", text: "「就一句谢谢啊？不多说点好听的？」" },
        {
          type: "choice",
          prompt: "你想对哥哥说什么新年吉祥话？",
          options: [
            {
              text: "祝哥哥新的一年棋运昌盛，冠军多多！",
              steps: [
                { speaker: "柯桔", text: "「借你吉言！那今年可得多捧几座回来！」" }
              ]
            },
            {
              text: "祝哥哥身体健康，天天开心！",
              steps: [
                { speaker: "柯桔", text: "「嗯，咱们一家人都要健健康康、开开心心的。」" }
              ]
            },
            {
              text: "祝哥哥新的一年越来越帅！",
              steps: [
                { speaker: "柯桔", text: "「哎哟，这就对了，实话总是最好听的。」" }
              ]
            },
            {
              text: "祝哥哥新年快乐，恭喜发财，再来一个！",
              steps: [
                { speaker: "旁白", text: "哥哥低头看了看自己的口袋。" },
                { speaker: "柯桔", text: "「你等会儿啊，我看看还有没有。」" },
                { speaker: "旁白", text: "……居然真的在找。" }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ny_09", title: "新年零点 · 全是新年快乐", scene: "春节客厅", badge: "🧧 春节特别剧情",
      dynamicBlessings: true,
      steps: [
        { speaker: "旁白", text: "零点刚过，你的手机便接连响了起来。" }
      ]
    },
    {
      id: "ny_10", title: "大年初一 · 拜年的正确方式", scene: "春节客厅", badge: "🧧 春节特别剧情",
      steps: [
        { speaker: "旁白", text: "大年初一，妈妈叫你去喊哥哥起床。" },
        { speaker: "旁白", text: "你敲了好几下门，里面都没有回应。" },
        { speaker: "{{player}}", text: "「哥哥，起来拜年啦！」" },
        { speaker: "柯桔", text: "「嗯……」" },
        { speaker: "{{player}}", text: "「妈妈说再不起床就没有红包了。」" },
        { speaker: "柯桔", text: "「……」" },
        { speaker: "旁白", text: "房间里传来一阵窸窸窣窣的声音。" },
        { speaker: "旁白", text: "几分钟后，哥哥顶着一头乱糟糟的头发走出房间。" },
        { speaker: "柯桔", text: "「妈，新年快乐，身体健康，万事如意。」" },
        { speaker: "旁白", text: "妈妈看着他。" },
        { speaker: "妈妈", text: "「先去刷牙。」" }
      ]
    },
    {
      id: "ny_11", title: "大年初一 · 特别的指导棋", scene: "春节客厅", badge: "🧧 春节特别剧情",
      steps: [
        { speaker: "旁白", text: "亲戚家的小朋友最近刚刚开始学围棋，听说哥哥回来了，非要拉着他下一盘。" },
        { speaker: "旁白", text: "哥哥欣然答应。" },
        { speaker: "旁白", text: "十分钟后。" },
        { speaker: "小朋友", text: "「哥哥，你为什么要吃我的棋？」" },
        { speaker: "柯桔", text: "「因为这里已经没有气了呀。」" },
        { speaker: "小朋友", text: "「可是我喜欢这几颗。」" },
        { speaker: "柯桔", text: "「……那还给你？」" },
        { speaker: "小朋友", text: "「好！」" },
        { speaker: "旁白", text: "你坐在旁边，眼睁睁看着哥哥将刚刚提掉的棋子一颗一颗摆了回去。" },
        { speaker: "{{player}}", text: "「哥哥，我小时候你怎么不这样让我？」" },
        { speaker: "柯桔", text: "「你小时候可比他难哄多了。」" },
        { speaker: "{{player}}", text: "「我哪有？」" },
        { speaker: "柯桔", text: "「让你吧，你说我看不起你。我不让你，你又要哭。」" },
        { speaker: "旁白", text: "妈妈在旁边笑出了声。" }
      ]
    }
  ];

  const DYNAMIC_NEW_YEAR_LINES = [
    { id: "lian", speaker: "乐步庭", text: "「新年快乐！新的一年继续加油啊！」" },
    { id: "fan", speaker: "齐延煜", text: "「新年快乐，棋艺进步。」" },
    { id: "mi", speaker: "明毓行", text: "「新年快乐。」" },
    { id: "dang", speaker: "段云远", text: "「新年快乐，万事顺意。」" },
    { id: "liao", speaker: "何源桓", text: "「新年快乐！！！替我跟老师再说一声！！！」" },
    { id: "li", speaker: "秦惟礼", text: "「新年快乐！祝你明年比赛顺利！」" },
    { id: "ding", speaker: "柏笃", text: "「新年快乐。」" },
    { id: "yang", speaker: "戈故", text: "（发来一个喜庆的【新年快乐表情包】🧧）" },
    { id: "tu", speaker: "于者辽", text: "「新年快乐，祝你新的一年一切顺利。」" }
  ];

  // ==================== 四、微信群聊数据包（除夕/春节推送到微信群） ====================
  const GROUP_CHATS = [
    {
      id: "gc_fanzui_dinner",
      group: "饭醉团伙",
      title: "除夕 · 一场关于年夜饭的较量",
      time: "17:48",
      messages: [
        { from: "乐步庭", text: "来来来" },
        { from: "乐步庭", text: "看看大家今年年夜饭的水平" },
        { from: "乐步庭", image: "图片/社交配图/年夜饭1.webp", caption: "乐步庭的年夜饭" },
        { from: "段云远", text: "不是还没上齐吗" },
        { from: "乐步庭", text: "你怎么知道" },
        { from: "段云远", text: "你刚才已经发给我看过了" },
        { from: "柯桔", image: "图片/社交配图/柯桔家年夜饭.webp", caption: "柯桔家的年夜饭" },
        { from: "戈故", text: "你们家这个鱼看着不错" },
        { from: "柯桔", text: "我爸做的" },
        { from: "齐延煜", image: "图片/社交配图/江汇年夜饭·金色蛋饺团圆宴.webp", caption: "齐延煜家的年夜饭" },
        { from: "乐步庭", text: "齐老板家里吃得好啊" },
        { from: "明毓行", image: "图片/社交配图/明毓行团圆年夜饭.webp", caption: "明毓行家的年夜饭" },
        { from: "乐步庭", text: "你这个怎么吃了一半了" },
        { from: "明毓行", text: "忘了拍" },
        { from: "柯桔", text: "哈哈哈哈哈哈哈哈哈" },
        { from: "明毓行", text: "发消息的时候已经吃到这里了" }
      ]
    },
    {
      id: "gc_pro_blessing",
      group: "职业棋手交流群",
      title: "除夕 · 来自棋院的新年祝福",
      time: "16:30",
      messages: [
        { from: "棋院工作人员", text: "各位教练、各位棋手新年好！祝大家新春快乐，阖家幸福，身体健康，棋运昌盛！春节期间请大家注意出行安全，合理安排休息时间。" },
        { from: "甲教练", text: "祝大家新年快乐！新的一年再创佳绩！🌹🌹" },
        { from: "职业棋手A", text: "谢谢教练，新年快乐！" },
        { from: "秦惟礼", text: "教练新年快乐！" },
        { from: "何源桓", text: "各位教练新年快乐！！！" },
        { from: "职业棋手B", text: "新年快乐！" },
        { from: "乐步庭", text: "祝各位教练和棋手朋友们新年快乐！" },
        { from: "段云远", text: "新年快乐，万事如意。" },
        { from: "齐延煜", text: "新年快乐！" },
        { system: "以下省略了 86 条相似消息" },
        { from: "甲教练", time: "17:12", text: "刚才那条放假通知谁还有？麻烦再发一下，找不到了。" },
        { from: "棋院工作人员", time: "17:12", text: "📄 [文件·春节期间训练室开放时间及注意事项]" },
        { from: "甲教练", time: "17:13", text: "收到，谢谢。🤝" }
      ]
    },
    {
      id: "gc_pro_wrong_group",
      group: "职业棋手交流群",
      title: "初一 · 一条发错群的消息",
      time: "08:46",
      messages: [
        { from: "职业棋手A", text: "妈我起来了别敲了" },
        { system: "「职业棋手A」撤回了一条消息" },
        { from: "乐步庭", text: "好的" },
        { from: "柯桔", text: "起来就好" },
        { from: "何源桓", text: "哈哈哈哈哈哈哈哈哈" },
        { from: "职业棋手A", text: "……" },
        { from: "乙教练", text: "既然起来了就赶紧去吃早饭吧。" },
        { from: "职业棋手A", text: "好的教练。" }
      ]
    },
    {
      id: "gc_pro_jacket",
      group: "职业棋手交流群",
      title: "春节假期 · 谁把东西落在棋院了",
      time: "11:23",
      messages: [
        { from: "棋院工作人员", image: "图片/社交配图/围棋教室里椅背上的黑夹克.webp", caption: "训练室里的一件黑色外套" },
        { from: "棋院工作人员", text: "请问是哪位棋手的衣服？年前收拾训练室的时候发现的。" },
        { from: "乐步庭", text: "看着像柯桔的" },
        { from: "柯桔", text: "不是我的" },
        { from: "秦惟礼", text: "好像是我的？" },
        { from: "柏笃", text: "你的不是已经带回来了吗" },
        { from: "秦惟礼", text: "哦对" },
        { from: "段云远", text: "口袋里有没有东西？" },
        { from: "棋院工作人员", text: "有一张棋谱，还有一张食堂的饭卡。" },
        { from: "棋院工作人员", text: "饭卡上写的是柯桔。" },
        { from: "柯桔", text: "？" },
        { from: "乐步庭", text: "哈哈哈哈哈哈哈哈哈哈哈哈哈哈" },
        { from: "{{player}}", outgoing: true, text: "哥哥找这张饭卡找了好几天了" },
        { from: "柯桔", text: "……" },
        { from: "柯桔", text: "麻烦教练帮我收一下，谢谢教练。" }
      ]
    },
    {
      id: "gc_pro_old_photos",
      group: "职业棋手交流群",
      title: "除夕 · 陈年旧照",
      time: "22:52",
      messages: [
        { from: "乐步庭", text: "整理东西翻到几张老照片" },
        { from: "乐步庭", text: "柯桔刚来纹枰市那时候的，连带你们几个都在" },
        { from: "戈故", text: "哪年的啊，发出来看看" },
        { from: "段云远", text: "应该是我刚去纹枰市没多久的时候" },
        { from: "齐延煜", text: "那批照片我也有存" },
        { from: "乐步庭", text: "好多柯桔！" },
        { from: "乐步庭", image: "图片/CG与纪念/雪豹童年_1_下棋.webp", caption: "旧照 1" },
        { from: "乐步庭", image: "图片/CG与纪念/雪豹童年_2_抱奖杯.webp", caption: "旧照 2" },
        { from: "乐步庭", image: "图片/CG与纪念/雪豹童年_3_趴棋盘睡.webp", caption: "旧照 3" },
        { from: "柯桔", text: "？？？？？" },
        { from: "{{player}}", outgoing: true, text: "哥哥小时候好可爱啊" },
        { from: "柯桔", text: "现在不可爱了？" },
        { from: "{{player}}", outgoing: true, text: "没有小时候可爱" },
        { from: "柯桔", text: "你差不多行了" },
        { from: "{{player}}", outgoing: true, text: "还有吗还有吗" },
        { from: "乐步庭", text: "有啊" },
        { from: "柯桔", text: "乐步庭" },
        { from: "乐步庭", text: "我私发你" },
        { from: "柯桔", text: "？？？" }
      ],
      privateFollowups: [
        {
          contact: "乐步庭",
          time: "22:54",
          messages: [
            { image: "图片/CG与纪念/雪豹童年_4_院子比耶.webp", caption: "私发旧照 1" },
            { image: "图片/CG与纪念/雪豹童年_5_输棋鼓脸.webp", caption: "私发旧照 2" },
            { image: "图片/CG与纪念/雪豹童年_6_吃西瓜.webp", caption: "私发旧照 3" },
            { text: "先给你发这几张" },
            { text: "其他的我再找找" },
            { text: "别跟你哥说啊" }
          ]
        },
        {
          contact: "柯桔",
          time: "22:55",
          messages: [
            { text: "乐步庭给你发什么了" },
            { text: "给我看看" }
          ]
        }
      ]
    },
    {
      id: "gc_spring_pro_notice", group: "职业棋手交流群", title: "春节训练安排通知", time: "16:30",
      messages: [
        { from: "集训队教练", text: "各位棋手，春节期间训练安排已发至群文件，请大家自行查看。" },
        { from: "集训队教练", text: "有比赛任务的棋手请提前确认行程，返程后按时归队。" },
        { from: "集训队教练", text: "离开训练室前注意关好门窗及电源，个人物品及时带走。" },
        { from: "集训队教练", text: "提前祝大家新春快乐，阖家幸福！" },
        { from: "乐步庭", text: "收到，谢谢教练！祝教练新年快乐！" },
        { from: "段云远", text: "收到，教练新年快乐！" },
        { from: "秦惟礼", text: "收到，谢谢教练。" },
        { from: "何源桓", text: "收到，教练新年快乐！" },
        { from: "齐延煜", text: "收到。" },
        { from: "戈故", text: "收到。" },
        { from: "集训队教练", text: "不用一一回复了。" },
        { from: "明毓行", text: "收到。" },
        { system: "明毓行撤回了一条消息。" }
      ]
    }
  ];

  // ==================== 五、日常群聊 · 00后让天下一先（15 篇） ====================
  const YOUTH_GROUP_CHATS = [
    {
      id: "yg_01_seat", group: "00后让天下一先", title: "帮忙占座", time: "08:42",
      messages: [
        { from: "秦惟礼", text: "谁到训练室了" },
        { from: "于者辽", text: "我到了" },
        { from: "秦惟礼", text: "帮我占个位置谢谢谢谢" },
        { from: "柏笃", text: "还有我" },
        { from: "何源桓", text: "还有我" },
        { from: "陶令胤", text: "+1" },
        { from: "于者辽", text: "我就带了一本棋谱" },
        { from: "秦惟礼", text: "拆开占" },
        { from: "于者辽", text: "？" }
      ]
    },
    {
      id: "yg_02_milktea", group: "00后让天下一先", title: "外卖拼单", time: "14:25",
      messages: [
        { from: "何源桓", text: "有人喝奶茶吗" },
        { from: "何源桓", text: "差十块钱起送" },
        { from: "秦惟礼", text: "哪家啊？" },
        { from: "何源桓", image: "图片/社交配图/好友拼单奶茶小程序.webp", caption: "奶茶拼单菜单" },
        { from: "秦惟礼", text: "我要这个珍珠奶茶" },
        { from: "陶令胤", text: "柠檬水" },
        { from: "柏笃", text: "跟秦惟礼一样" },
        { from: "于者辽", text: "我不用了谢谢" },
        { from: "何源桓", text: "@{{player}} 你呢" }
      ],
      groupChoices: [
        {
          text: "我也要一杯。",
          followups: [
            { from: "何源桓", text: "好嘞，加上你刚好够起送！" }
          ]
        },
        {
          text: "今天不想喝。",
          followups: [
            { from: "何源桓", text: "行，那我自己加一份小料凑单。" }
          ]
        },
        {
          text: "哥哥刚给我买过了。",
          followups: [
            { from: "何源桓", text: "老师今天也在棋院？" },
            { from: "{{player}}", outgoing: true, text: "在啊" },
            { from: "何源桓", text: "那我去找他一下" },
            { from: "陶令胤", text: "你先把单下了" }
          ]
        }
      ]
    },
    {
      id: "yg_03_ding_avatar", group: "00后让天下一先", title: "柏笃的新头像", time: "19:15",
      messages: [
        { from: "秦惟礼", text: "@柏笃" },
        { from: "秦惟礼", text: "你头像什么东西" },
        { from: "柏笃", text: "兔狲" },
        { from: "何源桓", image: "图片/avatars/wx_npc09.png", caption: "放大后的头像" },
        { from: "何源桓", text: "怎么看着这么不高兴" },
        { from: "柏笃", text: "它长这样" },
        { from: "秦惟礼", image: "图片/社交配图/帕拉斯猫男孩的围棋教室.webp", caption: "柏笃正在思考棋局的照片" },
        { from: "陶令胤", text: "哈哈哈哈哈哈哈哈哈哈哈" },
        { from: "{{player}}", outgoing: true, text: "好像啊" },
        { from: "柏笃", text: "秦惟礼你哪来的照片" },
        { from: "秦惟礼", text: "网上找的" },
        { from: "柏笃", text: "我也去找找" }
      ]
    },
    {
      id: "yg_04_late", group: "00后让天下一先", title: "今天不上课吗", time: "13:30",
      messages: [
        { from: "何源桓", text: "@秦惟礼 你今天去老师家吗" },
        { from: "秦惟礼", text: "去啊" },
        { from: "何源桓", text: "几点" },
        { from: "秦惟礼", text: "两点" },
        { from: "何源桓", text: "完了" },
        { from: "秦惟礼", text: "怎么了" },
        { from: "何源桓", text: "我记成三点了" },
        { from: "陶令胤", text: "现在不是才一点半吗" },
        { from: "何源桓", text: "我还没起床" },
        { from: "{{player}}", outgoing: true, text: "哥哥刚刚还在问你喜欢吃什么水果" },
        { from: "何源桓", text: "西瓜" },
        { from: "秦惟礼", text: "你倒是先起来啊" }
      ]
    },
    {
      id: "yg_05_kifu", group: "00后让天下一先", title: "一张看不清的棋谱", time: "16:10",
      messages: [
        { from: "陶令胤", image: "图片/社交配图/木桌手写围棋棋谱.webp", caption: "手写棋谱" },
        { from: "陶令胤", text: "有没有人能看出来这里是第几手" },
        { from: "秦惟礼", text: "87？" },
        { from: "柏笃", text: "37吧" },
        { from: "于者辽", text: "37在左下角" },
        { from: "何源桓", text: "谁记的谱啊" },
        { from: "陶令胤", text: "我" },
        { from: "何源桓", text: "……" },
        { from: "{{player}}", outgoing: true, text: "你自己写的自己都认不出来吗" },
        { from: "陶令胤", text: "昨天写的时候还认识" }
      ]
    },
    {
      id: "yg_06_badminton", group: "00后让天下一先", title: "临时缺人", time: "17:05",
      messages: [
        { from: "秦惟礼", text: "羽毛球三缺一" },
        { from: "秦惟礼", text: "有没有人来" },
        { from: "何源桓", text: "你们有谁" },
        { from: "秦惟礼", text: "我柏笃还有陶令胤" },
        { from: "何源桓", text: "等我十分钟" },
        { system: "十五分钟后" },
        { from: "秦惟礼", time: "17:20", text: "人呢" },
        { from: "何源桓", time: "17:20", text: "到了啊" },
        { from: "秦惟礼", time: "17:20", text: "没看见你" },
        { from: "何源桓", time: "17:21", text: "你们在哪" },
        { from: "秦惟礼", time: "17:21", text: "老地方啊" },
        { from: "何源桓", time: "17:21", text: "你们换地方了？" },
        { from: "柏笃", time: "17:22", text: "拍张照片看看" },
        { from: "何源桓", time: "17:22", image: "图片/场景/阳光下的乒乓球训练馆.webp", caption: "空荡荡的乒乓球馆" },
        { from: "秦惟礼", time: "17:22", text: "我说的羽毛球！！！！！！" }
      ]
    },
    {
      id: "yg_08_voice", group: "00后让天下一先", title: "谁的声音", time: "20:15",
      messages: [
        { from: "何源桓", voice: "12″", text: "（背景里传来清晰的歌声）" },
        { from: "陶令胤", text: "你后面谁在唱歌" },
        { from: "秦惟礼", text: "柯老师吧" },
        { from: "何源桓", text: "对啊" },
        { from: "何源桓", text: "你们怎么都在听后面的" },
        { from: "柏笃", text: "前面没听清" },
        { from: "{{player}}", outgoing: true, text: "哥哥今天又在唱这首啊" },
        { from: "何源桓", text: "最近一直唱吗" },
        { from: "{{player}}", outgoing: true, text: "我都快会了" },
        { from: "于者辽", text: "挺好听的" },
        { from: "何源桓", text: "所以我刚才问你们明天去不去打球" },
        { from: "何源桓", text: "有人听见了吗" }
      ]
    },
    {
      id: "yg_09_baozi", group: "00后让天下一先", title: "一件令人悲伤的事情", time: "08:18",
      messages: [
        { from: "陶令胤", text: "我刚才去买早饭" },
        { from: "陶令胤", text: "买了两个包子" },
        { from: "陶令胤", text: "回来发现袋子破了" },
        { from: "秦惟礼", text: "掉了一个？" },
        { from: "陶令胤", text: "两个" },
        { from: "何源桓", text: "哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈" },
        { from: "陶令胤", text: "你笑什么" },
        { from: "何源桓", text: "对不起" },
        { from: "何源桓", text: "哈哈哈哈哈哈哈哈哈哈哈" },
        { from: "于者辽", text: "我还在外面" },
        { from: "于者辽", text: "要不要帮你带" },
        { from: "陶令胤", text: "要！！！" }
      ]
    },
    {
      id: "yg_10_ac", group: "00后让天下一先", title: "对局室的空调", time: "18:05",
      messages: [
        { from: "{{player}}", outgoing: true, text: "今天对局室是不是特别冷啊" },
        { from: "秦惟礼", text: "冷" },
        { from: "秦惟礼", text: "我下到一半出去拿了件衣服" },
        { from: "何源桓", text: "我坐出风口下面" },
        { from: "何源桓", text: "差点没给我吹死" },
        { from: "陶令胤", text: "我说你怎么一直抱着胳膊" },
        { from: "柏笃", text: "我觉得还好" },
        { from: "秦惟礼", text: "你穿了两件" },
        { from: "柏笃", text: "因为我昨天就觉得冷" },
        { from: "何源桓", text: "那你怎么不提醒我们" },
        { from: "柏笃", text: "昨天说了" },
        { from: "柏笃", image: "图片/社交配图/00后小群聊天截图.webp", caption: "昨天提醒带外套的聊天记录截图" },
        { from: "何源桓", text: "哦" }
      ]
    },
    {
      id: "yg_13_wait", group: "00后让天下一先", title: "一场漫长的等待", time: "12:00",
      messages: [
        { from: "秦惟礼", text: "@柏笃 下来吃饭" },
        { from: "柏笃", text: "马上" },
        { from: "秦惟礼", time: "12:08", text: "@柏笃" },
        { from: "柏笃", time: "12:08", text: "来了" },
        { from: "秦惟礼", time: "12:16", text: "你是不是还在看书" },
        { from: "柏笃", time: "12:16", text: "看完这章" },
        { from: "秦惟礼", time: "12:16", text: "上次你说这句话的时候我已经吃完了" },
        { from: "何源桓", time: "12:17", text: "什么书这么好看" },
        { from: "柏笃", time: "12:17", image: "图片/社交配图/柏笃科幻书朋友圈.webp", caption: "小说封面" },
        { from: "何源桓", time: "12:18", text: "这个好看啊" },
        { from: "何源桓", time: "12:18", text: "你看到哪里了" },
        { from: "秦惟礼", time: "12:18", text: "何源桓你不要跟他聊起来啊" }
      ]
    },
    {
      id: "yg_15_review", group: "00后让天下一先", title: "复盘复到一半", time: "15:40",
      messages: [
        { from: "秦惟礼", image: "图片/社交配图/于者辽棋局局部.webp", caption: "棋盘局部" },
        { from: "秦惟礼", text: "我跟柏笃摆了半天了" },
        { from: "秦惟礼", text: "这里到底谁好" },
        { from: "陶令胤", text: "黑好吧" },
        { from: "何源桓", text: "我觉得白好" },
        { from: "于者辽", text: "白棋右边应该还能便宜一点" },
        { from: "柏笃", text: "对" },
        { from: "柏笃", text: "我也是这个意思" },
        { from: "秦惟礼", text: "你们等一下我再摆一遍" },
        { from: "{{player}}", outgoing: true, text: "右下角那几个交换是已经走过了吗" },
        { from: "秦惟礼", text: "对" },
        { from: "{{player}}", outgoing: true, text: "那我也觉得白好一点" },
        { from: "秦惟礼", text: "……" },
        { from: "秦惟礼", text: "我去找个人问问" },
        { system: "二十分钟后" },
        { from: "秦惟礼", time: "16:02", text: "算了" },
        { from: "何源桓", time: "16:02", text: "怎么了" },
        { from: "秦惟礼", time: "16:03", text: "又多了三个觉得白好的" }
      ]
    },
    {
      id: "yg_16_cat", group: "00后让天下一先", title: "一只路过的猫", time: "14:50",
      messages: [
        { from: "于者辽", image: "图片/社交配图/现代围棋学院里的午睡橘猫.webp", caption: "趴在棋院花坛边的橘猫" },
        { from: "{{player}}", outgoing: true, text: "它今天又来了！" },
        { from: "秦惟礼", text: "这只我昨天也看到了" },
        { from: "何源桓", text: "在哪在哪" },
        { from: "于者辽", text: "后门这边" },
        { from: "何源桓", text: "等我" },
        { system: "五分钟后" },
        { from: "何源桓", time: "14:55", image: "图片/社交配图/棋院的空花坛.webp", caption: "一片空荡荡的花坛" },
        { from: "何源桓", time: "14:55", text: "猫呢" },
        { from: "于者辽", time: "14:56", text: "刚才走了" },
        { from: "陶令胤", time: "14:56", text: "它听见你来了" },
        { from: "何源桓", time: "14:56", image: "图片/社交配图/何源桓生气.webp", caption: "动画表情·小狗生气" },
        { system: "十分钟后" },
        { from: "于者辽", time: "15:06", image: "图片/社交配图/现代围棋学院里的午睡橘猫.webp", caption: "重新趴回原处的橘猫" },
        { from: "于者辽", time: "15:06", text: "回来了" },
        { from: "何源桓", time: "15:07", text: "……" }
      ]
    },
    {
      id: "yg_17_secret", group: "00后让天下一先", title: "谁在偷偷努力", time: "23:46",
      messages: [
        { from: "陶令胤", text: "睡了吗" },
        { from: "何源桓", text: "没" },
        { from: "秦惟礼", text: "没有" },
        { from: "柏笃", text: "没" },
        { from: "陶令胤", text: "都在干嘛" },
        { from: "何源桓", text: "玩手机" },
        { from: "秦惟礼", text: "看视频" },
        { from: "柏笃", text: "看书" },
        { from: "陶令胤", text: "那我就放心了" },
        { from: "何源桓", text: "你呢" },
        { from: "陶令胤", text: "准备睡了" },
        { from: "于者辽", time: "23:52", card: { tag: "⚫ 星系围棋 · 观战列表", title: "当前对局中（23:52）", lines: ["陶令胤（执黑） vs 职业九段棋手 · 第154手", "围观 3,240 人 · 激战正酣"] } },
        { from: "于者辽", time: "23:52", text: "这个是陶令胤吗" },
        { from: "秦惟礼", time: "23:52", text: "是" },
        { from: "何源桓", time: "23:53", text: "好好好" },
        { from: "何源桓", time: "23:53", text: "这就是你说的准备睡了" }
      ]
    },
    {
      id: "yg_18_group_photo", group: "00后让天下一先", title: "一张合影", time: "19:40",
      messages: [
        { from: "秦惟礼", text: "上次比赛结束拍的合照谁有原图" },
        { from: "陶令胤", text: "我找找" },
        { from: "何源桓", card: { tag: "📷 赛后大合照 · 原图 1", title: "棋院门口集体合影", lines: ["画面很清晰，唯独秦惟礼精准眨眼。"] } },
        { from: "秦惟礼", text: "还有别的吗" },
        { from: "何源桓", text: "这张不挺好的吗" },
        { from: "秦惟礼", text: "我闭眼了" },
        { from: "何源桓", card: { tag: "📷 赛后大合照 · 原图 2", title: "棋院门口集体合影", lines: ["秦惟礼睁眼了，这回换柏笃精准闭眼。"] } },
        { from: "秦惟礼", text: "这张可以" },
        { from: "柏笃", text: "这张我闭眼了" },
        { from: "陶令胤", card: { tag: "📷 赛后大合照 · 原图 3", title: "棋院门口集体合影", lines: ["全员睁眼，但于者辽正认真盯着侧面树梢。"] } },
        { from: "于者辽", text: "这张我没看镜头" },
        { from: "{{player}}", outgoing: true, card: { tag: "📷 赛后大合照 · 原图 4", title: "棋院门口集体合影", lines: ["大家都在看镜头，只有何源桓鼓着腮帮子正在嚼东西。"] } },
        { from: "何源桓", text: "我怎么在吃东西" },
        { from: "柏笃", text: "因为你当时正在吃东西" }
      ]
    },
    {
      id: "yg_19_interview", group: "00后让天下一先", title: "第一次接受采访", time: "17:35",
      messages: [
        { from: "何源桓", text: "完了" },
        { from: "陶令胤", text: "又怎么了" },
        { from: "何源桓", text: "刚才记者采访我" },
        { from: "何源桓", text: "问我今天这盘棋有什么感想" },
        { from: "何源桓", text: "我说了好多" },
        { from: "秦惟礼", text: "那挺好的啊" },
        { from: "何源桓", text: "我现在完全不记得我说了什么" },
        { from: "柏笃", text: "等新闻出来就知道了" },
        { from: "何源桓", text: "我就是怕新闻出来啊" },
        { from: "{{player}}", outgoing: true, text: "记者有没有问你下一轮的目标" },
        { from: "何源桓", text: "问了" },
        { from: "何源桓", text: "这个我记得" },
        { from: "陶令胤", text: "你说什么" },
        { from: "何源桓", text: "我说希望下一轮也能赢" },
        { from: "陶令胤", text: "那没事" },
        { from: "陶令胤", text: "还挺正常的" }
      ]
    },
    {
      id: "yg_20_height", group: "00后让天下一先", title: "关于身高", time: "21:10",
      messages: [
        { from: "何源桓", text: "我好像又长高了" },
        { from: "陶令胤", text: "你上个月也这么说" },
        { from: "何源桓", text: "这次是真的" },
        { from: "何源桓", text: "我刚才量了" },
        { from: "秦惟礼", text: "多少" },
        { from: "何源桓", text: "比上次高了两厘米" },
        { from: "柏笃", text: "穿鞋了吗" },
        { from: "何源桓", text: "……" },
        { from: "何源桓", text: "等下我再量一下" },
        { system: "三分钟后" },
        { from: "陶令胤", time: "21:13", text: "人呢" },
        { from: "秦惟礼", time: "21:13", text: "长回去了？" }
      ]
    },
    {
      id: "yg_21_baike", group: "00后让天下一先", title: "百度百科", time: "20:08",
      messages: [
        { from: "何源桓", text: "谁知道百度百科的照片怎么换" },
        { from: "秦惟礼", text: "怎么了" },
        { from: "何源桓", image: "图片/社交配图/何源桓证件照.webp", caption: "个人百科证件照截图" },
        { from: "何源桓", text: "为什么偏偏选这张啊" },
        { from: "陶令胤", text: "挺好的" },
        { from: "何源桓", text: "好在哪里" },
        { from: "陶令胤", text: "一眼就能认出来是你" },
        { from: "{{player}}", outgoing: true, text: "哈哈哈哈哈哈哈哈" },
        { from: "何源桓", text: "我去看看你们的" },
        { system: "五分钟后" },
        { from: "何源桓", time: "20:13", image: "图片/社交配图/柏笃证件照.webp", caption: "柏笃百科证件照" },
        { from: "何源桓", time: "20:13", image: "图片/社交配图/秦惟礼证件照.webp", caption: "秦惟礼百科证件照" },
        { from: "何源桓", time: "20:13", image: "图片/社交配图/陶令胤棋手证件照.webp", caption: "陶令胤百科证件照" },
        { from: "何源桓", time: "20:14", text: "算了心理平衡了" }
      ]
    },
    {
      id: "yg_22_voice_change", group: "00后让天下一先", title: "关于变声期", time: "21:40",
      messages: [
        { from: "何源桓", voice: "4″", text: "（声音低沉沙哑地说了句晚上好）" },
        { from: "秦惟礼", text: "？" },
        { from: "陶令胤", text: "你嗓子怎么了" },
        { from: "何源桓", voice: "6″", text: "（努力清了清嗓子解释了一句）" },
        { from: "柏笃", text: "别发语音了" },
        { from: "何源桓", text: "感冒了啊" },
        { from: "秦惟礼", text: "我还以为你变声了" },
        { from: "陶令胤", text: "不对" },
        { from: "陶令胤", text: "他最近说话本来就这样" },
        { from: "何源桓", text: "？？？" },
        { from: "{{player}}", outgoing: true, text: "确实跟以前不太一样了" },
        { from: "何源桓", text: "有吗" },
        { from: "何源桓", voice: "2″", text: "（试探着咳了一声：喂？喂？）" },
        { from: "何源桓", voice: "3″", text: "（又试着压高嗓音说了一句）" },
        { from: "何源桓", voice: "5″", text: "（自言自语：听起来也没差很多吧……）" },
        { from: "柏笃", text: "你可以发给自己听" }
      ]
    },
    {
      id: "yg_23_haircut", group: "00后让天下一先", title: "理发事故", time: "16:35",
      messages: [
        { from: "秦惟礼", text: "完了" },
        { from: "柏笃", text: "怎么了" },
        { from: "秦惟礼", text: "头发剪坏了" },
        { from: "何源桓", text: "看看" },
        { from: "陶令胤", text: "看看" },
        { from: "{{player}}", outgoing: true, text: "看看" },
        { from: "秦惟礼", text: "不给" },
        { from: "柏笃", image: "图片/社交配图/秦惟礼理发失误后走远的背影.webp", caption: "从理发店门口拍摄的背影" },
        { from: "秦惟礼", text: "？？？？？" },
        { from: "秦惟礼", text: "你什么时候拍的" },
        { from: "柏笃", text: "刚刚" },
        { from: "秦惟礼", text: "你人呢" },
        { from: "柏笃", text: "对面买水" }
      ]
    },
    {
      id: "yg_24_mom_friend", group: "00后让天下一先", title: "妈妈的朋友申请", time: "19:50",
      messages: [
        { from: "陶令胤", text: "@何源桓" },
        { from: "陶令胤", text: "你妈妈加我微信了" },
        { from: "何源桓", text: "啊？" },
        { from: "陶令胤", text: "问我你最近有没有好好训练" },
        { from: "何源桓", text: "你怎么说的" },
        { from: "陶令胤", text: "我说有" },
        { from: "何源桓", text: "好兄弟，在心中！" },
        { from: "陶令胤", text: "还问我你晚上一般几点睡觉" },
        { from: "何源桓", text: "超级好兄弟" },
        { from: "陶令胤", text: "问我你最近是不是经常出去玩" },
        { from: "何源桓", text: "你是我一辈子的亲兄弟" }
      ]
    },
    {
      id: "yg_25_haircut_shop", group: "00后让天下一先", title: "明天去剪头发", time: "20:15",
      messages: [
        { from: "何源桓", text: "我明天准备去剪头发" },
        { from: "何源桓", text: "有没有人一起" },
        { from: "秦惟礼", text: "去哪家" },
        { from: "何源桓", text: "上次陶令胤去的那家" },
        { from: "陶令胤", text: "别去" },
        { from: "何源桓", text: "为什么" },
        { from: "陶令胤", text: "你明天看见我就知道了" }
      ]
    },
    {
      id: "yg_26_good_news", group: "00后让天下一先", title: "有个好消息", time: "19:08",
      messages: [
        { from: "柏笃", text: "有个好消息" },
        { from: "何源桓", text: "什么什么" },
        { from: "秦惟礼", text: "放假了？？？" },
        { from: "{{player}}", outgoing: true, text: "明天不用早训了？？？" },
        { from: "陶令胤", text: "发奖金了？" },
        { from: "柏笃", text: "楼下的便利店重新开业了" },
        { from: "柏笃", text: "早知道你们期待值都这么高就不说了" }
      ]
    },
    {
      id: "yg_27_baby_fish", group: "00后让天下一先", title: "小鱼出生了", time: "16:22",
      messages: [
        { from: "于者辽", text: "我的鱼生小鱼了" },
        { from: "秦惟礼", text: "恭喜恭喜！" },
        { from: "何源桓", text: "多少条" },
        { from: "于者辽", text: "还没数完" },
        { from: "于者辽", text: "它们一直在动" },
        { from: "柏笃", text: "你打算怎么数" },
        { from: "于者辽", text: "我也在想" }
      ]
    },
    {
      id: "yg_28_wuxia", group: "00后让天下一先", title: "武侠小说想学什么", time: "21:35",
      messages: [
        { from: "何源桓", text: "如果你们生活在武侠小说里最想学什么武功" },
        { from: "秦惟礼", text: "点穴吧" },
        { from: "{{player}}", outgoing: true, text: "我也是！" },
        { from: "陶令胤", text: "降龙十八掌" },
        { from: "柏笃", text: "易容术" },
        { from: "何源桓", text: "小于呢" },
        { from: "于者辽", text: "可以不学吗" },
        { from: "何源桓", text: "可以啊 那你想干嘛" },
        { from: "于者辽", text: "开个客栈" },
        { from: "柏笃", text: "那你可能是我们几个里面最忙的。" }
      ]
    },
    {
      id: "yg_29_busy", group: "00后让天下一先", title: "今天怎么都不说话", time: "17:40",
      messages: [
        { from: "何源桓", text: "你们今天怎么都不说话" },
        { from: "陶令胤", text: "忙" },
        { from: "秦惟礼", text: "忙" },
        { from: "柏笃", text: "忙" },
        { from: "{{player}}", outgoing: true, text: "忙。" },
        { from: "何源桓", text: "小于你也忙吗🥺" },
        { from: "于者辽", text: "没有呀" },
        { from: "何源桓", text: "还是你好" },
        { from: "于者辽", text: "不过我要去洗澡了" },
        { from: "何源桓", text: "……" }
      ]
    },
    {
      id: "yg_30_bangs", group: "00后让天下一先", title: "谁会剪刘海", time: "20:48",
      messages: [
        { from: "陶令胤", text: "群里有没有会剪头发的" },
        { from: "{{player}}", outgoing: true, text: "你想干什么？" },
        { from: "陶令胤", text: "刘海有点长了" },
        { from: "何源桓", text: "我会" },
        { from: "陶令胤", text: "真的假的" },
        { from: "何源桓", text: "真的 我以前给自己剪过" },
        { from: "秦惟礼", text: "是不是去年夏天有一段时间你天天戴帽子那次" },
        { from: "何源桓", text: "嗯" },
        { from: "陶令胤", text: "还有别人吗" }
      ]
    },
    {
      id: "yg_31_cake_wrong_group", group: "00后让天下一先", title: "发错群的蛋糕", time: "21:12",
      messages: [
        { from: "秦惟礼", text: "明天那个蛋糕谁去拿呀" },
        { from: "陶令胤", text: "我去吧" },
        { from: "{{player}}", outgoing: true, text: "蜡烛是不是要另外买？" },
        { from: "何源桓", text: "我问过了 店里送的" },
        { from: "于者辽", text: "你们是不是发错群了" },
        { from: "秦惟礼", text: "……" },
        { from: "何源桓", text: "……" },
        { from: "柏笃", text: "没关系。" },
        { from: "柏笃", text: "我明天会表现得很意外的。" }
      ]
    },
    {
      id: "yg_32_assemble", group: "00后让天下一先", title: "明天两点集合", time: "19:55",
      messages: [
        { from: "秦惟礼", text: "明天下午两点楼下集合，大家别忘了" },
        { from: "何源桓", text: "收到" },
        { from: "{{player}}", outgoing: true, text: "收到" },
        { from: "于者辽", text: "收到" },
        { from: "柏笃", text: "收到" },
        { from: "陶令胤", text: "为什么突然这么正式" },
        { from: "秦惟礼", text: "因为上次有某个人说没看见" },
        { from: "陶令胤", text: "……" },
        { from: "陶令胤", text: "收到" }
      ]
    },
    {
      id: "yg_33_floors", group: "00后让天下一先", title: "你们都住几楼", time: "20:26",
      messages: [
        { from: "何源桓", text: "你们都住几楼" },
        { from: "秦惟礼", text: "六楼" },
        { from: "{{player}}", outgoing: true, text: "七楼。" },
        { from: "于者辽", text: "我也在七楼" },
        { from: "柏笃", text: "你想干什么" },
        { from: "何源桓", text: "挨个参观一下你们的房间" },
        { from: "陶令胤", text: "不是都一样的吗" },
        { from: "何源桓", text: "不一样" },
        { from: "何源桓", text: "你们的房间里有你们啊" }
      ]
    },
    {
      id: "yg_34_flowerbed_cat", group: "00后让天下一先", title: "花坛边的小猫", time: "15:18",
      messages: [
        { from: "{{player}}", outgoing: true, text: "小于，你在花坛旁边蹲着干嘛呀？" },
        { from: "于者辽", text: "有只小猫" },
        { from: "何源桓", text: "哪里哪里" },
        { from: "秦惟礼", text: "我也来看看" },
        { from: "于者辽", text: "你们先不要过来" },
        { from: "于者辽", text: "我蹲了好久它才肯出来" },
        { from: "{{player}}", outgoing: true, text: "好，我们在楼上看。" },
        { from: "于者辽", text: "嗯" },
        { from: "于者辽", text: "你们好多人呀……" }
      ]
    },
    {
      id: "yg_35_dream_win", group: "00后让天下一先", title: "做梦赢了老师", time: "09:12",
      messages: [
        { from: "陶令胤", text: "昨天晚上做梦赢了柯桔九段" },
        { from: "何源桓", text: "厉害啊" },
        { from: "{{player}}", outgoing: true, text: "赢了多少？" },
        { from: "陶令胤", text: "不知道" },
        { from: "陶令胤", text: "他中盘就认输了" },
        { from: "秦惟礼", text: "我也梦到过跟老师下棋" },
        { from: "何源桓", text: "赢了吗" },
        { from: "秦惟礼", text: "没有" },
        { from: "柏笃", text: "做梦都这么严谨。" }
      ]
    },
    {
      id: "yg_36_watching_behind", group: "00后让天下一先", title: "别站在后面看", time: "17:25",
      messages: [
        { from: "何源桓", text: "你们以后能不能别全站在我后面看我下棋啊" },
        { from: "陶令胤", text: "怎么了" },
        { from: "何源桓", text: "压力好大" },
        { from: "{{player}}", outgoing: true, text: "可是你刚才下得挺好的呀。" },
        { from: "何源桓", text: "我知道" },
        { from: "何源桓", text: "就是因为下得好" },
        { from: "何源桓", text: "才特别怕下一手就下错了" },
        { from: "柏笃", text: "那我们站对面去？" }
      ]
    },
    {
      id: "yg_37_first_trip", group: "00后让天下一先", title: "第一次来纹枰市", time: "22:05",
      messages: [
        { from: "{{player}}", outgoing: true, text: "你们第一次自己坐车来纹枰市的时候害怕吗？" },
        { from: "秦惟礼", text: "有一点" },
        { from: "陶令胤", text: "我妈在车站跟我说了好久的话" },
        { from: "何源桓", text: "我坐上车以后还挺兴奋的" },
        { from: "何源桓", text: "就是快到了的时候突然特别想回家" },
        { from: "柏笃", text: "我第一次来的时候带了两本书。" },
        { from: "{{player}}", outgoing: true, text: "是在车上看完了吗？" },
        { from: "柏笃", text: "一页都没看进去。" },
        { from: "于者辽", text: "我只记得自己那时候一直在看窗外" },
        { from: "于者辽", text: "也不知道纹枰市到底有多远" }
      ]
    },
    {
      id: "yg_38_group_rename", group: "00后让天下一先", title: "谁改了群名", time: "14:32",
      messages: [
        { from: "秦惟礼", text: "谁把群名改成今天不想训练了" },
        { from: "陶令胤", text: "我啊" },
        { from: "秦惟礼", text: "能不能先改回来" },
        { from: "陶令胤", text: "怎么了" },
        { from: "秦惟礼", text: "刚才教练让我看一下训练安排" },
        { from: "秦惟礼", text: "你们的消息一直往上弹😭" },
        { from: "何源桓", text: "哈哈哈哈哈哈哈哈哈哈哈" },
        { from: "柏笃", text: "改好了。" },
        { from: "{{player}}", outgoing: true, text: "今天很想训练……？" }
      ]
    },
    {
      id: "yg_39_compliment_game", group: "00后让天下一先", title: "夸夸接龙", time: "20:40",
      messages: [
        { from: "{{player}}", outgoing: true, text: "来玩个游戏，每个人说一个前面那个人的优点。" },
        { from: "秦惟礼", text: "下棋很认真！" },
        { from: "柏笃", text: "脾气好。" },
        { from: "于者辽", text: "很会照顾人" },
        { from: "何源桓", text: "特别特别善良！" },
        { from: "陶令胤", text: "身体健康" },
        { from: "何源桓", text: "？？？" },
        { from: "陶令胤", text: "精力充沛" },
        { from: "何源桓", text: "你就不能说点别的吗" },
        { from: "陶令胤", text: "行吧" },
        { from: "陶令胤", text: "人挺好的" },
        { from: "何源桓", text: "嘿嘿" }
      ]
    },
    {
      id: "yg_40_dyed_shirt", group: "00后让天下一先", title: "白衣服染色了", time: "18:50",
      messages: [
        { from: "秦惟礼", text: "有没有人知道白衣服染色了怎么办" },
        { from: "{{player}}", outgoing: true, text: "染成什么颜色了？" },
        { from: "秦惟礼", text: "很淡的粉色" },
        { from: "何源桓", text: "那挺好看的啊" },
        { from: "秦惟礼", text: "问题是衣服不是我的" },
        { from: "柏笃", text: "秦惟礼" },
        { from: "柏笃", text: "你先告诉我是哪件。" },
        { from: "秦惟礼", text: "你在看消息啊😭" }
      ]
    },
    {
      id: "yg_41_swim", group: "00后让天下一先", title: "同时掉进水里", time: "21:20",
      messages: [
        { from: "何源桓", text: "问你们一个很严肃的问题" },
        { from: "何源桓", text: "假如我们几个同时掉进水里" },
        { from: "陶令胤", text: "我会游泳" },
        { from: "秦惟礼", text: "我也会" },
        { from: "柏笃", text: "我会。" },
        { from: "{{player}}", outgoing: true, text: "我也会一点。" },
        { from: "于者辽", text: "我不会" },
        { from: "秦惟礼", text: "那我去捞小于" },
        { from: "何源桓", text: "？？？" },
        { from: "何源桓", text: "你们没人问问我会不会吗" }
      ]
    }
  ];

  // ==================== 六、日常群聊 · 饭醉团伙（16 篇） ====================
  const FANZUI_GROUP_CHATS = [
    {
      id: "fz_01_morning", group: "饭醉团伙", title: "一日之计在于晨", time: "08:13",
      messages: [
        { from: "乐步庭", text: "晚上有人吃饭吗" },
        { from: "段云远", text: "你早饭吃了吗" },
        { from: "乐步庭", text: "正在吃" },
        { from: "柯桔", text: "佩服" },
        { from: "柯桔", text: "我还在想早上吃什么你已经安排到晚上了" },
        { from: "乐步庭", text: "你来不来嘛" },
        { from: "柯桔", text: "来啊" },
        { from: "明毓行", text: "几点" },
        { from: "齐延煜", text: "晚上有事" },
        { from: "乐步庭", text: "什么事" },
        { from: "齐延煜", text: "吃饭" }
      ]
    },
    {
      id: "fz_02_sleeptalk", group: "饭醉团伙", title: "哥哥的生活习惯", time: "21:15",
      messages: [
        { from: "乐步庭", text: "@{{player}} 问你个事" },
        { from: "{{player}}", outgoing: true, text: "怎么啦？" },
        { from: "乐步庭", text: "你哥现在睡觉还说梦话吗" },
        { from: "柯桔", text: "你有病啊" },
        { from: "{{player}}", outgoing: true, text: "啊？" },
        { from: "{{player}}", outgoing: true, text: "哥哥以前会说梦话吗" },
        { from: "乐步庭", text: "会啊" },
        { from: "乐步庭", text: "有一次半夜突然特别大声地说" },
        { from: "乐步庭", text: "你这个棋怎么能不应啊" },
        { from: "段云远", text: "哈哈哈" },
        { from: "{{player}}", outgoing: true, text: "然后呢" },
        { from: "乐步庭", text: "我说我应了啊" },
        { from: "柯桔", text: "你还跟我聊上了？？？" }
      ]
    },
    {
      id: "fz_03_diet", group: "饭醉团伙", title: "失败的减肥计划", time: "18:40",
      messages: [
        { from: "乐步庭", text: "最近准备多运动运动" },
        { from: "乐步庭", text: "有人晚上一起跑步吗" },
        { from: "段云远", text: "可以" },
        { from: "柯桔", text: "你上次也是这么说的" },
        { from: "乐步庭", text: "这次认真的" },
        { from: "乐步庭", time: "19:32", text: "出发了" },
        { from: "乐步庭", time: "20:06", image: "图片/社交配图/夏夜烧烤摊.webp", caption: "路边烧烤摊" },
        { from: "乐步庭", time: "20:06", text: "有人来吗" },
        { from: "柯桔", time: "20:06", text: "？" },
        { from: "齐延煜", time: "20:07", text: "跑了多远" },
        { from: "段云远", time: "20:07", text: "从棋院跑到这里" },
        { from: "明毓行", time: "20:07", text: "发个位置" }
      ]
    },
    {
      id: "fz_04_hiking", group: "饭醉团伙", title: "罕见的意见一致", time: "20:30",
      messages: [
        { from: "乐步庭", text: "这周末想出去爬山" },
        { from: "乐步庭", text: "有没有一起的" },
        { from: "戈故", text: "不去" },
        { from: "柯桔", text: "不去" },
        { from: "明毓行", text: "不去" },
        { from: "齐延煜", text: "不去" },
        { from: "乐步庭", text: "@段云远" },
        { from: "段云远", text: "几点" },
        { from: "乐步庭", text: "早上六点半集合" },
        { from: "段云远", text: "不去" },
        { from: "乐步庭", text: "……" },
        { from: "乐步庭", text: "@{{player}} 最后一点希望了" }
      ],
      groupChoices: [
        {
          text: "好呀，我想去！",
          followups: [
            { from: "乐步庭", text: "终于有人愿意陪我了！！！" },
            { from: "柯桔", text: "你确定你起得来？" },
            { from: "{{player}}", outgoing: true, text: "哥哥明天叫我一下" },
            { from: "柯桔", text: "那谁叫我" },
            { from: "段云远", text: "所以现在是三个人去了吗" },
            { from: "柯桔", text: "我什么时候说我要去了？？？" }
          ]
        },
        {
          text: "六点半是下午六点半吗？",
          followups: [
            { from: "乐步庭", text: "早上" },
            { from: "{{player}}", outgoing: true, text: "不去" },
            { from: "乐步庭", text: "……你们真是让我万分心痛。" },
            { from: "乐步庭", text: "泪目了。" },
            { from: "乐步庭", text: "一日之计在于晨啊，各位。" }
          ]
        }
      ]
    },
    {
      id: "fz_05_downstairs", group: "饭醉团伙", title: "下楼", time: "17:50",
      messages: [
        { from: "乐步庭", text: "下来" },
        { from: "段云远", text: "哪" },
        { from: "乐步庭", text: "你楼下" },
        { from: "段云远", text: "我不在家啊" },
        { from: "乐步庭", text: "啊？" },
        { from: "乐步庭", text: "那谁刚才跟我说在家的" },
        { from: "段云远", text: "我说我在你家" },
        { from: "乐步庭", text: "……" },
        { from: "段云远", text: "你回来吧" }
      ]
    },
    {
      id: "fz_06_drawing", group: "饭醉团伙", title: "以前的棋谱", time: "15:20",
      messages: [
        { from: "戈故", text: "刚才收拾东西找到一本柯桔以前的棋谱" },
        { from: "柯桔", text: "哪本" },
        { from: "戈故", text: "封面写着名字的那个" },
        { from: "柯桔", text: "我哪本封面没写名字" },
        { from: "戈故", text: "后面还有你画的画" },
        { from: "柯桔", text: "……" },
        { from: "柯桔", text: "那个扔了吧" },
        { from: "{{player}}", outgoing: true, text: "不要扔！！！" },
        { from: "乐步庭", text: "画的什么啊" },
        { from: "戈故", text: "看不太出来" },
        { from: "齐延煜", text: "是不是有个人拿着剑" },
        { from: "戈故", text: "对" },
        { from: "齐延煜", text: "他以前上课一直画这个" },
        { from: "柯桔", text: "你怎么连这种事都记得啊" }
      ]
    },
    {
      id: "fz_07_glasses", group: "饭醉团伙", title: "以前住在一起的时候", time: "09:15",
      messages: [
        { from: "{{player}}", outgoing: true, text: "乐乐哥" },
        { from: "乐步庭", text: "哎" },
        { from: "{{player}}", outgoing: true, text: "哥哥他找不到眼镜" },
        { from: "乐步庭", text: "看看枕头底下" },
        { from: "{{player}}", outgoing: true, text: "找过了" },
        { from: "乐步庭", text: "电脑旁边呢" },
        { from: "{{player}}", outgoing: true, text: "也没有" },
        { from: "乐步庭", text: "卫生间洗手台" },
        { from: "{{player}}", outgoing: true, text: "没有" },
        { from: "乐步庭", text: "冰箱上面" },
        { system: "两分钟后" },
        { from: "{{player}}", outgoing: true, time: "09:17", text: "找到了！！！" },
        { from: "{{player}}", outgoing: true, time: "09:17", text: "乐乐哥你怎么知道的啊" },
        { from: "乐步庭", time: "09:18", text: "唉" },
        { from: "乐步庭", time: "09:18", text: "说多了都是泪" },
        { from: "柯桔", time: "09:18", text: "谢谢啊" },
        { from: "乐步庭", time: "09:19", text: "不客气" },
        { from: "乐步庭", time: "09:19", text: "你这么多年真是一点没变" }
      ]
    },
    {
      id: "fz_08_variation", group: "饭醉团伙", title: "先不打吃呢", time: "22:10",
      messages: [
        { from: "柯桔", text: "@明毓行" },
        { from: "柯桔", text: "我刚才回去路上突然想到" },
        { from: "柯桔", text: "那里先不打吃呢" },
        { from: "明毓行", text: "我知道你想干嘛" },
        { from: "明毓行", text: "还是不行" },
        { from: "柯桔", text: "我都还没说呢" },
        { from: "明毓行", text: "你是不是想把下面那个交换保留下来" },
        { from: "柯桔", text: "对啊" },
        { from: "明毓行", text: "我下午就摆过了" },
        { from: "柯桔", text: "你下午怎么不说" },
        { from: "明毓行", text: "我说了啊" },
        { from: "明毓行", text: "你当时跟乐步庭吵架呢" },
        { from: "乐步庭", text: "谁跟他吵架了" }
      ]
    },
    {
      id: "fz_09_leftovers", group: "饭醉团伙", title: "你们还在吃吗", time: "19:45",
      messages: [
        { from: "戈故", text: "你们还在吃吗" },
        { from: "乐步庭", text: "在啊" },
        { from: "戈故", text: "那我过来" },
        { from: "乐步庭", text: "你不是说不来吗" },
        { from: "戈故", text: "饿了" },
        { from: "乐步庭", text: "给你加个什么菜" },
        { from: "戈故", text: "不用，你们还剩什么我吃什么" },
        { from: "明毓行", text: "你还是加一个吧" }
      ]
    },
    {
      id: "fz_10_chair", group: "饭醉团伙", title: "坏掉的椅子", time: "14:05",
      messages: [
        { from: "柯桔", text: "谁把我东西挪走了" },
        { from: "齐延煜", text: "我" },
        { from: "柯桔", text: "挪哪了" },
        { from: "齐延煜", text: "后面一排" },
        { from: "齐延煜", text: "那把椅子坏了，你自己不知道吗？" },
        { from: "柯桔", text: "哦哦谢谢齐老板" },
        { from: "柯桔", text: "我说昨天怎么一直往下掉" },
        { from: "明毓行", text: "那你昨天还坐了一下午" },
        { from: "柯桔", text: "懒得挪" }
      ]
    },
    {
      id: "fz_11_wrong_group", group: "饭醉团伙", title: "怎么发群里了", time: "21:30",
      messages: [
        { from: "乐步庭", text: "@{{player}} 你哥最近有没有说过想买什么东西" },
        { from: "{{player}}", outgoing: true, text: "有啊" },
        { from: "柯桔", text: "有啊" },
        { from: "乐步庭", text: "……" },
        { from: "乐步庭", text: "我怎么发群里了" },
        { from: "柯桔", text: "没事你继续" },
        { from: "柯桔", text: "我可以自己告诉你" },
        { from: "乐步庭", text: "不用了谢谢" },
        { from: "柯桔", text: "我最近看上个耳机" },
        { from: "柯桔", text: "也不贵" },
        { from: "乐步庭", text: "阿段" },
        { from: "乐步庭", text: "怎么把他移出去" }
      ]
    },
    {
      id: "fz_12_chef", group: "饭醉团伙", title: "换厨师了", time: "19:12",
      messages: [
        { from: "明毓行", text: "上次吃的那家店换厨师了。" },
        { from: "乐步庭", text: "你怎么知道" },
        { from: "明毓行", text: "口味不一样了。" },
        { from: "柯桔", text: "真的假的 你这都吃得出来？" },
        { from: "段云远", text: "可能今天换了个人炒菜吧" },
        { from: "明毓行", text: "我问过了。" },
        { from: "明毓行", text: "原来那个厨师去对面了。" },
        { from: "乐步庭", text: "那下次去对面？" },
        { from: "明毓行", text: "嗯，我现在就在对面。" }
      ]
    },
    {
      id: "fz_13_handover", group: "饭醉团伙", title: "谁来接手这个群", time: "18:25",
      messages: [
        { from: "乐步庭", text: "有没有人愿意接手一下这个群" },
        { from: "柯桔", text: "怎么了这是" },
        { from: "乐步庭", text: "我昨天问你们想吃什么" },
        { from: "乐步庭", text: "三个小时后没有一个人要回消息，最后一个个跑来私聊我问我到底吃什么" },
        { from: "段云远", text: "辛苦了" },
        { from: "明毓行", text: "辛苦了" },
        { from: "戈故", text: "辛苦了" },
        { from: "齐延煜", text: "辛苦了" },
        { from: "乐步庭", text: "现在倒是回得挺快的啊？？？" }
      ]
    },
    {
      id: "fz_14_old_friend", group: "饭醉团伙", title: "道场老朋友", time: "20:18",
      messages: [
        { from: "戈故", text: "今天碰到以前道场的一个朋友。" },
        { from: "齐延煜", text: "谁？" },
        { from: "戈故", text: "以前经常跟我们一起出去买东西的那个。" },
        { from: "柯桔", text: "啊我知道！！！" },
        { from: "柯桔", text: "他现在在哪里啊" },
        { from: "戈故", text: "在纹枰市上学，刚好放假。" },
        { from: "乐步庭", text: "那叫出来一起吃个饭啊" },
        { from: "段云远", text: "好久没见了。" },
        { from: "{{player}}", outgoing: true, text: "我小时候见过吗？" },
        { from: "柯桔", text: "见过啊" },
        { from: "柯桔", text: "你以前还把人家的橡皮拿回家了" },
        { from: "{{player}}", outgoing: true, text: "……这种事情哥哥倒是记得很清楚。" }
      ]
    },
    {
      id: "fz_15_woodear", group: "饭醉团伙", title: "凉拌木耳", time: "13:15",
      messages: [
        { from: "乐步庭", text: "昨天那盘凉拌木耳谁点的" },
        { from: "齐延煜", text: "我。" },
        { from: "乐步庭", text: "可以啊齐老板，昨天大家都说好吃" },
        { from: "齐延煜", text: "是吗？" },
        { from: "段云远", text: "你没吃到？" },
        { from: "齐延煜", text: "没有。" },
        { from: "齐延煜", text: "转到我这边的时候就剩香菜了。" },
        { from: "戈故", text: "我那边还有两颗花生。" },
        { from: "乐步庭", text: "……下次点两盘" }
      ]
    },
    {
      id: "fz_16_old_nickname", group: "饭醉团伙", title: "以前都叫他什么", time: "21:42",
      messages: [
        { from: "{{player}}", outgoing: true, text: "我有一个问题。" },
        { from: "乐步庭", text: "请讲" },
        { from: "{{player}}", outgoing: true, text: "你们以前刚认识哥哥的时候都叫他什么呀？" },
        { from: "齐延煜", text: "柯桔。" },
        { from: "戈故", text: "柯桔。" },
        { from: "段云远", text: "柯桔。" },
        { from: "明毓行", text: "柯桔。" },
        { from: "{{player}}", outgoing: true, text: "……" },
        { from: "柯桔", text: "你到底想打听什么啊" },
        { from: "乐步庭", text: "来来来 私聊我" },
        { from: "柯桔", text: "乐步庭！！！" }
      ]
    }
  ];

  // ==================== 六之二、日常群聊 · 职业棋手交流群（20 篇） ====================
  const PRO_GROUP_CHATS = [
    {
      id: "pro_01", group: "职业棋手交流群", title: "训练安排调整", time: "17:20",
      messages: [
        { from: "集训队教练", text: "通知一下，明天上午的训练时间调整至九点半，下午照常。" },
        { from: "集训队教练", text: "请大家相互转告。" },
        { from: "段云远", text: "收到" },
        { from: "齐延煜", text: "收到" },
        { from: "秦惟礼", text: "收到" },
        { from: "何源桓", text: "收到" },
        { from: "于者辽", text: "收到" }
      ]
    },
    {
      id: "pro_02", group: "职业棋手交流群", title: "比赛报名", time: "10:15",
      messages: [
        { from: "棋院工作人员", text: "各位棋手好，公开赛报名将于本周五下午五点截止，尚未报名的请抓紧时间。" },
        { from: "棋院工作人员", text: "已经通过所属单位报名的无需重复提交。" },
        { from: "乐步庭", text: "老师，报名成功的名单在哪里可以看？" },
        { from: "棋院工作人员", text: "稍后统一发到群里，大家核对一下。" },
        { from: "乐步庭", text: "好的，谢谢老师。" }
      ]
    },
    {
      id: "pro_03", group: "职业棋手交流群", title: "比赛服装要求", time: "19:30",
      messages: [
        { from: "赛事负责人", text: "明天上午举行开幕式，请全体参赛棋手着正装出席，八点四十分在酒店大堂集合。" },
        { from: "赛事负责人", text: "另外，请佩戴好参赛证件。" },
        { from: "秦惟礼", text: "老师，请问开幕式结束以后直接开始比赛吗？" },
        { from: "赛事负责人", text: "是的。" },
        { from: "秦惟礼", text: "好的，谢谢老师。" }
      ]
    },
    {
      id: "pro_04", group: "职业棋手交流群", title: "失物招领", time: "16:45",
      messages: [
        { from: "棋院工作人员", text: "今天下午在三楼训练室捡到一副黑框眼镜，有丢失眼镜的棋手请到办公室领取。" },
        { from: "柯桔", text: "什么样的黑框眼镜？" },
        { from: "棋院工作人员", text: "方框的，镜腿上有一处划痕。" },
        { from: "柯桔", text: "哦哦，那不是我的。" },
        { from: "乐步庭", text: "你眼镜又丢了？" },
        { from: "柯桔", text: "我就是问问。" }
      ]
    },
    {
      id: "pro_05", group: "职业棋手交流群", title: "棋谱提交", time: "18:10",
      messages: [
        { from: "集训队教练", text: "今天下午的训练棋还有几盘没有收到棋谱。" },
        { from: "集训队教练", text: "请执黑的棋手在今晚九点前发到我的邮箱。" },
        { from: "柏笃", text: "老师，我下午发过了，麻烦您看一下有没有收到。" },
        { from: "集训队教练", text: "你的收到了。" },
        { from: "柏笃", text: "好的。" }
      ]
    },
    {
      id: "pro_06", group: "职业棋手交流群", title: "外出比赛", time: "20:05",
      messages: [
        { from: "领队", text: "明天前往机场的大巴六点四十出发，六点半在棋院门口集合。" },
        { from: "领队", text: "请大家今晚提前收拾好行李，带好身份证件。" },
        { from: "明毓行", text: "直接去机场的需要提前说一声吗？" },
        { from: "领队", text: "需要，私信我一下。" },
        { from: "段云远", text: "收到。" },
        { from: "乐步庭", text: "收到。" }
      ]
    },
    {
      id: "pro_07", group: "职业棋手交流群", title: "训练室临时调整", time: "16:20",
      messages: [
        { from: "棋院工作人员", text: "因二楼大训练室明天下午另有安排，下午的训练统一调整至三楼。" },
        { from: "棋院工作人员", text: "上午训练结束后请将个人物品带走。" },
        { from: "齐延煜", text: "三楼哪几间？" },
        { from: "棋院工作人员", text: "靠楼梯的两间都可以使用。" },
        { from: "齐延煜", text: "好的。" }
      ]
    },
    {
      id: "pro_08", group: "职业棋手交流群", title: "体检通知", time: "11:05",
      messages: [
        { from: "棋院工作人员", text: "本年度体检安排已确定，具体时间及分组稍后发群里。" },
        { from: "棋院工作人员", text: "近期有外出比赛安排的棋手，如时间冲突请单独联系我。" },
        { from: "棋院工作人员", text: "体检当天早晨需要空腹，请大家注意。" }
      ]
    },
    {
      id: "pro_09", group: "职业棋手交流群", title: "欢迎新成员", time: "14:30",
      messages: [
        { system: "群管理员邀请了6位新成员加入群聊。" },
        { from: "集训队教练", text: "欢迎今年新入选的几位小棋手。" },
        { from: "集训队教练", text: "麻烦大家将群昵称修改为本人真实姓名，方便以后联系。" },
        { from: "乐步庭", text: "欢迎欢迎👏" },
        { from: "柯桔", text: "欢迎新人！" },
        { from: "段云远", text: "欢迎" },
        { from: "秦惟礼", text: "欢迎！" },
        { from: "何源桓", text: "欢迎欢迎！！！" }
      ]
    },
    {
      id: "pro_10", group: "职业棋手交流群", title: "集体合影", time: "17:40",
      messages: [
        { from: "棋院工作人员", text: "明天下午训练结束后安排集训队集体合影，请在纹枰市的棋手尽量参加。" },
        { from: "棋院工作人员", text: "统一穿前段时间发的白色队服。" },
        { from: "戈故", text: "短袖的那件吗？" },
        { from: "棋院工作人员", text: "对，左胸有队徽的那件。" },
        { from: "柯桔", text: "好的。" }
      ]
    },
    {
      id: "pro_11", group: "职业棋手交流群", title: "赛事抽签", time: "19:15",
      messages: [
        { from: "赛事负责人", text: "本次比赛的抽签结果已经公布。" },
        { from: "赛事负责人", text: "请各位棋手核对本人姓名、段位及所属单位，如有错误及时联系我。" },
        { from: "赛事负责人", text: "首轮比赛明天上午九点准时开始，请提前十五分钟入场。" }
      ]
    },
    {
      id: "pro_12", group: "职业棋手交流群", title: "恭喜夺冠", time: "20:30",
      messages: [
        { from: "集训队教练", text: "祝贺柯桔九段获得本届公开赛冠军！" },
        { from: "棋院工作人员", text: "祝贺！👏👏👏" },
        { from: "乐步庭", text: "恭喜恭喜！！！" },
        { from: "段云远", text: "祝贺" },
        { from: "齐延煜", text: "恭喜" },
        { from: "明毓行", text: "恭喜恭喜" },
        { from: "秦惟礼", text: "恭喜！！！" }
      ]
    },
    {
      id: "pro_13", group: "职业棋手交流群", title: "媒体采访", time: "15:50",
      messages: [
        { from: "棋院工作人员", text: "明天下午有电视台的记者来棋院拍摄，主要拍摄大家日常训练的情况。" },
        { from: "棋院工作人员", text: "正常训练即可，不需要特意准备。" },
        { from: "棋院工作人员", text: "需要单独接受采访的几位棋手已经私信通知了，请注意查收。" }
      ]
    },
    {
      id: "pro_14", group: "职业棋手交流群", title: "酒店入住", time: "14:15",
      messages: [
        { from: "领队", text: "已经到达酒店的棋手可以凭本人身份证在前台办理入住。" },
        { from: "领队", text: "房间分配有问题的直接联系我。" },
        { from: "乐步庭", text: "老师，晚饭是在酒店吃吗？" },
        { from: "领队", text: "二楼自助餐厅，六点到八点。" },
        { from: "明毓行", text: "凭房卡吗？" },
        { from: "领队", text: "凭餐券，办理入住的时候一起领取。" }
      ]
    },
    {
      id: "pro_15", group: "职业棋手交流群", title: "段位证书领取", time: "10:40",
      messages: [
        { from: "棋院工作人员", text: "各位棋手，新一批段位证书已经制作完成，请相关人员在工作时间到办公室领取。" },
        { from: "棋院工作人员", text: "近期不在纹枰市的可以等回来以后再领。" },
        { from: "何源桓", text: "老师，可以帮别人代领吗？" },
        { from: "棋院工作人员", text: "可以，让本人提前跟我说一声。" },
        { from: "何源桓", text: "好的谢谢老师！" }
      ]
    },
    {
      id: "pro_16", group: "职业棋手交流群", title: "会议通知", time: "15:10",
      messages: [
        { from: "集训队教练", text: "今天下午四点半全体开会，地点在二楼会议室。" },
        { from: "集训队教练", text: "有比赛的棋手不用参加，其余人员请准时到场。" },
        { from: "柯桔", text: "收到" },
        { from: "乐步庭", text: "收到" },
        { from: "戈故", text: "收到" },
        { from: "柏笃", text: "收到" },
        { from: "于者辽", text: "收到" }
      ]
    },
    {
      id: "pro_17", group: "职业棋手交流群", title: "训练室使用", time: "09:25",
      messages: [
        { from: "棋院工作人员", text: "麻烦晚上最后离开训练室的棋手检查一下门窗、空调和电源。" },
        { from: "棋院工作人员", text: "昨天晚上三楼有一间训练室的空调开了一夜。" },
        { from: "棋院工作人员", text: "辛苦大家了。" }
      ]
    },
    {
      id: "pro_18", group: "职业棋手交流群", title: "比赛用车", time: "18:35",
      messages: [
        { from: "领队", text: "明天比赛结束后统一安排车辆返回酒店。" },
        { from: "领队", text: "第一班下午三点半，第二班五点，最后一班等全部对局结束后发车。" },
        { from: "段云远", text: "自行返回的跟您说一声就可以了吧？" },
        { from: "领队", text: "对，方便我们清点人数。" }
      ]
    },
    {
      id: "pro_19", group: "职业棋手交流群", title: "集体学习", time: "17:05",
      messages: [
        { from: "集训队教练", text: "明天下午两点在大训练室集体研究近期比赛中的几盘棋。" },
        { from: "集训队教练", text: "有想拿出来和大家一起讨论的棋谱，今天晚上之前发给我。" },
        { from: "集训队教练", text: "训练棋也可以。" },
        { from: "乐步庭", text: "老师，可以发别人的棋吗？" },
        { from: "集训队教练", text: "可以。" }
      ]
    },
    {
      id: "pro_20", group: "职业棋手交流群", title: "放假通知", time: "16:50",
      messages: [
        { from: "集训队教练", text: "本周日休息一天，下周一上午恢复正常训练。" },
        { from: "集训队教练", text: "近期天气变化较大，大家注意身体。" },
        { from: "秦惟礼", text: "收到！" },
        { from: "何源桓", text: "收到！！！" },
        { from: "陶令胤", text: "收到" },
        { from: "于者辽", text: "收到" },
        { from: "柏笃", text: "收到" },
        { from: "乐步庭", text: "怎么今天一个个回得这么快" },
        { from: "集训队教练", text: "平时发训练通知也没见你们这么积极。" }
      ]
    }
  ];

  // ==================== 七、路遇棋迷要签名（10 篇 · 成名后偶尔触发的日常小事件） ====================
  const FAN_SIGN_EVENTS = [
    {
      id: "fan_01", title: "路遇棋迷 · 棋院门口", scene: "棋院入口", badge: "✒️ 棋迷偶遇", kind: "daily",
      steps: [
        { speaker: "旁白", text: "刚走出棋院，便有一位年轻的棋迷朝你走来。" },
        { speaker: "棋迷", text: "「你好，请问是{{player}}吗？」" },
        { speaker: "{{player}}", text: "「是的。」" },
        { speaker: "棋迷", text: "「可以麻烦你帮我签个名吗？」" },
        { speaker: "{{player}}", text: "「可以呀。」" },
        { speaker: "旁白", text: "你接过他递来的签名本，在空白处签下了自己的名字。" },
        { speaker: "棋迷", text: "「谢谢！比赛加油！」" },
        { speaker: "{{player}}", text: "「谢谢。」" }
      ]
    },
    {
      id: "fan_02", title: "路遇棋迷 · 比赛结束后", scene: "棋院入口", badge: "✒️ 棋迷偶遇", kind: "match",
      steps: [
        { speaker: "旁白", text: "比赛结束后，你正准备离开赛场。" },
        { speaker: "旁白", text: "几位等候在门口的棋迷认出了你，纷纷拿着签名本走了过来。" },
        { speaker: "棋迷", text: "「{{player}}，可以签个名吗？」" },
        { speaker: "棋迷", text: "「还有我的，麻烦你啦！」" },
        { speaker: "旁白", text: "你一一接过，在上面签好了名字。" },
        { speaker: "旁白", text: "等到最后一位棋迷离开，你才重新背起背包。" }
      ]
    },
    {
      id: "fan_03", title: "路遇棋迷 · 一把折扇", scene: "街角", badge: "✒️ 棋迷偶遇", kind: "daily",
      steps: [
        { speaker: "棋迷", text: "「不好意思，打扰一下。」" },
        { speaker: "旁白", text: "你停下脚步。" },
        { speaker: "旁白", text: "一位中年棋迷将手里的折扇展开，递到你面前。" },
        { speaker: "棋迷", text: "「能不能麻烦你在这里签个名？」" },
        { speaker: "{{player}}", text: "「签在这边吗？」" },
        { speaker: "棋迷", text: "「对对对，那里就好。」" },
        { speaker: "旁白", text: "你按照他指的位置签下了名字。" },
        { speaker: "棋迷", text: "「好嘞，谢谢你啊！」" }
      ]
    },
    {
      id: "fan_04", title: "路遇棋迷 · 签名与合影", scene: "棋院入口", badge: "✒️ 棋迷偶遇", kind: "match",
      steps: [
        { speaker: "旁白", text: "离开比赛场馆时，两个结伴而来的女孩子叫住了你。" },
        { speaker: "棋迷", text: "「我们可以要个签名吗？」" },
        { speaker: "{{player}}", text: "「好呀。」" },
        { speaker: "旁白", text: "签完名后，其中一个女孩又拿出了手机。" },
        { speaker: "棋迷", text: "「方便一起拍张照吗？」" },
        { speaker: "旁白", text: "你点了点头，站到了她们中间。", sfx: "shutter" },
        { speaker: "棋迷", text: "「谢谢！祝你下一轮比赛顺利！」" }
      ]
    },
    {
      id: "fan_05", title: "路遇棋迷 · 棋迷带来的棋谱", scene: "棋院入口", badge: "✒️ 棋迷偶遇", kind: "match",
      steps: [
        { speaker: "旁白", text: "一位棋迷拿着打印好的棋谱找到了你。" },
        { speaker: "旁白", text: "你看了一眼，是自己前段时间比赛时下过的一盘棋。" },
        { speaker: "棋迷", text: "「可以在这里帮我签个名吗？」" },
        { speaker: "{{player}}", text: "「好的。」" },
        { speaker: "旁白", text: "你在棋谱下方的空白处签好了名字，将笔和棋谱一同还给了他。" },
        { speaker: "棋迷", text: "「谢谢，辛苦了！」" }
      ]
    },
    {
      id: "fan_06", title: "路遇棋迷 · 偶然被认出来", scene: "街角", badge: "✒️ 棋迷偶遇", kind: "daily",
      steps: [
        { speaker: "旁白", text: "在便利店结完账，你正准备离开，身后忽然有人叫出了你的名字。" },
        { speaker: "棋迷", text: "「请问你是{{player}}吗？」" },
        { speaker: "{{player}}", text: "「嗯，是我。」" },
        { speaker: "棋迷", text: "「还真是啊！刚才看了半天都不敢认。」" },
        { speaker: "旁白", text: "对方从随身的背包里翻出一本笔记本。" },
        { speaker: "棋迷", text: "「方便给我签个名吗？」" },
        { speaker: "{{player}}", text: "「当然可以。」" }
      ]
    },
    {
      id: "fan_07", title: "路遇棋迷 · 两份签名", scene: "棋院入口", badge: "✒️ 棋迷偶遇", kind: "daily",
      steps: [
        { speaker: "棋迷", text: "「可以麻烦你帮我签两份吗？」" },
        { speaker: "{{player}}", text: "「可以的。」" },
        { speaker: "棋迷", text: "「还有一份是帮我朋友要的，她今天没能过来。」" },
        { speaker: "旁白", text: "你分别在两张签名卡上写下了自己的名字。" },
        { speaker: "棋迷", text: "「谢谢！她知道了肯定特别高兴。」" }
      ]
    },
    {
      id: "fan_08", title: "路遇棋迷 · 没有带笔", scene: "棋院入口", badge: "✒️ 棋迷偶遇", kind: "daily",
      steps: [
        { speaker: "旁白", text: "一位小棋迷抱着签名本跑到了你面前，却翻遍了口袋也没能找到自己的笔。" },
        { speaker: "小棋迷", text: "「啊……我的笔好像落在里面了。」" },
        { speaker: "{{player}}", text: "「没关系，我这里有。」" },
        { speaker: "旁白", text: "你从背包里取出一支签字笔，替他签好了名字。" },
        { speaker: "小棋迷", text: "「谢谢姐姐！」" }
      ]
    },
    {
      id: "fan_09", title: "路遇棋迷 · 特别的落款", scene: "街角", badge: "✒️ 棋迷偶遇", kind: "daily",
      steps: [
        { speaker: "棋迷", text: "「可以麻烦您把今天的日期也写上去吗？」" },
        { speaker: "{{player}}", text: "「好呀，今天是……」" },
        { speaker: "旁白", text: "你拿出手机确认了一下日期，在签名旁边补上了年月日。" },
        { speaker: "棋迷", text: "「谢谢，留个纪念。」" },
        { speaker: "旁白", text: "对方小心地合上了签名册。" }
      ]
    },
    {
      id: "fan_10", title: "路遇棋迷 · 匆忙之间", scene: "街角", badge: "✒️ 棋迷偶遇", kind: "match",
      steps: [
        { speaker: "旁白", text: "临上车前，一位棋迷匆匆赶了过来。" },
        { speaker: "棋迷", text: "「不好意思，还来得及签个名吗？」" },
        { speaker: "旁白", text: "你回头看了一眼正在等候的工作人员。" },
        { speaker: "{{player}}", text: "「来得及，给我吧。」" },
        { speaker: "旁白", text: "你接过签名本，迅速签好名字。" },
        { speaker: "棋迷", text: "「谢谢你！一路顺风！」" },
        { speaker: "旁白", text: "你朝他挥了挥手，转身上了车。" }
      ]
    }
  ];

  // ==================== 八、随机触发日常小剧情 ====================
  const RANDOM_DAILY_EVENTS = [
    {
      id: "rd_liao_tu_teammate",
      title: "棋院日常 · 队友的预感",
      scene: "棋院训练室",
      badge: "✨ 棋院日常",
      requireContacts: ["liao", "tu"],
      minWeek: 3,
      steps: [
        { speaker: "旁白", text: "今天下午，何源桓和于者辽下了一盘棋。" },
        { speaker: "旁白", text: "复盘结束后，于者辽同你们道了别，先行离开了。" },
        { speaker: "何源桓", text: "「诶，{{player}}！你跟小于熟不熟啊？」" },
        { speaker: "{{player}}", text: "「怎么啦？」" },
        { speaker: "何源桓", text: "「他明天还来吗？我想明天再跟他下一盘！」" },
        { speaker: "{{player}}", text: "「那你刚才怎么不问他？」" },
        { speaker: "何源桓", text: "「对哦！」" },
        { speaker: "旁白", text: "何源桓探头往走廊外看了看，可惜早已不见了于者辽的身影。" },
        { speaker: "何源桓", text: "「算了算了，明天再说。」" },
        { speaker: "何源桓", text: "「诶，我跟你说啊，我今天跟小于下棋的时候，突然有个特别奇怪的想法。」" },
        { speaker: "{{player}}", text: "「什么想法？」" },
        { speaker: "何源桓", text: "「我就觉得，哎，这个人以后搞不好是我队友！」" },
        { speaker: "{{player}}", text: "「你们队要签小于吗？」" },
        { speaker: "何源桓", text: "「没有没有！我自己瞎想的！」" },
        { speaker: "何源桓", text: "「哈哈哈哈哈，我也不知道为什么，反正就是有这种感觉。」" },
        { speaker: "旁白", text: "你还是头一次见何源桓对一个刚认识的人如此感兴趣。" },
        { speaker: "何源桓", text: "「哎呀，我还真挺喜欢小于的！」" }
      ]
    }
  ];

  // ==================== 八之二、冬季限定剧情 · 2015初雪 ====================
  const WINTER_SPECIAL_EVENTS = [
    {
      id: "winter_2015_first_snow",
      title: "冬季限定 · 初雪",
      scene: "棋院训练室",
      badge: "❄️ 冬季限定",
      bgm: "firstSnow",
      setFlag: "winter_2015_first_snow_done",
      memorialPopups: [
        {
          id: "mem_2017_first_snow",
          rarity: "ssr",
          badge: "📷 获得纪念照片",
          file: "CG与纪念/暮雪中的围棋小雪人.webp",
          name: "2017年的第一场雪",
          title: "2017年的第一场雪",
          text: "于者辽堆的雪人，何源桓找来的鼻子，柏笃安上的手臂，秦惟礼拿来的眼睛，还有你从小熊那里借来的围巾。\n那天玩得太开心，临走时竟然谁也没想起来要拍一张合照。后来翻遍了大家的手机，倒是凑出了十几张不同角度的雪人照片。",
          btnText: "✨ 收入珍藏相册"
        }
      ],
      steps: [
        { speaker: "旁白", text: "纹枰市下雪了。" },
        { speaker: "旁白", text: "早上出门的时候还只是零星飘着几朵雪花，到了下午，训练室窗外那棵光秃秃的树上也渐渐积起了一层白。" },
        { speaker: "旁白", text: "临近训练结束，你已经是今天第不知道多少次往窗外看了。" },
        { speaker: "秦惟礼", text: "「……还在下吗？」" },
        { speaker: "{{player}}", text: "「嗯，比刚才还大。」" },
        { speaker: "旁白", text: "闻言，坐在你对面的秦惟礼也探过身来看了一眼。" },
        { speaker: "旁白", text: "就在这时，楼下隐约传来了一阵熟悉的笑声。" },
        { speaker: "旁白", text: "你们两个不约而同地走到了窗边。" },
        { speaker: "旁白", text: "只见楼下的空地上，何源桓正追着柏笃满院子跑，柏笃一边跑一边回过头来看他，笑得几乎直不起腰来。" },
        { speaker: "秦惟礼", text: "「他们什么时候下去的啊？」" },
        { speaker: "{{player}}", text: "「不知道呀。」" },
        { speaker: "旁白", text: "你们趴在窗边看了一会儿。" },
        { speaker: "秦惟礼", text: "「我们也下去吧？」" },
        { speaker: "{{player}}", text: "「好呀！」" },
        { speaker: "旁白", text: "楼下比你想象中还要热闹。", scene: "飘雪棋院庭院" },
        { speaker: "旁白", text: "几个年纪稍长些的棋手聚在门口聊天，于者辽独自蹲在花坛旁边堆雪人。" },
        { speaker: "旁白", text: "至于何源桓和柏笃……" },
        { speaker: "旁白", text: "你还没来得及找到他们，后背便挨了一下。" },
        { speaker: "何源桓", text: "「哈哈哈哈哈哈哈哈！」" },
        { speaker: "{{player}}", text: "「何源桓！！！」" },
        { speaker: "旁白", text: "你立刻弯腰抓了把雪，朝他的方向扔了过去。" },
        { speaker: "旁白", text: "可惜准头实在差了些。" },
        { speaker: "旁白", text: "雪球越过何源桓的肩膀，落在了刚刚从门口出来的哥哥身上。" },
        { speaker: "旁白", text: "哥哥低头看了看自己胸前散开的一大片雪，又抬头看了看你。" },
        { speaker: "{{player}}", text: "「哥哥，我……」" },
        { speaker: "旁白", text: "哥哥已经弯下腰去了。" },
        {
          type: "choice",
          prompt: "眼看哥哥弯腰抓起一把雪，你决定——",
          options: [
            {
              text: "拔腿就跑。",
              steps: [
                { speaker: "旁白", text: "你转身便跑，身后传来哥哥带着笑意的声音。" },
                { speaker: "柯桔", text: "「你跑什么呀？过来！」" },
                { speaker: "{{player}}", text: "「我不要！」" },
                { speaker: "旁白", text: "迎面遇上乐步庭，你毫不犹豫地往他身后一躲。" },
                { speaker: "乐步庭", text: "「哎哎哎，柯桔！你看清楚了再——」" },
                { speaker: "旁白", text: "迟了。" }
              ]
            },
            {
              text: "「是何源桓让我扔的！」",
              steps: [
                { speaker: "何源桓", text: "「啊？？？」" },
                { speaker: "旁白", text: "何源桓脸上的笑容消失了。" },
                { speaker: "柯桔", text: "「哦，是你啊。」" },
                { speaker: "何源桓", text: "「我没有！她刚才明明是想扔我的！」" },
                { speaker: "旁白", text: "可惜哥哥显然更愿意相信自己的妹妹。" }
              ]
            },
            {
              text: "「哥哥！我们一起打何源桓！」",
              steps: [
                { speaker: "旁白", text: "哥哥手里团着雪球，看了看你，又看了看还在一旁幸灾乐祸的何源桓。" },
                { speaker: "柯桔", text: "「行啊。」" },
                { speaker: "何源桓", text: "「诶？不是，她砸的你啊！」" },
                { speaker: "旁白", text: "你已经十分雀跃地跑到了哥哥身边。" }
              ]
            }
          ]
        },
        { speaker: "旁白", text: "后来，究竟是谁先将其他人牵扯进来的，已经说不清了。" },
        { speaker: "旁白", text: "你只记得乐步庭最初还在劝大家别往脸上扔，没过多久，便亲自追着段云远跑出了老远。" },
        { speaker: "旁白", text: "哥哥被戈故追得无处可逃，索性躲到了齐延煜身后。" },
        { speaker: "旁白", text: "戈故往左，哥哥便拽着齐延煜的胳膊往左挪。戈故往右，哥哥又跟着往右挪。" },
        { speaker: "旁白", text: "来回几次，夹在中间的齐延煜终于忍不住笑了出来。" },
        { speaker: "旁白", text: "偏偏这时，明毓行又悄无声息地绕到了戈故背后，往他脖子里塞了一把雪。" },
        { speaker: "戈故", text: "「我靠！」" },
        { speaker: "旁白", text: "你还没来得及看清明毓行是怎么逃跑的，身旁忽然传来了一声惊呼。" },
        { speaker: "旁白", text: "原来是秦惟礼脚下一滑，情急之下伸手抓住了柏笃的袖子。" },
        { speaker: "旁白", text: "柏笃试图拉他一把。" },
        { speaker: "旁白", text: "于是两个人一起摔了进去。" },
        { speaker: "秦惟礼", text: "「哈哈哈哈哈哈对不起……」", cg: "CG与纪念/雪地三友欢乐翻滚.webp" },
        { speaker: "旁白", text: "柏笃躺在雪堆里，笑得半天说不出话来。" },
        { speaker: "旁白", text: "何源桓见状，立刻兴冲冲地跑了过来。" },
        { speaker: "柏笃", text: "「哎，你别——」" },
        { speaker: "旁白", text: "已经晚了。" },
        { speaker: "旁白", text: "何源桓两只手捧着满满一大捧雪，笑嘻嘻地往他们身上撒去。" },
        { speaker: "旁白", text: "可惜他只顾着高兴，没留意到秦惟礼已经偷偷抓住了他的衣服下摆。" },
        { speaker: "何源桓", text: "「哎哎哎哎哎！」" },
        { speaker: "旁白", text: "这下好了。" },
        { speaker: "旁白", text: "雪堆里又多了一个人。" },
        { speaker: "旁白", text: "等到大家终于玩累了，天色也渐渐暗了下来。", cgClear: true },
        { speaker: "旁白", text: "棋院大楼里的灯陆续亮起，雪地上映着一片暖融融的橘黄色。" },
        { speaker: "旁白", text: "你站在台阶旁边喘着气，忽然有人从身后轻轻扯了扯你的围巾。" },
        { speaker: "柯桔", text: "「怎么围成这样了？」" },
        { speaker: "旁白", text: "你低头一看，才发现围巾早已松松垮垮地挂在脖子上，一端甚至快要拖到地上了。" },
        { speaker: "柯桔", text: "「过来。」" },
        { speaker: "旁白", text: "哥哥解下你的围巾，抖掉上面的积雪，重新替你围好。", cg: "CG与纪念/雪夜棋院门前的兄妹.webp" },
        { speaker: "旁白", text: "他微微低着头，手指绕过你的衣领，将多出来的一截围巾仔细掖了进去。" },
        { speaker: "旁白", text: "你却发现了另一件十分有趣的事。" },
        { speaker: "旁白", text: "哥哥毛茸茸的脑袋上，不知何时已经积了薄薄一层雪，连两只耳朵尖上都是白的。" },
        { speaker: "{{player}}", text: "「哥哥，再低一点。」" },
        { speaker: "柯桔", text: "「嗯？」" },
        { speaker: "旁白", text: "哥哥依言低了低头。" },
        { speaker: "旁白", text: "你踮起脚尖，伸出戴着手套的手，替他拂去了头顶的积雪。" },
        { speaker: "{{player}}", text: "「好啦！」" },
        { speaker: "柯桔", text: "「谢谢啊。」" },
        { speaker: "旁白", text: "哥哥笑着替你把歪掉的帽子扶正。" },
        { speaker: "柯桔", text: "「今天玩得开心吗？」" },
        { speaker: "{{player}}", text: "「开心！」" },
        { speaker: "旁白", text: "不远处，何源桓忽然扯着嗓子喊了起来。", cgClear: true },
        { speaker: "何源桓", text: "「谁有黑棋啊？借两颗！」" },
        { speaker: "柯桔", text: "「你要黑棋干吗？」" },
        { speaker: "何源桓", text: "「给小于的雪人当眼睛！」" },
        { speaker: "旁白", text: "你拉着哥哥过去凑热闹。" },
        { speaker: "旁白", text: "方才大家忙着打雪仗的时候，于者辽已经独自完成了一个圆滚滚的小雪人。" },
        { speaker: "旁白", text: "只是脑袋上光秃秃的，尚且没有五官。" },
        { speaker: "秦惟礼", text: "「我上去拿吧，正好我的包还在楼上。」" },
        { speaker: "何源桓", text: "「那我去找个鼻子！」" },
        { speaker: "旁白", text: "没过多久，何源桓便带着几根长短不一的树枝回来了。" },
        { speaker: "旁白", text: "柏笃从中挑出两根带着小小分杈的，分别插在雪人的身体两侧。" },
        { speaker: "旁白", text: "等秦惟礼取来棋子，于者辽又小心翼翼地替它安上了眼睛。" },
        { speaker: "乐步庭", text: "「哎哟，还挺可爱的嘛。」" },
        { speaker: "旁白", text: "你蹲在花坛边端详了一会儿，总觉得还缺了些什么。" },
        { speaker: "旁白", text: "直到一阵风吹过，你下意识地将脸往围巾里缩了缩。" },
        { speaker: "{{player}}", text: "「啊！」" },
        { speaker: "旁白", text: "你赶紧翻出书包，将挂在上面的小熊玩偶摘了下来。" },
        { speaker: "柯桔", text: "「你干吗？」" },
        { speaker: "{{player}}", text: "「借它的围巾用一下。」" },
        { speaker: "旁白", text: "你解下小熊脖子上的浅米色毛线围巾，学着哥哥刚才的样子，一圈一圈地替小雪人围好。" },
        { speaker: "{{player}}", text: "「好啦！」", cg: "CG与纪念/暮雪中的围棋小雪人.webp" },
        { speaker: "于者辽", text: "「……好可爱。」" },
        { speaker: "旁白", text: "于者辽似乎对这个意外添上的小物件十分满意，蹲在雪人面前，换了好几个角度拍照。", sfx: "shutter" },
        { speaker: "何源桓", text: "「发群里发群里！」" },
        { speaker: "旁白", text: "你也拿出手机，拍下了眼前的小雪人。", sfx: "shutter" },
        { speaker: "旁白", text: "身后，乐步庭已经开始招呼大家去吃晚饭了。" },
        { speaker: "柯桔", text: "「走啦，{{player}}。」" },
        { speaker: "{{player}}", text: "「来啦！」" },
        { speaker: "旁白", text: "天色渐晚，棋院走廊里的灯一盏接一盏地亮了起来。" },
        { speaker: "旁白", text: "花坛边上，围着浅米色围巾的小雪人安安静静地坐在原地。" },
        { speaker: "旁白", text: "不一会儿，它的脑袋上又落了薄薄一层新雪。" }
      ]
    }
  ];

  // ==================== 八之三、夏日限定剧情 · 2016夏日游园会 ====================
  const SUMMER_SPECIAL_EVENTS = [
    {
      "id": "summer_2016_amusement_park",
      "title": "2018年夏 · 夏日游园会",
      "scene": "游乐园",
      "badge": "🎡 夏日限定",
      "bgm": "parkDay",
      "setFlag": "summer_2016_park_done",
      "memorialPopups": [
        {
          "id": "mem_2018_park_ticket",
          "rarity": "sr",
          "badge": "🎫 获得纪念物",
          "file": "CG与纪念/票.webp",
          "name": "2018年的游乐园门票",
          "title": "2018年的游乐园门票",
          "text": "一张边角有些卷曲的游乐园门票。\n原本打算用来购买这张门票的优惠券，在你们出发前就已经过期了。\n不过，还是要谢谢何源桓。",
          "btnText": "✨ 开心收下"
        },
        {
          "id": "mem_2018_leopard_ears",
          "rarity": "ssr",
          "badge": "🎁 获得纪念物",
          "file": "CG与纪念/无蝴蝶结雪豹绒毛发箍.webp",
          "name": "雪豹耳朵发箍",
          "title": "雪豹耳朵发箍",
          "text": "哥哥在游乐园里给你买的毛绒发箍。\n戴上以后，哥哥坚持认为你们两个至少有八分相像。\n妈妈看过照片以后表示赞同。",
          "btnText": "✨ 收入珍藏相册"
        }
      ],
      "steps": [
        {
          "speaker": "旁白",
          "text": "事情的起因，是何源桓不知道从哪里弄来了几张游乐园的优惠券。"
        },
        {
          "speaker": "旁白",
          "text": "原本只是打算约上几个同龄人，趁着暑假一起出去玩。"
        },
        {
          "speaker": "旁白",
          "text": "结果消息传到乐步庭那里，便逐渐演变成了一次颇具规模的集体出游。"
        },
        {
          "speaker": "旁白",
          "text": "至于最初的那几张优惠券……"
        },
        {
          "speaker": "何源桓",
          "text": "「啊？」"
        },
        {
          "speaker": "何源桓",
          "text": "「过期了？？？」"
        },
        {
          "speaker": "旁白",
          "text": "售票窗口前，何源桓翻来覆去地检查着手里的几张小纸片。"
        },
        {
          "speaker": "秦惟礼",
          "text": "「你看这里，六月三十号。」"
        },
        {
          "speaker": "何源桓",
          "text": "「……我一直以为是八月三十号。」"
        },
        {
          "speaker": "旁白",
          "text": "身后的哥哥已经笑得快要站不住了。"
        },
        {
          "speaker": "乐步庭",
          "text": "「行了行了，来都来了。阿段，你问问咱们这么多人能不能买团体票。」"
        },
        {
          "speaker": "旁白",
          "text": "一番折腾过后，你们总算顺利进了园。"
        },
        {
          "speaker": "旁白",
          "text": "临近中午，玩过了几个热门项目，大家在路边的长椅上稍作休息。"
        },
        {
          "speaker": "旁白",
          "text": "你正捧着饮料研究园区地图，肩膀上忽然多了一颗毛茸茸的脑袋。"
        },
        {
          "speaker": "柯桔",
          "text": "「还有什么没玩的？」"
        },
        {
          "speaker": "{{player}}",
          "text": "「好多呢。这里有碰碰车，那边还有个激流勇进……」"
        },
        {
          "speaker": "何源桓",
          "text": "「鬼屋！鬼屋在哪儿啊？」"
        },
        {
          "speaker": "旁白",
          "text": "何源桓从早上进园开始，就已经念叨了不下五次鬼屋了。"
        },
        {
          "speaker": "乐步庭",
          "text": "「你胆子这么大啊？」"
        },
        {
          "speaker": "何源桓",
          "text": "「这有什么好怕的，都是人扮的。」"
        },
        {
          "speaker": "柯桔",
          "text": "「那等会儿你走第一个。」"
        },
        {
          "speaker": "何源桓",
          "text": "「行啊！」"
        },
        {
          "speaker": "何源桓",
          "text": "「我本来就想走第一个！」"
        },
        {
          "speaker": "旁白",
          "text": "……"
        },
        {
          "speaker": "旁白",
          "text": "十分钟后，你们站在了鬼屋门口。"
        },
        {
          "speaker": "旁白",
          "text": "厚重的黑色门帘后面，隐约传来了上一批游客此起彼伏的尖叫声。"
        },
        {
          "speaker": "旁白",
          "text": "方才还在同秦惟礼兴致勃勃地讨论着什么的何源桓，忽然安静了下来。"
        },
        {
          "speaker": "柯桔",
          "text": "「{{player}}，你要进去吗？」"
        },
        {
          "type": "choice",
          "prompt": "站在鬼屋门口，你决定——",
          "options": [
            {
              "text": "「我要跟哥哥一起走。」",
              "steps": [
                {
                  "speaker": "柯桔",
                  "text": "「好啊。」"
                },
                {
                  "speaker": "旁白",
                  "text": "哥哥将手里的矿泉水塞进背包，朝你伸出手。"
                },
                {
                  "speaker": "旁白",
                  "text": "你却绕到了他的身后，牢牢攥住了他的衣服。"
                },
                {
                  "speaker": "柯桔",
                  "text": "「你这样走路看得见吗？」"
                },
                {
                  "speaker": "{{player}}",
                  "text": "「我就是不想看见。」"
                },
                {
                  "speaker": "旁白",
                  "text": "哥哥笑了起来。"
                },
                {
                  "speaker": "柯桔",
                  "text": "「行，那等会儿上台阶的时候我告诉你。」"
                },
                {
                  "speaker": "旁白",
                  "text": "掀开门帘，眼前骤然暗了下来。",
              "scene": "鬼屋",
              "bgm": "haunted"
                },
                {
                  "speaker": "旁白",
                  "text": "待眼睛逐渐适应了昏暗的光线，你才勉强辨认出前方是一条狭长的走廊。"
                },
                {
                  "speaker": "旁白",
                  "text": "走廊两侧悬挂着几幅老旧的画像，头顶的灯泡时明时暗。"
                },
                {
                  "speaker": "旁白",
                  "text": "你们才往前走了几步，墙边的柜子里突然传来一阵剧烈的拍打声。"
                },
                {
                  "speaker": "何源桓",
                  "text": "「啊啊啊啊啊啊啊！！！」"
                },
                {
                  "speaker": "旁白",
                  "text": "伴随着一阵慌乱的脚步声，队伍的排列顺序发生了一些微妙的变化。"
                },
                {
                  "speaker": "秦惟礼",
                  "text": "「没事没事没事，假的……」"
                },
                {
                  "speaker": "何源桓",
                  "text": "「我知道是假的！」"
                },
                {
                  "speaker": "秦惟礼",
                  "text": "「那你松一点，我衣服……」"
                },
                {
                  "speaker": "旁白",
                  "text": "借着忽明忽暗的灯光，你看见秦惟礼身上的短袖已经被何源桓扯得露出了半边肩膀。"
                },
                {
                  "speaker": "旁白",
                  "text": "而秦惟礼本人，也没比他好到哪里去。"
                },
                {
                  "speaker": "旁白",
                  "text": "每当附近传来一点动静，他便要跟着何源桓一起哆嗦一下。"
                },
                {
                  "speaker": "旁白",
                  "text": "……"
                },
                {
                  "speaker": "柏笃",
                  "text": "「刚才那个柜子里面是空的吧？」"
                },
                {
                  "speaker": "明毓行",
                  "text": "「应该是，声音从后面传过来的。」"
                },
                {
                  "speaker": "柏笃",
                  "text": "「那个人怎么过去的？」"
                },
                {
                  "speaker": "明毓行",
                  "text": "「隔壁应该还有条道。」"
                },
                {
                  "speaker": "旁白",
                  "text": "两个人走走停停，时不时还要回头研究一番刚刚经过的布景。"
                },
                {
                  "speaker": "旁白",
                  "text": "走到一处拐角时，明毓行忽然停住了脚步。"
                },
                {
                  "speaker": "明毓行",
                  "text": "「这里面有个人。」"
                },
                {
                  "speaker": "乐步庭",
                  "text": "「哪儿呢？」"
                },
                {
                  "speaker": "旁白",
                  "text": "乐步庭探过头去。"
                },
                {
                  "speaker": "旁白",
                  "text": "几乎就在同时，一张惨白的脸从帘子后面探了出来。"
                },
                {
                  "speaker": "乐步庭",
                  "text": "「啊啊啊啊啊啊啊啊啊啊啊！！！！」"
                },
                {
                  "speaker": "戈故",
                  "text": "「我靠！！！」"
                },
                {
                  "speaker": "旁白",
                  "text": "戈故猛地往后退了一大步，径直撞进了段云远怀里。"
                },
                {
                  "speaker": "段云远",
                  "text": "「哈哈哈哈哈哈哈哈哈！」"
                },
                {
                  "speaker": "戈故",
                  "text": "「乐步庭你有病啊！你叫什么啊！」"
                },
                {
                  "speaker": "乐步庭",
                  "text": "「他突然就出来了啊！」"
                },
                {
                  "speaker": "戈故",
                  "text": "「我都没看见他！我让你吓死了！」"
                },
                {
                  "speaker": "旁白",
                  "text": "帘子后面，负责扮鬼的工作人员默默缩了回去。"
                },
                {
                  "speaker": "旁白",
                  "text": "你似乎还听见他笑了一声。"
                },
                {
                  "speaker": "旁白",
                  "text": "走到后半程，你已经渐渐习惯了周围的黑暗，偶尔也敢从哥哥身后探出脑袋看看。"
                },
                {
                  "speaker": "柯桔",
                  "text": "「前面有台阶啊。」"
                },
                {
                  "speaker": "{{player}}",
                  "text": "「嗯嗯。」"
                },
                {
                  "speaker": "柯桔",
                  "text": "「还有一级。」"
                },
                {
                  "speaker": "{{player}}",
                  "text": "「嗯。」"
                },
                {
                  "speaker": "柯桔",
                  "text": "「左边有个鬼。」"
                },
                {
                  "speaker": "{{player}}",
                  "text": "「嗯……啊？！」"
                },
                {
                  "speaker": "旁白",
                  "text": "哥哥笑着将你往右边带了带。"
                }
              ]
            },
            {
              "text": "「我要走最前面！」",
              "steps": [
                {
                  "speaker": "何源桓",
                  "text": "「好啊好啊！那我们俩走前面！」"
                },
                {
                  "speaker": "旁白",
                  "text": "何源桓立刻腾出了身边的位置。"
                },
                {
                  "speaker": "柯桔",
                  "text": "「你俩加起来有一个胆子吗？」"
                },
                {
                  "speaker": "{{player}}",
                  "text": "「哥哥，你要是害怕就跟在我后面。」"
                },
                {
                  "speaker": "柯桔",
                  "text": "「行啊，那我可就全靠你了。」"
                },
                {
                  "speaker": "旁白",
                  "text": "说完，哥哥还真就伸手揪住了你的衣服。"
                },
                {
                  "speaker": "{{player}}",
                  "text": "「……哥哥！」"
                },
                {
                  "speaker": "旁白",
                  "text": "掀开门帘，眼前骤然暗了下来。",
              "scene": "鬼屋",
              "bgm": "haunted"
                },
                {
                  "speaker": "旁白",
                  "text": "待眼睛逐渐适应了昏暗的光线，你才勉强辨认出前方是一条狭长的走廊。"
                },
                {
                  "speaker": "旁白",
                  "text": "走廊两侧悬挂着几幅老旧的画像，头顶的灯泡时明时暗。"
                },
                {
                  "speaker": "旁白",
                  "text": "你们才往前走了几步，墙边的柜子里突然传来一阵剧烈的拍打声。"
                },
                {
                  "speaker": "何源桓",
                  "text": "「啊啊啊啊啊啊啊！！！」"
                },
                {
                  "speaker": "旁白",
                  "text": "伴随着一阵慌乱的脚步声，队伍的排列顺序发生了一些微妙的变化。"
                },
                {
                  "speaker": "秦惟礼",
                  "text": "「没事没事没事，假的……」"
                },
                {
                  "speaker": "何源桓",
                  "text": "「我知道是假的！」"
                },
                {
                  "speaker": "秦惟礼",
                  "text": "「那你松一点，我衣服……」"
                },
                {
                  "speaker": "旁白",
                  "text": "借着忽明忽暗的灯光，你看见秦惟礼身上的短袖已经被何源桓扯得露出了半边肩膀。"
                },
                {
                  "speaker": "旁白",
                  "text": "而秦惟礼本人，也没比他好到哪里去。"
                },
                {
                  "speaker": "旁白",
                  "text": "每当附近传来一点动静，他便要跟着何源桓一起哆嗦一下。"
                },
                {
                  "speaker": "旁白",
                  "text": "……"
                },
                {
                  "speaker": "柏笃",
                  "text": "「刚才那个柜子里面是空的吧？」"
                },
                {
                  "speaker": "明毓行",
                  "text": "「应该是，声音从后面传过来的。」"
                },
                {
                  "speaker": "柏笃",
                  "text": "「那个人怎么过去的？」"
                },
                {
                  "speaker": "明毓行",
                  "text": "「隔壁应该还有条道。」"
                },
                {
                  "speaker": "旁白",
                  "text": "两个人走走停停，时不时还要回头研究一番刚刚经过的布景。"
                },
                {
                  "speaker": "旁白",
                  "text": "走到一处拐角时，明毓行忽然停住了脚步。"
                },
                {
                  "speaker": "明毓行",
                  "text": "「这里面有个人。」"
                },
                {
                  "speaker": "乐步庭",
                  "text": "「哪儿呢？」"
                },
                {
                  "speaker": "旁白",
                  "text": "乐步庭探过头去。"
                },
                {
                  "speaker": "旁白",
                  "text": "几乎就在同时，一张惨白的脸从帘子后面探了出来。"
                },
                {
                  "speaker": "乐步庭",
                  "text": "「啊啊啊啊啊啊啊啊啊啊啊！！！！」"
                },
                {
                  "speaker": "戈故",
                  "text": "「我靠！！！」"
                },
                {
                  "speaker": "旁白",
                  "text": "戈故猛地往后退了一大步，径直撞进了段云远怀里。"
                },
                {
                  "speaker": "段云远",
                  "text": "「哈哈哈哈哈哈哈哈哈！」"
                },
                {
                  "speaker": "戈故",
                  "text": "「乐步庭你有病啊！你叫什么啊！」"
                },
                {
                  "speaker": "乐步庭",
                  "text": "「他突然就出来了啊！」"
                },
                {
                  "speaker": "戈故",
                  "text": "「我都没看见他！我让你吓死了！」"
                },
                {
                  "speaker": "旁白",
                  "text": "帘子后面，负责扮鬼的工作人员默默缩了回去。"
                },
                {
                  "speaker": "旁白",
                  "text": "你似乎还听见他笑了一声。"
                },
                {
                  "speaker": "旁白",
                  "text": "自从何源桓临阵脱逃以后，你就不得不独自承担起了带路的重任。"
                },
                {
                  "speaker": "旁白",
                  "text": "好在哥哥始终跟在你身后。"
                },
                {
                  "speaker": "柯桔",
                  "text": "「哎，走慢点走慢点。」"
                },
                {
                  "speaker": "{{player}}",
                  "text": "「哥哥，你真的害怕吗？」"
                },
                {
                  "speaker": "柯桔",
                  "text": "「有一点啊。」"
                },
                {
                  "speaker": "旁白",
                  "text": "你有些意外，回过头去。"
                },
                {
                  "speaker": "旁白",
                  "text": "哥哥正低头笑眯眯地看着你，实在看不出有哪里害怕。"
                },
                {
                  "speaker": "{{player}}",
                  "text": "「……你又骗我。」"
                }
              ]
            },
            {
              "text": "「明毓行前辈，你在看什么呀？」",
              "steps": [
                {
                  "speaker": "旁白",
                  "text": "明毓行站在鬼屋入口处，正仰着头打量着什么。"
                },
                {
                  "speaker": "明毓行",
                  "text": "「我在看他这个门后面能不能藏个人。」"
                },
                {
                  "speaker": "{{player}}",
                  "text": "「能吗？」"
                },
                {
                  "speaker": "明毓行",
                  "text": "「能啊。」"
                },
                {
                  "speaker": "旁白",
                  "text": "他往旁边挪了两步，示意你从他的位置看过去。"
                },
                {
                  "speaker": "明毓行",
                  "text": "「你看，鞋都露出来了。」"
                },
                {
                  "speaker": "旁白",
                  "text": "你定睛一看。"
                },
                {
                  "speaker": "旁白",
                  "text": "还真有一双运动鞋。"
                },
                {
                  "speaker": "{{player}}",
                  "text": "「……我能跟你一起走吗？」"
                },
                {
                  "speaker": "明毓行",
                  "text": "「可以啊。」"
                },
                {
                  "speaker": "旁白",
                  "text": "掀开门帘，眼前骤然暗了下来。",
              "scene": "鬼屋",
              "bgm": "haunted"
                },
                {
                  "speaker": "旁白",
                  "text": "待眼睛逐渐适应了昏暗的光线，你才勉强辨认出前方是一条狭长的走廊。"
                },
                {
                  "speaker": "旁白",
                  "text": "走廊两侧悬挂着几幅老旧的画像，头顶的灯泡时明时暗。"
                },
                {
                  "speaker": "旁白",
                  "text": "你们才往前走了几步，墙边的柜子里突然传来一阵剧烈的拍打声。"
                },
                {
                  "speaker": "何源桓",
                  "text": "「啊啊啊啊啊啊啊！！！」"
                },
                {
                  "speaker": "旁白",
                  "text": "伴随着一阵慌乱的脚步声，队伍的排列顺序发生了一些微妙的变化。"
                },
                {
                  "speaker": "秦惟礼",
                  "text": "「没事没事没事，假的……」"
                },
                {
                  "speaker": "何源桓",
                  "text": "「我知道是假的！」"
                },
                {
                  "speaker": "秦惟礼",
                  "text": "「那你松一点，我衣服……」"
                },
                {
                  "speaker": "旁白",
                  "text": "借着忽明忽暗的灯光，你看见秦惟礼身上的短袖已经被何源桓扯得露出了半边肩膀。"
                },
                {
                  "speaker": "旁白",
                  "text": "而秦惟礼本人，也没比他好到哪里去。"
                },
                {
                  "speaker": "旁白",
                  "text": "每当附近传来一点动静，他便要跟着何源桓一起哆嗦一下。"
                },
                {
                  "speaker": "旁白",
                  "text": "……"
                },
                {
                  "speaker": "柏笃",
                  "text": "「刚才那个柜子里面是空的吧？」"
                },
                {
                  "speaker": "明毓行",
                  "text": "「应该是，声音从后面传过来的。」"
                },
                {
                  "speaker": "柏笃",
                  "text": "「那个人怎么过去的？」"
                },
                {
                  "speaker": "明毓行",
                  "text": "「隔壁应该还有条道。」"
                },
                {
                  "speaker": "旁白",
                  "text": "两个人走走停停，时不时还要回头研究一番刚刚经过的布景。"
                },
                {
                  "speaker": "旁白",
                  "text": "走到一处拐角时，明毓行忽然停住了脚步。"
                },
                {
                  "speaker": "明毓行",
                  "text": "「这里面有个人。」"
                },
                {
                  "speaker": "乐步庭",
                  "text": "「哪儿呢？」"
                },
                {
                  "speaker": "旁白",
                  "text": "乐步庭探过头去。"
                },
                {
                  "speaker": "旁白",
                  "text": "几乎就在同时，一张惨白的脸从帘子后面探了出来。"
                },
                {
                  "speaker": "乐步庭",
                  "text": "「啊啊啊啊啊啊啊啊啊啊啊！！！！」"
                },
                {
                  "speaker": "戈故",
                  "text": "「我靠！！！」"
                },
                {
                  "speaker": "旁白",
                  "text": "戈故猛地往后退了一大步，径直撞进了段云远怀里。"
                },
                {
                  "speaker": "段云远",
                  "text": "「哈哈哈哈哈哈哈哈哈！」"
                },
                {
                  "speaker": "戈故",
                  "text": "「乐步庭你有病啊！你叫什么啊！」"
                },
                {
                  "speaker": "乐步庭",
                  "text": "「他突然就出来了啊！」"
                },
                {
                  "speaker": "戈故",
                  "text": "「我都没看见他！我让你吓死了！」"
                },
                {
                  "speaker": "旁白",
                  "text": "帘子后面，负责扮鬼的工作人员默默缩了回去。"
                },
                {
                  "speaker": "旁白",
                  "text": "你似乎还听见他笑了一声。"
                },
                {
                  "speaker": "旁白",
                  "text": "托明毓行的福，后半程你们又陆续找到了三位藏在暗处的工作人员。"
                },
                {
                  "speaker": "旁白",
                  "text": "其中一位甚至还未来得及从棺材里坐起来，便被明毓行发现了。"
                },
                {
                  "speaker": "明毓行",
                  "text": "「这个盖子刚才动了一下。」"
                },
                {
                  "speaker": "旁白",
                  "text": "你和柏笃一左一右地站在棺材旁边，等着他出来。"
                },
                {
                  "speaker": "旁白",
                  "text": "……"
                },
                {
                  "speaker": "旁白",
                  "text": "等了好一会儿，里面都没有动静。"
                },
                {
                  "speaker": "柏笃",
                  "text": "「我们走吧。」"
                },
                {
                  "speaker": "明毓行",
                  "text": "「嗯，他可能有点不好意思。」"
                }
              ]
            },
            {
              "text": "「我还是在外面等你们吧。」",
              "steps": [
                {
                  "speaker": "柯桔",
                  "text": "「不想进去啊？」"
                },
                {
                  "speaker": "{{player}}",
                  "text": "「嗯。」"
                },
                {
                  "speaker": "齐延煜",
                  "text": "「那正好，我也不进了。」"
                },
                {
                  "speaker": "柯桔",
                  "text": "「你也怕啊？」"
                },
                {
                  "speaker": "齐延煜",
                  "text": "「懒得走。」"
                },
                {
                  "speaker": "旁白",
                  "text": "齐延煜指了指不远处树荫下的长椅。"
                },
                {
                  "speaker": "齐延煜",
                  "text": "「我跟你妹妹在那儿等你们。」"
                },
                {
                  "speaker": "柯桔",
                  "text": "「行，那我包也给你了。」"
                },
                {
                  "speaker": "旁白",
                  "text": "哥哥十分顺手地将背包卸了下来。"
                },
                {
                  "speaker": "旁白",
                  "text": "见状，其他人也纷纷效仿。"
                },
                {
                  "speaker": "旁白",
                  "text": "不到半分钟，你和齐延煜便拥有了七八个大大小小的背包。"
                },
                {
                  "speaker": "旁白",
                  "text": "你和齐延煜坐在树荫下，一人一根冰棍。",
                  "cgLong": "CG与纪念/鬼屋分镜_长发_4.webp",
                  "cgShort": "CG与纪念/鬼屋分镜_短发_4.webp"
                },
                {
                  "speaker": "旁白",
                  "text": "偶尔有游客从鬼屋出口处跑出来，惊魂未定地向同伴抱怨里面的某处机关。",
                  "cgLong": "CG与纪念/鬼屋分镜_长发_2.webp",
                  "cgShort": "CG与纪念/鬼屋分镜_短发_2.webp"
                },
                {
                  "speaker": "旁白",
                  "text": "你越听越庆幸自己方才的决定。"
                },
                {
                  "speaker": "{{player}}",
                  "text": "「齐老板，你以前进过鬼屋吗？」"
                },
                {
                  "speaker": "齐延煜",
                  "text": "「进过。」"
                },
                {
                  "speaker": "{{player}}",
                  "text": "「好玩吗？」"
                },
                {
                  "speaker": "齐延煜",
                  "text": "「一般。」"
                },
                {
                  "speaker": "旁白",
                  "text": "你低下头，继续吃手里的冰棍。"
                },
                {
                  "speaker": "旁白",
                  "text": "过了一会儿，鬼屋里忽然传来一声格外凄厉的惨叫。",
                  "cgLong": "CG与纪念/鬼屋分镜_长发_3.webp",
                  "cgShort": "CG与纪念/鬼屋分镜_短发_3.webp"
                },
                {
                  "speaker": "{{player}}",
                  "text": "「……」"
                },
                {
                  "speaker": "齐延煜",
                  "text": "「乐步庭。」"
                },
                {
                  "speaker": "{{player}}",
                  "text": "「我也觉得。」"
                },
                {
                  "speaker": "旁白",
                  "text": "齐延煜低头笑了起来。"
                }
              ]
            }
          ]
        },
        {
          "speaker": "旁白",
          "text": "十几分钟后，大家重新聚集在了鬼屋出口。",
          "scene": "游乐园",
          "bgm": "parkDay",
          "cgClear": true
        },
        {
          "speaker": "旁白",
          "text": "最先出来的是秦惟礼和何源桓。",
          "cgLong": "CG与纪念/鬼屋分镜_长发_1.webp",
          "cgShort": "CG与纪念/鬼屋分镜_短发_1.webp"
        },
        {
          "speaker": "旁白",
          "text": "两个人站在阳光底下，头发乱糟糟的，脸上还挂着劫后余生般的笑容。"
        },
        {
          "speaker": "柯桔",
          "text": "「怎么样啊何源桓？好玩吗？」"
        },
        {
          "speaker": "何源桓",
          "text": "「挺好玩的啊！」"
        },
        {
          "speaker": "柯桔",
          "text": "「那再去一次？」"
        },
        {
          "speaker": "何源桓",
          "text": "「……」"
        },
        {
          "speaker": "秦惟礼",
          "text": "「哈哈哈哈哈哈哈哈。」",
          "cgClear": true
        },
        {
          "speaker": "旁白",
          "text": "何源桓低头整理了一下衣服，若无其事地走到了园区地图前。"
        },
        {
          "speaker": "何源桓",
          "text": "「我看看啊，咱们下午还有什么没玩的……」"
        },
        {
          "speaker": "旁白",
          "text": "下午途经一家纪念品商店，大家进去吹了会儿空调。",
          "scene": "纪念品商店"
        },
        {
          "speaker": "旁白",
          "text": "店里摆满了各式各样的毛绒玩具和动物发箍。"
        },
        {
          "speaker": "旁白",
          "text": "乐步庭不知道从哪里找来了一对粉红色的兔耳朵，趁段云远不注意，悄悄往他脑袋上一戴。"
        },
        {
          "speaker": "旁白",
          "text": "段云远甚至没有伸手去摘，顶着两只兔耳朵继续挑选手里的钥匙扣。"
        },
        {
          "speaker": "旁白",
          "text": "倒是一旁的乐步庭忙着掏出手机，连拍了好几张照片。",
          "sfx": "shutter"
        },
        {
          "speaker": "柯桔",
          "text": "「{{player}}，过来一下。」"
        },
        {
          "speaker": "旁白",
          "text": "你刚一回头，脑袋上便多了点什么。"
        },
        {
          "speaker": "旁白",
          "text": "哥哥扶着你的肩膀，将你转向试衣镜。"
        },
        {
          "speaker": "旁白",
          "text": "镜子里的你，头顶多了一对毛茸茸的雪豹耳朵。",
          "cgLong": "CG与纪念/长发妹妹，镜中雪豹耳兄妹.webp",
          "cgShort": "CG与纪念/短发妹妹，雪豹耳兄妹镜中微笑.webp"
        },
        {
          "speaker": "柯桔",
          "text": "「怎么样？」"
        },
        {
          "speaker": "旁白",
          "text": "哥哥弯下腰，将脑袋凑到你旁边，对着镜子比了比。"
        },
        {
          "speaker": "柯桔",
          "text": "「像不像？」"
        },
        {
          "type": "choice",
          "prompt": "看着镜子里并排的两颗脑袋，你笑着说——",
          "options": [
            {
              "text": "「像！一看就是亲兄妹！」",
              "steps": [
                {
                  "speaker": "柯桔",
                  "text": "「我也觉得。」"
                },
                {
                  "speaker": "旁白",
                  "text": "哥哥满意地拿出手机。"
                },
                {
                  "speaker": "柯桔",
                  "text": "「来，拍一张给妈妈看看。」",
                  "sfx": "shutter"
                }
              ]
            },
            {
              "text": "「还是哥哥的比较好摸。」",
              "steps": [
                {
                  "speaker": "旁白",
                  "text": "你伸手捏了捏发箍上的耳朵，又顺手摸了摸哥哥的。"
                },
                {
                  "speaker": "柯桔",
                  "text": "「那当然了，我这个又不是假的。」"
                },
                {
                  "speaker": "旁白",
                  "text": "哥哥稍稍低了低头，方便你再摸两下。"
                }
              ]
            },
            {
              "text": "给哥哥也挑一个发箍。",
              "steps": [
                {
                  "speaker": "旁白",
                  "text": "你从货架上取下一对粉红色的兔耳朵。"
                },
                {
                  "speaker": "柯桔",
                  "text": "「我不要这个啊。」"
                },
                {
                  "speaker": "{{player}}",
                  "text": "「就戴一下嘛！」"
                },
                {
                  "speaker": "旁白",
                  "text": "……"
                },
                {
                  "speaker": "旁白",
                  "text": "半分钟后，镜子里出现了一只长着四只耳朵的雪豹。"
                }
              ]
            }
          ]
        },
        {
          "speaker": "旁白",
          "text": "傍晚时分，你们终于排到了今天的最后一个项目。",
          "scene": "游乐园",
          "bgm": "ferris",
          "cgClear": true
        },
        {
          "speaker": "旁白",
          "text": "摩天轮。"
        },
        {
          "speaker": "旁白",
          "text": "何源桓、秦惟礼、柏笃和于者辽挤进了前一节座舱，你和哥哥紧随其后。"
        },
        {
          "speaker": "旁白",
          "text": "随着座舱缓缓升高，园区里喧闹的音乐声渐渐远了。"
        },
        {
          "speaker": "旁白",
          "text": "远处的天空被晚霞染成了漂亮的橘粉色，游乐园里的彩灯也陆陆续续亮了起来。"
        },
        {
          "speaker": "旁白",
          "text": "你趴在窗边，兴致勃勃地寻找着白天玩过的项目。"
        },
        {
          "speaker": "{{player}}",
          "text": "「哥哥，你看！那个是鬼屋！」"
        },
        {
          "speaker": "柯桔",
          "text": "「嗯，看见了。」"
        },
        {
          "speaker": "{{player}}",
          "text": "「原来这么小啊。」"
        },
        {
          "speaker": "旁白",
          "text": "你又指给哥哥看早上坐过的过山车、买冰淇淋的小摊，以及刚刚逛过的纪念品商店。"
        },
        {
          "speaker": "旁白",
          "text": "哥哥坐在你对面，时不时应上两声。"
        },
        {
          "speaker": "旁白",
          "text": "直到你发现，他不知什么时候已经举起了手机。"
        },
        {
          "speaker": "{{player}}",
          "text": "「你拍我干吗？」"
        },
        {
          "speaker": "柯桔",
          "text": "「妈妈让我多拍几张你的照片。」"
        },
        {
          "speaker": "{{player}}",
          "text": "「那你等一下，我戴上刚刚买的耳朵！」"
        },
        {
          "speaker": "旁白",
          "text": "你赶紧从购物袋里翻出那对雪豹耳朵，重新戴好。"
        },
        {
          "speaker": "旁白",
          "text": "就在哥哥准备按下快门的时候，前方的座舱里忽然贴上来一张熟悉的脸。",
          "cg": "CG与纪念/夕阳摩天轮里的挥手少年.webp"
        },
        {
          "speaker": "旁白",
          "text": "是何源桓。"
        },
        {
          "speaker": "旁白",
          "text": "他双手拢在脸侧，整张脸几乎贴在了玻璃上，正努力朝你们这边张望。"
        },
        {
          "speaker": "旁白",
          "text": "随后，旁边又陆陆续续冒出了三颗脑袋。"
        },
        {
          "speaker": "{{player}}",
          "text": "「哈哈哈哈哈哈哥哥你快看！」"
        },
        {
          "speaker": "旁白",
          "text": "你一边笑，一边使劲朝他们挥手。"
        },
        {
          "speaker": "旁白",
          "text": "哥哥就在这个时候按下了快门。",
          "sfx": "shutter"
        }
      ]
    }
  ];

  // ==================== 八之四、秋日限定剧情 · 2019秋日橘园 ====================
  const AUTUMN_SPECIAL_EVENTS = [
    {
      "id": "autumn_2019_orange_orchard",
      "title": "2019年秋 · 秋日橘园",
      "scene": "秋日蜜橘果园",
      "badge": "🍊 秋日限定",
      "bgm": "autumnOrchard",
      "setFlag": "autumn_2019_orange_done",
      "steps": [
        {
          "speaker": "旁白",
          "text": "下午的围棋推广活动结束后，正赶上当地的蜜橘成熟，主办方便热情地邀请大家去附近的果园里摘橘子。"
        },
        {
          "speaker": "旁白",
          "text": "听说摘下来的橘子可以带回家，你和哥哥一人拿了一只竹篮，打算给爸爸妈妈也带一些回去。"
        },
        {
          "speaker": "旁白",
          "text": "哥哥慢悠悠地跟在你身后，时不时从你的篮子里挑走几只品相不错的橘子，放进自己的篮子里。"
        },
        {
          "speaker": "旁白",
          "text": "直到第三次伸手，才被你当场抓获。"
        },
        {
          "speaker": "{{player}}",
          "text": "「哥哥自己不会摘吗？」"
        },
        {
          "speaker": "柯桔",
          "text": "「反正最后不都带回咱们家吗？」"
        },
        {
          "speaker": "旁白",
          "text": "……好像也是。"
        },
        {
          "speaker": "旁白",
          "text": "你暂且放过了他。"
        },
        {
          "speaker": "旁白",
          "text": "沿着果树间的小径往里走，没过多久，你又相中了一只格外漂亮的橘子。"
        },
        {
          "speaker": "旁白",
          "text": "你摘下来，三两下剥了皮，掰下一瓣递给哥哥。"
        },
        {
          "speaker": "{{player}}",
          "text": "「哥哥，尝尝这个。」"
        },
        {
          "speaker": "旁白",
          "text": "哥哥接过去吃了。"
        },
        {
          "speaker": "{{player}}",
          "text": "「甜吗？」"
        },
        {
          "speaker": "柯桔",
          "text": "「嗯，挺甜的。」"
        },
        {
          "speaker": "旁白",
          "text": "于是你放心地往嘴里塞了两瓣。"
        },
        {
          "speaker": "旁白",
          "text": "……"
        },
        {
          "speaker": "{{player}}",
          "text": "「柯桔！！！」"
        },
        {
          "speaker": "旁白",
          "text": "几步开外，哥哥已经笑得蹲了下去。"
        },
        {
          "speaker": "{{player}}",
          "text": "「你怎么这样啊！我自己都舍不得吃，先给你吃的！」"
        },
        {
          "speaker": "柯桔",
          "text": "「哈哈哈哈哈……我错了，我错了。」"
        },
        {
          "speaker": "旁白",
          "text": "你酸得直跺脚，恨不得把手里剩下的大半个橘子全塞进他的嘴里。",
          "cgLong": "CG与纪念/橘子分镜_长发_1.webp",
          "cgShort": "CG与纪念/橘子分镜_短发_1.webp"
        },
        {
          "speaker": "旁白",
          "text": "恰好此时，何源桓提着竹篮从旁边经过。"
        },
        {
          "speaker": "{{player}}",
          "text": "「何源桓！」"
        },
        {
          "speaker": "何源桓",
          "text": "「嗯？」"
        },
        {
          "speaker": "{{player}}",
          "text": "「吃橘子吗？」"
        },
        {
          "speaker": "旁白",
          "text": "哥哥闻言，颇为惊奇地抬头看了你一眼。"
        },
        {
          "speaker": "何源桓",
          "text": "「好啊。」"
        },
        {
          "speaker": "旁白",
          "text": "他毫无防备地接过了你递来的几瓣橘子，甚至还十分客气地同你道了声谢。"
        },
        {
          "speaker": "旁白",
          "text": "你多少有些愧疚。"
        },
        {
          "speaker": "旁白",
          "text": "尤其是在看见他一口气往嘴里塞了三瓣的时候。"
        },
        {
          "speaker": "旁白",
          "text": "……"
        },
        {
          "speaker": "旁白",
          "text": "何源桓闭着眼睛，仰着头，半天没说话。",
          "cgLong": "CG与纪念/橘子分镜_长发_2.webp",
          "cgShort": "CG与纪念/橘子分镜_短发_2.webp"
        },
        {
          "speaker": "{{player}}",
          "text": "「……要不要喝点水呀？」"
        },
        {
          "speaker": "旁白",
          "text": "他摆了摆手。"
        },
        {
          "speaker": "旁白",
          "text": "又过了一会儿，才朝你伸出手来。"
        },
        {
          "speaker": "何源桓",
          "text": "「剩下的给我。」"
        },
        {
          "speaker": "{{player}}",
          "text": "「啊？」"
        },
        {
          "speaker": "旁白",
          "text": "你稀里糊涂地把剩下的橘子交了出去。"
        },
        {
          "speaker": "何源桓",
          "text": "「秦惟礼——！你在哪呢？」"
        },
        {
          "speaker": "旁白",
          "text": "……忽然就一点也不愧疚了呢。"
        },
        {
          "speaker": "旁白",
          "text": "你赶紧提起竹篮跟了上去。"
        },
        {
          "speaker": "旁白",
          "text": "哥哥走得比你还快。"
        },
        {
          "speaker": "旁白",
          "text": "找到秦惟礼的时候，他正踮着脚，伸手去够枝头的一只橘子。"
        },
        {
          "speaker": "何源桓",
          "text": "「秦惟礼，来来来，给你吃个橘子。」"
        },
        {
          "speaker": "旁白",
          "text": "秦惟礼回过头来。"
        },
        {
          "speaker": "秦惟礼",
          "text": "「我这有啊。」"
        },
        {
          "speaker": "何源桓",
          "text": "「你尝尝这个。」"
        },
        {
          "speaker": "旁白",
          "text": "秦惟礼倒也没多想，顺手将刚摘下来的橘子放进竹篮里，接过了何源桓递来的那几瓣。"
        },
        {
          "speaker": "秦惟礼",
          "text": "「哪棵树上摘的？」"
        },
        {
          "speaker": "何源桓",
          "text": "「啊？」"
        },
        {
          "speaker": "秦惟礼",
          "text": "「好吃的话我也去摘几个。」"
        },
        {
          "speaker": "旁白",
          "text": "何源桓转头看向了你。"
        },
        {
          "speaker": "{{player}}",
          "text": "「……前面一点，我待会儿带你过去。」"
        },
        {
          "speaker": "秦惟礼",
          "text": "「好啊。」"
        },
        {
          "speaker": "旁白",
          "text": "你有些心虚地往哥哥身边挪了挪。"
        },
        {
          "speaker": "旁白",
          "text": "何源桓则干脆蹲了下来，低头在自己的竹篮里翻来翻去。"
        },
        {
          "speaker": "秦惟礼",
          "text": "「甜吗？」"
        },
        {
          "speaker": "何源桓",
          "text": "「我刚刚一口气吃了三瓣。」"
        },
        {
          "speaker": "秦惟礼",
          "text": "「哦。」"
        },
        {
          "speaker": "旁白",
          "text": "你赶紧抿紧了嘴。"
        },
        {
          "speaker": "旁白",
          "text": "好在秦惟礼并没有像何源桓那样，一口气把三瓣橘子全塞进嘴里。"
        },
        {
          "speaker": "旁白",
          "text": "他只吃了一瓣。"
        },
        {
          "speaker": "旁白",
          "text": "饶是如此，刚咬下去的那一瞬间，整张脸也还是皱了起来。"
        },
        {
          "speaker": "秦惟礼",
          "text": "「……好酸啊。」"
        },
        {
          "speaker": "旁白",
          "text": "何源桓终于憋不住了，蹲在地上笑得直往后仰。",
          "cgLong": "CG与纪念/橘子分镜_长发_3.webp",
          "cgShort": "CG与纪念/橘子分镜_短发_3.webp"
        },
        {
          "speaker": "旁白",
          "text": "你好心地伸手扶了他一把。"
        },
        {
          "speaker": "旁白",
          "text": "秦惟礼好不容易才将那瓣橘子咽了下去，低头看向何源桓。"
        },
        {
          "speaker": "秦惟礼",
          "text": "「你还吃了三瓣？」"
        },
        {
          "speaker": "何源桓",
          "text": "「哈哈哈哈哈哈哈对啊！」"
        },
        {
          "speaker": "秦惟礼",
          "text": "「那是挺厉害的。」"
        },
        {
          "speaker": "旁白",
          "text": "这下连哥哥也笑出了声。"
        },
        {
          "speaker": "旁白",
          "text": "秦惟礼抬头看了看你，又看了看哥哥，似乎终于明白了你们两个为什么会出现在这里。"
        },
        {
          "speaker": "旁白",
          "text": "他低头看了看手里剩下的两瓣橘子。"
        },
        {
          "speaker": "旁白",
          "text": "片刻之后，忽然抬起头来，四处张望了一番。"
        },
        {
          "speaker": "秦惟礼",
          "text": "「柏笃！」"
        },
        {
          "speaker": "柏笃",
          "text": "「哎。」"
        },
        {
          "speaker": "旁白",
          "text": "声音从你身后传来。"
        },
        {
          "speaker": "旁白",
          "text": "你和哥哥吓了一跳，齐齐回过头去。"
        },
        {
          "speaker": "旁白",
          "text": "只见柏笃提着竹篮，正从哥哥的肩膀后面探出半个脑袋来。"
        },
        {
          "speaker": "柯桔",
          "text": "「……你什么时候来的？」"
        },
        {
          "speaker": "柏笃",
          "text": "「我跟你们一起过来的啊。」"
        },
        {
          "speaker": "{{player}}",
          "text": "「啊？」"
        },
        {
          "speaker": "柏笃",
          "text": "「你们不是要过来看秦惟礼吃酸橘子的吗？」"
        },
        {
          "speaker": "旁白",
          "text": "秦惟礼默默地把伸出去的手收了回去。"
        },
        {
          "speaker": "旁白",
          "text": "柏笃倒是主动从你们身后走了出来。"
        },
        {
          "speaker": "柏笃",
          "text": "「给我尝尝。」"
        },
        {
          "speaker": "秦惟礼",
          "text": "「算了吧，真的很酸。」"
        },
        {
          "speaker": "柏笃",
          "text": "「没事，我还挺喜欢吃酸的。」"
        },
        {
          "speaker": "旁白",
          "text": "秦惟礼这才分了一瓣给他。"
        },
        {
          "speaker": "旁白",
          "text": "柏笃接过去吃了。"
        },
        {
          "speaker": "旁白",
          "text": "这一次，连何源桓都不笑了。"
        },
        {
          "speaker": "旁白",
          "text": "四个人齐刷刷地看着他。",
          "cgLong": "CG与纪念/橘子分镜_长发_4.webp",
          "cgShort": "CG与纪念/橘子分镜_短发_4.webp"
        },
        {
          "speaker": "旁白",
          "text": "过了一会儿。"
        },
        {
          "speaker": "柏笃",
          "text": "「……剩下那瓣你扔了吧。」"
        },
        {
          "speaker": "旁白",
          "text": "临近集合的时候，你总算摘满了两只竹篮。",
          "cgClear": true
        },
        {
          "speaker": "旁白",
          "text": "哥哥早早就把自己那篮橘子送回了车上，也不知道又跑到哪里去了。"
        },
        {
          "speaker": "旁白",
          "text": "等他再回来找你的时候，手里倒是多了大半个剥好的橘子。"
        },
        {
          "speaker": "柯桔",
          "text": "「给你。」"
        },
        {
          "speaker": "旁白",
          "text": "你警惕地看了他一眼。"
        },
        {
          "speaker": "{{player}}",
          "text": "「不要。」"
        },
        {
          "speaker": "柯桔",
          "text": "「这回真是甜的。」"
        },
        {
          "speaker": "{{player}}",
          "text": "「不信。」"
        },
        {
          "speaker": "柯桔",
          "text": "「我刚刚都吃了好几瓣了。」"
        },
        {
          "speaker": "{{player}}",
          "text": "「你刚才也吃了。」"
        },
        {
          "speaker": "旁白",
          "text": "哥哥没忍住，又笑了起来。"
        },
        {
          "speaker": "柯桔",
          "text": "「哎呀，这个真不骗你。我特意给你挑的，尝尝嘛。」"
        },
        {
          "speaker": "旁白",
          "text": "你将信将疑地接了过来，掰下一瓣尝了尝。"
        },
        {
          "speaker": "旁白",
          "text": "唔。"
        },
        {
          "speaker": "旁白",
          "text": "确实很甜。"
        },
        {
          "speaker": "柯桔",
          "text": "「怎么样？没骗你吧？」"
        },
        {
          "speaker": "旁白",
          "text": "你满意地点了点头，随即十分自然地将手里的两只竹篮交给了哥哥，腾出手来安安心心地吃橘子。",
          "cgLong": "CG与纪念/长发妹妹橘子cg.webp",
          "cgShort": "CG与纪念/短发妹妹橘子cg.webp"
        },
        {
          "speaker": "柯桔",
          "text": "「诶，怎么两篮都给我了？」"
        },
        {
          "speaker": "{{player}}",
          "text": "「反正最后不都带回咱们家吗？」"
        },
        {
          "speaker": "柯桔",
          "text": "「……」"
        },
        {
          "speaker": "旁白",
          "text": "你心满意足地吃着橘子，走在了前面。"
        }
      ]
    },
    {
      "id": "autumn_2018_ten_seconds",
      "title": "2020年秋 · 十秒钟",
      "scene": "初秋湖滨公园",
      "badge": "🍂 秋日限定",
      "bgm": "tenSeconds",
      "setFlag": "autumn_2018_ten_seconds_done",
      "memorialPopups": [
        {
          "id": "memorial_2018_ten_seconds",
          "rarity": "ssr",
          "badge": "📸 获得纪念品 · 五人合照",
          "title": "获得纪念品 · 五人合照",
          "name": "五人合照",
          "fileLong": "CG与纪念/红缎带长发女孩的湖畔五人合照-2.webp",
          "fileShort": "CG与纪念/湖畔五人合照短发妹妹.webp",
          "text": "为了拍好这张照片，五个人足足花了十分钟。\n\n至今仍有人坚称，拍摄第一张照片时留给他的时间绝对没有十秒钟。",
          "btnText": "✨ 收进棋路珍藏相册"
        }
      ],
      "steps": [
        { "speaker": "旁白", "text": "比赛结束后的第二天，距离返程还有大半天的时间。" },
        { "speaker": "旁白", "text": "听酒店的工作人员说，附近有一座风景很不错的湖滨公园，步行过去只需要十来分钟。" },
        { "speaker": "旁白", "text": "于是在吃过早饭以后，你便拉着哥哥出了门。" },
        { "speaker": "旁白", "text": "临出门前，又在酒店大堂里碰上了同样闲着没事干的何源桓、陶令胤和秦惟礼。" },
        { "speaker": "旁白", "text": "原本的两人散步，就这样变成了五人出游。" },
        { "speaker": "旁白", "text": "初秋的天气正适合出门游玩。" },
        { "speaker": "旁白", "text": "湖畔的银杏树已经有些泛黄，偶尔有风吹过，便有几片叶子打着旋儿落在脚边。" },
        { "speaker": "旁白", "text": "一路上，你举着手机拍了不少照片。" },
        { "speaker": "旁白", "text": "有坐在长椅上晒太阳的哥哥，有趴在栏杆上看别人钓鱼的秦惟礼，还有不知道从哪里捡了根树枝，非要同陶令胤比划两下的何源桓。" },
        { "speaker": "旁白", "text": "走到湖边的一片草坪时，你正低头翻看着相册里的照片，忽然想起了一件事。" },
        { "speaker": "{{player}}", "text": "「我们几个是不是还没有一起拍过照啊？」" },
        { "speaker": "何源桓", "text": "「有吧？」" },
        { "speaker": "秦惟礼", "text": "「上次在清淮的时候不是拍过吗？」" },
        { "speaker": "陶令胤", "text": "「清淮那次我没去啊。」" },
        { "speaker": "秦惟礼", "text": "「哦，对。」" },
        { "speaker": "{{player}}", "text": "「那我们今天拍一张吧！」" },
        { "speaker": "旁白", "text": "恰好身后的湖面上波光粼粼，远处还有几艘白色的小船，倒是个很适合拍照的地方。" },
        { "speaker": "旁白", "text": "只是附近除了你们几个，连个散步的路人都没有。" },
        { "speaker": "柯桔", "text": "「自拍呗。」" },
        { "speaker": "旁白", "text": "哥哥接过你的手机，试着将手臂伸到了最长。" },
        { "speaker": "旁白", "text": "你们四个十分配合地将脑袋凑了过去。" },
        { "speaker": "陶令胤", "text": "「拍得到吗？」" },
        { "speaker": "柯桔", "text": "「拍得到。」" },
        { "speaker": "陶令胤", "text": "「那我怎么看不见我自己？」" },
        { "speaker": "柯桔", "text": "「你往左边来一点。」" },
        { "speaker": "秦惟礼", "text": "「……那我没了。」" },
        { "speaker": "旁白", "text": "折腾了半天，最终还是何源桓在不远处找到了一块高度合适的石头。" },
        { "speaker": "旁白", "text": "他将手机架在上面，又捡来几块小石子调整了一下角度，打开了十秒定时拍摄。" },
        { "speaker": "何源桓", "text": "「可以了可以了，你们往后退一点。」" },
        { "speaker": "何源桓", "text": "「再往后一点。」" },
        { "speaker": "{{player}}", "text": "「这里吗？」" },
        { "speaker": "何源桓", "text": "「对对对，就这儿！」" },
        { "speaker": "旁白", "text": "第一次拍摄，十分顺利地失败了。" },
        { "speaker": "旁白", "text": "何源桓按下快门以后，还特意在原地确认了一下倒计时有没有开始。" },
        { "speaker": "旁白", "text": "等他跑到你们身边的时候，照片已经拍完了。" },
        { "speaker": "旁白", "text": "画面最右边留下了他半个模糊的背影。", "cgLong": "CG与纪念/湖畔分镜_长发_1.webp", "cgShort": "CG与纪念/湖畔分镜_短发_1.webp" },
        { "speaker": "旁白", "text": "第二张倒是五个人都到齐了。" },
        { "speaker": "旁白", "text": "可惜陶令胤闭了眼睛。" },
        { "speaker": "陶令胤", "text": "「再拍一张再拍一张。」" },
        { "speaker": "旁白", "text": "第三张，湖面上忽然刮来一阵风，将你的头发吹了满脸。" },
        { "speaker": "旁白", "text": "第四张，风干脆将你的帽子也一并吹走了。" },
        { "speaker": "旁白", "text": "照片里，你正伸着手试图挽留那顶已经飞出去的帽子，哥哥则背对着镜头，弯腰替你捡帽子去了。", "cgLong": "CG与纪念/湖畔分镜_长发_2.webp", "cgShort": "CG与纪念/湖畔分镜_短发_2.webp" },
        { "speaker": "旁白", "text": "至于第五张……" },
        { "speaker": "秦惟礼", "text": "「等一下，手机是不是在往下滑啊？」" },
        { "speaker": "旁白", "text": "话音刚落，秦惟礼便赶紧跑了过去。" },
        { "speaker": "旁白", "text": "幸好，手机保住了。" },
        { "speaker": "旁白", "text": "与此同时，你的相册里也多了一张秦惟礼神情略显惊慌的大头照。", "cgLong": "CG与纪念/湖畔分镜_长发_3.webp", "cgShort": "CG与纪念/湖畔分镜_短发_3.webp" },
        { "speaker": "旁白", "text": "……" },
        { "speaker": "{{player}}", "text": "「哈哈哈哈哈哈哈哈！」" },
        { "speaker": "秦惟礼", "text": "「这张能不能删了啊？」" },
        { "speaker": "{{player}}", "text": "「等一下，让我再看一眼。」" },
        { "speaker": "秦惟礼", "text": "「你都看半天了……」" },
        { "speaker": "旁白", "text": "不知不觉间，光是为了拍一张合照，你们便已经在这片草坪上耽搁了将近十分钟。", "cgClear": true },
        { "speaker": "旁白", "text": "哥哥甚至已经找了个地方坐了下来。" },
        { "speaker": "何源桓", "text": "「来来来，最后一张啊，最后一张。」" },
        { "speaker": "陶令胤", "text": "「你刚才也是这么说的。」" },
        { "speaker": "柯桔", "text": "「要不把前面那几张拼一拼算了。」" },
        { "speaker": "{{player}}", "text": "「不行！哥哥快起来！」" },
        { "speaker": "旁白", "text": "这一次，秦惟礼特意将自己的背包放在了石头后面，替你们固定好手机。" },
        { "speaker": "旁白", "text": "你也摘下了帽子，老老实实地抱在怀里。" },
        { "speaker": "旁白", "text": "确认一切准备就绪以后，何源桓按下快门，随即以百米冲刺的速度朝你们跑了过来。" },
        { "speaker": "{{player}}", "text": "「慢点慢点！」" },
        { "speaker": "秦惟礼", "text": "「还有好几秒呢！」" },
        { "speaker": "旁白", "text": "眼看着何源桓直奔自己而来，秦惟礼下意识地往旁边让了半步。" },
        { "speaker": "旁白", "text": "偏偏何源桓也跟着往同一个方向挪了半步。" },
        { "speaker": "秦惟礼", "text": "「诶——」" },
        { "speaker": "旁白", "text": "两个人结结实实地撞在了一起。", "cgLong": "CG与纪念/湖畔分镜_长发_4.webp", "cgShort": "CG与纪念/湖畔分镜_短发_4.webp" },
        { "speaker": "旁白", "text": "站在旁边的你也跟着踉跄了一下，幸好哥哥眼疾手快地扶住了你。" },
        { "speaker": "陶令胤", "text": "「哈哈哈哈哈哈，何源桓你跑那么快干什么啊！」" },
        { "speaker": "何源桓", "text": "「我怕又没拍到我啊！」" },
        { "speaker": "柯桔", "text": "「这下肯定拍到了。」" },
        { "speaker": "旁白", "text": "也不知道是谁先笑出了声。" },
        { "speaker": "旁白", "text": "等到快门声终于响起的时候，你们五个人早已东倒西歪地挤作了一团。", "sfx": "shutter", "cgLong": "CG与纪念/红缎带长发女孩的湖畔五人合照-2.webp", "cgShort": "CG与纪念/湖畔五人合照短发妹妹.webp" },
        { "speaker": "旁白", "text": "……" },
        { "speaker": "旁白", "text": "你们围在手机前，检查着这次的拍摄成果。" },
        { "speaker": "旁白", "text": "照片里，何源桓的一只胳膊还搭在秦惟礼的肩膀上，秦惟礼的眼镜稍稍有些歪了。" },
        { "speaker": "旁白", "text": "陶令胤笑得弯下了腰，哥哥一只手扶着你的肩膀，正侧过头去看那两个撞在一起的人。" },
        { "speaker": "旁白", "text": "而你抱着自己的帽子，笑得连眼睛都睁不开了。" },
        { "speaker": "旁白", "text": "五个人里，竟然没有一个人在看镜头。" },
        { "speaker": "何源桓", "text": "「……再来一张？」" },
        { "speaker": "众人", "text": "「不来了！」" }
      ]
    },
    {
      "id": "sisyphus_2021_spring",
      "title": "2017年秋 · 永不覆灭的棋局",
      "scene": "柯家客厅",
      "badge": "⚫ 午后闲谈",
      "bgm": "sisyphus",
      "noReward": true,
      "setFlag": "sisyphus_2021_done",
      "steps": [
        { "speaker": "旁白", "text": "午后闲来无事，你和哥哥偶然聊起了大家的网名。" },
        { "speaker": "{{player}}", "text": "「感觉大家的网名好像都有些特殊的含义。」" },
        { "speaker": "柯桔", "text": "「比如呢？」" },
        { "speaker": "{{player}}", "text": "「比如戈故呀，没想到他会取这么一个名字。」" },
        { "speaker": "柯桔", "text": "「西西弗斯？」" },
        { "speaker": "{{player}}", "text": "「嗯。」" },
        { "speaker": "柯桔", "text": "「我倒觉得，拿来做围棋选手的网名，再合适不过了。」" },
        { "speaker": "{{player}}", "text": "「此话怎讲？」" },
        { "speaker": "柯桔", "text": "「西西弗斯的故事，你应该知道吧？」" },
        { "speaker": "旁白", "text": "因触怒众神而受到惩罚的西西弗斯，必须将一块巨石推上山顶。然而，每当他即将抵达山顶时，巨石便会重新滚落山脚。" },
        { "speaker": "{{player}}", "text": "「知道。」" },
        { "speaker": "柯桔", "text": "「那你有没有发现一件很有意思的事情？」" },
        { "speaker": "柯桔", "text": "「棋子和石头，在英文里恰好是同一个词。」" },
        { "speaker": "旁白", "text": "Stone。" },
        { "speaker": "旁白", "text": "你低头看向了指间那枚小小的棋子。" },
        { "speaker": "柯桔", "text": "「一盘棋下到最后，无论胜负，黑白两方都得将自己的棋子悉数收回。」" },
        { "speaker": "柯桔", "text": "「等到下一盘，还是要从第一手开始。」" },
        { "speaker": "柯桔", "text": "「周而复始，永无止境。」" },
        { "speaker": "柯桔", "text": "「怎么样？像不像？」" },
        { "speaker": "{{player}}", "text": "「可是哥哥，这样听起来，做棋手好像是件很悲哀的事情。」" },
        { "speaker": "旁白", "text": "巨石滚落，所有努力归于原点。" },
        { "speaker": "旁白", "text": "棋子落下，一切也要重新开始。" },
        { "speaker": "柯桔", "text": "「悲哀吗？」" },
        { "speaker": "旁白", "text": "哥哥似乎并不赞同你的说法。" },
        { "speaker": "柯桔", "text": "「我倒是挺喜欢那句话的。」" },
        { "speaker": "{{player}}", "text": "「我们也应当想象西西弗斯是幸福的？」" },
        { "speaker": "柯桔", "text": "「嗯。」" },
        { "speaker": "旁白", "text": "从前读到这个故事时，你的想象总是终止于巨石轰然滚落的那一刻。" },
        { "speaker": "旁白", "text": "直到今天，你才第一次如此清晰地想象出那个独自走在下山路上的人的模样。" },
        { "speaker": "旁白", "text": "他知晓自己的命运，也深知众神的用意。" },
        { "speaker": "旁白", "text": "而他却依然感到幸福。" },
        { "speaker": "旁白", "text": "因为他依然能够以清醒和反抗的姿态面对这一切，在自己的行动中获得某种自由。" },
        { "speaker": "旁白", "text": "……" },
        { "speaker": "{{player}}", "text": "「那要是哥哥呢？」" },
        { "speaker": "柯桔", "text": "「我？」" },
        { "speaker": "{{player}}", "text": "「假如有一天，哥哥也触怒了围棋之神。」" },
        { "speaker": "{{player}}", "text": "「作为惩罚，祂要你终其一生，日复一日地坐在棋盘前，直到生命的最后一刻。」" },
        { "speaker": "{{player}}", "text": "「哥哥会怎么想？」" },
        { "speaker": "旁白", "text": "哥哥听完，忽然笑了起来。" },
        { "speaker": "柯桔", "text": "「那我可得好好谢谢祂。」" },
        { "speaker": "{{player}}", "text": "「为什么？」" },
        { "speaker": "柯桔", "text": "「因为啊，{{playerShort}}。」", "cg": "CG与纪念/微笑少年捏着黑棋.webp" },
        { "speaker": "柯桔", "text": "「这可是哥哥小时候许过的愿望。」" },
        { "speaker": "旁白", "text": "来吧，来吧。" },
        { "speaker": "旁白", "text": "高悬于头顶的达摩克利斯之剑。" },
        { "speaker": "旁白", "text": "永不下坠的巨石，永不覆灭的棋局。" }
      ]
    }
  ];

  function maybePickRandomDailyEvent(state, seenSet){
    const wk = Number(state && state.week || 1);
    const unlocked = new Set((state && state.unlockedContacts) || []);
    const pool = RANDOM_DAILY_EVENTS.filter(ev => {
      if(seenSet.has(ev.id)) return false;
      if(ev.minWeek && wk < ev.minWeek) return false;
      if(Array.isArray(ev.requireContacts) && !ev.requireContacts.every(id => unlocked.has(id))) return false;
      return true;
    });
    if(!pool.length) return null;
    const roll = api.engine && api.engine.random ? api.engine.random(state) : Math.random();
    if(roll >= 0.22) return null;
    const idx = Math.floor((api.engine && api.engine.random ? api.engine.random(state) : Math.random()) * pool.length);
    return pool[idx] || pool[0];
  }

  function isFamousEnoughForFans(state){
    if(!state) return false;
    if(Number(state.rank || 1) >= 4) return true;
    if(state.teamName && state.teamName !== "暂未加入职业围甲队") return true;
    const mc = state.milestoneCounts || {};
    if((mc.semifinal || 0) + (mc.worldChamp || 0) + (mc.domesticTitle || 0) + (mc.beatBrother || 0) > 0) return true;
    const wins = Array.isArray(state.records) ? state.records.filter(r => r && r.won).length : 0;
    return wins >= 15;
  }

  function maybePickFanSignEvent(state, hadMatch){
    if(!isFamousEnoughForFans(state)) return null;
    const wk = Number(state.week || 1);
    const lastWk = Number(state.fanSignLastWeek || 0);
    if(lastWk && wk - lastWk < 6) return null;
    const chance = hadMatch ? 0.32 : 0.18;
    const roll = api.engine && api.engine.random ? api.engine.random(state) : Math.random();
    if(roll >= chance) return null;
    state.fanSignSeen = Array.isArray(state.fanSignSeen) ? state.fanSignSeen : [];
    const seen = new Set(state.fanSignSeen);
    const wantKind = hadMatch ? "match" : "daily";
    let pool = FAN_SIGN_EVENTS.filter(ev => !seen.has(ev.id) && ev.kind === wantKind);
    if(!pool.length) pool = FAN_SIGN_EVENTS.filter(ev => !seen.has(ev.id));
    if(!pool.length){
      state.fanSignSeen = [];
      pool = FAN_SIGN_EVENTS.filter(ev => ev.kind === wantKind);
      if(!pool.length) pool = FAN_SIGN_EVENTS;
    }
    const idx = Math.floor((api.engine && api.engine.random ? api.engine.random(state) : Math.random()) * pool.length);
    const pick = pool[idx] || pool[0];
    if(pick){
      state.fanSignSeen.push(pick.id);
      state.fanSignLastWeek = wk;
    }
    return pick;
  }

  function checkYouthGroupChat(state){
    if(!state || Number(state.week || 1) < 2) return null;
    const unlocked = new Set(state.unlockedContacts || []);
    const youthCount = ["liao", "li", "ding", "tu"].filter(id => unlocked.has(id)).length;
    if(youthCount < 2) return null;
    state.groupChatsDelivered = Array.isArray(state.groupChatsDelivered) ? state.groupChatsDelivered : [];
    const lastWeek = Number(state.youthGroupLastWeek || 0);
    // 第 2 周首开群聊，此后每 3 周推送 1 篇日常群聊，直到全部发完
    if(lastWeek && Number(state.week) - lastWeek < 3) return null;
    const next = YOUTH_GROUP_CHATS.find(g => !state.groupChatsDelivered.includes(g.id));
    if(!next) return null;
    state.groupChatsDelivered.push(next.id);
    state.youthGroupLastWeek = Number(state.week);
    return next;
  }

  function checkFanzuiGroupChat(state){
    if(!state || Number(state.week || 1) < 3) return null;
    const unlocked = new Set(state.unlockedContacts || []);
    const memberCount = ["lian", "dang", "fan", "mi", "yang"].filter(id => unlocked.has(id)).length;
    if(memberCount < 2) return null;
    state.groupChatsDelivered = Array.isArray(state.groupChatsDelivered) ? state.groupChatsDelivered : [];
    const lastWeek = Number(state.fanzuiGroupLastWeek || 0);
    // 第 3 周起，每 3 周推送 1 篇饭醉团伙日常（与 00 后小群错开）
    if(lastWeek && Number(state.week) - lastWeek < 3) return null;
    const next = FANZUI_GROUP_CHATS.find(g => !state.groupChatsDelivered.includes(g.id));
    if(!next) return null;
    state.groupChatsDelivered.push(next.id);
    state.fanzuiGroupLastWeek = Number(state.week);
    return next;
  }

  function checkProGroupChat(state){
    if(!state || Number(state.week || 1) < 4) return null;
    state.groupChatsDelivered = Array.isArray(state.groupChatsDelivered) ? state.groupChatsDelivered : [];
    const lastWeek = Number(state.proGroupLastWeek || 0);
    // 第 4 周起，每 3 周推送 1 篇职业棋手交流群通知与日常（与另两个群错开）
    if(lastWeek && Number(state.week) - lastWeek < 3) return null;
    const next = PRO_GROUP_CHATS.find(g => !state.groupChatsDelivered.includes(g.id));
    if(!next) return null;
    state.groupChatsDelivered.push(next.id);
    state.proGroupLastWeek = Number(state.week);
    return next;
  }

  // ==================== 工具函数：日期区间与年度触发选择 ====================
  function inWindow(prevDate, curDate, targetDate){
    if(!targetDate || !curDate) return false;
    if(!prevDate) return curDate === targetDate;
    return targetDate > prevDate && targetDate <= curDate;
  }

  function parseBirth(raw){
    const m = String(raw || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
    let y = m ? Number(m[1]) : 2003, mo = m ? Number(m[2]) : 6, d = m ? Number(m[3]) : 5;
    if(!Number.isFinite(y) || y < 2000 || y > 2003) y = 2003;
    if(!Number.isFinite(mo) || mo < 1 || mo > 12) mo = 6;
    const maxD = new Date(y, mo, 0).getDate();
    if(!Number.isFinite(d) || d < 1 || d > maxD) d = Math.min(5, maxD);
    return { year: y, month: mo, day: d };
  }

  function ageAt(dateStr, birthStr){
    const bp = parseBirth(birthStr);
    const n = new Date(dateStr + "T12:00:00");
    let a = n.getFullYear() - bp.year;
    if(n.getMonth() + 1 < bp.month || (n.getMonth() + 1 === bp.month && n.getDate() < bp.day)) a--;
    return Math.max(0, a);
  }

  function birthdayInYear(year, birthStr){
    const bp = parseBirth(birthStr);
    const maxD = new Date(year, bp.month, 0).getDate();
    const d = Math.min(bp.day, maxD);
    return `${year}-${String(bp.month).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  }

  function pickUnseen(pool, seenSet, state){
    const eligible = pool.filter(ev => {
      if(seenSet.has(ev.id)) return false;
      if(ev.maxAge != null && ageAt(state.date, state.birthDate) > ev.maxAge) return false;
      if(ev.requireFlag && !(state.storyFlags && state.storyFlags[ev.requireFlag])) return false;
      return true;
    });
    if(eligible.length) return eligible[0];
    // 全部看过后，若仍需要兜底则从合规池中轮回
    const fallback = pool.filter(ev => {
      if(ev.maxAge != null && ageAt(state.date, state.birthDate) > ev.maxAge) return false;
      if(ev.requireFlag && !(state.storyFlags && state.storyFlags[ev.requireFlag])) return false;
      return true;
    });
    return fallback.length ? fallback[Math.floor((Number(state.week) || 1) % fallback.length)] : null;
  }

  function expandSteps(ev, state){
    if(!ev) return [];
    if(ev.dynamicBlessings){
      const unlocked = new Set((state && state.unlockedContacts) || []);
      const lines = [{ speaker: "旁白", text: "零点刚过，你的手机便接连响了起来。" }];
      DYNAMIC_NEW_YEAR_LINES.forEach(item => {
        if(unlocked.has(item.id)) lines.push({ speaker: item.speaker, text: item.text });
      });
      if(lines.length === 1){
        lines.push({ speaker: "乐步庭", text: "「新年快乐！新的一年继续加油啊！」" });
      }
      lines.push(
        { speaker: "旁白", text: "你低着头，一条一条地回复。" },
        { speaker: "旁白", text: "坐在旁边的哥哥忽然将自己的手机递了过来。" },
        { speaker: "柯桔", text: "「你看看，乐步庭给你发的是不是这句？」" },
        { speaker: "旁白", text: "你对比了一下。" },
        { speaker: "旁白", text: "一模一样，连标点符号都没有变。" },
        { speaker: "柯桔", text: "「我就知道他是群发的。」" }
      );
      return lines;
    }
    return (ev.steps || []).slice();
  }

  function checkTriggers(state, prevDate, curDate, hadMatch){
    state.seasonalSeen = Array.isArray(state.seasonalSeen) ? state.seasonalSeen : [];
    state.seasonalYears = state.seasonalYears || {};
    state.groupChatsDelivered = Array.isArray(state.groupChatsDelivered) ? state.groupChatsDelivered : [];
    const seenSet = new Set(state.seasonalSeen);
    const year = Number(String(curDate || "").slice(0, 4)) || 2015;
    const result = { event: null, events: [], groupChats: [] };
    const pushEv = ev => { if(ev){ result.events.push(ev); if(!result.event) result.event = ev; } };

    // 1. 妹妹生日（读取玩家自选出生月日，默认 6月5日；支持跨年周与2月29日平年顺延2月28日）
    const prevYear = Number(String(prevDate || curDate || "").slice(0, 4)) || year;
    const candidateYears = prevYear === year ? [year] : [prevYear, year];
    for(const y of candidateYears){
      const sisterBday = birthdayInYear(y, state.birthDate);
      if(inWindow(prevDate, curDate, sisterBday) && !state.seasonalYears[`sister_${y}`]){
        const pick = pickUnseen(SISTER_BIRTHDAY, seenSet, state);
        if(pick){
          state.seasonalYears[`sister_${y}`] = pick.id;
          if(!seenSet.has(pick.id)){ state.seasonalSeen.push(pick.id); seenSet.add(pick.id); }
          pushEv(pick);
          break;
        }
      }
    }

    // 2. 哥哥生日（8月2日）
    const broBday = `${year}-08-02`;
    if(inWindow(prevDate, curDate, broBday) && !state.seasonalYears[`brother_${year}`]){
      const pick = pickUnseen(BROTHER_BIRTHDAY, seenSet, state);
      if(pick){
        state.seasonalYears[`brother_${year}`] = pick.id;
        if(!seenSet.has(pick.id)){ state.seasonalSeen.push(pick.id); seenSet.add(pick.id); }
        pushEv(pick);
      }
    }

    // 3. 春节（除夕~初一所在周）
    const sfDate = SPRING_FESTIVAL_DATES[year];
    if(sfDate && inWindow(prevDate, curDate, sfDate) && !state.seasonalYears[`spring_${year}`]){
      const pick = pickUnseen(SPRING_FESTIVAL, seenSet, state);
      if(pick){
        state.seasonalYears[`spring_${year}`] = pick.id;
        if(!seenSet.has(pick.id)){ state.seasonalSeen.push(pick.id); seenSet.add(pick.id); }
        pushEv(pick);
      }
      // 每年春节同步往两个微信群推送 1~2 条未发过的春节群聊
      const undelivered = GROUP_CHATS.filter(g => !state.groupChatsDelivered.includes(g.id));
      if(undelivered.length){
        const toSend = undelivered.slice(0, undelivered.length >= 4 ? 2 : 1);
        toSend.forEach(g => {
          state.groupChatsDelivered.push(g.id);
          result.groupChats.push(g);
        });
      }
    }

    // 3.5 冬季限定剧情：2017 年初雪（2017-12-01 所在周触发，承接荻埠之后）
    if(inWindow(prevDate, curDate, "2017-12-01") && !seenSet.has("winter_2015_first_snow")){
      const snowEv = WINTER_SPECIAL_EVENTS[0];
      if(snowEv){
        state.seasonalSeen.push(snowEv.id); seenSet.add(snowEv.id);
        pushEv(snowEv);
      }
    }

    // 3.6 夏日限定剧情：2018 年夏日游园会（2018-07-20 所在周触发）
    if(inWindow(prevDate, curDate, "2018-07-20") && !seenSet.has("summer_2016_amusement_park")){
      const sumEv = SUMMER_SPECIAL_EVENTS[0];
      if(sumEv){
        state.seasonalSeen.push(sumEv.id); seenSet.add(sumEv.id);
        pushEv(sumEv);
      }
    }

    // 3.9 2017 年秋 · 永不覆灭的棋局（2017-10-20 所在周触发，荻埠终局后的秋日午后兄妹谈心）
    if(inWindow(prevDate, curDate, "2017-10-20") && !seenSet.has("sisyphus_2021_spring")){
      const sisEv = AUTUMN_SPECIAL_EVENTS.find(x => x.id === "sisyphus_2021_spring");
      if(sisEv){
        state.seasonalSeen.push(sisEv.id); seenSet.add(sisEv.id);
        pushEv(sisEv);
      }
    }

    // 3.8 秋日限定剧情：2020 年秋 · 十秒钟（2020-10-15 所在周触发）
    if(inWindow(prevDate, curDate, "2020-10-15") && !seenSet.has("autumn_2018_ten_seconds")){
      const tenEv = AUTUMN_SPECIAL_EVENTS.find(x => x.id === "autumn_2018_ten_seconds");
      if(tenEv){
        state.seasonalSeen.push(tenEv.id); seenSet.add(tenEv.id);
        pushEv(tenEv);
      }
    }

    // 3.7 秋日限定剧情：2019 年秋日橘园（2019-10-20 所在周触发）
    if(inWindow(prevDate, curDate, "2019-10-20") && !seenSet.has("autumn_2019_orange_orchard")){
      const autEv = AUTUMN_SPECIAL_EVENTS[0];
      if(autEv){
        state.seasonalSeen.push(autEv.id); seenSet.add(autEv.id);
        pushEv(autEv);
      }
    }

    // 4. 成名后偶尔触发的路遇棋迷签名事件，或棋院随机日常小剧情（不与生日/春节/限定冲突）
    if(!result.events.length){
      const randEv = maybePickRandomDailyEvent(state, seenSet);
      if(randEv){
        if(!seenSet.has(randEv.id)) state.seasonalSeen.push(randEv.id);
        pushEv(randEv);
      }
    }
    if(!result.events.length){
      const fanEv = maybePickFanSignEvent(state, !!hadMatch);
      if(fanEv) pushEv(fanEv);
    }

    // 5. 日常群聊（不与春节群聊撞周时，错开推送「00后让天下一先」「饭醉团伙」「职业棋手交流群」）
    if(!result.groupChats.length){
      const yg = checkYouthGroupChat(state);
      if(yg){
        result.groupChats.push(yg);
      }else{
        const fz = checkFanzuiGroupChat(state);
        if(fz){
          result.groupChats.push(fz);
        }else{
          const pro = checkProGroupChat(state);
          if(pro) result.groupChats.push(pro);
        }
      }
    }

    return result;
  }

  // ===== 体力透支 · 医院病房事件（平时训练 / 哥哥外地比赛 / 比赛期间 + 4 组随机探病）=====
  const HOSPITAL_TRAIN_BROTHER = [
    { speaker: "旁白", text: "最近这段时间，你似乎有些太拼命了。" },
    { speaker: "旁白", text: "连续几天的高强度训练加上睡眠不足，终于让你的身体提出了抗议。" },
    { speaker: "旁白", text: "等你再次醒来的时候，已经躺在了医院的病床上。" },
    { speaker: "旁白", text: "哥哥坐在床边，正低着头削苹果。" },
    { speaker: "{{player}}", text: "哥哥……" },
    { speaker: "柯桔", text: "醒了？" },
    { speaker: "{{player}}", text: "现在几点了呀？" },
    { speaker: "柯桔", text: "下午三点。" },
    { speaker: "旁白", text: "你一下子清醒了不少。" },
    { speaker: "{{player}}", text: "那我下午的训练——" },
    { speaker: "柯桔", text: "请过假了。" },
    { speaker: "{{player}}", text: "哦……" },
    { speaker: "柯桔", text: "明天的也请了。" },
    { speaker: "{{player}}", text: "啊？" },
    { speaker: "柯桔", text: "后天的还没请。" },
    { speaker: "柯桔", text: "你要是有什么意见的话，我现在顺便一起请了。" },
    { speaker: "旁白", text: "你老老实实地躺了回去。" },
    { speaker: "旁白", text: "哥哥将削好的苹果切成小块，递给了你。" }
  ];

  const HOSPITAL_TRAIN_BROTHER_AWAY = [
    { speaker: "旁白", text: "最近这段时间，你似乎有些太拼命了。" },
    { speaker: "旁白", text: "连续几天的高强度训练加上睡眠不足，终于让你的身体提出了抗议。等你再次醒来的时候，已经躺在了医院的病床上。" },
    { speaker: "旁白", text: "哥哥最近也在外地参加比赛。" },
    { speaker: "旁白", text: "你原本想着，等他今天的比赛结束以后，再找个机会告诉他自己进医院的事情。" },
    { speaker: "旁白", text: "没想到，倒是有人先你一步。", sfx: "vibrate" },
    { speaker: "{{player}}", text: "喂，哥哥？" },
    { speaker: "柯桔", text: "现在怎么样了？还难受吗？" },
    { speaker: "{{player}}", text: "已经好多啦。" },
    { speaker: "柯桔", text: "医生怎么说的？" },
    { speaker: "旁白", text: "你将医生的话老老实实地复述了一遍。" },
    { speaker: "旁白", text: "电话那头的哥哥这才稍稍松了口气。" },
    { speaker: "柯桔", text: "你可真行啊，{{playerShort}}。" },
    { speaker: "柯桔", text: "我刚下完棋，一打开手机，第一条消息就是你妹妹已经没事了。" },
    { speaker: "{{player}}", text: "……哥哥。" },
    { speaker: "{{player}}", text: "这不是怕影响你比赛嘛。" },
    { speaker: "柯桔", text: "那你打算什么时候告诉我？" },
    { speaker: "{{player}}", text: "本来打算等你下完棋就告诉你的呀。" },
    { speaker: "柯桔", text: "真的？" },
    { speaker: "{{player}}", text: "真的！" },
    { speaker: "旁白", text: "哥哥似乎仍有些怀疑。" },
    { speaker: "柯桔", text: "我这边明天还有一盘棋，今天肯定是过不去了。" },
    { speaker: "柯桔", text: "刚刚跟他们几个说了一声，待会儿应该会有人过去看你。" },
    { speaker: "{{player}}", text: "哎呀，不用这么麻烦大家的。" },
    { speaker: "柯桔", text: "有什么麻烦的，平时也没见你跟他们这么客气啊。" },
    { speaker: "{{player}}", text: "……" },
    { speaker: "柯桔", text: "爸爸妈妈那边我来说，你就别管了。" },
    { speaker: "柯桔", text: "好好休息，听见没有？" },
    { speaker: "{{player}}", text: "知道啦。" }
  ];

  const HOSPITAL_MATCH_BROTHER = [
    { speaker: "旁白", text: "今天的对局结束以后，你刚从座位上站起来，眼前便是一阵发黑。" },
    { speaker: "旁白", text: "同行的工作人员见你脸色实在难看，连忙将你送去了附近的医院。" },
    { speaker: "旁白", text: "……" },
    { speaker: "旁白", text: "病床上，你刚拿起手机，哥哥的电话便打了进来。", sfx: "vibrate" },
    { speaker: "{{player}}", text: "喂，哥哥？" },
    { speaker: "柯桔", text: "怎么回事啊？我刚听说你进医院了。" },
    { speaker: "{{player}}", text: "没什么大事，就是最近有点累了。" },
    { speaker: "柯桔", text: "医生怎么说？" },
    { speaker: "{{player}}", text: "让我好好休息。" },
    { speaker: "柯桔", text: "那你就好好休息。" },
    { speaker: "{{player}}", text: "可是我明天还有比赛……" },
    { speaker: "旁白", text: "电话那头安静了几秒。" },
    { speaker: "柯桔", text: "{{playerShort}}，你今年才多大啊？" },
    { speaker: "{{player}}", text: "嗯？" },
    { speaker: "柯桔", text: "以后有的是比赛给你下，你着什么急啊。" },
    { speaker: "{{player}}", text: "……好不容易才打到这一轮的嘛。" },
    { speaker: "柯桔", text: "我知道。" },
    { speaker: "柯桔", text: "换成我，我也舍不得。" },
    { speaker: "柯桔", text: "但是你要是问哥哥的意见，哥哥肯定希望你明天别去了。" },
    { speaker: "旁白", text: "你抱着手机，闷闷地应了一声。" },
    { speaker: "{{player}}", text: "那你以后生病了也不许硬撑着去比赛。" },
    { speaker: "柯桔", text: "……" },
    { speaker: "{{player}}", text: "哥哥？" },
    { speaker: "柯桔", text: "怎么又说到我身上来了？" }
  ];

  const HOSPITAL_VISITORS = [
    {
      id: "vis_lian_dang",
      members: ["乐步庭", "段云远"],
      memberIds: ["lian", "dang"],
      matchOnly: false,
      lines: [
        { speaker: "旁白", text: "过了一会儿，病房的门被人轻轻敲了两下。" },
        { speaker: "乐步庭", text: "{{playerShort}}，方便进来吗？" },
        { speaker: "{{player}}", text: "乐乐哥？" },
        { speaker: "旁白", text: "乐步庭推开门，身后还跟着提着一袋水果的段云远。" },
        { speaker: "乐步庭", text: "怎么样，好点没有？" },
        { speaker: "{{player}}", text: "好多了。你们怎么过来了呀？" },
        { speaker: "段云远", text: "听说你进医院了，过来看看你。" },
        { speaker: "乐步庭", text: "顺便帮你拿了几件衣服过来。还有充电器，你看看是不是这个？" },
        { speaker: "{{player}}", text: "是的是的！" },
        { speaker: "乐步庭", text: "还有什么东西忘拿了没有？" },
        { speaker: "{{player}}", text: "我的棋谱……" },
        { speaker: "乐步庭", text: "那个我看见了。" },
        { speaker: "{{player}}", text: "那怎么没带来呀？" },
        { speaker: "乐步庭", text: "我故意的。" },
        { speaker: "旁白", text: "一旁正在洗苹果的段云远笑出了声。" }
      ]
    },
    {
      id: "vis_fan_yang",
      members: ["齐延煜", "戈故"],
      memberIds: ["fan", "yang"],
      matchOnly: true,
      lines: [
        { speaker: "旁白", text: "齐延煜和戈故来的时候，你正百无聊赖地数着窗外经过的汽车。" },
        { speaker: "旁白", text: "两个人在床边坐了下来。" },
        { speaker: "旁白", text: "简单地询问了几句你的身体状况以后，病房里便安静了下来。" },
        { speaker: "旁白", text: "……" },
        { speaker: "{{player}}", text: "你们俩是来陪我发呆的吗？" },
        { speaker: "戈故", text: "你想聊什么？" },
        { speaker: "{{player}}", text: "今天那盘棋你们看了吗？" },
        { speaker: "齐延煜", text: "看了。" },
        { speaker: "{{player}}", text: "那你觉得我右边那几手——" },
        { speaker: "齐延煜", text: "不聊这个。" },
        { speaker: "{{player}}", text: "……" },
        { speaker: "戈故", text: "换一个。" },
        { speaker: "旁白", text: "你认真地想了想。" },
        { speaker: "{{player}}", text: "那你们今天的棋下得怎么样？" },
        { speaker: "戈故", text: "……" },
        { speaker: "齐延煜", text: "算了。" }
      ]
    },
    {
      id: "vis_mi",
      members: ["明毓行"],
      memberIds: ["mi"],
      matchOnly: false,
      lines: [
        { speaker: "旁白", text: "没过多久，病房门被推开了。" },
        { speaker: "明毓行", text: "吃饭了没有？" },
        { speaker: "旁白", text: "这是明毓行走进病房以后问你的第一个问题。" },
        { speaker: "{{player}}", text: "还没呢。" },
        { speaker: "明毓行", text: "那正好。" },
        { speaker: "旁白", text: "他将手里的袋子放在床头柜上，替你支起了病床上的小桌板。" },
        { speaker: "{{player}}", text: "那我要是吃过了呢？" },
        { speaker: "明毓行", text: "我吃呗。" },
        { speaker: "旁白", text: "你看了一眼袋子里尚且温热的小米粥和两笼包子。" },
        { speaker: "{{player}}", text: "这么多，我也吃不完呀。" },
        { speaker: "明毓行", text: "嗯。" },
        { speaker: "旁白", text: "他十分自然地拉过一把椅子坐了下来。" },
        { speaker: "明毓行", text: "我也没吃呢。" }
      ]
    },
    {
      id: "vis_youth",
      members: ["何源桓", "秦惟礼", "柏笃"],
      memberIds: ["liao", "li", "ding"],
      matchOnly: false,
      lines: [
        { speaker: "旁白", text: "还没等人进来，你便听见了门外刻意压低的说话声。" },
        { speaker: "何源桓", text: "是这间吗？" },
        { speaker: "秦惟礼", text: "应该是。" },
        { speaker: "柏笃", text: "你敲一下门不就知道了。" },
        { speaker: "何源桓", text: "万一她睡着了呢？" },
        { speaker: "{{player}}", text: "我没睡！" },
        { speaker: "旁白", text: "门外顿时安静了。" },
        { speaker: "旁白", text: "过了一会儿，三颗脑袋先后从门缝里探了进来。" },
        { speaker: "{{player}}", text: "……你们干嘛呢？" },
        { speaker: "何源桓", text: "来慰问一下伤员。" },
        { speaker: "{{player}}", text: "我又没受伤。" },
        { speaker: "秦惟礼", text: "现在还难受吗？" },
        { speaker: "{{player}}", text: "已经好多啦。" },
        { speaker: "旁白", text: "柏笃将手里的一袋橘子放到了床头柜上。" },
        { speaker: "柏笃", text: "给你买的。" },
        { speaker: "{{player}}", text: "谢谢！" },
        { speaker: "何源桓", text: "怎么样，住院是不是特别无聊？" },
        { speaker: "{{player}}", text: "对啊，我都快无聊死了。" },
        { speaker: "何源桓", text: "我就说吧。" },
        { speaker: "旁白", text: "他得意地看了另外两人一眼，随即从外套口袋里掏出了一副扑克牌。" },
        { speaker: "秦惟礼", text: "……你还真带来了啊？" },
        { speaker: "柏笃", text: "我说你怎么出门的时候磨蹭了半天。" },
        { speaker: "何源桓", text: "正好四个人。" },
        { speaker: "{{player}}", text: "好耶！" },
        { speaker: "旁白", text: "护士进来提醒你们小声一点。" }
      ]
    }
  ];

  function pickHospitalVisitor(state, isMatch){
    const unlocked = new Set((state && state.unlockedContacts) || []);
    const isBusy = name => !!(api.social && api.social.busy && api.social.busy(name, state && state.date));
    let pool = HOSPITAL_VISITORS.filter(v => (isMatch || !v.matchOnly) && v.memberIds.every(id => unlocked.has(id)));
    if(!isMatch){
      const freePool = pool.filter(v => v.members.every(nm => !isBusy(nm)));
      if(freePool.length) pool = freePool;
    }
    if(!pool.length) pool = HOSPITAL_VISITORS.filter(v => (isMatch || !v.matchOnly) && v.memberIds.some(id => unlocked.has(id)));
    if(!pool.length) return null;
    state.hospitalVisitorSeen = Array.isArray(state.hospitalVisitorSeen) ? state.hospitalVisitorSeen : [];
    let fresh = pool.filter(v => !state.hospitalVisitorSeen.includes(v.id));
    if(!fresh.length){
      state.hospitalVisitorSeen = state.hospitalVisitorSeen.filter(id => !pool.some(v => v.id === id));
      fresh = pool;
    }
    const rnd = api.engine && api.engine.random ? api.engine.random(state) : Math.random();
    const pick = fresh[Math.floor(rnd * fresh.length)] || fresh[0];
    if(pick) state.hospitalVisitorSeen.push(pick.id);
    return pick;
  }

  function buildHospitalEvent(state, kind){
    const isMatch = kind === "match";
    const broBusy = !!(api.social && api.social.busy && api.social.busy("柯桔", state && state.date));
    let lines = [];
    if(isMatch){
      lines = lines.concat(HOSPITAL_MATCH_BROTHER);
      const vis = pickHospitalVisitor(state, true);
      if(vis) lines = lines.concat(vis.lines);
      lines.push({ speaker: "旁白", text: "【系统提示】由于体力透支，你不得不退出了本次比赛，休养调整。体力值恢复 60 点。很遗憾，但只能等下一次机会了。" });
    }else if(broBusy){
      lines = lines.concat(HOSPITAL_TRAIN_BROTHER_AWAY);
      const vis = pickHospitalVisitor(state, false);
      if(vis) lines = lines.concat(vis.lines);
      lines.push({ speaker: "旁白", text: "【系统提示】由于体力透支，你被迫停训休养了两天。体力值恢复 60 点。再怎么喜欢下棋，也要记得好好照顾自己哦。" });
    }else{
      lines = lines.concat(HOSPITAL_TRAIN_BROTHER);
      lines.push({ speaker: "旁白", text: "【系统提示】由于体力透支，你被迫停训休养了两天。体力值恢复 60 点。再怎么喜欢下棋，也要记得好好照顾自己哦。" });
    }
    return {
      id: `hospital_${kind}_${(state && state.week) || 0}`,
      title: isMatch ? "体力透支 · 比赛期间" : "体力透支",
      badge: "体力透支",
      scene: "医院病房",
      bgm: "hospital",
      hospitalRecover: 60,
      steps: lines
    };
  }

  function findById(id){
    return SISTER_BIRTHDAY.concat(BROTHER_BIRTHDAY, SPRING_FESTIVAL, FAN_SIGN_EVENTS, RANDOM_DAILY_EVENTS, WINTER_SPECIAL_EVENTS, SUMMER_SPECIAL_EVENTS, AUTUMN_SPECIAL_EVENTS).find(x => x.id === id) || (api.trainingRoomEvents && api.trainingRoomEvents.findById(id)) || null;
  }

  api.seasonalEvents = {
    SPRING_FESTIVAL_DATES,
    SISTER_BIRTHDAY,
    BROTHER_BIRTHDAY,
    SPRING_FESTIVAL,
    FAN_SIGN_EVENTS,
    RANDOM_DAILY_EVENTS,
    WINTER_SPECIAL_EVENTS,
    SUMMER_SPECIAL_EVENTS,
    AUTUMN_SPECIAL_EVENTS,
    GROUP_CHATS,
    YOUTH_GROUP_CHATS,
    FANZUI_GROUP_CHATS,
    PRO_GROUP_CHATS,
    checkTriggers,
    checkYouthGroupChat,
    checkFanzuiGroupChat,
    checkProGroupChat,
    isFamousEnoughForFans,
    buildHospitalEvent,
    expandSteps,
    findById
  };
})(window);
