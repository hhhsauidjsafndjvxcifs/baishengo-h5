// 背景音乐：五轨轻柔 BGM，按信仰偏好自动选轨
const store = require("./store.js");

const TRACKS = {
  tao: {
    key: "tao",
    file: "/assets/bgm/tao.mp3",
    name: "古琴清音",
    sub: "古琴 · 箫 · 木鱼轻敲",
  },
  buddhist: {
    key: "buddhist",
    file: "/assets/bgm/buddhist.mp3",
    name: "钟磬静心",
    sub: "远钟 · 木鱼 · 风过殿角",
  },
  folk: {
    key: "folk",
    file: "/assets/bgm/folk.mp3",
    name: "庙会丝竹",
    sub: "竹笛 · 二胡 · 铃铛轻响",
  },
  moon: {
    key: "moon",
    file: "/assets/bgm/moon.mp3",
    name: "月下古琴",
    sub: "古琴低回 · 缓一拍的静",
  },
  far: {
    key: "far",
    file: "/assets/bgm/far.mp3",
    name: "远山钟声",
    sub: "钟声悠远 · 山谷回声",
  },
};

let ctx = null;
let playing = null;
let ready = false;
const listeners = [];

function notify() {
  const on = mode() !== "off";
  listeners.forEach(function (fn) {
    try {
      fn(on);
    } catch (e) {}
  });
}

function subscribe(fn) {
  if (typeof fn !== "function") return function () {};
  listeners.push(fn);
  return function () {
    const i = listeners.indexOf(fn);
    if (i >= 0) listeners.splice(i, 1);
  };
}

function mode() {
  const m = store.get("bgm") || "auto";
  return m;
}

function trackKey() {
  const m = mode();
  if (m === "off") return null;
  if (TRACKS[m]) return m;
  const faiths = store.get("faiths") || [];
  if (faiths.indexOf("buddhist") >= 0) return "buddhist";
  if (faiths.indexOf("folk") >= 0) return "folk";
  if (faiths.indexOf("tao") >= 0) return "tao";
  return "tao";
}

function ensureCtx() {
  if (ctx) return ctx;
  try {
    ctx = wx.createInnerAudioContext();
    ctx.loop = true;
    ctx.obeyMuteSwitch = false;
    ctx.volume = 0.45;
    ctx.onError(function () {
      // 换轨失败时退回默认
      if (playing !== "tao") {
        playing = null;
        play("tao");
      }
    });
  } catch (e) {
    ctx = null;
  }
  return ctx;
}

function play(key) {
  const k = key || trackKey();
  if (!k || !TRACKS[k]) return;
  const c = ensureCtx();
  if (!c) return;
  if (playing === k) {
    try {
      c.play();
    } catch (e) {}
    return;
  }
  playing = k;
  try {
    c.stop();
  } catch (e) {}
  c.src = TRACKS[k].file;
  try {
    c.play();
  } catch (e) {}
}

function resume() {
  const k = trackKey();
  if (!k) {
    pause();
    return;
  }
  play(k);
}

function pause() {
  if (!ctx) return;
  try {
    ctx.pause();
  } catch (e) {}
}

function stop() {
  if (!ctx) return;
  playing = null;
  try {
    ctx.stop();
  } catch (e) {}
}

function setMode(m) {
  const prev = mode();
  if (m === "off") {
    if (prev !== "off") store.set("bgmLast", prev);
    store.set("bgm", "off");
    pause();
    notify();
    return;
  }
  store.set("bgm", m);
  store.set("bgmLast", m);
  const k = TRACKS[m] ? m : trackKey();
  playing = null;
  play(k);
  notify();
}

function lastMode() {
  const m = store.get("bgmLast") || "auto";
  if (m === "off") return "auto";
  return m;
}

function isOn() {
  return mode() !== "off";
}

function toggle() {
  if (isOn()) {
    setMode("off");
    return false;
  }
  setMode(lastMode());
  return mode() !== "off";
}

function list() {
  return ["tao", "buddhist", "folk", "moon", "far"].map(function (k) {
    return TRACKS[k];
  });
}

module.exports = {
  TRACKS: TRACKS,
  trackKey: trackKey,
  play: play,
  resume: resume,
  pause: pause,
  stop: stop,
  setMode: setMode,
  lastMode: lastMode,
  isOn: isOn,
  toggle: toggle,
  subscribe: subscribe,
  list: list,
  mode: mode,
};
