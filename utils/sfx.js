// 交互动效音效（短音，本地文件，不影响背景音乐）
const FILES = {
  water: "/assets/sfx/sfx_water.m4a",
  bell: "/assets/sfx/sfx_bell.m4a",
  tap: "/assets/sfx/sfx_tap.m4a",
};

let ctx = null;

function play(key) {
  const file = FILES[key];
  if (!file) return;
  try {
    if (!ctx) {
      ctx = wx.createInnerAudioContext();
      ctx.obeyMuteSwitch = true;
      ctx.volume = 0.55;
    }
    ctx.stop();
    ctx.src = file;
    ctx.play();
  } catch (e) {}
}

module.exports = { play: play, FILES: FILES };
