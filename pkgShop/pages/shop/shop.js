const store = require("../../../utils/store.js");
const themeUtil = require("../../../utils/theme.js");
const data = require("../../../utils/data.js");
const templeShop = require("../../utils/temple-shop.js");

Page({
  data: {
    theme: {},
    shops: [],
    cats: [],
    active: "全部",
    list: [],
    count: 0,
    detail: null,
    shop: null,
    templeName: "",
    cartCount: 0,
    cartTotal: 0,
  },

  onShow() {
    const theme = themeUtil.themeOf();
    this.setData({ theme: theme });
    themeUtil.applyPageChrome(theme);
    this.syncCart();
  },

  onLoad(query) {
    const name = query && query.temple ? decodeURIComponent(query.temple) : "";
    this.all = [];

    // 没有指定寺观：先让人挑一座，再进它的店
    if (!name) {
      const region = themeUtil.getRegion();
      const shops = region.temples.map(function (t) {
        const s = templeShop.shopOf(t);
        return {
          name: t.name,
          place: t.place,
          type: t.type,
          count: s.count,
          cover: s.items[0].img,
        };
      });
      this.setData({
        theme: themeUtil.themeOf(),
        shops: shops,
        shop: null,
        templeName: "",
        cats: [],
        list: [],
        count: 0,
      });
      this.syncCart();
      return;
    }

    const found = templeShop.findTemple(data.regions, name);
    const shop = found ? templeShop.shopOf(found.temple) : null;
    this.all = shop ? shop.items : [];
    const cats = ["全部"].concat(
      this.all
        .map(function (p) {
          return p.cat;
        })
        .filter(function (c, i, arr) {
          return arr.indexOf(c) === i;
        })
    );

    this.setData({
      theme: themeUtil.themeOf(),
      shops: [],
      shop: shop,
      templeName: name,
      cats: cats,
      active: "全部",
      list: this.all,
      count: this.all.length,
    });
    this.syncCart();
  },

  /* ---------------- 货架 ---------------- */
  filterCat(e) {
    const cat = e.currentTarget.dataset.cat;
    const list =
      cat === "全部"
        ? this.all
        : this.all.filter(function (p) {
            return p.cat === cat;
          });
    this.setData({ active: cat, list: list });
  },

  openDetail(e) {
    const id = e.currentTarget.dataset.id;
    const item = this.all.filter(function (p) {
      return String(p.id) === String(id);
    })[0];
    if (!item) return;
    this.setData({ detail: Object.assign({}, item, { num: 1 }) });
  },

  closeDetail() {
    this.setData({ detail: null });
  },

  noop() {},

  /* ---------------- 购物车 ---------------- */
  syncCart() {
    const cart = store.get("shopCart") || [];
    let count = 0;
    let total = 0;
    cart.forEach(function (row) {
      count += row.qty || 0;
      total += (row.qty || 0) * (row.price || 0);
    });
    this.setData({ cartCount: count, cartTotal: Math.round(total * 100) / 100 });
  },

  addCart() {
    const item = this.data.detail;
    if (!item) return;
    const cart = store.get("shopCart") || [];
    const temple = this.data.templeName || "";
    const key = String(item.id) + "@" + temple;
    const row = cart.filter(function (r) {
      return (r.key || String(r.id) + "@" + (r.temple || "")) === key;
    })[0];
    if (row) {
      row.qty += item.num || 1;
    } else {
      cart.push({
        id: item.id,
        key: key,
        qty: item.num || 1,
        name: item.name,
        price: item.price,
        img: item.img,
        temple: temple,
      });
    }
    store.set("shopCart", cart);
    this.syncCart();
    this.setData({ detail: null });
    wx.showToast({ title: "已放入购物车", icon: "none" });
  },

  numStep(e) {
    const step = Number(e.currentTarget.dataset.step);
    const detail = this.data.detail;
    if (!detail) return;
    const num = Math.min(99, Math.max(1, (detail.num || 1) + step));
    this.setData({ "detail.num": num });
  },

  openCart() {
    wx.navigateTo({ url: "/pkgShop/pages/cart/cart" });
  },

  /* ---------------- 客服 ---------------- */
  openService() {
    wx.navigateTo({
      url: "/pages/service/service?from=shop&temple=" + encodeURIComponent(this.data.templeName || ""),
    });
  },

  pickShop(e) {
    const name = e.currentTarget.dataset.name;
    wx.navigateTo({ url: "/pkgShop/pages/shop/shop?temple=" + encodeURIComponent(name) });
  },

  onShareAppMessage() {
    return {
      title: this.data.shop ? this.data.shop.title : "拜神GO · 寺观文创",
      path:
        "/pkgShop/pages/shop/shop" +
        (this.data.templeName ? "?temple=" + encodeURIComponent(this.data.templeName) : ""),
    };
  },
});