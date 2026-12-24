const app = getApp();
const store = require("../../utils/store.js");
const themeUtil = require("../../utils/theme.js");
const util = require("../../utils/util.js");
const proxy = require("../../utils/proxy.js");
const cultureUtil = require("../../utils/culture.js");
const templeData = require("../../utils/data.js");

const WEEK_LABELS = ["一", "二", "三", "四", "五", "六", "日"];

// 线下二维码常只写「雍和宫」而不带地名，这里按地名前缀反查全名
const NAME_PREFIXES = [
  "北京", "上海", "广州", "深圳", "杭州", "苏州", "南京", "武汉", "长沙",
  "成都", "重庆", "西安", "兰州", "天水", "太原", "大同", "洛阳", "开封",
  "泉州", "厦门", "漳州", "福州", "莆田", "潮州", "汕头", "揭阳", "梅州",
  "饶平", "同安", "宁波", "舟山", "普陀山", "武当山", "五台山", "峨眉山",
  "九华山", "南岳",
];

function aliasOf(name) {
  for (let i = 0; i < NAME_PREFIXES.length; i++) {
    const p = NAME_PREFIXES[i];
    if (name.indexOf(p) === 0 && name.length - p.length >= 3) {
      return name.slice(p.length);
    }
  }
  return "";
}

Page({
  data: {
    top: 20,
    navHeight: 44,
    theme: {},
    subtitle: "",
    sel: { year: 2026, month: 0, day: 1, dayText: "01" },
    weekText: "",
    ganZhi: "",
    weekLabels: WEEK_LABELS,
    weekDays: [],
    almanac: { yi: [], ji: [], motto: "" },
    yiText: "",
    jiText: "",
    weather: { condition: "", temperature: 0, wind: "" },
    teasers: [],
    phrase: {},
    proxyOrders: [],
    proxySub: "",
  },

  onLoad() {
    this.setData({
      top: app.globalData.statusBarTop,
      navHeight: app.globalData.navHeight,
    });
    const now = new Date();
    this.now = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    // 扫一扫识别用：寺观名 → 所属文化区
    const map = {};
    templeData.regions.forEach(function (r) {
      r.temples.forEach(function (t) {
        map[t.name] = r;
      });
    });
    this.templeRegionMap = map;
  },

  // 扫一扫：识别线下二维码里的寺观，跳到它的介绍页
  onScan() {
    wx.scanCode({
      onlyFromCamera: false,
      scanType: ["qrCode"],
      success: (res) => {
        this.openScannedTemple(res.result || res.rawData || res.path || "");
      },
      fail: () => {},
    });
  },

  // 扫码内容 → 候选寺观列表
  findTemples(raw) {
    const map = this.templeRegionMap || {};
    const out = [];
    const push = function (n) {
      if (map[n] && !out.some(function (x) { return x.name === n; })) {
        out.push({ name: n, region: map[n] });
      }
    };
    if (!raw) return out;
    let s = String(raw);
    try {
      s = decodeURIComponent(s);
    } catch (e) {}
    // 1) 带参数的码：?temple=寺观名 / ?name=寺观名
    const m = s.match(/[?&](?:temple|name|tname|t)=([^&#]+)/);
    if (m) {
      let v = m[1];
      try {
        v = decodeURIComponent(v);
      } catch (e) {}
      if (map[v]) {
        push(v);
        return out;
      }
    }
    // 2) 完整名称命中
    Object.keys(map).forEach(function (n) {
      if (s.indexOf(n) >= 0) push(n);
    });
    if (out.length) return out;
    // 3) 去掉「北京」「潮州」这类地名前缀后再匹配，兼容线下只写「雍和宫」的码
    Object.keys(map).forEach(function (n) {
      const alias = aliasOf(n);
      if (alias && s.indexOf(alias) >= 0) push(n);
    });
    return out;
  },

  matchTempleName(raw) {
    const list = this.findTemples(raw);
    if (!list.length) return "";
    // 多处同名（如「开元寺」潮州、泉州都有）时不硬猜
    return list.length === 1 ? list[0].name : "";
  },

  openScannedTemple(raw) {
    const list = this.findTemples(raw);
    if (!list.length) {
      wx.showModal({
        title: "没认出这处寺观",
        content: "二维码里没有可识别的寺观名称。可以让寺观把名称写进二维码，例如「北京雍和宫」。",
        showCancel: false,
        confirmText: "知道了",
        confirmColor: (this.data.theme || {}).primary,
      });
      return;
    }
    if (list.length > 1) {
      // 有多座同名寺观，交给用户选
      wx.showActionSheet({
        itemList: list.slice(0, 6).map(function (x) {
          return x.name + " · " + x.region.name;
        }),
        success: (res) => {
          const pick = list[res.tapIndex];
          if (pick) this.gotoTemple(pick);
        },
        fail: () => {},
      });
      return;
    }
    this.gotoTemple(list[0]);
  },

  gotoTemple(item) {
    if (!item) return;
    wx.navigateTo({
      url:
        "/pkgFlow/pages/temple/temple?name=" +
        encodeURIComponent(item.name) +
        "&region=" +
        encodeURIComponent(item.region.name) +
        "&from=scan",
    });
  },

  onShow() {
    this.refresh();
    const theme = themeUtil.themeOf(themeUtil.getRegion());
    themeUtil.applyTabBar(theme);
    if (wx.setBackgroundColor) {
      try {
        wx.setBackgroundColor({
          backgroundColor: theme.primary,
          backgroundColorTop: theme.primary,
          backgroundColorBottom: theme.primary,
        });
      } catch (e) {}
    }
  },

  refresh() {
    const region = themeUtil.getRegion();
    const theme = themeUtil.themeOf(region);
    const now = new Date();
    this.now = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const culture = cultureUtil.of(region.name);
    this.setData({
      theme: theme,
      subtitle: region.subtitle || "",
      weather: util.mockWeather(now, region),
      teasers: (culture.festivals || []).slice(0, 3),
      phrase: culture.phrase || {},
    });
    this.buildAlmanac(this.now);
    this.loadProxy();
  },

  buildAlmanac(date) {
    const region = themeUtil.getRegion();
    const now = this.now || date;
    const days = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();

    // 周条：以本周一为起点
    const weekStart = new Date(now.getTime());
    weekStart.setDate(now.getDate() - ((now.getDay() + 6) % 7));
    const weekDays = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(weekStart.getTime());
      d.setDate(weekStart.getDate() + i);
      const key = util.dateKey(d);
      weekDays.push({
        key: key,
        label: WEEK_LABELS[i],
        num: d.getDate(),
        isToday: d.getDate() === now.getDate() && d.getMonth() === now.getMonth(),
        selected:
          d.getFullYear() === date.getFullYear() &&
          d.getMonth() === date.getMonth() &&
          d.getDate() === date.getDate(),
      });
    }

    const almanac = util.mockAlmanac(date, region.name);
    this.setData({
      sel: {
        year: date.getFullYear(),
        month: date.getMonth(),
        day: date.getDate(),
        dayText: util.pad(date.getDate()),
      },
      weekText: util.WEEK[date.getDay()],
      weekDays: weekDays,
      almanac: almanac,
      yiText: almanac.yi.join(" · "),
      jiText: almanac.ji.join(" · "),
      ganZhi: util.ganZhiYear(date.getFullYear()) + "年",
    });
    this.curDate = date;
  },

  pickWeek(e) {
    const key = e.currentTarget.dataset.key;
    const parts = key.split("-");
    const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    this.buildAlmanac(d);
  },

  openCulture() {
    wx.navigateTo({ url: "/pkgRegion/pages/culture/culture" });
  },

  loadProxy() {
    const raw = store.get("proxyOrders") || [];
    const list = raw.map(function (o) {
      const st = proxy.statusOf(o);
      return Object.assign({}, o, {
        statusKey: st.statusKey,
        statusLabel: st.statusLabel,
        statusText: st.statusText,
      });
    });
    // 入口行只报总数和进行中数量，具体进度去列表页看
    let active = 0;
    list.forEach(function (o) {
      if (o.statusKey !== "done") active += 1;
    });
    const proxySub = list.length
      ? "共 " + list.length + " 单" + (active ? " · " + active + " 单进行中" : " · 全部已完成")
      : "";
    this.setData({ proxyOrders: list, proxySub: proxySub });
  },

  goProxyOrders() {
    wx.navigateTo({ url: "/pkgProxy/pages/orders/orders" });
  },

  goPray() {
    wx.navigateTo({ url: "/pkgFlow/pages/flow/flow" });
  },

  onShareAppMessage() {
    return {
      title: "拜神GO · 心有所愿，福有所应",
      path: "/pages/home/home",
    };
  },
});
