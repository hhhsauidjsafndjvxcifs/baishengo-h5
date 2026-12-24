const data = require("../../utils/data.js");
const store = require("../../utils/store.js");
const themeUtil = require("../../utils/theme.js");
const util = require("../../utils/util.js");
const levelUtil = require("../../utils/level.js");
const sfx = require("../../utils/sfx.js");

const STAGE_NAMES = ["", "幼苗期", "小树期", "繁茂期", "结愿期"];
const STAGE_ART = [
  "",
  "/images/tree/stages/stage-1.webp",
  "/images/tree/stages/stage-2.webp",
  "/images/tree/stages/stage-3.webp",
  "/images/tree/stages/stage-4.webp",
];

// 各阶段画面里福袋的位置（相对全屏画面的百分比）
const STAGE_BAG_SPOTS = {
  1: [[59, 49]],
  2: [[28, 48], [64, 43], [62, 55]],
  3: [[26, 49], [40, 38], [52, 34], [78, 35], [79, 46], [58, 51]],
  4: [
    [19, 47], [26, 40], [37, 36], [55, 32], [76, 30],
    [32, 55], [53, 40], [72, 42], [83, 46], [64, 59], [25, 56],
  ],
};

// 其他用户的简短祈愿（本地示例）
const WISHES = [
  { text: "愿外婆身体康健，明年还能一起看海。", from: "闽南 · 阿绵" },
  { text: "这次考试顺顺利利，不辜负每天的自己。", from: "江浙 · 小满" },
  { text: "爸妈在外地打工，愿他们平平安安。", from: "巴蜀 · 阿禾" },
  { text: "想和喜欢的人，好好把日子过下去。", from: "潮汕 · 小榕" },
  { text: "愿家里的小店生意好些，日子松快些。", from: "客家 · 阿珍" },
  { text: "给刚出生的宝宝求一份平安。", from: "两湖 · 悠悠" },
  { text: "愿爷爷手术顺利，术后少受点罪。", from: "华北 · 小北" },
  { text: "今年攒够钱，带妈妈去看一次海。", from: "西北 · 阿原" },
  { text: "愿妹妹高考稳一点，去想去的地方。", from: "潮汕 · 阿洽" },
  { text: "希望明年能顺利毕业，找到喜欢的工作。", from: "江浙 · 阿棠" },
  { text: "愿爸爸少喝点酒，身体一直硬朗。", from: "客家 · 阿蕊" },
  { text: "求一份安稳，房租别再涨了。", from: "巴蜀 · 小周" },
  { text: "愿我和他能把话好好说开。", from: "两湖 · 阿青" },
  { text: "愿奶奶的腿疼快点好，能自己下楼晒太阳。", from: "华北 · 小满" },
  { text: "希望今年冬天，家里人都能团圆。", from: "西北 · 阿宁" },
  { text: "愿阿公的茶摊每天都有熟客，收摊时天还亮着。", from: "潮汕 · 阿澄" },
  { text: "希望这次面试能过，留在广州也好。", from: "广府 · 阿岚" },
  { text: "愿妈妈复查一切正常，报告单上没有箭头。", from: "客家 · 阿桃" },
  { text: "想在今年把欠自己的那趟旅行补上。", from: "江浙 · 小禾" },
  { text: "愿我和室友都能顺利毕业，各自有着落。", from: "华北 · 阿远" },
  { text: "希望铺头的生意慢慢好起来，不用再熬夜。", from: "潮汕 · 阿盛" },
  { text: "愿家里老人腿脚利索，过年还能一起拜老爷。", from: "潮汕 · 阿仪" },
  { text: "求一个安稳的落脚处，不用总搬家。", from: "两湖 · 小洲" },
  { text: "愿弟弟懂事一点，爸妈少操点心。", from: "巴蜀 · 阿月" },
  { text: "希望这段感情能好好走下去，不再互相消耗。", from: "闽南 · 阿真" },
  { text: "愿自己少内耗，睡得好一点。", from: "西北 · 小安" },
  { text: "希望明年春天，能带奶奶坐一次高铁。", from: "华北 · 阿晴" },
  { text: "愿小店撑过这个冬天，开春再添一张桌。", from: "客家 · 阿丰" },
  { text: "求家人无病无灾，日子平常就好。", from: "广府 · 阿宁" },
  { text: "愿我攒下的勇气，够我去做想做的事。", from: "江浙 · 小满" },
];

function stageOf(level) {
  if (level <= 2) return 1;
  if (level <= 5) return 2;
  if (level <= 10) return 3;
  return 4;
}

Page({
  data: {
    theme: {},
    statusTop: 0,
    hudRight: 0,
    fortune: 0,
    growth: {},
    next: {},
    nextPerk: null,
    stage: 1,
    stageName: "",
    stageArt: STAGE_ART[1],
    progress: 0,
    remain: 0,
    bags: [],
    bubbles: [],
    tasks: [],
    taskOpen: false,
    recOpen: false,
    levelsOpen: false,
    levels: [],
    scrollTo: "",
    recordGroups: [],
    flyText: "",
    wishRows: [],
    wishTrackWidth: 4120,
    bubbleLeft: 3,
    bubbleTotal: 3,
    anim: "",
    levelUp: null,
  },

  onLoad() {
    let statusTop = 0;
    let windowWidth = 375;
    let hudRight = 101;
    try {
      const info = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync();
      statusTop = info.statusBarHeight || 0;
      windowWidth = info.windowWidth || 375;
      hudRight = Math.round(windowWidth * 0.27);
    } catch (e) {}
    try {
      const rect = wx.getMenuButtonBoundingClientRect();
      if (rect && rect.left) {
        // 右侧 HUD 让出微信胶囊，再留 8px 呼吸位
        hudRight = Math.round(windowWidth - rect.left + 8);
      }
    } catch (e) {}
    this.setData({ theme: themeUtil.themeOf(), statusTop: statusTop, hudRight: hudRight });
    this.refresh();
    this.startWishes();
  },

  onShow() {
    const theme = themeUtil.themeOf();
    this.setData({ theme: theme });
    themeUtil.applyTabBar(theme);
    if (wx.setBackgroundColor) {
      wx.setBackgroundColor({ backgroundColor: "#dcf2fb", backgroundColorTop: "#c6e9fa" });
    }
    this.refresh();
    if (!this.wishTimer) this.startWishes();
  },

  onHide() {
    this.stopWishes();
    this.clearLevelTimers();
  },

  onUnload() {
    this.stopWishes();
    this.clearLevelTimers();
    if (this.flyTimer) clearTimeout(this.flyTimer);
    if (this.animTimer) clearTimeout(this.animTimer);
  },

  /* ---------- 数据 ---------- */

  readDone() {
    const raw = store.get("tasksDone");
    if (raw && !Array.isArray(raw) && typeof raw === "object") return raw;
    return {};
  },

  writeDone(map) {
    store.set("tasksDone", map);
  },

  readBags() {
    const raw = store.get("bags");
    if (!Array.isArray(raw)) return [];
    return raw.slice(0, 10);
  },

  writeBags(list) {
    store.set("bags", list.slice(0, 10));
  },

  /* 福气泡泡每日定量：等级越高每日多 1 枚，收完当天不再自动出现 */
  bubbleTotal() {
    const level = (this.data.growth && this.data.growth.level) || 1;
    return level >= 2 ? 4 : 3;
  },

  readBubbleUsed() {
    const today = util.dateKey(new Date());
    let raw = null;
    try {
      raw = wx.getStorageSync("bsgo_bubble_day");
    } catch (e) {}
    if (raw && raw.day === today) return raw.used || 0;
    return 0;
  },

  useBubble(count) {
    const today = util.dateKey(new Date());
    const used = this.readBubbleUsed() + count;
    try {
      wx.setStorageSync("bsgo_bubble_day", { day: today, used: used });
    } catch (e) {}
    const total = this.bubbleTotal();
    return { used: used, total: total, left: Math.max(0, total - used) };
  },

  bubbleLeft() {
    return Math.max(0, this.bubbleTotal() - this.readBubbleUsed());
  },

  readRecords() {
    const raw = store.get("fortuneRecords");
    return Array.isArray(raw) ? raw : [];
  },

  pushRecord(reason, amount, date, time) {
    const records = this.readRecords();
    records.unshift({
      id: Date.now() + "-" + Math.round(Math.random() * 999),
      reason: reason,
      amount: amount,
      date: date,
      time: time,
    });
    store.set("fortuneRecords", records.slice(0, 80));
  },

  growthOf(fortune) {
    const growth = util.growthFor(fortune);
    const stage = stageOf(growth.level);
    const nextPerk =
      growth.next && levelUtil.LEVELS[growth.next.level - 1]
        ? levelUtil.LEVELS[growth.next.level - 1]
        : null;
    return {
      growth: growth,
      stage: stage,
      stageName: STAGE_NAMES[stage],
      stageArt: STAGE_ART[stage],
      next: growth.next || {},
      nextPerk: nextPerk,
      progress: Math.round(growth.progress),
      remain: growth.remaining,
    };
  },

  taskContext() {
    const today = util.dateKey(new Date());
    const blessings = store.get("blessings") || [];
    const todayBless = blessings.filter(function (b) {
      return String(b.time || "").slice(0, 10) === today;
    }).length;
    const start = new Date(today + "T00:00:00").getTime();
    const proxy = store.get("proxyOrders") || [];
    const proxyToday = proxy.filter(function (o) {
      return o.createdAt >= start;
    }).length;
    const shop = store.get("shopOrders") || [];
    const shopToday = shop.filter(function (o) {
      return o.ts >= start;
    }).length;
    const posts = store.get("posts") || [];
    const postToday = posts.filter(function (p) {
      return p.ts >= start;
    }).length;
    let prayed = false;
    try {
      prayed = wx.getStorageSync("bsgo_pray_day") === today;
    } catch (e) {}
    let checked = false;
    try {
      checked = wx.getStorageSync("bsgo_checkin_day") === today;
    } catch (e) {}
    return {
      today: today,
      checked: checked,
      prayed: prayed,
      bless: todayBless,
      proxy: proxyToday,
      shop: shopToday,
      post: postToday,
    };
  },

  isDone(task, ctx) {
    switch (task.action) {
      case "checkin":
        return ctx.checked;
      case "daily":
        return ctx.prayed;
      case "wish":
        return ctx.bless > 0;
      case "friend":
        return ctx.proxy > 0;
      case "shop":
        return ctx.shop > 0;
      case "compose":
        return ctx.post > 0;
      default:
        return false;
    }
  },

  buildTasks(ctx, doneMap) {
    const self = this;
    return data.tasks.map(function (t) {
      const done = self.isDone(t, ctx);
      const key = t.id + ":" + ctx.today;
      const claimed = done && !!doneMap[key];
      return {
        id: t.id,
        title: t.title,
        sub: t.sub,
        reward: t.reward,
        action: t.action,
        state: claimed ? "claimed" : "todo",
        stateText: claimed ? "已完成" : "去完成",
      };
    });
  },

  refresh() {
    let fortune = store.get("fortune");
    let model = this.growthOf(fortune);
    const beforeLevel = model.growth.level;
    const ctx = this.taskContext();
    const doneMap = this.readDone();

    // 已完成的任务自动计入福气，并写一条记录
    const newDone = data.tasks.filter((t) => this.isDone(t, ctx) && !doneMap[t.id + ":" + ctx.today]);
    if (newDone.length) {
      let sum = 0;
      const time = util.timeLabel(new Date());
      newDone.forEach((t) => {
        doneMap[t.id + ":" + ctx.today] = true;
        sum += t.reward;
        this.pushRecord("任务 · " + t.title, t.reward, ctx.today, time);
      });
      fortune = fortune + sum;
      store.set("fortune", fortune);
      this.writeDone(doneMap);
      model = this.growthOf(fortune);
      wx.showToast({ title: "任务完成 · 福气 +" + sum, icon: "none" });
    }

    let bags = this.readBags();
    if (bags.length && bags[0].day !== ctx.today) {
      bags = [];
      this.writeBags(bags);
    }

    this.setData({
      fortune: fortune,
      growth: model.growth,
      next: model.next,
      nextPerk: model.nextPerk,
      stage: model.stage,
      stageName: model.stageName,
      stageArt: model.stageArt,
      progress: model.progress,
      remain: model.remain,
      bags: bags,
      tasks: this.buildTasks(ctx, doneMap),
    });

    if (beforeLevel > 0 && model.growth.level > beforeLevel) {
      this.showLevelUp(model.growth);
    }
    const total = this.bubbleTotal();
    const left = this.bubbleLeft();
    this.setData({ bubbleTotal: total, bubbleLeft: left });
    if (!this.data.bubbles.length && left > 0) this.spawnBubbles(Math.min(left, 3));
  },

  /* ---------- 泡泡与福袋 ---------- */

  spawnBubbles(count) {
    const stage = this.data.stage || 1;
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        id: Date.now() + "-" + i,
        left: 14 + Math.round(Math.random() * 56),
        top: stage === 1 ? 50 + Math.round(Math.random() * 12) : 38 + Math.round(Math.random() * 18),
        value: 2 + Math.round(Math.random() * 4),
        delay: Math.round(Math.random() * 1200),
        fly: false,
        fx: 0,
        fy: 0,
      });
    }
    this.setData({ bubbles: arr });
  },

  bubbleTarget(bubble) {
    let info = null;
    try {
      info = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync();
    } catch (e) {}
    if (!info || !info.windowWidth || !info.windowHeight) return null;
    const rate = 750 / info.windowWidth;
    const sceneH = info.windowHeight * rate;
    const sceneW = 750;
    const fromX = (sceneW * bubble.left) / 100;
    const fromY = (sceneH * bubble.top) / 100;
    const bags = this.data.bags || [];
    const spots = STAGE_BAG_SPOTS[this.data.stage || 1] || STAGE_BAG_SPOTS[4];
    const spot = spots[bags.length % spots.length];
    const toX = (sceneW * spot[0]) / 100;
    const toY = (sceneH * spot[1]) / 100;
    return { fx: Math.round(toX - fromX), fy: Math.round(toY - fromY), spot: spot };
  },

  tapBubble(e) {
    const id = e.currentTarget.dataset.id;
    const now = Date.now();
    if (this.lastTap && now - this.lastTap < 700) return;
    this.lastTap = now;
    const bubble = this.data.bubbles.filter((b) => b.id === id)[0];
    if (!bubble || bubble.fly) return;

    sfx.play("bell");
    const target = this.bubbleTarget(bubble);
    if (!target) {
      this.settleBubble(bubble, [55, 68]);
      return;
    }

    const bubbles = this.data.bubbles.map((b) =>
      b.id === id ? Object.assign({}, b, { fly: true, fx: target.fx, fy: target.fy }) : b
    );
    this.setData({ bubbles: bubbles, flyText: "+" + bubble.value + " 福气" });
    if (this.flyTimer) clearTimeout(this.flyTimer);
    this.flyTimer = setTimeout(() => {
      this.setData({ flyText: "" });
      this.settleBubble(bubble, target.spot);
    }, 560);
    this.addFortune(bubble.value, "收下福气");
  },

  settleBubble(bubble, spot) {
    const today = util.dateKey(new Date());
    const bags = this.readBags();
    bags.unshift({
      id: Date.now() + "-" + Math.round(Math.random() * 99),
      left: spot[0],
      top: spot[1],
      rot: Math.round(Math.random() * 10 - 5),
      value: bubble.value,
      day: today,
    });
    const list = bags.slice(0, 10);
    this.writeBags(list);
    const remain = this.data.bubbles.filter((b) => b.id !== bubble.id);
    const quota = this.useBubble(1);
    this.setData({ bags: list, bubbles: remain, bubbleTotal: quota.total, bubbleLeft: quota.left });
    if (this.spawnTimer) clearTimeout(this.spawnTimer);
    if (!quota.left) return;
    this.spawnTimer = setTimeout(() => {
      if (!this.data.bubbles.length) this.spawnBubbles(Math.min(quota.left, 2));
    }, 1300);
  },

  /* ---------- 福气 ---------- */

  addFortune(amount, reason) {
    const beforeLevel = this.data.growth.level || 0;
    const fortune = store.get("fortune") + amount;
    store.set("fortune", fortune);
    const now = new Date();
    this.pushRecord(reason, amount, util.dateKey(now), util.timeLabel(now));
    const model = this.growthOf(fortune);
    this.setData({
      fortune: fortune,
      growth: model.growth,
      next: model.next,
      nextPerk: model.nextPerk,
      stage: model.stage,
      stageName: model.stageName,
      stageArt: model.stageArt,
      progress: model.progress,
      remain: model.remain,
    });
    if (beforeLevel > 0 && model.growth.level > beforeLevel) {
      this.showLevelUp(model.growth);
    }
  },

  clearLevelTimers() {
    if (this.levelUnlockTimer) clearTimeout(this.levelUnlockTimer);
    if (this.levelClaimTimer) clearTimeout(this.levelClaimTimer);
    this.levelUnlockTimer = null;
    this.levelClaimTimer = null;
  },

  showLevelUp(growth) {
    const petals = [];
    for (let i = 0; i < 9; i++) petals.push(8 + i * 10);
    const row = levelUtil.LEVELS[levelUtil.indexOfLevel(growth.level)];
    this.clearLevelTimers();
    this.setData({
      levelUp: {
        level: growth.level,
        name: growth.name,
        reward: 20,
        petals: petals,
        perk: row ? row.perk : "",
        offering: row ? row.offering : "",
        coupon: row ? row.coupon : "",
        showUnlock: false,
        showClaim: false,
        art: STAGE_ART[stageOf(growth.level)],
      },
    });
    sfx.play("bell");
    // 先让树升级动画走完，再依次翻开供品与优惠券，最后才出现领取按钮
    this.levelUnlockTimer = setTimeout(() => this.revealLevelUnlock(), 1050);
    this.levelClaimTimer = setTimeout(() => this.revealLevelClaim(), 2050);
  },

  revealLevelUnlock() {
    if (!this.data.levelUp || this.data.levelUp.showUnlock) return;
    this.setData({ "levelUp.showUnlock": true });
    sfx.play("tap");
  },

  revealLevelClaim() {
    if (!this.data.levelUp || this.data.levelUp.showClaim) return;
    this.setData({ "levelUp.showClaim": true });
  },

  claimLevelUp() {
    if (!this.data.levelUp || !this.data.levelUp.showClaim) return;
    const reward = this.data.levelUp.reward;
    this.clearLevelTimers();
    this.quietLevel = true;
    this.addFortune(reward, "福树升级奖励");
    this.quietLevel = false;
    this.setData({ levelUp: null });
    wx.showToast({ title: "升级奖励 +" + reward + " 福气", icon: "none" });
  },

  closeLevelUp() {
    this.clearLevelTimers();
    this.setData({ levelUp: null });
  },

  /* ---------- 任务 ---------- */

  buildLevels() {
    const cur = (this.data.growth && this.data.growth.level) || 1;
    return levelUtil.LEVELS.map((it) => ({
      level: it.level,
      name: it.name,
      points: it.points,
      perk: it.perk,
      offering: it.offering,
      coupon: it.coupon,
      current: it.level === cur,
      reached: it.level <= cur,
    }));
  },

  openLevels() {
    const cur = (this.data.growth && this.data.growth.level) || 1;
    this.setData({
      levelsOpen: true,
      levels: this.buildLevels(),
      scrollTo: "lv-" + Math.max(1, cur - 2)
    });
  },

  closeLevels() {
    this.setData({ levelsOpen: false });
  },

  openTasks() {
    sfx.play("tap");
    this.setData({ taskOpen: true, recOpen: false });
  },

  closeTasks() {
    if (this.data.taskOpen) this.setData({ taskOpen: false });
  },

  doTask(e) {
    const item = this.data.tasks.filter((t) => t.id === e.currentTarget.dataset.id)[0];
    if (!item) return;
    if (item.state === "claimed") {
      wx.showToast({ title: "这项今天已经完成啦", icon: "none" });
      return;
    }
    if (item.action === "checkin") {
      const today = util.dateKey(new Date());
      wx.setStorageSync("bsgo_checkin_day", today);
      this.refresh();
      return;
    }
    if (item.action === "compose") {
      wx.switchTab({ url: "/pages/home/home" });
      return;
    }
    const urls = {
      daily: "/pkgFlow/pages/flow/flow",
      wish: "/pkgFlow/pages/flow/flow",
      friend: "/pkgProxy/pages/proxy/proxy",
      shop: "/pkgShop/pages/shop/shop",
    };
    const url = urls[item.action];
    if (!url) return;
    wx.navigateTo({ url: url });
  },

  /* ---------- 福气记录 ---------- */

  openRecords() {
    sfx.play("tap");
    this.setData({ recOpen: true, taskOpen: false, recordGroups: this.groupRecords() });
  },

  closeRecords() {
    if (this.data.recOpen) this.setData({ recOpen: false });
  },

  groupRecords() {
    const today = util.dateKey(new Date());
    const yesterday = util.dateKey(new Date(Date.now() - 86400000));
    const groups = [];
    const map = {};
    this.readRecords().forEach((r) => {
      const d = r.date || "";
      const dayText = d === today ? "今天" : d === yesterday ? "昨天" : d ? d.replace(/-/g, " / ") : "早期的记录";
      if (!map[dayText]) {
        map[dayText] = { day: dayText, dayText: dayText, items: [] };
        groups.push(map[dayText]);
      }
      map[dayText].items.push({
        id: r.id,
        reason: r.reason,
        amount: r.amount,
        time: r.time || "",
      });
    });
    return groups;
  },

  /* ---------- 其他用户祈愿 ---------- */

  fillWishes() {
    const cards = WISHES.map((wish, i) => ({
      key: "w" + i,
      rot: (i % 2 ? 1 : -1) * (0.8 + (i % 6) * 0.24),
      delay: i * 90,
      lift: [0, 12, 4, 16][i % 4],
      text: wish.text,
      from: wish.from,
    }));
    const PER_ROW = 15;
    this.wishIdx = cards.length;
    this.setData({
      wishCards: cards,
      wishRows: [
        { key: "r0", pad: 26, mt: 0, cards: cards.slice(0, PER_ROW) },
        { key: "r1", pad: 142, mt: 14, cards: cards.slice(PER_ROW, PER_ROW * 2) },
      ],
      wishTrackWidth: 4120,
    });
  },

  startWishes() {
    this.wishCursor = 0;
    this.fillWishes();
  },

  stopWishes() {
    if (this.wishTimer) clearInterval(this.wishTimer);
    this.wishTimer = null;
    if (this.wishSwap) clearTimeout(this.wishSwap);
    this.wishSwap = null;
  },

  /* ---------- 其他 ---------- */

  playAnim(kind) {
    this.setData({ anim: kind });
    if (this.animTimer) clearTimeout(this.animTimer);
    this.animTimer = setTimeout(() => {
      this.setData({ anim: "" });
    }, 1500);
  },

  noop() {},
});
