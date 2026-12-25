// 三类神龛（佛教 / 道教 / 本土）与神明合成的整图，透明底，本地 images/media/shrines
// 只用于：首页拜拜、摇一摇、上香三个场景
const ART = {
  buddhist: {
    "释迦牟尼佛": "/pkgRegion/images/deities/d001.webp",
    "阿弥陀佛": "/pkgRegion/images/deities/d021.webp",
    "药师佛": "/pkgRegion/images/deities/d022.webp",
    "弥勒佛": "/pkgRegion/images/deities/d023.webp",
    "观音菩萨": "/pkgRegion/images/deities/d002.webp",
    "文殊菩萨": "/pkgRegion/images/deities/d024.webp",
    "普贤菩萨": "/pkgRegion/images/deities/d025.webp",
    "地藏菩萨": "/pkgRegion/images/deities/d004.webp",
    "韦驮菩萨": "/pkgRegion/images/deities/d003.webp",
    "六祖慧能": "/pkgRegion/images/deities/d026.webp",
    "清水祖师": "/pkgRegion/images/deities/d027.webp",
    "三平祖师": "/pkgRegion/images/deities/d028.webp",
  },
  tao: {
    "玉皇大帝": "/pkgRegion/images/deities/d005.webp",
    "太上老君": "/pkgRegion/images/deities/d006.webp",
    "元始天尊": "/pkgRegion/images/deities/d007.webp",
    "灵宝天尊": "/pkgRegion/images/deities/d008.webp",
    "真武大帝": "/pkgRegion/images/deities/d009.webp",
    "文昌帝君": "/pkgRegion/images/deities/d010.webp",
    "魁星": "/pkgRegion/images/deities/d011.webp",
    "吕洞宾": "/pkgRegion/images/deities/d012.webp",
    "财神爷": "/pkgRegion/images/deities/d013.webp",
    "月老": "/pkgRegion/images/deities/d014.webp",
    "关圣帝君": "/pkgRegion/images/deities/d015.webp",
    "王灵官": "/pkgRegion/images/deities/d016.webp",
    "斗姆元君": "/pkgRegion/images/deities/d017.webp",
    "张天师": "/pkgRegion/images/deities/d018.webp",
    "丘处机": "/pkgRegion/images/deities/d019.webp",
    "东岳大帝": "/pkgRegion/images/deities/d020.webp",
    "南岳圣帝": "/pkgRegion/images/deities/d039.webp",
  },
  folk: {
    "妈祖": "/pkgRegion/images/deities/d029.webp",
    "安济圣王": "/pkgRegion/images/deities/d030.webp",
    "城隍爷": "/pkgRegion/images/deities/d031.webp",
    "土地公": "/pkgRegion/images/deities/d032.webp",
    "三山国王": "/pkgRegion/images/deities/d033.webp",
    "保生大帝": "/pkgRegion/images/deities/d034.webp",
    "广泽尊王": "/pkgRegion/images/deities/d035.webp",
    "陈靖姑": "/pkgRegion/images/deities/d036.webp",
    "注生娘娘": "/pkgRegion/images/deities/d037.webp",
    "虎爷": "/pkgRegion/images/deities/d038.webp",
    "祝融": "/pkgRegion/images/deities/d040.webp",
    "李冰": "/pkgRegion/images/deities/d041.webp",
    "伏羲": "/pkgRegion/images/deities/d042.webp",
  },
};

// 三类空神龛框（屋檐/立柱/龛座），神像叠放在中间留白区
const FRAME = {
  buddhist: "/pkgFlow/images/shrines/buddhist.png",
  tao: "/pkgFlow/images/shrines/tao.png",
  folk: "/pkgFlow/images/shrines/folk.png",
};

function categoryOf(name) {
  if (!name) return "folk";
  if (ART.buddhist[name]) return "buddhist";
  if (ART.tao[name]) return "tao";
  return "folk";
}

function forDeity(name) {
  if (!name) return "";
  return ART.buddhist[name] || ART.tao[name] || ART.folk[name] || "";
}

function frameFor(name) {
  return FRAME[categoryOf(name)] || "";
}

module.exports = { ART, FRAME, forDeity, frameFor, categoryOf };
