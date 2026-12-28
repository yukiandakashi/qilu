(function(root){
  "use strict";
  const api = root.QiluRPG = root.QiluRPG || {};

  const INTRO_LINES = [
    "2021年12月31日。",
    "随着今年最后一场比赛落下帷幕，你也为自己这一年的征程画上了句号。",
    "还记得当初，自己想要成为一个什么样的棋手吗？",
    "如今的你，距离那时所憧憬的模样，还有多远呢？",
    "趁着今天，就从头开始，好好回顾一下这些年的职业生涯吧。"
  ];

  const ENDINGS = {
    end01: {
      code: "END 01",
      title: "天才的时代",
      subtitle: "世界排名第一 · 多次获得世界冠军",
      paragraphs: [
        "很长一段时间里，每当你在比赛中取得不错的成绩，媒体总喜欢在报道中提及你的哥哥。",
        "人们津津乐道于你们兄妹二人的围棋天赋，也曾无数次猜测，这个年纪轻轻的小姑娘，究竟能够在职业棋坛上走多远。",
        "如今，这个问题终于有了答案。",
        "你站在了世界围棋的最高处。",
        "你的棋谱成了各大道场研究课上的常客。偶尔在比赛中下出一手新棋，往往用不了几天，便能在其他职业棋手的对局中见到相似的变化。",
        "每逢世界大赛开幕，你的名字总会出现在夺冠热门的行列。",
        "前些日子，你偶然在网上看到一段道场的教学录像。",
        "画面里，一群年纪不大的孩子围坐在挂盘前，七嘴八舌地讨论着白棋接下来应该怎么下。",
        "老师笑着听完了几个孩子的意见，随后在挂盘上摆出了实战的下一手。",
        "「大家看，这就是{{player}}九段在这盘棋里下出的一手妙棋。」",
        "你饶有兴致地将那段录像从头看到了尾。",
        "许多年前，你也曾坐在同样的位置上，听老师讲解哥哥的棋。",
        "不知道今天坐在那间教室里的孩子们，将来会有多少人成为你的对手呢？",
        "还真是令人期待啊。"
      ]
    },
    end02: {
      code: "END 02",
      title: "年少成名",
      subtitle: "加冕世界冠军",
      paragraphs: [
        "直到今天，你依然清楚地记得自己第一次成为世界冠军的那个下午。",
        "记得终局时棋盘上的局面，记得走出对局室时迎面而来的闪光灯，也记得面对记者的提问，自己紧张得几乎忘光了事先想好的说辞。",
        "当然，还有哥哥那份早在许多年前便为你想好的礼物。",
        "后来，你曾无数次在网上看到自己捧起奖杯时的照片。",
        "有几张拍得实在不怎么样，你却一张不落地全都保存了下来。",
        "毕竟，人生中第一次成为世界冠军，可就只有这么一回啊。",
        "你曾经以为，拿到世界冠军以后，自己的生活大概会发生很大的变化。",
        "可第二天一觉醒来，依然要研究棋谱、收拾行李，为接下来的比赛做准备。",
        "日子似乎和从前没什么两样。",
        "直到后来，在另一场比赛的开幕式上，你第一次听见主持人这样介绍自己。",
        "「让我们欢迎世界冠军，{{player}}九段。」",
        "明明已经过去了好些日子。",
        "听到那四个字的时候，你还是忍不住偷偷高兴了一会儿。"
      ]
    },
    end03: {
      code: "END 03",
      title: "一步之遥",
      subtitle: "闯入世界大赛决赛",
      paragraphs: [
        "如果要从这些年的棋谱中，挑出一盘最不愿意重看的棋，你心里大概早已有了答案。",
        "那是你距离世界冠军最近的一次。",
        "比赛结束以后，许多人都来安慰你。",
        "他们说，你还年轻，往后还有许多机会。能够一路闯进世界大赛的决赛，已经是相当了不起的成绩了。",
        "这些道理，你都明白。",
        "何况，在比赛开始以前，就连你自己也未曾想过，能够一路赢到最后，坐在争夺世界冠军的棋盘前。",
        "可你还是难过了很久。",
        "毕竟，都已经走到这里了，谁又会甘心与冠军失之交臂呢？",
        "过了很长一段时间，你终于能够心平气和地重新摆起那盘棋。",
        "有几个地方，实战时你曾反复计算，始终觉得无论如何都难以如愿。如今再看，似乎还有其他值得一试的下法。",
        "你拿起笔，将其中几种变化仔细记了下来。",
        "翻回前面几页时，恰好看见了那届比赛半决赛的棋谱。",
        "那盘棋，你下得相当漂亮。",
        "直到今天，依然是你十分喜欢的一局。",
        "你忽然觉得，等以后再回忆起这届比赛，倒也应该多想想自己是如何一步步赢到决赛的。",
        "至于那座没能带回家的奖杯……",
        "下一次，可要赢下来啊。"
      ]
    },
    end04: {
      code: "END 04",
      title: "初露锋芒",
      subtitle: "世界大赛四强 / 国内重要冠军",
      paragraphs: [
        "这几年，你渐渐习惯了在走出对局室以后，见到等候在外的记者。",
        "最初面对镜头时，明明刚刚下完的棋，被人一问，竟也能紧张得半天说不出个所以然来。",
        "如今，倒是偶尔会因为讲起棋来太过投入，等到回过神时，才发现采访已经进行了好一会儿。",
        "你也渐渐成了棋迷们熟悉的面孔。",
        "有人喜欢你的棋风，有人看好你的前途，还有人在你输棋以后，洋洋洒洒地写上几千字，替你分析这盘棋究竟输在了哪里。",
        "闲暇时，你偶尔也会翻看网上关于自己的讨论。",
        "前些日子，有一个帖子引起了你的注意。",
        "「大家觉得，{{player}}什么时候能拿世界冠军？」",
        "你点进去看了看。",
        "有人觉得还得再等上几年，有人信誓旦旦地说，照你最近的状态，说不定下一届就有机会。",
        "底下甚至已经有人开始替你研究起了签表。",
        "你看着看着，忽然有些高兴。",
        "原来，已经有人开始期待着你成为世界冠军了啊。",
        "至于究竟是什么时候……",
        "说起来，这个问题的答案，你自己也很想知道。"
      ]
    },
    end05: {
      code: "END 05",
      title: "棋坛中坚",
      subtitle: "跻身国内一线棋手行列",
      paragraphs: [
        "不知不觉间，你也在职业棋坛上有了自己的一席之地。",
        "这些年来，你与许多顶尖棋手在正式比赛中交过手。",
        "赢过几盘至今想起仍颇为得意的好棋，也经历过连续几个月怎么下都不太顺手的低谷。",
        "还记得刚成为职业棋手的那几年，每逢比赛抽签，你总要先将参赛名单从头到尾看上一遍。",
        "遇上几个特别厉害的名字，还会在心里默默祈祷，千万别在第一轮就碰上他们。",
        "如今，再面对那些年少时便十分仰慕的前辈，你已经能够从容地坐到他们对面，认真琢磨着该如何赢下眼前的比赛。",
        "某次抽签结束后，你无意间听见身后有人小声抱怨。",
        "「怎么偏偏抽到她了啊。」",
        "「这下有点难下了。」",
        "你装作没听见，低头又确认了一遍自己的签位。",
        "直到走出会场，才忍不住笑了起来。",
        "原来，自己也有让别人在抽签时默默祈祷不要碰上的一天啊。",
        "被同行如此评价，实在是一件相当令人愉快的事情。"
      ]
    },
    end06: {
      code: "END 06",
      title: "来日方长",
      subtitle: "步履不停 · 静待花开",
      paragraphs: [
        "这些年来，你的职业生涯算不上特别顺利。",
        "也曾兴致勃勃地收拾好一整箱行李，却在抵达赛场的第二天，便不得不重新订票回家。",
        "也曾坐在训练室里，听着昔日一同参加预选赛的朋友们陆续传来好消息，在替他们高兴之余，偷偷羡慕上好一阵子。",
        "偶尔，你也会怀疑自己。",
        "明明每天都在认真练棋，为什么还是赢不了呢？",
        "前些日子，整理书桌的时候，你翻出了几本早年的记谱本。",
        "那时的你有个习惯，遇上实在想不明白的地方，总喜欢在旁边画上一个大大的问号，留着以后再慢慢研究。",
        "你随手挑了一处，在棋盘上摆了起来。",
        "没过多久，便找到了自己当年苦思许久也没能找到的答案。",
        "再往后翻了几页，竟然还有不少这样的地方。",
        "其中有几处，甚至让你忍不住怀疑，当初的自己究竟在想些什么。",
        "原来，这些年来，自己也进步了不少啊。",
        "你拿起铅笔，在其中一个问号旁边补上了几手变化。",
        "窗外的天色渐渐暗了下来。",
        "记谱本上还有好些个问号，距离下一场比赛，也还有一段可以好好准备的时间。"
      ]
    }
  };

  const DREAM_TEXTS = {
    champion_yes: {
      heading: "最初的愿望 · 我想成为世界冠军",
      status: "已实现",
      paragraphs: [
        "还记得许多年前，你曾经信誓旦旦地告诉哥哥，自己将来要成为世界上最厉害的棋手。",
        "那时的你，连世界冠军的奖杯究竟有多重都不知道，便已经开始琢磨起了要将它摆在家里的什么地方。",
        "如今，你终于拥有了属于自己的世界冠军奖杯。",
        "不过，仔细回想起来，当初那个小姑娘似乎还说过一句话。",
        "「我想拿很多很多个世界冠军。」",
        "……很多很多个啊。",
        "看来，往后还有得忙呢。"
      ]
    },
    champion_no: {
      heading: "最初的愿望 · 我想成为世界冠军",
      status: "仍在路上",
      paragraphs: [
        "许多年前，你曾经信誓旦旦地告诉哥哥，自己将来要成为世界上最厉害的棋手。",
        "那个时候的你，大概还不太明白，想要拿到一个世界冠军，究竟要赢下多少盘艰难的棋。",
        "如今，你已经亲身体会过其中的滋味。",
        "那么，如果回到当年的那个夏天，哥哥再问你一次，将来想要成为一个什么样的棋手呢？",
        "你想了想。",
        "似乎连措辞都不需要改变。",
        "「我想成为世界冠军。」"
      ]
    },
    pillar_yes: {
      heading: "最初的愿望 · 我想成为棋坛的中坚力量",
      status: "已实现",
      paragraphs: [
        "当初，你曾经希望自己能够在职业棋坛上站稳脚跟。",
        "希望有朝一日，无论多么厉害的棋手，在签表上看到你的名字时，都得稍微头疼一下。",
        "如今看来，这个愿望大概已经实现了。",
        "不过，还有一件事情，你始终有些好奇。",
        "要是哥哥在签表上看到自己的下一轮对手是你，也会觉得有些头疼吗？",
        "下次有机会，得亲口问问他才行。",
        "当然，最好是在赢了他以后再问。"
      ]
    },
    pillar_no: {
      heading: "最初的愿望 · 我想成为棋坛的中坚力量",
      status: "仍在路上",
      paragraphs: [
        "距离当初所憧憬的模样，似乎还差了那么一点。",
        "好在，经过这些年的摸索，你也渐渐熟悉了自己的棋。",
        "什么样的局面最能发挥自己的长处，什么样的对手总让自己觉得难以应付，又有哪些亏可以避免。",
        "仔细想想，接下来要做的事情还真不少。",
        "等到下一次抽签的时候，希望也能有人看着你的名字，稍稍犯上一会儿愁啊。"
      ]
    },
    happy: {
      heading: "最初的愿望 · 我想过着自己喜欢的生活",
      status: "心之所向",
      paragraphs: [
        "小时候，你曾经无比羡慕哥哥的生活。",
        "可以去那么多不同的城市参加比赛，可以认识许许多多同样喜欢围棋的朋友，就连每天最喜欢做的事情，也恰好是自己的工作。",
        "每当哥哥从外地比赛回来，你总喜欢缠着他，听他讲这一路上发生的趣事。",
        "后来，渐渐地，你也有了许多可以讲给别人听的故事。",
        "在陌生的城市里，误打误撞找到的一家格外好吃的小店。",
        "比赛结束以后，和朋友们漫无目的地闲逛过的街道。",
        "明明已经互道了晚安，过了半个小时却依然热闹非凡的群聊。",
        "还有无数个坐在棋盘前，原本只打算研究一小会，等到抬起头来，才发现天色已经暗下去的下午。",
        "这些事情发生的时候，你很少特意去想，自己究竟过得幸不幸福。",
        "直到今天，回过头来细细想了一遍，才忽然发现。",
        "原来，小时候那么羡慕的生活，自己也已经过了好多年了。"
      ]
    }
  };

  const BROTHER_TALK_1 = [
    { speaker: "旁白", text: "房门被轻轻敲了两下。" },
    { speaker: "柯桔", text: "干嘛呢？喊你半天了。" },
    { speaker: "{{player}}", text: "哥哥，你来得正好，我有个问题想问你。" },
    { speaker: "柯桔", text: "问呗。" },
    { speaker: "{{player}}", text: "你觉得，我现在是个什么样的棋手啊？" },
    { speaker: "柯桔", text: "怎么突然问这个？" },
    { speaker: "{{player}}", text: "刚刚回想了一下自己这几年下过的棋，突然有点好奇。" },
    { speaker: "{{player}}", text: "想听听柯桔九段对我的评价。" },
    { speaker: "柯桔", text: "想听好话还是想听实话？" },
    { speaker: "{{player}}", text: "……这两个选项有什么冲突吗？" },
    { speaker: "柯桔", text: "哈哈哈哈哈哈。" },
    { speaker: "旁白", text: "哥哥拉过一旁的椅子，在你身边坐了下来。" },
    { speaker: "{{player}}", text: "其实我刚才还想起了一件事情。" },
    { speaker: "{{player}}", text: "2015年夏天，有一天你在家里陪我下了一盘慢棋。" },
    { speaker: "柯桔", text: "嗯。" },
    { speaker: "{{player}}", text: "下完以后，你问我将来想成为一个什么样的职业棋手。" },
    { speaker: "{{player}}", text: "后来我也问了你，问你希望我成为什么样的棋手。" },
    { speaker: "{{player}}", text: "所以我就在想啊……" },
    { speaker: "{{player}}", text: "现在的我，有没有长成当初哥哥所期待的模样呢？" },
    { speaker: "旁白", text: "哥哥想了想，笑着摇了摇头。" },
    { speaker: "柯桔", text: "这个我可回答不了。" },
    { speaker: "{{player}}", text: "为什么？" },
    { speaker: "柯桔", text: "这得问你自己啊。" },
    { speaker: "{{player}}", text: "……你还记得当时说过什么吗？" },
    { speaker: "柯桔", text: "记得啊。" },
    { speaker: "柯桔", text: "我说，希望你以后能做个幸福的棋手。" },
    { speaker: "旁白", text: "时隔六年，再一次从哥哥口中听到这句话，你忽然有些感慨。" },
    { speaker: "{{player}}", text: "那现在呢？" },
    { speaker: "柯桔", text: "现在也一样啊。" },
    { speaker: "柯桔", text: "所以，{{player}}。" },
    { speaker: "旁白", text: "哥哥笑着望向你。" },
    { speaker: "柯桔", text: "这几年，棋下得还开心吗？" }
  ];

  const FLASHBACK_LINES = [
    "开心吗？",
    "你认真地回想起了这六年间发生的许多事情。",
    "那些赢了棋以后，躺在床上依然兴奋得毫无睡意的夜晚。",
    "那些在人前若无其事地笑着，回到房间关上门以后，却忍不住掉下来的眼泪。",
    "第一次独自前往陌生的城市参加比赛，第一次在正式对局中战胜仰慕已久的前辈。",
    "还有许许多多，连具体的日子都已经记不清了的寻常往事。",
    "训练室里争论不休的午后，比赛结束后热热闹闹的晚餐，临睡前还在不断响起的消息提示音。",
    "以及那些出现在这些回忆里，熟悉得不能再熟悉的面孔。",
    "记忆中的他们，有些人还保留着初见时略显青涩的模样。"
  ];

  const HAPPY_CHOICES = [
    {
      label: "嗯，我很幸福。",
      lines: [
        { speaker: "{{player}}", text: "嗯！" },
        { speaker: "{{player}}", text: "哥哥，我很庆幸自己当初选择了下围棋。" },
        { speaker: "旁白", text: "哥哥望着你笑了起来。" },
        { speaker: "柯桔", text: "那就好。" },
        { speaker: "{{player}}", text: "不过，要是以后能再多赢几盘棋就更好了。" },
        { speaker: "柯桔", text: "哈哈哈哈，这个愿望哥哥也有。" }
      ]
    },
    {
      label: "虽然很辛苦，但还是开心的时候更多一点。",
      lines: [
        { speaker: "{{player}}", text: "其实，有好几次我都觉得，下围棋怎么这么辛苦啊。" },
        { speaker: "柯桔", text: "嗯。" },
        { speaker: "{{player}}", text: "不过，刚才仔细想了想……" },
        { speaker: "{{player}}", text: "还是开心的时候更多一点。" },
        { speaker: "柯桔", text: "那就挺好的。" },
        { speaker: "{{player}}", text: "哥哥也是这样吗？" },
        { speaker: "柯桔", text: "嗯，我也是。" }
      ]
    },
    {
      label: "我还不知道。",
      lines: [
        { speaker: "{{player}}", text: "我还不知道。" },
        { speaker: "旁白", text: "你低头拨弄着棋罐里的棋子。" },
        { speaker: "{{player}}", text: "哥哥，我可以过几年再回答你吗？" },
        { speaker: "柯桔", text: "当然可以啊。" },
        { speaker: "{{player}}", text: "那到时候，你记得再问我一次。" },
        { speaker: "柯桔", text: "好。" }
      ]
    }
  ];

  const EGG_MESSAGES = [
    { from: "乐步庭", text: "新年快乐！！！" },
    { from: "段云远", text: "新年快乐！" },
    { from: "明毓行", text: "新年快乐" },
    { from: "齐延煜", text: "新年快乐。" },
    { from: "戈故", text: "新年快乐。" },
    { from: "秦惟礼", text: "大家新年快乐！" },
    { from: "何源桓", redPacket: "恭喜发财，大吉大利" },
    { from: "柏笃", text: "谢谢老板。" },
    { from: "于者辽", text: "新年快乐！" },
    { from: "柯桔", text: "新年快乐！" },
    { from: "乐步庭", text: "今年第一顿聚餐什么时候安排一下？" },
    { from: "明毓行", text: "都行" },
    { from: "段云远", text: "随便" },
    { from: "乐步庭", text: "新的一年你俩能不能有点自己的想法" }
  ];

  function estimateBestRank(peakR){
    const r = Number(peakR) || 2240;
    if (r >= 2735) return 1;
    if (r >= 2700) return Math.max(2, Math.round(5 - (r - 2700) / 10));
    if (r >= 2650) return Math.max(5, Math.round(12 - (r - 2650) / 7));
    if (r >= 2580) return Math.max(12, Math.round(28 - (r - 2580) / 4.5));
    if (r >= 2500) return Math.max(28, Math.round(55 - (r - 2500) / 3));
    if (r >= 2400) return Math.max(55, Math.round(105 - (r - 2400) / 2));
    if (r >= 2300) return Math.max(105, Math.round(180 - (r - 2300) / 1.3));
    return Math.max(180, Math.round(280 - (r - 2200)));
  }

  function computeStats(state, helpers){
    const records = Array.isArray(state.records) ? state.records : [];
    const totalGames = records.length;
    const wins = records.filter(r => r && r.won).length;
    const winRate = totalGames ? ((wins / totalGames) * 100).toFixed(1) + "%" : "—";

    // 最长连胜（records 是 unshift 倒序，反转按时间正序统计）
    let maxStreak = 0, curStreak = 0;
    for (let i = records.length - 1; i >= 0; i--) {
      if (records[i] && records[i].won) { curStreak++; if (curStreak > maxStreak) maxStreak = curStreak; }
      else curStreak = 0;
    }

    // 历史最高等级分
    let peakR = Math.max(Number(state.peakR) || 0, Number(state.R) || 2240);
    (state.annualReports || []).forEach(ar => {
      if (ar && Number.isFinite(Number(ar.endR))) peakR = Math.max(peakR, Number(ar.endR));
      if (ar && Number.isFinite(Number(ar.startR))) peakR = Math.max(peakR, Number(ar.startR));
    });
    let runningR = Number(state.R) || 2240;
    for (const r of records) {
      if (Number.isFinite(runningR)) peakR = Math.max(peakR, runningR);
      runningR -= Number(r && r.deltaR) || 0;
    }
    const bestRank = estimateBestRank(peakR);

    // 冠军统计
    const honors = Array.isArray(state.leagueHonors) ? state.leagueHonors : [];
    const mc = state.milestoneCounts || {};
    const worldChamps = Math.max(
      Number(mc.worldChamp) || 0,
      Number(state.worldOpenChampionCount) || 0,
      honors.filter(h => h && h.kind === "world_final" && h.result === "冠军").length,
      state.worldOpenChampionDate ? 1 : 0
    );
    const worldRunnerUps = Math.max(
      Number(state.worldOpenRunnerUpCount) || 0,
      honors.filter(h => h && h.kind === "world_final" && h.result === "亚军").length
    );
    const domesticChamps = Math.max(
      Number(mc.domesticTitle) || 0,
      honors.filter(h => h && h.kind === "domestic_title").length,
      state.domesticTitleMilestone ? 1 : 0
    );
    const worldSemis = Number(mc.semifinal) || 0;

    // 累计奖金估算（万元）
    const prizeWan = Math.round(
      worldChamps * 180 +
      worldRunnerUps * 60 +
      domesticChamps * 35 +
      worldSemis * 18 +
      wins * 1.2 +
      (totalGames - wins) * 0.35
    );

    // 对手统计
    const oppMap = new Map();
    for (const r of records) {
      if (!r || !r.opponent) continue;
      const name = String(r.opponent).trim();
      if (!name) continue;
      let st = oppMap.get(name);
      if (!st) { st = { name, total: 0, wins: 0, losses: 0 }; oppMap.set(name, st); }
      st.total++;
      if (r.won) st.wins++; else st.losses++;
    }
    const allOpps = [...oppMap.values()];
    const multiOpps = allOpps.filter(x => x.total >= 2);
    const nonBro = allOpps.filter(x => x.name !== "柯桔");
    const nonBroMulti = multiOpps.filter(x => x.name !== "柯桔");

    const mostPlayed = (nonBro.length ? nonBro : allOpps).slice().sort((a, b) => b.total - a.total || b.wins - a.wins)[0] || null;
    const hardestPool = (nonBroMulti.length ? nonBroMulti : nonBro).filter(x => x.losses > 0);
    const hardest = hardestPool.slice().sort((a, b) => (a.wins / a.total) - (b.wins / b.total) || b.losses - a.losses)[0] || null;
    const closestPool = nonBroMulti.length ? nonBroMulti : nonBro;
    const closest = closestPool.slice().sort((a, b) => Math.abs(a.wins - a.losses) - Math.abs(b.wins - b.losses) || b.total - a.total)[0] || null;
    const unbeaten = nonBro.filter(x => x.losses === 0 && x.wins >= 2).sort((a, b) => b.wins - a.wins).slice(0, 4);
    const unbeatenFallback = unbeaten.length ? unbeaten : nonBro.filter(x => x.losses === 0 && x.wins >= 1).sort((a, b) => b.wins - a.wins).slice(0, 4);
    const broStat = oppMap.get("柯桔") || { name: "柯桔", total: 0, wins: 0, losses: 0 };

    // 结局判定
    let endingKey = "end06";
    if (bestRank === 1 && worldChamps >= 2) endingKey = "end01";
    else if (worldChamps >= 1) endingKey = "end02";
    else if (worldRunnerUps >= 1) endingKey = "end03";
    else if (worldSemis >= 1 || domesticChamps >= 1) endingKey = "end04";
    else if (Number(state.rank || 1) >= 5 || peakR >= 2460 || (totalGames >= 20 && wins / Math.max(1, totalGames) >= 0.5)) endingKey = "end05";
    const ending = ENDINGS[endingKey];

    // 最初的愿望判定
    const dream = (state.storyFlags && state.storyFlags.careerDream) || "happy";
    let dreamKey = "happy";
    if (dream === "champion") dreamKey = worldChamps >= 1 ? "champion_yes" : "champion_no";
    else if (dream === "pillar") dreamKey = endingKey !== "end06" ? "pillar_yes" : "pillar_no";
    const dreamObj = DREAM_TEXTS[dreamKey];

    // 生涯重要时间轴
    const careerList = Array.isArray(state.career) ? state.career.slice().reverse() : [];
    const highlights = careerList.filter(c => c && /开始|晋升|夺冠|冠军|亚军|商借|围甲|升段/.test(String(c.text || "")));
    const timeline = (highlights.length ? highlights : careerList).slice(0, 12);

    const unlockedCgs = helpers && typeof helpers.galleryItems === "function"
      ? helpers.galleryItems().filter(x => x.unlocked)
      : [];

    return {
      rankText: helpers && helpers.rankName ? helpers.rankName() : `职业${state.rank || 1}段`,
      peakR: peakR.toFixed(1),
      bestRankText: bestRank === 1 ? "世界第 1 名" : `世界第 ${bestRank} 名`,
      totalGames, wins, winRate, maxStreak,
      worldChamps, domesticChamps,
      prizeText: prizeWan > 0 ? `约 ${prizeWan} 万元` : "初入棋坛积累中",
      mostPlayed, hardest, closest, unbeaten: unbeatenFallback, broStat,
      timeline, unlockedCgs, endingKey, ending, dreamObj
    };
  }

  function buildEpilogueLines(birthMeta){
    const is2003 = Number(birthMeta && birthMeta.year) === 2003;
    return [
      "2015年的夏天，{{startAge}}岁的你，曾经迫不及待地想要长大。",
      "你想去看看哥哥眼中的世界，想认识那些曾经只在棋谱上见过名字的人，想知道自己究竟能够在这条路上走多远。",
      "一转眼，六年过去了。",
      is2003 ? "如今的你，恰好长到了故事开始时，哥哥的年纪。" : "不知不觉间，你已经比故事开始时的哥哥还要年长了。",
      "如果此刻，{{startAge}}岁的你就站在面前，大概又会有许许多多的问题想要问你吧。",
      "有没有成为很厉害的棋手？",
      "有没有交到很多好朋友？",
      "有没有赢过哥哥？",
      "……",
      "还有，长大以后的我，过得开心吗？",
      "关于这些问题，相信你已经有了自己的答案。"
    ];
  }

  let eggTimer = null;
  function clearEggTimer(){ if (eggTimer) { clearTimeout(eggTimer); eggTimer = null; } }

  function initEndingState(state){
    if (!state.endingState) {
      state.endingState = {
        phase: "intro",
        cursor: 0,
        happyChoice: -1,
        eggCount: 0,
        eggSent: false
      };
    }
    return state.endingState;
  }

  function renderView(state, helpers){
    const es = initEndingState(state);
    const { esc, fill, applyFamilySurname, birthMeta, cgSrc } = helpers;
    const stats = computeStats(state, helpers);
    const livingBg = api.ASSETS ? api.ASSETS.getSceneBackground("除夕夜客厅") : "";

    if (es.phase === "intro") {
      const line = fill(INTRO_LINES[es.cursor] || INTRO_LINES[0]);
      return `<section class="ending-stage"><div class="ending-bg" style="background-image:url('${livingBg}')"></div><div class="ending-scrim"></div><article class="ending-dialogue" data-end-next><div class="ending-eyebrow">2021年12月 · 终章序幕</div><p>${esc(line)}</p><button type="button" class="primary-button">继续 ›</button></article></section>`;
    }

    if (es.phase === "stats") {
      const fmtOpp = (o) => o ? `<b>${esc(applyFamilySurname(o.name))}</b>（${o.total} 局 · ${o.wins}胜${o.losses}负）` : "暂无足够对局记录";
      const unbeatenStr = stats.unbeaten.length ? stats.unbeaten.map(x => `<b>${esc(applyFamilySurname(x.name))}</b>（${x.wins}胜0负）`).join("、") : "暂无（强手云集的棋坛，胜负本就难料）";
      const broStr = stats.broStat.total > 0
        ? `而你与哥哥，在正式比赛中共相遇了 <b>${stats.broStat.total}</b> 次，取得了 <b>${stats.broStat.wins}胜${stats.broStat.losses}负</b> 的成绩。`
        : "你与哥哥虽未在正式赛场上相遇，但客厅棋盘上的每一盘复盘，早已成了最难忘的对局。";
      const tlHtml = stats.timeline.length
        ? `<div class="ending-timeline">${stats.timeline.map(c => `<div class="ending-tl-row"><time>${esc(String(c.date || "").slice(0, 7).replace("-", "年") + "月")}</time><span>${esc(fill(c.text))}</span></div>`).join("")}</div>`
        : `<p class="subtle">这六年一步一印，都在棋盘上留下了痕迹。</p>`;
      const cgHtml = stats.unlockedCgs.length
        ? `<div class="ending-cg-strip">${stats.unlockedCgs.map(c => `<figure><img src="${cgSrc(c.file)}" alt="${esc(c.title)}" data-wx-zoom="${esc(cgSrc(c.file))}"><figcaption>${esc(c.title)}</figcaption></figure>`).join("")}</div>`
        : "";
      return `<section class="ending-report-wrap"><div class="ending-report-card">
        <div class="ending-eyebrow">2015 — 2021 · 职业生涯总览</div>
        <h1>我的围棋生涯</h1>
        <div class="ending-stats-grid">
          <div><small>姓名</small><b>${esc(state.name)}</b></div>
          <div><small>当前段位</small><b>${esc(stats.rankText)}</b></div>
          <div><small>最高等级分</small><b>${esc(stats.peakR)}</b></div>
          <div><small>历史最高排名</small><b>${esc(stats.bestRankText)}</b></div>
          <div><small>正式对局数</small><b>${stats.totalGames} 局</b></div>
          <div><small>获胜局数</small><b>${stats.wins} 胜</b></div>
          <div><small>生涯胜率</small><b>${esc(stats.winRate)}</b></div>
          <div><small>最长连胜</small><b>${stats.maxStreak} 连胜</b></div>
          <div><small>世界冠军</small><b>${stats.worldChamps} 冠</b></div>
          <div><small>国内冠军</small><b>${stats.domesticChamps} 冠</b></div>
          <div><small>累计奖金</small><b>${esc(stats.prizeText)}</b></div>
        </div>
        <div class="ending-section">
          <h3>♟️ 棋盘上的相遇</h3>
          <ul class="ending-encounter-list">
            <li>这些年来，与你交手次数最多的棋手是 ${fmtOpp(stats.mostPlayed)}。</li>
            <li>你最难战胜的对手是 ${fmtOpp(stats.hardest)}。</li>
            <li>与你胜负最为接近的棋手是 ${fmtOpp(stats.closest)}。</li>
            <li>你从未输给过的对手有：${unbeatenStr}。</li>
            <li>${broStr}</li>
          </ul>
        </div>
        <div class="ending-section">
          <h3>📜 生涯重要时间轴</h3>
          ${tlHtml}
        </div>
        ${cgHtml ? `<div class="ending-section"><h3>📷 已解锁纪念珍藏（${stats.unlockedCgs.length} 张）</h3>${cgHtml}</div>` : ""}
        <div class="ending-actions"><button type="button" class="primary-button wide" data-end-next>继续回顾 · 翻开人生结局 ›</button></div>
      </div></section>`;
    }

    if (es.phase === "ending") {
      const e = stats.ending;
      return `<section class="ending-report-wrap"><article class="ending-book-card">
        <div class="ending-seal">${esc(e.code)} · 人生结局</div>
        <h1>${esc(e.title)}</h1>
        <p class="ending-sub">${esc(e.subtitle)}</p>
        <div class="ending-prose">${e.paragraphs.map(p => `<p>${esc(fill(p))}</p>`).join("")}</div>
        <div class="ending-actions"><button type="button" class="primary-button wide" data-end-next>回望最初的愿望 ›</button></div>
      </article></section>`;
    }

    if (es.phase === "dream") {
      const d = stats.dreamObj;
      return `<section class="ending-report-wrap"><article class="ending-book-card">
        <div class="ending-seal">${esc(d.status)}</div>
        <h1>${esc(d.heading)}</h1>
        <div class="ending-prose">${d.paragraphs.map(p => `<p>${esc(fill(p))}</p>`).join("")}</div>
        <div class="ending-actions"><button type="button" class="primary-button wide" data-end-next>回到房间 ›</button></div>
      </article></section>`;
    }

    if (es.phase === "brother") {
      const step = BROTHER_TALK_1[es.cursor] || BROTHER_TALK_1[0];
      const sp = fill(step.speaker), txt = fill(step.text);
      const isPlayer = sp === state.name || step.speaker === "{{player}}";
      const isBro = sp === applyFamilySurname("柯桔") || step.speaker === "柯桔";
      const portrait = isPlayer ? api.ASSETS.getPortrait("player", state.hairStyle, txt) : isBro ? api.ASSETS.getPortrait("kejie", "long", txt) : "";
      return `<section class="ending-stage"><div class="ending-bg" style="background-image:url('${livingBg}')"></div><div class="ending-scrim"></div>${portrait ? `<div class="stage-portrait ${isPlayer ? "player-portrait" : "brother-portrait"}"><img src="${portrait}" alt="${esc(sp)}"><span>${esc(isBro ? "哥哥" : state.name)}</span></div>` : ""}<article class="ending-dialogue" data-end-next><div class="ending-speaker">${esc(sp)}</div><p>${esc(txt)}</p><button type="button" class="primary-button">下一句 ›</button></article></section>`;
    }

    if (es.phase === "flashback") {
      const cgs = stats.unlockedCgs;
      const cg = cgs.length ? cgs[es.cursor % cgs.length] : null;
      const bgStyle = cg ? `background-image:url('${cgSrc(cg.file)}')` : `background-image:url('${livingBg}')`;
      const txt = fill(FLASHBACK_LINES[es.cursor] || FLASHBACK_LINES[0]);
      return `<section class="ending-stage is-flashback-ending"><div class="ending-bg ending-cg-fade" style="${bgStyle}"></div><div class="ending-scrim dark"></div><div class="flashback-badge"><i></i>六年回忆 · FLASHBACK</div><article class="ending-dialogue" data-end-next><div class="ending-eyebrow">回忆闪回（${es.cursor + 1} / ${FLASHBACK_LINES.length}）</div><p>${esc(txt)}</p><button type="button" class="primary-button">继续 ›</button></article></section>`;
    }

    if (es.phase === "happy_choice") {
      return `<section class="ending-stage"><div class="ending-bg" style="background-image:url('${livingBg}')"></div><div class="ending-scrim"></div><article class="ending-dialogue ending-choice-box"><div class="ending-eyebrow">2021年12月31日</div><h2>这些年来，我是一名幸福的棋手吗？</h2><div class="branch-list story-choices">${HAPPY_CHOICES.map((c, i) => `<button type="button" class="branch-choice" data-end-happy="${i}"><span class="branch-num">0${i + 1}</span><b>${esc(c.label)}</b></button>`).join("")}</div></article></section>`;
    }

    if (es.phase === "happy_reply") {
      const ch = HAPPY_CHOICES[es.happyChoice] || HAPPY_CHOICES[0];
      const step = ch.lines[es.cursor] || ch.lines[0];
      const sp = fill(step.speaker), txt = fill(step.text);
      const isPlayer = sp === state.name || step.speaker === "{{player}}";
      const isBro = sp === applyFamilySurname("柯桔") || step.speaker === "柯桔";
      const portrait = isPlayer ? api.ASSETS.getPortrait("player", state.hairStyle, txt) : isBro ? api.ASSETS.getPortrait("kejie", "long", txt) : "";
      return `<section class="ending-stage"><div class="ending-bg" style="background-image:url('${livingBg}')"></div><div class="ending-scrim"></div>${portrait ? `<div class="stage-portrait ${isPlayer ? "player-portrait" : "brother-portrait"}"><img src="${portrait}" alt="${esc(sp)}"><span>${esc(isBro ? "哥哥" : state.name)}</span></div>` : ""}<article class="ending-dialogue" data-end-next><div class="ending-speaker">${esc(sp)}</div><p>${esc(txt)}</p><button type="button" class="primary-button">下一句 ›</button></article></section>`;
    }

    if (es.phase === "epilogue") {
      const lines = buildEpilogueLines(birthMeta());
      const txt = fill(lines[es.cursor] || lines[0]);
      return `<section class="ending-stage ending-epilogue-dark"><article class="ending-center-prose" data-end-next><div class="ending-eyebrow">终章</div><p>${esc(txt)}</p><small class="tap-hint">点击任意处继续</small></article></section>`;
    }

    if (es.phase === "title_end") {
      return `<section class="ending-stage ending-curtain"><div class="ending-title-fin" data-end-next><div class="ending-fin-stone">⚫</div><h1>《${esc(state.name)}的围棋人生》</h1><div class="ending-fin-word">完</div><small class="tap-hint">点击继续</small></div></section>`;
    }

    if (es.phase === "egg") {
      const shown = EGG_MESSAGES.slice(0, es.eggCount);
      const allShown = es.eggCount >= EGG_MESSAGES.length;
      const msgHtml = shown.map(m => {
        const sender = applyFamilySurname(m.from);
        const av = api.getAvatar ? api.getAvatar(m.from, "wechat") : "";
        const body = m.redPacket
          ? `<div class="egg-redpacket"><span class="egg-rp-icon">🧧</span><div><b>${esc(m.redPacket)}</b><small>微信红包</small></div></div>`
          : `<div class="bubble">${esc(m.text)}</div>`;
        return `<div class="bubble-row"><i class="chat-avatar icon-avatar"><img src="${av}" alt="${esc(sender)}"></i><div class="bubble-content"><div class="chat-sender">${esc(sender)}</div>${body}</div></div>`;
      }).join("") + (es.eggSent ? `<div class="bubble-row mine"><div class="bubble-content"><div class="bubble">新年快乐呀大家！</div><small class="message-status">已发送</small></div><i class="chat-avatar icon-avatar"><img src="${api.getAvatar("player", "wechat")}" alt="${esc(state.name)}"></i></div>` : "");
      return `<section class="ending-stage ending-egg-wrap"><div class="ending-egg-phone">
        <header class="ending-egg-head"><b>🍲 饭醉团伙</b><small>2022年1月1日 00:00</small></header>
        <div class="ending-egg-list" id="eggBubbleList">${msgHtml}</div>
        <footer class="ending-egg-foot">${es.eggSent
          ? `<button type="button" class="primary-button wide" data-end-next>收起手机 ›</button>`
          : allShown
            ? `<button type="button" class="primary-button wide" data-end-egg-send>💬 发送：新年快乐呀大家！</button>`
            : `<span class="subtle">群里消息不断弹出中…</span>`}</footer>
      </div></section>`;
    }

    // final_quote
    return `<section class="ending-stage ending-curtain"><div class="ending-final-quote">
      <p>愿许多年以后，当你回过头来看自己走过的这一路，</p>
      <p>开心的事情总比难过的事情多一些。</p>
      <p class="ending-final-bless">愿你拥有幸福的一生。</p>
      <button type="button" class="primary-button ending-home-btn" data-end-finish>回到初始页面</button><p style="margin:10px 0 0;font-size:12px;opacity:.72">返回初始页面将清空本次通关存档，方便开启新局</p>
    </div></section>`;
  }

  function advance(state, helpers, onRender, onFinish){
    const es = initEndingState(state);
    if (es.phase === "intro") {
      if (es.cursor < INTRO_LINES.length - 1) es.cursor++;
      else { es.phase = "stats"; es.cursor = 0; }
    } else if (es.phase === "stats") {
      es.phase = "ending"; es.cursor = 0;
    } else if (es.phase === "ending") {
      es.phase = "dream"; es.cursor = 0;
    } else if (es.phase === "dream") {
      es.phase = "brother"; es.cursor = 0;
    } else if (es.phase === "brother") {
      if (es.cursor < BROTHER_TALK_1.length - 1) es.cursor++;
      else { es.phase = "flashback"; es.cursor = 0; }
    } else if (es.phase === "flashback") {
      if (es.cursor < FLASHBACK_LINES.length - 1) es.cursor++;
      else { es.phase = "happy_choice"; es.cursor = 0; }
    } else if (es.phase === "happy_reply") {
      const ch = HAPPY_CHOICES[es.happyChoice] || HAPPY_CHOICES[0];
      if (es.cursor < ch.lines.length - 1) es.cursor++;
      else { es.phase = "epilogue"; es.cursor = 0; }
    } else if (es.phase === "epilogue") {
      const lines = buildEpilogueLines(helpers.birthMeta());
      if (es.cursor < lines.length - 1) es.cursor++;
      else {
        es.phase = "title_end"; es.cursor = 0;
        if (api.sfx) api.sfx.play("stone", 0.72);
      }
    } else if (es.phase === "title_end") {
      es.phase = "egg"; es.cursor = 0; es.eggCount = 1; es.eggSent = false;
      if (api.sfx) api.sfx.playSnippet("vibrate", 900, 0.42);
      scheduleEgg(state, onRender);
    } else if (es.phase === "egg" && es.eggSent) {
      es.phase = "final_quote";
    }
    if (api.engine && api.engine.save) api.engine.save(state);
    if (onRender) onRender();
  }

  function scheduleEgg(state, onRender){
    clearEggTimer();
    const es = initEndingState(state);
    if (es.phase !== "egg" || es.eggCount >= EGG_MESSAGES.length) return;
    eggTimer = setTimeout(() => {
      eggTimer = null;
      if (!state.endingState || state.endingState.phase !== "egg") return;
      state.endingState.eggCount++;
      if (api.sfx && state.endingState.eggCount % 3 === 1) api.sfx.play("msgNotify", 0.25);
      if (onRender) onRender();
      scheduleEgg(state, onRender);
    }, 480);
  }

  function bindEvents(state, helpers, onRender, onFinish){
    const es = initEndingState(state);
    document.querySelectorAll("[data-end-next]").forEach(el => {
      el.onclick = () => advance(state, helpers, onRender, onFinish);
    });
    document.querySelectorAll("[data-end-happy]").forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        es.happyChoice = Number(btn.dataset.endHappy) || 0;
        es.phase = "happy_reply";
        es.cursor = 0;
        if (api.engine && api.engine.save) api.engine.save(state);
        if (onRender) onRender();
      };
    });
    document.querySelectorAll("[data-end-egg-send]").forEach(btn => {
      btn.onclick = () => {
        clearEggTimer();
        es.eggSent = true;
        if (api.sfx) api.sfx.playSnippet("typing", 550, 0.36);
        if (api.engine && api.engine.save) api.engine.save(state);
        if (onRender) onRender();
      };
    });
    document.querySelectorAll("[data-end-finish]").forEach(btn => {
      btn.onclick = () => {
        clearEggTimer();
        if (api.sfx) api.sfx.play("confirm", 0.4);
        if (onFinish) onFinish();
      };
    });
    if (es.phase === "egg") {
      const bl = document.getElementById("eggBubbleList");
      if (bl) bl.scrollTop = bl.scrollHeight;
      if (es.eggCount < EGG_MESSAGES.length && !eggTimer) scheduleEgg(state, onRender);
    }
  }

  api.endingEngine = { computeStats, renderView, bindEvents, clearEggTimer };
})(window);
