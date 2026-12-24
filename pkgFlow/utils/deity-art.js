// 低信息量神仙插图（42 张）：360×480 透明 WebP
// 用于「选择你的祈愿路径」按事择神、「确认寺观及神明」、「寺观详情-殿内神明」与文化偏好
// 说明：2026-12 图床旧短链整体失效，这批图已重新上传，勿再回退旧地址
const ART = {
  "释迦牟尼佛": "/pkgFlow/images/art/a01.webp",
  "观音菩萨": "/pkgFlow/images/art/a02.webp",
  "韦驮菩萨": "/pkgFlow/images/art/a03.webp",
  "地藏菩萨": "/pkgFlow/images/art/a04.webp",
  "玉皇大帝": "/pkgFlow/images/art/a05.webp",
  "太上老君": "/pkgFlow/images/art/a06.webp",
  "元始天尊": "/pkgFlow/images/art/a07.webp",
  "灵宝天尊": "/pkgFlow/images/art/a08.webp",
  "真武大帝": "/pkgFlow/images/art/a09.webp",
  "文昌帝君": "/pkgFlow/images/art/a10.webp",
  "魁星": "/pkgFlow/images/art/a11.webp",
  "吕洞宾": "/pkgFlow/images/art/a12.webp",
  "财神爷": "/pkgFlow/images/art/a13.webp",
  "月老": "/pkgFlow/images/art/a14.webp",
  "关圣帝君": "/pkgFlow/images/art/a15.webp",
  "王灵官": "/pkgFlow/images/art/a16.webp",
  "斗姆元君": "/pkgFlow/images/art/a17.webp",
  "张天师": "/pkgFlow/images/art/a18.webp",
  "丘处机": "/pkgFlow/images/art/a19.webp",
  "东岳大帝": "/pkgFlow/images/art/a20.webp",
  "阿弥陀佛": "/pkgFlow/images/art/a21.webp",
  "药师佛": "/pkgFlow/images/art/a22.webp",
  "弥勒佛": "/pkgFlow/images/art/a23.webp",
  "文殊菩萨": "/pkgFlow/images/art/a24.webp",
  "普贤菩萨": "/pkgFlow/images/art/a25.webp",
  "六祖慧能": "/pkgFlow/images/art/a26.webp",
  "清水祖师": "/pkgFlow/images/art/a27.webp",
  "三平祖师": "/pkgFlow/images/art/a28.webp",
  "妈祖": "/pkgFlow/images/art/a29.webp",
  "安济圣王": "/pkgFlow/images/art/a30.webp",
  "城隍爷": "/pkgFlow/images/art/a31.webp",
  "土地公": "/pkgFlow/images/art/a32.webp",
  "三山国王": "/pkgFlow/images/art/a33.webp",
  "保生大帝": "/pkgFlow/images/art/a34.webp",
  "广泽尊王": "/pkgFlow/images/art/a35.webp",
  "陈靖姑": "/pkgFlow/images/art/a36.webp",
  "注生娘娘": "/pkgFlow/images/art/a37.webp",
  "虎爷": "/pkgFlow/images/art/a38.webp",
  "南岳圣帝": "/pkgFlow/images/art/a39.webp",
  "祝融": "/pkgFlow/images/art/a40.webp",
  "李冰": "/pkgFlow/images/art/a41.webp",
  "伏羲": "/pkgFlow/images/art/a42.webp",
};

// 寺观专属插图：同一位神明在不同寺观造型差异明显时，按「寺观|神明」覆盖上面的通用图。
// 这批只画素像，不带神龛；这几处在敬香页也不再叠 shrine-art 的神龛合成图。
// 2026-12 换成「寺观神像差异化·高信息量」版：480px 宽透明 WebP，保留宝冠、璎珞、
// 衣纹与法器细节；低信息量版不入包，留作对照实验素材。
const TEMPLE_ART = {
  "张掖大佛寺|释迦牟尼佛": "/pkgFlow/images/temple/t01.webp",
  "正定隆兴寺|观音菩萨": "/pkgFlow/images/temple/t02.webp",
  "承德普宁寺|观音菩萨": "/pkgFlow/images/temple/t03.webp",
  "普陀山普济寺|观音菩萨": "/pkgFlow/images/temple/t04.webp",
  "普陀山法雨寺|观音菩萨": "/pkgFlow/images/temple/t05.webp",
  "北京雍和宫|弥勒佛": "/pkgFlow/images/temple/t06.webp",
  "五台山显通寺|文殊菩萨": "/pkgFlow/images/temple/t07.webp",
  "五台山菩萨顶|文殊菩萨": "/pkgFlow/images/temple/t08.webp",
  "大同华严寺|文殊菩萨": "/pkgFlow/images/temple/t09.webp",
  "杭州灵隐寺|韦驮菩萨": "/pkgFlow/images/temple/t10.webp",
  "武当山紫霄宫|真武大帝": "/pkgFlow/images/temple/t11.webp",
  "武当山太和宫|真武大帝": "/pkgFlow/images/temple/t12.webp",
  "揭西霖田祖庙|三山国王": "/pkgFlow/images/temple/t13.webp",
  "梅州泮坑公王庙|三山国王": "/pkgFlow/images/temple/t14.webp",
  "岳阳吕仙祠|吕洞宾": "/pkgFlow/images/temple/t15.webp",
};

function templeKey(name, temple) {
  if (!name || !temple) return "";
  return temple + "|" + name;
}

// temple 可省略：省略时返回通用图
function imgOf(name, temple) {
  const key = templeKey(name, temple);
  if (key && TEMPLE_ART[key]) return TEMPLE_ART[key];
  return ART[name] || "";
}

// 该寺观是否有专属插图（敬香页据此跳过神龛合成）
function hasTempleArt(name, temple) {
  const key = templeKey(name, temple);
  return !!(key && TEMPLE_ART[key]);
}

module.exports = { ART, TEMPLE_ART, imgOf, hasTempleArt };