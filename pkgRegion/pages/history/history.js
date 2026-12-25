const store = require("../../../utils/store.js");
const themeUtil = require("../../../utils/theme.js");
const data = require("../../../utils/data.js");

const WEEK = ["日", "一", "二", "三", "四", "五", "六"];
const MATTERS = ["全部", "平安", "健康", "事业", "学业", "财富", "爱情"];
const USERNAME = "福主001";
const CLOUD_TERMS = [
  ["平安", 5], ["健康", 3], ["家人", 3], ["顺遂", 2], ["温暖", 2], ["有光", 1],
  ["工作", 2], ["顺利", 2], ["好事", 2], ["发生", 1], ["事业", 2], ["学业", 2],
  ["进步", 1], ["财富", 1], ["财运", 1], ["如意", 1], ["爱情", 1], ["姻缘", 1],
  ["和合", 1], ["团圆", 1], ["欢喜", 1], ["安心", 1], ["心愿", 1], ["所愿", 1],
  ["成真", 1], ["日子", 1], ["生活", 1], ["父母", 1], ["孩子", 1], ["考试", 1],
  ["升职", 1],
];
const CLOUD_BIG = [
  [39.1, 24.45, 49, 0],
  [78.37, 23.32, 42, 0],
  [74.76, 31.23, 37, 0],
  [59.66, 28.8, 34, 0],
  [18.08, 27.95, 32, 1],
  [59.41, 13.14, 31, 0],
  [62.54, 36.09, 28, 0],
  [37.9, 46.81, 27, 0],
  [76.26, 44.97, 26, 1],
  [22.64, 19.96, 25, 0],
  [69.84, 47.14, 24, 0],
  [37.6, 12.21, 23, 1],
  [26.8, 24.05, 22, 0],
  [24.49, 35.89, 21, 0]
];
const CLOUD_SMALL = [
  [51.74, 71.14, 21, 1],
  [44.03, 69.02, 21, 0],
  [27.9, 52.31, 21, 0],
  [56.76, 93.62, 21, 1],
  [86.02, 47.84, 21, 0],
  [51.34, 90.58, 21, 0],
  [61.26, 43.74, 21, 1],
  [45.93, 75.77, 21, 0],
  [45.86, 35.27, 21, 0],
  [46.44, 60.5, 21, 0],
  [53.78, 42.26, 21, 0],
  [51.12, 95.37, 21, 0],
  [42.81, 51.35, 21, 0],
  [78.11, 13.92, 21, 0],
  [52.26, 20.12, 21, 1],
  [29.6, 42.69, 21, 0],
  [57.24, 52.08, 21, 0],
  [46.92, 54.94, 21, 0],
  [30.76, 48.63, 21, 0],
  [47.01, 65.46, 21, 0],
  [49.65, 80.04, 21, 0],
  [21.4, 16.28, 21, 0],
  [12.57, 47.75, 21, 0],
  [21.55, 47.58, 21, 0],
  [84.27, 38.11, 21, 0],
  [56.95, 58.64, 21, 0],
  [72.25, 39.82, 21, 1],
  [76, 53.09, 21, 1],
  [56.92, 63.12, 21, 0],
  [34.22, 4.23, 20, 0],
  [41.95, 41.57, 20, 0],
  [68.13, 25.8, 20, 0],
  [23.82, 39.39, 20, 0],
  [11.75, 44.21, 20, 0],
  [42.68, 93.16, 20, 1],
  [59.78, 67.57, 20, 0],
  [46.79, 16.49, 20, 1],
  [67.15, 51.5, 20, 0],
  [88.85, 43.97, 20, 0],
  [53.04, 86.8, 20, 0],
  [77.59, 38.13, 20, 1],
  [18.26, 9.45, 20, 0],
  [36.64, 18.44, 20, 0],
  [43.68, 86.21, 20, 1],
  [35.36, 38.68, 20, 0],
  [55.16, 72.34, 20, 1],
  [40.56, 32.32, 20, 1],
  [29.43, 17.46, 20, 0],
  [84.35, 56.23, 20, 0],
  [56.08, 45.56, 20, 0],
  [45.75, 31.5, 19, 0],
  [36.18, 58.68, 19, 0],
  [81.79, 44.67, 19, 0],
  [17.55, 52.2, 19, 0],
  [18.32, 43.09, 19, 0],
  [22.99, 56.27, 19, 0],
  [33.15, 33.38, 19, 0],
  [76.82, 62.3, 19, 1],
  [12.95, 35.13, 19, 0],
  [66.33, 42.31, 19, 0],
  [91.53, 36.47, 19, 1],
  [61.04, 18.1, 19, 0],
  [8.58, 51.42, 19, 0],
  [68.59, 60.72, 19, 0],
  [16.1, 38.94, 19, 0],
  [5.32, 45.99, 19, 1],
  [28.13, 28.54, 19, 0],
  [38.37, 63.64, 19, 1],
  [92.56, 23.27, 18, 0],
  [52.8, 35.07, 18, 0],
  [48.44, 85.64, 18, 1],
  [62.71, 53.16, 18, 1],
  [81.1, 52.01, 18, 0],
  [29.62, 9.55, 18, 0],
  [28.89, 13.17, 18, 0],
  [48, 38.93, 18, 0],
  [37.83, 55.53, 18, 0],
  [51.02, 49.87, 18, 1],
  [46.4, 94.98, 18, 1],
  [45.14, 72.59, 18, 0],
  [56.79, 8.29, 18, 0],
  [51.8, 26.56, 18, 1],
  [12.04, 19.77, 18, 0],
  [10.93, 27.63, 18, 0],
  [54.56, 78.47, 18, 1],
  [90.82, 51.15, 18, 1],
  [52.29, 58.37, 18, 1],
  [84.06, 29.54, 18, 1],
  [3.46, 36.74, 18, 1],
  [53, 83.68, 18, 0],
  [10.11, 32.26, 18, 0],
  [9.81, 40.53, 18, 0],
  [28.39, 55.57, 17, 0],
  [47.94, 26.08, 17, 1],
  [45.28, 47.35, 17, 0],
  [18.44, 35.56, 17, 0],
  [44.03, 7.86, 17, 0],
  [36.11, 43.26, 17, 0],
  [91.55, 18.45, 17, 0],
  [89.63, 15.43, 17, 0],
  [83.15, 41.09, 17, 0],
  [61.93, 4.55, 17, 1],
  [40.62, 13.92, 17, 1],
  [48.09, 10.13, 17, 1],
  [47.55, 44.06, 17, 0],
  [66.62, 11.87, 17, 0],
  [23.84, 43.12, 17, 0],
  [52.32, 64.73, 17, 1],
  [31.9, 59.55, 17, 1],
  [64.29, 47, 17, 1],
  [69.12, 3.86, 17, 0],
  [70.63, 9.22, 17, 0],
  [25.25, 4.86, 17, 0],
  [65.31, 16.37, 17, 1],
  [59.64, 22.56, 17, 0],
  [65.29, 22.44, 17, 0],
  [51.98, 12.94, 17, 0],
  [66.83, 31.26, 17, 1],
  [52.28, 2.46, 17, 0],
  [88.84, 27.67, 17, 0],
  [62.83, 32.65, 16, 0],
  [66.26, 63.76, 16, 0],
  [96.07, 35.52, 16, 0],
  [60.23, 49.06, 16, 0],
  [43.18, 80.55, 16, 1],
  [10.2, 11.29, 16, 1],
  [53.56, 38.67, 16, 0],
  [81.13, 9.05, 16, 1],
  [13.06, 56.57, 16, 1],
  [27.28, 32, 16, 0],
  [33.5, 29.42, 16, 0],
  [73.01, 51.72, 16, 1],
  [63.02, 59.4, 16, 0],
  [69.33, 15.21, 16, 0],
  [7.68, 37.8, 16, 0],
  [94.71, 50.35, 16, 0],
  [38.02, 51.4, 16, 1],
  [88.21, 33.2, 16, 1],
  [57.67, 55.35, 16, 0],
  [22.43, 51.77, 16, 1],
  [9.89, 16.39, 16, 0],
  [41.54, 60.47, 16, 1],
  [7.41, 24.11, 16, 0],
  [48.33, 4.93, 16, 1],
  [70.79, 35.39, 16, 0],
  [29.94, 39.02, 16, 0]
];
const CLOUD_FILLERS = [
  "喜乐",
  "无忧",
  "常安",
  "清欢",
  "顺意",
  "福至",
  "岁岁",
  "皆得",
  "春暖",
  "花开",
  "月圆",
  "人安",
  "心诚",
  "愿成",
  "父母",
  "孩子",
  "考试",
  "升职",
  "姻缘",
  "和合",
  "欢喜",
  "安心",
  "心愿",
  "所愿",
  "成真",
  "生活",
  "工作",
  "顺利",
  "好事",
  "发生",
  "进步",
  "财运",
  "如意",
  "静好",
  "安然",
  "知足",
  "温柔",
  "光亮",
  "朝夕",
  "四季",
  "长乐",
  "未央",
  "康健",
  "相聚",
  "陪伴",
  "惦念",
  "牵挂",
  "期待",
  "相逢",
  "良辰",
  "美景",
  "有余",
  "丰足",
  "踏实",
  "从容",
  "晴朗",
  "微风",
  "新岁",
  "旧友",
  "归家",
  "灯火",
  "饭香",
  "睡好",
  "少忧",
  "多喜",
  "常见",
  "笑颜",
  "自在",
  "松弛",
  "有盼",
  "有得",
  "无虞",
  "无恙",
  "顺心",
  "遂意",
  "丰年",
  "好梦",
  "佳音",
  "小满",
  "长安",
  "温暖",
  "平和",
  "舒展",
  "明亮",
  "轻盈",
  "稳妥",
  "圆满",
  "和顺",
  "宁静",
  "甘甜",
  "清澈",
  "宽裕",
  "步步",
  "高升",
  "金榜",
  "题名",
  "富贵",
  "吉祥",
  "安康",
  "福气",
  "好运",
  "成功",
  "收获",
  "希望",
  "梦想",
  "远方",
  "归途",
  "故乡",
  "亲人",
  "爱人",
  "知己",
  "重逢",
  "相伴",
  "相守",
  "白头",
  "同心",
  "执手",
  "成家",
  "立业",
  "安稳",
  "清朗",
  "明媚",
  "柔软",
  "坚韧",
  "勇敢",
  "坦荡",
  "真诚",
  "善良",
  "热忱",
  "天真",
  "可爱",
  "珍贵",
  "值得",
  "被爱",
  "自爱",
  "自由",
  "快乐",
  "幸福",
  "满足",
  "感恩",
  "珍惜",
  "当下",
  "明天",
  "以后",
  "年年",
  "月月",
  "日日",
  "时时",
  "处处",
  "人人",
  "家家",
  "户户",
  "事事",
  "件件",
  "桩桩",
];

function pad2(n) {
  return n < 10 ? "0" + n : "" + n;
}

function dayKey(d) {
  return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
}

function greetingOf(hour) {
  if (hour < 5) return "夜深了";
  if (hour < 11) return "上午好";
  if (hour < 14) return "中午好";
  if (hour < 18) return "下午好";
  return "晚上好";
}

function wishTreeOf(list) {
  const text = list
    .map(function (b) {
      return (b.wish || "") + " " + (b.matter || "");
    })
    .join(" ");
  const scored = CLOUD_TERMS.map(function (t, i) {
    const count = text.split(t[0]).length - 1;
    if (!count) return null;
    return { word: t[0], score: count * 2 + t[1], order: i };
  })
    .filter(function (t) {
      return !!t;
    })
    .sort(function (a, b) {
      return b.score - a.score || a.order - b.order;
    });
  if (!scored.length) return [];

  const used = {};
  const cloud = CLOUD_BIG.map(function (slot, i) {
    const real = scored[i];
    const word = real ? real.word : CLOUD_FILLERS[i];
    used[word] = 1;
    return {
      word: word,
      left: slot[0],
      top: slot[1],
      size: slot[2],
      dir: slot[3] ? "v" : "h",
      tone: i < 3 ? 0 : i < 7 ? 1 : 2,
      opacity: real ? Math.round((0.86 + (1 - i / CLOUD_BIG.length) * 0.14) * 100) / 100 : 0.72,
    };
  });

  let fi = 0;
  CLOUD_SMALL.forEach(function (slot, i) {
    while (fi < CLOUD_FILLERS.length && used[CLOUD_FILLERS[fi]]) fi++;
    const word = fi < CLOUD_FILLERS.length ? CLOUD_FILLERS[fi++] : CLOUD_FILLERS[i % CLOUD_FILLERS.length];
    cloud.push({
      word: word,
      left: slot[0],
      top: slot[1],
      size: slot[2],
      dir: slot[3] ? "v" : "h",
      tone: i % 5 === 0 ? 1 : i % 3 === 0 ? 3 : 2,
      opacity: 0.56 + (i % 4) * 0.04,
    });
  });
  return cloud;
}

function offeringStatsOf(list) {
  const counts = {};
  list.forEach(function (b) {
    (b.offerings || []).forEach(function (name) {
      if (!name) return;
      counts[name] = (counts[name] || 0) + 1;
    });
  });
  const all = Object.keys(counts)
    .map(function (name) {
      return { name: name, count: counts[name] };
    })
    .sort(function (a, b) {
      return b.count - a.count || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0);
    });
  const top = all.slice(0, 8);
  const max = top.length ? top[0].count : 1;
  return {
    rows: top.map(function (item, i) {
      return {
        rank: i + 1,
        name: item.name,
        count: item.count,
        width: Math.max(10, Math.round((item.count / max) * 100)),
        isTop: i < 3,
      };
    }),
    total: all.reduce(function (sum, item) { return sum + item.count; }, 0),
    distinct: all.length,
    more: Math.max(0, all.length - top.length),
  };
}

Page({
  data: {
    theme: {},
    name: USERNAME,
    greeting: "晚上好",
    dateLine: "",
    list: [],
    visible: [],
    fortune: 0,
    count: 0,
    monthCount: 0,
    weekCount: 0,
    templeCount: 0,
    trend: [],
    wishWords: [],
    offeringRows: [],
    offeringTotal: 0,
    offeringDistinct: 0,
    offeringMore: 0,
    matters: [],
    filter: "全部",
    showBook: false,
    showRhythm: false,
    earliestTime: "",
    latestTime: "",
  },

  onShow() {
    try {
      const theme = themeUtil.themeOf();
      this.setData({ theme: theme });
      themeUtil.applyPageChrome(theme);
      if (this._loaded) this.refresh();
    } catch (e) {
      console.error("history onShow", e);
    }
  },

  onLoad() {
    try {
      this.setData({ theme: themeUtil.themeOf() });
      this._loaded = true;
      this.refresh();
      if (wx.pageScrollTo) wx.pageScrollTo({ scrollTop: 0, duration: 0 });
    } catch (e) {
      console.error("history onLoad", e);
    }
  },

  refresh() {
    const now = new Date();
    const raw = store.get("blessings") || [];
    const list = raw.map(function (b, i) {
      return Object.assign({}, b, {
        no: raw.length - i,
        deityImg: (data.deities[b.deity] && data.deities[b.deity].img) || b.deityImg || "",
        offeringsText: (b.offerings || []).join(" · "),
        shortTime: (b.time || "").split(" ")[0].slice(5),
        dateText: (b.time || "").split(" ")[0],
      });
    });
    this._all = list;

    const monthKey = now.getFullYear() + "-" + pad2(now.getMonth() + 1);
    const monthCount = list.filter(function (b) {
      return (b.time || "").slice(0, 7) === monthKey;
    }).length;
    const temples = {};
    list.forEach(function (b) {
      if (b.temple) temples[b.temple] = 1;
    });
    const templeCount = Object.keys(temples).length;

    const days = [];
    const values = [];
    let max = 1;
    for (let i = 0; i < 7; i++) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (6 - i));
      const key = dayKey(d);
      const value = list.filter(function (b) {
        return (b.time || "").slice(0, 10) === key;
      }).length;
      values.push(value);
      if (value > max) max = value;
    }
    for (let i = 0; i < 7; i++) {
      const back = 6 - i;
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - back);
      const key = dayKey(d);
      const value = values[i];
      days.push({
        key: key,
        label: back === 0 ? "今" : "" + d.getDate(),
        week: "周" + WEEK[d.getDay()],
        dateText: d.getMonth() + 1 + "." + d.getDate(),
        value: value,
        on: value > 0,
        today: back === 0,
        h: value ? 34 + Math.round((value / max) * 112) : 8,
        miniH: value ? 12 + Math.round((value / max) * 68) : 4,
      });
    }

    const matters = MATTERS.map(function (name) {
      return {
        name: name,
        count:
          name === "全部"
            ? list.length
            : list.filter(function (b) {
                return b.matter === name;
              }).length,
      };
    });

    const filter =
      this.data.filter &&
      matters.some(function (m) {
        return m.name === this.data.filter;
      }, this)
        ? this.data.filter
        : "全部";

    const visible = this.filterList(list, filter);
    const dateLine =
      now.getMonth() +
      1 +
      " 月 " +
      now.getDate() +
      " 日 · 周" +
      WEEK[now.getDay()];
    const wishWords = wishTreeOf(list);
    const offerStats = offeringStatsOf(list);

    const timeList = list
      .map(function (b) { return b.time || ""; })
      .filter(Boolean)
      .sort();
    const earliestTime = timeList.length ? timeList[0].slice(0, 16) : "";
    const latestTime = timeList.length ? timeList[timeList.length - 1].slice(0, 16) : "";

    this.setData({
      name: USERNAME,
      greeting: greetingOf(now.getHours()),
      dateLine: dateLine,
      list: list,
      visible: visible,
      count: list.length,
      monthCount: monthCount,
      weekCount: days.reduce(function (sum, d) { return sum + d.value; }, 0),
      templeCount: templeCount,
      trend: days,
      wishWords: wishWords,
      offeringRows: offerStats.rows,
      offeringTotal: offerStats.total,
      offeringDistinct: offerStats.distinct,
      offeringMore: offerStats.more,
      matters: matters,
      filter: filter,
      fortune: store.get("fortune"),
      earliestTime: earliestTime,
      latestTime: latestTime,
    });
  },

  filterList(list, filter) {
    if (!filter || filter === "全部") return list;
    return list.filter(function (b) {
      return b.matter === filter;
    });
  },

  openRhythm() {
    this.setData({ showRhythm: true });
  },

  closeRhythm() {
    this.setData({ showRhythm: false });
  },

  openBook() {
    this.setData({ showBook: true });
  },

  closeBook() {
    this.setData({ showBook: false });
  },

  noop() {},

  pickMatter(e) {
    const name = e.currentTarget.dataset.name || "全部";
    this.setData({
      filter: name,
      visible: this.filterList(this._all || [], name),
    });
  },

  again(e) {
    const name = e.currentTarget.dataset.temple;
    const god = e.currentTarget.dataset.god;
    const url =
      "/pkgFlow/pages/flow/flow?temple=" +
      encodeURIComponent(name || "") +
      (god ? "&god=" + encodeURIComponent(god) : "");
    this.setData({ showBook: false });
    wx.navigateTo({ url: url });
  },

  remove(e) {
    const id = e.currentTarget.dataset.id;
    wx.showModal({
      title: "删除这条心愿记录？",
      content: "仅删除本机记录，无法恢复。",
      confirmText: "删除",
      confirmColor: themeUtil.themeOf().primary,
      success: (res) => {
        if (!res.confirm) return;
        const raw = store.get("blessings") || [];
        store.set(
          "blessings",
          raw.filter(function (b) {
            return b.id !== id;
          })
        );
        this.refresh();
        wx.showToast({ title: "已删除", icon: "none" });
      },
    });
  },

  goFlow() {
    this.setData({ showBook: false });
    wx.navigateTo({ url: "/pkgFlow/pages/flow/flow" });
  },

  goTemples() {
    wx.switchTab({ url: "/pages/temples/temples" });
  },
});
