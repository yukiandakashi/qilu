/**
 * 棋路 · 2015 年 6 月第一周 | 初始棋风判定 v1.0
 * 浏览器直接引入后用 QiluStyle.evaluate("ABBCB")，Node 可用 require。
 * 只接收五个选项，按当前答案重新计算。允许回退改选。无随机数，不修改存档和棋力。
 * 在第五题后计算，复盘时按 id 播放 01–12 中的一段，再汇入 s77。
 * 建议随档保留 version、answers、id、axes。条件只管这次开局，不应永久锁定流派。
 * 诊断：QiluStyle.audit()。直接运行 node qilu-style.js 可打印全部分支的覆盖结果。
 */
(function (root, make) {
  "use strict";
  const api = make();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
    if (typeof require !== "undefined" && require.main === module) console.table(api.audit());
  } else {
    root.QiluStyle = api;
  }
})(globalThis, function () {
  "use strict";
  const version = "1.0";
  const keys = ["influence", "combat", "solidity", "complexity", "initiative"];
  // 顺序固定。每轴初始 50，0 代表左端，100 代表右端。所有分值均为偏好。
  const labels = ["实地 → 外势", "避战 → 力战", "轻灵 → 厚实", "简明 → 复杂", "后发 → 主动"];
  const options = [
    { // 第 1 题
      A: { label: "先取实地", delta: [-30, 0, 0, 0, 0] },
      B: { label: "经营外势", delta: [30, 0, 0, 0, 0] },
      C: { label: "先求厚实", delta: [0, 0, 20, 0, 0] },
      D: { label: "随局势选择", delta: [0, 0, 0, 0, 0] }
    },
    { // 第 2 题
      A: { label: "封锁攻杀", delta: [0, 25, 0, 5, 25] },
      B: { label: "借攻围地", delta: [-10, 10, 0, 0, 15] },
      C: { label: "取外围厚势", delta: [15, -5, 15, 0, 5] },
      D: { label: "脱先抢大场", delta: [0, -5, -5, 0, -5] }
    },
    { // 第 3 题
      A: { label: "弃子转身", delta: [0, -5, -25, -5, 5] },
      B: { label: "就地腾挪", delta: [0, 0, -15, 10, -15] },
      C: { label: "反攻黑棋", delta: [0, 15, 0, 10, -5] },
      D: { label: "接回白棋", delta: [0, -10, 20, -10, -10] }
    },
    { // 第 4 题
      A: { label: "简明定型", delta: [0, -5, 0, -25, 0] },
      B: { label: "主动开劫", delta: [0, 10, 0, 25, 5] },
      C: { label: "试探应手", delta: [0, 0, -5, 5, 10] },
      D: { label: "保留变化", delta: [0, 0, 0, 5, -5] }
    },
    { // 第 5 题
      A: { label: "放胜负手", delta: [0, 10, 0, 10, 10] },
      B: { label: "耐心收官", delta: [-5, -10, 5, -10, -5] },
      C: { label: "利用余味", delta: [0, 0, -10, 5, -5] },
      D: { label: "等待失误", delta: [0, 0, 0, 10, -10] }
    }
  ];
  // pattern 对应第 1–5 题，. 匹配任一选项。满足条件才参与距离比较。
  const profiles = [
    { id: "01", name: "先捞后洗", center: [15, 55, 25, 60, 55], condition: "1A 且 3A/B", pattern: /^A.[AB]..$/, example: "ABBCB" },
    { id: "02", name: "实地型", center: [20, 45, 60, 40, 50], condition: "1A", pattern: /^A....$/, example: "ABDCB" },
    { id: "03", name: "厚势强攻", center: [70, 70, 70, 55, 70], condition: "1B/C 或 2C 或 3D", pattern: /^(?:[BC]....|.C...|..D..)$/, example: "BBDCA" },
    { id: "04", name: "凌厉攻杀", center: [50, 85, 50, 65, 85], condition: "2A", pattern: /^.A...$/, example: "CABCA" },
    { id: "05", name: "轻灵飘逸", center: [50, 50, 20, 55, 65], condition: "3A", pattern: /^..A..$/, example: "DBACD" },
    { id: "06", name: "本格厚重", center: [55, 40, 90, 35, 45], condition: "不限", pattern: /^.....$/, example: "CCDAB" },
    { id: "07", name: "防守反击", center: [50, 65, 60, 60, 45], condition: "3C", pattern: /^..C..$/, example: "CDCDA" },
    { id: "08", name: "细腻型", center: [45, 35, 50, 30, 45], condition: "4A 或 5B", pattern: /^(?:...A.|....B)$/, example: "CBBAB" },
    { id: "09", name: "乱战型", center: [50, 80, 45, 90, 65], condition: "4B", pattern: /^...B.$/, example: "DACBA" },
    { id: "10", name: "外势型", center: [90, 50, 50, 50, 50], condition: "1B", pattern: /^B....$/, example: "BCCAC" },
    { id: "11", name: "柔韧善守", center: [50, 45, 40, 60, 35], condition: "3B", pattern: /^..B..$/, example: "DDBCB" },
    { id: "12", name: "均衡型", center: [50, 50, 50, 50, 50], condition: "不限", pattern: /^.....$/, example: "DBDCC" }
  ];

  function evaluate(input) {
    if (Array.isArray(input) && input.length === 5 &&
        Array.from(input).every(v => typeof v === "string" && /^[a-d]$/i.test(v))) {
      input = input.join("");
    }
    if (typeof input !== "string" || input.length !== 5 || !/^[A-D]{5}$/i.test(input)) {
      throw new TypeError("请按题号传入五个 A–D 选项，例如 ABBCB。");
    }
    const answers = input.toUpperCase();
    const picked = options.map((q, i) => q[answers[i]]);
    // 先累加全部选项，再一次性限制到 0–100。中途不截断。
    const vector = keys.map((_, k) =>
      Math.min(100, Math.max(0, picked.reduce((s, item) => s + item.delta[k], 50))));
    const axes = Object.fromEntries(keys.map((key, i) => [key, vector[i]]));
    const ranking = profiles.filter(p => p.pattern.test(answers)).map(p => {
      const diff = vector.map((v, i) => Math.abs(v - p.center[i]));
      return { id: p.id, name: p.name, distance2: diff.reduce((s,d) => s+d*d,0),
               maxDiff: Math.max(...diff) };
    });
    ranking.sort((a,b) => a.distance2-b.distance2 || a.maxDiff-b.maxDiff || Number(a.id)-Number(b.id));
    const {id,name} = ranking[0];
    return { version, answers, id, name, axes, ranking };
  }

  // 固定样例和覆盖数用于回归测试。玩法参数有意变化时可用 audit(false) 查看新版分布。
  function audit(checkBaseline = true) {
    const counts = profiles.map(() => 0);
    const baseline = [79, 68, 80, 72, 86, 96, 82, 65, 102, 103, 84, 107];
    for (let n = 0; n < 1024; n++) {
      const code = n.toString(4).padStart(5,"0").replace(/[0-3]/g,c => "ABCD"[Number(c)]);
      const res = evaluate(code);
      const idx = Number(res.id) - 1;
      if (!profiles[idx].pattern.test(code) || Object.values(res.axes).some(x => !Number.isFinite(x) || x < 0 || x > 100)) {
        throw new Error("异常判定 " + code);
      }
      counts[idx]++;
    }
    return profiles.map((p, i) => {
      if (!counts[i] || (checkBaseline && (counts[i] !== baseline[i] || evaluate(p.example).id !== p.id))) {
        throw new Error("请检查分支 " + p.id + " 的条件、样例与分布。");
      }
      return {id:p.id, name:p.name, count:counts[i], example:p.example};
    });
  }
  return { version, keys, labels, options, profiles, evaluate, audit };
});
