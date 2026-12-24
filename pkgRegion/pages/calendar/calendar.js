const store = require("../../../utils/store.js");
const themeUtil = require("../../../utils/theme.js");
const util = require("../../../utils/util.js");
const cultureUtil = require("../../../utils/culture.js");

const WEEK_LABELS = ["一", "二", "三", "四", "五", "六", "日"];

Page({
  data: {
    theme: {},
    subtitle: "",
    weekText: "",
    ganZhi: "",
    monthLabels: WEEK_LABELS,
    weekLabels: WEEK_LABELS,
    weekDays: [],
    cells: [],
    monthLabel: "",
    calendarMode: false,
    monthOffset: 0,
    sel: { year: 2026, month: 0, day: 1, dayText: "01" },
    almanac: { yi: [], ji: [], motto: "" },
    jiText: "",
    weather: { condition: "", temperature: 0, wind: "" },
    today: { y: 0, m: 0, d: 0 },
    teasers: [],
    phrase: {},
  },

  onLoad() {
    const now = new Date();
    const region = themeUtil.getRegion();
    this.now = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    this.setData({
      theme: themeUtil.themeOf(region),
      subtitle: region.subtitle,
      today: { y: now.getFullYear(), m: now.getMonth(), d: now.getDate() },
      weather: util.mockWeather(now, region),
      ganZhi: util.ganZhiYear(now.getFullYear()) + "年",
    });
    const culture = cultureUtil.of(region.name);
    this.setData({
      teasers: culture.festivals.slice(0, 3),
      phrase: culture.phrase,
    });
    this.build(this.now);
    themeUtil.applyTabBar(themeUtil.themeOf(region));
  },

  onShow() {
    const region = themeUtil.getRegion();
    this.setData({
      theme: themeUtil.themeOf(region),
      subtitle: region.subtitle,
    });
    themeUtil.applyPageChrome(themeUtil.themeOf(region));
  },

  build(date) {
    const region = themeUtil.getRegion();
    const now = this.now || new Date();
    const offset =
      (date.getFullYear() - now.getFullYear()) * 12 + (date.getMonth() - now.getMonth());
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

    const grid = util.monthGrid(date.getFullYear(), date.getMonth());
    const cells = grid.map(function (day) {
      return { day: day, selected: day === date.getDate() };
    });

    const almanac = util.mockAlmanac(date, region.name);
    this.setData({
      monthOffset: offset,
      sel: {
        year: date.getFullYear(),
        month: date.getMonth(),
        day: date.getDate(),
        dayText: util.pad(date.getDate()),
      },
      weekText: util.WEEK[date.getDay()],
      weekDays: weekDays,
      cells: cells,
      monthLabel: date.getFullYear() + " 年 " + (date.getMonth() + 1) + " 月",
      almanac: almanac,
      jiText: almanac.ji.join(" · "),
      ganZhi: util.ganZhiYear(date.getFullYear()) + "年",
    });
    this.curDate = date;
  },

  pickWeek(e) {
    const key = e.currentTarget.dataset.key;
    const parts = key.split("-");
    const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    this.build(d);
  },

  pickCell(e) {
    const day = Number(e.currentTarget.dataset.day);
    if (!day) return;
    const base = new Date(this.curDate.getFullYear(), this.curDate.getMonth(), day);
    this.build(base);
  },

  shiftMonth(e) {
    const step = Number(e.currentTarget.dataset.step);
    const base = new Date(
      this.curDate.getFullYear(),
      this.curDate.getMonth() + step,
      this.curDate.getDate()
    );
    const days = new Date(base.getFullYear(), base.getMonth() + 1, 0).getDate();
    this.build(new Date(base.getFullYear(), base.getMonth(), Math.min(base.getDate(), days)));
  },

  toggleMonth() {
    this.setData({ calendarMode: !this.data.calendarMode });
  },

  openCulture() {
    wx.navigateTo({ url: "/pkgRegion/pages/culture/culture" });
  },

  onShareAppMessage() {
    return { title: "日日是好日 · 拜神GO", path: "/pkgRegion/pages/calendar/calendar" };
  },
});
