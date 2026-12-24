const store = require("../../../utils/store.js");
const data = require("../../../utils/data.js");
const themeUtil = require("../../../utils/theme.js");
const templeProfile = require("../../utils/temple-profile.js");
const godIntro = require("../../utils/god-intro.js");
const deityArt = require("../../utils/deity-art.js");
const templeShop = require("../../../utils/temple-shop.js");

Page({
  data: {
    theme: {},
    temple: {},
    templeRegionName: "",
    foreignRegion: "",
    scanHint: false,
    favHint: false,
    profile: { origin: "", standing: "", present: "", events: [] },
    gods: [],
    saved: false,
    notFound: false,
    godOpen: false,
    godSheet: null,
    shop: null,
    shopPreview: [],
  },

  onShow() {
    const theme = themeUtil.themeOf();
    this.setData({ theme: theme });
    themeUtil.applyPageChrome(theme);
  },

  onLoad(query) {
    const region = themeUtil.getRegion();
    // 兼容两种参数：?name=（小程序内跳转）与 ?temple=（线下二维码里的链接参数）
    const rawName = (query && (query.name || query.temple)) || "";
    const name = rawName ? decodeURIComponent(rawName) : "";
    const wantRegion = query && query.region ? decodeURIComponent(query.region) : "";
    let target = null;
    let targetRegion = region;
    // 跨文化区查看：先定位到它真正的归属区
    if (wantRegion) {
      const hitRegion = data.regions.filter(function (r) {
        return r.name === wantRegion;
      })[0];
      if (hitRegion) {
        const hit = hitRegion.temples.filter(function (t) {
          return t.name === name;
        })[0];
        if (hit) {
          target = hit;
          targetRegion = hitRegion;
        }
      }
    }
    if (!target) {
      const pool = themeUtil.templesFor(region, store.get("faiths") || []);
      target = pool.filter(function (t) {
        return t.name === name;
      })[0];
    }
    if (!target) {
      data.regions.forEach(function (r) {
        r.temples.forEach(function (t) {
          if (!target && t.name === name) {
            target = t;
            targetRegion = r;
          }
        });
      });
    }
    if (!target) {
      this.setData({ theme: themeUtil.themeOf(region), notFound: true });
      wx.showToast({ title: "未找到这处寺观", icon: "none" });
      return;
    }
    this.temple = target;
    this.templeRegion = targetRegion;
    const gods = target.gods.map(function (g) {
      const d = data.deities[g];
      const ms = data.godMatters[g] || [];
      return {
        name: g,
        img: deityArt.imgOf(g, target.name),
        matters: ms.slice(0, 2).join(" · ") + "祈愿",
        intro: d ? d.intro : data.godInfo[g] || "承载一方民俗记忆。",
        more: godIntro.longFor(g),
      };
    });
    const favorites = store.get("favorites") || [];
    const saved = favorites.some(function (f) {
      return f.name === target.name;
    });
    const fromScan = query && query.from === "scan";
    const shop = templeShop.shopOf(target);
    this.setData({
      // 不在详情页自动切换文化区，主题仍沿用当前区
      theme: themeUtil.themeOf(region),
      temple: target,
      templeRegionName: targetRegion.name,
      foreignRegion: targetRegion.name !== region.name ? targetRegion.name : "",
      profile: templeProfile.profileFor(target),
      gods: gods,
      saved: saved,
      shop: shop,
      shopPreview: shop ? shop.items.slice(0, 3) : [],
      scanHint: fromScan && !saved,
    });
    wx.setNavigationBarTitle({ title: target.name });
  },

  // 没找到寺观时的出口
  backToList() {
    wx.switchTab({ url: "/pages/temples/temples" });
  },

  // 本寺文创 → 这处寺观自己的小店
  goShop() {
    if (!this.temple) return;
    wx.navigateTo({
      url: "/pkgShop/pages/shop/shop?temple=" + encodeURIComponent(this.temple.name),
    });
  },

  // 活动行 → 活动详情（可预约）
  goEvent(e) {
    const idx = Number(e.currentTarget.dataset.index);
    const ev = (this.data.profile.events || [])[idx];
    if (!ev || !this.temple) return;
    wx.navigateTo({
      url:
        "/pkgFlow/pages/event/event?temple=" +
        encodeURIComponent(this.temple.name) +
        "&title=" +
        encodeURIComponent(ev.title),
    });
  },

  // 直达这处寺观的拜拜流程
  goPray() {
    if (!this.temple) return;
    wx.navigateTo({
      url: "/pkgFlow/pages/flow/flow?temple=" + encodeURIComponent(this.temple.name),
    });
  },

  // 关掉扫码引导弹窗：同时在左上角收藏按钮上做三下脉冲，指一下位置
  closeScanHint() {
    if (!this.data.scanHint) return;
    this.setData({ scanHint: false, favHint: true });
    if (this.favTimer) clearTimeout(this.favTimer);
    this.favTimer = setTimeout(() => {
      this.setData({ favHint: false });
    }, 4200);
  },

  noop() {},

  onUnload() {
    if (this.favTimer) clearTimeout(this.favTimer);
  },

  // 扫码到访时的一键收藏
  favFromScan() {
    if (!this.data.saved) this.toggleFav();
    this.setData({ scanHint: false });
    wx.showToast({
      title: "已收藏，拜拜时可在「我的收藏」里直接选",
      icon: "none",
      duration: 2200,
    });
  },

  // 用户确认后才切换文化区
  switchRegion() {
    const name = this.data.foreignRegion;
    if (!name) return;
    let index = -1;
    data.regions.forEach(function (r, i) {
      if (r.name === name) index = i;
    });
    if (index < 0) return;
    store.set("region", index);
    const theme = themeUtil.themeOf(data.regions[index]);
    this.setData({ theme: theme, foreignRegion: "" });
    themeUtil.applyPageChrome(theme);
    wx.showToast({ title: "已切换到" + name + "文化区", icon: "none" });
  },

  toggleFav() {
    if (this.favTimer) clearTimeout(this.favTimer);
    this.setData({ favHint: false });
    let favorites = store.get("favorites") || [];
    const regionName = (this.templeRegion && this.templeRegion.name) || themeUtil.getRegion().name;
    const exists = favorites.some((f) => f.name === this.temple.name);
    if (exists) {
      favorites = favorites.filter((f) => f.name !== this.temple.name);
    } else {
      favorites = favorites.concat([
        { name: this.temple.name, region: regionName, addedAt: Date.now() },
      ]);
      wx.showToast({ title: "已收藏这处寺观", icon: "none" });
    }
    store.set("favorites", favorites);
    this.setData({ saved: !exists });
  },

  openGod(e) {
    const item = this.data.gods[Number(e.currentTarget.dataset.index)];
    if (!item) return;
    this.setData({ godSheet: item, godOpen: true });
  },

  closeGod() {
    if (!this.data.godOpen) return;
    this.setData({ godOpen: false });
  },

  noop() {},

  bookTicket() {
    wx.showModal({
      title: "门票与时段预约",
      content:
        "线上预约需要接入票务系统，当前版本保留服务入口介绍，可到现场购票或咨询寺观。",
      showCancel: false,
      confirmText: "知道了",
      confirmColor: themeUtil.themeOf().primary,
    });
  },

  onShareAppMessage() {
    return {
      title: this.temple.name + " · 拜神GO",
      path: "/pkgFlow/pages/temple/temple?name=" + encodeURIComponent(this.temple.name),
    };
  },
});
