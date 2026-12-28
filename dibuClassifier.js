(function (root) {
  "use strict";
  var api = (root.QiluRPG = root.QiluRPG || {});

  // 归一化（仅用于识别，界面始终展示玩家原话）
  function normalize(raw) {
    var s = String(raw || "");
    // 全角转半角（ASCII 区间 + 全角空格）
    var out = "";
    for (var i = 0; i < s.length; i++) {
      var code = s.charCodeAt(i);
      if (code === 0x3000) out += " ";
      else if (code >= 0xff01 && code <= 0xff5e) out += String.fromCharCode(code - 0xfee0);
      else out += s[i];
    }
    return out.replace(/\s+/g, " ").trim();
  }

  function stripPunct(s) {
    return s.replace(/[\s,，.。!！?？;；:：、~～\-—·…"'“”‘’()（）\[\]【】]/g, "");
  }

  function hasAiEntity(s, fullLower) {
    var low = s.toLowerCase();
    if (/深弈|deepgo|deep\s*go|人工智能|\bai\b|(?<![a-z])ai(?![a-z])|围棋程序|围棋软件/.test(low)) return true;
    if (/机器|电脑|程序/.test(low) && /棋|赢|输|讨厌|欺负|烦|恨|坏|下/.test(fullLower)) return true;
    if (/它/.test(s) && /深弈|deepgo|人工智能|(?<![a-z])ai(?![a-z])|机器|程序/.test(fullLower)) return true;
    return false;
  }

  function stripLeadingVocative(clause) {
    return clause.replace(/^(?:(?:亲爱的)?(?:哥哥+|哥+|柯桔(?:九段)?|老哥)[，,、\s]*)+/, "").trim();
  }

  function isQuestionClause(clause) {
    return /[?？]$/.test(clause) || /(?:吗|么|呢)[?？!！]?$/.test(clause) || /是不是|还好吗|难受吗|哭了吗|想哭吗|冷不冷|累不累/.test(clause);
  }

  function isDoubleNeg(clause) {
    return /不是不|并不是不|并非不|没有不/.test(clause);
  }

  function bridgeFor(id, variant, isLongAmbiguous) {
    if (id === 16) return "silent";
    if (id === 14 || id === 15) return "fumbled";
    if (id === 21) return "joke";
    if (id === 26) return "mutual";
    if (id === 28) return isLongAmbiguous ? "ambiguous" : "fumbled";
    return "comfort";
  }

  function classifyIntent(rawText) {
    var norm = normalize(rawText);
    var low = norm.toLowerCase();
    var bare = stripPunct(norm);

    // ===== P0 控制层：空输入 / 纯省略号 / 明确沉默 =====
    if (!norm || /^[.。…·\s]+$/.test(norm) || /^(?:什么也不说|什么都不说|不说话|沉默|不想说|不说了)$/.test(bare)) {
      return { id: 16, variant: null, bridge: "silent", confidence: "high", reason: "P0:silent" };
    }

    // 纯表情独立判断（仅在去掉表情后无文字时作为轻信号）
    var noEmoji = bare.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, "");
    if (!noEmoji) {
      if (/[😭😢🥺😿]/u.test(norm)) return { id: 26, variant: null, bridge: "mutual", confidence: "medium", reason: "emoji:cry" };
      if (/🫂/u.test(norm)) return { id: 27, variant: null, bridge: "comfort", confidence: "medium", reason: "emoji:hug" };
      if (/[❤️❤💖💗💕💓]/u.test(norm)) return { id: 18, variant: null, bridge: "comfort", confidence: "medium", reason: "emoji:love" };
      return { id: 28, variant: null, bridge: "fumbled", confidence: "low", reason: "P5:punct_or_symbol" };
    }

    // ===== P1 彩蛋或高风险强分流（均带否定与对象保护） =====
    // 13 棋运昌盛
    if (/棋运昌盛|棋运长虹/.test(norm)) {
      var neg13 = /(?:不|别|没)祝.*棋运|祝(?:我自己|我个人|我)棋运/.test(norm);
      if (!neg13) {
        return { id: 13, variant: null, bridge: "comfort", confidence: "high", reason: "P1:qiyun" };
      }
    }

    // 14 只想叫一声哥哥（严格纯称呼或明确表达“只想叫你一声”）
    var neg14 = /不叫|别叫|不想叫/.test(norm);
    if (!neg14) {
      if (/^(?:哥哥+|哥+|柯桔|老哥)(?:呀|啊|呢|诶|喂)?$/.test(bare) ||
          /(?:只是|只想|只需要|就想|单纯想)叫(?:你|哥哥|一声)?(?:哥哥|一声)?/.test(bare)) {
        return { id: 14, variant: null, bridge: "fumbled", confidence: "high", reason: "P1:call_brother" };
      }
    }

    // 20B 替哥哥赢回来
    if (/(?:替|帮|代|为)(?:哥哥|哥|你)?(?:把这盘|把棋)?.*(?:赢回来|赢它|打败它|击败它|报仇|扳回来)/.test(norm) ||
        /(?:以后|将来|以后由)我(?:来)?(?:替|帮|为)?(?:哥哥|你)?(?:赢回来|打败它|击败它)/.test(norm)) {
      var bad20b = /(?:不替|不帮|不会替|不想替|哥哥替我|你替我|哥替我)/.test(norm);
      if (!bad20b) {
        return { id: 20, variant: "B", bridge: "comfort", confidence: "high", reason: "P1:win_back" };
      }
    }

    // 21B 纸巾收费
    if (/(?:纸巾|面巾纸).*(?:两块|一块|几块|块钱|收费|收钱|给钱|付钱|买单|欠着|记账|算账)|(?:两块|一块|收费|收钱|欠着|记账).*(?:纸巾|面巾纸)/.test(norm)) {
      var bad21b = /免费|不要钱|不收费|不收钱|白送/.test(norm);
      if (!bad21b) {
        return { id: 21, variant: "B", bridge: "joke", confidence: "high", reason: "P1:tissue_fee" };
      }
    }

    // ===== 分句 =====
    var rawClauses = norm
      .split(/[，,。！!？?；;…\n]+/)
      .map(function (c) { return c.trim(); })
      .filter(Boolean);
    // 进一步按转折词拆分，防止前后半句主语/情绪混叠
    var clauses = [];
    for (var ci = 0; ci < rawClauses.length; ci++) {
      var parts = rawClauses[ci].split(/(?=(?:但是|不过|可是|只是|但|可))/);
      for (var pi = 0; pi < parts.length; pi++) {
        var pt = parts[pi].trim();
        if (pt) clauses.push(pt);
      }
    }
    if (!clauses.length) clauses = [norm];

    // 检测全局严肃语境（用于压制 21A 善意玩笑）
    var hasSeriousContext = /心疼|难受|加油|抱抱|拥抱|对不起|别哭|不哭|陪你|站你这边|站在你这边|永远支持|永远相信|骄傲|自豪|输了也没关系|努力|想哭|很厉害|下得很好/.test(norm);

    // 类别得分：记录每类最高单句分、命中句数、是否最后一句命中、以及变体
    var bestScore = {};
    var hitCount = {};
    var tailHit = {};
    var variantPick = {};

    function addScore(id, sc, isLast, variant) {
      if (sc <= 0) return;
      if (!bestScore[id] || sc > bestScore[id]) {
        bestScore[id] = sc;
        if (variant) variantPick[id] = variant;
      }
      hitCount[id] = (hitCount[id] || 0) + 1;
      if (isLast && sc >= 3.5) tailHit[id] = true;
    }

    var saw08 = false, saw17 = false;

    for (var i = 0; i < clauses.length; i++) {
      var rawC = clauses[i];
      var c = stripLeadingVocative(rawC);
      if (!c) continue;
      var isLast = (i === clauses.length - 1);
      var qMark = isQuestionClause(rawC) || (isLast && /[?？]$/.test(norm));
      var dblNeg = isDoubleNeg(c);
      if (dblNeg) continue; // 双重否定保守跳过，宁可兜底 28

      // --- 01 很努力 ---
      if (/努力|尽力|拼了|拼尽|辛苦了|付出了很多|够拼|已经很拼/.test(c)) {
        var neg01 = /(?:不觉得|没有|没觉得|不够|不太)(?:你|哥哥)?.*(?:努力|尽力|拼)|(?:^|[，,。！!？?])(?:我|自己)(?:也|已经|真的|很|会|要|一直|正在){1,3}.*(?:努力|尽力|拼)/.test(rawC);
        var broSubj01 = /你|哥哥|哥/.test(rawC) || !/^我/.test(c);
        if (!neg01 && broSubj01) {
          addScore(1, /(?:知道|看见|看到)?(?:你|哥哥|哥)?(?:已经)?(?:很|太|够|非常|真的)?(?:努力|尽力|拼尽全力|辛苦了)/.test(c) ? 4.4 : 3.5, isLast);
        }
      }

      // --- 02 下得很好 ---
      if (/下得好|下得很好|下得不错|下得太好了|下得很棒|表现.*(?:很好|很棒|不错)|很棒|第二盘|(?:已经|真的|非常|太|挺)(?:很|真的)?厉害/.test(c)) {
        var neg02 = /(?:不觉得|没觉得|不是|没)(?:你|哥哥)?.*(?:下得好|厉害|很棒)|(?:^|[，,。！!？?])(?:我|自己)(?:今天|昨天|刚才|也|已经|真的|一直|这次)*(?:下得|表现得?|很)(?:很|非常|挺|太)?(?:好|厉害|棒|不错)/.test(rawC);
        var isRankFirst = /心里.*(?:第一|最厉害)|最厉害的棋手|永远.*第一|是最厉害的/.test(c);
        if (!neg02 && !isRankFirst) {
          addScore(2, /下得(?:很|非常|真|太|特别)?(?:好|棒|不错)|第二盘|表现.*(?:好|棒|不错)|(?:已经|真的|非常)(?:很|真的)?厉害/.test(c) ? 4.4 : 3.6, isLast);
        }
      }

      // --- 03 心疼哥哥 ---
      if (/心疼|替你难受|替哥哥难受|看你这样好难受|看着好难受|好心痛|心痛/.test(c)) {
        var neg03 = /(?:不|没)心疼|(?:哥哥|哥|你)(?:好|很)?心疼我/.test(rawC);
        if (!neg03) {
          addScore(3, /心疼|替(?:你|哥哥)难受|看(?:你|哥哥)这样/.test(c) ? 4.5 : 3.6, isLast);
        }
      }

      // --- 04 输了没关系 ---
      if (/没关系|没事|不要紧|无所谓|没关系啦|输了也没事|输了没关系|胜败乃兵家常事|输赢不重要/.test(c)) {
        var isNotCry = /别哭|不哭|不要哭|不用忍|想哭就哭|不用道歉|不需要道歉/.test(c);
        if (!isNotCry) {
          var sc04 = /(?:输了|输掉|这盘|胜负|胜败|输赢).*(?:没关系|没事|不要紧|无所谓|不重要)|(?:没关系|没事).*(?:输了|输掉)/.test(c) ? 4.6 : 4.0;
          addScore(4, sc04, isLast);
        }
      }

      // --- 05 我也好想让哥哥赢 ---
      if (/(?:我也|我真的|我好|多想|真想|希望|盼着).*(?:你(?:能)?赢|哥哥(?:能)?赢|让你赢|让哥哥赢)|(?:你|哥哥)能赢就好了/.test(c)) {
        var neg05 = /(?:不想|不希望)(?:你|哥哥)(?:能)?赢/.test(c);
        if (!neg05) {
          addScore(5, 4.5, isLast);
        }
      }

      // --- 06 我永远站在你这边 ---
      if (/站(?:在)?(?:你|哥哥)这边|陪(?:着)?你|陪(?:在)?(?:你|哥哥)身边|一直在(?:你|哥哥)身边|永远支持|一直支持|一直相信|永远相信|我相信你|我支持你|站你这边/.test(c)) {
        var bad06 = /(?:不相信|不支持|不会陪|不再相信)|(?:哥哥|你)(?:会|永远)?站(?:在)?我这边|(?:哥哥|你)陪着我/.test(c);
        if (!bad06) {
          addScore(6, 4.5, isLast);
        }
      }

      // --- 07 为你感到骄傲 ---
      if (/骄傲|自豪|以你为荣|以哥哥为荣/.test(c)) {
        var bad07 = /(?:不为你|不会为你|不是为你)(?:骄傲|自豪)/.test(c);
        if (!bad07) {
          addScore(7, 4.7, isLast);
        }
      }

      // --- 08 想哭就哭吧 ---
      if (/想哭就哭|可以哭|不用忍|别忍着|不用憋着|别憋着|哭出来吧|哭吧/.test(c)) {
        var bad08 = /(?:我也|我想哭|不想哭|不许哭|别哭了)/.test(c);
        if (!bad08 && !qMark) {
          saw08 = true;
          addScore(8, 4.8, isLast);
        }
      }

      // --- 09 担心身体 ---
      if (/还好吗|难受吗|不舒服|手抖|冷不冷|冷吗|累不累|累了吧|歇会儿|休息一下|保重|注意身体|去医院|胃疼|头疼|发烧|喝点热水|穿衣服/.test(c)) {
        var bad09 = /^我(?:好|很|有点)?(?:难受|冷|累|不舒服)/.test(c);
        if (!bad09) {
          addScore(9, /(?:你|哥哥|哥)?(?:是不是)?(?:很|好)?(?:难受吗|还好吗|不舒服|手抖|冷吗|冷不冷|累不累|注意身体|保重|去医院|歇会儿|休息)/.test(c) ? 4.5 : 3.8, isLast);
        }
      }

      // --- 10 鼓励继续下棋 ---
      if (/加油|还没下完|还没结束|继续下|别放弃|不要放弃|振作|下一盘|坚持住|撑住|调整一下/.test(c)) {
        var bad10 = /不加油|放弃吧/.test(c);
        if (!bad10) {
          addScore(10, /(?:加油|还没下完|还没结束|别放弃|不要放弃|继续下|下一盘)/.test(c) ? 4.4 : 3.6, isLast);
        }
      }

      // --- 11 你永远是我心里的第一 ---
      if (/(?:我心里|在我心里|永远是|不管怎样|无论如何).*(?:第一|最厉害|最棒|最强)|最厉害的棋手|(?:你|哥哥)(?:真的|永远)?是最厉害的|心中第一|心目中第一/.test(c)) {
        var bad11 = /不是第一|不再是第一/.test(c);
        if (!bad11) {
          addScore(11, 4.6, isLast);
        }
      }

      // --- 12 讨厌 AI / 替哥哥委屈 ---
      if (hasAiEntity(c, low) && /讨厌|烦死|可恶|坏蛋|太欺负|欺负人|过分|气死|委屈|不公平|破机器|臭|恨/.test(c)) {
        var bad12 = /(?:不讨厌|不恨|喜欢)(?:它|ai|阿尔法|深弈|deepgo)|讨厌(?:哥哥|你|小狗)/.test(c.toLowerCase());
        if (!bad12) {
          addScore(12, 4.9, isLast);
        }
      }

      // --- 15 不知道该如何安慰 ---
      if (/不知道(?:该)?(?:说些什么|说什么|怎么说|怎么安慰|如何安慰|怎么讲)|不会安慰|嘴笨|词穷|说不出安慰/.test(c)) {
        var bad15 = /不知道为什么(?:想哭|难过)/.test(c);
        if (!bad15) {
          addScore(15, 4.7, isLast);
        }
      }

      // --- 17 笨拙地哄哥哥不要哭 ---
      if (/不哭了|别哭|不要哭|不许哭|别难过了|不要难过|不哭好不好|擦擦眼泪|擦眼泪/.test(c)) {
        var bad17 = /^我(?:不哭|没哭|不会哭)/.test(c);
        if (!bad17 && !/不哭了吗/.test(c)) {
          saw17 = true;
          addScore(17, /(?:不哭|别哭|不要哭|不许哭|擦擦眼泪)/.test(c) ? 4.8 : 4.2, isLast);
        }
      }

      // --- 18 向哥哥表达亲情 ---
      if (/(?:好喜欢你|最喜欢你|我喜欢你|我爱你|好爱你|最爱你|喜欢哥哥|爱哥哥|最好的哥哥|有你这个哥哥真好)/.test(c)) {
        var bad18 = /(?:不喜欢|不爱|喜欢看你下棋|喜欢你下棋|喜欢哥哥下棋|喜欢下棋)/.test(c);
        if (!bad18) {
          addScore(18, 4.5, isLast);
        }
      }

      // --- 19A 想回家 / 19B 请吃饭 ---
      if (/(?:我们|咱们|一起|带你)?回家|回去吧|回纹枰市/.test(c)) {
        if (!/不想回家|不回家/.test(c)) {
          addScore(19, 4.5, isLast, "A");
        }
      }
      if (/(?:我请你|我请客|请你吃|带你吃|请哥哥吃|吃好吃的|吃顿好的|吃大餐|去吃火锅|去吃烤肉|一起吃饭)/.test(c)) {
        if (!/(?:哥哥|你)请我|不想吃/.test(c)) {
          addScore(19, 4.6, isLast, "B");
        }
      }

      // --- 20A 一起研究围棋 ---
      if (/一起(?:研究|摆棋|复盘|下棋|学|拆解|拆棋)|回来(?:我们|咱俩)?一起(?:摆|研究|复盘)/.test(c)) {
        if (!/不想一起|不一起/.test(c)) {
          addScore(20, 4.6, isLast, "A");
        }
      }

      // --- 21A 善意玩笑（严格防止严肃语境误伤） ---
      if (!hasSeriousContext) {
        if (/(?:小花猫|花猫|泪人|水龙头|哭鼻子|鼻涕泡|丑死了|逗你|开玩笑|笑一个|笑一笑|别绷着脸)/.test(c)) {
          addScore(21, 4.7, isLast, "A");
        }
      }

      // --- 22 没有对不起任何人 ---
      if (/(?:不需要|不用|不必|别)(?:向任何人)?道歉|没有对不起(?:任何人|大家|谁)|没人(?:会)?怪你|没有人(?:会)?怪你|不是你的错|别自责|不用自责|我不怪你/.test(c)) {
        var bad22 = /^我(?:没有对不起|向你道歉|对不起你)|^(?:哥哥[，,]?)?对不起/.test(rawC.replace(/\s+/g, ""));
        if (!bad22) {
          addScore(22, 4.7, isLast);
        }
      }

      // --- 23 想成为像你一样 ---
      if (/(?:想成为|要成为|也想变成|长大想变成).*(?:像你一样|你这样|像哥哥一样)|像你一样的(?:棋手|人)/.test(c)) {
        if (!/不想成为|不要成为|不想像你/.test(c)) {
          addScore(23, 4.6, isLast);
        }
      }

      // --- 24 希望哥哥开心 ---
      if (/(?:希望|只想|只希望|只要)(?:哥哥|你)?(?:能)?(?:开心|高高兴兴|快快乐乐|天天开心)|(?:哥哥|你)?开开心心(?:的)?就好|你开心我就开心/.test(c)) {
        if (!/不希望.*开心/.test(c)) {
          addScore(24, 4.6, isLast);
        }
      }

      // --- 25 我会一直看着你下棋 ---
      if (/(?:一直|永远|继续|还想|以后也)?看(?:着)?(?:你|哥哥)(?:下棋|比赛|下很多年|下很多很多年)|一直看你下|喜欢(?:你|哥哥)下棋/.test(c)) {
        var bad25 = /(?:哥哥|你)(?:会|一直)?看(?:着)?我下棋|不想看你下棋/.test(c);
        if (!bad25) {
          addScore(25, 4.7, isLast);
        }
      }

      // --- 26 玩家自己也哭了 ---
      if (/(?:我也|我自己也?|我好|我有点|怎么办.*我).*(?:想哭|哭了|难过|掉眼泪|眼泪出来了|鼻子好酸|鼻酸|忍不住哭)|我(?:也)?哭了|我想哭/.test(c)) {
        var bad26 = /我不想哭|我没哭|我不难过|(?:你|哥哥)(?:是不是)?(?:难受|想哭)/.test(c);
        if (!bad26) {
          addScore(26, 4.8, isLast);
        }
      }

      // --- 27 想要拥抱 ---
      if (/抱抱|抱一下|拥抱|抱紧|抱一抱|让我抱|想抱你|可以抱你吗/.test(c)) {
        if (!/不想抱|别抱|不要抱/.test(c)) {
          addScore(27, 4.8, isLast);
        }
      }
    }

    // 冲突保护：08（想哭就哭）与 17（别哭/不哭）同时命中 -> 硬冲突返回 28
    if (saw08 && saw17) {
      return { id: 28, variant: null, bridge: norm.length >= 20 ? "ambiguous" : "fumbled", confidence: "low", reason: "conflict:08_vs_17" };
    }

    // 19A 与 19B 同时强命中且无明确侧重 -> 28
    var has19A = /(?:我们|咱们|一起|带你)?回家|回去吧|回纹枰市/.test(norm) && !/不想回家/.test(norm);
    var has19B = /(?:我请你|我请客|请你吃|带你吃|请哥哥吃|吃好吃的|吃大餐)/.test(norm) && !/(?:哥哥|你)请我/.test(norm);
    if (has19A && has19B) {
      var lastC = clauses[clauses.length - 1] || "";
      if (/(?:吃|请客|请哥哥)/.test(lastC) && !/回家|回去/.test(lastC)) variantPick[19] = "B";
      else if (/(?:回家|回去)/.test(lastC) && !/(?:吃|请客)/.test(lastC)) variantPick[19] = "A";
      else delete bestScore[19];
    }

    // 计算最终排名（单句最高分 + 重复最多 +0.5 + 句尾加权 +1.0）
    var ranked = [];
    var ids = Object.keys(bestScore);
    for (var k = 0; k < ids.length; k++) {
      var cid = Number(ids[k]);
      var finalScore = bestScore[cid] + (hitCount[cid] > 1 ? 0.5 : 0) + (tailHit[cid] ? 1.0 : 0);
      ranked.push({ id: cid, score: finalScore, variant: variantPick[cid] || null });
    }
    ranked.sort(function (a, b) { return b.score - a.score; });

    var isLong = norm.length >= 30;
    if (!ranked.length) {
      return { id: 28, variant: null, bridge: isLong ? "ambiguous" : "fumbled", confidence: "low", reason: "P5:no_match" };
    }

    var top = ranked[0];
    var second = ranked[1] || { id: 0, score: 0 };
    var gap = top.score - second.score;
    var highRisk = { 8: 1, 12: 1, 17: 1, 21: 1, 26: 1, 27: 1 };
    var minScore = highRisk[top.id] ? 4.5 : 4.0;
    var minGap = isLong ? 1.25 : (highRisk[top.id] ? 1.25 : 1.0);

    // 句尾明确动作/彩蛋在长句多情绪时，只要分差 >= 0.8 即可放行（否则保守兜底 28）
    if (second.score > 0 && gap < minGap) {
      if (!(tailHit[top.id] && !tailHit[second.id] && gap >= 0.8)) {
        return {
          id: 28,
          variant: null,
          bridge: isLong || second.score >= 3.5 ? "ambiguous" : "fumbled",
          confidence: "low",
          reason: "P5:tie_gap(" + top.id + ":" + top.score.toFixed(1) + " vs " + second.id + ":" + second.score.toFixed(1) + ")"
        };
      }
    }

    if (top.score < minScore) {
      return { id: 28, variant: null, bridge: isLong ? "ambiguous" : "fumbled", confidence: "low", reason: "P5:low_score" };
    }

    return {
      id: top.id,
      variant: top.variant,
      bridge: bridgeFor(top.id, top.variant, false),
      confidence: top.score >= 5.2 ? "high" : "medium",
      reason: "match:" + top.id + (top.variant || "") + "(" + top.score.toFixed(1) + ")"
    };
  }

  api.dibuClassifier = {
    classifyIntent: classifyIntent,
    normalize: normalize
  };
})(typeof window !== "undefined" ? window : globalThis);
