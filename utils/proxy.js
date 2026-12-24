// 代祈福：定价、增值服务与进度口径
const BASE = {
  name: "基础代祈福",
  price: 30,
  unit: "/次",
  desc: "由寺观在当日殿前代你上香、陈设供品并诵念心愿，含现场影像回传。",
};

const EXTRAS = [
  {
    k: "offering",
    name: "增加供品",
    price: 18,
    desc: "时令果品、清茶与糕点各一份，按当地习俗陈设于殿前。",
  },
  {
    k: "ship",
    name: "供品寄回",
    price: 12,
    desc: "祈福后把供品与平安符寄到你填写的地址，含邮费。",
  },
  {
    k: "lamp",
    name: "点一盏长明灯",
    price: 28,
    desc: "在殿内为你点一盏长明灯，续供三日，灯位可查。",
  },
  {
    k: "chant",
    name: "诵经回向",
    price: 36,
    desc: "为你与家人诵经一堂，回向平安顺遂。",
  },
  {
    k: "card",
    name: "手写祈愿卡",
    price: 15,
    desc: "师傅手写祈愿卡一张，随供品一同寄回或单独发图。",
  },
];

// 三步用于旧页面/支付完成页；状态页用完整五段，把“到殿、上香、回向、影像”拆开。
const STEPS = ["已受理", "代祈福中", "已完成"];

const TIMELINE = [
  {
    key: "accept",
    no: "01",
    short: "受理",
    title: "订单已生成",
    desc: "付款完成，寺观客堂确认收到这份心意，并安排在地人员接单。",
  },
  {
    key: "arrive",
    no: "02",
    short: "到殿",
    title: "到殿 · 核对心愿",
    desc: "在地人员到达殿前，核对神明、心愿、供品与增值服务，确认无误。",
  },
  {
    key: "offer",
    no: "03",
    short: "上香",
    title: "上香 · 陈设供品",
    desc: "三炷香、时令果品与清茶陈于案前，替你把想说的话带到。",
  },
  {
    key: "chant",
    no: "04",
    short: "回向",
    title: "诵念 · 回向",
    desc: "在地人员代你诵念心愿，回向给自己与牵挂的人，愿平安顺遂。",
  },
  {
    key: "video",
    no: "05",
    short: "影像",
    title: "影像回传",
    desc: "现场影像上传后在此回传，未剪辑，可随时点开核对全过程。",
  },
];

function timelineOf(statusKey, doneCount, activeIndex) {
  return TIMELINE.map(function (item, i) {
    const done = i < doneCount;
    const active = i === activeIndex;
    return Object.assign({}, item, {
      done: done,
      active: active,
      state: done ? "已完成" : active ? "进行中" : "待进行",
    });
  });
}

function statusOf(order) {
  const now = Date.now();
  const born = order.createdAt || now;
  const mins = Math.floor((now - born) / 60000);
  let statusKey = "wait";
  let statusText = "已受理 · 寺观已收到这份心意";
  let statusLabel = "已受理";
  let step = 0;
  let doneCount = 1;
  let activeIndex = 1;
  let progress = 20;
  let sealLines = ["受", "理", "中"];
  if (order.status === "done" || mins >= 60) {
    statusKey = "done";
    statusText = "已完成 · 祈福已回向，现场影像已回传";
    statusLabel = "已回向";
    step = 2;
    doneCount = TIMELINE.length;
    activeIndex = -1;
    progress = 100;
    sealLines = ["已", "回", "向"];
  } else if (mins >= 3) {
    statusKey = "doing";
    statusText = "代祈福中 · 殿前上香与诵念正在进行";
    statusLabel = "进行中";
    step = 1;
    doneCount = 3;
    activeIndex = 3;
    progress = 60;
    sealLines = ["代", "办", "中"];
  }
  return {
    statusKey: statusKey,
    statusText: statusText,
    statusLabel: statusLabel,
    step: step,
    steps: STEPS,
    timeline: timelineOf(statusKey, doneCount, activeIndex),
    doneCount: doneCount,
    activeIndex: activeIndex,
    progress: progress,
    sealLines: sealLines,
  };
}

function totalOf(extras) {
  let total = BASE.price;
  (extras || []).forEach(function (k) {
    const item = EXTRAS.filter(function (e) {
      return e.k === k;
    })[0];
    if (item) total += item.price;
  });
  return total;
}

module.exports = {
  BASE: BASE,
  EXTRAS: EXTRAS,
  STEPS: STEPS,
  TIMELINE: TIMELINE,
  statusOf: statusOf,
  totalOf: totalOf,
};
