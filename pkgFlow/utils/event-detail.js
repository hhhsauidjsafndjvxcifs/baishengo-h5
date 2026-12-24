// 活动详情：把「目前活动」里的一条活动，扩写成一页可预约的详情
// 说明：文案只写通用流程与须知，具体场次与仪轨仍以寺观公告为准，不虚构单场法会。
const SLOTS = {
  "佛教寺院": ["08:30", "10:00", "14:00", "16:00"],
  "道教宫观": ["09:00", "11:00", "14:00", "16:30"],
  "民俗庙宇": ["07:30", "09:30", "14:30", "16:00"],
};

function kindOf(title) {
  if (/朔望/.test(title)) return "shuowang";
  if (/新春|元宵|游神/.test(title)) return "spring";
  if (/日常|开放/.test(title)) return "daily";
  return "fest";
}

function detailOf(event, temple) {
  const kind = kindOf(event.title);
  const t = temple.name;
  const type = temple.type || "民俗庙宇";
  const slots = SLOTS[type] || SLOTS["民俗庙宇"];
  let desc = "";
  let steps = [];
  let tips = [];
  let duration = "";
  let fee = "";
  let place = "";
  let notice = "";

  if (kind === "daily") {
    desc =
      t +
      "每日固定时段开放，香客可自行进殿上香、礼佛。通过本页预约，可按所选时段集中入殿，不必在山门前久候；到场后在客堂报预约号即可。";
    steps = [
      "在山门出示预约号，核验后入内",
      "到客堂登记，领取当日香支",
      "依次进殿上香、礼佛，随后可自行参访",
    ];
    tips = [
      "请着长衣长裤，殿内不戴帽、不喧哗",
      "神像与法器前请勿拍摄",
      "香支由寺观统一提供，请勿自带高香入殿",
    ];
    duration = "约 40 分钟";
    fee = "免费，香支随喜";
    place = t + " · 山门与客堂";
    notice = "每日名额按时段分批放行，当日未到视为放弃。";
  } else if (kind === "shuowang") {
    desc =
      "农历初一、十五香客最集中，" +
      t +
      "会提前开殿并安排诵经。预约后可优先进入主殿，按批次参与诵经与上香，不必在殿外等候。";
    steps = [
      "提前 10 分钟到客堂集合，出示预约号",
      "随法师依次入殿，参与诵经",
      "诵经结束后上香、回向",
    ];
    tips = [
      "诵经期间请将手机调至静音，不在殿内走动",
      "请随众节奏起立、礼拜，不单独拍照",
      "儿童需由成人全程陪同",
    ];
    duration = "约 1 小时";
    fee = "免费，供品随喜";
    place = t + " · 主殿";
    notice = "朔望日客流大，请在所选时段前 10 分钟到场。";
  } else if (kind === "spring") {
    desc =
      "春节期间是" +
      t +
      "最热闹的时候，撞钟、头香与新春祈福依次进行。预约后按所选时段到场，撞钟按预约号顺序安排，不必现场排队。";
    steps = [
      "凭预约号在殿前领取新年祈福牌",
      "按顺序撞钟三响，默念心愿",
      "上香、写下新年心愿，悬挂于祈愿架",
    ];
    tips = [
      "春节客流集中，请严格按预约时段到场",
      "撞钟每次三响，请勿重复排队",
      "寺观内禁止燃放烟花爆竹",
    ];
    duration = "约 30 分钟";
    fee = "撞钟随喜，祈福牌免费";
    place = t + " · 主殿前";
    notice = "春节高峰期名额有限，预约后请按时到场。";
  } else {
    desc =
      event.title +
      "是" +
      t +
      "一年中重要的祝诞安排，含祝诞仪、诵经与供灯。预约后可参与祝诞仪，结束后领取一份当日祝诞供品。";
    steps = [
      "提前 15 分钟到主殿前集合",
      "参与祝诞仪与诵经",
      "献供、供灯，随后领取祝诞供品",
    ];
    tips = [
      "请提前到场，仪轨开始后不再入殿",
      "供品由寺观统一准备，请勿自带明火",
      "殿内席位有限，按预约号先后入座",
    ];
    duration = "约 1.5 小时";
    fee = "免费，供灯随喜";
    place = t + " · 主殿前";
    notice = "祝诞日人流集中，建议提前 15 分钟到场。";
  }

  return {
    kind: kind,
    temple: t,
    title: event.title,
    when: event.when,
    phase: event.phase,
    note: event.note,
    desc: desc,
    steps: steps,
    tips: tips,
    duration: duration,
    fee: fee,
    place: place,
    notice: notice,
    slots: slots,
  };
}

module.exports = { detailOf: detailOf };