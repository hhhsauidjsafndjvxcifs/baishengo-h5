const store = require("../../../utils/store.js");
const themeUtil = require("../../../utils/theme.js");
const util = require("../../../utils/util.js");
const catalog = require("../../../utils/shop-catalog.js");

const EMPTY_ADDR = { name: "", phone: "", city: "", detail: "" };

function money(n) {
  return Math.round(n * 100) / 100;
}

Page({
  data: {
    theme: {},
    items: [],
    count: 0,
    total: 0,
    gain: 0,
    addr: EMPTY_ADDR,
    addrReady: false,
    paying: false,
  },

  onShow() {
    const theme = themeUtil.themeOf();
    this.setData({ theme: theme });
    themeUtil.applyPageChrome(theme);
    this.load();
  },

  load() {
    const cart = store.get("shopCart") || [];
    let count = 0;
    let total = 0;
    let repaired = false;
    const items = cart.map(function (row) {
      // 价格、名称、图片一律以商品目录为准：
      // 早期版本存的是失效的 CDN 链接或干脆没有图片字段，按 id 重算才不会留空图
      const hit = catalog.PRODUCTS.filter(function (x) {
        return String(x.i) === String(row.id);
      })[0];
      if (hit) {
        const fixedImg = catalog.productImg(hit.i);
        if (row.name !== hit.n || row.price !== hit.p || row.img !== fixedImg) {
          row.name = hit.n;
          row.price = hit.p;
          row.img = fixedImg;
          row.cat = row.cat || hit.c;
          repaired = true;
        }
      } else if (row.temple || !row.name) {
        // 本寺限定款不在目录里，只能按寺观名重建
        if (!row.name && row.temple) row.name = "「" + row.temple + "」祈愿明信片";
        if (!row.price) row.price = 22;
        if (!row.img) row.img = catalog.productImg(10);
        repaired = true;
      }
      count += row.qty || 0;
      total += (row.qty || 0) * (row.price || 0);
      return Object.assign({}, row, {
        key: row.key || String(row.id) + "@" + (row.temple || ""),
        line: money((row.qty || 0) * (row.price || 0)),
      });
    });
    if (repaired) store.set("shopCart", cart);
    const addr = store.get("shopAddress") || EMPTY_ADDR;
    total = money(total);
    this.setData({
      items: items,
      count: count,
      total: total,
      gain: Math.min(150, Math.floor(total)),
      addr: addr,
      addrReady: !!(addr.name && addr.phone && addr.city && addr.detail),
    });
  },

  step(e) {
    const key = e.currentTarget.dataset.key;
    const step = Number(e.currentTarget.dataset.step);
    const cart = store.get("shopCart") || [];
    const row = cart.filter(function (r) {
      return (r.key || String(r.id) + "@" + (r.temple || "")) === key;
    })[0];
    if (!row) return;
    row.qty = (row.qty || 0) + step;
    store.set(
      "shopCart",
      cart.filter(function (r) {
        return r.qty > 0;
      })
    );
    this.load();
  },

  remove(e) {
    const key = e.currentTarget.dataset.key;
    const next = (store.get("shopCart") || []).filter(function (r) {
      return (r.key || String(r.id) + "@" + (r.temple || "")) !== key;
    });
    store.set("shopCart", next);
    this.load();
  },

  clear() {
    const that = this;
    wx.showModal({
      title: "清空购物车",
      content: "已挑的好物都会移除。",
      confirmText: "清空",
      confirmColor: "#C0453F",
      success: function (res) {
        if (!res.confirm) return;
        store.set("shopCart", []);
        that.load();
      },
    });
  },

  goShop() {
    wx.navigateTo({ url: "/pkgShop/pages/shop/shop" });
  },

  /* ---------------- 结算 ---------------- */
  toPay() {
    if (!this.data.count) return;
    this.setData({ paying: true });
  },

  closePay() {
    this.setData({ paying: false });
  },

  noop() {},

  onAddrInput(e) {
    const field = e.currentTarget.dataset.field;
    const value = e.detail.value;
    this.setData({ ["addr." + field]: value });
    const a = Object.assign({}, this.data.addr, { [field]: value });
    this.setData({ addrReady: !!(a.name && a.phone && a.city && a.detail) });
  },

  pickCity(e) {
    const value = (e.detail.value || []).join(" ");
    this.setData({ "addr.city": value });
    const a = Object.assign({}, this.data.addr, { city: value });
    this.setData({ addrReady: !!(a.name && a.phone && a.city && a.detail) });
  },

  submit() {
    const a = this.data.addr;
    if (!a.name.trim()) {
      wx.showToast({ title: "请填写收件人", icon: "none" });
      return;
    }
    if (!/^1\d{10}$/.test(a.phone)) {
      wx.showToast({ title: "请填写 11 位手机号", icon: "none" });
      return;
    }
    if (!a.city.trim()) {
      wx.showToast({ title: "请选择所在地区", icon: "none" });
      return;
    }
    if (!a.detail.trim()) {
      wx.showToast({ title: "请填写详细地址", icon: "none" });
      return;
    }

    const items = this.data.items.map(function (p) {
      return {
        id: p.id,
        name: p.name,
        qty: p.qty,
        price: p.price,
        img: p.img,
        temple: p.temple || "",
      };
    });
    const orders = store.get("shopOrders") || [];
    const no = "BS" + String(Date.now()).slice(-8);
    orders.unshift({
      no: no,
      ts: Date.now(),
      time: new Date().toLocaleString(),
      total: this.data.total,
      address: Object.assign({}, a),
      items: items,
    });
    store.set("shopOrders", orders.slice(0, 20));
    store.set("shopAddress", a);

    // 文创消费加福气：每 1 元得 1 福气，单笔上限 150
    const gain = this.data.gain;
    const before = store.get("fortune");
    store.set("fortune", before + gain);
    const records = store.get("fortuneRecords") || [];
    records.unshift({
      id: Date.now(),
      reason: "文创消费 · " + items.length + " 种好物",
      amount: gain,
      date: util.dateKey(new Date()),
      time: util.timeLabel(new Date()),
    });
    store.set("fortuneRecords", records.slice(0, 60));

    store.set("shopCart", []);
    this.setData({ paying: false });
    this.load();

    wx.showModal({
      title: "下单成功 · 福气 +" + gain,
      content:
        "订单号 " +
        no +
        "\n共 " +
        items.length +
        " 种 " +
        this.data.count +
        " 件，合计 ¥" +
        money(this.data.total) +
        "\n\n获得福气 +" +
        gain +
        "，已计入你的福树（现有 " +
        (before + gain) +
        "）。\n下单只记录在本机，不会真实扣款与发货",
      showCancel: false,
      confirmText: "知道了",
      confirmColor: themeUtil.themeOf().primary,
    });
  },
});