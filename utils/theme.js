// 主题：每个文化区自带主色，与原型一致
const data = require("./data.js");
const store = require("./store.js");

function regionIndex() {
  const i = store.get("region");
  if (typeof i === "number" && i >= 0 && i < data.regions.length) return i;
  return 0;
}

function getRegion() {
  return data.regions[regionIndex()];
}

function rgbOf(hex) {
  const h = String(hex || "").replace("#", "");
  const full = h.length === 3 ? h.split("").map(function (c) { return c + c; }).join("") : h;
  const n = parseInt(full, 16) || 0;
  return ((n >> 16) & 255) + ", " + ((n >> 8) & 255) + ", " + (n & 255);
}

function mix(hexA, hexB, t) {
  const a = String(hexA).replace("#", "");
  const b = String(hexB).replace("#", "");
  const pa = parseInt(a, 16), pb = parseInt(b, 16);
  const out = [16, 8, 0].map(function (sh) {
    const ca = (pa >> sh) & 255, cb = (pb >> sh) & 255;
    const v = Math.round(ca * (1 - t) + cb * t);
    return ("0" + v.toString(16)).slice(-2);
  }).join("");
  return "#" + out;
}

function luminance(hex) {
  const h = String(hex).replace("#", "");
  const rgb = [16, 8, 0].map(function (sh) {
    const c = ((parseInt(h, 16) >> sh) & 255) / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

function contrast(a, b) {
  const l1 = luminance(a), l2 = luminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

// 八大文化区共用色：米白、玉青、柔金、珊瑚
const SHARED = {
  cream: "#FBF8F1",
  jade: "#B4D0BF",
  gold: "#E9CD82",
  coral: "#E39492",
};

// 主色/搭配色作底时，自动选深色或浅色文字
function onColor(hex) {
  const dark = "#2b161e";
  const light = "#fffaf2";
  return contrast(hex, dark) >= contrast(hex, light) ? dark : light;
}

// 主色作正文色时，若在浅底上对比不足就逐步压深
function readableInk(hex, bg) {
  let c = hex;
  for (let t = 0; t < 0.8; t += 0.05) {
    if (contrast(c, bg || SHARED.cream) >= 4.0) return c;
    c = mix(c, "#2b161e", 0.06);
  }
  return "#2b161e";
}

// 深底上的点缀色：对比不足时向白色提亮，保证印章/边框看得清
function inkOn(primary, accent, minRatio) {
  const target = minRatio || 3.0;
  let c = accent;
  for (let t = 0; t < 0.95; t += 0.05) {
    if (contrast(primary, c) >= target) return c;
    c = mix(c, "#ffffff", 0.06);
  }
  return "#ffffff";
}

function themeOf(region) {
  const r = region || getRegion();
  const lightPrimary = onColor(r.primary) === "#2b161e";
  const panelBg = lightPrimary ? "rgba(251,248,241,0.74)" : "rgba(0,0,0,0.18)";
  const panelLine = lightPrimary ? "rgba(43,22,30,0.16)" : "rgba(255,250,242,0.22)";
  const onPanel = lightPrimary ? "#2b161e" : "#fffaf2";
  // 状态页专用：纸面/卡片从本区 pale 提亮，避免套用暖米色把八区染成同一套。
  const paper = mix(r.pale, "#ffffff", 0.76);
  const paper2 = mix(r.pale, "#ffffff", 0.55);
  const heroA = mix(r.pale, "#ffffff", 0.70);
  const heroB = mix(r.pale, r.primary, 0.10);
  const heroC = mix(r.pale, r.primary, 0.18);
  return {
    index: data.regions.indexOf(r),
    name: r.name,
    primary: r.primary,
    accent: r.accent,
    pale: r.pale,
    primaryText: readableInk(r.primary, r.pale),
    onPrimary: onColor(r.primary),
    onPrimaryRgb: rgbOf(onColor(r.primary)),
    onAccent: onColor(r.accent),
    onPanel: onPanel,
    onPanelRgb: rgbOf(onPanel),
    panelBg: panelBg,
    panelLine: panelLine,
    accentText: inkOn(r.primary, r.accent),
    accentDeep: mix(r.accent, "#2b161e", 0.28),
    softGold: SHARED.gold,
    jade: SHARED.jade,
    coral: SHARED.coral,
    cream: SHARED.cream,
    onSoftGold: "#2b161e",
    pageBg: r.pale,
    paper: paper,
    paper2: paper2,
    heroA: heroA,
    heroB: heroB,
    heroC: heroC,
    tint: mix(r.pale, r.primary, 0.03),
    tint2: mix(r.pale, r.primary, 0.08),
    lineSoft: mix(r.pale, r.primary, 0.16),
    primaryRgb: rgbOf(r.primary),
    accentRgb: rgbOf(r.accent),
    ink: mix("#2b161e", r.primary, 0.08),
    ink2: mix("#5a3f49", r.primary, 0.12),
    ink3: mix("#8a6d77", r.primary, 0.14),
    inkMute: mix("#c3adb5", r.primary, 0.10),
    primaryDeep: mix(r.primary, "#000000", 0.35),
    vars: "--page-bg:" + r.pale + ";--tint:" + mix(r.pale, r.primary, 0.03) +
      ";--tint-2:" + mix(r.pale, r.primary, 0.08) + ";--line-soft:" + mix(r.pale, r.primary, 0.16) +
      ";--ink:" + mix("#2b161e", r.primary, 0.08) +
      ";--ink-2:" + mix("#5a3f49", r.primary, 0.12) +
      ";--ink-3:" + mix("#8a6d77", r.primary, 0.14) +
      ";--ink-mute:" + mix("#c3adb5", r.primary, 0.10) +
      ";--primary-deep:" + mix(r.primary, "#000000", 0.35) +
      ";--primary-light:" + mix(r.primary, "#ffffff", 0.55) +
      ";--primary-text:" + readableInk(r.primary, r.pale) +
      ";--on-primary:" + onColor(r.primary) + ";--on-primary-rgb:" + rgbOf(onColor(r.primary)) +
      ";--on-accent:" + onColor(r.accent) +
      ";--primary:" + r.primary + ";--accent:" + r.accent + ";--accent-text:" + inkOn(r.primary, r.accent) + ";--pale:" + r.pale +
      ";--panel-bg:" + panelBg + ";--panel-line:" + panelLine +
      ";--on-panel:" + onPanel + ";--on-panel-rgb:" + rgbOf(onPanel) +
      ";--accent-deep:" + mix(r.accent, "#2b161e", 0.28) +
      ";--soft-gold:" + SHARED.gold + ";--jade:" + SHARED.jade + ";--coral:" + SHARED.coral + ";--base-cream:" + SHARED.cream +
      ";--on-soft-gold:#2b161e" +
      ";--paper:" + paper + ";--paper-2:" + paper2 +
      ";--hero-a:" + heroA + ";--hero-b:" + heroB + ";--hero-c:" + heroC +
      ";--primary-rgb:" + rgbOf(r.primary) + ";--accent-rgb:" + rgbOf(r.accent),
    soft: "rgba(" + rgbOf(onColor(r.primary)) + ", 0.72)",
    line: "rgba(" + rgbOf(onColor(r.primary)) + ", 0.22)",
  };
}

function applyTabIcons(theme) {
  if (!wx.setTabBarItem || typeof theme.index !== "number") return;
  if (theme.index < 0 || theme.index === appliedIconIndex) return;
  appliedIconIndex = theme.index;
  TAB_ICONS.forEach(function (n, i) {
    try {
      wx.setTabBarItem({
        index: i,
        iconPath: "images/tab/" + n + ".png",
        selectedIconPath: TAB_CDN[theme.index][n],
      });
    } catch (e) {}
  });
}

function applyPageChrome(theme) {
  applyTabBar(theme);
  if (wx.setBackgroundColor) {
    try {
      wx.setBackgroundColor({ backgroundColor: theme.pageBg, backgroundColorTop: theme.pageBg });
    } catch (e) {}
  }
  if (wx.setNavigationBarColor) {
    try {
      wx.setNavigationBarColor({ frontColor: "#000000", backgroundColor: theme.pageBg });
    } catch (e) {}
  }
}

const TAB_ICONS = ["temples", "tree", "home", "community", "me"];
// 主题选中态图标走 CDN，避免主包静态资源超限；图标按 8 个文化区各一套。
const TAB_CDN = {
  0: { temples: "/images/tab/t0/temples.png", tree: "/images/tab/t0/tree.png", home: "/images/tab/t0/home.png", community: "/images/tab/t0/community.png", me: "/images/tab/t0/me.png" },
  1: { temples: "/images/tab/t1/temples.png", tree: "/images/tab/t1/tree.png", home: "/images/tab/t1/home.png", community: "/images/tab/t1/community.png", me: "/images/tab/t1/me.png" },
  2: { temples: "/images/tab/t2/temples.png", tree: "/images/tab/t2/tree.png", home: "/images/tab/t2/home.png", community: "/images/tab/t2/community.png", me: "/images/tab/t2/me.png" },
  3: { temples: "/images/tab/t3/temples.png", tree: "/images/tab/t3/tree.png", home: "/images/tab/t3/home.png", community: "/images/tab/t3/community.png", me: "/images/tab/t3/me.png" },
  4: { temples: "/images/tab/t4/temples.png", tree: "/images/tab/t4/tree.png", home: "/images/tab/t4/home.png", community: "/images/tab/t4/community.png", me: "/images/tab/t4/me.png" },
  5: { temples: "/images/tab/t5/temples.png", tree: "/images/tab/t5/tree.png", home: "/images/tab/t5/home.png", community: "/images/tab/t5/community.png", me: "/images/tab/t5/me.png" },
  6: { temples: "/images/tab/t6/temples.png", tree: "/images/tab/t6/tree.png", home: "/images/tab/t6/home.png", community: "/images/tab/t6/community.png", me: "/images/tab/t6/me.png" },
  7: { temples: "/images/tab/t7/temples.png", tree: "/images/tab/t7/tree.png", home: "/images/tab/t7/home.png", community: "/images/tab/t7/community.png", me: "/images/tab/t7/me.png" },
};
let appliedIconIndex = -1;

function applyTabBar(theme) {
  applyTabIcons(theme);
  if (!wx.setTabBarStyle) return;
  try {
    wx.setTabBarStyle({
      color: "#8c6c75",
      selectedColor: theme.primaryText || theme.primary,
      backgroundColor: theme.pageBg || "#FDEEF4",
      borderStyle: "white",
    });
  } catch (e) {}
}

function templesFor(region, faiths) {
  const r = region || getRegion();
  if (!faiths || !faiths.length) return r.temples;
  return r.temples.filter(function (t) {
    return t.faiths.some(function (f) {
      return faiths.indexOf(f) >= 0;
    });
  });
}

function offeringsFor(region) {
  const list = data.offerings[region.name];
  return list || data.offerings[data.regions[0].name] || [];
}

function deity(name) {
  return data.deities[name] || null;
}

function allGodsOf(temples) {
  const set = [];
  temples.forEach(function (t) {
    t.gods.forEach(function (g) {
      if (set.indexOf(g) < 0) set.push(g);
    });
  });
  return set;
}

module.exports = {
  regionIndex: regionIndex,
  getRegion: getRegion,
  themeOf: themeOf,
  rgbOf: rgbOf,
  mix: mix,
  contrast: contrast,
  inkOn: inkOn,
  applyTabBar: applyTabBar,
  applyPageChrome: applyPageChrome,
  templesFor: templesFor,
  offeringsFor: offeringsFor,
  deity: deity,
  allGodsOf: allGodsOf,
};
