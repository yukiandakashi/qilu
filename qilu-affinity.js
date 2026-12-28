/**
 * 棋路 · 棋风相性 v0.1 试算版（纯函数，不修改存档）
 * 浏览器引入后使用 QiluAffinity.apply(p, player.axes, npc.axes).probability
 * Node 使用 require('./qilu-affinity.js')。p 为 0 到 1 的赛前胜率。
 * 只在模拟胜负前调用一次。另一方直接取 1 - probability。
 * 不传入棋风编号。无棋风资料时由调用方跳过修正。固定剧情胜负也跳过。
 * 系数均为游戏设计假设。输出的 points 和 rawPoints 单位为百分点。
 */
(function (root, make) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = make();
  else root.QiluAffinity = make();
})(globalThis, function () {
  "use strict";
  const rules = [
    ["light", "inf", 3, "轻灵腾挪与经营外势"],
    ["inf", "steady", 3, "经营外势与稳健取地"],
    ["steady", "light", 3, "稳健取地与轻灵腾挪"],
    ["territory", "heavy", 3, "抢占实地与厚实行棋"],
    ["heavy", "chaos", 3, "厚实行棋与复杂战斗"],
    ["chaos", "territory", 2.5, "复杂战斗与抢占实地"],
    ["react", "attack", 3, "后发与主动强攻"],
    ["attack", "simple", 3, "主动强攻与简明定型"],
    ["simple", "react", 3, "简明定型与后发"],
    ["light", "attack", 1.5, "轻灵腾挪与主动强攻"],
    ["thick", "wash", 3, "厚势强攻与先捞后洗"],
    ["chaos", "react", 1.5, "复杂战斗与后发"]
  ];
  function traits(axes) {
    const read = key => {
      const n = axes && axes[key];
      if (!Number.isFinite(n) || n < 0 || n > 100)
        throw new RangeError("棋风维度须在 0 到 100 之间 " + key);
      return Math.max(-1, Math.min(1, (n - 50) / 30));
    };
    const i = read("influence"), b = read("combat"), s = read("solidity");
    const c = read("complexity"), a = read("initiative");
    const pos = x => Math.max(0, x);
    const pair = (x, y) => Math.sqrt(pos(x) * pos(y));
    return {
      light:pos(-s), inf:pos(i), steady:pair(-i,s), territory:pos(-i),
      heavy:pos(s), chaos:pair(c,b), react:pos(-a), attack:pair(b,a),
      simple:pos(-c), thick:pair(s,b), wash:pair(-i,-s)
    };
  }
  function apply(p, ownAxes, oppAxes) {
    if (!Number.isFinite(p) || p < 0 || p > 1) throw new RangeError("p 应为 0 到 1 的概率");
    const x = traits(ownAxes), y = traits(oppAxes);
    const details = rules.map(([a,b,w,label]) => ({
      label, contribution:w*(x[a]*y[b] - y[a]*x[b])
    }));
    const rawPoints = details.reduce((sum,r) => sum + r.contribution, 0);
    const cappedPoints = Math.max(-4,Math.min(4,rawPoints));
    const points = cappedPoints * 4 * p * (1-p);
    return {probability:p + points/100, points, cappedPoints, rawPoints, details};
  }
  return Object.freeze({ version:"0.1", apply });
});
