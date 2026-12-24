// 本地存储：与原型一致的 key 语义，全部离线可用
const KEYS = {
  region: "bsgo_region",
  faiths: "bsgo_faiths",
  fortune: "bsgo_fortune",
  fortuneRecords: "bsgo_fortune_records",
  blessings: "bsgo_blessings",
  tasksDone: "bsgo_tasks",
  favorites: "bsgo_favorites",
  bags: "bsgo_bags",
  profileName: "bsgo_name",
  profileNameDefaulted: "bsgo_name_defaulted",
  visited: "bsgo_visited",
  orders: "bsgo_orders",
  shopWish: "bsgo_shop_wish",
  shopCart: "bsgo_shop_cart",
  shopAddress: "bsgo_shop_address",
  shopOrders: "bsgo_shop_orders",
  posts: "bsgo_posts",
  postReactions: "bsgo_post_reactions",
  postComments: "bsgo_post_comments",
  bgm: "bsgo_bgm",
  bgmLast: "bsgo_bgm_last",
  proxyOrders: "bsgo_proxy_orders",
  eventBookings: "bsgo_event_bookings",
};

const DEFAULTS = {
  region: -1,
  faiths: [],
  fortune: 268,
  fortuneRecords: [
    { id: 1, reason: "每日签到", amount: 10, time: "开户礼" },
    { id: 2, reason: "完成祈福", amount: 30, time: "开户礼" },
    { id: 3, reason: "收集福气", amount: 8, time: "开户礼" },
  ],
  blessings: [],
  tasksDone: {},
  favorites: [],
  bags: [],
  profileName: "福主001",
  profileNameDefaulted: false,
  visited: false,
  orders: [],
  shopWish: [],
  shopCart: [],
  shopAddress: { name: "", phone: "", city: "", detail: "" },
  shopOrders: [],
  posts: [],
  postReactions: {},
  postComments: {},
  bgm: "auto",
  bgmLast: "auto",
  proxyOrders: [],
  eventBookings: [],
};

function get(key, fallback) {
  try {
    const v = wx.getStorageSync(KEYS[key]);
    if (v === "" || v === undefined || v === null) {
      return fallback === undefined ? DEFAULTS[key] : fallback;
    }
    return v;
  } catch (e) {
    return fallback === undefined ? DEFAULTS[key] : fallback;
  }
}

function set(key, value) {
  try {
    wx.setStorageSync(KEYS[key], value);
  } catch (e) {}
  return value;
}

function initDefaults() {
  Object.keys(KEYS).forEach((key) => {
    try {
      const raw = wx.getStorageSync(KEYS[key]);
      if (raw === "" || raw === undefined || raw === null) {
        wx.setStorageSync(KEYS[key], DEFAULTS[key]);
      }
    } catch (e) {}
  });
}

function clearAll() {
  Object.keys(KEYS).forEach((key) => {
    try {
      wx.removeStorageSync(KEYS[key]);
    } catch (e) {}
  });
  initDefaults();
}

module.exports = {
  KEYS,
  get,
  set,
  initDefaults,
  clearAll,
};
