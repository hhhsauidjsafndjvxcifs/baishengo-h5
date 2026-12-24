// 拜神GO · 每座寺观自己的文创小店选品
// 同一座寺观每次进来货架一致；不同寺观之间按类型与名字区分，各有各的东西。
const shopData = require("./shop-catalog.js");

const DESC = {
  beads: "天然木珠手工串制，纹路各不相同。戴在腕间，像把一方安稳随身带着。",
  pouch: "棉麻小袋，内附一枚祈福签。可挂在包上，也可收进衣袋。",
  incense: "香插与线香组合，点燃后烟气缓慢上升，适合安静的时候。",
  pendant: "小巧挂坠，可系于钥匙或包带，也可单独收着。",
  daily: "日常可用的小物，把一份心意放进每天的使用里。",
  card: "厚磅纸印刷，留白处可写一行字，寄给在意的人。",
  ip: "原创形象周边，圆润手感，摆在桌上或随身带着都合适。",
};

// 按信俗类型给的专属货架
const POOL = {
  buddhist: [8, 19, 17, 3, 22, 1, 18, 20, 16],
  tao: [9, 22, 19, 17, 1, 7, 20, 3, 16],
  folk: [2, 5, 21, 23, 14, 24, 4, 16, 6],
  common: [10, 11, 12, 13, 15, 4, 18, 16, 24, 20, 6, 7, 14, 23],
};

const KIND = {
  佛教寺院: "buddhist",
  道教宫观: "tao",
  民俗庙宇: "folk",
};

const OWN_PRICE = [18, 22, 26];

function hashOf(str) {
  let h = 5381;
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) + h + str.charCodeAt(i)) >>> 0;
  }
  return h;
}

function wrap(id) {
  const p = shopData.PRODUCTS.filter(function (x) {
    return x.i === id;
  })[0];
  if (!p) return null;
  return {
    id: p.i,
    name: p.n,
    sub: p.s,
    price: p.p,
    cat: p.c,
    art: p.a,
    color: p.k,
    img: shopData.productImg(p.i),
    desc: DESC[p.a] || DESC.daily,
    own: false,
  };
}

// 按给定种子做确定性洗牌后取前 n 个：同一座寺观每次得到同一结果，
// 不同的名字/地点会洗出不同的组合，避免同类型寺观卖的东西长得一样。
function pick(arr, seed, n) {
  const a = arr.slice();
  let s = (seed >>> 0) || 1;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    const t = a[i];
    a[i] = a[j];
    a[j] = t;
  }
  return a.slice(0, Math.min(n, a.length));
}

// 本寺限定款：以寺观名命名，只有在这座寺观的店里出现
function ownOf(temple, h) {
  return {
    id: 900000 + (h % 100000),
    name: "「" + temple.name + "」祈愿明信片",
    sub: "本寺限定 · 只有在这座寺观才买得到",
    price: OWN_PRICE[h % OWN_PRICE.length],
    cat: "本寺限定",
    art: "card",
    color: "#e6d4b6",
    img: shopData.productImg(10 + (h % 3)),
    desc: "以这座寺观的建筑与信物为图样，厚磅纸印刷，留白处可以写一行字。",
    own: true,
  };
}

// 一座寺观的货架：1 件本寺限定 + 3 件随信俗类型 + 2 件通用
function shopOf(temple) {
  if (!temple || !temple.name) return null;
  const h = hashOf(temple.name + "|" + (temple.place || ""));
  const key = KIND[temple.type] || "folk";
  const items = [ownOf(temple, h)];

  pick(POOL[key], h, 3).forEach(function (id) {
    const it = wrap(id);
    if (it) items.push(it);
  });
  // 通用池里剔除已上架的，避免同一家店重复出现同一件
  const used = items.map(function (x) {
    return x.id;
  });
  pick(
    POOL.common.filter(function (id) {
      return used.indexOf(id) < 0;
    }),
    h >> 5,
    2
  ).forEach(function (id) {
    const it = wrap(id);
    if (it) items.push(it);
  });

  return {
    temple: temple.name,
    place: temple.place || "",
    type: temple.type || "",
    title: temple.name + " · 文创小店",
    subtitle: "这座寺观自己的一份心意，别处买不到",
    count: items.length,
    items: items,
  };
}

// 在全部文化区里按名字找寺观
function findTemple(regions, name) {
  let hit = null;
  let hitRegion = null;
  regions.forEach(function (r) {
    r.temples.forEach(function (t) {
      if (!hit && t.name === name) {
        hit = t;
        hitRegion = r;
      }
    });
  });
  if (!hit) return null;
  return { temple: hit, region: hitRegion };
}

module.exports = { shopOf: shopOf, findTemple: findTemple, KIND: KIND };