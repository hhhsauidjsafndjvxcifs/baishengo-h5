const store = require("../../utils/store.js");
const data = require("../../utils/data.js");
const themeUtil = require("../../utils/theme.js");

Page({
  data: {
    theme: {},
    list: [],
    count: 0,
  },

  onShow() {
    const theme = themeUtil.themeOf(themeUtil.getRegion());
    this.setData({ theme: theme });
    this.load();
  },

  // 全量索引：收藏里只有名字，这里补上图片、地点、所属文化区
  buildIndex() {
    const index = {};
    data.regions.forEach(function (r) {
      r.temples.forEach(function (t) {
        index[t.name] = {
          name: t.name,
          place: t.place,
          type: t.type,
          img: t.img,
          regionName: r.name,
        };
      });
    });
    return index;
  },

  load() {
    const index = this.buildIndex();
    const names = Object.keys(index);
    const favs = store.get("favorites") || [];
    const list = [];
    const seen = {};
    favs
      .slice()
      .reverse()
      .forEach(function (f) {
        const n = f && f.name ? f.name : f;
        if (!n || seen[n]) return;
        seen[n] = true;
        let t = index[n];
        // 兼容历史记录里只存了短名的情况，例如「雍和宫」对应「北京雍和宫」
        if (!t && String(n).length >= 2) {
          const hit = names.filter(function (k) {
            return k.indexOf(n) >= 0;
          });
          if (hit.length === 1) t = index[hit[0]];
        }
        if (t && !list.some(function (x) { return x.name === t.name; })) {
          list.push(t);
        }
      });
    this.setData({ list: list, count: list.length });
  },

  openTemple(e) {
    const ds = e.currentTarget.dataset;
    wx.navigateTo({
      url:
        "/pkgFlow/pages/temple/temple?name=" +
        encodeURIComponent(ds.name) +
        "&region=" +
        encodeURIComponent(ds.region || ""),
    });
  },

  removeFav(e) {
    const name = e.currentTarget.dataset.name;
    const favs = store.get("favorites") || [];
    const next = favs.filter(function (f) {
      const n = f && f.name ? f.name : f;
      return n !== name;
    });
    store.set("favorites", next);
    if (wx.vibrateShort) wx.vibrateShort({ type: "light" });
    wx.showToast({ title: "已取消收藏", icon: "none" });
    this.load();
  },

  goTemples() {
    wx.switchTab({ url: "/pages/temples/temples" });
  },
});