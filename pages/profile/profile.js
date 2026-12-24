const store = require("../../utils/store.js");
const data = require("../../utils/data.js");
const themeUtil = require("../../utils/theme.js");
const util = require("../../utils/util.js");
const audio = require("../../utils/audio.js");

Page({
  data: {
    theme: {},
    region: {},
    name: "",
    faithLabels: [],
    stats: {},
    fortune: 0,
    levelName: "",
    version: "1.0.0",
    bgmOn: true,
    bgmMode: "auto",
    bgmTracks: [],
    bgmCurrent: {},
    showBgm: false,
  },

  onLoad() {
    // 本次版本把默认称呼统一切到「福主001」；之后仍可在编辑里自行改名。
    if (!store.get("profileNameDefaulted")) {
      store.set("profileName", "福主001");
      store.set("profileNameDefaulted", true);
    }
    this.refresh();
  },

  onShow() {
    const theme = themeUtil.themeOf();
    this.setData({ theme: theme });
    themeUtil.applyPageChrome(theme);
    this.refresh();
    if (!this._audioUnsub) {
      this._audioUnsub = audio.subscribe(() => this.refresh());
    }
  },

  onHide() {
    if (this._audioUnsub) {
      this._audioUnsub();
      this._audioUnsub = null;
    }
  },

  onUnload() {
    if (this._audioUnsub) {
      this._audioUnsub();
      this._audioUnsub = null;
    }
  },

  refresh() {
    const theme = themeUtil.themeOf();
    const region = themeUtil.getRegion();
    const name = store.get("profileName") || "福主001";
    const faiths = store.get("faiths") || [];
    const labels = data.faithOptions
      .filter(function (f) {
        return faiths.indexOf(f.id) >= 0;
      })
      .map(function (f) {
        return f.name;
      });
    const bgmMode = audio.mode();
    const current = audio.TRACKS[audio.trackKey() || "tao"] || audio.TRACKS.tao;
    const growth = util.growthFor(store.get("fortune"));
    const favNames = store.get("favorites") || [];
    const favs = [];
    favNames.forEach((fn) => {
      const favName = fn && fn.name ? fn.name : fn;
      data.regions.forEach((r) => {
        r.temples.forEach((t) => {
          if (t.name === favName) {
            if (!favs.some((x) => x.name === t.name)) {
              favs.push({
                name: t.name,
                place: t.place,
                type: t.type,
                img: t.img,
                region: r.name,
              });
            }
          }
        });
      });
    });
    this.setData({
      theme: theme,
      region: region,
      name: name,
      faithLabels: labels.length ? labels : ["尚未选择"],
      fortune: store.get("fortune"),
      levelName: growth.name,
      bgmOn: bgmMode !== "off",
      bgmMode: bgmMode,
      bgmTracks: audio.list(),
      bgmCurrent: current,
      bgmSub: current.name + " · " + (bgmMode === "auto" ? "跟随信仰偏好" : "手动选择"),
      stats: {
        bless: (store.get("blessings") || []).length,
        fortune: store.get("fortune"),
        fav: favs.length,
        order: (store.get("orders") || []).length,
      },
    });
    themeUtil.applyTabBar(theme);
  },

  rename() {
    wx.showModal({
      title: "给自己一个称呼",
      editable: true,
      placeholderText: "如：福主001",
      content: this.data.name,
      success: (res) => {
        if (!res.confirm) return;
        const v = (res.content || "").trim().slice(0, 12);
        if (!v) return;
        store.set("profileName", v);
        this.refresh();
        wx.showToast({ title: "已更新", icon: "none" });
      },
    });
  },

  openBgm() {
    this.setData({ showBgm: true });
  },

  closeBgm() {
    this.setData({ showBgm: false });
  },

  noop() {},

  onBgmSwitch(e) {
    const on = e && e.detail ? e.detail.value : false;
    audio.setMode(on ? (this.data.bgmMode === "off" ? audio.lastMode() : this.data.bgmMode) : "off");
    wx.showToast({ title: on ? "背景音乐已开启" : "背景音乐已关闭", icon: "none" });
  },

  toggleBgm() {
    const off = this.data.bgmOn;
    audio.setMode(off ? "off" : (this.data.bgmMode === "off" ? audio.lastMode() : this.data.bgmMode));
  },

  turnOff() {
    audio.setMode("off");
    this.refresh();
    this.setData({ showBgm: false });
  },

  chooseTrack(e) {
    const key = e.currentTarget.dataset.key;
    audio.setMode(key);
    this.refresh();
    this.setData({ showBgm: false });
    wx.showToast({ title: "已切换 · " + audio.TRACKS[key].name, icon: "none" });
  },

  useAuto() {
    audio.setMode("auto");
    this.refresh();
    this.setData({ showBgm: false });
    wx.showToast({ title: "已跟随信仰偏好", icon: "none" });
  },

  switchRegion() {
    wx.navigateTo({ url: "/pkgRegion/pages/region/region?mode=switch" });
  },

  editFaith() {
    wx.navigateTo({ url: "/pkgRegion/pages/faith/faith?mode=edit" });
  },

  goFavorites() {
    wx.navigateTo({ url: "/pages/favorites/favorites" });
  },

  openTemple(e) {
    const name = e.currentTarget.dataset.name;
    wx.navigateTo({ url: "/pkgFlow/pages/temple/temple?name=" + encodeURIComponent(name) });
  },

  goHistory() {
    wx.navigateTo({ url: "/pkgRegion/pages/history/history" });
  },

  about() {
    wx.showModal({
      title: "关于拜神GO",
      content:
        "拜神GO 是一款民俗文化体验小程序：了解一方水土的神明与寺观，按地方习俗备一份供品，写下心愿，敬上一炷香。\n\n内容围绕各地民俗记忆整理，不提供线上宗教服务、票务或商品交易。数据仅保存在你的手机上，不上传服务器。版本 " +
        this.data.version,
      showCancel: false,
      confirmText: "知道了",
      confirmColor: themeUtil.themeOf().primary,
    });
  },

  clearData() {
    wx.showModal({
      title: "清除本地数据？",
      content: "将清空文化区、信仰偏好、福气值、心愿记录与收藏，且无法恢复。",
      confirmText: "清除",
      confirmColor: themeUtil.themeOf().primary,
      success: (res) => {
        if (!res.confirm) return;
        store.clearAll();
        wx.removeStorageSync("bsgo_checkin_day");
        wx.showToast({ title: "已恢复初始状态", icon: "none" });
        setTimeout(() => {
          wx.reLaunch({ url: "/pages/splash/splash" });
        }, 800);
      },
    });
  },

  contact() {
    wx.showModal({
      title: "联系与反馈",
      content:
        "当前版本未接入客服系统，如需反馈与建议，可在小程序后台留言。",
      showCancel: false,
      confirmText: "好",
      confirmColor: themeUtil.themeOf().primary,
    });
  },
});
