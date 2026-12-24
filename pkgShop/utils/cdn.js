// 商品图映射已集中到主包 utils/shop-catalog.js，这里只做转发
const catalog = require("../../utils/shop-catalog.js");
module.exports = { PRODUCTS: catalog.IMAGES, product: catalog.productImg };
