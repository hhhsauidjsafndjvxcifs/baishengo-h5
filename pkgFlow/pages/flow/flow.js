const app = getApp();
const store = require("../../../utils/store.js");
const data = require("../../../utils/data.js");
const themeUtil = require("../../../utils/theme.js");
const util = require("../../../utils/util.js");
const offeringArt = require("../../utils/offering-art.js");
const incenseUtil = require("../../utils/incense.js");
const sfx = require("../../../utils/sfx.js");
const shrineArt = require("../../utils/shrine-art.js");
const deityArt = require("../../utils/deity-art.js");

// 统一寺观列表项结构：本区寺观与收藏寺观共用
function shapeTemple(t) {
  const tags = [];
  t.gods.forEach(function (g) {
    (data.godMatters[g] || []).forEach(function (m) {
      if (tags.indexOf(m) < 0) tags.push(m);
    });
  });
  return {
    name: t.name,
    place: t.place,
    type: t.type,
    desc: t.desc,
    img: t.img,
    gods: t.gods,
    vegetarian: t.vegetarian,
    faiths: t.faiths,
    matterTags: tags.slice(0, 2),
  };
}

function meatReason(temple, god) {
  if (!temple) return "请先选择一处民俗庙宇";
  if (god === "观音菩萨") return "供观音以果品为敬，不设荤食";
  const faiths = temple.faiths || [];
  if (temple.vegetarian || faiths.indexOf("buddhist") >= 0) return "佛寺供佛以花果清供，不设荤食";
  if (temple.type === "道教宫观") return "道教活动场所殿堂不收荤腥";
  if (faiths.indexOf("folk") < 0) return "此寺观不设荤供";
  return "";
}

const TITLES = [
  "为谁送上这份祝福？",
  "相遇一位守护神明",
  "一份供品，一份心意",
  "静下心，诚心一拜",
  "静下心，敬一炷香",
  "写下心愿",
  "你的心愿，已被温柔收下",
];
const SUBS = [
  "为自己，也为每一位在意的人。",
  "从一方寺观开始，或循着心愿找到祂。",
  "不在丰盛，贵在心诚。请选择 1–9 份供品。",
  "双手合十，把手机合在掌心。",
  "香火已起，静心片刻，心愿正在送达。",
  "不必华丽，真心就是最好的语言。",
  "愿所求皆如愿，所行皆坦途。",
];
const KIND_ORDER = ["水果", "饮料", "供菜", "肉食", "鲜花", "地方点心", "点心", "组合"];
const MATTER_WISH = {
  平安: "平安顺遂",
  健康: "身体健康",
  学业: "学业进步",
  事业: "事业顺利",
  财富: "财运顺遂",
  爱情: "姻缘和合",
};

function wishTextOf(name) {
  return (data.godMatters[name] || [])
    .slice(0, 2)
    .map(function (m) {
      return MATTER_WISH[m] || m;
    })
    .join(" · ");
}

const GLYPH = {
  水果: "果",
  饮料: "茶",
  供菜: "菜",
  鲜花: "花",
  地方点心: "粿",
  点心: "点",
  组合: "合",
  肉食: "荤",
};
const TEMPLATES = [
  "愿家人平安健康，日子温暖有光。",
  "愿所行皆坦途，所遇皆温柔。",
  "愿学业精进，不负每一份努力。",
  "愿工作顺遂，好事慢慢发生。",
];

Page({
  data: {
    top: 20,
    step: 0,
    stage: "source",
    isCover: true,
    startFrom: "",
    regionName: "",
    mode: "temple",
    deckTemples: [],
    favTemples: [],
    deckSource: "region",
    templeRegionName: "",
    regionBorrowed: false,
    progressText: "A MOMENT FOR YOUR WISH · 01 / 07",
    title: TITLES[0],
    subtitle: SUBS[0],
    theme: {},
    // 第 0 步
    targetName: "自己",
    // 第 1 步
    pathMode: "temple",
    temples: [],
    gods: [],
    templesForGod: [],
    activeDeckIndex: -1,
    activeDeckIndexForGod: -1,
    matter: "平安",
    categories: [],
    temple: null,
    templeGods: [],
    ruleText: "",
    godName: "",
    godImg: "",
    godWish: "",
    shrineImg: "",
    shrineFrame: "",
    plainArt: false,
    godIntro: "",
    // 第 2 步
    offerings: [],
    offeringKinds: [],
    meatBlocked: false,
    offeringFilter: "全部",
    chosen: [],
    level: 1,
    chosenCount: 0,
    chosenItems: [],
    altarRows: [],
    chosenText: "",
    incenseOptions: [],
    incenseId: "",
    incenseName: "",
    incenseArt: "",
    incenseBurnArt: "",
    stepDots: [0, 1, 2, 3, 4, 5, 6],
    // 第 3 步：诚心一拜
    gestureImg: "/images/ui/shake.webp",
    bowing: false,
    shaking: false,
    bowDone: false,
    shakePercent: 0,
    bowTip: "",
    // 第 4 步：敬香
    incensing: false,
    incenseReady: false,
    burnerImg: "/images/ui/burner.webp",
    // 第 5 步：心愿
    relation: "",
    wish: "",
    templates: TEMPLATES,
    wishCount: 0,
    wishTying: false,
    wishTieOut: false,
    wishTieText: "",
    // 第 6 步：完成
    fortune: 0,
    growthName: "",
    orderCreated: false,
    summary: {},
    canContinue: false,
  },

  onShow() {
    // 选中了其他文化区的寺观时，保持借区配色，避免从子页返回又跳回本区色
    const map = this.templeRegionMap || {};
    const picked = this.data.temple;
    const pickedRegion = picked ? map[picked.name] : null;
    const theme = themeUtil.themeOf(pickedRegion || undefined);
    this.setData({
      theme: theme,
      templeRegionName: (pickedRegion || this.region || {}).name || (this.data.theme || {}).name || "",
      regionBorrowed: !!(pickedRegion && this.region && pickedRegion.name !== this.region.name),
    });
    themeUtil.applyPageChrome(theme);
    this.syncPageChrome();
    try {
      wx.setStorageSync("bsgo_pray_day", util.dateKey(new Date()));
    } catch (e) {}
    // 从后台或其它页返回第 3 步时，重新接管摇晃检测
    if (this.data.step === 3 && !this.data.bowDone && !this.data.incensing) {
      this.enterShake();
    }
  },

  onLoad(query) {
    const region = themeUtil.getRegion();
    const faiths = store.get("faiths") || [];
    const fortune = store.get("fortune");
    const growth = util.growthFor(fortune);
    // 寺观名 → 所属文化区，供扫码识别与借区配色使用
    const templeRegionMap = {};
    data.regions.forEach(function (r) {
      r.temples.forEach(function (t) {
        templeRegionMap[t.name] = r;
      });
    });
    this.templeRegionMap = templeRegionMap;
    const temples = themeUtil.templesFor(region, faiths).map(shapeTemple);
    const offerings = themeUtil.offeringsFor(region).map(function (o) {
      return {
        name: o.n,
        kind: o.k,
        lv: o.lv,
        desc: o.d,
        meat: o.meat,
        glyph: GLYPH[o.k] || "供",
        art: offeringArt.art(o.n),
      };
    });
    this.allOfferings = offerings;
    this.region = region;
    const favTemples = this.buildFavTemples();
    const gods = this.buildGods("平安", temples);
    this.setData({
      top: (app.globalData.statusBarTop || 20) + 6,
      theme: themeUtil.themeOf(region),
      temples: temples,
      favTemples: favTemples,
      deckTemples: temples,
      deckSource: "region",
      startFrom: "",
      regionName: region ? region.name : "",
      isCover: true,
      categories: data.categories,
      gods: gods,
      level: growth.level,
      fortune: fortune,
      growthName: growth.name,
      offerings: this.buildOfferings({ level: growth.level, temple: null }),
      offeringKinds: this.buildKinds(),
      meatHidden: this.meatInfo.hidden,
      meatNote: this.meatInfo.note,
      meatBlocked: this.meatInfo.blocked,
      chosenText: "",
      incenseOptions: incenseUtil.listFor(growth.level, ""),
    });

    // 从寺观详情进入时预选（支持其他文化区的寺观）
    if (query && query.temple) {
      const name = decodeURIComponent(query.temple);
      let t = temples.filter(function (x) {
        return x.name === name;
      })[0];
      if (!t) {
        data.regions.forEach(function (r) {
          r.temples.forEach(function (x) {
            if (!t && x.name === name) t = shapeTemple(x);
          });
        });
      }
      if (t) {
        this.pickTemple(t);
        if (query.god) {
          this.pickGod(decodeURIComponent(query.god));
        }
        const stage = query.god && this.data.godName ? "confirmed" : "gods";
        this.setData({ step: 1, stage: stage });
        this.syncStep(1, stage);
      }
    }
  },

  // 收藏的寺观，按收藏顺序，可跨文化区
  buildFavTemples() {
    const favorites = store.get("favorites") || [];
    const map = this.templeRegionMap || {};
    const out = [];
    favorites.forEach(function (f) {
      const name = f && f.name ? f.name : f;
      if (!name || !map[name]) return;
      if (out.some(function (x) { return x.name === name; })) return;
      let raw = null;
      const r = map[name];
      r.temples.forEach(function (t) {
        if (t.name === name) raw = t;
      });
      if (!raw) return;
      const item = shapeTemple(raw);
      item.regionName = r.name;
      out.push(item);
    });
    return out;
  },

  // 切换寺观列表来源：本区 / 我的收藏
  switchDeckSource(e) {
    const source = e.currentTarget.dataset.source;
    if (source === this.data.deckSource) return;
    if (source === "fav" && !this.data.favTemples.length) {
      wx.showToast({ title: "还没有收藏的寺观", icon: "none" });
      return;
    }
    this.setData({
      deckSource: source,
      deckTemples: source === "fav" ? this.data.favTemples : this.data.temples,
      activeDeckIndex: -1,
    });
  },

  // 拜拜流程内借用该寺所属文化区的配色，不改动全局文化区
  applyThemeForTemple(t) {
    const map = this.templeRegionMap || {};
    const r = t ? map[t.name] : null;
    const region = r || this.region;
    const borrowed = !!(r && this.region && r.name !== this.region.name);
    const theme = themeUtil.themeOf(region);
    this.setData({
      theme: theme,
      templeRegionName: region.name,
      regionBorrowed: borrowed,
    });
    if (this.syncPageChrome) this.syncPageChrome();
  },

  syncPageChrome() {
    const theme = this.data.theme || themeUtil.themeOf();
    const dark =
      this.data.step === 0 ||
      (this.data.step === 1 &&
        (this.data.stage === "method" || this.data.stage === "source"));
    if (wx.setNavigationBarColor) {
      try {
        wx.setNavigationBarColor({
          frontColor: dark ? "#ffffff" : "#000000",
          backgroundColor: dark ? theme.primaryDeep : theme.pageBg,
        });
      } catch (e) {}
    }
    if (wx.setBackgroundColor) {
      try {
        wx.setBackgroundColor({
          backgroundColor: dark ? theme.primaryDeep : theme.pageBg,
          backgroundColorTop: dark ? theme.primaryDeep : theme.pageBg,
        });
      } catch (e) {}
    }
  },

  buildGods(matter, temples) {
    const list = temples || this.data.temples || [];
    const names = [];
    list.forEach(function (t) {
      t.gods.forEach(function (g) {
        const ms = data.godMatters[g] || [];
        if (ms.indexOf(matter) >= 0 && names.indexOf(g) < 0) names.push(g);
      });
    });
    const fallback = names.length
      ? names
      : themeUtil.allGodsOf(list).slice(0, 4);
    return fallback.map(function (name) {
      const d = data.deities[name];
      return {
        name: name,
        img: deityArt.imgOf(name),
        intro: d ? d.intro : data.godInfo[name] || "承载一方民俗记忆，寄托生活中的美好心愿。",
        matters: (data.godMatters[name] || []).slice(0, 2).join(" · "),
        wishText: wishTextOf(name),
      };
    });
  },

  chosenItems(list) {
    const all = this.allOfferings || [];
    return (list || []).map(function (name) {
      const o = all.filter(function (x) {
        return x.name === name;
      })[0];
      return {
        name: name,
        kind: o ? o.kind : "",
        art: offeringArt.art(name),
      };
    });
  },

  // 供桌固定每行 3 个：9 个供品正好 3×3
  altarRows(list) {
    const items = this.chosenItems(list);
    const rows = [];
    for (let i = 0; i < items.length; i += 3) {
      rows.push({ cls: ["front", "mid", "back"][rows.length] || "back", items: items.slice(i, i + 3) });
    }
    return rows;
  },

  buildKinds() {
    const blocked = this.meatInfo && this.meatInfo.blocked;
    return ["全部"].concat(
      this.allOfferings
        .map(function (o) {
          return o.kind;
        })
        .filter(function (k, i, arr) {
          return arr.indexOf(k) === i && !(blocked && k === "肉食");
        })
        .sort(function (a, b) {
          const ia = KIND_ORDER.indexOf(a);
          const ib = KIND_ORDER.indexOf(b);
          return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
        })
    );
  },

  buildOfferings(patch) {
    const p = patch || {};
    const temple = p.temple !== undefined ? p.temple : this.data.temple;
    const god = p.god !== undefined ? p.god : this.data.godName;
    const level = p.level !== undefined ? p.level : this.data.level;
    const filter = p.filter !== undefined ? p.filter : this.data.offeringFilter;
    const chosen = p.chosen !== undefined ? p.chosen : this.data.chosen;
    const blocked = temple ? meatReason(temple, god) : "";
    const list = [];
    let hidden = 0;
    this.allOfferings.forEach(function (o) {
      if (filter !== "全部" && o.kind !== filter) return;
      if (o.meat && blocked) {
        hidden += 1;
        return;
      }
      const disallowed = o.meat && !temple;
      const locked = level < o.lv;
      list.push({
        name: o.name,
        kind: o.kind,
        desc: o.desc,
        glyph: o.glyph,
        art: o.art,
        lv: o.lv,
        disallowed: disallowed,
        disallowReason: disallowed ? "选择民俗庙宇后可供" : "",
        locked: locked,
        selected: chosen.indexOf(o.name) >= 0,
      });
    });
    this.meatInfo = {
      hidden: hidden,
      blocked: !!blocked,
      note: (this.region && data.meatNotes && data.meatNotes[this.region]) || "",
    };
    return list;
  },

  pickMatter(e) {
    const matter = e.currentTarget.dataset.matter;
    this.setData({
      matter: matter,
      gods: this.buildGods(matter),
      activeDeckIndex: -1,
      activeDeckIndexForGod: -1,
    });
  },

  syncStep(step, stage) {
    const isSource = step === 1 && stage === "source";
    const isMethod = step === 1 && stage === "method";
    const isConfirm = step === 1 && stage === "confirmed";
    const isFavList = step === 1 && stage === "list" && this.data.startFrom === "fav";
    const isCover = step === 0 || isSource || isMethod;
    const chosenIncense = incenseUtil.find(this.data.incenseId);
    if (this.data.step === 3 && step !== 3) this.stopShake();
    if (step === 3 && this.data.step !== 3) {
      this.syncStepArgs = null;
      setTimeout(() => {
        if (this.data.step === 3) this.enterShake();
      }, 60);
    }
    this.setData({
      step: step,
      stage: stage || this.data.stage,
      isCover: isCover,
      incensing: step === 4,
      incenseReady: false,
      incenseArt: chosenIncense ? chosenIncense.art : "",
      incenseBurnArt: chosenIncense ? chosenIncense.burn : "",
      progressText:
        step === 6
          ? "YOUR WISH, WELL RECEIVED"
          : "A MOMENT FOR YOUR WISH · 0" + (step + 1) + " / 07",
      title: isSource
        ? "这一炷香，从哪里起"
        : isFavList
        ? "收藏里的寺观"
        : isMethod
        ? "选择你的祈愿路径"
        : isConfirm
        ? "确认寺观及神明"
        : TITLES[step],
      subtitle: isSource
        ? "收藏过的寺观可直接拜，也可以在本文化区里慢慢找。"
        : isFavList
        ? "挑一处熟悉的，直接开始这一炷香。"
        : isMethod
        ? "从一方寺观开始，或循着心愿找到祂。"
        : isConfirm
        ? "核对寺观与神明，再为祂备一份心意。"
        : SUBS[step],
    });
    if (step === 4) this.startIncenseTimer();
    else this.clearIncenseTimer();
    this.syncPageChrome();
  },

  /* ---------- 第 0 步 ---------- */
  chooseTarget(e) {
    this.setData({ targetName: e.currentTarget.dataset.name });
  },

  toStep1() {
    this.setData({ stage: "source" });
    this.syncStep(1, "source");
  },

  /* ---------- 起点：收藏寺观 / 本区寺观 ---------- */
  pickSource(e) {
    const source = e.currentTarget.dataset.source;
    if (source === "fav" && !this.data.favTemples.length) {
      wx.showToast({ title: "还没有收藏的寺观", icon: "none" });
      return;
    }
    this.setData({
      startFrom: source,
      deckSource: source === "fav" ? "fav" : "region",
      deckTemples: source === "fav" ? this.data.favTemples : this.data.temples,
      activeDeckIndex: -1,
      activeDeckIndexForGod: -1,
    });
  },

  confirmSource() {
    if (!this.data.startFrom) {
      wx.showToast({ title: "先选一处起点", icon: "none" });
      return;
    }
    // 从收藏进来就是寺观列表，不再问「按寺观 / 按祈愿」
    if (this.data.startFrom === "fav") {
      this.setData({
        stage: "list",
        mode: "temple",
        pathMode: "temple",
        deckSource: "fav",
        deckTemples: this.data.favTemples,
        activeDeckIndex: -1,
        activeDeckIndexForGod: -1,
      });
      this.syncStep(1, "list");
      return;
    }
    this.setData({ stage: "method" });
    this.syncStep(1, "method");
  },

  /* ---------- 第 1 步 ---------- */
  choosePath(e) {
    const mode = e.currentTarget.dataset.mode;
    this.setData({ pathMode: mode, mode: mode });
  },

  confirmPath() {
    if (!this.data.pathMode) {
      wx.showToast({ title: "先选一条祈愿路径", icon: "none" });
      return;
    }
    this.setData({
      stage: "list",
      mode: this.data.pathMode,
      activeDeckIndex: -1,
      activeDeckIndexForGod: -1,
    });
    this.syncPageChrome();
  },

  closeDeckCard() {
    this.setData({ activeDeckIndex: -1, activeDeckIndexForGod: -1 });
  },

  noop() {},

  tapTempleCard(e) {
    const index = Number(e.currentTarget.dataset.index);
    if (this.data.activeDeckIndex === index) {
      this.pickTempleByEvent(e);
      return;
    }
    this.setData({ activeDeckIndex: index });
  },

  pickTempleByEvent(e) {
    const name = e.currentTarget.dataset.name;
    const list = this.data.deckTemples && this.data.deckTemples.length
      ? this.data.deckTemples
      : this.data.temples;
    const t = list.filter(function (x) {
      return x.name === name;
    })[0];
    if (t) this.pickTemple(t);
  },

  pickTemple(t) {
    const all = this.allOfferings;
    const chosen = this.data.chosen.filter((name) => {
      const o = all.filter((x) => x.name === name)[0];
      if (!o || !o.meat) return true;
      return !meatReason(t, this.data.godName);
    });
    const list = this.buildOfferings({ temple: t, chosen: chosen });
    const blocked = this.meatInfo.blocked;
    this.setData({
      temple: t,
      templeGods: t.gods.map(function (g) {
        const d = data.deities[g];
        return {
          name: g,
          img: deityArt.imgOf(g, t.name),
          intro: d ? d.intro : data.godInfo[g] || "承载一方民俗记忆。",
          matters: (data.godMatters[g] || []).slice(0, 2).join(" · "),
          wishText: wishTextOf(g),
        };
      }),
      ruleText: meatReason(t, this.data.godName)
        ? meatReason(t, this.data.godName) + "；本次只备花果茶点等清供。"
        : "可按本庙当地民俗备三牲荤供。",
      chosen: chosen,
      chosenCount: chosen.length,
      chosenItems: this.chosenItems(chosen),
      altarRows: this.altarRows(chosen),
      chosenText: chosen.join(" · "),
      offerings: list,
      offeringKinds: this.buildKinds(),
      offeringFilter: blocked ? "全部" : this.data.offeringFilter,
      meatHidden: this.meatInfo.hidden,
      meatNote: this.meatInfo.note,
      meatBlocked: blocked,
      activeDeckIndex: -1,
      activeDeckIndexForGod: -1,
      stage: "gods",
    });
    // 若选的是其他文化区的寺观，仅在本拜拜流程内借用该区配色
    this.applyThemeForTemple(t);
  },

  pickGodByEvent(e) {
    this.pickGod(e.currentTarget.dataset.name);
  },

  pickGod(name) {
    const d = data.deities[name];
    const all = this.allOfferings;
    const chosen = this.data.chosen.filter((n) => {
      const o = all.filter((x) => x.name === n)[0];
      if (!o || !o.meat) return true;
      return !meatReason(this.data.temple, name);
    });
    const list = this.buildOfferings({ god: name, chosen: chosen });
    const templeName = this.data.temple ? this.data.temple.name : "";
    const ownArt = deityArt.hasTempleArt(name, templeName);
    this.setData({
      godName: name,
      godImg: deityArt.imgOf(name, templeName),
      godWish: wishTextOf(name),
      // 寺观专属插图只出素像，不再叠神龛
      plainArt: ownArt,
      shrineImg: ownArt ? "" : shrineArt.forDeity(name),
      shrineFrame: ownArt ? "" : shrineArt.frameFor(name),
      godIntro: d ? d.intro : data.godInfo[name] || "承载一方民俗记忆。",
      title: this.data.mode === "matter" ? TITLES[1] : "确认寺观及神明",
      subtitle:
        this.data.mode === "matter" ? SUBS[1] : "核对寺观与神明，再为祂备一份心意。",
      chosen: chosen,
      chosenCount: chosen.length,
      chosenItems: this.chosenItems(chosen),
      altarRows: this.altarRows(chosen),
      chosenText: chosen.join(" · "),
      offerings: list,
      offeringKinds: this.buildKinds(),
      offeringFilter: this.meatInfo.blocked ? "全部" : this.data.offeringFilter,
      meatHidden: this.meatInfo.hidden,
      meatNote: this.meatInfo.note,
      meatBlocked: this.meatInfo.blocked,
    });
    if (this.data.mode === "matter") {
      const temples = this.data.temples.filter(function (t) {
        return t.gods.indexOf(name) >= 0;
      });
      this.setData({ templesForGod: temples, stage: "templesForGod" });
    } else {
      this.setData({ stage: "confirmed" });
    }
  },

  tapTempleForGodCard(e) {
    const index = Number(e.currentTarget.dataset.index);
    if (this.data.activeDeckIndexForGod === index) {
      this.pickTempleForGod(e);
      return;
    }
    this.setData({ activeDeckIndexForGod: index });
  },

  pickTempleForGod(e) {
    const name = e.currentTarget.dataset.name;
    const t = this.data.temples.filter(function (x) {
      return x.name === name;
    })[0];
    if (!t) return;
    const all = this.allOfferings;
    const chosen = this.data.chosen.filter((n) => {
      const o = all.filter((x) => x.name === n)[0];
      if (!o || !o.meat) return true;
      return !meatReason(t, this.data.godName);
    });
    const list = this.buildOfferings({ temple: t, chosen: chosen });
    const blocked = this.meatInfo.blocked;
    this.setData({
      temple: t,
      templeGods: t.gods.map(function (g) {
        const d = data.deities[g];
        return {
          name: g,
          img: deityArt.imgOf(g, t.name),
          intro: d ? d.intro : data.godInfo[g] || "承载一方民俗记忆。",
          matters: (data.godMatters[g] || []).slice(0, 2).join(" · "),
          wishText: wishTextOf(g),
        };
      }),
      ruleText: meatReason(t, this.data.godName)
        ? meatReason(t, this.data.godName) + "；本次只备花果茶点等清供。"
        : "可按本庙当地民俗备三牲荤供。",
      chosen: chosen,
      chosenCount: chosen.length,
      chosenItems: this.chosenItems(chosen),
      altarRows: this.altarRows(chosen),
      chosenText: chosen.join(" · "),
      offerings: list,
      offeringKinds: this.buildKinds(),
      offeringFilter: blocked ? "全部" : this.data.offeringFilter,
      meatHidden: this.meatInfo.hidden,
      meatNote: this.meatInfo.note,
      meatBlocked: blocked,
      title: "确认寺观及神明",
      subtitle: "核对寺观与神明，再为祂备一份心意。",
      activeDeckIndex: -1,
      activeDeckIndexForGod: -1,
      stage: "confirmed",
    });
  },

  changePath() {
    this.setData({
      stage: "method",
      activeDeckIndex: -1,
      activeDeckIndexForGod: -1,
      title: "选择你的祈愿路径",
      subtitle: "从一方寺观开始，或循着心愿找到祂。",
    });
  },

  changeSelection() {
    this.setData({
      stage: this.data.mode === "temple" ? "gods" : "templesForGod",
      title: TITLES[1],
      subtitle: SUBS[1],
    });
  },

  toStep2() {
    this.syncStep(2, "confirmed");
  },

  /* ---------- 第 2 步 ---------- */
  pickOffering(e) {
    const name = e.currentTarget.dataset.name;
    const item = this.data.offerings.filter(function (o) {
      return o.name === name;
    })[0];
    if (!item || item.locked || item.disallowed) return;
    let chosen = this.data.chosen.slice(0);
    const idx = chosen.indexOf(name);
    if (idx >= 0) {
      chosen.splice(idx, 1);
    } else {
      if (chosen.length >= 9) {
        wx.showToast({ title: "心意已满，最多选择九份供品", icon: "none" });
        return;
      }
      chosen.push(name);
    }
    this.setData({
      chosen: chosen,
      chosenCount: chosen.length,
      chosenItems: this.chosenItems(chosen),
      altarRows: this.altarRows(chosen),
      chosenText: chosen.join(" · "),
      offerings: this.buildOfferings({ chosen: chosen }),
      meatHidden: this.meatInfo.hidden,
      meatNote: this.meatInfo.note,
      meatBlocked: this.meatInfo.blocked,
    });
  },

  pickIncense(e) {
    const id = e.currentTarget.dataset.id;
    const item = incenseUtil.find(id);
    if (!item) return;
    if (this.data.level < item.lv) {
      wx.showToast({ title: "福树 Lv." + item.lv + " 解锁这炷香", icon: "none" });
      return;
    }
    this.setData({
      incenseId: item.id,
      incenseName: item.name,
      incenseArt: item.art,
      incenseBurnArt: item.burn,
      incenseOptions: incenseUtil.listFor(this.data.level, item.id),
    });
  },

  filterOffering(e) {
    const kind = e.currentTarget.dataset.kind;
    this.setData({
      offeringFilter: kind,
      offerings: this.buildOfferings({ filter: kind }),
      meatHidden: this.meatInfo.hidden,
      meatNote: this.meatInfo.note,
      meatBlocked: this.meatInfo.blocked,
    });
  },

  toStep3() {
    if (!this.data.chosen.length) {
      wx.showToast({ title: "至少选一份心意", icon: "none" });
      return;
    }
    if (!this.data.incenseId) {
      wx.showToast({ title: "再选一炷香，心意才算备齐", icon: "none" });
      return;
    }
    this.syncStep(3, "confirmed");
  },

  /* ---------- 第 3 步：双手合十包住手机，摇一摇 ---------- */
  enterShake() {
    this.shakeDone = false;
    this.shakeAccum = 0;
    this.lastAcc = null;
    this.lastAccAt = 0;
    this.lastPaint = 0;
    this.idleFor = 0;
    this.gRef = 0;
    this.setData({
      shaking: false,
      bowDone: false,
      incensing: false,
      bowing: false,
      shakePercent: 0,
      bowTip: "",
    });
    if (!wx.startAccelerometer || !wx.onAccelerometerChange) return;
    try {
      wx.startAccelerometer({ interval: "ui" });
    } catch (e) {
      return;
    }
    this.accHandler = (res) => this.onAccel(res);
    wx.onAccelerometerChange(this.accHandler);
  },

  stopShake() {
    if (this.accHandler && wx.offAccelerometerChange) {
      try {
        wx.offAccelerometerChange(this.accHandler);
      } catch (e) {}
    }
    this.accHandler = null;
    if (wx.stopAccelerometer) {
      try {
        wx.stopAccelerometer();
      } catch (e) {}
    }
    if (this.timerBow) {
      clearTimeout(this.timerBow);
      this.timerBow = null;
    }
  },

  onAccel(res) {
    if (this.shakeDone || this.data.step !== 3) return;
    const now = Date.now();
    const prev = this.lastAcc;
    this.lastAcc = res;
    if (!prev) {
      this.lastAccAt = now;
      return;
    }
    const dt = Math.min(0.12, Math.max(0.016, (now - this.lastAccAt) / 1000));
    this.lastAccAt = now;
    const dx = res.x - prev.x;
    const dy = res.y - prev.y;
    const dz = res.z - prev.z;
    const mag = Math.sqrt(dx * dx + dy * dy + dz * dz);
    // 不同机型加速度单位不同（g 或 m/s²），用静止时的合力做基准自适应阈值
    const norm = Math.sqrt(res.x * res.x + res.y * res.y + res.z * res.z);
    if (!this.gRef) this.gRef = Math.max(1, norm);
    else if (mag <= 0.3 * this.gRef) this.gRef = this.gRef * 0.85 + norm * 0.15;
    const thr = Math.max(0.18, 0.22 * this.gRef);
    if (mag > thr) {
      this.shakeAccum += dt;
      this.idleFor = 0;
    } else {
      this.idleFor += dt;
      // 连续摇晃才算数：停顿超过 0.35 秒就从 0 重新计时
      if (this.idleFor > 0.35 && this.shakeAccum > 0) {
        this.shakeAccum = 0;
        this.lastPaint = now;
        this.setData({
          shaking: false,
          shakePercent: 0,
          bowTip: "",
        });
      }
    }
    const pct = Math.min(100, Math.round((this.shakeAccum / 3) * 100));
    if (now - this.lastPaint > 90 || pct >= 100) {
      this.lastPaint = now;
      const remain = Math.max(1, Math.ceil(3 - this.shakeAccum));
      this.setData({
        shaking: pct > 0 && pct < 100,
        shakePercent: pct,
        bowTip: this.shakeAccum > 0.25 ? "再摇 " + remain + " 秒" : "",
      });
    }
    if (this.shakeAccum >= 3) this.finishBow();
  },

  finishBow() {
    if (this.shakeDone) return;
    this.shakeDone = true;
    this.stopShake();
    this.setData({
      shaking: false,
      bowDone: true,
      bowing: true,
      shakePercent: 100,
      bowTip: "礼成，香火将起",
    });
    this.playBowFeedback();
    this.timerBow = setTimeout(() => {
      this.timerBow = null;
      this.setData({ bowing: false });
      this.syncStep(4, "confirmed");
    }, 1250);
  },

  // 不方便合掌时，点一下也会播放一拜动画，再进入敬香
  tapBowFallback() {
    if (this.shakeDone) return;
    this.shakeDone = true;
    this.stopShake();
    this.setData({
      shaking: false,
      bowDone: true,
      bowing: true,
      shakePercent: 100,
      bowTip: "已为您完成这一拜",
    });
    this.playBowFeedback();
    this.timerBow = setTimeout(() => {
      this.timerBow = null;
      this.setData({ bowing: false });
      this.syncStep(4, "confirmed");
    }, 1500);
  },

  playBowFeedback() {
    try {
      wx.vibrateShort({ type: "heavy" });
      setTimeout(function () {
        try { wx.vibrateShort({ type: "medium" }); } catch (e) {}
      }, 150);
    } catch (e) {}
    try { sfx.play("bell"); } catch (e) {}
  },

  startIncenseTimer() {
    this.clearIncenseTimer();
    this.timerIncense = setTimeout(() => {
      this.timerIncense = null;
      if (this.data.step !== 4) return;
      this.setData({ incenseReady: true });
    }, 5000);
  },

  clearIncenseTimer() {
    if (this.timerIncense) {
      clearTimeout(this.timerIncense);
      this.timerIncense = null;
    }
  },

  incenseNext() {
    if (this.data.step !== 4 || !this.data.incenseReady) return;
    this.clearIncenseTimer();
    this.syncStep(5, "confirmed");
  },

  /* ---------- 第 4 步 ---------- */
  onRelation(e) {
    this.setData({ relation: e.detail.value.slice(0, 20) });
    this.checkCanContinue();
  },

  onWish(e) {
    const v = e.detail.value.slice(0, 200);
    this.setData({ wish: v, wishCount: v.length });
    this.checkCanContinue();
  },

  useTemplate(e) {
    const v = e.currentTarget.dataset.text;
    this.setData({ wish: v, wishCount: v.length });
    this.checkCanContinue();
  },

  checkCanContinue() {
    const wish = (this.data.wish || "").trim();
    const needRelation = this.data.targetName === "亲友";
    const ok = !!wish && (!needRelation || !!(this.data.relation || "").trim());
    if (ok !== this.data.canContinue) this.setData({ canContinue: ok });
  },

  toFinish() {
    if (this.data.wishTying) return;
    if (!this.data.wish.trim()) {
      wx.showToast({ title: "写下心愿，再继续", icon: "none" });
      return;
    }
    if (this.data.targetName === "亲友" && !this.data.relation.trim()) {
      wx.showToast({ title: "写下要祝福的人", icon: "none" });
      return;
    }
    this.beginWishTie();
  },

  beginWishTie() {
    if (this.wishTyingLock || this.data.wishTying) return;
    this.wishTyingLock = true;
    this.clearWishTie();
    const rawWish = (this.data.wish || "").trim();
    const wishTieText = rawWish.length > 42 ? rawWish.slice(0, 42) + "…" : rawWish;
    this.setData({ wishTying: true, wishTieOut: false, wishTieText: wishTieText });
    try {
      wx.vibrateShort({ type: "light" });
    } catch (e) {}
    this.wishTieTimer = setTimeout(() => {
      // 先把背景切到完成页，过场仍保持不透明；随后再淡出，
      // 避免淡出时露出上一步的“写下心愿”页面。
      this.finish(true);
      this.setData({ wishTieOut: true });
      this.wishTieOutTimer = setTimeout(() => {
        this.setData({ wishTying: false, wishTieOut: false });
      }, 380);
    }, 3650);
  },

  clearWishTie() {
    if (this.wishTieTimer) {
      clearTimeout(this.wishTieTimer);
      this.wishTieTimer = null;
    }
    if (this.wishTieOutTimer) {
      clearTimeout(this.wishTieOutTimer);
      this.wishTieOutTimer = null;
    }
  },

  /* ---------- 完成 ---------- */
  finish(keepOverlay) {
    this.clearWishTie();
    this.wishTyingLock = false;
    const region = this.region;
    const now = new Date();
    const fortune = store.get("fortune") + 30;
    store.set("fortune", fortune);
    const records = store.get("fortuneRecords") || [];
    records.unshift({
      id: Date.now(),
      reason: "完成祈福",
      amount: 30,
      date: util.dateKey(now),
      time: util.timeLabel(now),
    });
    store.set("fortuneRecords", records);

    const blessing = {
      id: Date.now(),
      deity: this.data.godName,
      deityImg: this.data.godImg,
      temple: this.data.temple ? this.data.temple.name : "",
      region: region.name,
      target: this.data.targetName,
      relation: this.data.relation,
      wish: this.data.wish,
      matter: this.data.matter,
      offerings: this.data.chosen,
      incense: this.data.incenseName,
      incenseId: this.data.incenseId,
      time:
        now.getFullYear() +
        "-" +
        util.pad(now.getMonth() + 1) +
        "-" +
        util.pad(now.getDate()) +
        " " +
        util.timeLabel(now),
    };
    const list = store.get("blessings") || [];
    list.unshift(blessing);
    store.set("blessings", list.slice(0, 80));

    const growth = util.growthFor(fortune);
    const summary = Object.assign({}, blessing, {
      offeringsText: (blessing.offerings || []).join(" · "),
      incenseText: blessing.incense || "",
    });
    this.setData({
      fortune: fortune,
      growthName: growth.name,
      level: growth.level,
      summary: summary,
      incensing: false,
      wishTying: !!keepOverlay,
      wishTieOut: false,
      step: 6,
      progressText: "YOUR WISH, WELL RECEIVED",
      title: TITLES[6],
      subtitle: SUBS[6],
      stage: "confirmed",
    }, function () {
      try {
        wx.pageScrollTo({ scrollTop: 0, duration: 0 });
      } catch (e) {}
    });
  },

  goProxy() {
    const s = this.data.summary || {};
    wx.navigateTo({
      url:
        "/pkgProxy/pages/proxy/proxy?temple=" +
        encodeURIComponent(s.temple || "") +
        "&god=" +
        encodeURIComponent(s.deity || this.data.godName || "") +
        "&img=" +
        encodeURIComponent(this.data.godImg || ""),
    });
  },

  finishAll() {
    wx.switchTab({ url: "/pages/home/home" });
  },

  goHistory() {
    wx.navigateTo({ url: "/pkgRegion/pages/history/history" });
  },

  prevStep() {
    const step = this.data.step;
    if (this.data.bowing || this.data.incensing) {
      wx.showToast({ title: "仪式正在进行", icon: "none" });
      return;
    }
    if (step === 0) {
      wx.navigateBack();
      return;
    }
    if (step === 1) {
      if (this.data.stage === "source") {
        this.syncStep(0, "confirmed");
        return;
      }
      if (this.data.stage === "method") {
        this.setData({ stage: "source" });
        this.syncStep(1, "source");
        return;
      }
      if (this.data.stage === "list" && this.data.startFrom === "fav") {
        this.setData({ stage: "source" });
        this.syncStep(1, "source");
        return;
      }
      this.setData({ stage: "method" });
      this.syncStep(1, "method");
      return;
    }
    this.syncStep(step - 1, this.data.stage);
  },

  onHide() {
    // 礼成与敬香的过渡要跑完，不能因为切后台而卡在动画里
    if (this.data.bowing || this.data.incensing) return;
    this.stopShake();
  },

  onUnload() {
    this.stopShake();
    this.clearIncenseTimer();
    this.clearWishTie();
  },

  onShareAppMessage() {
    return { title: "一炷心香，愿你如意 · 拜神GO", path: "/pages/home/home" };
  },
});
