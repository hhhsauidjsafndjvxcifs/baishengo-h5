// 寺观详情页内容：来历 / 地位 / 现状 / 目前活动
// 来历与地位取自 temple-info.js 的人工小传，现状与活动按寺观类型统一生成，
// 具体日期与安排均标注以寺观公告为准，不虚构单场活动。
const TEMPLE_INFO = require("../../utils/temple-info.js");

const TYPE_PRESENT = {
  "佛教寺院": "现为位于{place}的开放佛教寺院，日常礼佛、香客参访与法会活动延续；开放时段与法会安排以寺院客堂公告为准。",
  "道教宫观": "现为位于{place}的开放道教宫观，日常参访、诵经与节庆科仪延续；开放时段与科仪安排以宫观公告为准。",
  "民俗庙宇": "现为位于{place}的开放民俗庙宇，日常香火与社区祭祀延续；庙会、游神与开放安排以理事会公告为准。"
};

const GOD_FESTIVALS = {
  "释迦牟尼佛": { when: "下一届 · 农历四月初八", title: "佛诞浴佛 · 祈福法会" },
  "观音菩萨": { when: "下一届 · 农历二月十九", title: "观音诞 · 慈悲祈福" },
  "阿弥陀佛": { when: "下一届 · 农历十一月十七", title: "弥陀诞 · 念佛祈福" },
  "药师佛": { when: "下一届 · 农历九月三十", title: "药师诞 · 健康祈福" },
  "弥勒佛": { when: "下一届 · 农历正月初一", title: "弥勒诞 · 欢喜纳福" },
  "文殊菩萨": { when: "下一届 · 农历四月初四", title: "文殊诞 · 学业祈福" },
  "普贤菩萨": { when: "下一届 · 农历二月廿一", title: "普贤诞 · 行愿祈福" },
  "地藏菩萨": { when: "下一届 · 农历七月三十", title: "地藏诞 · 平安祈福" },
  "太上老君": { when: "下一届 · 农历二月十五", title: "老君诞 · 诵经祈福" },
  "玉皇大帝": { when: "下一届 · 农历正月初九", title: "玉皇诞 · 新春纳福" },
  "真武大帝": { when: "下一届 · 农历三月初三", title: "真武诞 · 平安祈福" },
  "文昌帝君": { when: "下一届 · 农历二月初三", title: "文昌诞 · 学业祈福" },
  "吕洞宾": { when: "下一届 · 农历四月十四", title: "吕祖诞 · 济世祈福" },
  "丘处机": { when: "下一届 · 农历正月十九", title: "长春真人诞 · 平安祈福" },
  "财神爷": { when: "下一届 · 农历正月初五", title: "迎财神 · 开市纳福" },
  "关圣帝君": { when: "下一届 · 农历六月廿四", title: "关帝诞 · 忠义祈福" },
  "妈祖": { when: "下一届 · 农历三月廿三", title: "妈祖诞 · 海上平安" },
  "城隍爷": { when: "下一届 · 农历五月十一", title: "城隍诞 · 护城祈福" },
  "土地公": { when: "下一届 · 农历二月初二", title: "土地公诞 · 家宅平安" },
  "保生大帝": { when: "下一届 · 农历三月十五", title: "保生大帝诞 · 健康祈福" },
  "三山国王": { when: "下一届 · 农历二月廿五", title: "三山国王诞 · 合境平安" }
};

function shortPlace(place) {
  if (!place) return "当地";
  const parts = String(place).split(" · ");
  return parts.join("") || place;
}

function splitStory(text, desc) {
  const raw = String(text || desc || "").trim();
  if (!raw) {
    return {
      origin: "寺观创建年代与沿革，以现存碑刻与地方志记载为准。",
      standing: "在地方信仰与社区记忆中延续至今。"
    };
  }
  const idx = raw.indexOf("，");
  if (idx < 0) {
    return { origin: raw, standing: "在地方信仰与社区记忆中延续至今。" };
  }
  return {
    origin: raw.slice(0, idx) + "。",
    standing: raw.slice(idx + 1)
  };
}

function presentOf(temple) {
  const tpl = TYPE_PRESENT[temple.type] || TYPE_PRESENT["民俗庙宇"];
  return tpl.replace("{place}", shortPlace(temple.place));
}

function eventsOf(temple) {
  const buddhist = temple.type === "佛教寺院";
  const tao = temple.type === "道教宫观";
  const events = [];

  if (buddhist) {
    events.push({
      phase: "当下",
      when: "每日开放",
      title: "山门开放 · 日常礼佛",
      note: "殿内可随喜上香、礼佛；客堂可咨询讲解、法会与素斋安排。"
    });
    events.push({
      phase: "当下",
      when: "农历初一、十五",
      title: "朔望上香 · 随喜诵经",
      note: "香客较多，请按现场引导依次进殿，保持轻声慢步。"
    });
  } else if (tao) {
    events.push({
      phase: "当下",
      when: "每日开放",
      title: "宫观开放 · 日常参访",
      note: "殿内可随喜敬香；科仪、解签与讲解安排以宫观公告为准。"
    });
    events.push({
      phase: "当下",
      when: "农历初一、十五",
      title: "朔望诵经 · 祈福科仪",
      note: "逢朔望日诵经祈福，参与方式与时段请咨询现场道长。"
    });
  } else {
    events.push({
      phase: "当下",
      when: "每日开放",
      title: "庙门开放 · 日常香火",
      note: "周边居民日常参拜，香案、签筒与祭品按庙内惯例使用。"
    });
    events.push({
      phase: "当下",
      when: "农历初一、十五",
      title: "朔望敬香 · 合境平安",
      note: "朔望日香客较多，祭拜顺序与供品摆放请听从庙方引导。"
    });
  }

  events.push({
    phase: "未来",
    when: "2027年2月6日 · 春节",
    title: buddhist ? "新春祈福 · 撞钟纳福" : tao ? "新春纳福 · 敬香祈福" : "新春游神 · 庙会起驾",
    note: buddhist
      ? "春节客流集中，撞钟、头香与新春法会以寺院客堂公告为准。"
      : tao
      ? "新春敬香、拜太岁与祈福科仪以宫观公告为准。"
      : "游神、庙会、头香与起驾路线以理事会公告为准。"
  });

  const mainGod = temple.gods && temple.gods[0];
  const fest = GOD_FESTIVALS[mainGod];
  if (fest) {
    events.push({
      phase: "未来",
      when: fest.when,
      title: fest.title,
      note: "主神殿前有祝诞与祈福安排，具体场次与参与方式以寺观公告为准。"
    });
  } else {
    events.push({
      phase: "未来",
      when: "2027年2月20日 · 元宵",
      title: buddhist ? "元宵供灯 · 祈愿团圆" : tao ? "上元灯会 · 祈愿顺遂" : "元宵灯会 · 合境平安",
      note: "供灯、写愿与灯会安排以寺观公告为准。"
    });
  }

  return events;
}

function profileFor(temple) {
  const story = splitStory(TEMPLE_INFO[temple.name], temple.desc);
  return {
    origin: story.origin,
    standing: story.standing,
    present: presentOf(temple),
    events: eventsOf(temple)
  };
}

module.exports = { profileFor: profileFor };
