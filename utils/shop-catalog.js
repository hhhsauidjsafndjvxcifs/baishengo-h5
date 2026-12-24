// 拜神GO · 文创商品目录（主包，供商城与寺观详情共用）
// 数据只有这一份，pkgShop/utils 下的旧文件已改为转发到这里。
const PRODUCTS = [{"i":1,"n":"「好事发生」祈愿手串","s":"温润木珠 · 手作编织","p":68,"c":"手串","a":"beads","k":"#f2dcbf"},{"i":2,"n":"「平安喜乐」随身福袋","s":"织锦刺绣 · 把祝福带在身边","p":29,"c":"符与福袋","a":"pouch","k":"#f5c9c7"},{"i":3,"n":"「日日是好日」香插","s":"陶瓷小物 · 日常的一点仪式感","p":48,"c":"香与器物","a":"incense","k":"#d8e7d8"},{"i":4,"n":"「福气满满」帆布袋","s":"棉麻质感 · 装下生活的小美好","p":39,"c":"日常小物","a":"daily","k":"#eadcbf"},{"i":5,"n":"「岁岁平安」祈愿符","s":"织锦文化挂饰 · 不宣称功效","p":19,"c":"符与福袋","a":"pouch","k":"#efd0bb"},{"i":6,"n":"「金榜题名」文运符","s":"文昌主题刺绣 · 勤学的好寓意","p":22,"c":"符与福袋","a":"pouch","k":"#d8e4d9"},{"i":7,"n":"「所愿皆安」平安挂坠","s":"温润陶瓷 · 可调节挂绳","p":38,"c":"挂坠","a":"pendant","k":"#d5e5d8"},{"i":8,"n":"「莲心」莲花挂坠","s":"莲纹陶瓷 · 日常小小心意","p":46,"c":"挂坠","a":"pendant","k":"#e7d7d3"},{"i":9,"n":"「云来」如意钥匙挂件","s":"软胶云纹 · 好运随行","p":25,"c":"挂坠","a":"pendant","k":"#e4e0cd"},{"i":10,"n":"「一城一愿」寺观明信片","s":"地方建筑插画 · 6张套装","p":18,"c":"明信片","a":"card","k":"#e6d4b6"},{"i":11,"n":"「神明的祝福」插画明信片","s":"原创民俗插画 · 8张套装","p":28,"c":"明信片","a":"card","k":"#e5c8c7"},{"i":12,"n":"「四时好日」节气明信片","s":"月白与竹青 · 12张套装","p":32,"c":"明信片","a":"card","k":"#d7e2ce"},{"i":13,"n":"「小玉皇」福气公仔","s":"拜神GO原创IP · 软萌陪伴","p":79,"c":"原创IP","a":"ip","k":"#f1dba9"},{"i":14,"n":"「小虎爷」守护公仔","s":"拜神GO原创IP · 小小的勇气","p":69,"c":"原创IP","a":"ip","k":"#ead2b3"},{"i":15,"n":"「阿妈保庇」妈祖公仔","s":"拜神GO原创IP · 惦记你的平安","p":89,"c":"原创IP","a":"ip","k":"#d0dfeb"},{"i":16,"n":"「见喜」IP徽章套装","s":"一组珐琅徽章 · 别在好日子里","p":35,"c":"原创IP","a":"ip","k":"#ecd6bb"},{"i":17,"n":"「一页心安」金属书签","s":"云纹镂空 · 与书香相伴","p":26,"c":"日常小物","a":"daily","k":"#d4dfd2"},{"i":18,"n":"「心愿有回响」手账本","s":"空白与点阵 · 留住认真许下的愿","p":39,"c":"日常小物","a":"daily","k":"#e3d4c0"},{"i":19,"n":"「竹间风」线香礼盒","s":"日常香氛 · 使用时注意通风","p":58,"c":"香与器物","a":"incense","k":"#d9e0ca"},{"i":20,"n":"「花开见喜」陶瓷杯","s":"手绘莲纹 · 盛一杯日常温暖","p":49,"c":"香与器物","a":"incense","k":"#e3d0c6"},{"i":21,"n":"「同心」红绳手串","s":"手作编结 · 把牵挂戴在腕间","p":36,"c":"手串","a":"beads","k":"#edd1c7"},{"i":22,"n":"「清风」竹青手串","s":"清透配色 · 轻轻陪伴每一天","p":52,"c":"手串","a":"beads","k":"#d2e1d2"},{"i":23,"n":"「家乡有福」文化贴纸","s":"地方纹样与民俗IP · 4张套装","p":15,"c":"原创IP","a":"ip","k":"#ead9b8"},{"i":24,"n":"「念念平安」随身符袋","s":"棉麻收纳 · 装一份好心意","p":32,"c":"符与福袋","a":"pouch","k":"#e6d1d5"}];

// 商品图：480×480 WebP，随 pkgShop 分包发布；主包只存路径映射
const IMAGES = {
  p001: "/pkgShop/images/products/p001.webp",
  p002: "/pkgShop/images/products/p002.webp",
  p003: "/pkgShop/images/products/p003.webp",
  p004: "/pkgShop/images/products/p004.webp",
  p005: "/pkgShop/images/products/p005.webp",
  p006: "/pkgShop/images/products/p006.webp",
  p007: "/pkgShop/images/products/p007.webp",
  p008: "/pkgShop/images/products/p008.webp",
  p009: "/pkgShop/images/products/p009.webp",
  p010: "/pkgShop/images/products/p010.webp",
  p011: "/pkgShop/images/products/p011.webp",
  p012: "/pkgShop/images/products/p012.webp",
  p013: "/pkgShop/images/products/p013.webp",
  p014: "/pkgShop/images/products/p014.webp",
  p015: "/pkgShop/images/products/p015.webp",
  p016: "/pkgShop/images/products/p016.webp",
  p017: "/pkgShop/images/products/p017.webp",
  p018: "/pkgShop/images/products/p018.webp",
  p019: "/pkgShop/images/products/p019.webp",
  p020: "/pkgShop/images/products/p020.webp",
  p021: "/pkgShop/images/products/p021.webp",
  p022: "/pkgShop/images/products/p022.webp",
  p023: "/pkgShop/images/products/p023.webp",
  p024: "/pkgShop/images/products/p024.webp",
};

function productImg(id) {
  const key = "p" + ("000" + String(id)).slice(-3);
  return IMAGES[key] || "";
}

module.exports = { PRODUCTS: PRODUCTS, IMAGES: IMAGES, productImg: productImg };
