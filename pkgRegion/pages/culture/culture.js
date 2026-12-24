const themeUtil = require("../../../utils/theme.js");
const cultureUtil = require("../../../utils/culture.js");

Page({
  data: {
    theme: {},
    cultureTitle: "",
    culture: {},
  },

  onShow() {
    const theme = themeUtil.themeOf();
    this.setData({ theme: theme });
    themeUtil.applyPageChrome(theme);
  },

  onLoad() {
    const region = themeUtil.getRegion();
    const theme = themeUtil.themeOf(region);
    const culture = cultureUtil.of(region.name);
    this.setData({
      theme: theme,
      cultureTitle: region.name + "的节俗与供桌",
      culture: culture,
    });
    wx.setNavigationBarTitle({ title: region.name + "民俗小记" });
  },

});
