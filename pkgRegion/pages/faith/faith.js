const store = require("../../../utils/store.js");
const data = require("../../../utils/data.js");
const themeUtil = require("../../../utils/theme.js");

Page({
  data: {
    theme: {},
    mode: "onboard",
    regionName: "",
    options: [],
    selected: [],
    allSelected: false,
  },

  onShow() {
    const theme = themeUtil.themeOf();
    this.setData({ theme: theme });
    themeUtil.applyPageChrome(theme);
  },

  onLoad(query) {
    const region = themeUtil.getRegion();
    const saved = store.get("faiths") || [];
    const options = data.faithOptions.map(function (f) {
      const d = data.deities[f.god];
            return {
        id: f.id,
        name: f.name,
        subtitle: f.subtitle,
        desc: f.desc,
        img: d ? d.img : "",
        checked: saved.indexOf(f.id) >= 0,
      };
    });
    this.setData({
      theme: themeUtil.themeOf(region),
      mode: (query && query.mode) || "onboard",
      regionName: region.name,
      options: options,
      selected: saved.slice(0),
      allSelected: saved.length === data.faithOptions.length,
    });
  },

  toggle(e) {
    const id = e.currentTarget.dataset.id;
    const selected = this.data.selected.slice(0);
    const i = selected.indexOf(id);
    if (i >= 0) selected.splice(i, 1);
    else selected.push(id);
    store.set("faiths", selected);
    this.setData({
      selected: selected,
      options: this.data.options.map(function (o) {
        return {
          id: o.id,
          name: o.name,
          subtitle: o.subtitle,
          desc: o.desc,
          img: o.img,
          checked: selected.indexOf(o.id) >= 0,
        };
      }),
      allSelected: selected.length === data.faithOptions.length,
    });
  },

  toggleAll() {
    const all = this.data.allSelected
      ? []
      : data.faithOptions.map(function (f) {
          return f.id;
        });
    store.set("faiths", all);
    this.setData({
      selected: all,
      allSelected: all.length === data.faithOptions.length,
      options: this.data.options.map(function (o) {
        return {
          id: o.id,
          name: o.name,
          subtitle: o.subtitle,
          desc: o.desc,
          img: o.img,
          checked: all.indexOf(o.id) >= 0,
        };
      }),
    });
  },

  finish() {
    if (!this.data.selected.length) {
      wx.showToast({ title: "请至少选择一种", icon: "none" });
      return;
    }
    store.set("faiths", this.data.selected);
    const region = themeUtil.getRegion();
    themeUtil.applyTabBar(themeUtil.themeOf(region));
    if (this.data.mode === "onboard") {
      wx.reLaunch({ url: "/pages/home/home" });
    } else {
      wx.navigateBack();
    }
  },
});
