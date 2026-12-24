const store = require("../../utils/store.js");
const data = require("../../utils/data.js");
const themeUtil = require("../../utils/theme.js");

// 统一成列表卡片结构，本区与外区共用
function shapeTemple(t) {
  const tags = [];
  t.gods.forEach(function (g) {
    const ms = data.godMatters[g] || [];
    ms.forEach(function (m) {
      if (tags.indexOf(m) < 0) tags.push(m);
    });
  });
  return {
    name: t.name,
    place: t.place,
    type: t.type,
    desc: t.desc,
    img: t.img,
    vegetarian: t.vegetarian,
    gods: t.gods,
    matterTags: tags.slice(0, 2),
  };
}

Page({
  data: {
    theme: {},
    search: "",
    filterArea: "全部地区",
    filterType: "全部类型",
    filterMatter: "全部祈愿",
    list: [],
    others: [],
    places: [],
    types: [],
    matters: [],
    cartCount: 0,
    cartTotal: 0,
  },

  onLoad() {
    this.reload();
  },

  onShow() {
    const theme = themeUtil.themeOf(themeUtil.getRegion());
    this.setData({ theme: theme });
    themeUtil.applyPageChrome(theme);
    this.reload();
    this.syncCart();
  },

  // 购物车角标：件数与金额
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

  reload() {
    const region = themeUtil.getRegion();
    const faiths = store.get("faiths") || [];
    const temples = themeUtil.templesFor(region, faiths).map(shapeTemple);
    this.temples = temples;
    // 全量索引：搜索时可以跨文化区找到寺观
    const all = [];
    data.regions.forEach(function (r) {
      r.temples.forEach(function (t) {
        all.push({ temple: t, regionName: r.name });
      });
    });
    this.allTemples = all;
    const places = ["全部地区"];
    const types = ["全部类型"];
    temples.forEach(function (t) {
      if (places.indexOf(t.place) < 0) places.push(t.place);
      if (types.indexOf(t.type) < 0) types.push(t.type);
    });
    this.setData({
      theme: themeUtil.themeOf(region),
      places: places,
      types: types,
      matters: ["全部祈愿"].concat(data.categories),
    });
    this.apply();
  },

  apply() {
    const search = this.data.search.trim();
    const area = this.data.filterArea;
    const type = this.data.filterType;
    const matter = this.data.filterMatter;
    const region = themeUtil.getRegion();
    const favorites = store.get("favorites") || [];
    function hitMatter(t) {
      return t.gods.some(function (g) {
        return (data.godMatters[g] || []).indexOf(matter) >= 0;
      });
    }
    function matchFilter(t) {
      if (area !== "全部地区" && t.place !== area) return false;
      if (type !== "全部类型" && t.type !== type) return false;
      if (matter !== "全部祈愿" && t.matterTags.indexOf(matter) < 0 && !hitMatter(t)) return false;
      return true;
    }
    const list = (this.temples || [])
      .filter(function (t) {
        if (!matchFilter(t)) return false;
        if (search && t.name.indexOf(search) < 0 && t.place.indexOf(search) < 0) return false;
        return true;
      })
      .map(function (t) {
        return Object.assign({}, t, {
          saved: favorites.some(function (f) {
            return f.name === t.name;
          }),
          regionName: "",
        });
      });
    // 搜索时跨文化区查找：只展示、不切换文化区
    let others = [];
    if (search) {
      const seen = {};
      list.forEach(function (t) {
        seen[t.name] = true;
      });
      others = (this.allTemples || [])
        .filter(function (x) {
          return x.regionName !== region.name && !seen[x.temple.name];
        })
        .map(function (x) {
          const t = shapeTemple(x.temple);
          t.regionName = x.regionName;
          return t;
        })
        .filter(function (t) {
          if (t.name.indexOf(search) < 0 && t.place.indexOf(search) < 0) return false;
          return matchFilter(t);
        })
        .slice(0, 20)
        .map(function (t) {
          t.saved = favorites.some(function (f) {
            return f.name === t.name;
          });
          return t;
        });
    }
    this.setData({ list: list, others: others });
  },

  onSearch(e) {
    this.setData({ search: e.detail.value });
    this.apply();
  },

  clearSearch() {
    this.setData({ search: "" });
    this.apply();
  },

  pickArea() {
    this.sheet(this.data.places, "filterArea", "按地区筛选");
  },

  pickType() {
    this.sheet(this.data.types, "filterType", "按类型筛选");
  },

  pickMatter() {
    this.sheet(this.data.matters, "filterMatter", "按祈愿筛选");
  },

  sheet(options, key, title) {
    this.setData({
      sheetOpen: true,
      sheetTitle: title,
      sheetOptions: options,
      sheetCurrent: this.data[key],
      sheetKey: key,
    });
  },

  closeSheet() {
    this.setData({ sheetOpen: false });
  },

  noop() {},

  chooseSheet(e) {
    const value = e.currentTarget.dataset.value;
    const patch = { sheetOpen: false };
    patch[this.data.sheetKey] = value;
    this.setData(patch);
    this.apply();
  },

  reset() {
    this.setData({
      filterArea: "全部地区",
      filterType: "全部类型",
      filterMatter: "全部祈愿",
      search: "",
    });
    this.apply();
  },

  goCart() {
    wx.navigateTo({ url: "/pkgShop/pages/cart/cart" });
  },

  toggleFav(e) {
    const name = e.currentTarget.dataset.name;
    // 跨区收藏时按寺观真实所属文化区记录，避免收藏跑到当前区名下
    const regionName = e.currentTarget.dataset.region || themeUtil.getRegion().name;
    let favorites = store.get("favorites") || [];
    const exists = favorites.some(function (f) {
      return f.name === name;
    });
    if (exists) {
      favorites = favorites.filter(function (f) {
        return f.name !== name;
      });
    } else {
      favorites = favorites.concat([{ name: name, region: regionName, addedAt: Date.now() }]);
      wx.showToast({ title: "已收藏这处寺观", icon: "none" });
    }
    store.set("favorites", favorites);
    this.apply();
  },

  openTemple(e) {
    const name = e.currentTarget.dataset.name;
    const regionName = e.currentTarget.dataset.region || "";
    let url = "/pkgFlow/pages/temple/temple?name=" + encodeURIComponent(name);
    if (regionName) url += "&region=" + encodeURIComponent(regionName);
    wx.navigateTo({ url: url });
  },

  onShareAppMessage() {
    return { title: "一方寺观，一方心安 · 拜神GO", path: "/pages/temples/temples" };
  },
});
