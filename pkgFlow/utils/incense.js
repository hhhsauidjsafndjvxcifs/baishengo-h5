// 香品选项：与福树等级绑定，一次只能选一炷
const LIST = [
  {
    id: "basic",
    name: "基础香",
    lv: 1,
    desc: "一炷清香，诚意不减",
    art: "/pkgFlow/images/incense/i1.webp",
    burn: "/pkgFlow/images/incense/burn1.webp",
  },
  {
    id: "medium",
    name: "中等香",
    lv: 5,
    desc: "香气更沉，心愿更长",
    art: "/pkgFlow/images/incense/i2.webp",
    burn: "/pkgFlow/images/incense/burn2.webp",
  },
  {
    id: "top",
    name: "高级香",
    lv: 10,
    desc: "上好香材，郑重敬上",
    art: "/pkgFlow/images/incense/i3.webp",
    burn: "/pkgFlow/images/incense/burn3.webp",
  },
];

function listFor(level, chosenId) {
  return LIST.map(function (item) {
    const locked = level < item.lv;
    return Object.assign({}, item, {
      locked: locked,
      selected: !locked && item.id === chosenId,
      stateText: locked ? "Lv." + item.lv + " 解锁" : item.desc,
    });
  });
}

function find(id) {
  return LIST.filter(function (item) {
    return item.id === id;
  })[0];
}

function nameOf(id) {
  const item = find(id);
  return item ? item.name : "";
}

module.exports = { LIST: LIST, listFor: listFor, find: find, nameOf: nameOf };
