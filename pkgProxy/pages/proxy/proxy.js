const store = require("../../../utils/store.js");
const themeUtil = require("../../../utils/theme.js");
const proxy = require("../../../utils/proxy.js");
const siteData = require("../../../utils/data.js");

// 开场按用户所选寺观/神明的宗教分组，避免僧、道、民间信俗混用。
// 佛教：寺院与法师；道教：宫观与道长；民间：庙宇与在地师傅。
const INTRO_SETS = {
  buddhist: {
    tag: "佛寺现场 · 代祈福",
    role: "法师",
    photos: [
      "/pkgProxy/images/live/buddhist-altar.webp",
      "/pkgProxy/images/live/buddhist-bow.webp",
      "/pkgProxy/images/live/buddhist-chant.webp",
      "/pkgProxy/images/live/buddhist-temple.webp",
    ],
    scenes: [
      "一炷香的时间，替你把想说的话说完",
      "你写下的心愿，会在佛前被念出来",
      "香火、供品、叩拜，都由在地法师替你完成",
      "每一单都含现场影像回传，完成后发给你",
    ],
    replay: "/pkgProxy/images/live/tao-altar.webp",
  },
  tao: {
    tag: "道观现场 · 代祈福",
    role: "道长",
    photos: [
      "/pkgProxy/images/live/tao-chant.webp",
      "/pkgProxy/images/live/tao-light.webp",
      "/pkgProxy/images/live/tao-temple.webp",
      "/pkgProxy/images/live/folk-altar.webp",
    ],
    scenes: [
      "一炷香的时间，替你把想说的话说完",
      "你写下的心愿，会在殿前被念出来",
      "香火、供品、叩拜，都由在地道长替你完成",
      "每一单都含现场影像回传，完成后发给你",
    ],
    replay: "/pkgProxy/images/live/folk-incense.webp",
  },
  folk: {
    tag: "庙宇现场 · 代祈福",
    role: "师傅",
    photos: [
      "/pkgProxy/images/live/folk-offer.webp",
      "/pkgProxy/images/live/folk-temple.webp",
      "/pkgProxy/images/live/folk-temple.webp",
      "/pkgProxy/images/live/folk-temple.webp",
    ],
    scenes: [
      "一炷香的时间，替你把想说的话说完",
      "你写下的心愿，会在案前被念出来",
      "香火、供品、叩拜，都由在地师傅替你完成",
      "每一单都含现场影像回传，完成后发给你",
    ],
    replay: "/pkgProxy/images/live/folk-temple.webp",
  },
};

function faithOfTemple(name) {
  const regions = siteData.regions || [];
  for (let i = 0; i < regions.length; i++) {
    const temples = regions[i].temples || [];
    for (let j = 0; j < temples.length; j++) {
      if (temples[j].name !== name) continue;
      if (temples[j].type === "佛教寺院") return "buddhist";
      if (temples[j].type === "道教宫观") return "tao";
      return "folk";
    }
  }
  return "";
}

function faithOfGod(name) {
  const god = (siteData.deities || {})[name];
  const faiths = (god && god.faiths) || [];
  for (let i = 0; i < faiths.length; i++) {
    if (INTRO_SETS[faiths[i]]) return faiths[i];
  }
  return "";
}

// 神明信仰最直接；神明不在资料里时退回寺观类型；再兜底到民间庙宇。
// 例：妈祖归民间，关圣帝君归道教，释迦牟尼佛归佛教；同一座天后宫不会因为寺观标成道观就改用道长画面。
function resolveIntroFaith(templeName, godName) {
  return faithOfGod(godName) || faithOfTemple(templeName) || "folk";
}

function pad2(n) {
  return n < 10 ? "0" + n : String(n);
}

function formatCreated(ts) {
  if (!ts) return "刚刚";
  const d = new Date(ts);
  return (
    d.getMonth() + 1 + "月" + d.getDate() + "日 " + pad2(d.getHours()) + ":" + pad2(d.getMinutes())
  );
}

function buildPriceRows(order) {
  const rows = [{ label: proxy.BASE.name, price: proxy.BASE.price }];
  (order.extras || []).forEach(function (k) {
    const item = proxy.EXTRAS.filter(function (e) {
      return e.k === k;
    })[0];
    if (item) rows.push({ label: item.name, price: item.price });
  });
  return rows;
}


Page({
  data: {
    theme: {},
    regionName: "",
    mode: "new",
    step: "intro",
    scene: 0,
    progress: 0,
    img: "",
    religion: "folk",
    introPhotos: INTRO_SETS.folk.photos,
    introTag: INTRO_SETS.folk.tag,
    introRole: INTRO_SETS.folk.role,
    templeName: "在地寺观",
    godName: "殿前神明",
    scenes: INTRO_SETS.folk.scenes,
    wish: "",
    name: "",
    extras: [],
    total: 30,
    extraCount: 0,
    needAddress: false,
    addr: { name: "", phone: "", detail: "" },
    paying: false,
    order: {},
    status: { steps: proxy.STEPS, step: 0, statusText: "", timeline: [], doneCount: 0, progress: 0, statusLabel: "" },
    createdText: "",
    priceRows: [],
    role: "师傅",
    replaySrc: "",
    replayPoster: "",
    replayDuration: "00:11",
    showVideo: false,
    videoIsDemo: true,
  },

  onShow() {
    if (this.data.mode === "status") {
      // 状态页配色跟着「当下」文化区走：用户换了区再回来，立刻同步。
      const now = themeUtil.themeOf();
      this.setData({ theme: now, regionName: now.name });
      this.paintStatusBar();
      return;
    }
    const theme = themeUtil.themeOf();
    this.setData({ theme: theme, regionName: theme.name });
    themeUtil.applyPageChrome(theme);
  },

  paintStatusBar() {
    themeUtil.applyPageChrome(this.data.theme || themeUtil.themeOf());
  },

  onLoad(options) {
    const bootTheme = themeUtil.themeOf();
    this.setData({ theme: bootTheme, regionName: bootTheme.name });
    const o = options || {};
    if (o.no) {
      const list = store.get("proxyOrders") || [];
      const found = list.filter(function (x) {
        return x.no === o.no;
      })[0];
      if (found) {
        const st = proxy.statusOf(found);
        const faith = resolveIntroFaith(found.temple, found.god);
        const intro = INTRO_SETS[faith] || INTRO_SETS.folk;
        const poster = (intro.photos && intro.photos[3]) || found.image || "";
        const regionTheme = themeUtil.themeOf();
        wx.setNavigationBarTitle({ title: "代祈福进度" });
        this.setData({
          mode: "status",
          theme: regionTheme,
          regionName: regionTheme.name,
          order: Object.assign({}, found, {
            extrasText: (found.extrasNames || []).join(" · "),
          }),
          status: st,
          role: intro.role,
          createdText: formatCreated(found.createdAt),
          priceRows: buildPriceRows(found),
          replaySrc: found.videoUrl || intro.replay || "",
          replayPoster: found.videoPoster || poster,
          replayDuration: found.videoDuration || "00:11",
          showVideo: false,
          videoIsDemo: !found.videoUrl,
        });
        this.paintStatusBar();
        return;
      }
      wx.showToast({ title: "未找到该订单", icon: "none" });
      wx.navigateBack();
      return;
    }

    const templeName = o.temple ? decodeURIComponent(o.temple) : "在地寺观";
    const godName = o.god ? decodeURIComponent(o.god) : "殿前神明";
    const img = o.img ? decodeURIComponent(o.img) : "";
    const religion = resolveIntroFaith(templeName, godName);
    const intro = INTRO_SETS[religion] || INTRO_SETS.folk;
    const last = (store.get("blessings") || [])[0];
    this.setData({
      templeName: templeName,
      godName: godName,
      img: img,
      religion: religion,
      introPhotos: intro.photos,
      introTag: intro.tag,
      introRole: intro.role,
      scenes: intro.scenes,
      wish: (last && last.wish) || "",
      name: store.get("profileName") || "",
      extras: proxy.EXTRAS.map(function (e) {
        return Object.assign({}, e, { on: false });
      }),
      total: proxy.BASE.price,
    });
    wx.setNavigationBarTitle({ title: "寺观代祈福" });
    this.playIntro();
  },

  onUnload() {
    if (this.introTimer) clearInterval(this.introTimer);
    if (this.payTimer) clearTimeout(this.payTimer);
    if (this.replayTimer) clearTimeout(this.replayTimer);
  },

  // ---------- 开场动画 ----------
  playIntro() {
    const dur = 9.2; // 秒
    let p = 0;
    this.introTimer = setInterval(() => {
      p += 100 / (dur * 10);
      if (p >= 100) {
        p = 100;
        this.setData({ progress: 100 });
        clearInterval(this.introTimer);
        this.introTimer = null;
        this.setData({ step: "confirm" });
        return;
      }
      const scene = Math.min(3, Math.floor(p / 25));
      this.setData({ progress: Math.round(p), scene: scene });
    }, 100);
  },

  skipIntro() {
    if (this.introTimer) clearInterval(this.introTimer);
    this.introTimer = null;
    this.setData({ step: "confirm", progress: 100 });
  },

  // ---------- 确认心意 ----------
  onWishInput(e) {
    this.setData({ wish: e.detail.value });
  },

  onNameInput(e) {
    this.setData({ name: e.detail.value });
  },

  toExtras() {
    const wish = (this.data.wish || "").trim();
    if (wish.length < 2) {
      wx.showToast({ title: "先写一句要说的话", icon: "none" });
      return;
    }
    this.setData({ step: "extras", wish: wish });
  },

  // ---------- 增值服务 ----------
  toggleExtra(e) {
    const i = Number(e.currentTarget.dataset.index);
    const extras = this.data.extras.map(function (it, idx) {
      if (idx === i) return Object.assign({}, it, { on: !it.on });
      return it;
    });
    this.applyExtras(extras);
  },

  applyExtras(extras) {
    const picked = extras.filter(function (e) {
      return e.on;
    });
    let total = proxy.BASE.price;
    picked.forEach(function (p) {
      total += p.price;
    });
    const ship = picked.filter(function (p) {
      return p.k === "ship";
    }).length > 0;
    const old = store.get("shopAddress") || {};
    this.setData({
      extras: extras,
      total: total,
      extraCount: picked.length,
      needAddress: ship,
      addr: this.data.needAddress
        ? this.data.addr
        : {
            name: old.name || this.data.addr.name,
            phone: old.phone || this.data.addr.phone,
            detail: old.detail || this.data.addr.detail,
          },
    });
  },

  onAddr(e) {
    const k = e.currentTarget.dataset.k;
    const addr = Object.assign({}, this.data.addr);
    addr[k] = e.detail.value;
    this.setData({ addr: addr });
  },

  // ---------- 付款 ----------
  goPay() {
    if (this.data.needAddress) {
      const a = this.data.addr || {};
      const name = (a.name || "").trim();
      const phone = (a.phone || "").trim();
      const detail = (a.detail || "").trim();
      if (!name) {
        wx.showToast({ title: "请填写收件人", icon: "none" });
        return;
      }
      if (!phone) {
        wx.showToast({ title: "请填写手机号", icon: "none" });
        return;
      }
      if (!/^1\d{10}$/.test(phone)) {
        const digits = phone.replace(/\D/g, "").length;
        wx.showToast({
          title: digits < 11 ? "手机号还差 " + (11 - digits) + " 位" : "请检查手机号",
          icon: "none",
        });
        return;
      }
      if (!detail) {
        wx.showToast({ title: "请填写详细地址", icon: "none" });
        return;
      }
    }
    this.setData({ step: "pay" });
  },

  backExtras() {
    this.setData({ step: "extras" });
  },

  confirmPay() {
    this.setData({ paying: true });
    this.payTimer = setTimeout(() => {
      this.createOrder();
    }, 1400);
  },

  createOrder() {
    const picked = this.data.extras.filter(function (e) {
      return e.on;
    });
    const now = Date.now();
    const order = {
      no: "DX" + String(now).slice(-8),
      temple: this.data.templeName,
      god: this.data.godName,
      regionIndex: themeUtil.regionIndex(),
      image: this.data.img,
      wish: (this.data.wish || "").trim(),
      name: (this.data.name || "").trim() || "福主001",
      extras: picked.map(function (p) {
        return p.k;
      }),
      extrasNames: picked.map(function (p) {
        return p.name;
      }),
      extrasText: picked.length ? picked.map(function (p) {
        return p.name;
      }).join(" · ") : "",
      total: this.data.total,
      addr: this.data.needAddress ? this.data.addr : null,
      createdAt: now,
      status: "wait",
      videoUrl: "",
      videoPoster: "",
      videoDuration: "",
    };

    const list = store.get("proxyOrders") || [];
    list.unshift(order);
    store.set("proxyOrders", list.slice(0, 20));

    const st = proxy.statusOf(order);
    const faith = resolveIntroFaith(order.temple, order.god);
    const intro = INTRO_SETS[faith] || INTRO_SETS.folk;
    const poster = (intro.photos && intro.photos[3]) || order.image || "";
    this.setData({
      paying: false,
      step: "done",
      order: Object.assign({}, order),
      status: st,
      role: intro.role,
      createdText: formatCreated(order.createdAt),
      priceRows: buildPriceRows(order),
      replaySrc: intro.replay || "",
      replayPoster: poster,
      replayDuration: "00:11",
      showVideo: false,
      videoIsDemo: true,
    });
  },

  playReplay() {
    if (!this.data.replaySrc) {
      wx.showToast({ title: "影像还在回传，请稍后再看", icon: "none" });
      return;
    }
    this.setData({ showVideo: true });
  },

  onReplayError() {
    this.setData({ showVideo: false });
    wx.showToast({ title: "影像加载失败，请稍后再试", icon: "none" });
  },

  replayAgain() {
    this.setData({ showVideo: false });
    wx.pageScrollTo({ selector: "#replayCard", duration: 260 });
    this.replayTimer = setTimeout(() => {
      this.setData({ showVideo: true });
    }, 320);
  },

  goService() {
    const order = this.data.order || {};
    const q = [];
    if (order.no) q.push("no=" + encodeURIComponent(order.no));
    if (order.temple) q.push("temple=" + encodeURIComponent(order.temple));
    const url = "/pages/service/service" + (q.length ? "?" + q.join("&") : "");
    wx.navigateTo({
      url: url,
      fail: (err) => {
        console.error("客服页 navigateTo 失败", err);
        // 页面栈满或新页面未注册时，退回 redirectTo，避免点了没反应
        wx.redirectTo({
          url: url,
          fail: (err2) => {
            console.error("客服页 redirectTo 也失败", err2);
            wx.showToast({ title: "客服页暂时打不开，请重新编译后再试", icon: "none" });
          },
        });
      },
    });
  },

  backHome() {
    wx.switchTab({ url: "/pages/home/home" });
  },

  noop() {},
});
