const themeUtil = require("../../utils/theme.js");

let seq = 0;

const QUICK = ["订单到哪一步了", "想改一下心愿", "影像在哪里看", "退款怎么算"];

const RULES = [
  {
    keys: ["退款", "退钱", "退"],
    reply:
      "尚未开始的订单可以全额退款；已经到殿上香的订单，供品与诵念已经发生，只能退还未使用的部分。你把订单号发我，我这边帮你核算。",
  },
  {
    keys: ["进度", "到哪", "几步", "做了吗", "完成"],
    reply:
      "代祈福一般分四步：到殿核对心愿、上香陈设供品、诵念回向、影像回传。每一步都会有记录，订单页能看到当前停在哪一步。",
  },
  {
    keys: ["改", "修改", "换心愿", "写错"],
    reply:
      "心愿还没开始执行的，可以直接在这里告诉我改成什么；如果已经到殿，师傅会在下一次上香时代为补一句，你把想改的内容发我就行。",
  },
  {
    keys: ["影像", "视频", "照片", "回传", "下载"],
    reply:
      "影像回传后会挂在订单详情里，打开订单点封面就能重看。目前是现场原片，不做剪辑，方便你核对全过程。",
  },
  {
    keys: ["供品", "香", "花", "灯"],
    reply:
      "基础包含三炷香、时令果品与清茶；加购的花、长明灯会单独列在费用明细里，都有现场影像可查。",
  },
  {
    keys: ["多久", "时间", "什么时候"],
    reply:
      "当天订单通常在两小时内完成，遇上初一十五或节假日会顺延一些。完成后会有消息提醒，也可以随时回来查看进度。",
  },
  {
    keys: ["谢谢", "好的", "知道了", "辛苦"],
    reply: "不客气。有心愿随时可以再来，愿你和家人都平安。",
  },
];

function answerOf(text) {
  for (let i = 0; i < RULES.length; i++) {
    const rule = RULES[i];
    for (let j = 0; j < rule.keys.length; j++) {
      if (text.indexOf(rule.keys[j]) !== -1) return rule.reply;
    }
  }
  return "这个问题我记下了，会转给当地的工作人员确认后回复你。如果是急事，也可以先把订单号发我，我优先帮你查。";
}

Page({
  data: {
    theme: {},
    temple: "",
    orderNo: "",
    msgs: [],
    quick: QUICK,
    showQuick: true,
    draft: "",
    typing: false,
    anchor: "",
  },

  onLoad(q) {
    const theme = themeUtil.themeOf();
    this.setData({
      theme: theme,
      temple: q.temple || "",
      orderNo: q.no || "",
    });
    themeUtil.applyPageChrome(theme);
    const hello = q.temple
      ? "你好，这里是" + q.temple + "的线上客服。" + (q.no ? "订单 " + q.no + " 的事，都可以问我。" : "")
      : "你好，这里是寺观线上客服，代祈福、影像、退款这些都可以问我。";
    this.push({ from: "cs", text: hello });
  },

  onUnload() {
    if (this.timer) clearTimeout(this.timer);
  },

  push(msg) {
    seq += 1;
    const id = "m" + seq;
    const msgs = this.data.msgs.concat([
      { id: id, from: msg.from, text: msg.text },
    ]);
    this.setData({ msgs: msgs, anchor: "msg-" + id });
  },

  onInput(e) {
    this.setData({ draft: e.detail.value });
  },

  tapQuick(e) {
    const text = e.currentTarget.dataset.text;
    if (!text) return;
    this.sendText(text);
  },

  send() {
    this.sendText(this.data.draft);
  },

  sendText(raw) {
    const text = String(raw || "").trim();
    if (!text) return;
    this.push({ from: "me", text: text });
    this.setData({ draft: "", showQuick: false });
    this.replyFor(text);
  },

  replyFor(text) {
    const that = this;
    if (this.timer) clearTimeout(this.timer);
    this.setData({ typing: true, anchor: "typing" });
    this.timer = setTimeout(function () {
      that.setData({ typing: false });
      that.push({ from: "cs", text: answerOf(text) });
    }, 720);
  },

  noop() {},
});