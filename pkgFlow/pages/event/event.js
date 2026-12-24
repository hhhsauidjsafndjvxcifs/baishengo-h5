const store = require("../../../utils/store.js");
const data = require("../../../utils/data.js");
const themeUtil = require("../../../utils/theme.js");
const templeProfile = require("../../utils/temple-profile.js");
const eventDetail = require("../../utils/event-detail.js");

const KEY = "eventBookings"; // 对应 utils/store.js 的 bsgo_event_bookings
const WEEK = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];

function pad(n) {
  return n < 10 ? "0" + n : "" + n;
}

function nextDays(count) {
  const out = [];
  const now = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    out.push({
      key: d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()),
      label: i === 0 ? "今天" : i === 1 ? "明天" : WEEK[d.getDay()],
      sub: d.getMonth() + 1 + "/" + d.getDate(),
      month: d.getMonth() + 1,
      day: d.getDate(),
    });
  }
  return out;
}

function findTemple(name) {
  const regions = data.regions || [];
  for (let i = 0; i < regions.length; i++) {
    const list = regions[i].temples || [];
    for (let j = 0; j < list.length; j++) {
      if (list[j].name === name) return list[j];
    }
  }
  return null;
}

Page({
  data: {
    theme: {},
    ready: false,
    ev: null,
    dates: [],
    slots: [],
    peopleOptions: [1, 2, 3],
    dateIdx: 0,
    slotIdx: 0,
    people: 1,
    name: "",
    booked: null,
  },

  onShow() {
    const theme = themeUtil.themeOf();
    this.setData({ theme: theme });
    themeUtil.applyPageChrome(theme);
  },

  onLoad(query) {
    const templeName = query && query.temple ? decodeURIComponent(query.temple) : "";
    const title = query && query.title ? decodeURIComponent(query.title) : "";
    const temple = templeName ? findTemple(templeName) : null;
    if (!temple) {
      wx.showToast({ title: "没有找到这场活动", icon: "none" });
      return;
    }
    const events = templeProfile.profileFor(temple).events || [];
    const hit =
      events.filter(function (e) {
        return e.title === title;
      })[0] || events[0];
    if (!hit) {
      wx.showToast({ title: "没有找到这场活动", icon: "none" });
      return;
    }
    const detail = eventDetail.detailOf(hit, temple);
    const booked = this.lookupBooking(temple.name, hit.title);
    this.setData({
      ready: true,
      ev: detail,
      dates: nextDays(7),
      slots: detail.slots,
      name: store.get("profileName") || "",
      booked: booked,
    });
    wx.setNavigationBarTitle({ title: "活动详情" });
  },

  lookupBooking(temple, title) {
    const list = store.get(KEY) || [];
    const hit = list.filter(function (b) {
      return b.temple === temple && b.title === title;
    })[0];
    return hit || null;
  },

  pickDate(e) {
    this.setData({ dateIdx: Number(e.currentTarget.dataset.index) || 0 });
  },

  pickSlot(e) {
    this.setData({ slotIdx: Number(e.currentTarget.dataset.index) || 0 });
  },

  pickPeople(e) {
    this.setData({ people: Number(e.currentTarget.dataset.value) || 1 });
  },

  onName(e) {
    this.setData({ name: e.detail.value });
  },

  submit() {
    if (!this.data.ready) return;
    const name = (this.data.name || "").trim();
    if (!name) {
      wx.showToast({ title: "请填写预约人姓名", icon: "none" });
      return;
    }
    const day = this.data.dates[this.data.dateIdx];
    const slot = this.data.slots[this.data.slotIdx];
    const now = new Date();
    const no =
      "EV" +
      pad(now.getMonth() + 1) +
      pad(now.getDate()) +
      Math.floor(Math.random() * 900 + 100);
    const record = {
      no: no,
      temple: this.data.ev.temple,
      title: this.data.ev.title,
      date: day.key,
      dateText: day.sub + " " + day.label,
      slot: slot,
      people: this.data.people,
      name: name,
      createdAt: now.getTime(),
    };
    const list = store.get(KEY) || [];
    const rest = list.filter(function (b) {
      return !(b.temple === record.temple && b.title === record.title);
    });
    rest.push(record);
    store.set(KEY, rest);
    store.set("profileName", name);
    this.setData({ booked: record });
    wx.showToast({ title: "预约成功", icon: "success" });
  },

  cancel() {
    const b = this.data.booked;
    if (!b) return;
    const list = store.get(KEY) || [];
    store.set(
      KEY,
      list.filter(function (x) {
        return x.no !== b.no;
      })
    );
    this.setData({ booked: null });
    wx.showToast({ title: "已取消预约", icon: "none" });
  },

  callTemple() {
    wx.showToast({ title: "原型演示：正式上线后可直接拨打寺观电话", icon: "none" });
  },
});