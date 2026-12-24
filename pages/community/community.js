const store = require("../../utils/store.js");
const themeUtil = require("../../utils/theme.js");

const AVATARS = [
  "/images/community/avatars/a1.webp",
  "/images/community/avatars/a2.webp",
  "/images/community/avatars/a3.webp",
  "/images/community/avatars/a4.webp",
  "/images/community/avatars/a5.webp",
  "/images/community/avatars/a6.webp",
  "/images/community/avatars/a7.webp",
  "/images/community/avatars/a8.webp",
  "/images/community/avatars/a9.webp",
  "/images/community/avatars/a10.webp",
  "/images/community/avatars/a11.webp",
  "/images/community/avatars/a12.webp",
];

function avatarFor(name) {
  const s = String(name || "福主");
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 100000;
  return AVATARS[h % AVATARS.length];
}

const SEED = [
  { id: 1, author: "阿榕", regionName: "潮汕", text: "加班到九点，桌上那杯茶已经凉了。今天没赶上回家拜老爷，就在小程序里替家里添了一炷香。看到回传照片的时候，工位窗外的灯还亮着，心里倒慢慢静下来了。", images: ["/images/community/c01.webp"], video: "", likes: 26, liked: false, avatar: AVATARS[0], ts: Date.now() - 3600e3 },
  { id: 2, author: "小满", regionName: "闽南", text: "周末回家，妈妈一早就把供桌擦干净了。红桃粿、发糕、三杯清茶摆好，我负责点香。她说拜老爷不用铺张，心意到了就好。", images: ["/images/community/c02.webp"], video: "", likes: 18, liked: false, avatar: AVATARS[9], ts: Date.now() - 26 * 3600e3 },
  { id: 3, author: "山间", regionName: "巴蜀", text: "出门上班前在阳台点了三炷香，楼下早点摊刚开火。烟和豆浆的热气一起飘上来，突然觉得今天应该会顺利一点。", images: ["/images/community/c03.webp"], video: "", likes: 41, liked: false, avatar: AVATARS[6], ts: Date.now() - 3 * 86400e3 },
  { id: 4, author: "阿冰", regionName: "潮汕", text: "加班到十点，本来想周末去开元寺，结果又排了班。回酒店路上打开小程序，把心愿写下来，选了一次代祈福。流程很慢，不会催你，看到进度更新时，还是有点想家。", images: [], video: "", likes: 9, liked: false, avatar: AVATARS[2], ts: Date.now() - 2 * 3600e3 },
  { id: 5, author: "南音", regionName: "闽南", text: "在外地待了三年，天后宫只在小时候去过。前几天用小程序给家里报了平安，隔天收到上香回传。明明隔着几百公里，还是觉得被照顾到了。", images: [], video: "", likes: 33, liked: false, avatar: AVATARS[7], ts: Date.now() - 5 * 3600e3 },
  { id: 6, author: "阿贤", regionName: "潮汕", text: "奶奶腿脚不方便，以前总催我去庙里。现在我在小程序里替她写心愿、选供品，再把回传记录拿给她看。她戴着老花镜一张张翻，比我说什么都高兴。", images: [], video: "", likes: 57, liked: false, avatar: AVATARS[1], ts: Date.now() - 9 * 3600e3 },
  { id: 7, author: "木阶", regionName: "巴蜀", text: "工位搬到靠窗以后，把去年求的平安符挂在了显示器旁边。赶方案卡住的时候抬头看一眼，提醒自己别急，先把眼前这一步做完。", images: ["/images/community/c04.webp"], video: "", likes: 22, liked: false, avatar: AVATARS[4], ts: Date.now() - 1 * 86400e3 },
  { id: 8, author: "阿岚", regionName: "闽南", text: "这次回家，奶奶照旧每周擦一遍供桌。我帮她换了新的供花，顺手拍了两张。旧瓷盘里的香灰、桌角的老花镜，比任何滤镜都好看。", images: ["/images/community/c05.webp", "/images/community/c06.webp"], video: "", likes: 15, liked: false, avatar: AVATARS[11], ts: Date.now() - 2 * 86400e3 },
  { id: 9, author: "阿正", regionName: "岭南", text: "以前拜完就忘，现在每次祈福都会留在记录里。昨晚翻到三个月前写的那句「希望爸爸少抽点烟」，居然真做到了。", images: [], video: "", likes: 12, liked: false, avatar: AVATARS[8], ts: Date.now() - 3 * 86400e3 },
  { id: 10, author: "青苔", regionName: "江南", text: "喜欢每天打开看一眼黄历。宜忌不一定都照着做，但那种被人轻声提醒一句「今天慢一点」的感觉很好。", images: [], video: "", likes: 38, liked: false, avatar: AVATARS[3], ts: Date.now() - 4 * 86400e3 },
  { id: 11, author: "阿榕", regionName: "潮汕", text: "晚上收工路过老街，铺子门口已经在拜老爷。没进去打扰，只在路边拍了一张灯和香。小时候觉得这套流程很长，现在反而觉得踏实。", images: ["/images/community/c07.webp"], video: "", likes: 7, liked: false, avatar: AVATARS[0], ts: Date.now() - 5 * 86400e3 },
  { id: 12, author: "小禾", regionName: "巴蜀", text: "带妈妈去还愿，回程的车上她一直念叨我小时候。晚上把这段写进祈福记录，怕以后忘了。", images: [], video: "", likes: 46, liked: false, avatar: AVATARS[5], ts: Date.now() - 6 * 86400e3 }
];

const DISLIKE_BASE = {
  1: 1,
  3: 2,
  6: 1,
  8: 1,
};

const COMMENT_SEED = {
  1: [
    { author: "小满", avatar: AVATARS[9], text: "工位那盏灯我也有印象，辛苦了。", ts: Date.now() - 1800e3 },
    { author: "阿冰", avatar: AVATARS[2], text: "看到回传照片那一下，真的会安心。", ts: Date.now() - 1200e3 },
  ],
  3: [
    { author: "青苔", avatar: AVATARS[3], text: "烟和豆浆的热气，这个画面好具体。", ts: Date.now() - 2 * 86400e3 },
  ],
  6: [
    { author: "阿榕", avatar: AVATARS[0], text: "奶奶翻记录那段，看得我想回家。", ts: Date.now() - 7 * 3600e3 },
  ],
  8: [
    { author: "南音", avatar: AVATARS[7], text: "旧瓷盘和香灰，确实比滤镜好看。", ts: Date.now() - 40 * 3600e3 },
  ],
  11: [
    { author: "木阶", avatar: AVATARS[4], text: "老街的灯和香，拍得很安静。", ts: Date.now() - 4 * 86400e3 },
  ],
};

function commentsFor(id, storedMap) {
  const stored = storedMap || store.get("postComments") || {};
  const seed = COMMENT_SEED[id] || [];
  return seed.concat(stored[id] || []);
}

function decorateComment(c) {
  return Object.assign({}, c, {
    id: c.id || (String(c.author || "福主") + "-" + c.ts),
    avatar: c.avatar || avatarFor(c.author),
    timeText: timeText(c.ts),
  });
}

function timeText(ts) {
  const diff = Date.now() - ts;
  if (diff < 3600e3) return Math.max(1, Math.floor(diff / 60e3)) + " 分钟前";
  if (diff < 86400e3) return Math.floor(diff / 3600e3) + " 小时前";
  if (diff < 7 * 86400e3) return Math.floor(diff / 86400e3) + " 天前";
  return new Date(ts).toLocaleDateString();
}

Page({
  data: {
    theme: {},
    regionName: "",
    posts: [],
    postFilter: "全部",
    searchOpen: false,
    searchQuery: "",
    showCompose: false,
    draft: { text: "", images: [], video: "", poster: "" },
    canPost: false,
    name: "福主001",
    showComments: false,
    commentPost: { id: 0, author: "", text: "" },
    commentList: [],
    commentText: "",
  },

  onShow() {
    const region = themeUtil.getRegion();
    const theme = themeUtil.themeOf(region);
    this.setData({
      theme: theme,
      regionName: region.name,
      name: store.get("profileName") || "福主001",
    });
    themeUtil.applyPageChrome(theme);
    this.loadPosts();
  },

  loadPosts() {
    const all = this.buildAll();
    this.allPosts = all;
    this.applyView(this.data.postFilter, all);
  },

  buildAll() {
    const stored = store.get("posts") || [];
    const reactions = store.get("postReactions") || {};
    const storedComments = store.get("postComments") || {};
    return stored.concat(SEED).map(function (p) {
      const r = reactions[p.id] || {};
      const comments = commentsFor(p.id, storedComments);
      return Object.assign({}, p, {
        timeText: timeText(p.ts),
        type: p.video ? "视频" : "图文",
        avatar: p.avatar || avatarFor(p.author),
        likes: r.likes !== undefined ? r.likes : (p.likes || 0),
        dislikes: r.dislikes !== undefined
          ? r.dislikes
          : (p.dislikes !== undefined ? p.dislikes : (DISLIKE_BASE[p.id] || 0)),
        liked: !!r.liked,
        disliked: !!r.disliked,
        commentCount: comments.length,
      });
    }).sort(function (a, b) {
      return b.ts - a.ts;
    });
  },

  applyView(type, all) {
    const base = all || this.allPosts || [];
    const q = String(this.data.searchQuery || "").trim().toLowerCase();
    let list = base;
    if (type !== "全部") {
      list = list.filter(function (p) {
        return p.type === type;
      });
    }
    if (q) {
      list = list.filter(function (p) {
        return [p.author, p.regionName, p.text].join(" ").toLowerCase().indexOf(q) >= 0;
      });
    }
    this.setData({ postFilter: type, posts: list });
  },

  filterPost(e) {
    this.applyView(e.currentTarget.dataset.type, this.allPosts);
  },

  toggleSearch() {
    if (this.data.searchOpen) {
      this.setData({ searchOpen: false, searchQuery: "" });
      this.applyView(this.data.postFilter, this.allPosts);
      return;
    }
    this.setData({ searchOpen: true });
  },

  onSearchInput(e) {
    const q = (e.detail && e.detail.value) || "";
    this.setData({ searchQuery: q });
    this.applyView(this.data.postFilter, this.allPosts);
  },

  clearSearch() {
    this.setData({ searchQuery: "" });
    this.applyView(this.data.postFilter, this.allPosts);
  },

  onSearchConfirm() {
    if (wx.hideKeyboard) wx.hideKeyboard();
  },

  openPostImages(e) {
    const post = this.data.posts[Number(e.currentTarget.dataset.post)];
    if (!post || !post.images || !post.images.length) return;
    wx.previewImage({ current: post.images[0], urls: post.images });
  },

  openCompose() {
    this.setData({ showCompose: true });
  },

  closeCompose() {
    this.setData({ showCompose: false });
  },

  noop() {},

  onPostInput(e) {
    const text = e.detail.value;
    this.setData({ "draft.text": text });
    this.checkDraft(text, this.data.draft.images, this.data.draft.video);
  },

  checkDraft(text, images, video) {
    const t = text === undefined ? this.data.draft.text : text;
    const imgs = images === undefined ? this.data.draft.images : images;
    const vid = video === undefined ? this.data.draft.video : video;
    this.setData({ canPost: !!(t.trim() || imgs.length || vid) });
  },

  saveTemp(path) {
    try {
      const fs = wx.getFileSystemManager();
      return fs.saveFileSync(path);
    } catch (e) {
      return path;
    }
  },

  pickImage() {
    const left = 9 - this.data.draft.images.length;
    if (left <= 0) {
      wx.showToast({ title: "最多 9 张图", icon: "none" });
      return;
    }
    wx.chooseMedia({
      count: left,
      mediaType: ["image"],
      sizeType: ["compressed"],
      sourceType: ["album"],
      success: (res) => {
        const paths = res.tempFiles.map((f) => f.tempFilePath);
        const images = this.data.draft.images.concat(paths);
        this.setData({ "draft.images": images });
        this.checkDraft(undefined, images, undefined);
      },
    });
  },

  takePhoto() {
    if (this.data.draft.images.length >= 9) {
      wx.showToast({ title: "最多 9 张图", icon: "none" });
      return;
    }
    wx.chooseMedia({
      count: 1,
      mediaType: ["image"],
      sizeType: ["compressed"],
      sourceType: ["camera"],
      camera: "back",
      success: (res) => {
        const path = res.tempFiles[0].tempFilePath;
        const images = this.data.draft.images.concat([path]);
        this.setData({ "draft.images": images });
        this.checkDraft(undefined, images, undefined);
        wx.previewImage({ current: path, urls: images });
      },
    });
  },

  pickVideo() {
    wx.chooseMedia({
      count: 1,
      mediaType: ["video"],
      sourceType: ["album", "camera"],
      maxDuration: 60,
      camera: "back",
      success: (res) => {
        const f = res.tempFiles[0];
        this.setData({
          "draft.video": f.tempFilePath,
          "draft.poster": f.thumbTempFilePath || "",
          "draft.images": [],
        });
        this.checkDraft(undefined, [], f.tempFilePath);
      },
    });
  },

  previewImage(e) {
    const idx = Number(e.currentTarget.dataset.index);
    wx.previewImage({ current: this.data.draft.images[idx], urls: this.data.draft.images });
  },

  removeImage(e) {
    const idx = Number(e.currentTarget.dataset.index);
    const images = this.data.draft.images.filter(function (x, i) {
      return i !== idx;
    });
    this.setData({ "draft.images": images });
    this.checkDraft(undefined, images, undefined);
  },

  removeVideo() {
    this.setData({ "draft.video": "", "draft.poster": "" });
    this.checkDraft(undefined, undefined, "");
  },

  publishPost() {
    if (!this.data.canPost) {
      wx.showToast({ title: "写点什么或选张图吧", icon: "none" });
      return;
    }
    const draft = this.data.draft;
    const posts = store.get("posts") || [];
    posts.unshift({
      id: Date.now(),
      author: this.data.name || "福主001",
      avatar: avatarFor(this.data.name || "福主001"),
      regionName: this.data.regionName,
      text: (draft.text || "").trim(),
      images: draft.images.map((p) => this.saveTemp(p)),
      video: draft.video ? this.saveTemp(draft.video) : "",
      poster: draft.poster ? this.saveTemp(draft.poster) : "",
      likes: 0,
      liked: false,
      dislikes: 0,
      disliked: false,
      ts: Date.now(),
    });
    store.set("posts", posts.slice(0, 30));
    this.setData({
      showCompose: false,
      draft: { text: "", images: [], video: "", poster: "" },
      canPost: false,
      postFilter: "全部",
      searchOpen: false,
      searchQuery: "",
    });
    this.loadPosts();
    wx.showToast({ title: "已发布", icon: "none" });
  },

  findPost(id) {
    const list = this.allPosts || [];
    for (let i = 0; i < list.length; i++) {
      if (Number(list[i].id) === id) return list[i];
    }
    return null;
  },

  commitReaction(id, patch) {
    this.allPosts = (this.allPosts || []).map(function (p) {
      return Number(p.id) === id ? Object.assign({}, p, patch) : p;
    });
    const view = (this.data.posts || []).map(function (p) {
      return Number(p.id) === id ? Object.assign({}, p, patch) : p;
    });
    this.setData({ posts: view });
    const reactions = store.get("postReactions") || {};
    reactions[id] = patch;
    store.set("postReactions", reactions);
    const mine = (store.get("posts") || []).map(function (p) {
      return Number(p.id) === id ? Object.assign({}, p, patch) : p;
    });
    store.set("posts", mine);
  },

  toggleLike(e) {
    const id = Number(e.currentTarget.dataset.id);
    const post = this.findPost(id);
    if (!post) return;
    const liked = !post.liked;
    let likes = Math.max(0, (post.likes || 0) + (liked ? 1 : -1));
    let dislikes = post.dislikes || 0;
    let disliked = !!post.disliked;
    if (liked && disliked) {
      dislikes = Math.max(0, dislikes - 1);
      disliked = false;
    }
    this.commitReaction(id, { liked: liked, disliked: disliked, likes: likes, dislikes: dislikes });
  },

  toggleDislike(e) {
    const id = Number(e.currentTarget.dataset.id);
    const post = this.findPost(id);
    if (!post) return;
    const disliked = !post.disliked;
    let dislikes = Math.max(0, (post.dislikes || 0) + (disliked ? 1 : -1));
    let likes = post.likes || 0;
    let liked = !!post.liked;
    if (disliked && liked) {
      likes = Math.max(0, likes - 1);
      liked = false;
    }
    this.commitReaction(id, { liked: liked, disliked: disliked, likes: likes, dislikes: dislikes });
  },

  openComments(e) {
    const id = Number(e.currentTarget.dataset.id);
    const post = this.findPost(id);
    if (!post) return;
    const list = commentsFor(id).map(decorateComment).sort(function (a, b) {
      return a.ts - b.ts;
    });
    this.setData({
      showComments: true,
      commentPost: { id: id, author: post.author, text: (post.text || "").slice(0, 46) },
      commentList: list,
      commentText: "",
    });
  },

  closeComments() {
    this.setData({ showComments: false, commentText: "" });
  },

  onCommentInput(e) {
    this.setData({ commentText: (e.detail && e.detail.value) || "" });
  },

  sendComment() {
    const text = String(this.data.commentText || "").trim();
    if (!text) {
      wx.showToast({ title: "先写一句再发送", icon: "none" });
      return;
    }
    const post = this.data.commentPost || {};
    const id = Number(post.id);
    if (!id) return;
    const name = this.data.name || "福主001";
    const comment = { author: name, avatar: avatarFor(name), text: text.slice(0, 80), ts: Date.now() };
    const stored = store.get("postComments") || {};
    stored[id] = (stored[id] || []).concat([comment]);
    store.set("postComments", stored);
    const list = commentsFor(id).map(decorateComment).sort(function (a, b) {
      return a.ts - b.ts;
    });
    const patch = { commentCount: list.length };
    this.allPosts = (this.allPosts || []).map(function (p) {
      return Number(p.id) === id ? Object.assign({}, p, patch) : p;
    });
    const view = (this.data.posts || []).map(function (p) {
      return Number(p.id) === id ? Object.assign({}, p, patch) : p;
    });
    this.setData({ posts: view, commentList: list, commentText: "" });
  },

  onShareAppMessage() {
    return { title: "拜神GO · 拜神社区", path: "/pages/community/community" };
  },
});
