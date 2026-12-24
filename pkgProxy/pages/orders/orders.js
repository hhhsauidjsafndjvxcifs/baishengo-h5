const store = require("../../../utils/store.js");
const themeUtil = require("../../../utils/theme.js");
const proxy = require("../../../utils/proxy.js");

function pad2(n) {
  return n < 10 ? "0" + n : "" + n;
}

function timeText(ts) {
  if (!ts) return "刚刚";
  const d = new Date(ts);
  return (
    d.getMonth() + 1 + "月" + d.getDate() + "日 " + pad2(d.getHours()) + ":" + pad2(d.getMinutes())
  );
}

Page({
  data: {
    theme: {},
    list: [],
    count: 0,
    activeCount: 0,
    doneCount: 0,
  },

  onShow() {
    const theme = themeUtil.themeOf();
    this.setData({ theme: theme });
    themeUtil.applyPageChrome(theme);
    this.load();
  },

  load() {
    const raw = store.get("proxyOrders") || [];
    let activeCount = 0;
    let doneCount = 0;
    const list = raw.map(function (o) {
      const st = proxy.statusOf(o);
      if (st.statusKey === "done") doneCount += 1;
      else activeCount += 1;
      return {
        no: o.no,
        temple: o.temple,
        god: o.god,
        statusKey: st.statusKey,
        statusLabel: st.statusLabel,
        statusText: st.statusText,
        progress: st.progress,
        timeText: timeText(o.createdAt),
      };
    });
    this.setData({
      list: list,
      count: list.length,
      activeCount: activeCount,
      doneCount: doneCount,
    });
  },

  openOrder(e) {
    wx.navigateTo({ url: "/pkgProxy/pages/proxy/proxy?no=" + e.currentTarget.dataset.no });
  },

  goHome() {
    wx.switchTab({ url: "/pages/home/home" });
  },
});