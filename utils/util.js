// 日期 / 模拟黄历 / 成长等级等工具函数（从原型 src/experience.ts 移植）
const growthLevels = [
  [0, "初心种子"],
  [80, "破土萌芽"],
  [220, "双叶迎风"],
  [420, "嫩枝初展"],
  [700, "绿意成荫"],
  [1080, "枝叶舒展"],
  [1580, "清风常伴"],
  [2230, "繁枝映愿"],
  [3080, "福荫初成"],
  [4180, "青翠满庭"],
  [5580, "岁岁长青"],
  [7350, "花信初至"],
  [9580, "花开见喜"],
  [12380, "芳华满枝"],
  [15880, "福花盈树"],
  [20230, "金枝结愿"],
  [25630, "心愿成林"],
  [32330, "福荫相连"],
  [40630, "长乐未央"],
  [50930, "满愿福树"],
].map(function (item, i) {
  return {
    level: i + 1,
    points: item[0],
    name: item[1],
    stage: Math.min(4, Math.floor(i / 5) + 1),
  };
});

function pad(n) {
  return n < 10 ? "0" + n : "" + n;
}

function dateKey(d) {
  return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
}

function seedFor(text) {
  let n = 17;
  for (let i = 0; i < text.length; i++) {
    n = (n * 31 + text.charCodeAt(i)) >>> 0;
  }
  return n;
}

function mockAlmanac(d, regionName) {
  const seed = seedFor(dateKey(d) + regionName);
  const recommendations = [
    ["祭祀", "祈福", "出行"],
    ["纳采", "会友", "整饰"],
    ["祈福", "读书", "访友"],
    ["沐浴", "扫舍", "祭祀"],
    ["出行", "会亲友", "静心"],
    ["祈福", "纳福", "整理"],
  ];
  const avoid = [
    ["动土", "破土"],
    ["争执", "仓促行事"],
    ["迁移", "动土"],
    ["远行", "熬夜"],
    ["破土", "冲动"],
    ["动土", "大兴土木"],
  ];
  return {
    yi: recommendations[seed % recommendations.length],
    ji: avoid[(seed >>> 4) % avoid.length],
    motto: ["心怀美好", "平安顺遂", "从容向前", "善待自己", "常念家人", "万事可期"][
      seed % 6
    ],
  };
}

function mockWeather(now, region) {
  const seed = seedFor(dateKey(now) + region.name + Math.floor(now.getHours() / 3));
  const north = ["华北/东北", "西北陕甘"].indexOf(region.name) >= 0;
  const seasonal = Math.round(
    (north ? 12 : 22) + Math.sin(((now.getMonth() - 2) / 12) * Math.PI * 2) * (north ? 14 : 8)
  );
  return {
    condition: ["晴", "多云", "阴", "小雨转多云", "晴间多云"][seed % 5],
    temperature: seasonal + (seed % 6) - 2,
    low: seasonal - 4,
    high: seasonal + 5,
    wind: ["东南风 2级", "东北风 1级", "微风 1级"][seed % 3],
    humidity: 50 + (seed % 32),
  };
}

function growthFor(points) {
  let current = growthLevels[0];
  for (let i = growthLevels.length - 1; i >= 0; i--) {
    if (points >= growthLevels[i].points) {
      current = growthLevels[i];
      break;
    }
  }
  const next = growthLevels[current.level] || null;
  return {
    level: current.level,
    name: current.name,
    stage: current.stage,
    next: next,
    remaining: next ? Math.max(0, next.points - points) : 0,
    progress: next
      ? Math.min(100, Math.max(0, ((points - current.points) / (next.points - current.points)) * 100))
      : 100,
  };
}

const STEMS = "甲乙丙丁戊己庚辛壬癸";
const BRANCHES = "子丑寅卯辰巳午未申酉戌亥";

function ganZhiYear(year) {
  const s = ((year - 4) % 10 + 10) % 10;
  const b = ((year - 4) % 12 + 12) % 12;
  return STEMS.charAt(s) + BRANCHES.charAt(b);
}

const WEEK = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];

function todayLabel(d) {
  return d.getFullYear() + "年" + (d.getMonth() + 1) + "月" + d.getDate() + "日 " + WEEK[d.getDay()];
}

function timeLabel(now) {
  const d = now || new Date();
  return pad(d.getHours()) + ":" + pad(d.getMinutes());
}

function monthGrid(year, month) {
  // month: 0-11
  const first = new Date(year, month, 1);
  const offset = (first.getDay() + 6) % 7;
  const days = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < offset; i++) cells.push(0);
  for (let i = 1; i <= days; i++) cells.push(i);
  return cells;
}

module.exports = {
  growthLevels: growthLevels,
  growthFor: growthFor,
  mockAlmanac: mockAlmanac,
  mockWeather: mockWeather,
  seedFor: seedFor,
  dateKey: dateKey,
  ganZhiYear: ganZhiYear,
  todayLabel: todayLabel,
  timeLabel: timeLabel,
  monthGrid: monthGrid,
  WEEK: WEEK,
  pad: pad,
};
