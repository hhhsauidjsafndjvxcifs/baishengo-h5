const app = getApp();
const data = require("../../../utils/data.js");
const store = require("../../../utils/store.js");
const themeUtil = require("../../../utils/theme.js");

Page({
  data: {
    top: 20,
    navHeight: 44,
    canBack: false,
    regions: [],
    pendingIndex: 0,
    pending: {},
    theme: {},
  },

  onLoad(query) {
    const idx = store.get("region");
    const start = typeof idx === "number" && idx >= 0 ? idx : 0;
    const regions = data.regions.map(function (r, i) {
      return {
        name: r.name,
        subtitle: r.subtitle,
        godImg: data.deities[r.god] ? data.deities[r.god].img : "",
        primary: r.primary,
        accent: r.accent,
        accentText: themeUtil.inkOn(r.primary, r.accent),
      };
    });
    this.setData({
      top: app.globalData.statusBarTop,
      navHeight: app.globalData.navHeight,
      canBack: query && query.mode === "switch",
      regions: regions,
      pendingIndex: start,
      pending: regions[start],
      theme: themeUtil.themeOf(data.regions[start]),
    });
  },

  // 没有确认按钮：点到哪个区就立刻生效，再自动往下走
  choose(e) {
    if (this._going) return;
    const index = Number(e.currentTarget.dataset.index);
    this.setData({
      pendingIndex: index,
      pending: this.data.regions[index],
      theme: themeUtil.themeOf(data.regions[index]),
    });
    store.set("region", index);
    themeUtil.applyTabBar(themeUtil.themeOf(data.regions[index]));
    this._going = true;
    const that = this;
    setTimeout(function () {
      that._going = false;
      if (that.data.canBack) {
        wx.navigateBack();
      } else {
        wx.navigateTo({ url: "/pkgRegion/pages/faith/faith?mode=onboard" });
      }
    }, 200);
  },

  back() {
    wx.navigateBack();
  },

});
