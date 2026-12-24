const store = require("../../utils/store.js");
const themeUtil = require("../../utils/theme.js");

Page({
  data: { theme: null },

  onLoad() {
    const idx = store.get("region");
    const hasRegion = typeof idx === "number" && idx >= 0;
    const theme = themeUtil.themeOf();
    const deep = themeUtil.mix(theme.primary, "#000000", 0.16);
    this.setData({
      theme: Object.assign({}, theme, {
        splashBg:
          "radial-gradient(circle at 50% 34%, " + theme.primary + " 0%, " + theme.primary +
          " 46%, " + deep + " 100%)",
      }),
    });
    themeUtil.applyTabBar(theme);
    this.timer = setTimeout(() => {
      if (hasRegion) {
        wx.switchTab({ url: "/pages/home/home" });
      } else {
        wx.reLaunch({ url: "/pkgRegion/pages/region/region" });
      }
    }, 2500);
  },

  onUnload() {
    if (this.timer) clearTimeout(this.timer);
  },
});
