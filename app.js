(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };

  // runtime/h.js
  var require_h = __commonJS({
    "runtime/h.js"(exports, module) {
      function esc(v) {
        return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
      }
      function TX(v) {
        return esc(v);
      }
      var BOOL_ATTRS = /* @__PURE__ */ new Set([
        "checked",
        "disabled",
        "selected",
        "readonly",
        "required",
        "autoplay",
        "controls",
        "loop",
        "muted",
        "playsinline",
        "inline"
      ]);
      function asset(p) {
        if (p == null) return "";
        let s = String(p);
        if (/^(https?:|data:|blob:|wxfile:|cloud:)/.test(s)) return s;
        if (s.charAt(0) === "/") s = s.slice(1);
        return s;
      }
      function E(tag, props, children) {
        props = props || {};
        let t = String(tag || "view").toLowerCase();
        const map = {
          view: "div",
          text: "span",
          image: "img",
          "scroll-view": "div",
          block: "div",
          "movable-view": "div",
          "movable-area": "div",
          "cover-view": "div",
          "cover-image": "img",
          "navigator": "a"
        };
        let cls = [];
        let style = "";
        let extra = "";
        const mode = props.mode;
        if (t === "block") t = "div";
        t = map[t] || t;
        const skip = /* @__PURE__ */ new Set([
          "mode",
          "scroll-x",
          "scroll-y",
          "scroll-into-view",
          "scroll-with-animation",
          "show-scrollbar",
          "enhanced",
          "scroll-anchoring"
        ]);
        for (let k in props) {
          if (k === "children") continue;
          let v = props[k];
          if (skip.has(k)) {
            if (k === "scroll-x" && v !== false && v != null) cls.push("sv-x");
            if (k === "scroll-y" && v !== false && v != null) cls.push("sv-y");
            if (k === "scroll-into-view" && v) extra += ' data-into="' + esc(v) + '"';
            continue;
          }
          if (k === "class") {
            if (v) cls.push(String(v));
            continue;
          }
          if (k === "style") {
            if (v) style += String(v);
            continue;
          }
          if (k === "value" && t === "textarea") continue;
          if (k === "src") {
            extra += ' src="' + esc(asset(v)) + '"';
            continue;
          }
          if (k === "poster") {
            extra += ' poster="' + esc(asset(v)) + '"';
            continue;
          }
          if (k === "password") {
            if (v) extra += ' type="password"';
            continue;
          }
          if (k === "type" && t === "input") {
            extra += ' type="' + esc(v || "text") + '"';
            continue;
          }
          if (k === "color" && t === "switch") {
            style = "--sw-on:" + esc(v) + ";" + style;
            continue;
          }
          if (k === "range") {
            if (v != null) extra += ' data-range="' + esc(JSON.stringify(v)) + '"';
            continue;
          }
          if (k === "range-key") {
            extra += ' data-rangekey="' + esc(v) + '"';
            continue;
          }
          if (k.indexOf("data-") === 0) {
            if (v == null || v === false) continue;
            let val;
            if (typeof v === "object") val = JSON.stringify(v);
            else val = String(v);
            extra += " " + k + '="' + esc(val) + '"';
            continue;
          }
          if (BOOL_ATTRS.has(k)) {
            if (v === true || v === "" || v != null && v !== false && v !== "false") {
              extra += " " + k + '="' + esc(k) + '"';
            }
            continue;
          }
          if (v === false || v == null || v === "false") {
            if (k === "hidden") continue;
            if (v === "false" && k !== "hidden") extra += " " + k + '="false"';
            continue;
          }
          if (k === "hidden" && v) {
            extra += " hidden";
            continue;
          }
          extra += " " + k + '="' + esc(v) + '"';
        }
        if (mode && t === "img") {
          cls.push("img-" + mode);
          if (mode === "widthFix") style += "height:auto;";
        }
        if (t === "img") {
          extra += ' draggable="false"';
          if (!/loading=/.test(extra)) extra += ' loading="eager"';
        }
        if (t === "div" && props["scroll-x"] != null || props["scroll-y"] != null) {
          if (!cls.some((c) => c.indexOf("sv-") === 0)) cls.push("sv");
        }
        if (t === "picker") {
          cls.push("wx-picker");
          if (props.mode) extra += ' data-picker-mode="' + esc(props.mode) + '"';
        }
        if (t === "input" && props.confirmType) {
          extra += ' enterkeyhint="' + esc(props.confirmType) + '"';
        }
        const classAttr = cls.length ? ' class="' + esc(cls.join(" ")) + '"' : "";
        const styleAttr = style ? ' style="' + esc(style) + '"' : "";
        let inner = (children || []).map((c) => c == null ? "" : String(c)).join("");
        if (t === "textarea" && props.value != null && props.value !== false) {
          inner = esc(props.value);
        }
        const voidTags = /* @__PURE__ */ new Set(["img", "input", "br", "hr", "meta", "link"]);
        if (voidTags.has(t)) {
          return "<" + t + classAttr + styleAttr + extra + "/>";
        }
        return "<" + t + classAttr + styleAttr + extra + ">" + inner + "</" + t + ">";
      }
      module.exports = { E, TX, esc, asset };
    }
  });

  // runtime/ui.js
  var require_ui = __commonJS({
    "runtime/ui.js"(exports, module) {
      function layer() {
        return globalThis.__LAYER__ || document.body;
      }
      function el(html) {
        const d = document.createElement("div");
        d.innerHTML = html;
        return d.firstElementChild;
      }
      var toastTimer = null;
      function toast(opt) {
        opt = opt || {};
        const root = layer();
        let box = root.querySelector(".h5-toast");
        if (!box) {
          box = el('<div class="h5-toast"></div>');
          root.appendChild(box);
        }
        const icon = opt.icon === "success" ? '<div class="h5-toast-ico ok">\u2713</div>' : opt.icon === "error" ? '<div class="h5-toast-ico err">\u2715</div>' : opt.icon === "loading" ? '<div class="h5-spin"></div>' : "";
        box.innerHTML = icon + '<div class="h5-toast-txt">' + String(opt.title || "") + "</div>";
        box.classList.add("show");
        clearTimeout(toastTimer);
        const dur = opt.duration || 1800;
        if (opt.icon !== "loading") {
          toastTimer = setTimeout(() => box.classList.remove("show"), dur);
        }
      }
      function hideToast() {
        const box = layer().querySelector(".h5-toast");
        if (box) box.classList.remove("show");
      }
      function modal(opt) {
        opt = opt || {};
        return new Promise((resolve) => {
          const root = layer();
          const mask = el(
            '<div class="h5-mask"><div class="h5-modal">' + (opt.title ? '<div class="h5-modal-title"></div>' : "") + (opt.editable ? '<input class="h5-modal-input" />' : '<div class="h5-modal-content"></div>') + '<div class="h5-modal-btns">' + (opt.showCancel === false ? "" : '<button class="h5-btn cancel"></button>') + '<button class="h5-btn ok"></button></div></div></div>'
          );
          if (opt.title) mask.querySelector(".h5-modal-title").textContent = opt.title;
          if (opt.editable) {
            const inp = mask.querySelector("input");
            inp.placeholder = opt.placeholder || "";
            inp.value = opt.content || "";
            setTimeout(() => inp.focus(), 30);
          } else {
            mask.querySelector(".h5-modal-content").textContent = opt.content || "";
          }
          const cancelBtn = mask.querySelector(".cancel");
          if (cancelBtn) cancelBtn.textContent = opt.cancelText || "\u53D6\u6D88";
          mask.querySelector(".ok").textContent = opt.confirmText || "\u786E\u5B9A";
          function close(v) {
            mask.remove();
            resolve(v);
          }
          if (cancelBtn) cancelBtn.onclick = () => close({ cancel: true, confirm: false });
          mask.querySelector(".ok").onclick = () => close({
            confirm: true,
            cancel: false,
            content: opt.editable ? mask.querySelector("input").value : opt.content || ""
          });
          root.appendChild(mask);
        });
      }
      function actionSheet(items) {
        return new Promise((resolve) => {
          const root = layer();
          const mask = el('<div class="h5-mask sheet"><div class="h5-sheet"></div></div>');
          const sheet = mask.querySelector(".h5-sheet");
          (items || []).forEach((t, i) => {
            const b = document.createElement("button");
            b.className = "h5-sheet-item";
            b.textContent = t;
            b.onclick = () => {
              mask.remove();
              resolve(i);
            };
            sheet.appendChild(b);
          });
          const cancel = document.createElement("button");
          cancel.className = "h5-sheet-cancel";
          cancel.textContent = "\u53D6\u6D88";
          cancel.onclick = () => {
            mask.remove();
            resolve(-1);
          };
          sheet.appendChild(cancel);
          mask.addEventListener("click", (e) => {
            if (e.target === mask) {
              mask.remove();
              resolve(-1);
            }
          });
          root.appendChild(mask);
        });
      }
      function previewImage(opt) {
        const urls = opt.urls || [];
        let cur = urls.indexOf(opt.current);
        if (cur < 0) cur = 0;
        const root = layer();
        const mask = el('<div class="h5-preview"><img/><div class="h5-preview-x">\xD7</div>' + (urls.length > 1 ? '<div class="h5-preview-idx"></div>' : "") + "</div>");
        const img = mask.querySelector("img");
        function show(i) {
          cur = (i + urls.length) % urls.length;
          img.src = urls[cur];
          const idx = mask.querySelector(".h5-preview-idx");
          if (idx) idx.textContent = cur + 1 + "/" + urls.length;
        }
        show(cur);
        mask.onclick = () => mask.remove();
        root.appendChild(mask);
      }
      function scanCode() {
        return new Promise((resolve) => {
          const root = layer();
          const testUrl = "https://m.baishengo.local/temple?temple=" + encodeURIComponent("\u5317\u4EAC\u96CD\u548C\u5BAB");
          const mask = el(
            '<div class="h5-scan"><div class="h5-scan-box"><div class="h5-scan-line"></div></div><div class="h5-scan-tip">\u7F51\u9875\u7248\u6A21\u62DF\u626B\u7801</div><button class="h5-scan-ok">\u8BC6\u522B\u4E3A\uFF1A\u5317\u4EAC\u96CD\u548C\u5BAB\u7801</button><button class="h5-scan-cancel">\u53D6\u6D88</button></div>'
          );
          mask.querySelector(".h5-scan-ok").onclick = () => {
            mask.remove();
            resolve({ result: testUrl });
          };
          mask.querySelector(".h5-scan-cancel").onclick = () => {
            mask.remove();
            resolve(null);
          };
          root.appendChild(mask);
        });
      }
      function chooseMedia(opt) {
        opt = opt || {};
        return new Promise((resolve) => {
          const inp = document.createElement("input");
          inp.type = "file";
          inp.accept = opt.mediaType && opt.mediaType[0] === "video" ? "video/*" : "image/*";
          if (opt.count !== 1) inp.multiple = true;
          inp.onchange = () => {
            const files = Array.from(inp.files || []).slice(0, opt.count || 9);
            const tempFiles = files.map((f) => ({ tempFilePath: URL.createObjectURL(f), size: f.size, file: f }));
            resolve(tempFiles);
          };
          inp.click();
        });
      }
      module.exports = {
        toast,
        hideToast,
        modal,
        actionSheet,
        previewImage,
        scanCode,
        chooseMedia,
        prompt: (o) => modal(Object.assign({ editable: true, showCancel: true }, o))
      };
    }
  });

  // runtime/runtime.js
  var require_runtime = __commonJS({
    "runtime/runtime.js"(exports, module) {
      var { E, TX, esc, asset } = require_h();
      var APP_CFG = globalThis.__APP__ || {};
      var PAGES = globalThis.__PAGES__ || (globalThis.__PAGES__ = {});
      var RENDERS = globalThis.__RENDERS__ || (globalThis.__RENDERS__ = {});
      var tabPaths = new Set((APP_CFG.tabBar && APP_CFG.tabBar.list || []).map((i) => i.pagePath));
      var titles = APP_CFG.titles || {};
      var customPages = APP_CFG.custom || {};
      var appInst = null;
      var tabEntries = /* @__PURE__ */ new Map();
      var stack = [];
      var lifecycleInst = null;
      var tabbarEl;
      var stageEl;
      var layerEl;
      function deepClone(o) {
        if (o === null || typeof o !== "object") return o;
        return JSON.parse(JSON.stringify(o));
      }
      function parseQuery(search) {
        const q = {};
        String(search || "").replace(/^\?/, "").split("&").filter(Boolean).forEach((pair) => {
          const i = pair.indexOf("=");
          const k = decodeURIComponent(i < 0 ? pair : pair.slice(0, i));
          const v = i < 0 ? "" : decodeURIComponent(pair.slice(i + 1).replace(/\+/g, " "));
          q[k] = v;
        });
        return q;
      }
      function parseUrl(url) {
        const s = String(url || "");
        const [path, qs] = s.split("?");
        return { path: path.replace(/^\//, ""), query: parseQuery(qs) };
      }
      function parseVal(v) {
        if (typeof v !== "string") return v;
        if (v === "true") return true;
        if (v === "false") return false;
        if (v === "null") return null;
        if (/^-?\d+(\.\d+)?$/.test(v.trim())) return Number(v);
        if (v.startsWith("{") && v.endsWith("}") || v.startsWith("[") && v.endsWith("]")) {
          try {
            return JSON.parse(v);
          } catch (e) {
          }
        }
        return v;
      }
      function dataset(el) {
        const o = {};
        if (!el || !el.dataset) return o;
        for (const k in el.dataset) o[k] = parseVal(el.dataset[k]);
        return o;
      }
      function setPath(obj, key, val) {
        const ks = String(key).replace(/\[(\d+)\]/g, ".$1").split(".").filter(Boolean);
        let cur = obj;
        for (let i = 0; i < ks.length - 1; i++) {
          const k = ks[i];
          if (cur[k] == null || typeof cur[k] !== "object") cur[k] = /^\d+$/.test(ks[i + 1]) ? [] : {};
          cur = cur[k];
        }
        cur[ks[ks.length - 1]] = val;
      }
      function cssPath(el, root) {
        const path = [];
        let n = el;
        while (n && n !== root) {
          const parent = n.parentElement;
          if (!parent) break;
          const idx = Array.prototype.indexOf.call(parent.children, n);
          path.unshift(idx);
          n = parent;
        }
        return path.join(".");
      }
      function findByPath(root, path) {
        let n = root;
        for (const idx of String(path).split(".")) {
          if (!n.children || !n.children[Number(idx)]) return null;
          n = n.children[Number(idx)];
        }
        return n;
      }
      function createInstance(key, query) {
        const def = PAGES[key] || {};
        const inst = Object.create(def);
        inst.__key = key;
        inst.__query = query || {};
        inst.data = deepClone(def.data || {});
        inst.__renderScheduled = false;
        inst.setData = function(patch, cb) {
          const d = this.data;
          Object.keys(patch || {}).forEach((k) => setPath(d, k, patch[k]));
          scheduleRender(this, cb);
        };
        return inst;
      }
      var renderHoldUntil = 0;
      function scheduleRender(inst, cb) {
        inst.__cbs = inst.__cbs || [];
        if (cb) inst.__cbs.push(cb);
        if (inst.__renderScheduled) return;
        inst.__renderScheduled = true;
        const flush = () => {
          if (Date.now() < renderHoldUntil) {
            setTimeout(flush, 30);
            return;
          }
          inst.__renderScheduled = false;
          renderInto(inst);
          const cbs = inst.__cbs || [];
          inst.__cbs = [];
          cbs.forEach((f) => {
            try {
              f.call(inst);
            } catch (e) {
              console.error(e);
            }
          });
        };
        Promise.resolve().then(flush);
      }
      function renderInto(inst) {
        const pageEl = inst.__pane && inst.__pane.querySelector(".wx-page");
        if (!pageEl) return;
        const active = document.activeElement;
        let fp = null, ss = null;
        if (active && pageEl.contains(active) && /^(INPUT|TEXTAREA)$/.test(active.tagName)) {
          fp = cssPath(active, pageEl);
          try {
            ss = [active.selectionStart, active.selectionEnd];
          } catch (e) {
          }
        }
        const fn = RENDERS[inst.__key];
        try {
          pageEl.innerHTML = fn ? fn(E, TX, inst.data) : "";
        } catch (e) {
          console.error("[render]", inst.__key, e);
        }
        if (fp) {
          const el = findByPath(pageEl, fp);
          if (el && /^(INPUT|TEXTAREA)$/.test(el.tagName)) {
            el.focus();
            try {
              el.setSelectionRange(ss[0], ss[1]);
            } catch (e) {
            }
          }
        }
        scheduleBarSync();
      }
      function navConfig(key) {
        const win = APP_CFG.window || {};
        return {
          title: titles[key] || win.navigationBarTitleText || "",
          bg: APP_CFG.pageBg && APP_CFG.pageBg[key] || win.navigationBarBackgroundColor || "#FDEEF4",
          color: win.navigationBarTextStyle === "white" ? "#fff" : "#222"
        };
      }
      function parseColor(s) {
        if (!s) return null;
        s = String(s).trim();
        let m = s.match(/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i);
        if (m) {
          let h = m[1];
          if (h.length === 3) h = h.split("").map((c) => c + c).join("");
          const a = h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1;
          return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16), a };
        }
        m = s.match(/rgba?\(([^)]+)\)/);
        if (m) {
          const p = m[1].split(",").map((x) => parseFloat(x));
          return { r: p[0], g: p[1], b: p[2], a: p[3] == null ? 1 : p[3] };
        }
        return null;
      }
      function solidColorValue(v) {
        const c = parseColor(v);
        return c && c.a >= 0.9 ? String(v).trim() : "";
      }
      function isLightColor(s) {
        const c = parseColor(s);
        if (!c) return true;
        return 0.299 * c.r + 0.587 * c.g + 0.114 * c.b > 158;
      }
      function gradientBase(img) {
        if (!img || img === "none" || img.indexOf("gradient") < 0) return "";
        const cols = img.match(/#[0-9a-f]{3,8}\b|rgba?\([^)]*\)/gi) || [];
        for (const col of cols) {
          if (solidColorValue(col)) return col;
        }
        return "";
      }
      function opaqueBg(el) {
        if (!el) return "";
        const cs = getComputedStyle(el);
        const solid = solidColorValue(cs.backgroundColor);
        if (solid) return cs.backgroundColor;
        return gradientBase(cs.backgroundImage);
      }
      function readTheme(pane) {
        const wp = pane && pane.querySelector(".wx-page");
        const root = wp && wp.firstElementChild || wp;
        let pageBg = "";
        if (root) pageBg = (getComputedStyle(root).getPropertyValue("--page-bg") || "").trim();
        if (!pageBg && wp) pageBg = (getComputedStyle(wp).getPropertyValue("--page-bg") || "").trim();
        return { wp, root, pageBg };
      }
      function sampleCustomTop(pane) {
        const phoneEl = document.getElementById("phone");
        const bar = phoneEl && phoneEl.querySelector(".ios-bar");
        const useBar = bar && bar.offsetHeight > 0;
        const base = (useBar ? bar : phoneEl).getBoundingClientRect();
        const x = base.left + base.width / 2;
        const y = (useBar ? base.bottom : base.top) + 3;
        let n = document.elementFromPoint(x, y);
        while (n && pane.contains(n)) {
          if (n.tagName !== "IMG") {
            const b = opaqueBg(n);
            if (b) return b;
          }
          n = n.parentElement;
        }
        return "";
      }
      var __barRaf = 0;
      function scheduleBarSync() {
        if (__barRaf) return;
        __barRaf = requestAnimationFrame(() => {
          __barRaf = 0;
          const p = document.querySelector("#stage .pane.active");
          if (p && p.dataset && p.dataset.key) syncBar(p.dataset.key);
        });
      }
      function syncBar(key, bgOverride, fgOverride) {
        const phoneEl = document.getElementById("phone");
        if (!phoneEl || !key || !stageEl) return;
        const isCustom = !!customPages[key];
        const cfg = navConfig(key);
        const pane = stageEl.querySelector('.pane[data-key="' + key + '"]') || stageEl.querySelector(".pane.active");
        const theme = pane ? readTheme(pane) : { pageBg: "", root: null, wp: null };
        const rootSolid = theme.root ? opaqueBg(theme.root) : "";
        const varPage = solidColorValue(theme.pageBg);
        let bg = bgOverride || "";
        let fg = fgOverride || "";
        let navColor = "";
        if (!bg && pane) {
          const nav = pane.querySelector(".navbar");
          if (nav) {
            const ncs = getComputedStyle(nav);
            bg = opaqueBg(nav) || cfg.bg;
            navColor = ncs.color || "";
          } else if (isCustom) {
            bg = sampleCustomTop(pane) || rootSolid || varPage || APP_CFG.topBg && APP_CFG.topBg[key] || cfg.bg;
          }
        }
        if (!bg) {
          bg = rootSolid || varPage || (isCustom ? APP_CFG.topBg && APP_CFG.topBg[key] || cfg.bg : APP_CFG.pageBg && APP_CFG.pageBg[key] || cfg.bg);
        }
        const pageBg = rootSolid || varPage || APP_CFG.pageBg && APP_CFG.pageBg[key] || (isCustom ? APP_CFG.topBg && APP_CFG.topBg[key] : cfg.bg) || bg;
        if (!fg) fg = navColor || (isLightColor(bg) ? "#1c1c1e" : "#ffffff");
        phoneEl.style.setProperty("--ios-bar-bg", bg);
        phoneEl.style.setProperty("--ios-bar-fg", fg);
        phoneEl.style.setProperty("--pane-bg", pageBg);
        document.documentElement.style.setProperty("--ambient", bg);
        const meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute("content", bg);
      }
      function buildPane(key) {
        const pane = document.createElement("section");
        pane.className = "pane";
        pane.dataset.key = key;
        const custom = customPages[key];
        syncBar(key);
        if (!custom) {
          const cfg = navConfig(key);
          const nav = document.createElement("header");
          nav.className = "navbar";
          nav.style.background = cfg.bg;
          nav.style.color = cfg.color;
          nav.innerHTML = '<div class="nav-back" aria-label="back"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div class="nav-title">' + esc(cfg.title) + '</div><div class="nav-right"></div>';
          pane.appendChild(nav);
        }
        const scroll = document.createElement("div");
        scroll.className = "scroll";
        const page = document.createElement("div");
        page.className = "wx-page";
        page.dataset.p = key;
        scroll.appendChild(page);
        pane.appendChild(scroll);
        stageEl.appendChild(pane);
        return { pane, scroll, page };
      }
      function updateNav(inst) {
        if (!inst || customPages[inst.__key]) return;
        const nav = inst.__pane.querySelector(".navbar");
        if (!nav) return;
        const cfg = navConfig(inst.__key);
        nav.querySelector(".nav-title").textContent = inst.__title || cfg.title;
        if (inst.__navColor) {
          const bg = inst.__navBg || cfg.bg;
          nav.style.background = bg;
          nav.style.color = inst.__navColor;
          syncBar(inst.__key, bg, inst.__navColor);
        }
        const back = nav.querySelector(".nav-back");
        const isTab = tabPaths.has(inst.__key);
        back.style.visibility = !isTab ? "visible" : "hidden";
      }
      function showOnly(pane) {
        Array.prototype.forEach.call(stageEl.children, (c) => {
          c.classList.toggle("active", c === pane);
        });
        if (pane && pane.dataset && pane.dataset.key) scheduleBarSync();
      }
      function emit(inst, name, ...args) {
        if (inst && typeof inst[name] === "function") {
          const prev = lifecycleInst;
          lifecycleInst = inst;
          try {
            return inst[name](...args);
          } catch (e) {
            console.error("[" + name + "]", inst.__key, e);
          } finally {
            lifecycleInst = prev;
          }
        }
      }
      function openEntry(key, query, opts) {
        opts = opts || {};
        const { pane, scroll } = buildPane(key);
        const inst = createInstance(key, query);
        inst.__pane = pane;
        inst.__scroll = scroll;
        inst.__title = "";
        const entry = { key, query, inst, pane, scroll, isTab: !!opts.isTab };
        renderInto(inst);
        updateNav(inst);
        showOnly(pane);
        emit(inst, "onLoad", query);
        emit(inst, "onShow");
        setTimeout(() => emit(inst, "onReady"), 0);
        if (opts.animate !== false) {
          pane.classList.add("enter");
          requestAnimationFrame(() => pane.classList.add("enter-in"));
        }
        return entry;
      }
      function destroyEntry(en) {
        if (!en) return;
        emit(en.inst, "onHide");
        emit(en.inst, "onUnload");
        if (en.pane && en.pane.parentNode) en.pane.parentNode.removeChild(en.pane);
      }
      var histLock = false;
      function popEntries(n) {
        let target = null;
        for (let i = 0; i < n; i++) {
          const en = stack.pop();
          destroyEntry(en);
          if (i === n - 1) target = stack[stack.length - 1];
        }
        if (!target && stack.length) target = stack[stack.length - 1];
        if (target) {
          target.pane.classList.add("active");
          emit(target.inst, "onShow");
          updateNav(target.inst);
        }
        updateTabbarVisibility();
        return target;
      }
      var R = {
        navigateTo(url) {
          const { path, query } = parseUrl(url);
          if (!RENDERS[path]) {
            console.warn("\u672A\u627E\u5230\u9875\u9762", path);
            return;
          }
          const en = openEntry(path, query);
          stack.push(en);
          updateNav(en.inst);
          updateTabbarVisibility();
          history.pushState({ n: stack.length }, "", "#" + path);
        },
        redirectTo(url) {
          const { path, query } = parseUrl(url);
          if (tabPaths.has(path)) {
            R.switchTab("/" + path);
            return;
          }
          const old = stack.pop();
          destroyEntry(old);
          const en = openEntry(path, query);
          stack.push(en);
          updateNav(en.inst);
          updateTabbarVisibility();
        },
        reLaunch(url) {
          const { path, query } = parseUrl(url);
          while (stack.length) destroyEntry(stack.pop());
          tabEntries.clear();
          stageEl.innerHTML = "";
          const isTab = tabPaths.has(path);
          const en = openEntry(path, query, { animate: false, isTab });
          if (isTab) {
            tabEntries.set(path, en);
            setActiveTab(path);
          }
          stack.push(en);
          updateNav(en.inst);
          updateTabbarVisibility();
          history.replaceState({ n: 1 }, "", "#" + path);
        },
        switchTab(url) {
          const { path } = parseUrl(url);
          if (!tabPaths.has(path)) {
            console.warn("\u975E tab \u9875", path);
            return;
          }
          while (stack.length) {
            const en2 = stack.pop();
            if (!en2.isTab) destroyEntry(en2);
            else {
              emit(en2.inst, "onHide");
              en2.pane.classList.remove("active");
            }
          }
          let en = tabEntries.get(path);
          if (!en) {
            en = openEntry(path, {}, { isTab: true, animate: false });
            tabEntries.set(path, en);
          } else {
            en.pane.classList.add("active");
            emit(en.inst, "onShow");
          }
          stack = [en];
          showOnly(en.pane);
          updateNav(en.inst);
          updateTabbarVisibility();
          setActiveTab(path);
          history.replaceState({ n: 1 }, "", "#" + path);
        },
        navigateBack(delta) {
          if (stack.length <= 1) {
            R.switchTab("/pages/home/home");
            return;
          }
          const n = Math.min(Math.max(1, delta || 1), stack.length - 1);
          popEntries(n);
          if (history.state && history.state.n > 1) {
            histLock = true;
            history.back();
            setTimeout(() => {
              histLock = false;
            }, 400);
          }
        },
        getCurrentPages() {
          return stack.map((en) => ({ route: en.key, options: en.query, data: en.inst.data, __inst: en.inst }));
        },
        pageScrollTo(opt) {
          const en = stack[stack.length - 1];
          if (!en) return;
          const top = opt && opt.scrollTop || 0;
          en.scroll.scrollTo({ top, behavior: opt && opt.duration ? "smooth" : "auto" });
        },
        setNavTitle(title) {
          const en = stack[stack.length - 1];
          if (en) {
            en.inst.__title = title;
            updateNav(en.inst);
          }
        },
        setNavColor(bg, color) {
          const top = stack[stack.length - 1];
          const inst = lifecycleInst || top && top.inst;
          if (inst) {
            if (bg) inst.__navBg = bg;
            if (color) inst.__navColor = color;
            updateNav(inst);
          }
        },
        setBgColor(c) {
          document.getElementById("phone").style.background = c || "";
        }
      };
      function buildTabbar() {
        const cfg = APP_CFG.tabBar;
        if (!cfg) return null;
        tabbarEl = document.createElement("nav");
        tabbarEl.className = "tabbar";
        tabbarEl.style.background = cfg.backgroundColor || "#FDEEF4";
        (cfg.list || []).forEach((it, i) => {
          const item = document.createElement("div");
          item.className = "tab-item";
          item.dataset.path = it.pagePath;
          item.innerHTML = '<img class="tab-ico" src="' + esc(asset(it.iconPath)) + '"/><img class="tab-ico-on" src="' + esc(asset(it.selectedIconPath)) + '"/><span class="tab-text">' + esc(it.text) + "</span>";
          item.addEventListener("click", () => R.switchTab("/" + it.pagePath));
          tabbarEl.appendChild(item);
        });
        document.getElementById("phone").appendChild(tabbarEl);
        setTabStyle(cfg);
        return tabbarEl;
      }
      function setTabStyle(cfg) {
        if (!tabbarEl || !cfg) return;
        if (cfg.color) tabbarEl.style.setProperty("--tab-color", cfg.color);
        if (cfg.selectedColor) tabbarEl.style.setProperty("--tab-on", cfg.selectedColor);
        if (cfg.backgroundColor) tabbarEl.style.background = cfg.backgroundColor;
      }
      function setActiveTab(path) {
        if (!tabbarEl) return;
        Array.prototype.forEach.call(tabbarEl.children, (it) => {
          const on = it.dataset.path === path;
          it.classList.toggle("on", on);
        });
      }
      function updateTabbarVisibility() {
        if (!tabbarEl) return;
        const en = stack[stack.length - 1];
        const show = en && en.isTab;
        tabbarEl.style.display = show ? "flex" : "none";
        const phone = document.getElementById("phone");
        phone.classList.toggle("has-tab", !!show);
      }
      function syncTabbar() {
        const en = stack[stack.length - 1];
        if (en && en.isTab) setActiveTab(en.key);
        updateTabbarVisibility();
      }
      function currentInst(pane) {
        const en = stack.find((e) => e.pane === pane) || Array.from(tabEntries.values()).find((e) => e.pane === pane);
        return en && en.inst;
      }
      function invokeMethod(inst, name, ev) {
        if (!inst || typeof inst[name] !== "function") return;
        try {
          inst[name].call(inst, ev);
        } catch (e) {
          console.error("[event]", name, e);
        }
      }
      function buildEvent(node, target, extra) {
        return Object.assign({
          currentTarget: { dataset: dataset(node), id: node.id || "" },
          target: { dataset: dataset(target), id: target.id || "" },
          detail: {},
          preventDefault() {
          },
          stopPropagation() {
          },
          timeStamp: Date.now()
        }, extra || {});
      }
      var longPressFiredAt = 0;
      function bindEvents() {
        const HOLD_TAP_SEL = "[data-tap],[data-picker-mode],.nav-back,.tab-item";
        stageEl.addEventListener("pointerdown", (e) => {
          if (e.target.closest && e.target.closest(HOLD_TAP_SEL)) {
            renderHoldUntil = Date.now() + 600;
          }
        }, { passive: true, capture: true });
        window.addEventListener("pointerup", () => {
          if (renderHoldUntil) renderHoldUntil = Date.now() + 120;
        }, { passive: true, capture: true });
        window.addEventListener("pointercancel", () => {
          renderHoldUntil = 0;
        }, { passive: true });
        window.addEventListener("click", () => {
          renderHoldUntil = 0;
        }, { capture: true });
        let hoverEl = null, hoverAddTimer = 0, hoverRemoveTimer = 0;
        const hoverClasses = (el) => {
          const raw = el.getAttribute("data-hover-class");
          if (!raw || raw === "none") return [];
          return raw.split(/\s+/).filter(Boolean);
        };
        stageEl.addEventListener("pointerdown", (e) => {
          const el = e.target.closest && e.target.closest("[data-hover-class]");
          if (!el) return;
          const cls = hoverClasses(el);
          if (!cls.length) return;
          clearTimeout(hoverAddTimer);
          clearTimeout(hoverRemoveTimer);
          hoverEl = el;
          const start = parseInt(el.getAttribute("data-hover-start"), 10) || 0;
          hoverAddTimer = setTimeout(() => {
            if (hoverEl === el && el.isConnected) el.classList.add(...cls);
          }, start);
        });
        const endHover = () => {
          const el = hoverEl;
          if (!el) return;
          clearTimeout(hoverAddTimer);
          const cls = hoverClasses(el);
          const stay = parseInt(el.getAttribute("data-hover-stay"), 10);
          clearTimeout(hoverRemoveTimer);
          hoverRemoveTimer = setTimeout(() => {
            if (el.isConnected && cls.length) el.classList.remove(...cls);
            if (hoverEl === el) hoverEl = null;
          }, Number.isFinite(stay) ? stay : 70);
        };
        window.addEventListener("pointerup", endHover);
        window.addEventListener("pointercancel", endHover);
        stageEl.addEventListener("click", (e) => {
          const back = e.target.closest(".nav-back");
          if (back) {
            R.navigateBack(1);
            return;
          }
          const pickerNode = e.target.closest("[data-picker-mode]");
          if (pickerNode && stageEl.contains(pickerNode)) {
            const inst2 = currentInst(pickerNode.closest(".pane"));
            if (inst2) {
              handlePicker(pickerNode, inst2);
              return;
            }
          }
          const sw = e.target.closest("switch[data-change]");
          if (sw && stageEl.contains(sw)) {
            const inst2 = currentInst(sw.closest(".pane"));
            if (inst2) {
              const on = sw.getAttribute("checked") == null;
              if (on) sw.setAttribute("checked", "checked");
              else sw.removeAttribute("checked");
              invokeMethod(
                inst2,
                sw.getAttribute("data-change"),
                buildEvent(sw, sw, { detail: { value: on, checked: on } })
              );
              return;
            }
          }
          if (Date.now() - longPressFiredAt < 400) return;
          const node = e.target.closest("[data-tap]");
          if (!node || !stageEl.contains(node)) return;
          const pane = node.closest(".pane");
          const inst = currentInst(pane);
          if (!inst) return;
          const chain = [];
          let el = e.target;
          while (el && el !== pane) {
            if (el.nodeType === 1 && el.hasAttribute && el.hasAttribute("data-tap")) chain.push(el);
            el = el.parentElement;
          }
          for (const cur of chain) {
            const name = cur.getAttribute("data-tap");
            invokeMethod(inst, name, buildEvent(cur, e.target));
            if (cur.hasAttribute("data-catch-tap")) break;
          }
        });
        let lpTimer = null, lpNode = null;
        stageEl.addEventListener("touchstart", (e) => {
          const t = e.touches && e.touches[0];
          const node = e.target.closest("[data-longpress]");
          if (!node) return;
          lpNode = node;
          lpTimer = setTimeout(() => {
            const inst = currentInst(node.closest(".pane"));
            if (inst) {
              longPressFiredAt = Date.now();
              invokeMethod(inst, node.getAttribute("data-longpress"), buildEvent(node, e.target));
            }
          }, 350);
        }, { passive: true });
        ["touchend", "touchmove", "touchcancel"].forEach((ev) => stageEl.addEventListener(ev, () => {
          clearTimeout(lpTimer);
          lpNode = null;
        }, { passive: true }));
        stageEl.addEventListener("touchmove", (e) => {
          if (e.target.closest && e.target.closest("[data-catch-touchmove]")) e.preventDefault();
        }, { passive: false });
        stageEl.addEventListener("error", (e) => {
          const el = e.target;
          if (el && el.hasAttribute && el.hasAttribute("data-error")) {
            const inst = currentInst(el.closest(".pane"));
            if (inst) invokeMethod(inst, el.getAttribute("data-error"), buildEvent(el, el));
          }
        }, true);
        stageEl.addEventListener("focusout", (e) => {
          const el = e.target;
          const node = el.closest && el.closest("[data-blur]");
          if (!node) return;
          const inst = currentInst(node.closest(".pane"));
          if (inst) invokeMethod(
            inst,
            node.getAttribute("data-blur"),
            buildEvent(node, el, { detail: { value: el.value } })
          );
        });
        stageEl.addEventListener("input", (e) => {
          const el = e.target;
          const node = el.closest("[data-input]");
          if (!node) return;
          const inst = currentInst(node.closest(".pane"));
          if (!inst) return;
          invokeMethod(
            inst,
            node.getAttribute("data-input"),
            buildEvent(node, el, { detail: { value: el.value, cursor: el.selectionStart } })
          );
        });
        stageEl.addEventListener("change", (e) => {
          const el = e.target;
          const node = el.closest("[data-change]");
          if (!node) return;
          const inst = currentInst(node.closest(".pane"));
          if (!inst) return;
          let detail = { value: el.value };
          if (el.type === "checkbox") detail = { value: el.checked, checked: el.checked };
          invokeMethod(inst, node.getAttribute("data-change"), buildEvent(node, el, { detail }));
        });
        stageEl.addEventListener("keydown", (e) => {
          if (e.key !== "Enter") return;
          const node = e.target.closest("[data-confirm]");
          if (!node) return;
          const inst = currentInst(node.closest(".pane"));
          if (!inst) return;
          invokeMethod(
            inst,
            node.getAttribute("data-confirm"),
            buildEvent(node, e.target, { detail: { value: e.target.value } })
          );
        });
        window.addEventListener("popstate", () => {
          if (histLock) {
            histLock = false;
            return;
          }
          if (stack.length > 1) popEntries(1);
        });
      }
      function handlePicker(node, inst) {
        const mode = node.getAttribute("data-picker-mode");
        const method = node.getAttribute("data-change");
        if (!method) return;
        if (mode === "region") {
          globalThis.__UI__.prompt({
            title: "\u9009\u62E9\u5730\u533A",
            placeholder: "\u8BF7\u8F93\u5165 \u7701 \u5E02 \u533A\uFF08\u7A7A\u683C\u5206\u9694\uFF09",
            value: (node.getAttribute("data-value") || "").replace(/,/g, " ")
          }).then((val) => {
            if (val == null) return;
            const parts = String(val).split(/[\s,，]+/).filter(Boolean);
            invokeMethod(inst, method, buildEvent(node, node, {
              detail: { value: [parts[0] || "", parts[1] || "", parts[2] || ""], code: [] }
            }));
          });
          return;
        }
        let range = [];
        try {
          range = JSON.parse(node.getAttribute("data-range") || "[]");
        } catch (e) {
        }
        const key = node.getAttribute("data-rangekey");
        const labels = range.map((it) => key && it && typeof it === "object" ? it[key] : it);
        globalThis.__UI__.actionSheet(labels).then((idx) => {
          if (idx == null || idx < 0) return;
          invokeMethod(inst, method, buildEvent(node, node, { detail: { value: idx } }));
        });
      }
      globalThis.App = function(def) {
        appInst = def;
        globalThis.__APP_INST__ = def;
        if (typeof def.onLaunch === "function") {
          try {
            def.onLaunch.call(def);
          } catch (e) {
            console.error("onLaunch", e);
          }
        }
        if (typeof def.onShow === "function") {
          try {
            def.onShow.call(def);
          } catch (e) {
          }
        }
        return def;
      };
      globalThis.getApp = function() {
        return appInst || { globalData: {} };
      };
      globalThis.Page = function(def) {
        const key = globalThis.__CURRENT_KEY__;
        if (key) PAGES[key] = def;
      };
      function setWidthVar() {
        const phone = document.getElementById("phone");
        phone.style.setProperty("--pw", phone.clientWidth + "px");
        if (stageEl) phone.style.setProperty("--app-h", stageEl.clientHeight + "px");
      }
      function boot() {
        stageEl = document.getElementById("stage");
        layerEl = document.getElementById("layer");
        globalThis.__LAYER__ = layerEl;
        globalThis.__UI__ = require_ui();
        buildTabbar();
        bindEvents();
        setWidthVar();
        window.addEventListener("resize", setWidthVar);
        if (typeof ResizeObserver !== "undefined" && stageEl) {
          new ResizeObserver(() => setWidthVar()).observe(stageEl);
        }
        if (stageEl && typeof MutationObserver !== "undefined") {
          new MutationObserver(() => scheduleBarSync()).observe(stageEl, {
            subtree: true,
            childList: true,
            attributes: true,
            attributeFilter: ["class", "style"]
          });
        }
        setTimeout(scheduleBarSync, 80);
        setTimeout(scheduleBarSync, 320);
        const hash = location.hash.replace(/^#\/?/, "");
        const start = hash ? parseUrl(hash) : { path: APP_CFG.pages && APP_CFG.pages[0] || "pages/home/home", query: {} };
        const isTab = tabPaths.has(start.path);
        let en;
        if (isTab) {
          en = openEntry(start.path, start.query, { isTab: true, animate: false });
          tabEntries.set(start.path, en);
        } else {
          en = openEntry(start.path, start.query, { animate: false });
        }
        stack.push(en);
        syncTabbar();
        history.replaceState({ n: 1 }, "", "#" + start.path);
      }
      globalThis.__R__ = R;
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(boot, 0));
      else setTimeout(boot, 0);
      module.exports = R;
    }
  });

  // runtime/wx.js
  var require_wx = __commonJS({
    "runtime/wx.js"(exports, module) {
      var R = require_runtime();
      var UI = require_ui();
      var { asset } = require_h();
      function ok(cb, res) {
        if (cb && cb.success) cb.success(res);
        if (cb && cb.complete) cb.complete(res);
      }
      function fail(cb, err) {
        if (cb && cb.fail) cb.fail(err);
        if (cb && cb.complete) cb.complete(err);
      }
      var store = {
        get(k) {
          try {
            const v = localStorage.getItem(k);
            return v == null ? "" : JSON.parse(v);
          } catch (e) {
            return "";
          }
        },
        set(k, v) {
          try {
            localStorage.setItem(k, JSON.stringify(v));
          } catch (e) {
          }
        },
        remove(k) {
          localStorage.removeItem(k);
        }
      };
      function phoneW() {
        const p = document.getElementById("phone");
        return p ? p.clientWidth : window.innerWidth;
      }
      function audioCtx() {
        const a = new Audio();
        const ev = {};
        return {
          loop: false,
          volume: 1,
          obeyMuteSwitch: true,
          autoplay: false,
          set src(v) {
            a.src = asset(v);
          },
          get src() {
            return a.src;
          },
          play() {
            const p = a.play();
            if (p && p.catch) p.catch(() => {
            });
          },
          pause() {
            a.pause();
          },
          stop() {
            a.pause();
            try {
              a.currentTime = 0;
            } catch (e) {
            }
          },
          seek(t) {
            try {
              a.currentTime = t;
            } catch (e) {
            }
          },
          onEnded(f) {
            a.addEventListener("ended", f);
          },
          onError(f) {
            a.addEventListener("error", f);
          },
          onPlay(f) {
            a.addEventListener("play", f);
          },
          onPause(f) {
            a.addEventListener("pause", f);
          },
          destroy() {
            a.pause();
            a.src = "";
          }
        };
      }
      var accelHandler = null;
      function onMotion(e) {
        if (!accelHandler) return;
        const ac = e.accelerationIncludingGravity || {};
        accelHandler({ x: ac.x || 0, y: ac.y || 0, z: ac.z || 0 });
      }
      var wx2 = {
        // 路由
        navigateTo: (o) => R.navigateTo(o.url),
        redirectTo: (o) => R.redirectTo(o.url),
        reLaunch: (o) => R.reLaunch(o.url),
        switchTab: (o) => R.switchTab(o.url),
        navigateBack: (o) => R.navigateBack(o && o.delta),
        // 反馈
        showToast: (o) => UI.toast(o),
        hideToast: () => UI.hideToast(),
        showLoading: (o) => UI.toast(Object.assign({ icon: "loading", duration: 6e4 }, o)),
        hideLoading: () => UI.hideToast(),
        showModal: (o) => UI.modal(o).then((r) => {
          if (o.success) o.success(r);
          if (o.complete) o.complete(r);
        }),
        showActionSheet: (o) => UI.actionSheet(o.itemList).then((i) => {
          const res = i >= 0 ? { tapIndex: i } : { errMsg: "cancel" };
          if (i >= 0 && o.success) o.success(res);
          if (o.complete) o.complete(res);
          if (i < 0 && o.fail) o.fail({ errMsg: "showActionSheet:fail cancel" });
        }),
        // 存储
        getStorageSync: (k) => store.get(k),
        setStorageSync: (k, v) => store.set(k, v),
        removeStorageSync: (k) => store.remove(k),
        getStorage: (o) => {
          const v = store.get(o.key);
          ok(o, { data: v });
        },
        setStorage: (o) => {
          store.set(o.key, o.data);
          ok(o);
        },
        // 导航栏 / 背景
        setNavigationBarTitle: (o) => R.setNavTitle(o.title),
        setNavigationBarColor: (o) => R.setNavColor(o.backgroundColor, o.frontColor === "#ffffff" ? "#ffffff" : "#000000"),
        setBackgroundColor: (o) => R.setBgColor(o.backgroundColor),
        setTabBarStyle: (o) => {
          const bar = document.querySelector(".tabbar");
          if (!bar) return;
          if (o.color) bar.style.setProperty("--tab-color", o.color);
          if (o.selectedColor) bar.style.setProperty("--tab-on", o.selectedColor);
          if (o.backgroundColor) bar.style.background = o.backgroundColor;
        },
        setTabBarItem: (o) => {
          const bar = document.querySelector(".tabbar");
          const it = bar && bar.children[o.index];
          if (!it) return;
          if (o.text) it.querySelector(".tab-text").textContent = o.text;
          if (o.iconPath) it.querySelector(".tab-ico").src = asset(o.iconPath);
          if (o.selectedIconPath) it.querySelector(".tab-ico-on").src = asset(o.selectedIconPath);
        },
        // 滚动 / 键盘
        pageScrollTo: (o) => R.pageScrollTo(o),
        hideKeyboard: () => {
          if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
        },
        // 图片 / 媒体
        previewImage: (o) => UI.previewImage(o),
        chooseMedia: (o) => UI.chooseMedia(o).then((files) => {
          const res = { tempFiles: files, type: o.mediaType && o.mediaType[0] || "image" };
          if (o.success) o.success(res);
          if (o.complete) o.complete(res);
        }).catch(() => fail(o, { errMsg: "chooseMedia:fail" })),
        chooseImage: (o) => UI.chooseMedia(Object.assign({ mediaType: ["image"] }, o)).then((files) => {
          const res = { tempFilePaths: files.map((f) => f.tempFilePath), tempFiles: files };
          if (o.success) o.success(res);
          if (o.complete) o.complete(res);
        }),
        scanCode: (o) => UI.scanCode().then((r) => {
          if (r) {
            if (o.success) o.success(r);
            if (o.complete) o.complete(r);
          } else fail(o, { errMsg: "scanCode:fail cancel" });
        }),
        // 音频
        createInnerAudioContext: audioCtx,
        setInnerAudioOption: () => {
        },
        // 震动 / 加速度
        vibrateShort: () => {
          try {
            navigator.vibrate && navigator.vibrate(15);
          } catch (e) {
          }
        },
        vibrateLong: () => {
          try {
            navigator.vibrate && navigator.vibrate(400);
          } catch (e) {
          }
        },
        startAccelerometer: () => {
          window.addEventListener("devicemotion", onMotion);
          if (typeof DeviceMotionEvent !== "undefined" && DeviceMotionEvent.requestPermission) {
            DeviceMotionEvent.requestPermission().catch(() => {
            });
          }
        },
        stopAccelerometer: () => window.removeEventListener("devicemotion", onMotion),
        onAccelerometerChange: (fn) => {
          accelHandler = fn;
        },
        offAccelerometerChange: () => {
          accelHandler = null;
        },
        // 文件系统（原型仅用于本地临时路径，直接回传）
        getFileSystemManager: () => ({
          saveFileSync: (p) => p,
          saveFile: (o) => {
            ok(o, { savedFilePath: o.tempFilePath });
          },
          getFileInfo: (o) => ok(o, { size: 0 })
        }),
        // 设备信息
        getWindowInfo: () => ({
          pixelRatio: window.devicePixelRatio || 2,
          windowWidth: phoneW(),
          windowHeight: window.innerHeight,
          statusBarHeight: 0,
          safeArea: { top: 0, bottom: 0, left: 0, right: phoneW() }
        }),
        getSystemInfoSync: () => ({
          pixelRatio: window.devicePixelRatio || 2,
          windowWidth: phoneW(),
          windowHeight: window.innerHeight,
          statusBarHeight: 20,
          platform: "h5",
          system: "H5",
          safeArea: { top: 20, bottom: window.innerHeight, left: 0, right: phoneW() }
        }),
        getDeviceInfo: () => ({ platform: "h5", brand: "web", model: "browser" }),
        getMenuButtonBoundingClientRect: () => {
          const w = phoneW();
          return { width: 87, height: 32, top: 26, right: w - 7, bottom: 58, left: w - 94 };
        },
        nextTick: (fn) => Promise.resolve().then(fn),
        canIUse: () => true,
        setEnableDebug: () => {
        }
      };
      globalThis.wx = wx2;
      module.exports = wx2;
    }
  });

  // gen/renders/pages__splash__splash.cjs
  var require_pages_splash_splash = __commonJS({
    "gen/renders/pages__splash__splash.cjs"(exports, module) {
      var __exprFn;
      function __data(d) {
        return new Proxy(d || {}, {
          has: function(t, k) {
            if (typeof k === "symbol" || k === "E" || k === "TX" || k === "d") return Reflect.has(t, k);
            return true;
          },
          get: function(t, k) {
            if (typeof k === "symbol") return Reflect.get(t, k);
            return k in t ? t[k] : void 0;
          }
        });
      }
      module.exports = function(E, TX, d) {
        d = __data(d);
        if (!__exprFn) __exprFn = new Function("E", "TX", "d", 'with(d){return ([E("view",{"class":"splash","style":"background:"+(theme?.splashBg)},[["\\n  ",E("view",{"class":"splash-body"},[["\\n    ",E("img",{"class":"splash-hands","src":"/images/brand/hands.webp","mode":"widthFix"},[[].join("")]),"\\n    ",E("img",{"class":"splash-logo","src":"/images/brand/logo.webp","mode":"widthFix"},[[].join("")]),"\\n  "].join("")]),"\\n  ",E("view",{"class":"splash-foot"},[[TX("\u968F\u624B\u8BB8\u4E2A\u613F\uFF0C\u5FC3\u5B89\u5373\u662F\u798F")].join("")]),"\\n"].join("")]),"\\n"].join(""));}');
        return __exprFn(E, TX, d);
      };
    }
  });

  // gen/renders/pages__home__home.cjs
  var require_pages_home_home = __commonJS({
    "gen/renders/pages__home__home.cjs"(exports, module) {
      var __exprFn;
      function __data(d) {
        return new Proxy(d || {}, {
          has: function(t, k) {
            if (typeof k === "symbol" || k === "E" || k === "TX" || k === "d") return Reflect.has(t, k);
            return true;
          },
          get: function(t, k) {
            if (typeof k === "symbol") return Reflect.get(t, k);
            return k in t ? t[k] : void 0;
          }
        });
      }
      module.exports = function(E, TX, d) {
        d = __data(d);
        if (!__exprFn) __exprFn = new Function("E", "TX", "d", `with(d){return ([E("view",{"class":"home","style":(theme?.vars)+"; background: "+(theme?.primary)+"; padding-top: "+(top)+"px;"},[["\\n  ",E("view",{"class":"hnav","style":"height: "+(navHeight)+"px;"},[["\\n    ",E("img",{"class":"wordmark-logo","src":"/images/brand/logo.webp","mode":"heightFix"},[[].join("")]),"\\n  "].join("")]),"\\n\\n  ",E("view",{"class":"greeting"},[["\\n    ",E("view",{"class":"grow"},[["\\n      ",E("view",{"class":"h1 h1-light"},[[TX("\u5FC3\u6709\u6240\u613F\uFF0C\u798F\u6709\u6240\u5E94")].join("")]),"\\n    "].join("")]),"\\n    ",E("view",{"class":"scan-btn","data-hover-class":"scan-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"onScan","aria-label":"\u626B\u4E00\u626B\u5BFA\u89C2\u4E8C\u7EF4\u7801"},[["\\n      ",E("view",{"class":"scan-glyph"},[[].join("")]),"\\n      ",E("text",{"class":"scan-text"},[[TX("\u626B\u4E00\u626B")].join("")]),"\\n    "].join("")]),"\\n  "].join("")]),"\\n\\n  ","\\n  ",E("view",{"class":"almanac calendar-sheet"},[["\\n    ",E("img",{"class":"cal-bg","src":"/images/calendar/old-calendar.webp","mode":"widthFix"},[[].join("")]),"\\n\\n    ",E("view",{"class":"cal-topline"},[["\\n      ",E("text",{},[[TX("\u5C81\u6B21 "+(ganZhi))].join("")]),"\\n      ",E("text",{},[[TX((weather?.condition)+" "+(weather?.temperature)+"\xB0C")].join("")]),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"cal-main"},[["\\n      ",E("view",{"class":"al-top"},[["\\n        ",E("view",{"class":"al-date"},[["\\n          ",E("view",{"class":"al-day"},[[TX((sel?.dayText))].join("")]),"\\n          ",E("view",{"class":"al-side"},[["\\n            ",E("view",{"class":"al-meta"},[[TX((sel?.month + 1)+" \u6708 \xB7 "+(weekText))].join("")]),"\\n          "].join("")]),"\\n        "].join("")]),"\\n      "].join("")]),"\\n\\n      ",E("view",{"class":"al-rows"},[["\\n        ",E("view",{"class":"al-row"},[["\\n          ",E("view",{"class":"al-badge yi"},[[TX("\u5B9C")].join("")]),"\\n          ",E("text",{"class":"al-text"},[[TX((yiText))].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"al-row"},[["\\n          ",E("view",{"class":"al-badge ji"},[[TX("\u5FCC")].join("")]),"\\n          ",E("text",{"class":"al-text"},[[TX((jiText))].join("")]),"\\n        "].join("")]),"\\n      "].join("")]),"\\n\\n      ",E("view",{"class":"al-week"},[["\\n        ",((weekDays)||[]).map(function(item,index){return E("view",{"class":"tap-card awd "+(item?.selected ? 'on' : ''),"data-key":(item?.key),"data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"pickWeek"},[["\\n          ",E("text",{"class":"awd-label"},[[TX((item?.label))].join("")]),"\\n          ",E("text",{"class":"awd-num"},[[TX((item?.num))].join("")]),"\\n        "].join("")]);}).join(""),"\\n      "].join("")]),"\\n\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"cal-culture","data-tap":"openCulture"},[["\\n      ",E("view",{"class":"cal-culture-chev"},[[].join("")]),"\\n      ",E("view",{"class":"cn-list"},[["\\n        ",((teasers)||[]).map(function(item,index){return E("view",{"class":"cn-item"},[["\\n          ",E("text",{"class":"cn-month"},[[TX((item?.m))].join("")]),"\\n          ",E("text",{"class":"cn-name"},[[TX((item?.t))].join("")]),"\\n        "].join("")]);}).join(""),"\\n      "].join("")]),"\\n      ",E("view",{"class":"cn-phrase"},[[TX("\u300C"+(phrase?.text)+"\u300D \xB7 "+(phrase?.mean))].join("")]),"\\n    "].join("")]),"\\n  "].join("")]),"\\n\\n  ",E("view",{"class":"callout"},[["\\n    ",E("view",{"class":"pray-btn","data-hover-class":"pray-hover","data-tap":"goPray"},[["\\n      ",E("text",{},[[TX("\u5F00\u59CB\u62DC\u795E\u4E4B\u65C5")].join("")]),"\\n    "].join("")]),"\\n  "].join("")]),"\\n\\n  ",E("view",{"class":"flex-fill"},[[].join("")]),"\\n\\n  ",((proxyOrders?.length)?(E("view",{"class":"proxy-board"},[["\\n    ",E("view",{"class":"tap-card pb-entry","data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"goProxyOrders"},[["\\n      ",E("view",{"class":"pb-seal"},[[E("view",{"class":"pb-ico"},[[].join("")])].join("")]),"\\n      ",E("view",{"class":"grow"},[["\\n        ",E("view",{"class":"pb-title"},[[TX("\u4EE3\u7948\u798F\u8FDB\u5EA6")].join("")]),"\\n        ",E("view",{"class":"pb-entry-sub"},[[TX((proxySub))].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"chev"},[[].join("")]),"\\n    "].join("")]),"\\n  "].join("")])):("")),E("view",{"class":"tab-gap"},[[].join("")]),"\\n"].join("")]),"\\n"].join(""));}`);
        return __exprFn(E, TX, d);
      };
    }
  });

  // gen/renders/pages__community__community.cjs
  var require_pages_community_community = __commonJS({
    "gen/renders/pages__community__community.cjs"(exports, module) {
      var __exprFn;
      function __data(d) {
        return new Proxy(d || {}, {
          has: function(t, k) {
            if (typeof k === "symbol" || k === "E" || k === "TX" || k === "d") return Reflect.has(t, k);
            return true;
          },
          get: function(t, k) {
            if (typeof k === "symbol") return Reflect.get(t, k);
            return k in t ? t[k] : void 0;
          }
        });
      }
      module.exports = function(E, TX, d) {
        d = __data(d);
        if (!__exprFn) __exprFn = new Function("E", "TX", "d", `with(d){return ([E("view",{"class":"page community-page","style":(theme?.vars)},[["\\n  ",E("view",{"class":"community-head"},[["\\n    ",E("view",{"class":"cm-search-btn","data-tap":"toggleSearch"},[["\\n      ",E("view",{"class":"cm-search-ico"},[["\\n        ",E("view",{"class":"cm-search-ring"},[[].join("")]),"\\n        ",E("view",{"class":"cm-search-line"},[[].join("")]),"\\n      "].join("")]),"\\n      ",E("text",{},[[TX((searchOpen ? '\u53D6\u6D88' : '\u641C\u7D22'))].join("")]),"\\n    "].join("")]),"\\n    ",E("view",{"class":"cm-region"},[[TX((theme?.name)+"\u6587\u5316\u533A")].join("")]),"\\n  "].join("")]),"\\n\\n  ",((searchOpen)?(E("view",{"class":"cm-searchbar"},[["\\n    ",E("input",{"class":"cm-search-input","value":(searchQuery),"focus":(searchOpen),"data-input":"onSearchInput","data-confirm":"onSearchConfirm","confirm-type":"search","placeholder":"\u641C\u5E16\u5B50\u3001\u4F5C\u8005\u6216\u6587\u5316\u533A","placeholder-class":"cm-search-ph"},[[].join("")]),"\\n    ",((searchQuery)?(E("view",{"class":"cm-search-clear","data-tap":"clearSearch"},[[TX("\u6E05\u7A7A")].join("")])):(""))].join("")])):("")),E("view",{"class":"tap-card cm-compose","data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"openCompose"},[["\\n    ",E("view",{"class":"grow cm-placeholder"},[[TX("\u8BF4\u70B9\u4EC0\u4E48\uFF0C\u6216\u53D1\u4E00\u5F20\u4ECA\u5929\u7684\u7167\u7247\u2026")].join("")]),"\\n    ",E("view",{"class":"cm-publish"},[[E("view",{"class":"cm-pub-ico"},[[].join("")]),TX("\u53D1\u5E03")].join("")]),"\\n  "].join("")]),"\\n\\n  ",E("view",{"class":"cm-tabs"},[["\\n    ",((['\u5168\u90E8','\u56FE\u6587','\u89C6\u9891'])||[]).map(function(item,index){return E("view",{"class":"cm-tab "+(postFilter === item ? 'on' : ''),"data-type":(item),"data-tap":"filterPost"},[[TX((item))].join("")]);}).join(""),"\\n  "].join("")]),"\\n\\n  ",((posts)||[]).map(function(item,index){return E("view",{"class":"cm-post"},[["\\n    ",E("view",{"class":"cm-user"},[["\\n      ",E("view",{"class":"cm-avatar"},[["\\n        ",E("img",{"class":"cm-avatar-img","src":(item?.avatar),"mode":"aspectFill"},[[].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"grow"},[["\\n        ",E("view",{"class":"cm-name"},[[TX((item?.author))].join("")]),"\\n        ",E("view",{"class":"cm-meta"},[[TX((item?.timeText))].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"cm-tag"},[[TX((item?.regionName))].join("")]),"\\n    "].join("")]),"\\n\\n    ",((item?.text)?(E("view",{"class":"cm-text"},[[TX((item?.text))].join("")])):("")),((item?.images?.length)?(E("view",{"class":"tap-card cm-imgs","data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-post":(index),"data-tap":"openPostImages"},[["\\n      ",((item?.images)||[]).map(function(pic,index){return E("img",{"class":"cm-img "+(item?.images?.length === 1 ? 'single' : ''),"src":(pic),"mode":"aspectFill"},[[].join("")]);}).join(""),"\\n    "].join("")])):("")),((item?.video)?(E("view",{"class":"cm-video-box"},[["\\n      ",E("video",{"class":"cm-video","src":(item?.video),"poster":(item?.poster),"object-fit":"cover","controls":"","show-center-play-btn":""},[[].join("")]),"\\n      ",E("view",{"class":"cm-video-tag"},[[TX("\u89C6\u9891")].join("")]),"\\n    "].join("")])):("")),E("view",{"class":"cm-ops"},[["\\n      ",E("view",{"class":"cm-like "+(item?.liked ? 'on' : ''),"data-id":(item?.id),"data-tap":"toggleLike","data-hover-class":"cm-op-press","data-hover-start":"0","data-hover-stay":"80"},[["\\n        ",E("view",{"class":"cm-ico ico-like"},[[].join("")]),"\\n        ",E("text",{},[[TX((item?.likes))].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"cm-dislike "+(item?.disliked ? 'on' : ''),"data-id":(item?.id),"data-tap":"toggleDislike","data-hover-class":"cm-op-press","data-hover-start":"0","data-hover-stay":"80"},[["\\n        ",E("view",{"class":"cm-ico ico-dislike"},[[].join("")]),"\\n        ",E("text",{},[[TX("\u4E0D\u559C\u6B22 "+(item?.dislikes))].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"cm-comment","data-id":(item?.id),"data-tap":"openComments","data-hover-class":"cm-op-press","data-hover-start":"0","data-hover-stay":"80"},[["\\n        ",E("view",{"class":"cm-ico ico-comment"},[[].join("")]),"\\n        ",E("text",{},[[TX("\u8BC4\u8BBA "+(item?.commentCount))].join("")]),"\\n      "].join("")]),"\\n    "].join("")]),"\\n  "].join("")]);}).join(""),"\\n\\n  ",((!posts?.length)?(E("view",{"class":"cm-empty"},[["\\n    ",((searchQuery)?(E("text",{},[[TX("\u6CA1\u627E\u5230\u300C"+(searchQuery)+"\u300D\u76F8\u5173\u5E16\u5B50")].join("")])):((E("text",{},[[TX("\u8FD8\u6CA1\u6709"+(postFilter === '\u5168\u90E8' ? '' : postFilter)+"\u5E16\u5B50\uFF0C\u6765\u53D1\u7B2C\u4E00\u6761\u5427\u3002")].join("")]))))].join("")])):("")),E("view",{"class":"tab-gap"},[[].join("")]),"\\n\\n  ",((showCompose)?(E("view",{"class":"sheet-mask","data-tap":"closeCompose"},[["\\n    ",E("view",{"class":"cm-sheet","data-tap":"noop","data-catch-tap":"1"},[["\\n      ",E("view",{"class":"cm-sheet-head"},[["\\n        ",E("view",{"class":"cm-title"},[[TX("\u53D1\u5E03\u5230\u62DC\u795E\u793E\u533A")].join("")]),"\\n        ",E("view",{"class":"text-btn","data-tap":"closeCompose"},[[TX("\u6536\u8D77")].join("")]),"\\n      "].join("")]),"\\n\\n      ",E("view",{"class":"cm-tagline"},[["\\n        ",E("view",{"class":"cm-tag"},[[TX((regionName)+"\u6587\u5316\u533A")].join("")]),"\\n      "].join("")]),"\\n\\n      ",E("textarea",{"class":"cm-input","placeholder":"\u4ECA\u5929\u53BB\u4E86\u54EA\u5EA7\u5E99\uFF1F\u8BB8\u4E86\u4EC0\u4E48\u613F\uFF1F","placeholder-class":"cm-ph","value":(draft?.text),"data-input":"onPostInput","maxlength":"200","auto-height":""},[[].join("")]),"\\n\\n      ",E("view",{"class":"cm-pickers"},[["\\n        ",E("view",{"class":"tap-card cm-pick","data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"pickImage"},[[E("text",{"class":"cm-pick-ico"},[[TX("\u56FE")].join("")]),TX("\u56FE\u6587")].join("")]),"\\n        ",E("view",{"class":"tap-card cm-pick","data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"pickVideo"},[[E("text",{"class":"cm-pick-ico"},[[TX("\u89C6")].join("")]),TX("\u89C6\u9891")].join("")]),"\\n        ",E("view",{"class":"tap-card cm-pick","data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"takePhoto"},[[E("text",{"class":"cm-pick-ico"},[[TX("\u62CD")].join("")]),TX("\u62CD\u7167")].join("")]),"\\n      "].join("")]),"\\n\\n      ",((draft?.images?.length)?(E("view",{"class":"cm-previews"},[["\\n        ",((draft?.images)||[]).map(function(item,index){return E("view",{"class":"cm-thumb"},[["\\n          ",E("img",{"class":"cm-thumb-img","src":(item),"mode":"aspectFill","data-index":(index),"data-tap":"previewImage"},[[].join("")]),"\\n          ",E("view",{"class":"cm-del","data-index":(index),"data-tap":"removeImage","data-catch-tap":"1"},[[TX("\xD7")].join("")]),"\\n        "].join("")]);}).join(""),"\\n      "].join("")])):("")),((draft?.video)?(E("view",{"class":"cm-video-preview"},[["\\n        ",E("video",{"class":"cm-video","src":(draft?.video),"poster":(draft?.poster),"object-fit":"cover","controls":"","show-center-play-btn":""},[[].join("")]),"\\n        ",E("view",{"class":"cm-video-del","data-tap":"removeVideo"},[[TX("\u79FB\u9664\u89C6\u9891")].join("")]),"\\n      "].join("")])):("")),E("view",{"class":"cm-actions"},[["\\n        ",E("view",{"class":"btn btn-ghost","data-tap":"closeCompose"},[[TX("\u53D6\u6D88")].join("")]),"\\n        ",E("view",{"class":"btn btn-primary "+(canPost ? '' : 'btn-disabled'),"data-tap":"publishPost"},[[TX("\u53D1\u5E03")].join("")]),"\\n      "].join("")]),"\\n    "].join("")]),"\\n  "].join("")])):("")),"\\n  ",((showComments)?(E("view",{"class":"sheet-mask","data-tap":"closeComments"},[["\\n    ",E("view",{"class":"cm-comments","data-tap":"noop","data-catch-tap":"1"},[["\\n      ",E("view",{"class":"cm-comments-head"},[["\\n        ",E("view",{},[["\\n          ",E("view",{"class":"cm-comments-title"},[[TX("\u8BC4\u8BBA \xB7 "+(commentPost?.author))].join("")]),"\\n          ",((commentPost?.text)?(E("view",{"class":"cm-comments-sub"},[[TX((commentPost?.text))].join("")])):(""))].join("")]),"\\n        ",E("view",{"class":"text-btn","data-tap":"closeComments"},[[TX("\u6536\u8D77")].join("")]),"\\n      "].join("")]),"\\n\\n      ",E("view",{"class":"cm-comment-list"},[["\\n        ",((commentList)||[]).map(function(item,index){return E("view",{"class":"cm-comment-row"},[["\\n          ",E("img",{"class":"cm-comment-avatar","src":(item?.avatar),"mode":"aspectFill"},[[].join("")]),"\\n          ",E("view",{"class":"grow"},[["\\n            ",E("view",{"class":"cm-comment-meta"},[["\\n              ",E("text",{"class":"cm-comment-name"},[[TX((item?.author))].join("")]),"\\n              ",E("text",{"class":"cm-comment-time"},[[TX((item?.timeText))].join("")]),"\\n            "].join("")]),"\\n            ",E("view",{"class":"cm-comment-body"},[[TX((item?.text))].join("")]),"\\n          "].join("")]),"\\n        "].join("")]);}).join(""),"\\n        ",((!commentList?.length)?(E("view",{"class":"cm-comment-empty"},[[TX("\u8FD8\u6CA1\u6709\u8BC4\u8BBA\uFF0C\u6765\u5750\u7B2C\u4E00\u6392\u3002")].join("")])):(""))].join("")]),"\\n\\n      ",E("view",{"class":"cm-comment-input-row"},[["\\n        ",E("input",{"class":"cm-comment-input","value":(commentText),"data-input":"onCommentInput","data-confirm":"sendComment","confirm-type":"send","placeholder":"\u8BF4\u4E00\u53E5\u2026","placeholder-class":"cm-search-ph"},[[].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"cm-comment-send "+(commentText ? '' : 'off'),"data-tap":"sendComment"},[[TX("\u53D1\u9001\u8BC4\u8BBA")].join("")]),"\\n    "].join("")]),"\\n  "].join("")])):(""))].join("")]),"\\n"].join(""));}`);
        return __exprFn(E, TX, d);
      };
    }
  });

  // gen/renders/pages__tree__tree.cjs
  var require_pages_tree_tree = __commonJS({
    "gen/renders/pages__tree__tree.cjs"(exports, module) {
      var __exprFn;
      function __data(d) {
        return new Proxy(d || {}, {
          has: function(t, k) {
            if (typeof k === "symbol" || k === "E" || k === "TX" || k === "d") return Reflect.has(t, k);
            return true;
          },
          get: function(t, k) {
            if (typeof k === "symbol") return Reflect.get(t, k);
            return k in t ? t[k] : void 0;
          }
        });
      }
      module.exports = function(E, TX, d) {
        d = __data(d);
        if (!__exprFn) __exprFn = new Function("E", "TX", "d", `with(d){return ([E("view",{"class":"tree-page","style":(theme?.vars)+";--status-top:"+(statusTop)+"px;--hud-right:"+(hudRight)+"px;"},[["\\n  ","\\n  ",E("view",{"class":"scene "+(anim)},[["\\n    ",E("img",{"class":"scene-art","src":(stageArt),"mode":"widthFix"},[[].join("")]),"\\n    ",E("img",{"class":"cloud-art","src":"/images/tree/stages/clouds.webp","mode":"widthFix"},[[].join("")]),"\\n    ",E("view",{"class":"scene-wash"},[[].join("")]),"\\n\\n    ","\\n    ",((bubbles)||[]).map(function(item,index){return E("view",{"class":"bubble "+(item?.fly ? 'fly' : ''),"data-id":(item?.id),"data-tap":"tapBubble","style":"left:"+(item?.left)+"%;top:"+(item?.top)+"%;--fx:"+(item?.fx)+"rpx;--fy:"+(item?.fy)+"rpx;animation-delay:"+(item?.delay)+"ms"},[["\\n      ",E("text",{"class":"bubble-num"},[[TX((item?.value))].join("")]),"\\n      ",E("text",{"class":"bubble-cap"},[[TX("\u798F\u6C14")].join("")]),"\\n    "].join("")]);}).join(""),"\\n\\n    ","\\n    ",E("view",{"class":"wish-stack"},[["\\n      ",E("scroll-view",{"class":"wish-scroll","scroll-x":""},[["\\n        ",E("view",{"class":"wish-track","style":"width:"+(wishTrackWidth)+"rpx"},[["\\n          ",((wishRows)||[]).map(function(row,index){return E("view",{"class":"wish-line","style":"margin-top:"+(row?.mt)+"rpx;padding-left:"+(row?.pad)+"rpx"},[["\\n            ",((row?.cards)||[]).map(function(card,index){return E("view",{"class":"wish-card","style":"margin-top:"+(card?.lift)+"rpx;transform:rotate("+(card?.rot)+"deg)"},[["\\n              ",E("view",{"class":"wc-in","style":"animation-delay:"+(card?.delay)+"ms"},[["\\n                ",E("view",{"class":"wc-text"},[[E("text",{"class":"wc-mark"},[[TX("\u201C")].join("")]),TX((card?.text))].join("")]),"\\n                ",E("view",{"class":"wc-from"},[[TX("\u2014 "+(card?.from))].join("")]),"\\n              "].join("")]),"\\n            "].join("")]);}).join(""),"\\n          "].join("")]);}).join(""),"\\n        "].join("")]),"\\n      "].join("")]),"\\n    "].join("")]),"\\n  "].join("")]),"\\n\\n  ","\\n  ",E("view",{"class":"hud-top"},[["\\n    ",E("view",{"class":"glass-chip level-chip","data-hover-class":"chip-hover","data-tap":"openLevels"},[["\\n      ",E("text",{"class":"chip-lv"},[[TX("Lv."+(growth?.level))].join("")]),"\\n      ",E("text",{"class":"chip-name"},[[TX((growth?.name))].join("")]),"\\n      ",E("text",{"class":"chip-more"},[[TX("\u5168\u90E8\u7B49\u7EA7 \u203A")].join("")]),"\\n    "].join("")]),"\\n    ",E("view",{"class":"glass-chip fortune"},[["\\n      ",E("text",{"class":"fp-n"},[[TX((fortune))].join("")]),"\\n      ",E("text",{"class":"fp-c"},[[TX("\u798F\u6C14")].join("")]),"\\n    "].join("")]),"\\n  "].join("")]),"\\n\\n  ","\\n  ",E("view",{"class":"hud-bottom"},[["\\n    ",E("view",{"class":"grow-panel"},[["\\n      ",E("view",{"class":"gp-head"},[["\\n        ",E("view",{"class":"gp-left"},[["\\n          ",((next?.level)?(E("view",{"class":"gp-cap"},[[E("text",{"class":"gp-stage"},[[TX((stageName))].join("")]),TX("\u4E0B\u4E00\u7EA7 \xB7 Lv."+(next?.level)+" "+(next?.name))].join("")])):((E("view",{"class":"gp-cap"},[[E("text",{"class":"gp-stage"},[[TX((stageName))].join("")]),TX("\u6EE1\u613F\u798F\u6811 \xB7 \u5DF2\u5706\u6EE1")].join("")])))),((next?.level)?(E("view",{"class":"gp-remain"},[[TX("\u8FD8\u5DEE "),E("text",{"class":"gp-num"},[[TX((remain))].join("")]),TX(" \u798F\u6C14")].join("")])):(""))].join("")]),"\\n        ",E("view",{"class":"gp-side"},[["\\n          ",E("view",{"class":"gp-pct"},[[TX((progress)+"%")].join("")]),"\\n          ",E("view",{"class":"gp-bubble"},[[TX("\u798F\u6C14\u6CE1 "+(bubbleLeft)+"/"+(bubbleTotal)),((bags?.length)?(E("text",{},[[TX(" \xB7 \u798F\u888B "+(bags?.length))].join("")])):(""))].join("")]),"\\n        "].join("")]),"\\n      "].join("")]),"\\n\\n      ",E("view",{"class":"gl-track"},[["\\n        ",E("view",{"class":"gl-fill","style":"width:"+(progress)+"%;background:"+(theme?.primary)},[[].join("")]),"\\n      "].join("")]),"\\n\\n      ",((nextPerk)?(E("view",{"class":"perk-row"},[["\\n        ",E("view",{"class":"perk-chip"},[["\\n          ",E("text",{"class":"pk-k"},[[TX("\u4F9B\u54C1")].join("")]),"\\n          ",E("text",{"class":"pk-v"},[[TX((nextPerk?.offering))].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"perk-chip"},[["\\n          ",E("text",{"class":"pk-k"},[[TX("\u4F18\u60E0\u5238")].join("")]),"\\n          ",E("text",{"class":"pk-v"},[[TX((nextPerk?.coupon))].join("")]),"\\n        "].join("")]),"\\n      "].join("")])):("")),E("view",{"class":"btn-row"},[["\\n        ",E("view",{"class":"btn-main","data-hover-class":"btn-hover","data-tap":"openTasks"},[[TX("\u83B7\u53D6\u798F\u6C14")].join("")]),"\\n        ",E("view",{"class":"btn-sub","data-hover-class":"btn-sub-hover","data-tap":"openRecords"},[[TX("\u798F\u6C14\u8BB0\u5F55")].join("")]),"\\n      "].join("")]),"\\n    "].join("")]),"\\n  "].join("")]),"\\n\\n  ","\\n  ",((levelsOpen)?(E("view",{"class":"modal-mask","data-tap":"closeLevels","data-touchmove":"noop","data-catch-touchmove":"1"},[[].join("")])):("")),E("view",{"class":"modal levels-modal "+(levelsOpen ? 'up' : '')},[["\\n    ",E("view",{"class":"modal-grip","data-tap":"closeLevels"},[[].join("")]),"\\n    ",E("view",{"class":"modal-head"},[["\\n      ",E("view",{"class":"modal-titles"},[["\\n        ",E("view",{"class":"modal-title"},[[TX("\u798F\u6811\u7B49\u7EA7")].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"modal-close","data-tap":"closeLevels"},[[TX("\u2715")].join("")]),"\\n    "].join("")]),"\\n    ",E("scroll-view",{"scroll-y":"","class":"levels-list","scroll-into-view":(scrollTo)},[["\\n      ",((levels)||[]).map(function(item,index){return E("view",{"class":"lvl-row "+(item?.current ? 'now' : '')+" "+(item?.reached ? 'got' : ''),"id":"lv-"+(item?.level)},[["\\n        ",E("view",{"class":"lvl-side"},[["\\n          ",E("view",{"class":"lvl-badge"},[[TX("Lv."+(item?.level))].join("")]),"\\n          ",E("view",{"class":"lvl-pts"},[[TX((item?.points))].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"lvl-main"},[["\\n          ",E("view",{"class":"lvl-name"},[[TX((item?.name)),((item?.current)?(E("text",{"class":"lvl-now-tag"},[[TX("\u5F53\u524D")].join("")])):(""))].join("")]),"\\n          ",E("view",{"class":"lvl-perk"},[[TX((item?.perk))].join("")]),"\\n          ",E("view",{"class":"lvl-gifts"},[["\\n            ",E("text",{"class":"lvl-gift"},[[TX("\u4F9B\u54C1 \xB7 "+(item?.offering))].join("")]),"\\n            ",E("text",{"class":"lvl-gift"},[[TX("\u5238 \xB7 "+(item?.coupon))].join("")]),"\\n          "].join("")]),"\\n        "].join("")]),"\\n      "].join("")]);}).join(""),"\\n    "].join("")]),"\\n    ",E("view",{"class":"modal-safe"},[[].join("")]),"\\n  "].join("")]),"\\n\\n  ","\\n  ",((taskOpen)?(E("view",{"class":"modal-mask","data-tap":"closeTasks","data-touchmove":"noop","data-catch-touchmove":"1"},[[].join("")])):("")),E("view",{"class":"modal task-modal "+(taskOpen ? 'up' : '')},[["\\n    ",E("view",{"class":"modal-grip","data-tap":"closeTasks"},[[].join("")]),"\\n    ",E("view",{"class":"modal-head"},[["\\n      ",E("view",{"class":"modal-titles"},[["\\n        ",E("view",{"class":"modal-title"},[[TX("\u83B7\u53D6\u798F\u6C14")].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"modal-close","data-tap":"closeTasks"},[[TX("\u2715")].join("")]),"\\n    "].join("")]),"\\n    ",E("scroll-view",{"scroll-y":"","class":"task-list"},[["\\n      ",((tasks)||[]).map(function(item,index){return E("view",{"class":"tap-card task "+(item?.state === 'claimed' ? 'is-done' : ''),"data-id":(item?.id),"data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"doTask"},[["\\n        ",E("view",{"class":"task-dot "+(item?.state === 'claimed' ? 'on' : '')},[[].join("")]),"\\n        ",E("view",{"class":"task-main"},[["\\n          ",E("view",{"class":"task-title"},[[TX((item?.title))].join("")]),"\\n          ",E("view",{"class":"task-sub"},[[TX((item?.sub))].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"task-right"},[["\\n          ",E("view",{"class":"task-reward"},[[TX("+"+(item?.reward)+" \u798F\u6C14")].join("")]),"\\n          ",E("view",{"class":"task-btn "+(item?.state === 'claimed' ? 'done' : '')},[[TX((item?.stateText))].join("")]),"\\n        "].join("")]),"\\n      "].join("")]);}).join(""),"\\n    "].join("")]),"\\n    ",E("view",{"class":"modal-safe"},[[].join("")]),"\\n  "].join("")]),"\\n\\n  ","\\n  ",((recOpen)?(E("view",{"class":"modal-mask","data-tap":"closeRecords","data-touchmove":"noop","data-catch-touchmove":"1"},[[].join("")])):("")),E("view",{"class":"modal rec-modal "+(recOpen ? 'up' : '')},[["\\n    ",E("view",{"class":"modal-grip","data-tap":"closeRecords"},[[].join("")]),"\\n    ",E("view",{"class":"modal-head"},[["\\n      ",E("view",{"class":"modal-titles"},[["\\n        ",E("view",{"class":"modal-title"},[[TX("\u798F\u6C14\u8BB0\u5F55")].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"modal-close","data-tap":"closeRecords"},[[TX("\u2715")].join("")]),"\\n    "].join("")]),"\\n    ",E("scroll-view",{"scroll-y":"","class":"rec-list"},[["\\n      ",((recordGroups)||[]).map(function(item,index){return ["\\n        ",E("view",{"class":"rec-day"},[[TX((item?.dayText))].join("")]),"\\n        ",((item?.items)||[]).map(function(r,index){return E("view",{"class":"rec-item"},[["\\n          ",E("view",{"class":"rec-left"},[["\\n            ",E("view",{"class":"rec-reason"},[[TX((r?.reason))].join("")]),"\\n            ",E("view",{"class":"rec-time"},[[TX((r?.time))].join("")]),"\\n          "].join("")]),"\\n          ",E("view",{"class":"rec-amt"},[[TX("+"+(r?.amount))].join("")]),"\\n        "].join("")]);}).join(""),"\\n      "].join("");}).join(""),"\\n      ",((!recordGroups?.length)?(E("view",{"class":"rec-empty"},[[TX("\u8FD8\u6CA1\u6709\u798F\u6C14\u8BB0\u5F55\uFF0C\u53BB\u6536\u4E00\u9897\u798F\u6C14\u5427\u3002")].join("")])):(""))].join("")]),"\\n    ",E("view",{"class":"modal-safe"},[[].join("")]),"\\n  "].join("")]),"\\n\\n  ",((flyText)?(E("view",{"class":"fly-num"},[[TX((flyText))].join("")])):("")),"\\n  ",((levelUp)?(E("view",{"class":"lv-mask","data-touchmove":"noop","data-catch-touchmove":"1"},[["\\n    ",E("view",{"class":"lv-glow"},[[].join("")]),"\\n    ",E("view",{"class":"lv-head"},[["\\n      ",E("view",{"class":"lv-title"},[[TX("\u798F\u6811"),E("text",{"class":"lv-mark"},[[TX("\u5347\u7EA7")].join("")]),TX("\u5566")].join("")]),"\\n      ",E("view",{"class":"lv-brush"},[[E("view",{"class":"lv-brush-b"},[[].join("")])].join("")]),"\\n    "].join("")]),"\\n    ",E("view",{"class":"lv-stage"},[["\\n      ",E("view",{"class":"lv-ring"},[[].join("")]),"\\n      ",E("view",{"class":"lv-ring r2"},[[].join("")]),"\\n      ",E("view",{"class":"lv-frame"},[["\\n        ",E("img",{"class":"lv-tree","src":(levelUp?.art),"mode":"widthFix"},[[].join("")]),"\\n        ",E("view",{"class":"lv-frame-fade"},[[].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"lv-petals"},[["\\n        ",((levelUp?.petals)||[]).map(function(item,index){return E("view",{"class":"pt p"+(index % 3),"style":"left:"+(item)+"%;animation-delay:"+(index * 0.42)+"s"},[[].join("")]);}).join(""),"\\n      "].join("")]),"\\n    "].join("")]),"\\n    ",E("view",{"class":"lv-unlock "+(levelUp?.showUnlock ? 'on' : '')},[["\\n      ",E("view",{"class":"lu-burst"},[[].join("")]),"\\n      ",E("view",{"class":"lu-head"},[["\\n        ",E("view",{"class":"lu-kicker"},[[TX("\u65B0\u6743\u76CA\u89E3\u9501")].join("")]),"\\n        ",E("view",{"class":"lu-perk"},[[TX((levelUp?.perk))].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"lu-cards"},[["\\n        ",E("view",{"class":"uc-card uc-offer"},[["\\n          ",E("view",{"class":"uc-head"},[["\\n            ",E("text",{"class":"uc-name"},[[TX("\u4F9B\u54C1")].join("")]),"\\n            ",E("text",{"class":"uc-tag"},[[TX("\u5DF2\u89E3\u9501")].join("")]),"\\n          "].join("")]),"\\n          ",E("view",{"class":"uc-main"},[["\\n            ",E("text",{"class":"uc-v"},[[TX((levelUp?.offering))].join("")]),"\\n            ",E("text",{"class":"uc-seal"},[[TX("\u4F9B")].join("")]),"\\n          "].join("")]),"\\n          ",E("view",{"class":"uc-shine"},[[].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"uc-card uc-coupon"},[["\\n          ",E("view",{"class":"uc-head"},[["\\n            ",E("text",{"class":"uc-name"},[[TX("\u4F18\u60E0\u5238")].join("")]),"\\n            ",E("text",{"class":"uc-tag"},[[TX("\u5DF2\u89E3\u9501")].join("")]),"\\n          "].join("")]),"\\n          ",E("view",{"class":"uc-main"},[["\\n            ",E("text",{"class":"uc-v"},[[TX((levelUp?.coupon))].join("")]),"\\n            ",E("text",{"class":"uc-seal"},[[TX("\u5238")].join("")]),"\\n          "].join("")]),"\\n          ",E("view",{"class":"uc-shine"},[[].join("")]),"\\n        "].join("")]),"\\n      "].join("")]),"\\n    "].join("")]),"\\n    ",E("view",{"class":"lv-btn "+(levelUp?.showClaim ? 'on' : ''),"data-tap":"claimLevelUp"},[["\\n      ",E("text",{},[[TX("\u9886\u53D6\u5347\u7EA7\u5956\u52B1")].join("")]),"\\n      ",E("text",{"class":"lv-btn-num"},[[TX("+"+(levelUp?.reward))].join("")]),"\\n      ",E("text",{},[[TX("\u798F\u6C14")].join("")]),"\\n    "].join("")]),"\\n    ",E("view",{"class":"lv-close","data-tap":"closeLevelUp"},[[TX("\u2715")].join("")]),"\\n  "].join("")])):(""))].join("")]),"\\n"].join(""));}`);
        return __exprFn(E, TX, d);
      };
    }
  });

  // gen/renders/pages__temples__temples.cjs
  var require_pages_temples_temples = __commonJS({
    "gen/renders/pages__temples__temples.cjs"(exports, module) {
      var __exprFn;
      function __data(d) {
        return new Proxy(d || {}, {
          has: function(t, k) {
            if (typeof k === "symbol" || k === "E" || k === "TX" || k === "d") return Reflect.has(t, k);
            return true;
          },
          get: function(t, k) {
            if (typeof k === "symbol") return Reflect.get(t, k);
            return k in t ? t[k] : void 0;
          }
        });
      }
      module.exports = function(E, TX, d) {
        d = __data(d);
        if (!__exprFn) __exprFn = new Function("E", "TX", "d", `with(d){return ([E("view",{"class":"page pad temples-page","style":(theme?.vars)},[["\\n  ",E("view",{"class":"search"},[["\\n    ",E("view",{"class":"mag"},[[E("view",{"class":"mag-glass"},[[].join("")]),E("view",{"class":"mag-handle"},[[].join("")])].join("")]),"\\n    ",E("input",{"class":"search-input","placeholder":"\u5BFB\u627E\u5FC3\u4E2D\u7684\u90A3\u5EA7\u5BFA\u89C2","placeholder-class":"ph","value":(search),"data-input":"onSearch"},[[].join("")]),"\\n    ",((search)?(E("view",{"class":"clear","data-tap":"clearSearch"},[[TX("\xD7")].join("")])):(""))].join("")]),"\\n\\n  ",E("view",{"class":"tap-card shop-entry","data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"goCart"},[["\\n    ",E("img",{"class":"se-ico","src":"/images/icons/cart.png","mode":"aspectFit"},[[].join("")]),"\\n    ",E("view",{"class":"grow"},[["\\n      ",E("view",{"class":"se-title"},[[TX("\u8D2D\u7269\u8F66")].join("")]),"\\n      ",((cartCount)?(E("view",{"class":"se-sub"},[[TX((cartCount)+" \u4EF6 \xB7 \xA5"+(cartTotal))].join("")])):((E("view",{"class":"se-sub"},[[TX("\u5BFA\u89C2\u6587\u521B\u6311\u7684\u597D\u7269\u90FD\u5728\u8FD9\u91CC")].join("")]))))].join("")]),"\\n    ",E("view",{"class":"se-go"},[[TX((cartCount ? '\u53BB\u7ED3\u7B97' : '\u53BB\u770B\u770B'))].join("")]),"\\n  "].join("")]),"\\n\\n  ",E("view",{"class":"filters"},[["\\n    ",E("view",{"class":"filter "+(filterArea !== '\u5168\u90E8\u5730\u533A' ? 'active' : ''),"data-tap":"pickArea"},[["\\n      ",E("text",{},[[TX((filterArea))].join("")]),"\\n      ",E("view",{"class":"chev"},[[].join("")]),"\\n    "].join("")]),"\\n    ",E("view",{"class":"filter "+(filterType !== '\u5168\u90E8\u7C7B\u578B' ? 'active' : ''),"data-tap":"pickType"},[["\\n      ",E("text",{},[[TX((filterType))].join("")]),"\\n      ",E("view",{"class":"chev"},[[].join("")]),"\\n    "].join("")]),"\\n    ",E("view",{"class":"filter "+(filterMatter !== '\u5168\u90E8\u7948\u613F' ? 'active' : ''),"data-tap":"pickMatter"},[["\\n      ",E("text",{},[[TX((filterMatter))].join("")]),"\\n      ",E("view",{"class":"chev"},[[].join("")]),"\\n    "].join("")]),"\\n  "].join("")]),"\\n\\n  ",E("view",{"class":"row-between list-head"},[["\\n    ",E("view",{"class":"h3"},[[TX("\u5728\u5730\u5BFA\u89C2")].join("")]),"\\n  "].join("")]),"\\n\\n  ",E("view",{"class":"temple-list"},[["\\n    ",((list)||[]).map(function(item,index){return E("view",{"class":"temple-card","data-name":(item?.name),"data-region":(item?.regionName),"data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-tap":"openTemple"},[["\\n      ",E("view",{"class":"tc-photo"},[["\\n        ",E("img",{"class":"tc-img","src":(item?.img),"mode":"aspectFill"},[[].join("")]),"\\n\\n        ",E("view",{"class":"tc-fav "+(item?.saved ? 'on' : ''),"data-name":(item?.name),"data-region":(item?.regionName),"data-index":(index),"data-tap":"toggleFav","data-catch-tap":"1","data-hover-class":"tc-fav-press","data-hover-start":"0","data-hover-stay":"80","aria-label":(item?.saved ? '\u53D6\u6D88\u6536\u85CF' : '\u6536\u85CF\u8FD9\u5904\u5BFA\u89C2')},[["\\n          ",E("view",{"class":"tc-fav-star"},[[].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"photo-tag"},[[TX((item?.type))].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"tc-body"},[["\\n        ",E("view",{"class":"row-between"},[["\\n          ",E("view",{"class":"tc-name"},[[TX((item?.name))].join("")]),"\\n          ",E("view",{"class":"chev dark"},[[].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"tc-place"},[[TX((item?.place))].join("")]),"\\n        ",E("view",{"class":"tc-desc"},[[TX((item?.desc))].join("")]),"\\n        ",E("view",{"class":"tc-tags"},[["\\n          ",((item?.matterTags)||[]).map(function(m,index){return E("text",{"class":"tag"},[[TX((m)+"\u7948\u613F")].join("")]);}).join(""),"\\n          ",((item?.vegetarian)?(E("text",{"class":"tag quiet"},[[TX("\u6E05\u4F9B")].join("")])):(""))].join("")]),"\\n      "].join("")]),"\\n    "].join("")]);}).join(""),"\\n  "].join("")]),"\\n\\n  ",((others?.length)?(["\\n    ",E("view",{"class":"list-head other-head"},[["\\n      ",E("view",{"class":"h3"},[[TX("\u5176\u4ED6\u6587\u5316\u533A")].join("")]),"\\n    "].join("")]),"\\n    ",E("view",{"class":"temple-list"},[["\\n      ",((others)||[]).map(function(item,index){return E("view",{"class":"temple-card","data-name":(item?.name),"data-region":(item?.regionName),"data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-tap":"openTemple"},[["\\n        ",E("view",{"class":"tc-photo"},[["\\n          ",E("img",{"class":"tc-img","src":(item?.img),"mode":"aspectFill"},[[].join("")]),"\\n\\n          ",E("view",{"class":"tc-fav "+(item?.saved ? 'on' : ''),"data-name":(item?.name),"data-region":(item?.regionName),"data-index":(index),"data-tap":"toggleFav","data-catch-tap":"1","data-hover-class":"tc-fav-press","data-hover-start":"0","data-hover-stay":"80","aria-label":(item?.saved ? '\u53D6\u6D88\u6536\u85CF' : '\u6536\u85CF\u8FD9\u5904\u5BFA\u89C2')},[["\\n            ",E("view",{"class":"tc-fav-star"},[[].join("")]),"\\n          "].join("")]),"\\n          ",E("view",{"class":"photo-tag"},[[TX((item?.type))].join("")]),"\\n          ",E("view",{"class":"tc-region"},[[TX((item?.regionName))].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"tc-body"},[["\\n          ",E("view",{"class":"row-between"},[["\\n            ",E("view",{"class":"tc-name"},[[TX((item?.name))].join("")]),"\\n            ",E("view",{"class":"chev dark"},[[].join("")]),"\\n          "].join("")]),"\\n          ",E("view",{"class":"tc-place"},[[TX((item?.place))].join("")]),"\\n          ",E("view",{"class":"tc-desc"},[[TX((item?.desc))].join("")]),"\\n          ",E("view",{"class":"tc-tags"},[["\\n            ",((item?.matterTags)||[]).map(function(m,index){return E("text",{"class":"tag"},[[TX((m)+"\u7948\u613F")].join("")]);}).join(""),"\\n            ",((item?.vegetarian)?(E("text",{"class":"tag quiet"},[[TX("\u6E05\u4F9B")].join("")])):(""))].join("")]),"\\n        "].join("")]),"\\n      "].join("")]);}).join(""),"\\n    "].join("")]),"\\n  "].join("")):("")),((!list?.length && !others?.length)?(E("view",{"class":"empty"},[["\\n    ",E("view",{"class":"empty-title"},[[TX("\u6682\u672A\u627E\u5230\u8FD9\u4EFD\u5FC3\u5B89")].join("")]),"\\n    ",E("view",{"class":"btn btn-ghost reset-btn","data-tap":"reset"},[[TX("\u91CD\u7F6E\u7B5B\u9009")].join("")]),"\\n  "].join("")])):("")),E("view",{"class":"tab-gap"},[[].join("")]),"\\n\\n  ",((sheetOpen)?(E("view",{"class":"sheet-mask","data-tap":"closeSheet"},[["\\n    ",E("view",{"class":"sheet","data-tap":"noop","data-catch-tap":"1"},[["\\n      ",E("view",{"class":"sheet-title"},[[TX((sheetTitle))].join("")]),"\\n      ",E("scroll-view",{"scroll-y":"","class":"sheet-list"},[["\\n        ",((sheetOptions)||[]).map(function(item,index){return E("view",{"class":"tap-card sheet-item "+(item === sheetCurrent ? 'on' : ''),"data-value":(item),"data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"chooseSheet"},[["\\n          ",E("text",{},[[TX((item))].join("")]),"\\n          ",((item === sheetCurrent)?(E("text",{"class":"sheet-check"},[[TX("\u2713")].join("")])):(""))].join("")]);}).join(""),"\\n      "].join("")]),"\\n    "].join("")]),"\\n  "].join("")])):(""))].join("")]),"\\n"].join(""));}`);
        return __exprFn(E, TX, d);
      };
    }
  });

  // gen/renders/pages__profile__profile.cjs
  var require_pages_profile_profile = __commonJS({
    "gen/renders/pages__profile__profile.cjs"(exports, module) {
      var __exprFn;
      function __data(d) {
        return new Proxy(d || {}, {
          has: function(t, k) {
            if (typeof k === "symbol" || k === "E" || k === "TX" || k === "d") return Reflect.has(t, k);
            return true;
          },
          get: function(t, k) {
            if (typeof k === "symbol") return Reflect.get(t, k);
            return k in t ? t[k] : void 0;
          }
        });
      }
      module.exports = function(E, TX, d) {
        d = __data(d);
        if (!__exprFn) __exprFn = new Function("E", "TX", "d", `with(d){return ([E("view",{"class":"page profile","style":(theme?.vars)},[["\\n  ",E("view",{"class":"hero","style":"background:"+(theme?.primary)},[["\\n    ",E("view",{"class":"hero-halo"},[[].join("")]),"\\n    ",E("view",{"class":"hero-body"},[["\\n      ",E("view",{"class":"avatar-illu"},[["\\n        ",E("img",{"class":"avatar-illu-img","src":"/images/profile/avatar.webp","mode":"aspectFill"},[[].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"grow"},[["\\n        ",E("view",{"class":"p-name"},[[TX((name))].join("")]),"\\n        ",E("view",{"class":"p-sub"},[[TX((region?.name)+" \xB7 "+(levelName))].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"edit-btn","data-tap":"rename"},[[TX("\u7F16\u8F91")].join("")]),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"stat-row"},[["\\n      ",E("view",{"class":"stat"},[["\\n        ",E("view",{"class":"stat-num"},[[TX((stats?.bless))].join("")]),"\\n        ",E("view",{"class":"stat-cap"},[[TX("\u7948\u798F\u6B21\u6570")].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"stat"},[["\\n        ",E("view",{"class":"stat-num"},[[TX((stats?.fortune))].join("")]),"\\n        ",E("view",{"class":"stat-cap"},[[TX("\u798F\u6C14\u503C")].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"stat"},[["\\n        ",E("view",{"class":"stat-num"},[[TX((stats?.fav))].join("")]),"\\n        ",E("view",{"class":"stat-cap"},[[TX("\u6536\u85CF\u5BFA\u89C2")].join("")]),"\\n      "].join("")]),"\\n    "].join("")]),"\\n  "].join("")]),"\\n\\n  ",E("view",{"class":"pad body"},[["\\n    ",E("view",{"class":"card"},[["\\n      ",E("view",{"class":"row-between"},[["\\n        ",E("view",{"class":"panel-label"},[[TX("\u6211\u7684\u6587\u5316\u533A")].join("")]),"\\n        ",E("view",{"class":"text-btn","data-tap":"switchRegion"},[[TX("\u5207\u6362"),E("view",{"class":"chev dark"},[[].join("")])].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"rg-row"},[["\\n        ",E("view",{"class":"rg-dot","style":"background:"+(region?.primary)},[[].join("")]),"\\n        ",E("view",{"class":"grow"},[["\\n          ",E("view",{"class":"rg-name"},[[TX((region?.name))].join("")]),"\\n        "].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"rg-hint"},[[TX((region?.place)+" \xB7 \u4E3B\u795E "+(region?.god)+" \xB7 \u4EE3\u8868\u4F9B\u54C1 "+(region?.offering))].join("")]),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"card"},[["\\n      ",E("view",{"class":"row-between"},[["\\n        ",E("view",{"class":"panel-label"},[[TX("\u4FE1\u4EF0\u504F\u597D")].join("")]),"\\n        ",E("view",{"class":"text-btn","data-tap":"editFaith"},[[TX("\u8C03\u6574"),E("view",{"class":"chev dark"},[[].join("")])].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"faith-row"},[["\\n        ",((faithLabels)||[]).map(function(item,index){return E("view",{"class":"faith-chip"},[[TX((item))].join("")]);}).join(""),"\\n      "].join("")]),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"card menu"},[["\\n      ",E("view",{"class":"tap-card menu-row","data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"openBgm"},[["\\n        ",E("img",{"class":"menu-ico","src":"/images/icons/bgm.png","mode":"aspectFit"},[[].join("")]),"\\n        ",E("view",{"class":"grow"},[["\\n          ",E("view",{"class":"menu-title"},[[TX("\u80CC\u666F\u97F3\u4E50")].join("")]),"\\n          ",E("view",{"class":"menu-sub"},[[TX((bgmOn ? bgmSub : '\u5DF2\u5173\u95ED\uFF0C\u70B9\u8FD9\u91CC\u5F00\u542F'))].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"data-tap":"noop","data-catch-tap":"1"},[["\\n          ",E("switch",{"checked":(bgmOn),"color":(theme?.primary),"style":"transform:scale(0.8)","data-change":"onBgmSwitch"},[[].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"chev dark"},[[].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"tap-card menu-row","data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"goHistory"},[["\\n        ",E("img",{"class":"menu-ico","src":"/images/icons/record.png","mode":"aspectFit"},[[].join("")]),"\\n        ",E("view",{"class":"grow"},[["\\n          ",E("view",{"class":"menu-title"},[[TX("\u7948\u798F\u8BB0\u5F55")].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"chev dark"},[[].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"tap-card menu-row","data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"goFavorites"},[["\\n        ",E("img",{"class":"menu-ico","src":"/images/icons/fav.png","mode":"aspectFit"},[[].join("")]),"\\n        ",E("view",{"class":"grow"},[["\\n          ",E("view",{"class":"menu-title"},[[TX("\u6536\u85CF\u5BFA\u89C2")].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"chev dark"},[[].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"tap-card menu-row","data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"contact"},[["\\n        ",E("img",{"class":"menu-ico","src":"/images/icons/contact.png","mode":"aspectFit"},[[].join("")]),"\\n        ",E("view",{"class":"grow"},[["\\n          ",E("view",{"class":"menu-title"},[[TX("\u8054\u7CFB\u4E0E\u53CD\u9988")].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"chev dark"},[[].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"tap-card menu-row","data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"about"},[["\\n        ",E("img",{"class":"menu-ico","src":"/images/icons/about.png","mode":"aspectFit"},[[].join("")]),"\\n        ",E("view",{"class":"grow"},[["\\n          ",E("view",{"class":"menu-title"},[[TX("\u5173\u4E8E\u62DC\u795EGO")].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"chev dark"},[[].join("")]),"\\n      "].join("")]),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"danger","data-tap":"clearData"},[[TX("\u6E05\u9664\u672C\u5730\u6570\u636E")].join("")]),"\\n    ",E("view",{"class":"foot-note"},[[TX("\u672C\u5C0F\u7A0B\u5E8F\u5168\u90E8\u5185\u5BB9\u5747\u4E3A\u6A21\u62DF\u4F53\u9A8C\uFF0C\u4EC5\u4F5C\u6587\u5316\u5C55\u793A\uFF0C\u4E0D\u63D0\u4F9B\u771F\u5B9E\u7684\u5B97\u6559\u3001\u7968\u52A1\u6216\u5546\u54C1\u4EA4\u6613\u670D\u52A1\u3002")].join("")]),"\\n    ",E("view",{"class":"tab-gap"},[[].join("")]),"\\n  "].join("")]),"\\n\\n  ",((showBgm)?(E("view",{"class":"sheet-mask","data-tap":"closeBgm"},[["\\n    ",E("view",{"class":"bgm-sheet","data-tap":"noop","data-catch-tap":"1"},[["\\n      ",E("view",{"class":"sheet-head"},[["\\n        ",E("view",{"class":"h3"},[[TX("\u9009\u62E9\u80CC\u666F\u97F3\u4E50")].join("")]),"\\n        ",E("view",{"class":"text-btn","data-tap":"closeBgm"},[[TX("\u6536\u8D77")].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"bgm-list"},[["\\n        ",E("view",{"class":"tap-card bgm-item "+(bgmMode === 'auto' ? 'on' : ''),"data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"useAuto"},[["\\n          ",E("view",{"class":"bgm-radio"},[[((bgmMode === 'auto')?(E("view",{"class":"bgm-dot"},[[].join("")])):(""))].join("")]),"\\n          ",E("view",{"class":"grow"},[["\\n            ",E("view",{"class":"bgm-name"},[[TX("\u8DDF\u968F\u6211\u7684\u4FE1\u4EF0\u504F\u597D")].join("")]),"\\n            ",E("view",{"class":"bgm-sub"},[[TX("\u6309\u300C"+(faithLabels?.[0])+"\u300D\u81EA\u52A8\u9009\u4E00\u9996")].join("")]),"\\n          "].join("")]),"\\n        "].join("")]),"\\n        ",((bgmTracks)||[]).map(function(item,index){return E("view",{"class":"tap-card bgm-item "+(bgmMode === item?.key ? 'on' : ''),"data-key":(item?.key),"data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"chooseTrack"},[["\\n          ",E("view",{"class":"bgm-radio"},[[((bgmMode === item?.key)?(E("view",{"class":"bgm-dot"},[[].join("")])):(""))].join("")]),"\\n          ",E("view",{"class":"grow"},[["\\n            ",E("view",{"class":"bgm-name"},[[TX((item?.name))].join("")]),"\\n          "].join("")]),"\\n        "].join("")]);}).join(""),"\\n        ",E("view",{"class":"tap-card bgm-item","data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"turnOff"},[["\\n          ",E("view",{"class":"bgm-radio"},[[((!bgmOn)?(E("view",{"class":"bgm-dot"},[[].join("")])):(""))].join("")]),"\\n          ",E("view",{"class":"grow"},[["\\n            ",E("view",{"class":"bgm-name"},[[TX("\u5173\u95ED\u97F3\u4E50")].join("")]),"\\n          "].join("")]),"\\n        "].join("")]),"\\n      "].join("")]),"\\n    "].join("")]),"\\n  "].join("")])):(""))].join("")]),"\\n"].join(""));}`);
        return __exprFn(E, TX, d);
      };
    }
  });

  // gen/renders/pages__favorites__favorites.cjs
  var require_pages_favorites_favorites = __commonJS({
    "gen/renders/pages__favorites__favorites.cjs"(exports, module) {
      var __exprFn;
      function __data(d) {
        return new Proxy(d || {}, {
          has: function(t, k) {
            if (typeof k === "symbol" || k === "E" || k === "TX" || k === "d") return Reflect.has(t, k);
            return true;
          },
          get: function(t, k) {
            if (typeof k === "symbol") return Reflect.get(t, k);
            return k in t ? t[k] : void 0;
          }
        });
      }
      module.exports = function(E, TX, d) {
        d = __data(d);
        if (!__exprFn) __exprFn = new Function("E", "TX", "d", 'with(d){return ([E("view",{"class":"page pad fav-page","style":(theme?.vars)},[["\\n  ",E("view",{"class":"head"},[["\\n    ",E("view",{"class":"h1"},[[TX("\u6536\u85CF\u5BFA\u89C2")].join("")]),"\\n    ",((count)?(E("view",{"class":"head-sub"},[[TX("\u5171 "+(count)+" \u5904 \xB7 \u70B9\u5F00\u53EF\u5728\u5BFA\u89C2\u9875\u62DC\u4E00\u62DC")].join("")])):(""))].join("")]),"\\n\\n  ",((count)?(E("view",{"class":"temple-list"},[["\\n    ",((list)||[]).map(function(item,index){return E("view",{"class":"temple-card","data-name":(item?.name),"data-region":(item?.regionName),"data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-tap":"openTemple"},[["\\n      ",E("view",{"class":"tc-photo"},[["\\n        ",E("img",{"class":"tc-img","src":(item?.img),"mode":"aspectFill"},[[].join("")]),"\\n        ",E("view",{"class":"tc-region"},[[TX((item?.regionName))].join("")]),"\\n        ",E("view",{"class":"photo-tag"},[[TX((item?.type))].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"tc-body"},[["\\n        ",E("view",{"class":"row-between"},[["\\n          ",E("view",{"class":"tc-name"},[[TX((item?.name))].join("")]),"\\n          ",E("view",{"class":"chev dark"},[[].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"tc-place"},[[TX((item?.place))].join("")]),"\\n        ",E("view",{"class":"tc-foot"},[["\\n          ",E("text",{"class":"tag"},[[TX((item?.type))].join("")]),"\\n          ",E("text",{"class":"unfav","data-name":(item?.name),"data-tap":"removeFav","data-catch-tap":"1","data-hover-class":"unfav-press","data-hover-start":"0","data-hover-stay":"80"},[[TX("\u53D6\u6D88\u6536\u85CF")].join("")]),"\\n        "].join("")]),"\\n      "].join("")]),"\\n    "].join("")]);}).join(""),"\\n  "].join("")])):((E("view",{"class":"empty-box"},[["\\n    ",E("view",{"class":"es-seal"},[[TX("\u85CF")].join("")]),"\\n    ",E("view",{"class":"es-title"},[[TX("\u8FD8\u6CA1\u6709\u6536\u85CF\u7684\u5BFA\u89C2")].join("")]),"\\n    ",E("view",{"class":"es-sub"},[[TX("\u5728\u300C\u4E00\u65B9\u5BFA\u89C2\u300D\u70B9\u56FE\u7247\u5DE6\u4E0A\u89D2\u7684\u661F\u6807\u5373\u53EF\u6536\u85CF\u3002\u62DC\u62DC\u65F6\u80FD\u5728\u300C\u6211\u7684\u6536\u85CF\u300D\u91CC\u76F4\u63A5\u9009\uFF0C\u8DE8\u6587\u5316\u533A\u4E5F\u884C\u3002")].join("")]),"\\n    ",E("view",{"class":"btn btn-primary es-btn","data-hover-class":"btn-hover","data-tap":"goTemples"},[[TX("\u53BB\u4E00\u65B9\u5BFA\u89C2\u770B\u770B")].join("")]),"\\n  "].join("")])))),E("view",{"class":"foot-note"},[[TX("\u6536\u85CF\u53EA\u4FDD\u5B58\u5728\u8FD9\u53F0\u624B\u673A\u4E0A\uFF0C\u6362\u8BBE\u5907\u6216\u6E05\u9664\u6570\u636E\u4F1A\u4E22\u5931\u3002")].join("")]),"\\n"].join("")])].join(""));}');
        return __exprFn(E, TX, d);
      };
    }
  });

  // gen/renders/pages__service__service.cjs
  var require_pages_service_service = __commonJS({
    "gen/renders/pages__service__service.cjs"(exports, module) {
      var __exprFn;
      function __data(d) {
        return new Proxy(d || {}, {
          has: function(t, k) {
            if (typeof k === "symbol" || k === "E" || k === "TX" || k === "d") return Reflect.has(t, k);
            return true;
          },
          get: function(t, k) {
            if (typeof k === "symbol") return Reflect.get(t, k);
            return k in t ? t[k] : void 0;
          }
        });
      }
      module.exports = function(E, TX, d) {
        d = __data(d);
        if (!__exprFn) __exprFn = new Function("E", "TX", "d", `with(d){return ([E("view",{"class":"page svc","style":(theme?.vars)},[["\\n  ",E("view",{"class":"svc-head"},[["\\n    ",E("view",{"class":"svc-title"},[[TX("\u5BFA\u89C2\u5BA2\u670D")].join("")]),"\\n    ",E("view",{"class":"svc-sub"},[[TX((temple ? temple + ' \xB7 ' : '')+(orderNo ? '\u8BA2\u5355 ' + orderNo : '\u5728\u7EBF')+" \xB7 \u901A\u5E38\u5728 5 \u5206\u949F\u5185\u56DE\u590D")].join("")]),"\\n  "].join("")]),"\\n\\n  ",E("scroll-view",{"class":"svc-body","scroll-y":"","scroll-into-view":(anchor)},[["\\n    ",E("view",{"class":"svc-day"},[[TX("\u4ECA\u5929")].join("")]),"\\n\\n    ",((msgs)||[]).map(function(item,index){return E("view",{"class":"msg "+(item?.from === 'me' ? 'me' : ''),"id":"msg-"+(item?.id)},[["\\n      ",((item?.from === 'cs')?(E("view",{"class":"ava"},[[TX("\u5BA2")].join("")])):("")),E("view",{"class":"bubble"},[[TX((item?.text))].join("")]),"\\n    "].join("")]);}).join(""),"\\n\\n    ",((typing)?(E("view",{"class":"msg","id":"typing"},[["\\n      ",E("view",{"class":"ava"},[[TX("\u5BA2")].join("")]),"\\n      ",E("view",{"class":"bubble typing"},[["\\n        ",E("view",{"class":"dot"},[[].join("")]),"\\n        ",E("view",{"class":"dot d2"},[[].join("")]),"\\n        ",E("view",{"class":"dot d3"},[[].join("")]),"\\n      "].join("")]),"\\n    "].join("")])):("")),E("view",{"class":"svc-tail"},[[].join("")]),"\\n  "].join("")]),"\\n\\n  ",((showQuick)?(E("scroll-view",{"class":"svc-quick","scroll-x":""},[["\\n    ",((quick)||[]).map(function(item,index){return E("view",{"class":"q-chip","data-text":(item),"data-hover-class":"q-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"tapQuick"},[[TX((item))].join("")]);}).join(""),"\\n  "].join("")])):("")),E("view",{"class":"svc-bar"},[["\\n    ",E("input",{"class":"svc-input","value":(draft),"placeholder":"\u8BF4\u8BF4\u4F60\u9047\u5230\u7684\u95EE\u9898\u2026","placeholder-class":"svc-ph","confirm-type":"send","data-input":"onInput","data-confirm":"send","cursor-spacing":"24","adjust-position":""},[[].join("")]),"\\n    ",E("view",{"class":"svc-send "+(draft ? '' : 'off'),"data-tap":"send"},[[TX("\u53D1\u9001")].join("")]),"\\n  "].join("")]),"\\n"].join("")])].join(""));}`);
        return __exprFn(E, TX, d);
      };
    }
  });

  // gen/renders/pkgFlow__pages__flow__flow.cjs
  var require_pkgFlow_pages_flow_flow = __commonJS({
    "gen/renders/pkgFlow__pages__flow__flow.cjs"(exports, module) {
      var __exprFn;
      function __data(d) {
        return new Proxy(d || {}, {
          has: function(t, k) {
            if (typeof k === "symbol" || k === "E" || k === "TX" || k === "d") return Reflect.has(t, k);
            return true;
          },
          get: function(t, k) {
            if (typeof k === "symbol") return Reflect.get(t, k);
            return k in t ? t[k] : void 0;
          }
        });
      }
      module.exports = function(E, TX, d) {
        d = __data(d);
        if (!__exprFn) __exprFn = new Function("E", "TX", "d", `with(d){return ([E("view",{"class":"page flow "+(step === 3 || step === 4 ? 'dark-step' : '')+" "+(isCover ? 'card-dark' : ''),"style":(theme?.vars)+(step === 3 || step === 4 ? ';background:' + theme?.primary : '')},[["\\n  ",((activeDeckIndex >= 0 || activeDeckIndexForGod >= 0)?(E("view",{"class":"deck-dim","data-tap":"closeDeckCard","data-catch-tap":"1","data-touchmove":"noop","data-catch-touchmove":"1"},[[].join("")])):("")),E("view",{"class":"flow-head "+(step === 4 ? 'no-title' : ''),"style":"padding-top:"+(top)+"px"},[["\\n    ",E("view",{"class":"row-between nav-row"},[["\\n      ",E("view",{"class":"back-btn "+(step === 3 || step === 4 || isCover ? 'light' : ''),"data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-tap":"prevStep"},[["\\n        ",E("img",{"class":"back-ico","src":(step === 3 || step === 4 || isCover ? '/images/icons/back-light.png' : '/images/icons/back-dark.png'),"mode":"aspectFit"},[[].join("")]),"\\n        ",E("text",{},[[TX("\u4E0A\u4E00\u6B65")].join("")]),"\\n      "].join("")]),"\\n    "].join("")]),"\\n\\n    ",((step !== 4)?(E("view",{"class":"flow-title "+(step === 3 || step === 4 || isCover ? 'light' : '')},[[TX((title))].join("")])):("")),E("view",{"class":"steps"},[["\\n      ",((stepDots)||[]).map(function(item,index){return E("view",{"class":"s-dot "+(index <= step ? 'on' : '')+" "+(step === 3 || step === 4 || isCover ? 'light' : '')},[[].join("")]);}).join(""),"\\n    "].join("")]),"\\n  "].join("")]),"\\n\\n  ","\\n  ",((step === 0)?(E("view",{"class":"step-body"},[["\\n    ",E("view",{"class":"target-stage"},[["\\n      ",E("view",{"class":"target-grid"},[["\\n        ",E("view",{"class":"target-card "+(targetName === '\u81EA\u5DF1' ? 'selected' : ''),"data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-name":"\u81EA\u5DF1","data-tap":"chooseTarget"},[["\\n          ",E("view",{"class":"target-art"},[[E("img",{"class":"target-img","src":"/images/ui/self.webp","mode":"aspectFit"},[[].join("")])].join("")]),"\\n          ",E("view",{"class":"target-copy"},[["\\n            ",E("view",{"class":"target-name"},[[TX("\u4E3A\u81EA\u5DF1\u7948\u798F")].join("")]),"\\n            ",E("view",{"class":"target-tip"},[[E("view",{},[[TX("\u795D\u798F\u5148\u7559")].join("")]),E("view",{},[[TX("\u7ED9\u81EA\u5DF1")].join("")])].join("")]),"\\n          "].join("")]),"\\n          ",E("view",{"class":"radio"},[[((targetName === '\u81EA\u5DF1')?(E("view",{"class":"radio-dot"},[[].join("")])):(""))].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"target-card "+(targetName === '\u4EB2\u53CB' ? 'selected' : ''),"data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-name":"\u4EB2\u53CB","data-tap":"chooseTarget"},[["\\n          ",E("view",{"class":"target-art"},[[E("img",{"class":"target-img","src":"/images/ui/friend.webp","mode":"aspectFit"},[[].join("")])].join("")]),"\\n          ",E("view",{"class":"target-copy"},[["\\n            ",E("view",{"class":"target-name"},[[TX("\u4E3A\u4EB2\u53CB\u7948\u798F")].join("")]),"\\n            ",E("view",{"class":"target-tip"},[[E("view",{},[[TX("\u795D\u798F\u5BC4\u7ED9")].join("")]),E("view",{},[[TX("\u7275\u6302\u7684\u4EBA")].join("")])].join("")]),"\\n          "].join("")]),"\\n          ",E("view",{"class":"radio"},[[((targetName === '\u4EB2\u53CB')?(E("view",{"class":"radio-dot"},[[].join("")])):(""))].join("")]),"\\n        "].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"btn btn-primary target-next","data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-tap":"toStep1"},[[TX("\u5E26\u7740\u5FC3\u613F\uFF0C\u7EE7\u7EED")].join("")]),"\\n    "].join("")]),"\\n  "].join("")])):("")),"\\n  ",((step === 1)?(E("view",{"class":"step-body"},[["\\n    ",((stage === 'source')?(E("view",{"class":"paths"},[["\\n      ",E("view",{"class":"path-card "+(startFrom === 'fav' ? 'selected' : '')+" "+(favTemples?.length ? '' : 'is-empty'),"data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-source":"fav","data-tap":"pickSource"},[["\\n        ",E("view",{"class":"path-art"},[[E("view",{"class":"src-seal"},[[TX("\u85CF")].join("")])].join("")]),"\\n        ",E("view",{"class":"path-copy"},[["\\n          ",E("view",{"class":"path-title"},[[TX("\u4ECE\u6536\u85CF\u91CC\u9009")].join("")]),"\\n          ",((favTemples?.length)?(E("view",{"class":"path-sub"},[[TX("\u5DF2\u6536 "+(favTemples?.length)+" \u5904")].join("")])):((E("view",{"class":"path-sub"},[[TX("\u8FD8\u6CA1\u6709\u6536\u85CF")].join("")])))),((favTemples?.length)?(E("view",{"class":"path-kicker"},[[TX("\u65E7\u5730\uFF0C\u518D\u7EED\u4E00\u70B7\u9999")].join("")])):(""))].join("")]),"\\n        ",E("view",{"class":"path-radio"},[[((startFrom === 'fav')?(E("view",{"class":"path-radio-dot"},[[].join("")])):(""))].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"path-card "+(startFrom === 'region' ? 'selected' : ''),"data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-source":"region","data-tap":"pickSource"},[["\\n        ",E("view",{"class":"path-art"},[[E("view",{"class":"src-seal"},[[TX("\u5BFA")].join("")])].join("")]),"\\n        ",E("view",{"class":"path-copy"},[["\\n          ",E("view",{"class":"path-title"},[[TX("\u672C\u533A\u81EA\u7531\u9009")].join("")]),"\\n          ",E("view",{"class":"path-sub"},[[TX((regionName))].join("")]),"\\n          ",E("view",{"class":"path-kicker"},[[TX("\u5171 "+(temples?.length)+" \u5904\u5BFA\u89C2")].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"path-radio"},[[((startFrom === 'region')?(E("view",{"class":"path-radio-dot"},[[].join("")])):(""))].join("")]),"\\n      "].join("")]),"\\n    "].join("")])):("")),((stage === 'source')?(E("view",{"class":"btn btn-primary path-next "+(startFrom ? '' : 'is-disabled'),"data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-tap":"confirmSource"},[[TX("\u7EE7\u7EED")].join("")])):("")),((stage === 'method')?(E("view",{"class":"paths"},[["\\n      ",E("view",{"class":"path-card "+(pathMode === 'temple' ? 'selected' : ''),"data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-mode":"temple","data-tap":"choosePath"},[["\\n        ",E("view",{"class":"path-art"},[["\\n          ",E("img",{"class":"path-img","src":"/images/ui/temple.webp","mode":"aspectFit"},[[].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"path-copy"},[["\\n          ",E("view",{"class":"path-title"},[[TX("\u6309\u5BFA\u89C2\u9009\u62E9")].join("")]),"\\n          ",E("view",{"class":"path-sub"},[[TX("\u5148\u9009\u4E00\u5EA7\u5BFA\u89C2\uFF0C\u518D\u9009\u6BBF\u5185\u795E\u660E")].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"path-radio"},[[((pathMode === 'temple')?(E("view",{"class":"path-radio-dot"},[[].join("")])):(""))].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"path-card "+(pathMode === 'matter' ? 'selected' : ''),"data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-mode":"matter","data-tap":"choosePath"},[["\\n        ",E("view",{"class":"path-art"},[["\\n          ",E("img",{"class":"path-img","src":"/images/ui/matter.webp","mode":"aspectFit"},[[].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"path-copy"},[["\\n          ",E("view",{"class":"path-title"},[[TX("\u6309\u7948\u798F\u4E8B\u9879\u9009\u62E9")].join("")]),"\\n          ",E("view",{"class":"path-sub"},[[TX("\u5148\u8BF4\u5FC3\u613F\uFF0C\u518D\u627E\u5BF9\u5E94\u795E\u660E")].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"path-radio"},[[((pathMode === 'matter')?(E("view",{"class":"path-radio-dot"},[[].join("")])):(""))].join("")]),"\\n      "].join("")]),"\\n    "].join("")])):("")),((stage === 'method')?(E("view",{"class":"btn btn-primary path-next "+(pathMode ? '' : 'is-disabled'),"data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-tap":"confirmPath"},[[TX("\u7EE7\u7EED")].join("")])):("")),((stage === 'list' && mode === 'temple')?(E("view",{"class":"list-block"},[["\\n      ",E("view",{"class":"deck-tabs"},[["\\n        ",E("view",{"class":"deck-tab "+(deckSource === 'region' ? 'on' : ''),"data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-source":"region","data-tap":"switchDeckSource"},[[TX("\u672C\u533A\u5BFA\u89C2")].join("")]),"\\n        ",E("view",{"class":"deck-tab "+(deckSource === 'fav' ? 'on' : ''),"data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-source":"fav","data-tap":"switchDeckSource"},[["\\n          ",E("text",{},[[TX("\u6211\u7684\u6536\u85CF")].join("")]),"\\n          ",((favTemples?.length)?(E("text",{"class":"deck-tab-num"},[[TX((favTemples?.length))].join("")])):(""))].join("")]),"\\n      "].join("")]),"\\n      ",((deckSource === 'fav' && !deckTemples?.length)?(E("view",{"class":"deck-empty"},[[TX("\\n        \u8FD8\u6CA1\u6709\u6536\u85CF\u7684\u5BFA\u89C2\u3002\u5728\u5BFA\u89C2\u4ECB\u7ECD\u9875\u70B9\u53F3\u4E0A\u89D2\u7684\u6536\u85CF\uFF0C\u8FD9\u91CC\u5C31\u80FD\u76F4\u63A5\u9009\u3002\\n      ")].join("")])):("")),E("view",{"class":"temple-deck"},[["\\n        ",((deckTemples)||[]).map(function(item,index){return E("view",{"class":"mini-temple "+(activeDeckIndex === index ? 'is-open' : ''),"data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-name":(item?.name),"data-index":(index),"data-tap":"tapTempleCard","style":"margin-top:"+(index === 0 || index === activeDeckIndex + 1 ? 0 : -56)+"rpx;z-index:"+(activeDeckIndex === index ? 99 : index + 1)},[["\\n          ",E("view",{"class":"mt-copy"},[["\\n            ",E("view",{"class":"mt-top"},[["\\n              ",E("text",{"class":"mt-place"},[[TX((item?.place))].join("")]),"\\n              ",((item?.regionName && deckSource === 'fav')?(E("text",{"class":"mt-region"},[[TX((item?.regionName))].join("")])):("")),E("text",{"class":"mt-num"},[[TX((index + 1)+" / "+(deckTemples?.length))].join("")]),"\\n            "].join("")]),"\\n            ",E("view",{"class":"mt-name"},[[TX((item?.name))].join("")]),"\\n            ",E("view",{"class":"mt-meta"},[[TX((item?.type)+" \xB7 \u6BBF\u5185 "+(item?.gods?.length)+" \u4F4D\u795E\u660E")].join("")]),"\\n            ",((item?.desc)?(E("view",{"class":"mt-desc"},[[TX((item?.desc))].join("")])):(""))].join("")]),"\\n          ",E("view",{"class":"mt-photo"},[[E("img",{"class":"mt-img","src":(item?.img),"mode":"aspectFill"},[[].join("")])].join("")]),"\\n        "].join("")]);}).join(""),"\\n      "].join("")]),"\\n    "].join("")])):("")),((stage === 'list' && mode === 'matter')?(E("view",{"class":"list-block"},[["\\n      ",E("scroll-view",{"scroll-x":"","class":"chips"},[["\\n        ",((categories)||[]).map(function(item,index){return E("view",{"class":"chip "+(matter === item ? 'selected' : ''),"data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-matter":(item),"data-tap":"pickMatter","style":(matter === item ? 'background:' + theme?.primary + ';color:' + theme?.onPrimary + ';border-color:' + theme?.primary : '')},[[TX((item))].join("")]);}).join(""),"\\n      "].join("")]),"\\n      ",E("view",{"class":"god-grid"},[["\\n        ",((gods)||[]).map(function(item,index){return E("view",{"class":"god-card","data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-name":(item?.name),"data-tap":"pickGodByEvent"},[["\\n          ",E("view",{"class":"god-card-img"},[[E("img",{"class":"gc-img","src":(item?.img),"mode":"aspectFit"},[[].join("")])].join("")]),"\\n          ",E("view",{"class":"god-card-name"},[[TX((item?.name))].join("")]),"\\n          ",((item?.wishText)?(E("view",{"class":"god-card-tag"},[[TX("\u53EF\u7948 "+(item?.wishText))].join("")])):("")),((item?.intro)?(E("view",{"class":"god-card-p"},[[TX((item?.intro))].join("")])):(""))].join("")]);}).join(""),"\\n      "].join("")]),"\\n    "].join("")])):("")),((stage === 'gods')?(E("view",{"class":"list-block"},[["\\n      ",E("view",{"class":"sel-temple"},[["\\n        ",E("view",{"class":"st-seal"},[[TX("\u5E99")].join("")]),"\\n        ",E("view",{"class":"grow"},[["\\n          ",E("view",{"class":"st-name"},[[TX((temple?.name))].join("")]),"\\n          ",E("view",{"class":"st-meta"},[[TX((temple?.place)+" \xB7 "+(temple?.type))].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"st-hint"},[[TX("\u9009\u62E9\u4E00\u4F4D\u795E\u660E")].join("")]),"\\n      "].join("")]),"\\n      ",((regionBorrowed)?(E("view",{"class":"st-region-tip"},[[TX("\u8FD9\u4F4D\u5BFA\u89C2\u5C5E\u300C"+(templeRegionName)+"\u300D\u6587\u5316\u533A\uFF0C\u672C\u6D41\u7A0B\u5185\u5DF2\u6362\u6210\u8BE5\u533A\u914D\u8272\uFF0C\u79BB\u5F00\u540E\u4ECD\u662F\u672C\u533A\u3002")].join("")])):("")),E("view",{"class":"god-grid"},[["\\n        ",((templeGods)||[]).map(function(item,index){return E("view",{"class":"god-card","data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-name":(item?.name),"data-tap":"pickGodByEvent"},[["\\n          ",E("view",{"class":"god-card-img"},[[E("img",{"class":"gc-img","src":(item?.img),"mode":"aspectFit"},[[].join("")])].join("")]),"\\n          ",E("view",{"class":"god-card-name"},[[TX((item?.name))].join("")]),"\\n          ",((item?.wishText)?(E("view",{"class":"god-card-tag"},[[TX("\u53EF\u7948 "+(item?.wishText))].join("")])):("")),((item?.intro)?(E("view",{"class":"god-card-p"},[[TX((item?.intro))].join("")])):(""))].join("")]);}).join(""),"\\n      "].join("")]),"\\n    "].join("")])):("")),((stage === 'templesForGod')?(E("view",{"class":"list-block"},[["\\n      ",E("view",{"class":"link-back with-chev","data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-tap":"changePath"},[["\\n        ",E("view",{"class":"chev-back"},[[].join("")]),"\\n        ",E("text",{},[[TX("\u91CD\u65B0\u9009\u62E9\u7948\u613F")].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"temple-deck"},[["\\n        ",((templesForGod)||[]).map(function(item,index){return E("view",{"class":"mini-temple "+(activeDeckIndexForGod === index ? 'is-open' : ''),"data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-name":(item?.name),"data-index":(index),"data-tap":"tapTempleForGodCard","style":"margin-top:"+(index === 0 || index === activeDeckIndexForGod + 1 ? 0 : -56)+"rpx;z-index:"+(activeDeckIndexForGod === index ? 99 : index + 1)},[["\\n          ",E("view",{"class":"mt-copy"},[["\\n            ",E("view",{"class":"mt-top"},[["\\n              ",E("text",{"class":"mt-place"},[[TX((item?.place))].join("")]),"\\n              ",E("text",{"class":"mt-num"},[[TX((index + 1)+" / "+(templesForGod?.length))].join("")]),"\\n            "].join("")]),"\\n            ",E("view",{"class":"mt-name"},[[TX((item?.name))].join("")]),"\\n            ",E("view",{"class":"mt-meta"},[[TX((item?.type)+" \xB7 \u6BBF\u5185 "+(item?.gods?.length)+" \u4F4D\u795E\u660E")].join("")]),"\\n            ",((item?.desc)?(E("view",{"class":"mt-desc"},[[TX((item?.desc))].join("")])):(""))].join("")]),"\\n          ",E("view",{"class":"mt-photo"},[[E("img",{"class":"mt-img","src":(item?.img),"mode":"aspectFill"},[[].join("")])].join("")]),"\\n        "].join("")]);}).join(""),"\\n      "].join("")]),"\\n    "].join("")])):("")),((stage === 'confirmed')?(E("view",{"class":"confirm-stage"},[["\\n      ",E("view",{"class":"confirm-list"},[["\\n        ",E("view",{"class":"confirm-panel"},[["\\n          ",E("view",{"class":"cp-photo"},[["\\n            ",E("img",{"class":"cp-img","src":(temple?.img),"mode":"aspectFill"},[[].join("")]),"\\n          "].join("")]),"\\n          ",E("view",{"class":"cp-body"},[["\\n            ",E("view",{"class":"cp-eyebrow"},[["\\n              ",E("view",{"class":"cp-seal"},[[TX("\u5E99")].join("")]),"\\n              ",E("text",{},[[TX("\u5DF2\u9009\u62E9\u7684\u5BFA\u89C2")].join("")]),"\\n            "].join("")]),"\\n            ",E("view",{"class":"cp-name"},[[TX((temple?.name))].join("")]),"\\n            ",E("view",{"class":"cp-meta"},[[TX((temple?.place)+" \xB7 "+(temple?.type))].join("")]),"\\n            ",E("view",{"class":"cp-desc"},[[TX((temple?.desc))].join("")]),"\\n          "].join("")]),"\\n        "].join("")]),"\\n\\n        ",E("view",{"class":"confirm-panel god-panel"},[["\\n          ",E("view",{"class":"cp-god-art"},[["\\n            ",E("img",{"class":"cp-god-img","src":(godImg),"mode":"aspectFit"},[[].join("")]),"\\n          "].join("")]),"\\n          ",E("view",{"class":"cp-body"},[["\\n            ",E("view",{"class":"cp-eyebrow"},[["\\n              ",E("view",{"class":"cp-seal wish"},[[TX("\u795E")].join("")]),"\\n              ",E("text",{},[[TX("\u5DF2\u9009\u62E9\u7684\u795E\u660E")].join("")]),"\\n            "].join("")]),"\\n            ",E("view",{"class":"cp-name"},[[TX((godName))].join("")]),"\\n            ",((godWish)?(E("view",{"class":"cp-wish"},[[TX("\u53EF\u7948 "+(godWish))].join("")])):("")),E("view",{"class":"cp-desc"},[[TX((godIntro))].join("")]),"\\n          "].join("")]),"\\n        "].join("")]),"\\n      "].join("")]),"\\n\\n      ",E("view",{"class":"confirm-actions"},[["\\n        ",E("view",{"class":"btn btn-primary confirm-next","data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-tap":"toStep2"},[[TX("\u786E\u8BA4\uFF0C\u51C6\u5907\u4F9B\u54C1")].join("")]),"\\n        ",E("view",{"class":"link-back center confirm-change","data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-tap":"changeSelection"},[[TX("\u8FD4\u56DE\u4FEE\u6539\u9009\u62E9")].join("")]),"\\n      "].join("")]),"\\n    "].join("")])):(""))].join("")])):("")),"\\n  ",((step === 2)?(E("view",{"class":"step-body"},[["\\n    ",E("view",{"class":"rule-banner"},[["\\n      ",E("view",{"class":"rb-seal"},[[TX("!")].join("")]),"\\n      ",E("view",{"class":"grow"},[["\\n        ",E("view",{"class":"rb-title"},[[TX((temple?.name)+" \xB7 \u4F9B\u54C1\u6307\u5F15")].join("")]),"\\n        ",E("view",{"class":"rb-p"},[[TX((ruleText))].join("")]),"\\n      "].join("")]),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"row-between offering-tools"},[["\\n      ",E("scroll-view",{"scroll-x":"","class":"chips grow"},[["\\n        ",((offeringKinds)||[]).map(function(item,index){return E("view",{"class":"chip "+(offeringFilter === item ? 'selected' : ''),"data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-kind":(item),"data-tap":"filterOffering","style":(offeringFilter === item ? 'background:' + theme?.primary + ';color:' + theme?.onPrimary + ';border-color:' + theme?.primary : '')},[[TX((item))].join("")]);}).join(""),"\\n      "].join("")]),"\\n    "].join("")]),"\\n    ",E("view",{"class":"selected-count"},[[TX("\u5DF2\u9009 "),E("text",{"class":"sc-num"},[[TX((chosenCount))].join("")]),TX(" / 9")].join("")]),"\\n\\n    ",((meatNote && !meatBlocked && offeringFilter === '\u8089\u98DF')?(E("view",{"class":"meat-note"},[["\\n      ",E("view",{"class":"mn-tag"},[[TX("\u8364\u98DF")].join("")]),"\\n      ",E("view",{"class":"mn-body"},[["\\n        ",E("view",{"class":"mn-text"},[[TX((meatNote))].join("")]),"\\n      "].join("")]),"\\n    "].join("")])):("")),((!offerings?.length)?(E("view",{"class":"offering-empty"},[[TX("\u8FD9\u4E00\u7C7B\u672C\u6B21\u4E0D\u5F00\u653E\uFF0C\u6362\u4E00\u7C7B\u6E05\u4F9B\uFF0C\u540C\u6837\u662F\u4E00\u7247\u5FC3\u610F\u3002")].join("")])):("")),E("view",{"class":"offering-grid"},[["\\n      ",((offerings)||[]).map(function(item,index){return E("view",{"class":"offering-card "+(item?.selected ? 'selected' : '')+" "+(item?.locked ? 'locked' : '')+" "+(item?.disallowed ? 'disallowed' : ''),"data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-name":(item?.name),"data-tap":"pickOffering"},[["\\n        ",E("view",{"class":"oc-art","style":(item?.selected ? 'border-color:' + theme?.primary : '')},[["\\n          ",((item?.art)?(E("img",{"class":"oc-img","src":(item?.art),"mode":"aspectFit"},[[].join("")])):((E("view",{"class":"oc-glyph","style":(item?.selected ? 'color:' + theme?.primary + ';border-color:' + theme?.primary : '')},[[TX((item?.glyph))].join("")])))),((item?.locked)?(E("view",{"class":"oc-lock"},[[TX("Lv."+(item?.lv))].join("")])):("")),((item?.selected)?(E("view",{"class":"oc-check"},[[TX("\u2713")].join("")])):(""))].join("")]),"\\n        ",E("view",{"class":"oc-name"},[[TX((item?.name))].join("")]),"\\n        ",((item?.disallowed)?(E("view",{"class":"oc-desc"},[[TX((item?.disallowReason))].join("")])):(((item?.locked)?(E("view",{"class":"oc-desc"},[[TX("Lv."+(item?.lv)+" \u89E3\u9501")].join("")])):(((item?.desc)?(E("view",{"class":"oc-desc"},[[TX((item?.desc))].join("")])):(""))))))].join("")]);}).join(""),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"incense-picker"},[["\\n      ",E("view",{"class":"ip-head"},[["\\n        ",E("view",{"class":"ip-title"},[[TX("\u9009\u4E00\u70B7\u9999")].join("")]),"\\n        ",E("view",{"class":"ip-req"},[[TX("\u5FC5\u9009 \xB7 \u9650\u4E00\u70B7")].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"ip-sub"},[[TX("\u5F53\u524D\u798F\u6811 Lv."+(level)+" \xB7 \u9999\u968F\u7B49\u7EA7\u89E3\u9501")].join("")]),"\\n      ",E("view",{"class":"ip-grid"},[["\\n        ",((incenseOptions)||[]).map(function(item,index){return E("view",{"class":"ip-card "+(item?.selected ? 'selected' : '')+" "+(item?.locked ? 'locked' : ''),"data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-id":(item?.id),"data-tap":"pickIncense"},[["\\n          ",E("view",{"class":"ip-art","style":(item?.selected ? 'border-color:' + theme?.primary : '')},[["\\n            ",E("img",{"class":"ip-img","src":(item?.art),"mode":"heightFix"},[[].join("")]),"\\n            ",((item?.locked)?(E("view",{"class":"ip-lock"},[[TX("Lv."+(item?.lv))].join("")])):("")),((item?.selected)?(E("view",{"class":"ip-check"},[[TX("\u2713")].join("")])):(""))].join("")]),"\\n          ",E("view",{"class":"ip-name"},[[TX((item?.name))].join("")]),"\\n          ",E("view",{"class":"ip-desc "+(item?.locked ? 'muted' : '')},[[TX((item?.stateText))].join("")]),"\\n        "].join("")]);}).join(""),"\\n      "].join("")]),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"flow-footer"},[["\\n      ",E("view",{"class":"btn btn-primary "+(chosenCount && incenseId ? '' : 'btn-disabled'),"data-hover-class":(chosenCount && incenseId ? 'press' : 'none'),"data-hover-start":"0","data-hover-stay":"80","data-tap":"toStep3"},[[TX("\u4F9B\u54C1\u5907\u597D\u4E86\uFF0C\u53BB\u62DC\u62DC")].join("")]),"\\n    "].join("")]),"\\n  "].join("")])):("")),"\\n  ",((step === 3)?(E("view",{"class":"step-body gesture-step"},[["\\n    ",E("view",{"class":"gesture-scene"},[["\\n      ",E("view",{"class":"gesture-halo"},[[].join("")]),"\\n      ",E("view",{"class":"gesture-art "+(shaking ? 'is-shaking' : '')+" "+(bowing ? 'is-bowing' : '')},[["\\n        ",E("img",{"class":"ga-img","src":(gestureImg),"mode":"aspectFit"},[[].join("")]),"\\n      "].join("")]),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"gesture-guide "+(bowing ? 'is-done' : '')},[[TX((bowing ? '\u4E00\u62DC\u793C\u6210' : '\u53CC\u624B\u5408\u5341\uFF0C\u628A\u624B\u673A\u5408\u5728\u638C\u5FC3'))].join("")]),"\\n    ",E("view",{"class":"gesture-sub"},[[TX((bowing ? '\u9999\u706B\u5C06\u8D77\uFF0C\u9759\u5FC3\u7247\u523B' : shaking ? (bowTip || '\u7EE7\u7EED\u6447\u6643\uFF0C\u9759\u5FC3\u7948\u798F') : '\u8F7B\u8F7B\u6447\u6643 3 \u79D2\uFF0C\u9759\u5FC3\u7948\u798F'))].join("")]),"\\n    ",E("view",{"class":"gesture-bar"},[[E("view",{"class":"gesture-fill","style":"width: "+(shakePercent)+"%"},[[].join("")])].join("")]),"\\n\\n    ",((!bowing)?(E("view",{"class":"gesture-fallback-wrap"},[["\\n      ",E("view",{"class":"gesture-fallback","data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-tap":"tapBowFallback"},[[TX("\u5982\u679C\u4E0D\u65B9\u4FBF\u53CC\u624B\u5408\u5341\uFF0C\u53EF\u4EE5\u76F4\u63A5\u70B9\u51FB")].join("")]),"\\n    "].join("")])):(""))].join("")])):("")),"\\n  ",((step === 4)?(E("view",{"class":"step-body incense-screen","data-tap":"incenseNext"},[["\\n    ",E("view",{"class":"ritual-scene"},[["\\n      ",E("view",{"class":"ritual-focus"},[["\\n        ",E("view",{"class":"ritual-halo"},[[].join("")]),"\\n        ",((shrineImg)?(E("view",{"class":"ritual-shrine "+(shrineFrame ? 'has-frame' : '')},[["\\n          ",((shrineFrame)?(E("img",{"class":"rs-frame","src":(shrineFrame),"mode":"aspectFit"},[[].join("")])):("")),E("img",{"class":"rs-img","src":(shrineImg),"mode":"aspectFit"},[[].join("")]),"\\n        "].join("")])):(((plainArt)?(E("view",{"class":"ritual-plain"},[["\\n          ",E("img",{"class":"rp-img","src":(godImg),"mode":"aspectFit"},[[].join("")]),"\\n        "].join("")])):((E("view",{"class":"ritual-frame"},[["\\n          ",E("img",{"class":"ritual-img","src":(godImg),"mode":"aspectFill"},[[].join("")]),"\\n        "].join("")]))))))].join("")]),"\\n\\n      ",E("view",{"class":"ritual-incense "+(incensing ? 'lit' : '')},[["\\n        ",E("view",{"class":"ri-glow"},[[].join("")]),"\\n        ",((incenseBurnArt)?(E("view",{"class":"incense-art"},[["\\n          ",E("view",{"class":"ia-glow"},[[].join("")]),"\\n          ",E("img",{"class":"ia-img","src":(incenseBurnArt),"mode":"aspectFit"},[[].join("")]),"\\n          ",E("view",{"class":"ia-smoke ia-sm1"},[[].join("")]),"\\n          ",E("view",{"class":"ia-smoke ia-sm2"},[[].join("")]),"\\n          ",E("view",{"class":"ia-smoke ia-sm3"},[[].join("")]),"\\n        "].join("")])):("")),E("view",{"class":"ri-burner"},[["\\n          ",((!incenseBurnArt)?(E("view",{"class":"ri-sticks"},[["\\n            ",E("view",{"class":"ri-stick s1"},[[E("view",{"class":"ri-tip"},[[].join("")]),E("view",{"class":"ri-smoke sm1"},[[].join("")])].join("")]),"\\n            ",E("view",{"class":"ri-stick s2"},[[E("view",{"class":"ri-tip"},[[].join("")]),E("view",{"class":"ri-smoke sm2"},[[].join("")])].join("")]),"\\n            ",E("view",{"class":"ri-stick s3"},[[E("view",{"class":"ri-tip"},[[].join("")]),E("view",{"class":"ri-smoke sm3"},[[].join("")])].join("")]),"\\n          "].join("")])):("")),((!burnerImg)?(E("view",{"class":"ri-bowl"},[[].join("")])):("")),((burnerImg)?(E("img",{"class":"ri-burner-img","src":(burnerImg),"mode":"aspectFit"},[[].join("")])):(""))].join("")]),"\\n      "].join("")]),"\\n\\n      ",E("view",{"class":"incense-caption "+(incensing ? 'is-lit' : '')},[[TX("\u9999\u706B\u5DF2\u8D77\uFF0C\u9759\u5FC3\u7247\u523B")].join("")]),"\\n      ",E("view",{"class":"incense-sub"},[[TX("\u5FC3\u613F\u6B63\u5728\u9001\u5F80\u795E\u660E")].join("")]),"\\n\\n      ",E("view",{"class":"altar-stage"},[["\\n        ",((altarRows)||[]).map(function(row,index){return E("view",{"class":"altar-row "+(row?.cls)},[["\\n          ",((row?.items)||[]).map(function(it,index){return E("view",{"class":"ao-item"},[["\\n            ",((it?.art)?(E("img",{"class":"ao-img","src":(it?.art),"mode":"aspectFit"},[[].join("")])):((E("view",{"class":"ao-glyph"},[[TX((it?.name))].join("")]))))].join("")]);}).join(""),"\\n        "].join("")]);}).join(""),"\\n      "].join("")]),"\\n\\n      ",((incenseReady)?(E("view",{"class":"incense-next"},[["\\n        ",E("view",{"class":"in-ripple"},[[E("view",{"class":"in-dot"},[[].join("")])].join("")]),"\\n        ",E("text",{"class":"in-text"},[[TX("\u70B9\u51FB\u753B\u9762\u4EFB\u610F\u4F4D\u7F6E\u8FDB\u884C\u4E0B\u4E00\u6B65")].join("")]),"\\n      "].join("")])):(""))].join("")]),"\\n  "].join("")])):("")),"\\n  ",((step === 5)?(E("view",{"class":"step-body wish-page"},[["\\n    ",E("view",{"class":"wish-card"},[["\\n      ",E("img",{"class":"wish-card-bg","src":"/images/ui/wish-card.webp","mode":"widthFix"},[[].join("")]),"\\n      ",E("view",{"class":"wish-card-inner "+(targetName === '\u4EB2\u53CB' ? 'has-relation' : '')},[["\\n        ",((targetName === '\u4EB2\u53CB')?(E("view",{"class":"field-label"},[["\\n          ",E("view",{"class":"fl-text"},[[TX("\u628A\u795D\u798F\u9001\u7ED9\u8C01\uFF1F")].join("")]),"\\n          ",E("input",{"class":"field-input","placeholder":"\u586B\u5199\u79F0\u547C\u6216\u5173\u7CFB\uFF0C\u5982\uFF1A\u5988\u5988","placeholder-class":"ph","value":(relation),"maxlength":"20","data-input":"onRelation"},[[].join("")]),"\\n        "].join("")])):("")),E("view",{"class":"field-label wish-field"},[["\\n          ",E("view",{"class":"fl-text"},[[TX("\u6211\u7684\u5FC3\u613F")].join("")]),"\\n          ",E("textarea",{"class":"field-textarea wish-script","placeholder":"\u613F\u5BB6\u4EBA\u5E73\u5B89\u559C\u4E50\uFF0C\u613F\u81EA\u5DF1\u4ECE\u5BB9\u575A\u5B9A\u3002\u628A\u4F60\u7684\u5FC3\u613F\u5199\u5728\u8FD9\u91CC\u2026\u2026","placeholder-class":"wish-ph","maxlength":"200","value":(wish),"data-input":"onWish"},[[].join("")]),"\\n        "].join("")]),"\\n      "].join("")]),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"wish-prompts"},[["\\n      ",E("view",{"class":"prompt-title"},[[TX("\u7075\u611F\u5C0F\u7B3A\uFF0C\u70B9\u4E00\u4E0B\u5C31\u80FD\u7528")].join("")]),"\\n      ",E("view",{"class":"prompt-list"},[["\\n        ",((templates)||[]).map(function(item,index){return E("view",{"class":"template","data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-text":(item),"data-tap":"useTemplate"},[[TX((item))].join("")]);}).join(""),"\\n      "].join("")]),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"wish-footer"},[["\\n      ",E("view",{"class":"btn btn-primary "+(canContinue ? '' : 'btn-disabled'),"data-hover-class":(canContinue ? 'press' : 'none'),"data-hover-start":"0","data-hover-stay":"80","data-tap":"toFinish"},[[TX("\u5FC3\u613F\u5199\u597D\u4E86\uFF0C\u5B8C\u6210\u7948\u798F")].join("")]),"\\n    "].join("")]),"\\n  "].join("")])):("")),"\\n  ",((step === 6)?(E("view",{"class":"step-body success-step"},[["\\n    ",E("view",{"class":"success-emblem"},[[E("view",{"class":"se-check"},[[].join("")])].join("")]),"\\n    ",E("view",{"class":"success-reward"},[[TX("\u7948\u798F\u5B8C\u6210 \xB7 \u798F\u6C14 +30")].join("")]),"\\n    ",E("view",{"class":"success-name"},[[TX((summary?.deity)+" \xB7 "+(summary?.temple))].join("")]),"\\n\\n    ",E("view",{"class":"card"},[["\\n      ",E("view",{"class":"panel-label"},[[TX("\u8FD9\u4E00\u6B21\u7684\u5FC3\u610F")].join("")]),"\\n      ",E("view",{"class":"sum-row"},[[E("text",{"class":"sk"},[[TX("\u5FC3\u613F")].join("")]),E("text",{"class":"sv"},[[TX((summary?.wish))].join("")])].join("")]),"\\n      ",E("view",{"class":"sum-row"},[[E("text",{"class":"sk"},[[TX("\u5BF9\u8C61")].join("")]),E("text",{"class":"sv"},[[TX((summary?.target)+(summary?.relation ? ' \xB7 ' + summary?.relation : ''))].join("")])].join("")]),"\\n      ",E("view",{"class":"sum-row"},[[E("text",{"class":"sk"},[[TX("\u4F9B\u54C1")].join("")]),E("text",{"class":"sv"},[[TX((summary?.offeringsText))].join("")])].join("")]),"\\n      ",E("view",{"class":"sum-row"},[[E("text",{"class":"sk"},[[TX("\u9999")].join("")]),E("text",{"class":"sv"},[[TX((summary?.incenseText))].join("")])].join("")]),"\\n      ",E("view",{"class":"sum-row"},[[E("text",{"class":"sk"},[[TX("\u65F6\u95F4")].join("")]),E("text",{"class":"sv"},[[TX((summary?.time))].join("")])].join("")]),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"card proxy-card"},[["\\n      ",E("view",{"class":"panel-label"},[[TX("\u8BA9\u5FC3\u610F\uFF0C\u518D\u8D70\u8FD1\u4E00\u70B9")].join("")]),"\\n      ",E("view",{"class":"proxy-title"},[[TX("\u8BA9 "+(summary?.temple)+" \u7684\u5E08\u5085\uFF0C\u4EE3\u4F60\u5728\u6BBF\u524D\u4E0A\u9999")].join("")]),"\\n      ",E("view",{"class":"proxy-price"},[[TX("30\u5143 "),E("text",{},[[TX("/ \u6B21")].join("")])].join("")]),"\\n      ",E("view",{"class":"proxy-actions"},[["\\n        ",E("view",{"class":"btn btn-ghost","data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-tap":"finishAll"},[[TX("\u7ED3\u675F\u7948\u798F")].join("")]),"\\n        ",E("view",{"class":"btn btn-primary","data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-tap":"goProxy"},[[TX("\u4E86\u89E3\u4EE3\u7948\u798F")].join("")]),"\\n      "].join("")]),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"success-links"},[["\\n      ",E("view",{"class":"text-btn","data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-tap":"goHistory"},[[TX("\u770B\u770B\u8FC7\u5F80\u7684\u5FC3\u613F"),E("view",{"class":"chev-r"},[[].join("")])].join("")]),"\\n    "].join("")]),"\\n  "].join("")])):("")),E("view",{"class":"tab-gap"},[[].join("")]),"\\n\\n  ","\\n  ",((wishTying)?(E("view",{"class":"tie-screen "+(wishTieOut ? 'is-out' : ''),"data-tap":"noop","data-catch-tap":"1","data-touchmove":"noop","data-catch-touchmove":"1"},[["\\n    ",E("view",{"class":"tie-wash"},[[].join("")]),"\\n    ",E("view",{"class":"tie-spark s1"},[[].join("")]),"\\n    ",E("view",{"class":"tie-spark s2"},[[].join("")]),"\\n    ",E("view",{"class":"tie-spark s3"},[[].join("")]),"\\n    ",E("view",{"class":"tie-spark s4"},[[].join("")]),"\\n    ",E("view",{"class":"tie-spark s5"},[[].join("")]),"\\n    ",E("view",{"class":"tie-spark s6"},[[].join("")]),"\\n\\n    ",E("view",{"class":"tie-copy"},[["\\n      ",E("view",{"class":"tie-eyebrow"},[[TX("\u5FC3\u613F\u6B63\u5728\u4E0A\u6811")].join("")]),"\\n      ",E("view",{"class":"tie-title"},[[TX("\u628A\u5FC3\u613F\uFF0C\u7CFB\u4E0A\u798F\u6811")].join("")]),"\\n      ",E("view",{"class":"tie-sub"},[[TX("\u7EA2\u7EF3\u7CFB\u597D\uFF0C\u798F\u6C14\u5C31\u4F1A\u6162\u6162\u957F\u51FA\u6765")].join("")]),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"tie-stage"},[["\\n      ",E("view",{"class":"tie-halo"},[[].join("")]),"\\n      ",E("img",{"class":"tie-tree","src":"/images/tree/fortune-tree.webp","mode":"widthFix"},[[].join("")]),"\\n      ",E("view",{"class":"tie-branch-glow"},[[].join("")]),"\\n      ",E("view",{"class":"tie-card"},[["\\n        ",E("img",{"class":"tie-card-img","src":"/images/ui/wish-card.webp","mode":"widthFix"},[[].join("")]),"\\n        ",E("view",{"class":"tie-card-wish"},[[TX((wishTieText))].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"tie-pin"},[[].join("")]),"\\n    "].join("")]),"\\n  "].join("")])):(""))].join("")]),"\\n"].join(""));}`);
        return __exprFn(E, TX, d);
      };
    }
  });

  // gen/renders/pkgFlow__pages__temple__temple.cjs
  var require_pkgFlow_pages_temple_temple = __commonJS({
    "gen/renders/pkgFlow__pages__temple__temple.cjs"(exports, module) {
      var __exprFn;
      function __data(d) {
        return new Proxy(d || {}, {
          has: function(t, k) {
            if (typeof k === "symbol" || k === "E" || k === "TX" || k === "d") return Reflect.has(t, k);
            return true;
          },
          get: function(t, k) {
            if (typeof k === "symbol") return Reflect.get(t, k);
            return k in t ? t[k] : void 0;
          }
        });
      }
      module.exports = function(E, TX, d) {
        d = __data(d);
        if (!__exprFn) __exprFn = new Function("E", "TX", "d", `with(d){return ([E("view",{"class":"page temple-detail","style":(theme?.vars)},[["\\n  ",((!notFound)?(E("view",{"class":"hero"},[["\\n    ",E("img",{"class":"hero-img","src":(temple?.img),"mode":"aspectFill"},[[].join("")]),"\\n    ",E("view",{"class":"hero-shade"},[[].join("")]),"\\n    ",E("view",{"class":"fav "+(saved ? 'on' : '')+" "+(favHint ? 'fav-hint' : ''),"data-tap":"toggleFav","data-catch-tap":"1","data-hover-class":"fav-press","data-hover-start":"0","data-hover-stay":"80","aria-label":(saved ? '\u53D6\u6D88\u6536\u85CF' : '\u6536\u85CF\u8FD9\u5904\u5BFA\u89C2')},[["\\n      ",E("view",{"class":"fav-star"},[[].join("")]),"\\n    "].join("")]),"\\n    ",E("view",{"class":"hero-copy"},[["\\n      ",E("view",{"class":"hero-tag"},[[TX((temple?.type))].join("")]),"\\n      ",E("view",{"class":"hero-name"},[[TX((temple?.name))].join("")]),"\\n      ",E("view",{"class":"hero-place"},[[TX((temple?.place)+" \xB7 "+(templeRegionName)+"\u6587\u5316\u533A")].join("")]),"\\n    "].join("")]),"\\n  "].join("")])):("")),((notFound)?(E("view",{"class":"pad"},[["\\n    ",E("view",{"class":"card nf-card"},[["\\n      ",E("view",{"class":"nf-title"},[[TX("\u6CA1\u6709\u627E\u5230\u8FD9\u5904\u5BFA\u89C2")].join("")]),"\\n      ",E("view",{"class":"nf-sub"},[[TX("\u4E8C\u7EF4\u7801\u91CC\u7F3A\u5C11\u6216\u5199\u9519\u4E86\u5BFA\u89C2\u540D\u3002\u53EF\u4EE5\u8BA9\u5BFA\u89C2\u628A\u5B8C\u6574\u540D\u79F0\u5199\u8FDB\u7801\u91CC\uFF0C\u4F8B\u5982\u300C\u5317\u4EAC\u96CD\u548C\u5BAB\u300D\u3002")].join("")]),"\\n      ",E("view",{"class":"btn btn-primary nf-btn","data-hover-class":"btn-hover","data-tap":"backToList"},[[TX("\u53BB\u5BFA\u89C2\u5217\u8868")].join("")]),"\\n    "].join("")]),"\\n  "].join("")])):("")),((foreignRegion)?(E("view",{"class":"pad"},[["\\n    ",E("view",{"class":"region-hint"},[["\\n      ",E("view",{"class":"region-hint-text"},[[TX("\\n        \u8FD9\u5904\u5BFA\u89C2\u5C5E\u300C"+(foreignRegion)+"\u300D\u6587\u5316\u533A\uFF0C\u5F53\u524D\u4ECD\u5728\u300C"+(theme?.name)+"\u300D\u3002\u8981\u4E0D\u8981\u5207\u6362\u8FC7\u53BB\uFF1F\\n      ")].join("")]),"\\n      ",E("view",{"class":"region-hint-btn","data-hover-class":"region-hint-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"switchRegion"},[[TX("\u5207\u6362")].join("")]),"\\n    "].join("")]),"\\n  "].join("")])):("")),E("view",{"class":"pad content"},[["\\n    ",E("view",{"class":"card"},[["\\n      ",E("view",{"class":"panel-label"},[[TX("\u5BFA\u89C2\u6CBF\u9769")].join("")]),"\\n      ",E("view",{"class":"story-row"},[["\\n        ",E("view",{"class":"story-k"},[[TX("\u6765\u5386")].join("")]),"\\n        ",E("view",{"class":"story-v"},[[TX((profile?.origin))].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"story-row"},[["\\n        ",E("view",{"class":"story-k"},[[TX("\u5730\u4F4D")].join("")]),"\\n        ",E("view",{"class":"story-v"},[[TX((profile?.standing))].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"story-row"},[["\\n        ",E("view",{"class":"story-k"},[[TX("\u73B0\u72B6")].join("")]),"\\n        ",E("view",{"class":"story-v"},[[TX((profile?.present))].join("")]),"\\n      "].join("")]),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"card activity-card"},[["\\n      ",E("view",{"class":"panel-label"},[[TX("\u76EE\u524D\u6D3B\u52A8")].join("")]),"\\n      ",E("view",{"class":"activity-lead"},[[TX("\u5E38\u89C4\u6D3B\u52A8\u4E0E\u8282\u5E86\u5B89\u6392\uFF0C\u5177\u4F53\u4EE5\u5BFA\u89C2\u73B0\u573A\u516C\u544A\u4E3A\u51C6\u3002")].join("")]),"\\n      ",((profile?.events)||[]).map(function(item,index){return E("view",{"class":"ev-row","data-index":(index),"data-hover-class":"ev-row-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"goEvent"},[["\\n        ",E("view",{"class":"ev-phase "+(item?.phase === '\u5F53\u4E0B' ? 'now' : 'next')},[[TX((item?.phase))].join("")]),"\\n        ",E("view",{"class":"grow"},[["\\n          ",E("view",{"class":"ev-when"},[[TX((item?.when))].join("")]),"\\n          ",E("view",{"class":"ev-title"},[[TX((item?.title))].join("")]),"\\n          ",E("view",{"class":"ev-note"},[[TX((item?.note))].join("")]),"\\n          ",E("view",{"class":"ev-link"},[[TX("\u67E5\u770B\u8BE6\u60C5 \xB7 \u9884\u7EA6"),E("view",{"class":"chev dark"},[[].join("")])].join("")]),"\\n        "].join("")]),"\\n      "].join("")]);}).join(""),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"card"},[["\\n      ",E("view",{"class":"panel-label"},[[TX("\u6BBF\u5185\u795E\u660E")].join("")]),"\\n      ",((gods)||[]).map(function(item,index){return E("view",{"class":"tap-card god-row","data-index":(index),"data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"openGod"},[["\\n        ",E("view",{"class":"god-thumb"},[["\\n          ",E("img",{"class":"god-img","src":(item?.img),"mode":"aspectFit"},[[].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"grow"},[["\\n          ",E("view",{"class":"god-name"},[[TX((item?.name))].join("")]),"\\n          ",E("view",{"class":"god-sub"},[[TX((item?.matters))].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"chev dark"},[[].join("")]),"\\n      "].join("")]);}).join(""),"\\n    "].join("")]),"\\n\\n    ",((shop)?(E("view",{"class":"card"},[["\\n      ",E("view",{"class":"panel-label"},[[TX("\u672C\u5BFA\u6587\u521B")].join("")]),"\\n      ",E("view",{"class":"ts-lead"},[[TX((shop?.subtitle))].join("")]),"\\n      ",E("view",{"class":"ts-strip"},[["\\n        ",((shopPreview)||[]).map(function(item,index){return E("view",{"class":"ts-item","data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"goShop"},[["\\n          ",E("view",{"class":"ts-photo"},[["\\n            ",E("img",{"class":"ts-img","src":(item?.img),"mode":"aspectFill"},[[].join("")]),"\\n            ",((item?.own)?(E("view",{"class":"ts-own"},[[TX("\u672C\u5BFA\u9650\u5B9A")].join("")])):(""))].join("")]),"\\n          ",E("view",{"class":"ts-name"},[[TX((item?.name))].join("")]),"\\n          ",E("view",{"class":"ts-price"},[[TX("\xA5"+(item?.price))].join("")]),"\\n        "].join("")]);}).join(""),"\\n      "].join("")]),"\\n      ",E("view",{"class":"tap-card ts-go","data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"goShop"},[["\\n        ",E("view",{"class":"ts-go-mark"},[[TX("\u94FA")].join("")]),"\\n        ",E("view",{"class":"grow"},[["\\n          ",E("view",{"class":"ts-go-title"},[[TX((shop?.temple)+" \xB7 \u6587\u521B\u5C0F\u5E97")].join("")]),"\\n          ",E("view",{"class":"ts-go-sub"},[[TX("\u5171 "+(shop?.count)+" \u4EF6 \xB7 \u8FDB\u5E97\u770B\u770B")].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"chev dark"},[[].join("")]),"\\n      "].join("")]),"\\n    "].join("")])):("")),E("view",{"class":"card"},[["\\n      ",E("view",{"class":"panel-label"},[[TX("\u53C2\u8BBF\u4E0E\u9884\u7EA6")].join("")]),"\\n      ",E("view",{"class":"tap-card service-row","data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"bookTicket"},[["\\n        ",E("view",{"class":"s-seal"},[[TX("\u7968")].join("")]),"\\n        ",E("view",{"class":"grow"},[["\\n          ",E("view",{"class":"s-title"},[[TX("\u95E8\u7968\u4E0E\u65F6\u6BB5\u9884\u7EA6")].join("")]),"\\n          ",E("view",{"class":"s-sub"},[[TX("\u65E5\u671F \xB7 \u65F6\u6BB5 \xB7 \u6210\u4EBA / \u5B66\u751F / \u957F\u8005\u7968")].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"chev dark"},[[].join("")]),"\\n      "].join("")]),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"btn btn-primary pray-btn","data-hover-class":"press","data-hover-start":"0","data-hover-stay":"80","data-tap":"goPray"},[[TX("\u5728\u6B64\u5BFA\u89C2\u62DC\u4E00\u62DC")].join("")]),"\\n\\n  "].join("")]),"\\n  ",E("view",{"class":"tab-gap"},[[].join("")]),"\\n\\n  ",((godOpen)?(E("view",{"class":"god-sheet-wrap","data-touchmove":"noop","data-catch-touchmove":"1"},[["\\n    ",E("view",{"class":"god-sheet-mask","data-tap":"closeGod","data-catch-tap":"1"},[[].join("")]),"\\n    ",E("view",{"class":"god-sheet","data-tap":"noop","data-catch-tap":"1"},[["\\n      ",E("view",{"class":"gs-close","data-tap":"closeGod","data-catch-tap":"1","data-hover-class":"gs-close-press","data-hover-start":"0","data-hover-stay":"60","aria-label":"\u5173\u95ED"},[[TX("\xD7")].join("")]),"\\n      ",E("view",{"class":"gs-head"},[["\\n        ",E("view",{"class":"gs-art"},[["\\n          ",E("img",{"class":"gs-art-img","src":(godSheet?.img),"mode":"aspectFit"},[[].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"gs-head-copy"},[["\\n          ",E("view",{"class":"gs-eyebrow"},[[TX("\u6BBF\u5185\u795E\u660E")].join("")]),"\\n          ",E("view",{"class":"gs-name"},[[TX((godSheet?.name))].join("")]),"\\n          ",E("view",{"class":"gs-matters"},[[TX((godSheet?.matters))].join("")]),"\\n        "].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"gs-rule"},[[].join("")]),"\\n      ",E("view",{"class":"gs-label"},[[TX("\u795E\u660E\u4ECB\u7ECD")].join("")]),"\\n      ",E("view",{"class":"gs-intro"},[[TX((godSheet?.intro))].join("")]),"\\n      ",((godSheet?.more)?(E("view",{"class":"gs-more"},[[TX((godSheet?.more))].join("")])):("")),E("view",{"class":"gs-note"},[[TX("\u5185\u5BB9\u4E3A\u4F20\u7EDF\u6587\u5316\u79D1\u666E")].join("")]),"\\n    "].join("")]),"\\n  "].join("")])):("")),"\\n  ",((scanHint)?(E("view",{"class":"scan-mask","data-tap":"closeScanHint","data-catch-tap":"1"},[["\\n    ",E("view",{"class":"scan-card","data-tap":"noop","data-catch-tap":"1"},[["\\n      ",E("view",{"class":"scan-emblem"},[[TX("\u2606")].join("")]),"\\n      ",E("view",{"class":"scan-title"},[[TX("\u5148\u6536\u85CF\u8FD9\u5904\u5BFA\u89C2")].join("")]),"\\n      ",E("view",{"class":"scan-text"},[[TX("\u6536\u85CF\u540E\uFF0C\u7EBF\u4E0A\u7948\u798F\u65F6\u80FD\u5728\u300C\u6211\u7684 \xB7 \u6536\u85CF\u5BFA\u89C2\u300D\u91CC\u76F4\u63A5\u9009\u5230"+(temple?.name)+"\uFF0C\u4E0D\u5FC5\u6BCF\u6B21\u91CD\u65B0\u627E\u3002")].join("")]),"\\n      ",E("view",{"class":"scan-pos"},[["\\n        ",E("view",{"class":"scan-pos-bar"},[[].join("")]),"\\n        ",E("view",{"class":"scan-pos-text"},[[TX("\u6536\u85CF\u6309\u94AE\u5728\u672C\u9875"),E("text",{"class":"scan-pos-strong"},[[TX("\u5DE6\u4E0A\u89D2\u7684\u661F\u6807")].join("")]),TX("\uFF0C\u70B9\u4E00\u4E0B\u53D8\u6210"),E("text",{"class":"scan-pos-pink"},[[TX("\u5B9E\u5FC3\u7C89\u8272")].join("")]),TX("\u5C31\u662F\u6536\u85CF\u597D\u4E86\u3002")].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"scan-btn","data-hover-class":"scan-btn-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"closeScanHint","data-catch-tap":"1"},[[TX("\u77E5\u9053\u4E86")].join("")]),"\\n    "].join("")]),"\\n  "].join("")])):(""))].join("")]),"\\n"].join(""));}`);
        return __exprFn(E, TX, d);
      };
    }
  });

  // gen/renders/pkgFlow__pages__event__event.cjs
  var require_pkgFlow_pages_event_event = __commonJS({
    "gen/renders/pkgFlow__pages__event__event.cjs"(exports, module) {
      var __exprFn;
      function __data(d) {
        return new Proxy(d || {}, {
          has: function(t, k) {
            if (typeof k === "symbol" || k === "E" || k === "TX" || k === "d") return Reflect.has(t, k);
            return true;
          },
          get: function(t, k) {
            if (typeof k === "symbol") return Reflect.get(t, k);
            return k in t ? t[k] : void 0;
          }
        });
      }
      module.exports = function(E, TX, d) {
        d = __data(d);
        if (!__exprFn) __exprFn = new Function("E", "TX", "d", `with(d){return ([E("view",{"class":"page event-page","style":(theme?.vars)},[["\\n  ",((ready)?(["\\n    ",E("view",{"class":"ev-hero"},[["\\n      ",E("view",{"class":"ev-hero-phase "+(ev?.phase === '\u5F53\u4E0B' ? 'now' : 'next')},[[TX((ev?.phase))].join("")]),"\\n      ",E("view",{"class":"ev-hero-title"},[[TX((ev?.title))].join("")]),"\\n      ",E("view",{"class":"ev-hero-sub"},[[TX((ev?.when)+" \xB7 "+(ev?.temple))].join("")]),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"pad body"},[["\\n      ",E("view",{"class":"card"},[["\\n        ",E("view",{"class":"panel-label"},[[TX("\u6D3B\u52A8\u4ECB\u7ECD")].join("")]),"\\n        ",E("view",{"class":"para"},[[TX((ev?.desc))].join("")]),"\\n        ",E("view",{"class":"meta-list"},[["\\n          ",E("view",{"class":"meta-row"},[["\\n            ",E("text",{"class":"meta-k"},[[TX("\u5730\u70B9")].join("")]),"\\n            ",E("text",{"class":"meta-v"},[[TX((ev?.place))].join("")]),"\\n          "].join("")]),"\\n          ",E("view",{"class":"meta-row"},[["\\n            ",E("text",{"class":"meta-k"},[[TX("\u65F6\u957F")].join("")]),"\\n            ",E("text",{"class":"meta-v"},[[TX((ev?.duration))].join("")]),"\\n          "].join("")]),"\\n          ",E("view",{"class":"meta-row"},[["\\n            ",E("text",{"class":"meta-k"},[[TX("\u8D39\u7528")].join("")]),"\\n            ",E("text",{"class":"meta-v"},[[TX((ev?.fee))].join("")]),"\\n          "].join("")]),"\\n        "].join("")]),"\\n      "].join("")]),"\\n\\n      ",E("view",{"class":"card"},[["\\n        ",E("view",{"class":"panel-label"},[[TX("\u53C2\u4E0E\u6D41\u7A0B")].join("")]),"\\n        ",((ev?.steps)||[]).map(function(item,index){return E("view",{"class":"step"},[["\\n          ",E("view",{"class":"step-no"},[[TX((index + 1))].join("")]),"\\n          ",E("view",{"class":"step-txt"},[[TX((item))].join("")]),"\\n        "].join("")]);}).join(""),"\\n      "].join("")]),"\\n\\n      ",E("view",{"class":"card"},[["\\n        ",E("view",{"class":"panel-label"},[[TX("\u53C2\u4E0E\u987B\u77E5")].join("")]),"\\n        ",((ev?.tips)||[]).map(function(item,index){return E("view",{"class":"tip"},[["\\n          ",E("view",{"class":"tip-dot"},[[].join("")]),"\\n          ",E("view",{"class":"tip-txt"},[[TX((item))].join("")]),"\\n        "].join("")]);}).join(""),"\\n      "].join("")]),"\\n\\n      ",((!booked)?(E("view",{"class":"card book"},[["\\n        ",E("view",{"class":"panel-label"},[[TX("\u9884\u7EA6\u53C2\u4E0E")].join("")]),"\\n\\n        ",E("view",{"class":"field-label"},[[TX("\u9009\u62E9\u65E5\u671F")].join("")]),"\\n        ",E("view",{"class":"chip-wrap"},[["\\n          ",((dates)||[]).map(function(item,index){return E("view",{"class":"chip "+(dateIdx === index ? 'on' : ''),"data-index":(index),"data-tap":"pickDate"},[["\\n            ",E("view",{"class":"chip-b"},[[TX((item?.label))].join("")]),"\\n            ",E("view",{"class":"chip-s"},[[TX((item?.sub))].join("")]),"\\n          "].join("")]);}).join(""),"\\n        "].join("")]),"\\n\\n        ",E("view",{"class":"field-label"},[[TX("\u9009\u62E9\u65F6\u6BB5")].join("")]),"\\n        ",E("view",{"class":"chip-wrap"},[["\\n          ",((slots)||[]).map(function(item,index){return E("view",{"class":"chip sm "+(slotIdx === index ? 'on' : ''),"data-index":(index),"data-tap":"pickSlot"},[[TX((item))].join("")]);}).join(""),"\\n        "].join("")]),"\\n\\n        ",E("view",{"class":"field-label"},[[TX("\u540C\u884C\u4EBA\u6570")].join("")]),"\\n        ",E("view",{"class":"chip-wrap"},[["\\n          ",((peopleOptions)||[]).map(function(item,index){return E("view",{"class":"chip sm "+(people === item ? 'on' : ''),"data-value":(item),"data-tap":"pickPeople"},[[TX((item)+" \u4EBA")].join("")]);}).join(""),"\\n        "].join("")]),"\\n\\n        ",E("view",{"class":"field-label"},[[TX("\u9884\u7EA6\u4EBA")].join("")]),"\\n        ",E("input",{"class":"field-input","value":(name),"placeholder":"\u586B\u5199\u59D3\u540D\uFF0C\u5230\u573A\u62A5\u6B64\u59D3\u540D","placeholder-class":"field-ph","maxlength":"12","data-input":"onName"},[[].join("")]),"\\n\\n        ",E("view",{"class":"book-btn","data-tap":"submit","data-hover-class":"book-btn-press"},[[TX("\u63D0\u4EA4\u9884\u7EA6")].join("")]),"\\n        ",E("view",{"class":"book-note"},[[TX((ev?.notice))].join("")]),"\\n      "].join("")])):("")),((booked)?(E("view",{"class":"card done"},[["\\n        ",E("view",{"class":"done-top"},[["\\n          ",E("view",{"class":"done-badge"},[[TX("\u5DF2\u9884\u7EA6")].join("")]),"\\n          ",E("view",{"class":"done-no"},[[TX("\u9884\u7EA6\u53F7 "+(booked?.no))].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"done-title"},[[TX((ev?.title))].join("")]),"\\n        ",E("view",{"class":"done-meta"},[[TX((ev?.temple)+" \xB7 "+(booked?.dateText)+" \xB7 "+(booked?.slot))].join("")]),"\\n        ",E("view",{"class":"done-meta"},[[TX((booked?.people)+" \u4EBA \xB7 \u9884\u7EA6\u4EBA "+(booked?.name))].join("")]),"\\n        ",E("view",{"class":"done-tip"},[[TX("\u5230\u573A\u540E\u5230\u5BA2\u5802\u62A5\u9884\u7EA6\u53F7\u5373\u53EF\uFF0C\u8FDF\u5230 15 \u5206\u949F\u540D\u989D\u81EA\u52A8\u91CA\u653E\u3002")].join("")]),"\\n        ",E("view",{"class":"done-actions"},[["\\n          ",E("view",{"class":"done-btn ghost","data-tap":"cancel","data-hover-class":"done-btn-press"},[[TX("\u53D6\u6D88\u9884\u7EA6")].join("")]),"\\n          ",E("view",{"class":"done-btn","data-tap":"callTemple","data-hover-class":"done-btn-press"},[[TX("\u8054\u7CFB\u5BFA\u89C2")].join("")]),"\\n        "].join("")]),"\\n      "].join("")])):("")),E("view",{"class":"tab-gap"},[[].join("")]),"\\n    "].join("")]),"\\n  "].join("")):(""))].join("")])].join(""));}`);
        return __exprFn(E, TX, d);
      };
    }
  });

  // gen/renders/pkgProxy__pages__orders__orders.cjs
  var require_pkgProxy_pages_orders_orders = __commonJS({
    "gen/renders/pkgProxy__pages__orders__orders.cjs"(exports, module) {
      var __exprFn;
      function __data(d) {
        return new Proxy(d || {}, {
          has: function(t, k) {
            if (typeof k === "symbol" || k === "E" || k === "TX" || k === "d") return Reflect.has(t, k);
            return true;
          },
          get: function(t, k) {
            if (typeof k === "symbol") return Reflect.get(t, k);
            return k in t ? t[k] : void 0;
          }
        });
      }
      module.exports = function(E, TX, d) {
        d = __data(d);
        if (!__exprFn) __exprFn = new Function("E", "TX", "d", 'with(d){return ([E("view",{"class":"page pad orders","style":(theme?.vars)},[["\\n  ",E("view",{"class":"head"},[["\\n    ",E("view",{"class":"h1"},[[TX("\u4EE3\u7948\u798F\u8FDB\u5EA6")].join("")]),"\\n    ",((count)?(E("view",{"class":"head-sub"},[[TX("\\n      \u5171 "+(count)+" \u5355 \xB7 \u8FDB\u884C\u4E2D "+(activeCount)+" \u5355 \xB7 \u5DF2\u5B8C\u6210 "+(doneCount)+" \u5355\\n    ")].join("")])):(""))].join("")]),"\\n\\n  ",((count)?(E("view",{"class":"list"},[["\\n    ",((list)||[]).map(function(item,index){return E("view",{"class":"tap-card od-card","data-no":(item?.no),"data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"openOrder"},[["\\n      ",E("view",{"class":"od-top"},[["\\n        ",E("view",{"class":"od-name"},[[TX((item?.temple)+" \xB7 "+(item?.god))].join("")]),"\\n        ",E("view",{"class":"od-badge "+(item?.statusKey)},[[TX((item?.statusLabel))].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"od-bar"},[["\\n        ",E("view",{"class":"od-bar-in "+(item?.statusKey),"style":"width: "+(item?.progress)+"%"},[[].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"od-state"},[[TX((item?.statusText))].join("")]),"\\n      ",E("view",{"class":"od-foot"},[["\\n        ",E("text",{"class":"od-time"},[[TX((item?.timeText))].join("")]),"\\n        ",E("text",{"class":"od-no"},[[TX("\u5355\u53F7 "+(item?.no))].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"chev dark"},[[].join("")]),"\\n    "].join("")]);}).join(""),"\\n  "].join("")])):((E("view",{"class":"empty-box"},[["\\n    ",E("view",{"class":"es-seal"},[[TX("\u4EE3")].join("")]),"\\n    ",E("view",{"class":"es-title"},[[TX("\u8FD8\u6CA1\u6709\u4EE3\u7948\u798F\u8BA2\u5355")].join("")]),"\\n    ",E("view",{"class":"es-sub"},[[TX("\u5728\u5BFA\u89C2\u4ECB\u7ECD\u9875\u70B9\u300C\u4E86\u89E3\u4EE3\u7948\u798F\u300D\uFF0C\u7531\u5728\u5730\u6CD5\u5E08\u3001\u9053\u957F\u6216\u5E08\u5085\u4EE3\u4F60\u5728\u6BBF\u524D\u4E0A\u9999\u3001\u8BF5\u5FF5\uFF0C\u73B0\u573A\u5F71\u50CF\u4F1A\u56DE\u4F20\u7ED9\u4F60\u3002")].join("")]),"\\n    ",E("view",{"class":"btn btn-primary es-btn","data-hover-class":"btn-hover","data-tap":"goHome"},[[TX("\u56DE\u9996\u9875\u770B\u770B")].join("")]),"\\n  "].join("")]))))].join("")])].join(""));}');
        return __exprFn(E, TX, d);
      };
    }
  });

  // gen/renders/pkgProxy__pages__proxy__proxy.cjs
  var require_pkgProxy_pages_proxy_proxy = __commonJS({
    "gen/renders/pkgProxy__pages__proxy__proxy.cjs"(exports, module) {
      var __exprFn;
      function __data(d) {
        return new Proxy(d || {}, {
          has: function(t, k) {
            if (typeof k === "symbol" || k === "E" || k === "TX" || k === "d") return Reflect.has(t, k);
            return true;
          },
          get: function(t, k) {
            if (typeof k === "symbol") return Reflect.get(t, k);
            return k in t ? t[k] : void 0;
          }
        });
      }
      module.exports = function(E, TX, d) {
        d = __data(d);
        if (!__exprFn) __exprFn = new Function("E", "TX", "d", `with(d){return ([((mode === 'status')?(E("view",{"class":"page proxy status-page","style":(theme?.vars)},[["\\n  ",E("view",{"class":"status-hero"},[["\\n    ",E("view",{"class":"hero-halo"},[[].join("")]),"\\n    ",E("view",{"class":"hero-seal"},[["\\n      ",((status?.sealLines)||[]).map(function(item,index){return E("view",{},[[TX((item))].join("")]);}).join(""),"\\n    "].join("")]),"\\n    ",E("view",{"class":"hero-kicker"},[[TX((regionName)+" \xB7 \u4EE3\u7948\u798F \xB7 "+(status?.statusLabel))].join("")]),"\\n    ",E("view",{"class":"hero-title"},[[TX((order?.temple)),E("text",{"class":"hero-mid"},[[TX(" \xB7 ")].join("")]),TX((order?.god))].join("")]),"\\n    ",E("view",{"class":"hero-sub"},[[TX("\u8BA2\u5355 "+(order?.no)+" \xB7 "+(createdText))].join("")]),"\\n  "].join("")]),"\\n\\n  ",E("view",{"class":"status-body"},[["\\n    ","\\n    ",((status?.statusKey === 'done')?(E("view",{"class":"video-card","id":"replayCard"},[["\\n      ",E("view",{"class":"vc-caption"},[[TX("\u4EE3\u7948\u798F\u89C6\u9891\u8BB0\u5F55")].join("")]),"\\n      ",E("view",{"class":"vc-stage"},[["\\n        ",((showVideo)?(E("video",{"class":"vc-video","src":(replaySrc),"poster":(replayPoster),"controls":"","autoplay":"","object-fit":"cover","show-center-play-btn":(false),"data-error":"onReplayError"},[[].join("")])):((E("view",{"class":"vc-poster","data-tap":"playReplay"},[["\\n          ",E("img",{"class":"vc-img","src":(replayPoster),"mode":"aspectFill"},[[].join("")]),"\\n          ",E("view",{"class":"vc-shade"},[[].join("")]),"\\n          ",E("view",{"class":"vc-loc"},[[TX((order?.temple)+" \xB7 \u6BBF\u524D")].join("")]),"\\n          ",E("view",{"class":"vc-play"},[[E("view",{"class":"vc-tri"},[[].join("")])].join("")]),"\\n          ",E("view",{"class":"vc-hint"},[[TX("\u70B9\u51FB\u56DE\u653E")].join("")]),"\\n          ",E("view",{"class":"vc-stamp"},[[TX((videoIsDemo ? '\u6F14\u793A' : '\u73B0\u573A'))].join("")]),"\\n          ",E("view",{"class":"vc-time"},[[TX((replayDuration))].join("")]),"\\n        "].join("")]))))].join("")]),"\\n    "].join("")])):("")),"\\n    ",E("view",{"class":"process-card"},[["\\n      ",E("view",{"class":"pc-head"},[["\\n        ",E("view",{"class":"pc-head-l"},[["\\n          ",E("view",{"class":"pc-eyebrow"},[[TX("\u6D41\u7A0B\u7559\u75D5")].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"pc-count"},[[TX((status?.doneCount)+" / "+(status?.timeline?.length))].join("")]),"\\n      "].join("")]),"\\n\\n      ",E("view",{"class":"progress-wrap"},[["\\n        ",E("view",{"class":"pg-head"},[["\\n          ",E("text",{"class":"pg-label"},[[TX("\u7948\u798F\u8FDB\u7A0B")].join("")]),"\\n          ",E("text",{"class":"pg-num"},[[TX((status?.progress)+"%")].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"pg-track"},[["\\n          ",E("view",{"class":"pg-fill","style":"width: "+(status?.progress)+"%;"},[[].join("")]),"\\n          ",E("view",{"class":"pg-knob","style":"left: "+(status?.progress)+"%;"},[[].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"pg-labels"},[["\\n          ",E("text",{},[[TX("\u53D7\u7406")].join("")]),"\\n          ",E("text",{},[[TX("\u5230\u6BBF")].join("")]),"\\n          ",E("text",{},[[TX("\u4E0A\u9999")].join("")]),"\\n          ",E("text",{},[[TX("\u56DE\u5411")].join("")]),"\\n          ",E("text",{},[[TX("\u5F71\u50CF")].join("")]),"\\n        "].join("")]),"\\n      "].join("")]),"\\n\\n      ",E("view",{"class":"timeline"},[["\\n        ",((status?.timeline)||[]).map(function(item,index){return E("view",{"class":"tl-item "+(item?.done ? 'done' : '')+" "+(item?.active ? 'active' : '')+" "+(!item?.done && !item?.active ? 'pending' : '')+" "+(index === status?.timeline?.length - 1 ? 'last' : '')},[["\\n          ",E("view",{"class":"tl-rail"},[["\\n            ",E("view",{"class":"tl-node"},[[TX((item?.done ? '\u2713' : item?.no))].join("")]),"\\n            ",((index < status?.timeline?.length - 1)?(E("view",{"class":"tl-line"},[[].join("")])):(""))].join("")]),"\\n          ",E("view",{"class":"tl-body"},[["\\n            ",E("view",{"class":"tl-head"},[["\\n              ",E("text",{"class":"tl-title"},[[TX((item?.title))].join("")]),"\\n              ",E("text",{"class":"tl-state"},[[TX((item?.state))].join("")]),"\\n            "].join("")]),"\\n            ",E("view",{"class":"tl-desc"},[[TX((item?.desc))].join("")]),"\\n          "].join("")]),"\\n        "].join("")]);}).join(""),"\\n      "].join("")]),"\\n\\n      ",E("view",{"class":"pc-note"},[[TX("\u6BCF\u4E00\u6B65\u90FD\u7531"+(order?.temple)+"\u5728\u5730"+(role)+"\u5B8C\u6210\uFF0C\u5F71\u50CF\u4E0E\u5FC3\u613F\u8BB0\u5F55\u7559\u5B58\u53EF\u67E5\u3002")].join("")]),"\\n    "].join("")]),"\\n\\n    ","\\n    ",E("view",{"class":"letter-card"},[["\\n      ",E("view",{"class":"lc-title"},[[TX("\u4EE3\u7948\u798F\u5185\u5BB9")].join("")]),"\\n\\n      ",E("view",{"class":"lc-meta"},[["\\n        ",E("view",{"class":"lc-row"},[[E("text",{"class":"lc-k"},[[TX("\u5FC3\u613F")].join("")]),E("text",{"class":"lc-v"},[[TX("\u201C"+(order?.wish || '\u613F\u5BB6\u4EBA\u5E73\u5B89\u5065\u5EB7\uFF0C\u65E5\u5B50\u6E29\u6696\u6709\u5149\u3002')+"\u201D")].join("")])].join("")]),"\\n        ",E("view",{"class":"lc-row"},[[E("text",{"class":"lc-k"},[[TX("\u7948\u613F\u4EBA")].join("")]),E("text",{"class":"lc-v"},[[TX((order?.name || '\u6709\u798F\u4E4B\u4EBA'))].join("")])].join("")]),"\\n        ",E("view",{"class":"lc-row"},[[E("text",{"class":"lc-k"},[[TX("\u5BFA\u89C2")].join("")]),E("text",{"class":"lc-v"},[[TX((order?.temple))].join("")])].join("")]),"\\n        ",E("view",{"class":"lc-row"},[[E("text",{"class":"lc-k"},[[TX("\u795E\u660E")].join("")]),E("text",{"class":"lc-v"},[[TX((order?.god))].join("")])].join("")]),"\\n        ",E("view",{"class":"lc-row"},[[E("text",{"class":"lc-k"},[[TX("\u57FA\u7840\u5305\u542B")].join("")]),E("text",{"class":"lc-v"},[[TX("\u4E0A\u9999 \xB7 \u4F9B\u54C1 \xB7 \u8BF5\u5FF5 \xB7 \u5F71\u50CF\u56DE\u4F20")].join("")])].join("")]),"\\n      "].join("")]),"\\n\\n      ",E("view",{"class":"lc-cost"},[["\\n        ",E("view",{"class":"lc-cost-head"},[["\\n          ",E("text",{"class":"lc-cost-title"},[[TX("\u8D39\u7528\u660E\u7EC6")].join("")]),"\\n          ",E("text",{"class":"lc-cost-note"},[[TX("\u5DF2\u652F\u4ED8")].join("")]),"\\n        "].join("")]),"\\n        ",((priceRows)||[]).map(function(item,index){return E("view",{"class":"lc-price-row"},[["\\n          ",E("text",{"class":"lc-price-name"},[[TX((item?.label))].join("")]),"\\n          ",E("text",{"class":"lc-price-num"},[[TX("\xA5"+(item?.price))].join("")]),"\\n        "].join("")]);}).join(""),"\\n        ",E("view",{"class":"lc-total-row"},[["\\n          ",E("text",{},[[TX("\u5B9E\u4ED8")].join("")]),"\\n          ",E("text",{"class":"lc-total"},[[TX("\xA5"+(order?.total))].join("")]),"\\n        "].join("")]),"\\n      "].join("")]),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"status-actions"},[["\\n      ",E("view",{"class":"act-ghost","data-tap":"goService","data-hover-class":"act-hover"},[[TX("\u8054\u7CFB\u5BA2\u670D")].join("")]),"\\n    "].join("")]),"\\n    ",E("view",{"class":"status-note"},[[TX("\u5982\u9700\u4FEE\u6539\u5FC3\u613F\u6216\u67E5\u8BE2\u5F71\u50CF\uFF0C\u70B9\u4E0A\u65B9\u6309\u94AE\u8054\u7CFB\u5BA2\u670D\u3002")].join("")]),"\\n    ",E("view",{"class":"tab-gap"},[[].join("")]),"\\n  "].join("")]),"\\n"].join("")])):((E("view",{"class":"page proxy","style":(theme?.vars)},[["\\n  ","\\n  ",((step === 'intro')?(E("view",{"class":"intro"},[["\\n    ",E("view",{"class":"vid"},[["\\n      ",((introPhotos)||[]).map(function(item,index){return E("img",{"class":"vid-img sc"+(scene)+" "+(index === scene ? 'cur' : ''),"src":(item),"mode":"aspectFill"},[[].join("")]);}).join(""),"\\n      ",((scene >= 1)?(E("view",{"class":"vid-smoke sm1"},[[].join("")])):("")),((scene >= 1)?(E("view",{"class":"vid-smoke sm2"},[[].join("")])):("")),((scene >= 2)?(E("view",{"class":"vid-smoke sm3"},[[].join("")])):("")),E("view",{"class":"vid-grain"},[[].join("")]),"\\n      ",E("view",{"class":"vid-shade"},[[].join("")]),"\\n      ",E("view",{"class":"vid-tag"},[[TX((introTag))].join("")]),"\\n      ",((index === scene)?(((scenes)||[]).map(function(item,index){return E("view",{"class":"vid-scene"},[["\\n        ",E("view",{"class":"vs-line"},[[].join("")]),"\\n        ",E("view",{"class":"vs-text"},[[TX((item))].join("")]),"\\n      "].join("")]);}).join("")):("")),((scene >= 2)?(E("view",{"class":"vid-seal"},[[TX("\u4EE3")].join("")])):(""))].join("")]),"\\n\\n    ",E("view",{"class":"vid-bar"},[[E("view",{"class":"vid-bar-in","style":"width: "+(progress)+"%;"},[[].join("")])].join("")]),"\\n    ",E("view",{"class":"vid-foot"},[["\\n      ",E("view",{"class":"vid-note"},[[TX((templeName)+" \xB7 \u5728\u5730"+(introRole)+"\u4EE3\u4F60\u4E0A\u9999")].join("")]),"\\n      ",E("view",{"class":"vid-skip","data-tap":"skipIntro"},[[TX("\u8DF3\u8FC7"),E("view",{"class":"chev-r"},[[].join("")])].join("")]),"\\n    "].join("")]),"\\n  "].join("")])):("")),"\\n  ",((step === 'confirm')?(E("view",{"class":"pad"},[["\\n    ",E("view",{"class":"sec-title"},[[TX("\u786E\u8BA4\u8FD9\u4EFD\u5FC3\u610F")].join("")]),"\\n\\n    ",E("view",{"class":"card"},[["\\n      ",E("view",{"class":"kv-row"},[[E("text",{"class":"kv-k"},[[TX("\u5BFA\u89C2")].join("")]),E("text",{"class":"kv-v"},[[TX((templeName))].join("")])].join("")]),"\\n      ",E("view",{"class":"kv-row"},[[E("text",{"class":"kv-k"},[[TX("\u795E\u660E")].join("")]),E("text",{"class":"kv-v"},[[TX((godName))].join("")])].join("")]),"\\n      ",E("view",{"class":"kv-row"},[[E("text",{"class":"kv-k"},[[TX("\u57FA\u7840\u4EE3\u7948\u798F")].join("")]),E("text",{"class":"kv-v"},[[TX("30\u5143/\u6B21")].join("")])].join("")]),"\\n      ",E("view",{"class":"kv-row"},[[E("text",{"class":"kv-k"},[[TX("\u57FA\u7840\u5305\u542B")].join("")]),E("text",{"class":"kv-v"},[[TX("\u73B0\u573A\u5F71\u50CF\u56DE\u4F20")].join("")])].join("")]),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"card"},[["\\n      ",E("view",{"class":"panel-label"},[[TX("\u5199\u4E00\u53E5\u8981\u8BF4\u7684\u8BDD")].join("")]),"\\n      ",E("textarea",{"class":"wish-input","value":(wish),"maxlength":"60","placeholder":"\u5982\uFF1A\u613F\u5BB6\u4EBA\u5E73\u5B89\uFF0C\u7236\u4EB2\u8EAB\u4F53\u5EB7\u5065","placeholder-class":"ph","data-input":"onWishInput"},[[].join("")]),"\\n      ",E("view",{"class":"panel-label mt"},[[TX("\u843D\u6B3E")].join("")]),"\\n      ",E("input",{"class":"line-input","value":(name),"maxlength":"12","placeholder":"\u53EF\u7559\u7A7A\uFF0C\u5199\u300C\u6709\u798F\u4E4B\u4EBA\u300D","placeholder-class":"ph","data-input":"onNameInput"},[[].join("")]),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"btn btn-primary","data-hover-class":"btn-hover","data-tap":"toExtras"},[[TX("\u786E\u8BA4\u8FD9\u4EFD\u5FC3\u610F")].join("")]),"\\n  "].join("")])):("")),"\\n  ",((step === 'extras')?(E("view",{"class":"pad"},[["\\n    ",E("view",{"class":"sec-title"},[[TX("\u4E3A\u5FC3\u610F\uFF0C\u52A0\u4E00\u70B9\u6E29\u5EA6")].join("")]),"\\n\\n    ",E("view",{"class":"card base-card"},[["\\n      ",E("view",{"class":"bc-head"},[["\\n        ",E("view",{"class":"grow"},[["\\n          ",E("view",{"class":"bc-name"},[[TX("\u57FA\u7840\u4EE3\u7948\u798F")].join("")]),"\\n          ",E("view",{"class":"bc-desc"},[[TX("\u4E0A\u9999 \xB7 \u9648\u8BBE\u4F9B\u54C1 \xB7 \u8BF5\u5FF5\u5FC3\u613F \xB7 \u5728\u5730"+(introRole)+"\u4EE3\u52B3")].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"bc-price"},[[TX("30\u5143"),E("text",{"class":"bc-unit"},[[TX("/\u6B21")].join("")])].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"bc-live"},[["\\n        ",E("view",{"class":"bc-live-tag"},[[TX("\u6BCF\u5355\u90FD\u542B")].join("")]),"\\n        ",E("view",{"class":"grow"},[["\\n          ",E("view",{"class":"bc-live-title"},[[TX("\u73B0\u573A\u5F71\u50CF\u56DE\u4F20")].join("")]),"\\n          ",E("view",{"class":"bc-live-desc"},[[TX("\u4EE3\u4F60\u4E0A\u9999\u65F6\u62CD\u4E00\u6BB5\uFF0C24 \u5C0F\u65F6\u5185\u53D1\u4F60\uFF0C\u4E0D\u53E6\u6536\u8D39\u3002")].join("")]),"\\n        "].join("")]),"\\n      "].join("")]),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"card"},[["\\n      ",E("view",{"class":"panel-label"},[[TX("\u53EF\u9009\u589E\u503C\u670D\u52A1")].join("")]),"\\n      ",((extras)||[]).map(function(item,index){return E("view",{"class":"tap-card ex-row "+(item?.on ? 'on' : ''),"data-index":(index),"data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"toggleExtra"},[["\\n        ",E("view",{"class":"ex-check"},[[((item?.on)?(E("view",{"class":"ex-dot"},[[].join("")])):(""))].join("")]),"\\n        ",E("view",{"class":"grow"},[["\\n          ",E("view",{"class":"ex-head"},[["\\n            ",E("text",{"class":"ex-name"},[[TX((item?.name))].join("")]),"\\n            ",E("text",{"class":"ex-price"},[[TX("+\xA5"+(item?.price))].join("")]),"\\n          "].join("")]),"\\n          ",E("view",{"class":"ex-desc"},[[TX((item?.desc))].join("")]),"\\n        "].join("")]),"\\n      "].join("")]);}).join(""),"\\n    "].join("")]),"\\n\\n    ",((needAddress)?(E("view",{"class":"card"},[["\\n      ",E("view",{"class":"panel-label"},[[TX("\u5BC4\u56DE\u5730\u5740")].join("")]),"\\n      ",E("input",{"class":"line-input","value":(addr?.name),"placeholder":"\u6536\u4EF6\u4EBA","placeholder-class":"ph","data-k":"name","data-input":"onAddr"},[[].join("")]),"\\n      ",E("input",{"class":"line-input","value":(addr?.phone),"maxlength":"11","placeholder":"\u624B\u673A\u53F7","placeholder-class":"ph","data-k":"phone","data-input":"onAddr"},[[].join("")]),"\\n      ",E("input",{"class":"line-input","value":(addr?.detail),"placeholder":"\u8BE6\u7EC6\u5730\u5740\uFF08\u7701\u5E02\u533A + \u8857\u9053\u95E8\u724C\uFF09","placeholder-class":"ph","data-k":"detail","data-input":"onAddr"},[[].join("")]),"\\n    "].join("")])):("")),E("view",{"class":"total-bar"},[["\\n      ",E("view",{"class":"grow"},[["\\n        ",E("view",{"class":"tb-label"},[[TX("\u5408\u8BA1")].join("")]),"\\n        ",E("view",{"class":"tb-sub"},[[TX("\u57FA\u7840 30\u5143"+(extraCount ? ' + \u589E\u503C ' + extraCount + ' \u9879' : ''))].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"tb-price"},[[TX("\xA5"+(total))].join("")]),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"btn btn-primary","data-hover-class":"btn-hover","data-tap":"goPay"},[[TX("\u53BB\u4ED8\u6B3E \xA5"+(total))].join("")]),"\\n    ",E("view",{"class":"tab-gap"},[[].join("")]),"\\n  "].join("")])):("")),"\\n  ",((step === 'pay')?(E("view",{"class":"pad"},[["\\n    ",E("view",{"class":"sec-title"},[[TX("\u786E\u8BA4\u4ED8\u6B3E")].join("")]),"\\n\\n    ",E("view",{"class":"pay-card"},[["\\n      ",E("view",{"class":"pc-label"},[[TX("\u652F\u4ED8\u91D1\u989D")].join("")]),"\\n      ",E("view",{"class":"pc-money"},[[TX("\xA5"+(total))].join("")]),"\\n      ",E("view",{"class":"pc-line"},[[].join("")]),"\\n      ",E("view",{"class":"pc-row"},[[E("text",{},[[TX("\u6536\u6B3E\u65B9")].join("")]),E("text",{},[[TX((templeName)+"\uFF08\u4EE3\u7948\u798F\u670D\u52A1\uFF09")].join("")])].join("")]),"\\n      ",E("view",{"class":"pc-row"},[[E("text",{},[[TX("\u652F\u4ED8\u65B9\u5F0F")].join("")]),E("text",{},[[TX("\u5FAE\u4FE1\u652F\u4ED8")].join("")])].join("")]),"\\n      ",E("view",{"class":"pc-row"},[[E("text",{},[[TX("\u670D\u52A1\u5185\u5BB9")].join("")]),E("text",{},[[TX("\u57FA\u7840\u4EE3\u7948\u798F\uFF08\u542B\u5F71\u50CF\u56DE\u4F20\uFF09"+(extraCount ? ' + ' + extraCount + ' \u9879\u589E\u503C' : ''))].join("")])].join("")]),"\\n    "].join("")]),"\\n\\n    ",((!paying)?(E("view",{"class":"btn btn-primary","data-hover-class":"btn-hover","data-tap":"confirmPay"},[[TX("\u786E\u8BA4\u652F\u4ED8 \xA5"+(total))].join("")])):((E("view",{"class":"btn btn-primary paying"},[[TX("\u652F\u4ED8\u5904\u7406\u4E2D\u2026")].join("")])))),((!paying)?(E("view",{"class":"text-btn center","data-tap":"backExtras"},[[TX("\u8FD4\u56DE\u4FEE\u6539")].join("")])):("")),E("view",{"class":"tab-gap"},[[].join("")]),"\\n  "].join("")])):("")),"\\n  ",((step === 'done')?(E("view",{"class":"pad"},[["\\n    ",E("view",{"class":"done-mark"},[[TX("\u2713")].join("")]),"\\n    ",E("view",{"class":"done-title"},[[TX("\u4ED8\u6B3E\u5B8C\u6210\uFF0C\u5FC3\u610F\u5DF2\u6258\u4ED8")].join("")]),"\\n    ",E("view",{"class":"done-sub"},[[TX((templeName)+" \u5DF2\u6536\u5230\u4F60\u7684\u4EE3\u7948\u798F\u8BF7\u6C42\uFF0C\u4F1A\u5728\u8FD9\u4E24\u65E5\u4E8E\u6BBF\u524D\u5B8C\u6210\uFF0C\u5B8C\u6210\u540E\u628A\u73B0\u573A\u5F71\u50CF\u53D1\u7ED9\u4F60\u3002")].join("")]),"\\n\\n    ",E("view",{"class":"card"},[["\\n      ",E("view",{"class":"kv-row"},[[E("text",{"class":"kv-k"},[[TX("\u8BA2\u5355\u53F7")].join("")]),E("text",{"class":"kv-v"},[[TX((order?.no))].join("")])].join("")]),"\\n      ",E("view",{"class":"kv-row"},[[E("text",{"class":"kv-k"},[[TX("\u5BFA\u89C2")].join("")]),E("text",{"class":"kv-v"},[[TX((order?.temple))].join("")])].join("")]),"\\n      ",E("view",{"class":"kv-row"},[[E("text",{"class":"kv-k"},[[TX("\u795E\u660E")].join("")]),E("text",{"class":"kv-v"},[[TX((order?.god))].join("")])].join("")]),"\\n      ",E("view",{"class":"kv-row"},[[E("text",{"class":"kv-k"},[[TX("\u57FA\u7840\u5305\u542B")].join("")]),E("text",{"class":"kv-v"},[[TX("\u73B0\u573A\u5F71\u50CF\u56DE\u4F20")].join("")])].join("")]),"\\n      ",E("view",{"class":"kv-row"},[[E("text",{"class":"kv-k"},[[TX("\u5B9E\u4ED8")].join("")]),E("text",{"class":"kv-v"},[[TX("\xA5"+(order?.total))].join("")])].join("")]),"\\n      ",E("view",{"class":"kv-row"},[[E("text",{"class":"kv-k"},[[TX("\u589E\u503C\u670D\u52A1")].join("")]),E("text",{"class":"kv-v"},[[TX((order?.extrasText || '\u672A\u52A0\u9009'))].join("")])].join("")]),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"card"},[["\\n      ",E("view",{"class":"panel-label"},[[TX("\u63A5\u4E0B\u6765")].join("")]),"\\n      ",((status?.steps)||[]).map(function(item,index){return E("view",{"class":"st-row"},[["\\n        ",E("view",{"class":"st-dot "+(index <= status?.step ? 'on' : '')},[[].join("")]),"\\n        ",E("view",{"class":"st-name "+(index <= status?.step ? 'on' : '')},[[TX((item))].join("")]),"\\n      "].join("")]);}).join(""),"\\n      ",E("view",{"class":"st-note"},[[TX((status?.statusText))].join("")]),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"btn btn-primary","data-hover-class":"btn-hover","data-tap":"backHome"},[[TX("\u8FD4\u56DE\u9996\u9875")].join("")]),"\\n    ",E("view",{"class":"tab-gap"},[[].join("")]),"\\n  "].join("")])):("")),((paying)?(E("view",{"class":"pay-mask"},[["\\n    ",E("view",{"class":"pm-box"},[["\\n      ",E("view",{"class":"pm-spin"},[[].join("")]),"\\n      ",E("view",{"class":"pm-text"},[[TX("\u6B63\u5728\u5904\u7406\u652F\u4ED8\u2026")].join("")]),"\\n    "].join("")]),"\\n  "].join("")])):(""))].join("")]))))].join(""));}`);
        return __exprFn(E, TX, d);
      };
    }
  });

  // gen/renders/pkgRegion__pages__region__region.cjs
  var require_pkgRegion_pages_region_region = __commonJS({
    "gen/renders/pkgRegion__pages__region__region.cjs"(exports, module) {
      var __exprFn;
      function __data(d) {
        return new Proxy(d || {}, {
          has: function(t, k) {
            if (typeof k === "symbol" || k === "E" || k === "TX" || k === "d") return Reflect.has(t, k);
            return true;
          },
          get: function(t, k) {
            if (typeof k === "symbol") return Reflect.get(t, k);
            return k in t ? t[k] : void 0;
          }
        });
      }
      module.exports = function(E, TX, d) {
        d = __data(d);
        if (!__exprFn) __exprFn = new Function("E", "TX", "d", `with(d){return ([E("view",{"class":"region-page","style":(theme?.vars)+"; background: "+(theme?.primary)+"; padding-top: "+(top)+"px;"},[["\\n\\n  ",E("view",{"class":"rnav","style":"height: "+(navHeight)+"px;"},[["\\n    ",((canBack)?(E("view",{"class":"back","data-tap":"back"},[["\\n      ",E("img",{"class":"back-ico","src":"/images/icons/back-thin-light.png","mode":"aspectFit"},[[].join("")]),"\\n    "].join("")])):("")),E("view",{"class":"rnav-title"},[[TX("\u9009\u62E9\u6587\u5316\u533A")].join("")]),"\\n  "].join("")]),"\\n\\n  ",E("view",{"class":"intro"},[["\\n    ",E("view",{"class":"r-h1"},[[TX("\u4E00\u65B9\u6C34\u571F\uFF0C\u4E00\u65B9\u798F\u6C14")].join("")]),"\\n  "].join("")]),"\\n\\n  ",E("view",{"class":"preview"},[["\\n    ",E("view",{"class":"preview-god"},[["\\n      ",E("img",{"class":"preview-img","src":(pending?.godImg),"mode":"aspectFill"},[[].join("")]),"\\n    "].join("")]),"\\n    ",E("view",{"class":"grow"},[["\\n      ",E("view",{"class":"p-name"},[[TX((pending?.name))].join("")]),"\\n    "].join("")]),"\\n    ",E("view",{"class":"p-seal","style":"color: "+(theme?.accentText)+"; border-color: "+(theme?.accentText)+";"},[[TX("\u798F")].join("")]),"\\n  "].join("")]),"\\n\\n  ",E("scroll-view",{"scroll-y":"","class":"rlist"},[["\\n    ",E("view",{"class":"rgrid"},[["\\n      ",((regions)||[]).map(function(item,index){return E("view",{"class":"tap-card ropt "+(index === pendingIndex ? 'selected' : ''),"data-hover-class":"ropt-press","data-hover-start":"0","data-hover-stay":"120","data-index":(index),"data-tap":"choose","style":(index === pendingIndex ? 'border-color:' + item?.accentText + ';' : '')},[["\\n        ",E("view",{"class":"swatch","style":"background: "+(item?.primary)+"; border-color: "+(item?.accentText)+"; color: "+(item?.onPrimary)+";"},[["\\n          ",((index !== pendingIndex)?(E("view",{"class":"swatch-num"},[[TX((index + 1))].join("")])):("")),((index === pendingIndex)?(E("view",{"class":"swatch-check"},[[TX("\u2713")].join("")])):("")),E("view",{"class":"swatch-dot","style":"background: "+(item?.accentText)+";"},[[].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"ropt-copy"},[["\\n          ",E("view",{"class":"ropt-name"},[[TX((item?.name))].join("")]),"\\n        "].join("")]),"\\n      "].join("")]);}).join(""),"\\n    "].join("")]),"\\n  "].join("")]),"\\n"].join("")]),"\\n"].join(""));}`);
        return __exprFn(E, TX, d);
      };
    }
  });

  // gen/renders/pkgRegion__pages__faith__faith.cjs
  var require_pkgRegion_pages_faith_faith = __commonJS({
    "gen/renders/pkgRegion__pages__faith__faith.cjs"(exports, module) {
      var __exprFn;
      function __data(d) {
        return new Proxy(d || {}, {
          has: function(t, k) {
            if (typeof k === "symbol" || k === "E" || k === "TX" || k === "d") return Reflect.has(t, k);
            return true;
          },
          get: function(t, k) {
            if (typeof k === "symbol") return Reflect.get(t, k);
            return k in t ? t[k] : void 0;
          }
        });
      }
      module.exports = function(E, TX, d) {
        d = __data(d);
        if (!__exprFn) __exprFn = new Function("E", "TX", "d", `with(d){return ([E("view",{"class":"page pad faith-page","style":(theme?.vars)},[["\\n  ",E("view",{"class":"progress"},[["\\n    ",E("view",{"class":"p-step done"},[["\\n      ",E("view",{"class":"p-dot"},[[TX("\u2713")].join("")]),"\\n      ",E("view",{"class":"p-text"},[[TX((regionName)+"\u6587\u5316\u533A")].join("")]),"\\n    "].join("")]),"\\n    ",E("view",{"class":"p-line"},[[].join("")]),"\\n    ",E("view",{"class":"p-step active"},[["\\n      ",E("view",{"class":"p-dot"},[[TX("2")].join("")]),"\\n      ",E("view",{"class":"p-text"},[[TX("\u6587\u5316\u504F\u597D")].join("")]),"\\n    "].join("")]),"\\n  "].join("")]),"\\n\\n  ",E("view",{"class":"head"},[["\\n    ",E("view",{"class":"h1"},[[TX("\u8BA9\u5FC3\u613F\uFF0C"),E("br",{},[[].join("")]),TX("\u627E\u5230\u719F\u6089\u7684\u5F52\u5904")].join("")]),"\\n  "].join("")]),"\\n\\n  ",E("view",{"class":"row-between instruction"},[["\\n    ",E("view",{"class":"muted small"},[[TX("\u53EF\u591A\u9009 \xB7 \u81F3\u5C11\u9009\u62E9\u4E00\u79CD")].join("")]),"\\n    ",E("view",{"class":"ins-actions"},[["\\n      ",E("view",{"class":"text-btn","data-tap":"toggleAll"},[[TX((allSelected ? '\u53D6\u6D88\u5168\u9009' : '\u6211\u90FD\u60F3\u4E86\u89E3'))].join("")]),"\\n      ",E("view",{"class":"text-btn done "+(selected?.length ? '' : 'off'),"data-tap":"finish"},[[TX("\u5B8C\u6210")].join("")]),"\\n    "].join("")]),"\\n  "].join("")]),"\\n\\n  ",E("view",{"class":"options"},[["\\n    ",((options)||[]).map(function(item,index){return E("view",{"class":"tap-card option "+(item?.checked ? 'selected' : ''),"data-id":(item?.id),"data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"toggle"},[["\\n      ",E("view",{"class":"opt-art"},[["\\n        ",E("img",{"class":"opt-img","src":(item?.img),"mode":"aspectFit"},[[].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"grow opt-copy"},[["\\n        ",E("view",{"class":"row-between"},[["\\n          ",E("view",{"class":"opt-name"},[[TX((item?.name))].join("")]),"\\n          ",E("view",{"class":"check "+(item?.checked ? 'on' : '')},[[TX((item?.checked ? '\u2713' : ''))].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"opt-desc"},[[TX((item?.desc))].join("")]),"\\n      "].join("")]),"\\n    "].join("")]);}).join(""),"\\n  "].join("")]),"\\n\\n"].join("")]),"\\n"].join(""));}`);
        return __exprFn(E, TX, d);
      };
    }
  });

  // gen/renders/pkgRegion__pages__calendar__calendar.cjs
  var require_pkgRegion_pages_calendar_calendar = __commonJS({
    "gen/renders/pkgRegion__pages__calendar__calendar.cjs"(exports, module) {
      var __exprFn;
      function __data(d) {
        return new Proxy(d || {}, {
          has: function(t, k) {
            if (typeof k === "symbol" || k === "E" || k === "TX" || k === "d") return Reflect.has(t, k);
            return true;
          },
          get: function(t, k) {
            if (typeof k === "symbol") return Reflect.get(t, k);
            return k in t ? t[k] : void 0;
          }
        });
      }
      module.exports = function(E, TX, d) {
        d = __data(d);
        if (!__exprFn) __exprFn = new Function("E", "TX", "d", `with(d){return ([E("view",{"class":"page pad cal-page","style":(theme?.vars)},[["\\n  ",E("view",{"class":"head fade-up"},[["\\n    ",E("view",{"class":"h1"},[[TX("\u65E5\u65E5\u662F\u597D\u65E5")].join("")]),"\\n  "].join("")]),"\\n\\n  ",E("view",{"class":"day-card fade-up","style":"background: "+(theme?.primary)+";"},[["\\n    ",E("view",{"class":"row-between dc-top"},[["\\n      ",E("text",{},[[TX((sel?.year)+" \u5E74 "+(sel?.month + 1)+" \u6708")].join("")]),"\\n      ",E("view",{"class":"sun"},[[E("view",{"class":"sun-core"},[[].join("")])].join("")]),"\\n    "].join("")]),"\\n    ",E("view",{"class":"day-number"},[[TX((sel?.dayText))].join("")]),"\\n    ",E("view",{"class":"date-detail"},[["\\n      ",E("text",{},[[TX((weekText))].join("")]),"\\n      ",E("text",{"class":"dot-div"},[[TX("\xB7")].join("")]),"\\n      ",E("text",{},[[TX("\u5C81\u6B21 "+(ganZhi))].join("")]),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"ji-row"},[["\\n      ",E("text",{"class":"ji-badge"},[[TX("\u5FCC")].join("")]),"\\n      ",E("text",{"class":"ji-text"},[[TX((jiText))].join("")]),"\\n      ",E("text",{"class":"weather"},[[TX((weather?.condition)+" "+(weather?.temperature)+"\xB0C \xB7 "+(weather?.wind))].join("")]),"\\n    "].join("")]),"\\n\\n  "].join("")]),"\\n\\n  ",E("view",{"class":"card week-card"},[["\\n    ",E("view",{"class":"row-between"},[["\\n      ",E("view",{"class":"h3"},[[TX("\u628A\u597D\u65E5\u5B50\u8BB0\u5728\u5FC3\u4E0A")].join("")]),"\\n      ",E("view",{"class":"text-btn","data-tap":"toggleMonth"},[[TX((calendarMode ? '\u6536\u8D77' : '\u5C55\u5F00\u6708\u5386'))].join("")]),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"week-strip"},[["\\n      ",((weekDays)||[]).map(function(item,index){return E("view",{"class":"tap-card week-day "+(item?.selected ? 'selected' : ''),"data-key":(item?.key),"data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"pickWeek","style":(item?.selected ? 'background:' + theme?.primary + ';color:' + theme?.onPrimary : '')},[["\\n        ",E("text",{"class":"wd-label"},[[TX((item?.label))].join("")]),"\\n        ",E("text",{"class":"wd-num"},[[TX((item?.num))].join("")]),"\\n        ",E("text",{"class":"wd-tag"},[[TX((item?.isToday ? '\u4ECA' : '\xB7'))].join("")]),"\\n      "].join("")]);}).join(""),"\\n    "].join("")]),"\\n\\n    ",((calendarMode)?(E("view",{"class":"month-calendar"},[["\\n      ",E("view",{"class":"row-between month-head"},[["\\n        ",E("view",{"class":"mnav","data-step":"-1","data-tap":"shiftMonth"},[[E("view",{"class":"chev"},[[].join("")])].join("")]),"\\n        ",E("text",{"class":"month-label"},[[TX((monthLabel))].join("")]),"\\n        ",E("view",{"class":"mnav next","data-step":"1","data-tap":"shiftMonth"},[[E("view",{"class":"chev"},[[].join("")])].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"month-week"},[["\\n        ",((weekLabels)||[]).map(function(item,index){return E("text",{},[[TX((item))].join("")]);}).join(""),"\\n      "].join("")]),"\\n      ",E("view",{"class":"month-grid"},[["\\n        ",((cells)||[]).map(function(item,index){return E("view",{"class":"tap-card cell "+(item?.day === 0 ? 'blank' : '')+" "+(item?.selected ? 'selected' : ''),"data-day":(item?.day),"data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"pickCell","style":(item?.selected ? 'background:' + theme?.primary + ';color:' + theme?.onPrimary : '')},[["\\n          ",((item?.day)?(E("text",{},[[TX((item?.day))].join("")])):(""))].join("")]);}).join(""),"\\n      "].join("")]),"\\n    "].join("")])):(""))].join("")]),"\\n\\n  ",E("view",{"class":"tap-card culture-card","data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"openCulture"},[["\\n    ",E("view",{"class":"cc-head"},[["\\n      ",E("view",{"class":"small-seal"},[[TX("\u4FD7")].join("")]),"\\n      ",E("view",{"class":"grow"},[["\\n        ",E("view",{"class":"event-title"},[[TX((theme?.name)+"\u6C11\u4FD7\u5C0F\u8BB0")].join("")]),"\\n        ",E("view",{"class":"event-p"},[[TX((subtitle))].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"cc-more"},[[TX("\u8BFB\u5168\u6587"),E("view",{"class":"chev-r"},[[].join("")])].join("")]),"\\n    "].join("")]),"\\n    ",E("view",{"class":"cc-list"},[["\\n      ",((teasers)||[]).map(function(item,index){return E("view",{"class":"cc-item"},[["\\n        ",E("text",{"class":"cc-month"},[[TX((item?.m))].join("")]),"\\n        ",E("text",{"class":"cc-name"},[[TX((item?.t))].join("")]),"\\n      "].join("")]);}).join(""),"\\n      ",E("view",{"class":"cc-phrase"},[[TX("\u300C"+(phrase?.text)+"\u300D \xB7 "+(phrase?.mean))].join("")]),"\\n    "].join("")]),"\\n  "].join("")]),"\\n\\n  ",E("view",{"class":"tab-gap"},[[].join("")]),"\\n"].join("")]),"\\n"].join(""));}`);
        return __exprFn(E, TX, d);
      };
    }
  });

  // gen/renders/pkgRegion__pages__culture__culture.cjs
  var require_pkgRegion_pages_culture_culture = __commonJS({
    "gen/renders/pkgRegion__pages__culture__culture.cjs"(exports, module) {
      var __exprFn;
      function __data(d) {
        return new Proxy(d || {}, {
          has: function(t, k) {
            if (typeof k === "symbol" || k === "E" || k === "TX" || k === "d") return Reflect.has(t, k);
            return true;
          },
          get: function(t, k) {
            if (typeof k === "symbol") return Reflect.get(t, k);
            return k in t ? t[k] : void 0;
          }
        });
      }
      module.exports = function(E, TX, d) {
        d = __data(d);
        if (!__exprFn) __exprFn = new Function("E", "TX", "d", `with(d){return ([E("view",{"class":"page culture","style":(theme?.vars)},[["\\n  ",E("view",{"class":"ch","style":"background: "+(theme?.primary)+";"},[["\\n    ",E("view",{"class":"ch-mask"},[[].join("")]),"\\n    ",E("view",{"class":"ch-body"},[["\\n      ",E("view",{"class":"ch-title"},[[TX((cultureTitle))].join("")]),"\\n    "].join("")]),"\\n  "].join("")]),"\\n\\n  ",E("view",{"class":"pad"},[["\\n    ",E("view",{"class":"card"},[["\\n      ",E("view",{"class":"panel-label"},[[TX("\u4ECE\u54EA\u91CC\u6765")].join("")]),"\\n      ",E("view",{"class":"body"},[[TX((culture?.intro))].join("")]),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"card"},[["\\n      ",E("view",{"class":"panel-label"},[[TX("\u4E00\u5E74\u91CC\u7684\u8282\u4FD7 \xB7 "+(theme?.name))].join("")]),"\\n      ",((culture?.festivals)||[]).map(function(item,index){return E("view",{"class":"fx-row"},[["\\n        ",E("view",{"class":"fx-month"},[[TX((item?.m))].join("")]),"\\n        ",E("view",{"class":"grow"},[["\\n          ",E("view",{"class":"fx-name"},[[TX((item?.t))].join("")]),"\\n          ",E("view",{"class":"fx-desc"},[[TX((item?.d))].join("")]),"\\n        "].join("")]),"\\n      "].join("")]);}).join(""),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"card"},[["\\n      ",E("view",{"class":"panel-label"},[[TX("\u4F9B\u684C\u4E0A\u7684\u8BB2\u7A76")].join("")]),"\\n      ",((culture?.offerings)||[]).map(function(item,index){return E("view",{"class":"of-item"},[["\\n        ",E("view",{"class":"of-seal"},[[TX((index + 1))].join("")]),"\\n        ",E("view",{"class":"grow"},[["\\n          ",E("view",{"class":"of-name"},[[TX((item?.t))].join("")]),"\\n          ",E("view",{"class":"of-desc"},[[TX((item?.d))].join("")]),"\\n        "].join("")]),"\\n      "].join("")]);}).join(""),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"card"},[["\\n      ",E("view",{"class":"panel-label"},[[TX("\u8FDB\u5E99\u7684\u793C\u6570")].join("")]),"\\n      ",((culture?.etiquette)||[]).map(function(item,index){return E("view",{"class":"et-row"},[["\\n        ",E("view",{"class":"et-dot"},[[].join("")]),"\\n        ",E("text",{"class":"et-text"},[[TX((item))].join("")]),"\\n      "].join("")]);}).join(""),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"card phrase-card"},[["\\n      ",E("view",{"class":"ph-head"},[["\\n        ",E("view",{"class":"panel-label"},[[TX("\u4E00\u53E5\u4E61\u97F3")].join("")]),"\\n        ",E("view",{"class":"ph-tag"},[[TX("\u65B9\u8A00\u8BFB\u97F3\u53C2\u8003")].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"ph-line"},[["\\n        ",((culture?.phrase?.syllables)||[]).map(function(item,index){return E("view",{"class":"ph-syl"},[["\\n          ",E("text",{"class":"ph-py"},[[TX((item?.p))].join("")]),"\\n          ",E("text",{"class":"ph-zi "+(item?.p ? '' : 'ph-punc')},[[TX((item?.c))].join("")]),"\\n        "].join("")]);}).join(""),"\\n      "].join("")]),"\\n      ",E("view",{"class":"ph-mean"},[[TX((culture?.phrase?.mean))].join("")]),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"note-card"},[[TX((culture?.tip))].join("")]),"\\n  "].join("")]),"\\n  ",E("view",{"class":"tab-gap"},[[].join("")]),"\\n"].join("")]),"\\n"].join(""));}`);
        return __exprFn(E, TX, d);
      };
    }
  });

  // gen/renders/pkgRegion__pages__history__history.cjs
  var require_pkgRegion_pages_history_history = __commonJS({
    "gen/renders/pkgRegion__pages__history__history.cjs"(exports, module) {
      var __exprFn;
      function __data(d) {
        return new Proxy(d || {}, {
          has: function(t, k) {
            if (typeof k === "symbol" || k === "E" || k === "TX" || k === "d") return Reflect.has(t, k);
            return true;
          },
          get: function(t, k) {
            if (typeof k === "symbol") return Reflect.get(t, k);
            return k in t ? t[k] : void 0;
          }
        });
      }
      module.exports = function(E, TX, d) {
        d = __data(d);
        if (!__exprFn) __exprFn = new Function("E", "TX", "d", `with(d){return ([E("view",{"class":"page history","style":(theme?.vars)},[["\\n  ",E("view",{"class":"pad hr-head"},[["\\n    ",E("view",{"class":"row-between hr-top"},[["\\n      ",E("view",{"class":"grow"},[["\\n        ",E("view",{"class":"hr-date"},[[TX((dateLine))].join("")]),"\\n        ",E("view",{"class":"hr-hello"},[[TX((greeting)+"\uFF0C"),E("text",{"class":"hr-name"},[[TX((name))].join("")])].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"hr-seal","data-hover-class":"seal-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"openBook","aria-role":"button","aria-label":"\u6253\u5F00\u5FC3\u613F\u7C3F"},[["\\n        ",E("text",{"class":"hr-seal-char"},[[TX("\u613F")].join("")]),"\\n        ",((count)?(E("view",{"class":"hr-dot"},[[].join("")])):(""))].join("")]),"\\n    "].join("")]),"\\n    ",E("view",{"class":"hr-sub"},[[TX("\u613F\u5FC3\u5E38\u5B89\uFF0C\u6240\u6C42\u7686\u6709\u56DE\u54CD")].join("")]),"\\n  "].join("")]),"\\n\\n  ",E("view",{"class":"pad quick-row"},[["\\n    ",E("view",{"class":"quick rhythm-mini tap-card","data-hover-class":"quick-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"openRhythm","aria-role":"button","aria-label":"\u67E5\u770B\u5FC3\u613F\u8282\u594F\u8BE6\u60C5"},[["\\n      ",E("view",{"class":"rm-head"},[["\\n        ",E("view",{"class":"rm-title"},[[TX("\u5FC3\u613F\u8282\u594F")].join("")]),"\\n        ",E("view",{"class":"rm-pill"},[[TX("\u8FD1 7 \u5929 \u203A")].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"rm-chart"},[["\\n        ",((trend)||[]).map(function(item,index){return E("view",{"class":"rm-col"},[["\\n          ",E("view",{"class":"rm-bar "+(item?.today ? 'is-today' : ''),"style":"height:"+(item?.miniH)+"rpx"},[[].join("")]),"\\n        "].join("")]);}).join(""),"\\n      "].join("")]),"\\n      ",E("view",{"class":"rm-foot"},[["\\n        ",E("text",{"class":"rm-num"},[[TX((weekCount))].join("")]),"\\n        ",E("text",{"class":"rm-cap"},[[TX("\u672C\u5468")].join("")]),"\\n        ",E("text",{"class":"rm-sep"},[[TX("\xB7")].join("")]),"\\n        ",E("text",{"class":"rm-cap"},[[TX("\u7D2F\u8BA1 "+(count))].join("")]),"\\n      "].join("")]),"\\n    "].join("")]),"\\n    ",E("view",{"class":"quick quick-offer"},[["\\n      ",E("view",{"class":"qo-head"},[["\\n        ",E("text",{"class":"qo-title"},[[TX("\u4F9B\u54C1\u504F\u597D")].join("")]),"\\n        ",E("text",{"class":"qo-total"},[[TX((offeringTotal)+" \u4EFD")].join("")]),"\\n      "].join("")]),"\\n\\n      ",((offeringRows?.length)?(E("scroll-view",{"scroll-y":"","class":"qo-scroll"},[["\\n        ",((offeringRows)||[]).map(function(item,index){return E("view",{"class":"offer-row"},[["\\n          ",E("view",{"class":"offer-rank "+(item?.isTop ? 'is-top' : '')},[[TX((item?.rank))].join("")]),"\\n          ",E("view",{"class":"offer-main"},[["\\n            ",E("view",{"class":"offer-line"},[["\\n              ",E("text",{"class":"offer-name"},[[TX((item?.name))].join("")]),"\\n              ",E("text",{"class":"offer-count"},[[TX((item?.count)+" \u6B21")].join("")]),"\\n            "].join("")]),"\\n            ",E("view",{"class":"offer-track"},[["\\n              ",E("view",{"class":"offer-fill "+(item?.isTop ? 'is-top' : ''),"style":"width:"+(item?.width)+"%"},[[].join("")]),"\\n            "].join("")]),"\\n          "].join("")]),"\\n        "].join("")]);}).join(""),"\\n        ",((offeringMore)?(E("view",{"class":"offer-more"},[[TX("\u8FD8\u6709 "+(offeringMore)+" \u79CD\u4F9B\u54C1\u6CA1\u6709\u5217\u51FA")].join("")])):(""))].join("")])):((E("view",{"class":"qo-empty"},[["\\n        ",E("text",{},[[TX("\u8FD8\u6CA1\u6709\u4F9B\u54C1\u8BB0\u5F55")].join("")]),"\\n      "].join("")]))))].join("")]),"\\n  "].join("")]),"\\n\\n  ",E("view",{"class":"pad"},[["\\n    ",E("view",{"class":"word-card"},[["\\n      ",E("view",{"class":"wc-head"},[["\\n        ",E("view",{"class":"grow"},[["\\n          ",E("view",{"class":"wc-title"},[[TX("\u5FC3\u613F\u8BCD\u4E91")].join("")]),"\\n          ",E("view",{"class":"wc-sub"},[[TX("\u5199\u4E0B\u7684\u5FC3\u613F\uFF0C\u957F\u6210\u4E00\u68F5\u6811")].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"wc-pill"},[[TX((count)+" \u6761")].join("")]),"\\n      "].join("")]),"\\n\\n      ",((wishWords?.length)?(E("view",{"class":"tree-stage"},[["\\n        ",((wishWords)||[]).map(function(item,index){return E("view",{"class":"tree-word t"+(item?.tone)+" "+(item?.dir),"style":"left:"+(item?.left)+"%;top:"+(item?.top)+"%;font-size:"+(item?.size)+"rpx;opacity:"+(item?.opacity)},[[TX((item?.word))].join("")]);}).join(""),"\\n      "].join("")])):((E("view",{"class":"tree-empty"},[["\\n        ",E("text",{"class":"ce-char"},[[TX("\u613F")].join("")]),"\\n        ",E("text",{"class":"ce-text"},[[TX("\u8FD8\u6CA1\u6709\u8DB3\u591F\u7684\u5FC3\u613F\uFF0C\u53BB\u5199\u4E0B\u7B2C\u4E00\u53E5")].join("")]),"\\n      "].join("")])))),E("view",{"class":"wc-foot"},[["\\n        ",E("text",{"class":"wc-note"},[[TX("\u5B57\u8D8A\u5927\uFF0C\u5FC3\u8D8A\u5E38\u5FF5")].join("")]),"\\n      "].join("")]),"\\n    "].join("")]),"\\n  "].join("")]),"\\n\\n  ",((showRhythm)?(E("view",{"class":"rhythm-mask","data-tap":"closeRhythm","data-catch-tap":"1","data-touchmove":"noop","data-catch-touchmove":"1"},[["\\n    ",E("view",{"class":"rhythm-panel","data-tap":"noop","data-catch-tap":"1"},[["\\n      ",E("view",{"class":"rhythm-head"},[["\\n        ",E("view",{"class":"grow"},[["\\n          ",E("view",{"class":"rhythm-eyebrow"},[[TX("\u8FD1 7 \u5929")].join("")]),"\\n          ",E("view",{"class":"rhythm-title"},[[TX("\u5FC3\u613F\u8282\u594F")].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"rhythm-close","data-hover-class":"seal-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"closeRhythm","data-catch-tap":"1"},[[TX("\xD7")].join("")]),"\\n      "].join("")]),"\\n\\n      ",E("view",{"class":"rhythm-sum"},[["\\n        ",E("text",{"class":"rhythm-sum-num"},[[TX((weekCount))].join("")]),"\\n        ",E("text",{"class":"rhythm-sum-cap"},[[TX("\u6B21\u5FC3\u613F\uFF0C\u7559\u5728\u8FD9\u4E00\u5468")].join("")]),"\\n      "].join("")]),"\\n\\n      ",E("view",{"class":"rhythm-chart"},[["\\n        ",((trend)||[]).map(function(item,index){return E("view",{"class":"rhythm-col"},[["\\n          ",E("view",{"class":"rhythm-count"},[[TX((item?.value))].join("")]),"\\n          ",E("view",{"class":"rhythm-bar-area"},[["\\n            ",E("view",{"class":"rhythm-bar "+(item?.today ? 'is-today' : '')+" "+(item?.value ? '' : 'is-empty'),"style":"height:"+(item?.h)+"rpx"},[[].join("")]),"\\n          "].join("")]),"\\n          ",E("view",{"class":"rhythm-week"},[[TX((item?.week))].join("")]),"\\n          ",E("view",{"class":"rhythm-date"},[[TX((item?.dateText))].join("")]),"\\n        "].join("")]);}).join(""),"\\n      "].join("")]),"\\n\\n      ",E("view",{"class":"rhythm-metrics"},[["\\n        ",E("view",{"class":"rhythm-metric"},[["\\n          ",E("text",{"class":"rhythm-metric-num"},[[TX((monthCount))].join("")]),"\\n          ",E("text",{"class":"rhythm-metric-cap"},[[TX("\u672C\u6708")].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"rhythm-metric"},[["\\n          ",E("text",{"class":"rhythm-metric-num"},[[TX((count))].join("")]),"\\n          ",E("text",{"class":"rhythm-metric-cap"},[[TX("\u7D2F\u8BA1")].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"rhythm-metric"},[["\\n          ",E("text",{"class":"rhythm-metric-num"},[[TX((templeCount))].join("")]),"\\n          ",E("text",{"class":"rhythm-metric-cap"},[[TX("\u5BFA\u89C2")].join("")]),"\\n        "].join("")]),"\\n      "].join("")]),"\\n\\n      ",((earliestTime || latestTime)?(E("view",{"class":"rhythm-range"},[["\\n        ",E("view",{"class":"rr-row"},[["\\n          ",E("text",{"class":"rr-label"},[[TX("\u6700\u65E9\u7948\u798F")].join("")]),"\\n          ",E("text",{"class":"rr-time"},[[TX((earliestTime))].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"rr-row"},[["\\n          ",E("text",{"class":"rr-label"},[[TX("\u6700\u665A\u7948\u798F")].join("")]),"\\n          ",E("text",{"class":"rr-time"},[[TX((latestTime))].join("")]),"\\n        "].join("")]),"\\n      "].join("")])):(""))].join("")]),"\\n  "].join("")])):("")),((showBook)?(E("view",{"class":"book-mask","data-tap":"closeBook","data-catch-tap":"1","data-touchmove":"noop","data-catch-touchmove":"1"},[["\\n    ",E("view",{"class":"book-panel","data-tap":"noop","data-catch-tap":"1"},[["\\n      ",E("view",{"class":"book-head"},[["\\n        ",E("view",{"class":"grow"},[["\\n          ",E("view",{"class":"book-title"},[[TX("\u5FC3\u613F\u7C3F")].join("")]),"\\n          ",E("view",{"class":"book-sub"},[[TX("\u5171 "+(count)+" \u6761 \xB7 \u8F7B\u89E6\u518D\u62DC\uFF0C\u957F\u6309\u5220\u9664")].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"book-close","data-hover-class":"seal-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"closeBook","data-catch-tap":"1"},[[TX("\xD7")].join("")]),"\\n      "].join("")]),"\\n\\n      ",E("scroll-view",{"class":"book-tabs","scroll-x":""},[["\\n        ",E("view",{"class":"tab-row book-tab-row"},[["\\n          ",((matters)||[]).map(function(item,index){return E("view",{"class":"matter-tab "+(filter === item?.name ? 'active' : ''),"data-name":(item?.name),"data-tap":"pickMatter"},[["\\n            ",E("text",{},[[TX((item?.name))].join("")]),"\\n            ",E("text",{"class":"tab-count"},[[TX((item?.count))].join("")]),"\\n          "].join("")]);}).join(""),"\\n        "].join("")]),"\\n      "].join("")]),"\\n\\n      ",E("scroll-view",{"class":"book-list","scroll-y":""},[["\\n        ",((visible?.length)?(E("view",{"class":"book-inner"},[["\\n          ",((visible)||[]).map(function(item,index){return E("view",{"class":"tap-card bless-card","data-temple":(item?.temple),"data-god":(item?.deity),"data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"again","data-longpress":"remove","data-id":(item?.id)},[["\\n            ",E("view",{"class":"bc-top"},[["\\n              ",E("view",{"class":"bc-art"},[["\\n                ",E("img",{"class":"bc-img","src":(item?.deityImg),"mode":"aspectFit"},[[].join("")]),"\\n              "].join("")]),"\\n              ",E("view",{"class":"grow bc-copy"},[["\\n                ",E("view",{"class":"bc-god"},[[TX((item?.deity))].join("")]),"\\n                ",E("view",{"class":"bc-temple"},[[TX((item?.temple)+" \xB7 "+(item?.region))].join("")]),"\\n                ",E("view",{"class":"bc-time"},[[TX((item?.time))].join("")]),"\\n              "].join("")]),"\\n              ",E("view",{"class":"bc-no"},[[TX("NO."+(item?.no))].join("")]),"\\n            "].join("")]),"\\n            ",E("view",{"class":"bc-wish"},[[TX("\u300C"+(item?.wish)+"\u300D")].join("")]),"\\n            ",E("view",{"class":"bc-foot"},[["\\n              ",E("view",{"class":"bc-tags"},[["\\n                ",E("view",{"class":"bc-tag"},[[TX((item?.target)+(item?.relation ? ' \xB7 ' + item?.relation : ''))].join("")]),"\\n                ",((item?.matter)?(E("view",{"class":"bc-tag ghost"},[[TX((item?.matter))].join("")])):(""))].join("")]),"\\n              ",E("view",{"class":"bc-go"},[[TX("\u518D\u62DC "),E("text",{"class":"bc-go-arrow"},[[TX("\u2192")].join("")])].join("")]),"\\n            "].join("")]),"\\n            ",((item?.offeringsText)?(E("view",{"class":"bc-offer"},[[TX((item?.offeringsText))].join("")])):(""))].join("")]);}).join(""),"\\n\\n          ",E("view",{"class":"foot-note"},[[TX("\u8F7B\u89E6\u8BB0\u5F55\u53EF\u518D\u62DC\u4E00\u6B21\uFF0C\u957F\u6309\u53EF\u5220\u9664\u672C\u6761\u8BB0\u5F55\u3002")].join("")]),"\\n          ",E("view",{"class":"tab-gap"},[[].join("")]),"\\n        "].join("")])):(((count)?(E("view",{"class":"filter-empty"},[["\\n          ",E("view",{"class":"fe-char"},[[TX("\u613F")].join("")]),"\\n          ",E("view",{"class":"fe-title"},[[TX("\u300C"+(filter)+"\u300D\u4E0B\u8FD8\u6CA1\u6709\u5FC3\u613F")].join("")]),"\\n          ",E("view",{"class":"fe-p"},[[TX("\u6362\u4E2A\u5206\u7C7B\u770B\u770B\uFF0C\u6216\u518D\u6DFB\u4E00\u613F\u3002")].join("")]),"\\n        "].join("")])):((E("view",{"class":"empty-wrap"},[["\\n          ",E("view",{"class":"empty-seal"},[[TX("\u613F")].join("")]),"\\n          ",E("view",{"class":"empty-title"},[[TX("\u8FD8\u6CA1\u6709\u5FC3\u613F\u8BB0\u5F55")].join("")]),"\\n          ",E("view",{"class":"empty-p"},[[TX("\u53BB\u4E0A\u4E00\u70B7\u9999\uFF0C\u8BA9\u7B2C\u4E00\u4EFD\u5FC3\u613F\u7559\u5728\u8FD9\u91CC\u3002")].join("")]),"\\n          ",E("view",{"class":"btn btn-primary","data-hover-class":"btn-hover","data-tap":"goFlow"},[[TX("\u5F00\u59CB\u7B2C\u4E00\u6B21\u7948\u798F")].join("")]),"\\n          ",E("view",{"class":"tab-gap"},[[].join("")]),"\\n        "].join("")]))))))].join("")]),"\\n    "].join("")]),"\\n  "].join("")])):(""))].join("")]),"\\n"].join(""));}`);
        return __exprFn(E, TX, d);
      };
    }
  });

  // gen/renders/pkgShop__pages__shop__shop.cjs
  var require_pkgShop_pages_shop_shop = __commonJS({
    "gen/renders/pkgShop__pages__shop__shop.cjs"(exports, module) {
      var __exprFn;
      function __data(d) {
        return new Proxy(d || {}, {
          has: function(t, k) {
            if (typeof k === "symbol" || k === "E" || k === "TX" || k === "d") return Reflect.has(t, k);
            return true;
          },
          get: function(t, k) {
            if (typeof k === "symbol") return Reflect.get(t, k);
            return k in t ? t[k] : void 0;
          }
        });
      }
      module.exports = function(E, TX, d) {
        d = __data(d);
        if (!__exprFn) __exprFn = new Function("E", "TX", "d", `with(d){return ([E("view",{"class":"page shop","style":(theme?.vars)},[["\\n  ",E("view",{"class":"pad head"},[["\\n    ",((shop)?(E("view",{"class":"h1"},[[TX((shop?.title))].join("")])):((E("view",{"class":"h1"},[[TX("\u5BFA\u89C2\u6587\u521B")].join("")])))),((shop)?(E("view",{"class":"head-sub"},[[TX((shop?.subtitle))].join("")])):((E("view",{"class":"head-sub"},[[TX("\u6BCF\u5EA7\u5BFA\u89C2\u6709\u81EA\u5DF1\u7684\u4E00\u4EFD\u5FC3\u610F\uFF0C\u6311\u4E00\u5EA7\u8FDB\u53BB\u770B\u770B")].join("")])))),E("view",{"class":"tap-card wish-bar","data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"openCart"},[["\\n      ",E("view",{"class":"wish-icon bag"},[["\\n        ",E("img",{"class":"bag-img","src":"/images/icons/cart.png","mode":"aspectFit"},[[].join("")]),"\\n        ",((cartCount)?(E("text",{"class":"bag-num"},[[TX((cartCount))].join("")])):(""))].join("")]),"\\n      ",E("view",{"class":"grow"},[["\\n        ",E("view",{"class":"wish-title"},[[TX("\u8D2D\u7269\u8F66")].join("")]),"\\n        ",((cartCount)?(E("view",{"class":"wish-sub"},[[TX((cartCount)+" \u4EF6 \xB7 \xA5"+(cartTotal))].join("")])):((E("view",{"class":"wish-sub"},[[TX("\u8FD8\u6CA1\u6709\u6311\u597D\u7269")].join("")]))))].join("")]),"\\n      ",E("view",{"class":"chev dark"},[[].join("")]),"\\n    "].join("")]),"\\n  "].join("")]),"\\n\\n  ","\\n  ",((!shop)?(E("view",{"class":"pad"},[["\\n    ",E("view",{"class":"shop-list"},[["\\n      ",((shops)||[]).map(function(item,index){return E("view",{"class":"tap-card shop-row","data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-name":(item?.name),"data-tap":"pickShop"},[["\\n        ",E("img",{"class":"sr-cover","src":(item?.cover),"mode":"aspectFill"},[[].join("")]),"\\n        ",E("view",{"class":"grow"},[["\\n          ",E("view",{"class":"sr-name"},[[TX((item?.name))].join("")]),"\\n          ",E("view",{"class":"sr-sub"},[[TX((item?.place)+" \xB7 "+(item?.type))].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"sr-go"},[[TX((item?.count)+" \u4EF6"),E("view",{"class":"chev dark"},[[].join("")])].join("")]),"\\n      "].join("")]);}).join(""),"\\n    "].join("")]),"\\n    ",E("view",{"class":"tab-gap"},[[].join("")]),"\\n  "].join("")])):("")),"\\n  ",((shop)?(E("view",{"class":"pad"},[["\\n    ",E("scroll-view",{"scroll-x":"","class":"chips cat-chips"},[["\\n      ",((cats)||[]).map(function(item,index){return E("view",{"class":"chip "+(active === item ? 'selected' : ''),"data-cat":(item),"data-tap":"filterCat","style":(active === item ? 'background:' + theme?.primary + ';color:' + theme?.onPrimary + ';border-color:' + theme?.primary : '')},[[TX((item))].join("")]);}).join(""),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"goods-grid"},[["\\n      ",((list)||[]).map(function(item,index){return E("view",{"class":"tap-card goods","data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-id":(item?.id),"data-tap":"openDetail"},[["\\n        ",E("view",{"class":"g-photo"},[["\\n          ",E("img",{"class":"g-img","src":(item?.img),"mode":"aspectFill"},[[].join("")]),"\\n          ",((item?.own)?(E("view",{"class":"g-own"},[[TX("\u672C\u5BFA\u9650\u5B9A")].join("")])):(""))].join("")]),"\\n        ",E("view",{"class":"g-name"},[[TX((item?.name))].join("")]),"\\n        ",E("view",{"class":"g-sub"},[[TX((item?.sub))].join("")]),"\\n        ",E("view",{"class":"g-foot"},[["\\n          ",E("text",{"class":"g-price"},[[TX("\xA5"+(item?.price))].join("")]),"\\n          ",E("text",{"class":"g-cat"},[[TX((item?.cat))].join("")]),"\\n        "].join("")]),"\\n      "].join("")]);}).join(""),"\\n    "].join("")]),"\\n\\n    ",E("view",{"class":"shop-foot"},[[TX("\u4EE5\u4E0A\u4E3A\u672C\u5BFA\u6587\u521B\uFF0C\u7EBF\u4E0B\u53D6\u8D27\u53EF\u5230\u5BA2\u5802\u8BE2\u95EE")].join("")]),"\\n    ",E("view",{"class":"tab-gap"},[[].join("")]),"\\n  "].join("")])):("")),"\\n  ",((cartCount > 0)?(E("view",{"class":"tap-card cart-bar","data-hover-class":"tap-press","data-hover-start":"0","data-hover-stay":"80","data-tap":"openCart"},[["\\n    ",E("view",{"class":"cart-bag"},[["\\n      ",E("view",{"class":"cart-bag-body"},[[].join("")]),"\\n      ",E("text",{"class":"cart-bag-num"},[[TX((cartCount))].join("")]),"\\n    "].join("")]),"\\n    ",E("view",{"class":"grow"},[["\\n      ",E("view",{"class":"cart-total"},[[TX("\xA5"+(cartTotal))].join("")]),"\\n      ",E("view",{"class":"cart-tip"},[[TX((cartCount)+" \u4EF6 \xB7 \u53BB\u7ED3\u7B97")].join("")]),"\\n    "].join("")]),"\\n    ",E("view",{"class":"cart-go"},[[TX("\u7ED3\u7B97")].join("")]),"\\n  "].join("")])):("")),"\\n  ",((shop)?(E("view",{"class":"kf-btn","data-hover-class":"kf-press","data-tap":"openService"},[["\\n    ",E("view",{"class":"kf-ico"},[[TX("\u5BA2")].join("")]),"\\n    ",E("view",{"class":"kf-text"},[[TX("\u5BA2\u670D")].join("")]),"\\n  "].join("")])):("")),"\\n  ",((detail)?(E("view",{"class":"sheet-mask","data-tap":"closeDetail"},[["\\n    ",E("view",{"class":"detail","data-tap":"noop","data-catch-tap":"1"},[["\\n      ",E("view",{"class":"d-photo"},[["\\n        ",E("img",{"class":"d-img","src":(detail?.img),"mode":"aspectFill"},[[].join("")]),"\\n      "].join("")]),"\\n\\n      ",E("view",{"class":"d-name"},[[TX((detail?.name))].join("")]),"\\n      ",E("view",{"class":"d-sub"},[[TX((detail?.sub))].join("")]),"\\n      ",E("view",{"class":"d-price"},[[TX("\xA5"+(detail?.price)),E("text",{"class":"d-cat"},[[TX((detail?.cat))].join("")])].join("")]),"\\n      ",E("view",{"class":"d-desc"},[[TX((detail?.desc))].join("")]),"\\n\\n      ",E("view",{"class":"d-qty"},[["\\n        ",E("text",{"class":"qty-label"},[[TX("\u6570\u91CF")].join("")]),"\\n        ",E("view",{"class":"qty-step","data-step":"-1","data-tap":"numStep"},[[TX("-")].join("")]),"\\n        ",E("text",{"class":"qty-num"},[[TX((detail?.num))].join("")]),"\\n        ",E("view",{"class":"qty-step","data-step":"1","data-tap":"numStep"},[[TX("+")].join("")]),"\\n      "].join("")]),"\\n\\n      ",E("view",{"class":"d-actions"},[["\\n        ",E("view",{"class":"btn btn-primary cart-add","data-hover-class":"btn-hover","data-tap":"addCart"},[[E("view",{"class":"cart-add-ico"},[[].join("")]),TX("\u52A0\u5165\u8D2D\u7269\u8F66")].join("")]),"\\n      "].join("")]),"\\n    "].join("")]),"\\n  "].join("")])):(""))].join("")])].join(""));}`);
        return __exprFn(E, TX, d);
      };
    }
  });

  // gen/renders/pkgShop__pages__cart__cart.cjs
  var require_pkgShop_pages_cart_cart = __commonJS({
    "gen/renders/pkgShop__pages__cart__cart.cjs"(exports, module) {
      var __exprFn;
      function __data(d) {
        return new Proxy(d || {}, {
          has: function(t, k) {
            if (typeof k === "symbol" || k === "E" || k === "TX" || k === "d") return Reflect.has(t, k);
            return true;
          },
          get: function(t, k) {
            if (typeof k === "symbol") return Reflect.get(t, k);
            return k in t ? t[k] : void 0;
          }
        });
      }
      module.exports = function(E, TX, d) {
        d = __data(d);
        if (!__exprFn) __exprFn = new Function("E", "TX", "d", `with(d){return ([E("view",{"class":"page pad cart-page","style":(theme?.vars)},[["\\n  ",E("view",{"class":"head"},[["\\n    ",E("view",{"class":"h1"},[[TX("\u8D2D\u7269\u8F66")].join("")]),"\\n    ",((count)?(E("view",{"class":"head-sub"},[[TX((count)+" \u4EF6 \xB7 \u6765\u81EA\u5404\u5BFA\u89C2\u7684\u6587\u521B")].join("")])):((E("view",{"class":"head-sub"},[[TX("\u8FD8\u6CA1\u6311\u597D\u7269")].join("")]))))].join("")]),"\\n\\n  ",((count)?(E("view",{"class":"cart-list"},[["\\n    ",((items)||[]).map(function(item,index){return E("view",{"class":"cart-row"},[["\\n      ",E("view",{"class":"cart-thumb"},[["\\n        ",E("img",{"class":"cart-img","src":(item?.img),"mode":"aspectFill"},[[].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"grow"},[["\\n        ",E("view",{"class":"cart-name"},[[TX((item?.name))].join("")]),"\\n        ",((item?.temple)?(E("view",{"class":"cart-from"},[[TX((item?.temple)+" \u6587\u521B")].join("")])):((E("view",{"class":"cart-from"},[[TX("\u6587\u521B\u597D\u7269")].join("")])))),E("view",{"class":"cart-ops"},[["\\n          ",E("view",{"class":"qty-step","data-key":(item?.key),"data-step":"-1","data-tap":"step"},[[TX("-")].join("")]),"\\n          ",E("text",{"class":"qty-num"},[[TX((item?.qty))].join("")]),"\\n          ",E("view",{"class":"qty-step","data-key":(item?.key),"data-step":"1","data-tap":"step"},[[TX("+")].join("")]),"\\n          ",E("text",{"class":"cart-del","data-key":(item?.key),"data-tap":"remove"},[[TX("\u79FB\u9664")].join("")]),"\\n        "].join("")]),"\\n      "].join("")]),"\\n      ",E("view",{"class":"cart-line"},[[TX("\xA5"+(item?.line))].join("")]),"\\n    "].join("")]);}).join(""),"\\n\\n    ",E("view",{"class":"cart-clear","data-tap":"clear"},[[TX("\u6E05\u7A7A\u8D2D\u7269\u8F66")].join("")]),"\\n  "].join("")])):((E("view",{"class":"cart-empty"},[["\\n    ",E("view",{"class":"ce-mark"},[[TX("\u8D2D")].join("")]),"\\n    ",E("view",{"class":"ce-title"},[[TX("\u8D2D\u7269\u8F66\u662F\u7A7A\u7684")].join("")]),"\\n    ",E("view",{"class":"ce-sub"},[[TX("\u8FDB\u4E00\u5EA7\u5BFA\u89C2\uFF0C\u770B\u770B\u5B83\u81EA\u5DF1\u7684\u90A3\u4EFD\u6587\u521B")].join("")]),"\\n    ",E("view",{"class":"btn btn-primary ce-btn","data-hover-class":"btn-hover","data-tap":"goShop"},[[TX("\u53BB\u901B\u5BFA\u89C2\u6587\u521B")].join("")]),"\\n  "].join("")])))),"\\n  ",((count)?(E("view",{"class":"pay-bar"},[["\\n    ",E("view",{"class":"grow"},[["\\n      ",E("view",{"class":"pay-total"},[[TX("\xA5"+(total))].join("")]),"\\n      ",E("view",{"class":"pay-tip"},[[TX("\u5171 "+(count)+" \u4EF6 \xB7 \u53EF\u5F97\u798F\u6C14 +"+(gain))].join("")]),"\\n    "].join("")]),"\\n    ",E("view",{"class":"btn btn-primary pay-go","data-hover-class":"btn-hover","data-tap":"toPay"},[[TX("\u53BB\u7ED3\u7B97")].join("")]),"\\n  "].join("")])):("")),"\\n  ",((paying)?(E("view",{"class":"sheet-mask","data-tap":"closePay"},[["\\n    ",E("view",{"class":"sheet","data-tap":"noop","data-catch-tap":"1"},[["\\n      ",E("view",{"class":"sheet-head"},[["\\n        ",E("view",{"class":"h3"},[[TX("\u586B\u5199\u6536\u8D27\u4FE1\u606F")].join("")]),"\\n        ",E("view",{"class":"text-btn","data-tap":"closePay"},[[TX("\u6536\u8D77")].join("")]),"\\n      "].join("")]),"\\n\\n      ",E("view",{"class":"addr-form"},[["\\n        ",E("view",{"class":"field"},[["\\n          ",E("text",{"class":"field-label"},[[TX("\u6536\u4EF6\u4EBA")].join("")]),"\\n          ",E("input",{"class":"field-input","placeholder":"\u8BF7\u8F93\u5165\u6536\u4EF6\u4EBA\u59D3\u540D","value":(addr?.name),"data-field":"name","data-input":"onAddrInput","maxlength":"20"},[[].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"field"},[["\\n          ",E("text",{"class":"field-label"},[[TX("\u624B\u673A\u53F7")].join("")]),"\\n          ",E("input",{"class":"field-input","placeholder":"11 \u4F4D\u624B\u673A\u53F7","value":(addr?.phone),"data-field":"phone","data-input":"onAddrInput","maxlength":"11"},[[].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"field"},[["\\n          ",E("text",{"class":"field-label"},[[TX("\u6240\u5728\u5730\u533A")].join("")]),"\\n          ",E("picker",{"mode":"region","data-change":"pickCity","value":(addr?.city)},[["\\n            ",E("view",{"class":"field-input picker "+(addr?.city ? '' : 'ph')},[[TX((addr?.city || '\u9009\u62E9\u7701 / \u5E02 / \u533A'))].join("")]),"\\n          "].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"field"},[["\\n          ",E("text",{"class":"field-label"},[[TX("\u8BE6\u7EC6\u5730\u5740")].join("")]),"\\n          ",E("input",{"class":"field-input","placeholder":"\u8857\u9053\u3001\u95E8\u724C\u53F7\u7B49","value":(addr?.detail),"data-field":"detail","data-input":"onAddrInput","maxlength":"60"},[[].join("")]),"\\n        "].join("")]),"\\n      "].join("")]),"\\n\\n      ",E("view",{"class":"order-brief"},[["\\n        ",((items)||[]).map(function(item,index){return E("view",{"class":"ob-row"},[["\\n          ",E("text",{"class":"ob-name"},[[TX((item?.name)+" \xD7"+(item?.qty))].join("")]),"\\n          ",E("text",{"class":"ob-line"},[[TX("\xA5"+(item?.line))].join("")]),"\\n        "].join("")]);}).join(""),"\\n        ",E("view",{"class":"ob-total"},[["\\n          ",E("text",{},[[TX("\u5408\u8BA1")].join("")]),"\\n          ",E("text",{"class":"ob-sum"},[[TX("\xA5"+(total))].join("")]),"\\n        "].join("")]),"\\n        ",E("view",{"class":"ob-fortune"},[[TX("\u53EF\u5F97\u798F\u6C14 +"+(gain))].join("")]),"\\n      "].join("")]),"\\n\\n      ",E("view",{"class":"sheet-actions"},[["\\n        ",E("view",{"class":"btn btn-ghost","data-tap":"closePay"},[[TX("\u518D\u60F3\u60F3")].join("")]),"\\n        ",E("view",{"class":"btn btn-primary "+(addrReady ? '' : 'btn-disabled'),"data-hover-class":"btn-hover","data-tap":"submit"},[[TX("\u63D0\u4EA4\u8BA2\u5355")].join("")]),"\\n      "].join("")]),"\\n    "].join("")]),"\\n  "].join("")])):(""))].join("")])].join(""));}`);
        return __exprFn(E, TX, d);
      };
    }
  });

  // gen/renders/pkgPhoto__pages__blank__blank.cjs
  var require_pkgPhoto_pages_blank_blank = __commonJS({
    "gen/renders/pkgPhoto__pages__blank__blank.cjs"(exports, module) {
      var __exprFn;
      function __data(d) {
        return new Proxy(d || {}, {
          has: function(t, k) {
            if (typeof k === "symbol" || k === "E" || k === "TX" || k === "d") return Reflect.has(t, k);
            return true;
          },
          get: function(t, k) {
            if (typeof k === "symbol") return Reflect.get(t, k);
            return k in t ? t[k] : void 0;
          }
        });
      }
      module.exports = function(E, TX, d) {
        d = __data(d);
        if (!__exprFn) __exprFn = new Function("E", "TX", "d", 'with(d){return ([E("view",{},[[].join("")]),"\\n"].join(""));}');
        return __exprFn(E, TX, d);
      };
    }
  });

  // ../拜神GO小程序原型11.19/utils/store.js
  var require_store = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/utils/store.js"(exports, module) {
      var KEYS = {
        region: "bsgo_region",
        faiths: "bsgo_faiths",
        fortune: "bsgo_fortune",
        fortuneRecords: "bsgo_fortune_records",
        blessings: "bsgo_blessings",
        tasksDone: "bsgo_tasks",
        favorites: "bsgo_favorites",
        bags: "bsgo_bags",
        profileName: "bsgo_name",
        profileNameDefaulted: "bsgo_name_defaulted",
        visited: "bsgo_visited",
        orders: "bsgo_orders",
        shopWish: "bsgo_shop_wish",
        shopCart: "bsgo_shop_cart",
        shopAddress: "bsgo_shop_address",
        shopOrders: "bsgo_shop_orders",
        posts: "bsgo_posts",
        postReactions: "bsgo_post_reactions",
        postComments: "bsgo_post_comments",
        bgm: "bsgo_bgm",
        bgmLast: "bsgo_bgm_last",
        proxyOrders: "bsgo_proxy_orders",
        eventBookings: "bsgo_event_bookings"
      };
      var DEFAULTS = {
        region: -1,
        faiths: [],
        fortune: 268,
        fortuneRecords: [
          { id: 1, reason: "\u6BCF\u65E5\u7B7E\u5230", amount: 10, time: "\u5F00\u6237\u793C" },
          { id: 2, reason: "\u5B8C\u6210\u7948\u798F", amount: 30, time: "\u5F00\u6237\u793C" },
          { id: 3, reason: "\u6536\u96C6\u798F\u6C14", amount: 8, time: "\u5F00\u6237\u793C" }
        ],
        blessings: [],
        tasksDone: {},
        favorites: [],
        bags: [],
        profileName: "\u798F\u4E3B001",
        profileNameDefaulted: false,
        visited: false,
        orders: [],
        shopWish: [],
        shopCart: [],
        shopAddress: { name: "", phone: "", city: "", detail: "" },
        shopOrders: [],
        posts: [],
        postReactions: {},
        postComments: {},
        bgm: "auto",
        bgmLast: "auto",
        proxyOrders: [],
        eventBookings: []
      };
      function get(key, fallback) {
        try {
          const v = wx.getStorageSync(KEYS[key]);
          if (v === "" || v === void 0 || v === null) {
            return fallback === void 0 ? DEFAULTS[key] : fallback;
          }
          return v;
        } catch (e) {
          return fallback === void 0 ? DEFAULTS[key] : fallback;
        }
      }
      function set(key, value) {
        try {
          wx.setStorageSync(KEYS[key], value);
        } catch (e) {
        }
        return value;
      }
      function initDefaults() {
        Object.keys(KEYS).forEach((key) => {
          try {
            const raw = wx.getStorageSync(KEYS[key]);
            if (raw === "" || raw === void 0 || raw === null) {
              wx.setStorageSync(KEYS[key], DEFAULTS[key]);
            }
          } catch (e) {
          }
        });
      }
      function clearAll() {
        Object.keys(KEYS).forEach((key) => {
          try {
            wx.removeStorageSync(KEYS[key]);
          } catch (e) {
          }
        });
        initDefaults();
      }
      module.exports = {
        KEYS,
        get,
        set,
        initDefaults,
        clearAll
      };
    }
  });

  // ../拜神GO小程序原型11.19/utils/audio.js
  var require_audio = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/utils/audio.js"(exports, module) {
      var store = require_store();
      var TRACKS = {
        tao: {
          key: "tao",
          file: "/assets/bgm/tao.mp3",
          name: "\u53E4\u7434\u6E05\u97F3",
          sub: "\u53E4\u7434 \xB7 \u7BAB \xB7 \u6728\u9C7C\u8F7B\u6572"
        },
        buddhist: {
          key: "buddhist",
          file: "/assets/bgm/buddhist.mp3",
          name: "\u949F\u78EC\u9759\u5FC3",
          sub: "\u8FDC\u949F \xB7 \u6728\u9C7C \xB7 \u98CE\u8FC7\u6BBF\u89D2"
        },
        folk: {
          key: "folk",
          file: "/assets/bgm/folk.mp3",
          name: "\u5E99\u4F1A\u4E1D\u7AF9",
          sub: "\u7AF9\u7B1B \xB7 \u4E8C\u80E1 \xB7 \u94C3\u94DB\u8F7B\u54CD"
        },
        moon: {
          key: "moon",
          file: "/assets/bgm/moon.mp3",
          name: "\u6708\u4E0B\u53E4\u7434",
          sub: "\u53E4\u7434\u4F4E\u56DE \xB7 \u7F13\u4E00\u62CD\u7684\u9759"
        },
        far: {
          key: "far",
          file: "/assets/bgm/far.mp3",
          name: "\u8FDC\u5C71\u949F\u58F0",
          sub: "\u949F\u58F0\u60A0\u8FDC \xB7 \u5C71\u8C37\u56DE\u58F0"
        }
      };
      var ctx = null;
      var playing = null;
      var listeners = [];
      function notify() {
        const on = mode() !== "off";
        listeners.forEach(function(fn) {
          try {
            fn(on);
          } catch (e) {
          }
        });
      }
      function subscribe(fn) {
        if (typeof fn !== "function") return function() {
        };
        listeners.push(fn);
        return function() {
          const i = listeners.indexOf(fn);
          if (i >= 0) listeners.splice(i, 1);
        };
      }
      function mode() {
        const m = store.get("bgm") || "auto";
        return m;
      }
      function trackKey() {
        const m = mode();
        if (m === "off") return null;
        if (TRACKS[m]) return m;
        const faiths = store.get("faiths") || [];
        if (faiths.indexOf("buddhist") >= 0) return "buddhist";
        if (faiths.indexOf("folk") >= 0) return "folk";
        if (faiths.indexOf("tao") >= 0) return "tao";
        return "tao";
      }
      function ensureCtx() {
        if (ctx) return ctx;
        try {
          ctx = wx.createInnerAudioContext();
          ctx.loop = true;
          ctx.obeyMuteSwitch = false;
          ctx.volume = 0.45;
          ctx.onError(function() {
            if (playing !== "tao") {
              playing = null;
              play("tao");
            }
          });
        } catch (e) {
          ctx = null;
        }
        return ctx;
      }
      function play(key) {
        const k = key || trackKey();
        if (!k || !TRACKS[k]) return;
        const c = ensureCtx();
        if (!c) return;
        if (playing === k) {
          try {
            c.play();
          } catch (e) {
          }
          return;
        }
        playing = k;
        try {
          c.stop();
        } catch (e) {
        }
        c.src = TRACKS[k].file;
        try {
          c.play();
        } catch (e) {
        }
      }
      function resume() {
        const k = trackKey();
        if (!k) {
          pause();
          return;
        }
        play(k);
      }
      function pause() {
        if (!ctx) return;
        try {
          ctx.pause();
        } catch (e) {
        }
      }
      function stop() {
        if (!ctx) return;
        playing = null;
        try {
          ctx.stop();
        } catch (e) {
        }
      }
      function setMode(m) {
        const prev = mode();
        if (m === "off") {
          if (prev !== "off") store.set("bgmLast", prev);
          store.set("bgm", "off");
          pause();
          notify();
          return;
        }
        store.set("bgm", m);
        store.set("bgmLast", m);
        const k = TRACKS[m] ? m : trackKey();
        playing = null;
        play(k);
        notify();
      }
      function lastMode() {
        const m = store.get("bgmLast") || "auto";
        if (m === "off") return "auto";
        return m;
      }
      function isOn() {
        return mode() !== "off";
      }
      function toggle() {
        if (isOn()) {
          setMode("off");
          return false;
        }
        setMode(lastMode());
        return mode() !== "off";
      }
      function list() {
        return ["tao", "buddhist", "folk", "moon", "far"].map(function(k) {
          return TRACKS[k];
        });
      }
      module.exports = {
        TRACKS,
        trackKey,
        play,
        resume,
        pause,
        stop,
        setMode,
        lastMode,
        isOn,
        toggle,
        subscribe,
        list,
        mode
      };
    }
  });

  // ../拜神GO小程序原型11.19/app.js
  var require_app = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/app.js"() {
      var store = require_store();
      var audio = require_audio();
      App({
        globalData: {
          statusBarTop: 20,
          navHeight: 44,
          theme: null,
          version: "1.0.0"
        },
        onLaunch() {
          let info = {};
          try {
            info = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync();
          } catch (e) {
            info = {};
          }
          this.globalData.statusBarTop = info.statusBarHeight || 20;
          try {
            const rect = wx.getMenuButtonBoundingClientRect();
            if (rect && rect.height) {
              this.globalData.navHeight = rect.height + (rect.top - this.globalData.statusBarTop) * 2;
            }
          } catch (e) {
            this.globalData.navHeight = 44;
          }
          store.initDefaults();
          if (store.get("profileName") === "\u4E1A\u6995") {
            store.set("profileName", "\u798F\u4E3B001");
          }
          this.loadBrandFonts();
          audio.resume();
        },
        // 品牌字体已改为系统字体回退：不再加载 7 天有效期的 CDN 字体，避免真机报错与空白
        loadBrandFonts() {
        },
        onShow() {
          audio.resume();
        },
        onHide() {
          audio.pause();
        }
      });
    }
  });

  // ../拜神GO小程序原型11.19/utils/temple-info.js
  var require_temple_info = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/utils/temple-info.js"(exports, module) {
      module.exports = {
        "\u6F6E\u5DDE\u9752\u9F99\u53E4\u5E99": "\u59CB\u5EFA\u4E8E\u5B8B\u4EE3\uFF0C\u662F\u6F6E\u5DDE\u5B89\u6D4E\u5723\u738B\u4FE1\u4FD7\u7684\u6838\u5FC3\u5E99\u5B87\uFF0C\u6E38\u795E\u8D5B\u4F1A\u5E38\u7531\u6B64\u8D77\u9A7E\u3002",
        "\u6F6E\u5DDE\u5F00\u5143\u5BFA": "\u5510\u5F00\u5143\u4E8C\u5341\u516D\u5E74\uFF08738\uFF09\u6555\u5EFA\uFF0C\u4E3A\u7CA4\u4E1C\u89C4\u6A21\u6700\u5927\u7684\u53E4\u5239\u4E4B\u4E00\uFF0C\u4E5F\u662F\u6F6E\u5DDE\u53E4\u57CE\u7684\u5730\u6807\u3002",
        "\u63ED\u9633\u57CE\u968D\u5E99": "\u660E\u6D2A\u6B66\u4E8C\u5E74\uFF081369\uFF09\u521B\u5EFA\uFF0C\u662F\u7CA4\u4E1C\u4FDD\u5B58\u8F83\u5B8C\u6574\u7684\u57CE\u968D\u5E99\u4E4B\u4E00\uFF0C\u6728\u96D5\u4E0E\u5D4C\u74F7\u5C24\u4E3A\u7CBE\u5F69\u3002",
        "\u63ED\u897F\u9716\u7530\u7956\u5E99": "\u59CB\u5EFA\u4E8E\u968B\uFF0C\u73B0\u5B58\u5EFA\u7B51\u4E3A\u6E05\u4EE3\u91CD\u4FEE\uFF0C\u88AB\u6D77\u5185\u5916\u4E09\u5C71\u56FD\u738B\u5E99\u89C6\u4E3A\u7956\u5EAD\u3002",
        "\u6C55\u5934\u8001\u5988\u5BAB": "\u6E05\u5609\u5E86\u5E74\u95F4\u5EFA\u6210\uFF0C\u662F\u6C55\u5934\u5F00\u57E0\u524D\u5C31\u5B58\u5728\u7684\u5988\u7956\u5E99\uFF0C\u4E5F\u662F\u8001\u57CE\u4FE1\u4FD7\u4E0E\u5E02\u4E95\u8BB0\u5FC6\u7684\u4E2D\u5FC3\u3002",
        "\u6C55\u5934\u5173\u5E1D\u5E99": "\u4F34\u968F\u6C55\u5934\u5F00\u57E0\u800C\u5174\uFF0C\u662F\u6F6E\u5546\u5D07\u7940\u5173\u5E1D\u3001\u4EE5\u4FE1\u4E49\u7ACB\u5E02\u7684\u89C1\u8BC1\u3002",
        "\u6F6E\u9633\u7075\u5C71\u5BFA": "\u5510\u8D1E\u5143\u4E03\u5E74\uFF08791\uFF09\u7531\u5927\u98A0\u7985\u5E08\u521B\u5EFA\uFF0C\u4E3A\u7CA4\u4E1C\u7985\u5B97\u540D\u5239\uFF0C\u7559\u6709\u97E9\u6108\u4E0E\u5927\u98A0\u4EA4\u5F80\u7684\u5178\u6545\u3002",
        "\u6C55\u5934\u5DE8\u5CF0\u5BFA": "\u6E05\u4E7E\u9686\u5E74\u95F4\u521B\u5EFA\u4E8E\u8FBE\u6FE0\u5DE8\u5CF0\u5C71\uFF0C\u4EE5\u6625\u65E5\u6843\u82B1\u4E0E\u8FDC\u773A\u6D77\u6E7E\u7684\u666F\u81F4\u95FB\u540D\u3002",
        "\u63ED\u9633\u53CC\u5CF0\u5BFA": "\u5B8B\u7ECD\u5174\u5341\u5E74\uFF081140\uFF09\u521B\u5EFA\uFF0C\u4E3A\u63ED\u9633\u53E4\u57CE\u540D\u5239\uFF0C\u65E7\u65F6\u201C\u53CC\u5CF0\u665A\u949F\u201D\u662F\u5F53\u5730\u80DC\u666F\u3002",
        "\u9976\u5E73\u53CC\u5CF0\u5BFA": "\u521B\u5EFA\u4E8E\u5B8B\u4EE3\uFF0C\u85CF\u4E8E\u9976\u5E73\u5C71\u6797\u4E4B\u95F4\uFF0C\u662F\u5F53\u5730\u91CD\u8981\u7684\u4F5B\u6559\u6D3B\u52A8\u573A\u6240\u3002",
        "\u6F6E\u5DDE\u53E9\u9F7F\u53E4\u5BFA": "\u59CB\u5EFA\u4E8E\u5510\u4EE3\uFF0C\u5BFA\u540D\u6E90\u4E8E\u5927\u98A0\u7985\u5E08\u53E9\u9F7F\u7684\u4F20\u8BF4\uFF0C\u662F\u6F6E\u5DDE\u53E4\u57CE\u5185\u7684\u5343\u5E74\u53E4\u5BFA\u3002",
        "\u6F6E\u5DDE\u5317\u6781\u9601": "\u660E\u4EE3\u5F62\u6210\u89C4\u6A21\uFF0C\u4F9D\u91D1\u5C71\u4E34\u97E9\u6C5F\uFF0C\u662F\u6F6E\u5DDE\u53E4\u57CE\u5317\u5E1D\u4FE1\u4FD7\u4E0E\u98CE\u6C34\u683C\u5C40\u7684\u4E00\u90E8\u5206\u3002",
        "\u6CC9\u5DDE\u5929\u540E\u5BAB": "\u5357\u5B8B\u5E86\u5143\u4E8C\u5E74\uFF081196\uFF09\u521B\u5EFA\uFF0C\u662F\u6211\u56FD\u73B0\u5B58\u5E74\u4EE3\u8F83\u65E9\u3001\u89C4\u6A21\u8F83\u5927\u7684\u5988\u7956\u5BAB\u5E99\u4E4B\u4E00\uFF0C\u89C1\u8BC1\u6D77\u4E0A\u4E1D\u8DEF\u3002",
        "\u6CC9\u5DDE\u5F00\u5143\u5BFA": "\u5510\u5782\u62F1\u4E8C\u5E74\uFF08686\uFF09\u521B\u5EFA\uFF0C\u4E1C\u897F\u53CC\u5854\u4E0E\u6851\u83B2\u53E4\u8FF9\u5E76\u5B58\uFF0C\u662F\u6CC9\u5DDE\u6700\u5177\u4EE3\u8868\u6027\u7684\u4F5B\u6559\u5BFA\u9662\u3002",
        "\u6CC9\u5DDE\u901A\u6DEE\u5173\u5CB3\u5E99": "\u59CB\u5EFA\u4E8E\u5B8B\u4EE3\uFF0C\u4E3B\u7940\u5173\u5E1D\u3001\u914D\u7940\u5CB3\u98DE\uFF0C\u662F\u6CC9\u5DDE\u6D82\u95E8\u8857\u9999\u706B\u6700\u76DB\u7684\u6C11\u95F4\u4FE1\u4EF0\u4E2D\u5FC3\u4E4B\u4E00\u3002",
        "\u6CC9\u5DDE\u627F\u5929\u5BFA": "\u4E94\u4EE3\u5357\u5510\u65F6\u521B\u5EFA\uFF0C\u4E3A\u6CC9\u5DDE\u4E09\u5927\u4E1B\u6797\u4E4B\u4E00\uFF0C\u5F18\u4E00\u6CD5\u5E08\u66FE\u5728\u6B64\u9A7B\u9521\u3002",
        "\u6CC9\u5DDE\u5143\u5999\u89C2": "\u897F\u664B\u592A\u5EB7\u5E74\u95F4\u521B\u5EFA\uFF0C\u662F\u798F\u5EFA\u6700\u65E9\u7684\u9053\u6559\u5BAB\u89C2\u4E4B\u4E00\uFF0C\u7D20\u6709\u201C\u516B\u95FD\u7B2C\u4E00\u9053\u89C2\u201D\u4E4B\u79F0\u3002",
        "\u6CC9\u5DDE\u82B1\u6865\u6148\u6D4E\u5BAB": "\u5357\u5B8B\u7ECD\u5174\u5E74\u95F4\u521B\u5EFA\uFF0C\u4E3B\u7940\u4FDD\u751F\u5927\u5E1D\uFF0C\u65E7\u65F6\u9644\u8BBE\u836F\u5C40\u65BD\u533B\u8D60\u836F\uFF0C\u662F\u6CC9\u5DDE\u6148\u6D4E\u4F20\u7EDF\u7684\u4EE3\u8868\u3002",
        "\u5357\u5B89\u51E4\u5C71\u5BFA": "\u59CB\u5EFA\u4E8E\u4E94\u4EE3\uFF0C\u4E3B\u7940\u5E7F\u6CFD\u5C0A\u738B\uFF0C\u662F\u6D77\u5185\u5916\u51E4\u5C71\u5BFA\u5206\u9999\u7684\u7956\u5EAD\u3002",
        "\u5B89\u6EAA\u6E05\u6C34\u5CA9": "\u5317\u5B8B\u5143\u4E30\u516D\u5E74\uFF081083\uFF09\u7531\u6E05\u6C34\u7956\u5E08\u521B\u5EFA\uFF0C\u662F\u6E05\u6C34\u7956\u5E08\u4FE1\u4FD7\u7684\u7956\u5EAD\uFF0C\u4F9D\u5C71\u5CA9\u800C\u5EFA\u3002",
        "\u6F33\u5DDE\u4E09\u5E73\u5BFA": "\u5510\u4EE3\u7531\u4E09\u5E73\u7956\u5E08\u4E49\u4E2D\u521B\u5EFA\uFF0C\u4E3A\u95FD\u5357\u4F5B\u6559\u540D\u5239\uFF0C\u4E5F\u662F\u4E09\u5E73\u7956\u5E08\u4FE1\u4FD7\u7684\u7956\u5EAD\u3002",
        "\u6F33\u5DDE\u5357\u5C71\u5BFA": "\u5510\u5F00\u5143\u5E74\u95F4\u521B\u5EFA\uFF0C\u662F\u6F33\u5DDE\u6700\u53E4\u8001\u7684\u4F5B\u5BFA\u4E4B\u4E00\uFF0C\u5BFA\u5185\u4FDD\u5B58\u5510\u4EE3\u77F3\u4F5B\u4E0E\u5386\u4EE3\u7891\u523B\u3002",
        "\u6F33\u5DDE\u767D\u7901\u6148\u6D4E\u5BAB": "\u5357\u5B8B\u7ECD\u5174\u4E8C\u5341\u5E74\uFF081150\uFF09\u521B\u5EFA\uFF0C\u4E0E\u9752\u7901\u6148\u6D4E\u5BAB\u5E76\u79F0\u4FDD\u751F\u5927\u5E1D\u4E1C\u897F\u7956\u5BAB\u3002",
        "\u53A6\u95E8\u5357\u666E\u9640\u5BFA": "\u59CB\u5EFA\u4E8E\u5510\u672B\u4E94\u4EE3\uFF0C\u80CC\u4E94\u8001\u5CF0\u3001\u9762\u53A6\u95E8\u6E7E\uFF0C\u662F\u95FD\u5357\u9999\u706B\u6700\u65FA\u7684\u540D\u5239\u4E4B\u4E00\u3002",
        "\u53A6\u95E8\u68B5\u5929\u5BFA": "\u968B\u5F00\u7687\u5E74\u95F4\u521B\u5EFA\uFF0C\u662F\u540C\u5B89\u6700\u53E4\u8001\u7684\u4F5B\u5BFA\u4E4B\u4E00\uFF0C\u5C71\u6797\u4E0E\u53E4\u6BBF\u76F8\u6620\u3002",
        "\u53A6\u95E8\u9752\u7901\u6148\u6D4E\u5BAB": "\u5357\u5B8B\u7ECD\u5174\u5E74\u95F4\u521B\u5EFA\uFF0C\u4E3A\u4FDD\u751F\u5927\u5E1D\u7956\u5BAB\u4E4B\u4E00\uFF0C\u4FDD\u7559\u9C9C\u660E\u7684\u95FD\u5357\u5BAB\u5E99\u5EFA\u7B51\u7279\u8272\u3002",
        "\u540C\u5B89\u57CE\u968D\u5E99": "\u660E\u4EE3\u5F62\u6210\u73B0\u6709\u683C\u5C40\uFF0C\u662F\u540C\u5B89\u8001\u57CE\u4FDD\u5B58\u8F83\u5B8C\u6574\u7684\u57CE\u968D\u5E99\uFF0C\u89C1\u8BC1\u53E4\u57CE\u9632\u536B\u4E0E\u796D\u7940\u4F20\u7EDF\u3002",
        "\u6885\u5DDE\u7075\u5149\u5BFA": "\u5510\u54B8\u901A\u5E74\u95F4\u521B\u5EFA\uFF0C\u4E3A\u9634\u90A3\u5C71\u60ED\u6127\u7956\u5E08\u9053\u573A\uFF0C\u5BFA\u524D\u201C\u751F\u6B7B\u67CF\u201D\u662F\u8457\u540D\u5947\u89C2\u3002",
        "\u6885\u5DDE\u5343\u4F5B\u5854\u5BFA": "\u5357\u6C49\u5927\u5B9D\u516B\u5E74\uFF08965\uFF09\u94F8\u5343\u4F5B\u5854\uFF0C\u5BFA\u4EE5\u5854\u540D\uFF0C\u662F\u6885\u5DDE\u91CD\u8981\u7684\u4F5B\u6559\u6587\u5316\u5730\u6807\u3002",
        "\u6885\u5DDE\u6CEE\u5751\u516C\u738B\u5E99": "\u660E\u4EE3\u521B\u5EFA\uFF0C\u4E3B\u7940\u6CEE\u5751\u516C\u738B\uFF0C\u662F\u6885\u5DDE\u5BA2\u5BB6\u6751\u843D\u5B88\u62A4\u4FE1\u4EF0\u7684\u4EE3\u8868\u3002",
        "\u5174\u5B81\u795E\u5149\u5BFA": "\u59CB\u5EFA\u4E8E\u5317\u5B8B\uFF0C\u4F4D\u4E8E\u795E\u5149\u5C71\uFF0C\u662F\u5174\u5B81\u5BA2\u5BB6\u5730\u533A\u5386\u53F2\u60A0\u4E45\u7684\u4F5B\u6559\u5BFA\u9662\u3002",
        "\u5927\u57D4\u4E07\u798F\u5BFA": "\u59CB\u5EFA\u4E8E\u5510\u4EE3\uFF0C\u5C61\u7ECF\u5174\u5E9F\uFF0C\u662F\u5927\u57D4\u5BA2\u5BB6\u5730\u533A\u91CD\u8981\u7684\u4F5B\u6559\u5BFA\u9662\u3002",
        "\u4E30\u987A\u9F99\u5F52\u5BFA": "\u521B\u5EFA\u4E8E\u660E\u4EE3\uFF0C\u85CF\u4E8E\u4E30\u987A\u5C71\u6797\uFF0C\u662F\u5F53\u5730\u5BA2\u5BB6\u6751\u843D\u7948\u798F\u4E4B\u6240\u3002",
        "\u8D63\u5DDE\u5BFF\u91CF\u5BFA": "\u59CB\u5EFA\u4E8E\u5510\u4EE3\uFF0C\u662F\u8D63\u5DDE\u53E4\u57CE\u5386\u53F2\u6700\u4E45\u7684\u4F5B\u5BFA\u4E4B\u4E00\uFF0C\u89C1\u8BC1\u5BA2\u5BB6\u6E90\u6D41\u7684\u57CE\u5E02\u8BB0\u5FC6\u3002",
        "\u8D63\u5DDE\u6148\u4E91\u5BFA": "\u6148\u4E91\u5BFA\u5EFA\u4E8E\u5317\u5B8B\uFF0C\u9644\u5C5E\u6148\u4E91\u5854\u59CB\u5EFA\u4E8E\u5929\u5723\u5E74\u95F4\uFF081023\uFF09\uFF0C\u662F\u8D63\u5DDE\u8001\u57CE\u91CD\u8981\u7684\u5B8B\u4EE3\u4F5B\u6559\u9057\u8FF9\u3002",
        "\u957F\u6C40\u5357\u7985\u5BFA": "\u59CB\u5EFA\u4E8E\u4E94\u4EE3\uFF0C\u4F4D\u4E8E\u6C40\u5DDE\u53E4\u57CE\uFF0C\u662F\u5BA2\u5BB6\u7956\u5730\u91CD\u8981\u7684\u4F5B\u6559\u5BFA\u9662\u3002",
        "\u60E0\u5DDE\u5143\u5999\u53E4\u89C2": "\u59CB\u5EFA\u4E8E\u5510\u4EE3\uFF0C\u662F\u60E0\u5DDE\u6700\u65E9\u7684\u9053\u6559\u5BAB\u89C2\uFF0C\u4F9D\u897F\u6E56\u800C\u5EFA\u3002",
        "\u7F57\u6D6E\u5C71\u51B2\u865A\u53E4\u89C2": "\u4E1C\u664B\u54B8\u548C\u5E74\u95F4\u7531\u845B\u6D2A\u521B\u5EFA\uFF0C\u4E3A\u5CAD\u5357\u9053\u6559\u91CD\u8981\u7956\u5EAD\uFF0C\u845B\u6D2A\u5728\u6B64\u70BC\u4E39\u8457\u4E66\u3002",
        "\u676D\u5DDE\u7075\u9690\u5BFA": "\u4E1C\u664B\u54B8\u548C\u5143\u5E74\uFF08326\uFF09\u7531\u6167\u7406\u521B\u5EFA\uFF0C\u4E3A\u6C5F\u5357\u7985\u5B97\u540D\u5239\uFF0C\u98DE\u6765\u5CF0\u9020\u50CF\u5217\u5165\u4E16\u754C\u9057\u4EA7\u3002",
        "\u676D\u5DDE\u6CD5\u559C\u5BFA": "\u59CB\u5EFA\u4E8E\u4E94\u4EE3\u5434\u8D8A\u56FD\uFF0C\u4E3A\u4E0A\u5929\u7AFA\u89C2\u97F3\u9053\u573A\uFF0C\u201C\u5929\u7AFA\u4E09\u5BFA\u201D\u4E4B\u4E00\u3002",
        "\u82CF\u5DDE\u7384\u5999\u89C2": "\u897F\u664B\u54B8\u5B81\u4E8C\u5E74\uFF08276\uFF09\u521B\u5EFA\uFF0C\u662F\u6C5F\u5357\u73B0\u5B58\u89C4\u6A21\u6700\u5927\u7684\u9053\u89C2\u4E4B\u4E00\uFF0C\u4E09\u6E05\u6BBF\u4E3A\u5357\u5B8B\u9057\u6784\u3002",
        "\u676D\u5DDE\u51C0\u6148\u5BFA": "\u4E94\u4EE3\u540E\u5468\u663E\u5FB7\u5143\u5E74\uFF08954\uFF09\u521B\u5EFA\uFF0C\u4E3A\u897F\u6E56\u56DB\u5927\u53E4\u5239\u4E4B\u4E00\uFF0C\u201C\u5357\u5C4F\u665A\u949F\u201D\u95FB\u540D\u3002",
        "\u676D\u5DDE\u62B1\u6734\u9053\u9662": "\u664B\u4EE3\u845B\u6D2A\u5728\u845B\u5CAD\u70BC\u4E39\uFF0C\u540E\u4EBA\u5728\u6B64\u5EFA\u9662\uFF0C\u662F\u897F\u6E56\u8FB9\u91CD\u8981\u7684\u9053\u6559\u9057\u8FF9\u3002",
        "\u676D\u5DDE\u798F\u661F\u89C2": "\u59CB\u5EFA\u4E8E\u5510\u4EE3\uFF0C\u4F4D\u4E8E\u7389\u7687\u5C71\u9876\uFF0C\u662F\u676D\u5DDE\u9053\u6559\u5168\u771F\u6D3E\u91CD\u8981\u5BAB\u89C2\u3002",
        "\u676D\u5DDE\u57CE\u968D\u9601": "\u5434\u5C71\u57CE\u968D\u5E99\u5386\u53F2\u53EF\u8FFD\u6EAF\u81F3\u5357\u5B8B\uFF0C\u73B0\u4E3A\u676D\u5DDE\u57CE\u968D\u6587\u5316\u5730\u6807\uFF0C\u53EF\u4FEF\u77B0\u897F\u6E56\u4E0E\u57CE\u666F\u3002",
        "\u5B81\u6CE2\u5929\u7AE5\u5BFA": "\u897F\u664B\u6C38\u5EB7\u5143\u5E74\uFF08300\uFF09\u521B\u5EFA\uFF0C\u4E3A\u7985\u5B97\u4E94\u5927\u4E1B\u6797\u4E4B\u4E00\uFF0C\u4E5F\u662F\u65E5\u672C\u66F9\u6D1E\u5B97\u7956\u5EAD\u3002",
        "\u5B81\u6CE2\u963F\u80B2\u738B\u5BFA": "\u897F\u664B\u592A\u5EB7\u4E09\u5E74\uFF08282\uFF09\u521B\u5EFA\uFF0C\u56E0\u73CD\u85CF\u4F5B\u820D\u5229\u95FB\u540D\uFF0C\u662F\u6C5F\u5357\u91CD\u8981\u4F5B\u6559\u540D\u5239\u3002",
        "\u666E\u9640\u5C71\u666E\u6D4E\u5BFA": "\u5510\u4EE3\u6167\u9537\u5F00\u5C71\uFF0C\u4E3A\u666E\u9640\u5C71\u4E3B\u5239\uFF0C\u201C\u4E0D\u80AF\u53BB\u89C2\u97F3\u201D\u4F20\u8BF4\u5373\u6E90\u4E8E\u6B64\u3002",
        "\u666E\u9640\u5C71\u6CD5\u96E8\u5BFA": "\u660E\u4E07\u5386\u516B\u5E74\uFF081580\uFF09\u521B\u5EFA\uFF0C\u4E3A\u666E\u9640\u5C71\u4E09\u5927\u5BFA\u4E4B\u4E00\uFF0C\u4E5D\u9F99\u6BBF\u4E0E\u53E4\u6811\u8457\u79F0\u3002",
        "\u666E\u9640\u5C71\u6167\u6D4E\u5BFA": "\u59CB\u5EFA\u4E8E\u660E\u4EE3\uFF0C\u4F4D\u4E8E\u4F5B\u9876\u5C71\uFF0C\u662F\u666E\u9640\u5C71\u6D77\u62D4\u6700\u9AD8\u7684\u5BFA\u9662\u3002",
        "\u82CF\u5DDE\u5BD2\u5C71\u5BFA": "\u5357\u671D\u6881\u5929\u76D1\u5E74\u95F4\u521B\u5EFA\uFF0C\u56E0\u5F20\u7EE7\u300A\u67AB\u6865\u591C\u6CCA\u300B\u201C\u591C\u534A\u949F\u58F0\u5230\u5BA2\u8239\u201D\u800C\u540D\u626C\u5929\u4E0B\u3002",
        "\u82CF\u5DDE\u897F\u56ED\u6212\u5E62\u5F8B\u5BFA": "\u5143\u4EE3\u81F3\u5143\u5E74\u95F4\u521B\u5EFA\uFF0C\u660E\u4EE3\u8302\u6797\u5F8B\u5E08\u4E2D\u5174\uFF0C\u4EE5\u6212\u5F8B\u4E0E\u56ED\u6797\u89C1\u957F\uFF0C\u4E3A\u6C5F\u5357\u540D\u5239\u3002",
        "\u5357\u4EAC\u6816\u971E\u5BFA": "\u5357\u9F50\u6C38\u660E\u4E03\u5E74\uFF08489\uFF09\u521B\u5EFA\uFF0C\u5343\u4F5B\u5CA9\u662F\u6C5F\u5357\u6700\u65E9\u7684\u77F3\u7A9F\u9020\u50CF\u7FA4\u4E4B\u4E00\u3002",
        "\u82CF\u5DDE\u7A79\u7ABF\u5C71\u4E0A\u771F\u89C2": "\u59CB\u5EFA\u4E8E\u6C49\u4EE3\uFF0C\u4F4D\u4E8E\u7A79\u7ABF\u5C71\uFF0C\u662F\u6C5F\u5357\u5386\u53F2\u60A0\u4E45\u7684\u9053\u6559\u5BAB\u89C2\u3002",
        "\u6B66\u6C49\u957F\u6625\u89C2": "\u59CB\u5EFA\u4E8E\u5143\u4EE3\uFF0C\u4E3A\u5168\u771F\u9F99\u95E8\u6D3E\u91CD\u8981\u5BAB\u89C2\uFF0C\u76F8\u4F20\u4E0E\u4E18\u5904\u673A\u957F\u6625\u771F\u4EBA\u6709\u5173\u3002",
        "\u6B66\u6C49\u5F52\u5143\u7985\u5BFA": "\u6E05\u987A\u6CBB\u5341\u4E94\u5E74\uFF081658\uFF09\u521B\u5EFA\uFF0C\u4E3A\u6C49\u9633\u540D\u5239\uFF0C\u4E94\u767E\u7F57\u6C49\u5802\u4E0E\u5F52\u5143\u5BFA\u7D20\u83DC\u95FB\u540D\u3002",
        "\u5357\u5CB3\u5927\u5E99": "\u5510\u5F00\u5143\u5341\u4E09\u5E74\uFF08725\uFF09\u521B\u5EFA\uFF0C\u662F\u6C5F\u5357\u89C4\u6A21\u6700\u5927\u7684\u53E4\u5EFA\u7B51\u7FA4\u4E4B\u4E00\uFF0C\u4F5B\u9053\u5171\u7940\u3002",
        "\u6B66\u6C49\u5B9D\u901A\u7985\u5BFA": "\u59CB\u5EFA\u4E8E\u5357\u671D\uFF0C\u4E3A\u6B66\u6C49\u56DB\u5927\u4E1B\u6797\u4E4B\u4E00\uFF0C\u6D2A\u5C71\u5B9D\u5854\u662F\u6B66\u660C\u5730\u6807\u3002",
        "\u6B66\u6C49\u53E4\u5FB7\u5BFA": "\u6E05\u5149\u7EEA\u4E09\u5E74\uFF081877\uFF09\u521B\u5EFA\uFF0C\u5EFA\u7B51\u878D\u6C47\u54E5\u7279\u3001\u4F0A\u65AF\u5170\u4E0E\u4F5B\u6559\u98CE\u683C\uFF0C\u6C49\u4F20\u4F5B\u6559\u4E2D\u7F55\u89C1\u3002",
        "\u6B66\u6C49\u83B2\u6EAA\u5BFA": "\u59CB\u5EFA\u4E8E\u660E\u4EE3\uFF0C\u4E3A\u6B66\u660C\u8457\u540D\u5C3C\u4F17\u9053\u573A\uFF0C\u5728\u57CE\u5E02\u4E2D\u4FDD\u6301\u6E05\u9759\u5BB6\u98CE\u3002",
        "\u6B66\u5F53\u5C71\u7D2B\u9704\u5BAB": "\u660E\u6C38\u4E50\u5E74\u95F4\u6555\u5EFA\uFF0C\u662F\u6B66\u5F53\u5C71\u6838\u5FC3\u5BAB\u89C2\u4E4B\u4E00\uFF0C\u91CD\u6A90\u6BBF\u5B87\u4F9D\u5C71\u800C\u7B51\u3002",
        "\u6B66\u5F53\u5C71\u592A\u548C\u5BAB": "\u660E\u6C38\u4E50\u5E74\u95F4\u6555\u5EFA\uFF0C\u4F4D\u4E8E\u5929\u67F1\u5CF0\uFF0C\u91D1\u6BBF\u4E0E\u201C\u4E00\u67F1\u64CE\u5929\u201D\u662F\u6B66\u5F53\u5C71\u7684\u8C61\u5F81\u3002",
        "\u957F\u6C99\u5F00\u798F\u5BFA": "\u4E94\u4EE3\u540E\u5510\u5929\u6210\u4E8C\u5E74\uFF08927\uFF09\u521B\u5EFA\uFF0C\u4E3A\u957F\u6C99\u5386\u53F2\u540D\u5239\uFF0C\u6BBF\u5B87\u4E0E\u56ED\u6797\u76F8\u8FDE\u3002",
        "\u957F\u6C99\u706B\u5BAB\u6BBF": "\u6E05\u4E7E\u9686\u5341\u4E8C\u5E74\uFF081747\uFF09\u91CD\u5EFA\u706B\u795E\u5E99\uFF0C\u706B\u795E\u796D\u7940\u4E0E\u957F\u6C99\u5C0F\u5403\u5728\u6B64\u6C47\u5408\u3002",
        "\u5357\u5CB3\u795D\u5723\u5BFA": "\u5510\u4EE3\u521B\u5EFA\uFF0C\u4E3A\u5357\u5CB3\u91CD\u8981\u4F5B\u6559\u5BFA\u9662\uFF0C\u662F\u5357\u5CB3\u4F5B\u6559\u6587\u5316\u7684\u91CD\u8981\u7EC4\u6210\u90E8\u5206\u3002",
        "\u5CB3\u9633\u5415\u4ED9\u7960": "\u59CB\u5EFA\u4E8E\u5317\u5B8B\uFF0C\u796D\u7940\u5415\u6D1E\u5BBE\uFF0C\u4E0E\u5CB3\u9633\u697C\u7684\u4ED9\u9053\u4F20\u8BF4\u76F8\u4E92\u6620\u7167\u3002",
        "\u8861\u5C71\u4E0A\u5C01\u5BFA": "\u59CB\u5EFA\u4E8E\u5357\u671D\uFF0C\u4F4D\u4E8E\u8861\u5C71\u795D\u878D\u5CF0\u4E0B\uFF0C\u662F\u5357\u5CB3\u6D77\u62D4\u8F83\u9AD8\u7684\u53E4\u5BFA\u3002",
        "\u6210\u90FD\u9752\u7F8A\u5BAB": "\u59CB\u5EFA\u4E8E\u5510\u4EE3\uFF0C\u73B0\u5B58\u5EFA\u7B51\u591A\u4E3A\u6E05\u4EE3\u91CD\u5EFA\uFF0C\u662F\u6210\u90FD\u89C4\u6A21\u6700\u5927\u7684\u9053\u89C2\uFF0C\u9752\u7F8A\u4E0E\u516B\u5366\u4EAD\u8457\u540D\u3002",
        "\u6210\u90FD\u6587\u6B8A\u9662": "\u968B\u5927\u4E1A\u5E74\u95F4\u521B\u5EFA\uFF0C\u6E05\u5EB7\u7199\u5E74\u95F4\u91CD\u5EFA\uFF0C\u4E3A\u5DDD\u897F\u56DB\u5927\u4E1B\u6797\u4E4B\u4E00\uFF0C\u95F9\u5E02\u4E2D\u4FDD\u7559\u7985\u9662\u3002",
        "\u6210\u90FD\u5927\u6148\u5BFA": "\u521B\u5EFA\u4E8E\u5510\u4EE3\uFF0C\u7384\u5958\u66FE\u5728\u6B64\u53D7\u6212\uFF0C\u662F\u6210\u90FD\u53E4\u57CE\u4E2D\u6700\u8D1F\u76DB\u540D\u7684\u4F5B\u5BFA\u4E4B\u4E00\u3002",
        "\u6210\u90FD\u662D\u89C9\u5BFA": "\u5510\u8D1E\u89C2\u5E74\u95F4\u521B\u5EFA\uFF0C\u4E3A\u5DDD\u897F\u8457\u540D\u7985\u9662\uFF0C\u6E05\u4EE3\u91CD\u5EFA\u540E\u89C4\u6A21\u5B8F\u5927\u3002",
        "\u6210\u90FD\u5B9D\u5149\u5BFA": "\u59CB\u5EFA\u4E8E\u5510\u4EE3\uFF0C\u5510\u50D6\u5B97\u66FE\u9A7B\u8DF8\u8D50\u540D\uFF0C\u4EE5\u820D\u5229\u5854\u4E0E\u4E94\u767E\u7F57\u6C49\u5802\u95FB\u540D\uFF0C\u662F\u5DDD\u897F\u540D\u5239\u3002",
        "\u9752\u57CE\u5C71\u5929\u5E08\u6D1E": "\u4E1C\u6C49\u5F20\u9053\u9675\u66FE\u5728\u9752\u57CE\u5C71\u4FEE\u70BC\uFF0C\u5929\u5E08\u6D1E\u4E3A\u5176\u91CD\u8981\u9057\u8FF9\uFF0C\u662F\u9752\u57CE\u5C71\u9053\u6559\u6838\u5FC3\u3002",
        "\u9752\u57CE\u5C71\u4E0A\u6E05\u5BAB": "\u59CB\u5EFA\u4E8E\u664B\u4EE3\uFF0C\u4F4D\u4E8E\u9752\u57CE\u5C71\u9AD8\u5904\uFF0C\u662F\u9752\u57CE\u5C71\u9053\u6559\u5BAB\u89C2\u7FA4\u7684\u91CD\u8981\u7EC4\u6210\u3002",
        "\u90FD\u6C5F\u5830\u4E8C\u738B\u5E99": "\u59CB\u5EFA\u4E8E\u5357\u5317\u671D\uFF0C\u7EAA\u5FF5\u674E\u51B0\u7236\u5B50\u6CBB\u6C34\u529F\u7EE9\uFF0C\u73B0\u5B58\u5EFA\u7B51\u4F9D\u5C71\u4E34\u6C5F\u3002",
        "\u5CE8\u7709\u5C71\u62A5\u56FD\u5BFA": "\u660E\u4E07\u5386\u5E74\u95F4\u521B\u5EFA\uFF0C\u662F\u5CE8\u7709\u5C71\u7684\u5165\u5C71\u95E8\u6237\uFF0C\u4E5F\u662F\u5168\u5C71\u4F5B\u6559\u6D3B\u52A8\u7684\u91CD\u8981\u4E2D\u5FC3\u3002",
        "\u5CE8\u7709\u5C71\u4E07\u5E74\u5BFA": "\u59CB\u5EFA\u4E8E\u4E1C\u664B\uFF0C\u4E3A\u5CE8\u7709\u5C71\u4E3B\u5BFA\u4E4B\u4E00\uFF0C\u5B8B\u4EE3\u666E\u8D24\u94DC\u50CF\u4E0E\u65E0\u6881\u7816\u6BBF\u95FB\u540D\u3002",
        "\u5CE8\u7709\u5C71\u534E\u85CF\u5BFA": "\u59CB\u5EFA\u4E8E\u5510\u4EE3\uFF0C\u4F4D\u4E8E\u5CE8\u7709\u5C71\u91D1\u9876\uFF0C\u662F\u89C2\u8D4F\u4E91\u6D77\u3001\u65E5\u51FA\u4E0E\u4F5B\u5149\u7684\u6838\u5FC3\u5BFA\u9662\u3002",
        "\u91CD\u5E86\u7F57\u6C49\u5BFA": "\u5317\u5B8B\u6CBB\u5E73\u5E74\u95F4\u521B\u5EFA\uFF0C\u4F4D\u4E8E\u91CD\u5E86\u95F9\u5E02\uFF0C\u4EE5\u4E94\u767E\u7F57\u6C49\u4E0E\u53E4\u4F5B\u5CA9\u9020\u50CF\u95FB\u540D\u3002",
        "\u91CD\u5E86\u8001\u541B\u6D1E": "\u59CB\u5EFA\u4E8E\u968B\u672B\u5510\u521D\uFF0C\u4F4D\u4E8E\u91CD\u5E86\u5357\u5C71\uFF0C\u662F\u5C71\u57CE\u91CD\u8981\u7684\u5168\u771F\u9053\u89C2\u3002",
        "\u6893\u6F7C\u4E03\u66F2\u5C71\u5927\u5E99": "\u59CB\u5EFA\u4E8E\u664B\u4EE3\uFF0C\u4E3B\u7940\u6587\u660C\u5E1D\u541B\uFF0C\u662F\u6587\u660C\u4FE1\u4EF0\u7956\u5EAD\uFF0C\u53E4\u67CF\u4E0E\u8700\u9053\u6587\u5316\u76F8\u4F34\u3002",
        "\u5317\u4EAC\u96CD\u548C\u5BAB": "\u6E05\u5EB7\u7199\u4E09\u5341\u4E09\u5E74\uFF081694\uFF09\u4E3A\u96CD\u4EB2\u738B\u5E9C\uFF0C\u4E7E\u9686\u4E5D\u5E74\u6539\u4E3A\u85CF\u4F20\u4F5B\u6559\u5BFA\u9662\uFF0C\u662F\u5317\u4EAC\u89C4\u6A21\u6700\u5927\u7684\u5587\u561B\u5E99\u3002",
        "\u5317\u4EAC\u767D\u4E91\u89C2": "\u5510\u5F00\u5143\u4E8C\u5341\u4E03\u5E74\uFF08739\uFF09\u521B\u5EFA\uFF0C\u4E3A\u5168\u771F\u9F99\u95E8\u6D3E\u7956\u5EAD\uFF0C\u4E18\u5904\u673A\u9057\u8715\u5B89\u653E\u4E8E\u6B64\u3002",
        "\u6C88\u9633\u592A\u6E05\u5BAB": "\u6E05\u5EB7\u7199\u4E8C\u5E74\uFF081663\uFF09\u521B\u5EFA\uFF0C\u662F\u4E1C\u5317\u5168\u771F\u9053\u91CD\u8981\u5BAB\u89C2\uFF0C\u7EA2\u5899\u9662\u843D\u4FDD\u5B58\u5B8C\u6574\u3002",
        "\u5317\u4EAC\u4E1C\u5CB3\u5E99": "\u5143\u5EF6\u7950\u516D\u5E74\uFF081319\uFF09\u521B\u5EFA\uFF0C\u662F\u5317\u4EAC\u89C4\u6A21\u6700\u5927\u7684\u4E1C\u5CB3\u5E99\uFF0C\u4EE5\u4E1C\u5CB3\u5E99\u4F1A\u4E0E\u7891\u523B\u95FB\u540D\u3002",
        "\u5317\u4EAC\u6F6D\u67D8\u5BFA": "\u897F\u664B\u6C38\u5609\u5143\u5E74\uFF08307\uFF09\u521B\u5EFA\uFF0C\u662F\u5317\u4EAC\u6700\u53E4\u8001\u7684\u4F5B\u5BFA\u4E4B\u4E00\uFF0C\u201C\u5148\u6709\u6F6D\u67D8\u5BFA\uFF0C\u540E\u6709\u5317\u4EAC\u57CE\u201D\u6D41\u4F20\u751A\u5E7F\u3002",
        "\u5317\u4EAC\u6212\u53F0\u5BFA": "\u5510\u6B66\u5FB7\u4E94\u5E74\uFF08622\uFF09\u521B\u5EFA\uFF0C\u62E5\u6709\u5317\u65B9\u89C4\u6A21\u6700\u5927\u7684\u6212\u575B\uFF0C\u53E4\u677E\u4E0E\u6212\u575B\u6587\u5316\u8457\u79F0\u3002",
        "\u5317\u4EAC\u7EA2\u87BA\u5BFA": "\u59CB\u5EFA\u4E8E\u4E1C\u664B\uFF0C\u662F\u5317\u65B9\u4F5B\u6559\u540D\u5BFA\uFF0C\u7EA2\u87BA\u4ED9\u5973\u4F20\u8BF4\u4E0E\u7AF9\u6797\u3001\u53E4\u94F6\u674F\u76F8\u4F34\u3002",
        "\u5929\u6D25\u5927\u60B2\u7985\u9662": "\u6E05\u987A\u6CBB\u5E74\u95F4\u521B\u5EFA\uFF0C\u662F\u5929\u6D25\u89C4\u6A21\u6700\u5927\u7684\u4F5B\u6559\u5BFA\u9662\uFF0C\u8FD1\u4EE3\u5013\u865A\u6CD5\u5E08\u66FE\u4E3B\u6301\u590D\u5174\u3002",
        "\u5929\u6D25\u5929\u540E\u5BAB": "\u5143\u6CF0\u5B9A\u4E09\u5E74\uFF081326\uFF09\u521B\u5EFA\uFF0C\u662F\u5929\u6D25\u6700\u65E9\u7684\u5988\u7956\u5E99\uFF0C\u89C1\u8BC1\u6F15\u8FD0\u4E0E\u6E2F\u53E3\u57CE\u5E02\u5174\u8D77\u3002",
        "\u6B63\u5B9A\u9686\u5174\u5BFA": "\u968B\u5F00\u7687\u516D\u5E74\uFF08586\uFF09\u521B\u5EFA\uFF0C\u88AB\u8A89\u4E3A\u201C\u4EAC\u5916\u540D\u5239\u4E4B\u9996\u201D\uFF0C\u94DC\u94F8\u5343\u624B\u89C2\u97F3\u4E0E\u6469\u5C3C\u6BBF\u8457\u79F0\u3002",
        "\u627F\u5FB7\u666E\u5B81\u5BFA": "\u6E05\u4E7E\u9686\u4E8C\u5341\u5E74\uFF081755\uFF09\u4E3A\u7EAA\u5FF5\u5E73\u5B9A\u51C6\u5676\u5C14\u800C\u5EFA\uFF0C\u662F\u627F\u5FB7\u5916\u516B\u5E99\u4E4B\u4E00\uFF0C\u5343\u624B\u89C2\u97F3\u9601\u8457\u540D\u3002",
        "\u4E94\u53F0\u5C71\u663E\u901A\u5BFA": "\u4E1C\u6C49\u6C38\u5E73\u5E74\u95F4\u521B\u5EFA\uFF0C\u662F\u4E94\u53F0\u5C71\u5F00\u5C71\u7956\u5BFA\uFF0C\u94DC\u6BBF\u4E0E\u65E0\u91CF\u6BBF\u4E3A\u91CD\u8981\u9057\u5B58\u3002",
        "\u4E94\u53F0\u5C71\u83E9\u8428\u9876": "\u5317\u9B4F\u5B5D\u6587\u5E1D\u521B\u5EFA\uFF0C\u6E05\u4EE3\u6210\u4E3A\u4E94\u53F0\u5C71\u85CF\u4F20\u4F5B\u6559\u9EC4\u5E99\u4E4B\u9996\uFF0C\u7409\u7483\u91D1\u9876\u6781\u5177\u8FA8\u8BC6\u5EA6\u3002",
        "\u5927\u540C\u534E\u4E25\u5BFA": "\u8FBD\u91CD\u7199\u4E03\u5E74\uFF081038\uFF09\u521B\u5EFA\uFF0C\u4EE5\u8FBD\u91D1\u5EFA\u7B51\u4E0E\u8584\u4F3D\u6559\u85CF\u6BBF\u3001\u5408\u638C\u9732\u9F7F\u83E9\u8428\u95FB\u540D\u3002",
        "\u6C88\u9633\u5B9E\u80DC\u5BFA": "\u6E05\u5D07\u5FB7\u5143\u5E74\uFF081636\uFF09\u7531\u7687\u592A\u6781\u6555\u5EFA\uFF0C\u662F\u4E1C\u5317\u91CD\u8981\u85CF\u4F20\u4F5B\u6559\u5BFA\u9662\uFF0C\u201C\u739B\u54C8\u5676\u5587\u201D\u4F5B\u697C\u8457\u540D\u3002",
        "\u978D\u5C71\u5343\u5C71\u65E0\u91CF\u89C2": "\u6E05\u5EB7\u7199\u516D\u5E74\uFF081667\uFF09\u521B\u5EFA\uFF0C\u662F\u5343\u5C71\u9053\u6559\u9996\u89C2\uFF0C\u6BBF\u5B87\u4F9D\u5947\u5CF0\u800C\u5EFA\u3002",
        "\u5409\u6797\u5317\u5C71\u7389\u7687\u9601": "\u59CB\u5EFA\u4E8E\u6E05\u4E7E\u9686\u5E74\u95F4\uFF0C\u4F4D\u4E8E\u5409\u6797\u5317\u5C71\uFF0C\u662F\u5F53\u5730\u9053\u6559\u4E0E\u767B\u5C71\u5E99\u4F1A\u7684\u91CD\u8981\u573A\u6240\u3002",
        "\u54C8\u5C14\u6EE8\u6781\u4E50\u5BFA": "\u6C11\u56FD\u5341\u4E8C\u5E74\uFF081923\uFF09\u521B\u5EFA\uFF0C\u4E3A\u4E1C\u5317\u56DB\u5927\u4F5B\u6559\u4E1B\u6797\u4E4B\u4E00\uFF0C\u5929\u53F0\u5B97\u9053\u573A\u3002",
        "\u957F\u6625\u822C\u82E5\u5BFA": "\u6C11\u56FD\u5E74\u95F4\u7531\u5013\u865A\u6CD5\u5E08\u521B\u5EFA\uFF0C\u662F\u957F\u6625\u91CD\u8981\u7684\u4F5B\u6559\u5BFA\u9662\uFF0C\u4EE5\u822C\u82E5\u667A\u6167\u7ACB\u540D\u3002",
        "\u897F\u5B89\u516B\u4ED9\u5BAB": "\u59CB\u5EFA\u4E8E\u5B8B\u4EE3\uFF0C\u539F\u4E3A\u5510\u4EE3\u5174\u5E86\u5BAB\u9057\u5740\uFF0C\u662F\u5168\u771F\u9F99\u95E8\u6D3E\u91CD\u8981\u5BAB\u89C2\uFF0C\u516B\u4ED9\u4FE1\u4EF0\u4E2D\u5FC3\u3002",
        "\u897F\u5B89\u5927\u5174\u5584\u5BFA": "\u59CB\u5EFA\u4E8E\u897F\u664B\uFF0C\u968B\u4EE3\u4E3A\u56FD\u7ACB\u8BD1\u7ECF\u9986\uFF0C\u5510\u4EE3\u5BC6\u5B97\u7956\u5EAD\uFF0C\u4E0D\u7A7A\u7B49\u9AD8\u50E7\u5728\u6B64\u8BD1\u7ECF\u3002",
        "\u5170\u5DDE\u767D\u4E91\u89C2": "\u6E05\u9053\u5149\u5E74\u95F4\u521B\u5EFA\uFF0C\u662F\u5170\u5DDE\u5168\u771F\u9053\u91CD\u8981\u5BAB\u89C2\uFF0C\u4F9D\u9EC4\u6CB3\u5357\u5CB8\u800C\u5EFA\u3002",
        "\u897F\u5B89\u5927\u6148\u6069\u5BFA": "\u5510\u8D1E\u89C2\u4E8C\u5341\u4E8C\u5E74\uFF08648\uFF09\u521B\u5EFA\uFF0C\u7384\u5958\u5728\u6B64\u8BD1\u7ECF\uFF0C\u5927\u96C1\u5854\u4E3A\u5510\u4EE3\u4F5B\u6559\u5EFA\u7B51\u6770\u4F5C\u3002",
        "\u897F\u5B89\u5E7F\u4EC1\u5BFA": "\u6E05\u5EB7\u7199\u56DB\u5341\u4E8C\u5E74\uFF081703\uFF09\u6555\u5EFA\uFF0C\u662F\u9655\u897F\u552F\u4E00\u85CF\u4F20\u4F5B\u6559\u5BFA\u9662\uFF0C\u57CE\u5899\u5185\u7684\u7EFF\u5EA6\u6BCD\u9053\u573A\u3002",
        "\u897F\u5B89\u9752\u9F99\u5BFA": "\u968B\u5F00\u7687\u4E8C\u5E74\uFF08582\uFF09\u521B\u5EFA\uFF0C\u5510\u4EE3\u5BC6\u5B97\u91CD\u8981\u9053\u573A\uFF0C\u60E0\u679C\u4E0E\u65E5\u672C\u7A7A\u6D77\u5728\u6B64\u7ED3\u7F18\u3002",
        "\u897F\u5B89\u9999\u79EF\u5BFA": "\u5510\u6C38\u9686\u4E8C\u5E74\uFF08681\uFF09\u521B\u5EFA\uFF0C\u662F\u51C0\u571F\u5B97\u7956\u5EAD\uFF0C\u5584\u5BFC\u5927\u5E08\u5854\u4E3A\u91CD\u8981\u9057\u8FF9\u3002",
        "\u5B9D\u9E21\u6CD5\u95E8\u5BFA": "\u59CB\u5EFA\u4E8E\u4E1C\u6C49\u672B\u5E74\uFF0C\u5510\u4EE3\u4E3A\u7687\u5BB6\u4F9B\u517B\u5BFA\u9662\uFF0C\u4F5B\u6307\u820D\u5229\u4E0E\u5730\u5BAB\u6587\u7269\u95FB\u540D\u4E16\u754C\u3002",
        "\u5468\u81F3\u697C\u89C2\u53F0": "\u76F8\u4F20\u8001\u5B50\u5728\u6B64\u8BB2\u6388\u300A\u9053\u5FB7\u7ECF\u300B\uFF0C\u662F\u9053\u6559\u7956\u5EAD\u4E4B\u4E00\uFF0C\u79E6\u5CAD\u5317\u9E93\u91CD\u8981\u6587\u5316\u5730\u6807\u3002",
        "\u897F\u5B89\u90FD\u57CE\u968D\u5E99": "\u660E\u6D2A\u6B66\u4E8C\u5341\u5E74\uFF081387\uFF09\u521B\u5EFA\uFF0C\u662F\u5929\u4E0B\u4E09\u5927\u90FD\u57CE\u968D\u5E99\u4E4B\u4E00\uFF0C\u638C\u7BA1\u897F\u5317\u57CE\u968D\u796D\u7940\u3002",
        "\u5929\u6C34\u7389\u6CC9\u89C2": "\u59CB\u5EFA\u4E8E\u5143\u4EE3\uFF0C\u662F\u9647\u4E1C\u5357\u9053\u6559\u540D\u89C2\uFF0C\u53E4\u67CF\u4E0E\u7389\u6CC9\u4E95\u76F8\u4F34\u3002",
        "\u5929\u6C34\u4F0F\u7FB2\u5E99": "\u660E\u6210\u5316\u5341\u4E5D\u5E74\uFF081483\uFF09\u521B\u5EFA\uFF0C\u662F\u5168\u56FD\u89C4\u6A21\u6700\u5927\u7684\u4F0F\u7FB2\u796D\u7940\u5E99\u5B87\u4E4B\u4E00\u3002",
        "\u5E73\u51C9\u5D06\u5CD2\u5C71\u592A\u548C\u5BAB": "\u660E\u4EE3\u5F62\u6210\u89C4\u6A21\uFF0C\u662F\u5D06\u5CD2\u5C71\u9053\u6559\u5EFA\u7B51\u7FA4\u7684\u6838\u5FC3\uFF0C\u4EE5\u201C\u5D06\u5CD2\u4ED9\u5883\u201D\u8457\u79F0\u3002",
        "\u5F20\u6396\u5927\u4F5B\u5BFA": "\u897F\u590F\u6C38\u5B89\u5143\u5E74\uFF081098\uFF09\u521B\u5EFA\uFF0C\u5BFA\u5185\u5367\u4F5B\u662F\u56FD\u5185\u73B0\u5B58\u6700\u5927\u7684\u897F\u590F\u4F5B\u6559\u9020\u50CF\u4E4B\u4E00\u3002",
        "\u6B66\u5A01\u9E20\u6469\u7F57\u4EC0\u5BFA": "\u540E\u51C9\u65F6\u671F\u9E20\u6469\u7F57\u4EC0\u5728\u6B64\u9A7B\u9521\u8BD1\u7ECF\uFF0C\u662F\u4E1D\u7EF8\u4E4B\u8DEF\u4F5B\u6559\u7FFB\u8BD1\u53F2\u7684\u91CD\u8981\u9057\u5740\u3002"
      };
    }
  });

  // ../拜神GO小程序原型11.19/utils/data.js
  var require_data = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/utils/data.js"(exports, module) {
      var DATA = { "regions": [{ "name": "\u6F6E\u6C55", "subtitle": "\u4E00\u76CF\u5DE5\u592B\u8336\uFF0C\u4E00\u4EFD\u8001\u7237\u4FDD\u5E87", "place": "\u5E7F\u4E1C \xB7 \u6F6E\u5DDE", "primary": "#DE0050", "accent": "#FFDA42", "pale": "#FDEEF4", "god": "\u7389\u7687\u5927\u5E1D", "offering": "\u7EA2\u6843\u7CBF", "temples": [{ "name": "\u6F6E\u5DDE\u9752\u9F99\u53E4\u5E99", "place": "\u5E7F\u4E1C \xB7 \u6F6E\u5DDE", "faiths": ["folk"], "gods": ["\u5B89\u6D4E\u5723\u738B", "\u571F\u5730\u516C"], "desc": "\u97E9\u6C5F\u7554\u7684\u6F6E\u5DDE\u6C11\u4FD7\u5730\u6807\uFF0C\u627F\u8F7D\u5B89\u6D4E\u5723\u738B\u4FE1\u4FD7\u4E0E\u4FA8\u4E61\u8BB0\u5FC6\u3002", "vegetarian": false, "paper": false, "img": "/images/temple-cover/t00.webp", "type": "\u6C11\u4FD7\u5E99\u5B87" }, { "name": "\u6F6E\u5DDE\u5F00\u5143\u5BFA", "place": "\u5E7F\u4E1C \xB7 \u6F6E\u5DDE", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428", "\u5730\u85CF\u83E9\u8428", "\u97E6\u9A6E\u83E9\u8428"], "desc": "\u59CB\u5EFA\u4E8E\u5510\u4EE3\u7684\u6F6E\u5DDE\u53E4\u5239\uFF0C\u7EA2\u5899\u53E4\u6811\u95F4\u7559\u5B58\u5343\u5E74\u7985\u610F\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g092.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u63ED\u9633\u57CE\u968D\u5E99", "place": "\u5E7F\u4E1C \xB7 \u63ED\u9633", "faiths": ["folk"], "gods": ["\u57CE\u968D\u7237", "\u6CE8\u751F\u5A18\u5A18", "\u571F\u5730\u516C"], "desc": "\u63ED\u9633\u53E4\u57CE\u7684\u91CD\u8981\u6C11\u4FD7\u5EFA\u7B51\uFF0C\u5730\u65B9\u6728\u96D5\u4E0E\u57CE\u968D\u6587\u5316\u76F8\u6620\u6210\u8DA3\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g001.webp", "type": "\u6C11\u4FD7\u5E99\u5B87" }, { "name": "\u63ED\u897F\u9716\u7530\u7956\u5E99", "place": "\u5E7F\u4E1C \xB7 \u63ED\u897F", "faiths": ["folk"], "gods": ["\u4E09\u5C71\u56FD\u738B", "\u571F\u5730\u516C"], "desc": "\u4E09\u5C71\u56FD\u738B\u4FE1\u4FD7\u7684\u91CD\u8981\u7956\u5E99\uFF0C\u8FDE\u63A5\u7CA4\u4E1C\u4E0E\u6D77\u5185\u5916\u7684\u4E61\u571F\u60C5\u611F\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g002.webp", "type": "\u6C11\u4FD7\u5E99\u5B87" }, { "name": "\u6C55\u5934\u8001\u5988\u5BAB", "place": "\u5E7F\u4E1C \xB7 \u6C55\u5934", "faiths": ["folk"], "gods": ["\u5988\u7956", "\u571F\u5730\u516C"], "desc": "\u6C55\u5934\u5C0F\u516C\u56ED\u5F00\u57E0\u533A\u7684\u8001\u5988\u5BAB\uFF0C\u8BB0\u5F55\u6D77\u6E2F\u57CE\u5E02\u7684\u5988\u7956\u4FE1\u4FD7\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g093.webp", "type": "\u6C11\u4FD7\u5E99\u5B87" }, { "name": "\u6C55\u5934\u5173\u5E1D\u5E99", "place": "\u5E7F\u4E1C \xB7 \u6C55\u5934", "faiths": ["tao", "folk"], "gods": ["\u5173\u5723\u5E1D\u541B", "\u8D22\u795E\u7237"], "desc": "\u5F00\u57E0\u8857\u533A\u7684\u4F20\u7EDF\u5E99\u5B87\uFF0C\u5BC4\u6258\u8BDA\u4FE1\u3001\u4E49\u6C14\u4E0E\u5E73\u5B89\u7684\u7F8E\u597D\u5BD3\u610F\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g003.webp", "type": "\u9053\u6559\u5BAB\u89C2" }, { "name": "\u6F6E\u9633\u7075\u5C71\u5BFA", "place": "\u5E7F\u4E1C \xB7 \u6C55\u5934", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u516D\u7956\u6167\u80FD", "\u89C2\u97F3\u83E9\u8428"], "desc": "\u6F6E\u9633\u8457\u540D\u53E4\u5239\uFF0C\u4E0E\u5CAD\u5357\u7985\u5B97\u6587\u5316\u6709\u6DF1\u539A\u6E0A\u6E90\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g004.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u6C55\u5934\u5DE8\u5CF0\u5BFA", "place": "\u5E7F\u4E1C \xB7 \u6C55\u5934", "faiths": ["buddhist"], "gods": ["\u89C2\u97F3\u83E9\u8428", "\u5F25\u52D2\u4F5B", "\u5730\u85CF\u83E9\u8428"], "desc": "\u8FBE\u6FE0\u5C71\u95F4\u7684\u4F5B\u6559\u5BFA\u9662\uFF0C\u6843\u82B1\u4E0E\u8FDC\u773A\u6D77\u6E7E\u7684\u666F\u81F4\u5E7F\u4E3A\u4EBA\u77E5\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g005.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u63ED\u9633\u53CC\u5CF0\u5BFA", "place": "\u5E7F\u4E1C \xB7 \u63ED\u9633", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428", "\u97E6\u9A6E\u83E9\u8428"], "desc": "\u63ED\u9633\u53E4\u57CE\u7684\u8457\u540D\u4F5B\u5BFA\uFF0C\u4E5F\u662F\u5730\u65B9\u5386\u53F2\u6587\u5316\u7684\u91CD\u8981\u7EC4\u6210\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g006.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u9976\u5E73\u53CC\u5CF0\u5BFA", "place": "\u5E7F\u4E1C \xB7 \u6F6E\u5DDE", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428"], "desc": "\u9976\u5E73\u5C71\u95F4\u7684\u5386\u53F2\u53E4\u5239\uFF0C\u5728\u5C71\u6797\u95F4\u611F\u53D7\u4E00\u4EFD\u6E05\u51C0\u4E0E\u4ECE\u5BB9\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g007.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u6F6E\u5DDE\u53E9\u9F7F\u53E4\u5BFA", "place": "\u5E7F\u4E1C \xB7 \u6F6E\u5DDE", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u5730\u85CF\u83E9\u8428"], "desc": "\u6F6E\u5DDE\u4F20\u7EDF\u4F5B\u5BFA\u4E4B\u4E00\uFF0C\u53E4\u5BFA\u5EFA\u7B51\u878D\u5165\u6F6E\u5DDE\u5730\u65B9\u6587\u5316\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g008.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u6F6E\u5DDE\u5317\u6781\u9601", "place": "\u5E7F\u4E1C \xB7 \u6F6E\u5DDE", "faiths": ["tao"], "gods": ["\u771F\u6B66\u5927\u5E1D", "\u7389\u7687\u5927\u5E1D"], "desc": "\u4F9D\u5C71\u4E34\u6C5F\u7684\u53E4\u5EFA\u7B51\u7FA4\uFF0C\u4E0E\u5317\u5E1D\u4FE1\u4FD7\u548C\u6F6E\u5DDE\u53E4\u57CE\u666F\u89C2\u76F8\u8FDE\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g009.webp", "type": "\u9053\u6559\u5BAB\u89C2" }] }, { "name": "\u95FD\u5357", "subtitle": "\u6D77\u98CE\u6709\u4FE1\uFF0C\u5988\u7956\u6709\u5E94", "place": "\u798F\u5EFA \xB7 \u6CC9\u5DDE", "primary": "#229BC2", "accent": "#E74738", "pale": "#F1F8FB", "god": "\u5988\u7956", "offering": "\u53D1\u7CD5", "temples": [{ "name": "\u6CC9\u5DDE\u5929\u540E\u5BAB", "place": "\u798F\u5EFA \xB7 \u6CC9\u5DDE", "faiths": ["folk", "tao"], "gods": ["\u5988\u7956", "\u6CE8\u751F\u5A18\u5A18"], "desc": "\u6D77\u4E0A\u4E1D\u7EF8\u4E4B\u8DEF\u6587\u5316\u4E2D\u7684\u5988\u7956\u5BAB\u5E99\uFF0C\u89C1\u8BC1\u6CC9\u5DDE\u7684\u6D77\u6D0B\u8BB0\u5FC6\u3002", "vegetarian": false, "paper": false, "img": "/images/temple-cover/t10.webp", "type": "\u9053\u6559\u5BAB\u89C2" }, { "name": "\u6CC9\u5DDE\u5F00\u5143\u5BFA", "place": "\u798F\u5EFA \xB7 \u6CC9\u5DDE", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u963F\u5F25\u9640\u4F5B", "\u89C2\u97F3\u83E9\u8428", "\u97E6\u9A6E\u83E9\u8428"], "desc": "\u4E1C\u897F\u53CC\u5854\u4E0E\u5343\u5E74\u6851\u83B2\u53E4\u8FF9\uFF0C\u662F\u6CC9\u5DDE\u6807\u5FD7\u6027\u7684\u4F5B\u6559\u6587\u5316\u666F\u89C2\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g094.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u6CC9\u5DDE\u901A\u6DEE\u5173\u5CB3\u5E99", "place": "\u798F\u5EFA \xB7 \u6CC9\u5DDE", "faiths": ["folk", "tao"], "gods": ["\u5173\u5723\u5E1D\u541B", "\u8D22\u795E\u7237"], "desc": "\u6D82\u95E8\u8857\u7684\u8457\u540D\u6C11\u4FD7\u5E99\u5B87\uFF0C\u4F20\u627F\u5173\u5E1D\u4FE1\u4FD7\u4E0E\u95FD\u5357\u5EFA\u7B51\u827A\u672F\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g095.webp", "type": "\u9053\u6559\u5BAB\u89C2" }, { "name": "\u6CC9\u5DDE\u627F\u5929\u5BFA", "place": "\u798F\u5EFA \xB7 \u6CC9\u5DDE", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u836F\u5E08\u4F5B", "\u89C2\u97F3\u83E9\u8428"], "desc": "\u6CC9\u5DDE\u4E09\u5927\u4E1B\u6797\u4E4B\u4E00\uFF0C\u95F9\u5E02\u4E2D\u4FDD\u7559\u4E00\u7247\u5B89\u9759\u7684\u7985\u9662\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g010.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u6CC9\u5DDE\u5143\u5999\u89C2", "place": "\u798F\u5EFA \xB7 \u6CC9\u5DDE", "faiths": ["tao"], "gods": ["\u5143\u59CB\u5929\u5C0A", "\u7075\u5B9D\u5929\u5C0A", "\u592A\u4E0A\u8001\u541B", "\u7389\u7687\u5927\u5E1D"], "desc": "\u6CC9\u5DDE\u5386\u53F2\u60A0\u4E45\u7684\u9053\u89C2\uFF0C\u4FDD\u5B58\u4E0E\u4F20\u64AD\u95FD\u5357\u9053\u6559\u6587\u5316\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g011.webp", "type": "\u9053\u6559\u5BAB\u89C2" }, { "name": "\u6CC9\u5DDE\u82B1\u6865\u6148\u6D4E\u5BAB", "place": "\u798F\u5EFA \xB7 \u6CC9\u5DDE", "faiths": ["folk"], "gods": ["\u4FDD\u751F\u5927\u5E1D", "\u571F\u5730\u516C"], "desc": "\u4E0E\u4FDD\u751F\u5927\u5E1D\u4FE1\u4FD7\u548C\u65BD\u533B\u6D4E\u4E16\u4F20\u7EDF\u76F8\u8054\u7684\u5730\u65B9\u5BAB\u5E99\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g012.webp", "type": "\u6C11\u4FD7\u5E99\u5B87" }, { "name": "\u5357\u5B89\u51E4\u5C71\u5BFA", "place": "\u798F\u5EFA \xB7 \u5357\u5B89", "faiths": ["folk"], "gods": ["\u5E7F\u6CFD\u5C0A\u738B", "\u571F\u5730\u516C"], "desc": "\u5E7F\u6CFD\u5C0A\u738B\u4FE1\u4FD7\u7684\u91CD\u8981\u7956\u5E99\uFF0C\u8054\u7CFB\u95FD\u5357\u4E0E\u6D77\u5916\u4FA8\u4E61\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g013.webp", "type": "\u6C11\u4FD7\u5E99\u5B87" }, { "name": "\u5B89\u6EAA\u6E05\u6C34\u5CA9", "place": "\u798F\u5EFA \xB7 \u5B89\u6EAA", "faiths": ["buddhist", "folk"], "gods": ["\u6E05\u6C34\u7956\u5E08", "\u89C2\u97F3\u83E9\u8428"], "desc": "\u84EC\u83B1\u5C71\u4E0A\u7684\u7956\u5E08\u9053\u573A\uFF0C\u5C71\u5CA9\u3001\u53E4\u5BFA\u4E0E\u5730\u65B9\u4FE1\u4FD7\u878D\u4E3A\u4E00\u4F53\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g014.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u6F33\u5DDE\u4E09\u5E73\u5BFA", "place": "\u798F\u5EFA \xB7 \u6F33\u5DDE", "faiths": ["buddhist", "folk"], "gods": ["\u4E09\u5E73\u7956\u5E08", "\u89C2\u97F3\u83E9\u8428"], "desc": "\u5E73\u548C\u53BF\u7684\u8457\u540D\u53E4\u5BFA\uFF0C\u4E09\u5E73\u7956\u5E08\u6587\u5316\u4F20\u627F\u6DF1\u8FDC\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g015.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u6F33\u5DDE\u5357\u5C71\u5BFA", "place": "\u798F\u5EFA \xB7 \u6F33\u5DDE", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u836F\u5E08\u4F5B", "\u89C2\u97F3\u83E9\u8428"], "desc": "\u4E5D\u9F99\u6C5F\u7554\u7684\u5343\u5E74\u53E4\u5239\uFF0C\u77F3\u4F5B\u4E0E\u5386\u53F2\u6587\u5316\u76F8\u4F34\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g016.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u6F33\u5DDE\u767D\u7901\u6148\u6D4E\u5BAB", "place": "\u798F\u5EFA \xB7 \u6F33\u5DDE", "faiths": ["folk"], "gods": ["\u4FDD\u751F\u5927\u5E1D", "\u571F\u5730\u516C"], "desc": "\u4FDD\u751F\u5927\u5E1D\u4FE1\u4FD7\u7684\u91CD\u8981\u7956\u5BAB\uFF0C\u4EE5\u4F20\u7EDF\u5BAB\u5E99\u5EFA\u7B51\u95FB\u540D\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g017.webp", "type": "\u6C11\u4FD7\u5E99\u5B87" }, { "name": "\u53A6\u95E8\u5357\u666E\u9640\u5BFA", "place": "\u798F\u5EFA \xB7 \u53A6\u95E8", "faiths": ["buddhist"], "gods": ["\u89C2\u97F3\u83E9\u8428", "\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u5F25\u52D2\u4F5B"], "desc": "\u4E94\u8001\u5CF0\u4E0B\u7684\u95FD\u5357\u540D\u5239\uFF0C\u4E5F\u662F\u53A6\u95E8\u5E7F\u4E3A\u4EBA\u77E5\u7684\u6587\u5316\u5730\u6807\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g018.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u53A6\u95E8\u68B5\u5929\u5BFA", "place": "\u798F\u5EFA \xB7 \u53A6\u95E8", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428", "\u5730\u85CF\u83E9\u8428"], "desc": "\u540C\u5B89\u5927\u8F6E\u5C71\u9E93\u7684\u5386\u53F2\u4F5B\u5BFA\uFF0C\u95FD\u5357\u53E4\u5EFA\u4E0E\u5C71\u6797\u76F8\u4F9D\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g019.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u53A6\u95E8\u9752\u7901\u6148\u6D4E\u5BAB", "place": "\u798F\u5EFA \xB7 \u53A6\u95E8", "faiths": ["folk"], "gods": ["\u4FDD\u751F\u5927\u5E1D", "\u571F\u5730\u516C"], "desc": "\u6D77\u6CA7\u7684\u8457\u540D\u4FDD\u751F\u5927\u5E1D\u7956\u5BAB\uFF0C\u4FDD\u7559\u9C9C\u660E\u7684\u95FD\u5357\u5BAB\u5E99\u7279\u8272\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g020.webp", "type": "\u6C11\u4FD7\u5E99\u5B87" }, { "name": "\u540C\u5B89\u57CE\u968D\u5E99", "place": "\u798F\u5EFA \xB7 \u53A6\u95E8", "faiths": ["folk"], "gods": ["\u57CE\u968D\u7237", "\u6708\u8001", "\u571F\u5730\u516C"], "desc": "\u540C\u5B89\u8001\u57CE\u7684\u4F20\u7EDF\u6C11\u4FD7\u7A7A\u95F4\uFF0C\u5EF6\u7EED\u4E00\u65B9\u57CE\u6C60\u7684\u5B88\u62A4\u4FE1\u4EF0\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g021.webp", "type": "\u6C11\u4FD7\u5E99\u5B87" }] }, { "name": "\u5BA2\u5BB6", "subtitle": "\u56F4\u5C4B\u85CF\u798F\uFF0C\u5FC3\u6709\u6240\u5B89", "place": "\u5E7F\u4E1C \xB7 \u6885\u5DDE", "primary": "#286D74", "accent": "#F2C34F", "pale": "#F1F6F6", "god": "\u89C2\u97F3\u83E9\u8428", "offering": "\u827E\u7C84", "temples": [{ "name": "\u6885\u5DDE\u7075\u5149\u5BFA", "place": "\u5E7F\u4E1C \xB7 \u6885\u5DDE", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428", "\u97E6\u9A6E\u83E9\u8428"], "desc": "\u9634\u90A3\u5C71\u9E93\u7684\u5CAD\u5357\u540D\u5239\uFF0C\u53E4\u67CF\u4E0E\u5C71\u6797\u6784\u6210\u5BA2\u5BB6\u5730\u533A\u7684\u6E05\u5E7D\u666F\u81F4\u3002", "vegetarian": true, "paper": false, "img": "/images/temple-cover/t20.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u6885\u5DDE\u5343\u4F5B\u5854\u5BFA", "place": "\u5E7F\u4E1C \xB7 \u6885\u5DDE", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428", "\u5730\u85CF\u83E9\u8428"], "desc": "\u6885\u5DDE\u4E1C\u5C71\u7684\u4F5B\u6559\u5BFA\u9662\uFF0C\u5343\u4F5B\u5854\u89C1\u8BC1\u5730\u65B9\u5386\u53F2\u4E0E\u4FE1\u4EF0\u4F20\u627F\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g096.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u6885\u5DDE\u6CEE\u5751\u516C\u738B\u5E99", "place": "\u5E7F\u4E1C \xB7 \u6885\u5DDE", "faiths": ["folk"], "gods": ["\u4E09\u5C71\u56FD\u738B", "\u571F\u5730\u516C"], "desc": "\u6CEE\u5751\u5C71\u6C34\u95F4\u7684\u5BA2\u5BB6\u516C\u738B\u4FE1\u4FD7\u7A7A\u95F4\uFF0C\u5BC4\u6258\u4E61\u571F\u5B88\u62A4\u7684\u5FC3\u613F\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g097.webp", "type": "\u6C11\u4FD7\u5E99\u5B87" }, { "name": "\u5174\u5B81\u795E\u5149\u5BFA", "place": "\u5E7F\u4E1C \xB7 \u5174\u5B81", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428"], "desc": "\u795E\u5149\u5C71\u4E0A\u7684\u5BA2\u5BB6\u53E4\u5BFA\uFF0C\u4E0E\u767B\u9AD8\u8D4F\u666F\u7684\u5730\u65B9\u4F20\u7EDF\u76F8\u4F34\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g022.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u5927\u57D4\u4E07\u798F\u5BFA", "place": "\u5E7F\u4E1C \xB7 \u5927\u57D4", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428", "\u963F\u5F25\u9640\u4F5B"], "desc": "\u5927\u57D4\u5386\u53F2\u60A0\u4E45\u7684\u4F5B\u5BFA\uFF0C\u662F\u5BA2\u5BB6\u5730\u533A\u4F20\u7EDF\u6587\u5316\u7684\u4E00\u90E8\u5206\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g023.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u4E30\u987A\u9F99\u5F52\u5BFA", "place": "\u5E7F\u4E1C \xB7 \u4E30\u987A", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428"], "desc": "\u4E30\u987A\u7684\u53E4\u5BFA\uFF0C\u5C71\u6797\u4E0E\u5BA2\u5BB6\u4E61\u571F\u6587\u5316\u76F8\u4E92\u6620\u7167\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g024.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u8D63\u5DDE\u5BFF\u91CF\u5BFA", "place": "\u6C5F\u897F \xB7 \u8D63\u5DDE", "faiths": ["buddhist"], "gods": ["\u89C2\u97F3\u83E9\u8428", "\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u5730\u85CF\u83E9\u8428"], "desc": "\u8D63\u5DDE\u53E4\u57CE\u7684\u5386\u53F2\u4F5B\u5BFA\uFF0C\u8FDE\u63A5\u5BA2\u5BB6\u6E90\u6D41\u4E0E\u57CE\u5E02\u8BB0\u5FC6\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g025.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u8D63\u5DDE\u6148\u4E91\u5BFA", "place": "\u6C5F\u897F \xB7 \u8D63\u5DDE", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428"], "desc": "\u8D63\u5DDE\u4F20\u7EDF\u4F5B\u6559\u6587\u5316\u7A7A\u95F4\uFF0C\u5728\u53E4\u57CE\u4E2D\u7559\u5B58\u6E05\u51C0\u7684\u5BFA\u9662\u6C14\u606F\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g026.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u957F\u6C40\u5357\u7985\u5BFA", "place": "\u798F\u5EFA \xB7 \u957F\u6C40", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428", "\u97E6\u9A6E\u83E9\u8428"], "desc": "\u6C40\u5DDE\u53E4\u57CE\u7684\u5386\u53F2\u4F5B\u5BFA\uFF0C\u4E0E\u5BA2\u5BB6\u7956\u5730\u7684\u6587\u5316\u8BB0\u5FC6\u76F8\u8054\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g027.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u60E0\u5DDE\u5143\u5999\u53E4\u89C2", "place": "\u5E7F\u4E1C \xB7 \u60E0\u5DDE", "faiths": ["tao"], "gods": ["\u592A\u4E0A\u8001\u541B", "\u7389\u7687\u5927\u5E1D", "\u5415\u6D1E\u5BBE", "\u6587\u660C\u5E1D\u541B"], "desc": "\u60E0\u5DDE\u897F\u6E56\u65C1\u7684\u9053\u6559\u53E4\u89C2\uFF0C\u5EF6\u7EED\u4E1C\u6C5F\u6D41\u57DF\u7684\u9053\u6559\u4F20\u7EDF\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g028.webp", "type": "\u9053\u6559\u5BAB\u89C2" }, { "name": "\u7F57\u6D6E\u5C71\u51B2\u865A\u53E4\u89C2", "place": "\u5E7F\u4E1C \xB7 \u60E0\u5DDE", "faiths": ["tao"], "gods": ["\u592A\u4E0A\u8001\u541B", "\u5143\u59CB\u5929\u5C0A", "\u7075\u5B9D\u5929\u5C0A", "\u5415\u6D1E\u5BBE"], "desc": "\u7F57\u6D6E\u5C71\u7684\u8457\u540D\u9053\u89C2\uFF0C\u4E0E\u845B\u6D2A\u6587\u5316\u548C\u5CAD\u5357\u9053\u6559\u5386\u53F2\u76F8\u8FDE\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g029.webp", "type": "\u9053\u6559\u5BAB\u89C2" }] }, { "name": "\u6C5F\u6D59\u5434\u8D8A", "subtitle": "\u6C5F\u5357\u70DF\u96E8\u91CC\uFF0C\u8BB8\u4E00\u4E2A\u597D\u613F", "place": "\u6D59\u6C5F \xB7 \u676D\u5DDE", "primary": "#257D58", "accent": "#F6F3E8", "pale": "#F1F7F4", "god": "\u89C2\u97F3\u83E9\u8428", "offering": "\u9752\u56E2", "temples": [{ "name": "\u676D\u5DDE\u7075\u9690\u5BFA", "place": "\u6D59\u6C5F \xB7 \u676D\u5DDE", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u836F\u5E08\u4F5B", "\u89C2\u97F3\u83E9\u8428", "\u97E6\u9A6E\u83E9\u8428"], "desc": "\u98DE\u6765\u5CF0\u65C1\u7684\u6C5F\u5357\u540D\u5239\uFF0C\u5343\u5E74\u53E4\u5BFA\u4E0E\u897F\u6E56\u7FA4\u5C71\u76F8\u4F9D\u3002", "vegetarian": true, "paper": false, "img": "/images/temple-cover/t30.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u676D\u5DDE\u6CD5\u559C\u5BFA", "place": "\u6D59\u6C5F \xB7 \u676D\u5DDE", "faiths": ["buddhist"], "gods": ["\u89C2\u97F3\u83E9\u8428", "\u91CA\u8FE6\u725F\u5C3C\u4F5B"], "desc": "\u5929\u7AFA\u5C71\u4E2D\u7684\u89C2\u97F3\u9053\u573A\uFF0C\u9EC4\u5899\u4E0E\u8336\u5C71\u95F4\u81EA\u6709\u4E00\u4EFD\u6E05\u9759\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g098.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u82CF\u5DDE\u7384\u5999\u89C2", "place": "\u6C5F\u82CF \xB7 \u82CF\u5DDE", "faiths": ["tao"], "gods": ["\u5143\u59CB\u5929\u5C0A", "\u7075\u5B9D\u5929\u5C0A", "\u592A\u4E0A\u8001\u541B", "\u6587\u660C\u5E1D\u541B"], "desc": "\u82CF\u5DDE\u53E4\u57CE\u4E2D\u5FC3\u7684\u9053\u6559\u540D\u89C2\uFF0C\u4E09\u6E05\u6BBF\u662F\u6C5F\u5357\u91CD\u8981\u53E4\u5EFA\u7B51\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g099.webp", "type": "\u9053\u6559\u5BAB\u89C2" }, { "name": "\u676D\u5DDE\u51C0\u6148\u5BFA", "place": "\u6D59\u6C5F \xB7 \u676D\u5DDE", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u963F\u5F25\u9640\u4F5B", "\u89C2\u97F3\u83E9\u8428"], "desc": "\u5357\u5C4F\u5C71\u4E0B\u7684\u53E4\u5239\uFF0C\u4E0E\u5357\u5C4F\u665A\u949F\u7684\u897F\u6E56\u8BB0\u5FC6\u76F8\u4F34\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g030.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u676D\u5DDE\u62B1\u6734\u9053\u9662", "place": "\u6D59\u6C5F \xB7 \u676D\u5DDE", "faiths": ["tao"], "gods": ["\u5415\u6D1E\u5BBE", "\u592A\u4E0A\u8001\u541B", "\u738B\u7075\u5B98"], "desc": "\u845B\u5CAD\u4E0A\u7684\u9053\u9662\uFF0C\u540D\u79F0\u5BC4\u6258\u8FD4\u749E\u5F52\u771F\u7684\u9053\u5BB6\u6587\u5316\u610F\u6DB5\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g031.webp", "type": "\u9053\u6559\u5BAB\u89C2" }, { "name": "\u676D\u5DDE\u798F\u661F\u89C2", "place": "\u6D59\u6C5F \xB7 \u676D\u5DDE", "faiths": ["tao"], "gods": ["\u7389\u7687\u5927\u5E1D", "\u6597\u59C6\u5143\u541B", "\u738B\u7075\u5B98"], "desc": "\u7389\u7687\u5C71\u4E0A\u7684\u9053\u89C2\uFF0C\u5728\u5C71\u95F4\u4FEF\u77B0\u676D\u5DDE\u57CE\u4E0E\u94B1\u5858\u98CE\u5149\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g032.webp", "type": "\u9053\u6559\u5BAB\u89C2" }, { "name": "\u676D\u5DDE\u57CE\u968D\u9601", "place": "\u6D59\u6C5F \xB7 \u676D\u5DDE", "faiths": ["folk"], "gods": ["\u57CE\u968D\u7237", "\u571F\u5730\u516C"], "desc": "\u5434\u5C71\u7684\u57CE\u968D\u6587\u5316\u5730\u6807\uFF0C\u627F\u8F7D\u676D\u5DDE\u57CE\u5E02\u5386\u53F2\u4E0E\u5730\u65B9\u4FE1\u4FD7\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g033.webp", "type": "\u6C11\u4FD7\u5E99\u5B87" }, { "name": "\u5B81\u6CE2\u5929\u7AE5\u5BFA", "place": "\u6D59\u6C5F \xB7 \u5B81\u6CE2", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428", "\u97E6\u9A6E\u83E9\u8428"], "desc": "\u5929\u7AE5\u5C71\u4E2D\u7684\u5343\u5E74\u53E4\u5239\uFF0C\u662F\u6C5F\u5357\u91CD\u8981\u7684\u4F5B\u6559\u6587\u5316\u540D\u5BFA\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g034.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u5B81\u6CE2\u963F\u80B2\u738B\u5BFA", "place": "\u6D59\u6C5F \xB7 \u5B81\u6CE2", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428"], "desc": "\u5B81\u6CE2\u5386\u53F2\u540D\u5239\uFF0C\u4F5B\u6559\u6587\u5316\u4E0E\u4F20\u7EDF\u5EFA\u7B51\u5E95\u8574\u6DF1\u539A\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g035.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u666E\u9640\u5C71\u666E\u6D4E\u5BFA", "place": "\u6D59\u6C5F \xB7 \u821F\u5C71", "faiths": ["buddhist"], "gods": ["\u89C2\u97F3\u83E9\u8428", "\u97E6\u9A6E\u83E9\u8428"], "desc": "\u666E\u9640\u5C71\u91CD\u8981\u7684\u89C2\u97F3\u9053\u573A\uFF0C\u6D77\u5929\u4F5B\u56FD\u4E2D\u7684\u5386\u53F2\u540D\u5BFA\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g036.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u666E\u9640\u5C71\u6CD5\u96E8\u5BFA", "place": "\u6D59\u6C5F \xB7 \u821F\u5C71", "faiths": ["buddhist"], "gods": ["\u89C2\u97F3\u83E9\u8428", "\u91CA\u8FE6\u725F\u5C3C\u4F5B"], "desc": "\u666E\u9640\u5C71\u4E09\u5927\u5BFA\u4E4B\u4E00\uFF0C\u53E4\u6811\u3001\u9EC4\u5899\u4E0E\u5C71\u6D77\u76F8\u4F34\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g037.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u666E\u9640\u5C71\u6167\u6D4E\u5BFA", "place": "\u6D59\u6C5F \xB7 \u821F\u5C71", "faiths": ["buddhist"], "gods": ["\u89C2\u97F3\u83E9\u8428", "\u91CA\u8FE6\u725F\u5C3C\u4F5B"], "desc": "\u4F5B\u9876\u5C71\u4E0A\u7684\u5BFA\u9662\uFF0C\u5728\u5C71\u6797\u4E0E\u6D77\u98CE\u4E2D\u611F\u53D7\u4ECE\u5BB9\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g038.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u82CF\u5DDE\u5BD2\u5C71\u5BFA", "place": "\u6C5F\u82CF \xB7 \u82CF\u5DDE", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428"], "desc": "\u56E0\u300A\u67AB\u6865\u591C\u6CCA\u300B\u5E7F\u4E3A\u4EBA\u77E5\uFF0C\u949F\u58F0\u4E0E\u6C5F\u5357\u8BD7\u610F\u76F8\u8FDE\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g039.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u82CF\u5DDE\u897F\u56ED\u6212\u5E62\u5F8B\u5BFA", "place": "\u6C5F\u82CF \xB7 \u82CF\u5DDE", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428", "\u5730\u85CF\u83E9\u8428"], "desc": "\u82CF\u5DDE\u56ED\u6797\u4E0E\u5BFA\u9662\u6587\u5316\u76F8\u878D\u7684\u53E4\u5239\uFF0C\u4FDD\u7559\u6C5F\u5357\u6E05\u96C5\u6C14\u8D28\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g040.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u5357\u4EAC\u6816\u971E\u5BFA", "place": "\u6C5F\u82CF \xB7 \u5357\u4EAC", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428", "\u6587\u6B8A\u83E9\u8428"], "desc": "\u6816\u971E\u5C71\u9E93\u7684\u5386\u53F2\u540D\u5239\uFF0C\u5343\u4F5B\u5CA9\u4E0E\u79CB\u8272\u76F8\u6620\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g041.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u82CF\u5DDE\u7A79\u7ABF\u5C71\u4E0A\u771F\u89C2", "place": "\u6C5F\u82CF \xB7 \u82CF\u5DDE", "faiths": ["tao"], "gods": ["\u7389\u7687\u5927\u5E1D", "\u592A\u4E0A\u8001\u541B", "\u771F\u6B66\u5927\u5E1D"], "desc": "\u7A79\u7ABF\u5C71\u4E0A\u7684\u6C5F\u5357\u9053\u89C2\uFF0C\u5C71\u6797\u95F4\u5EF6\u7EED\u9053\u6559\u6587\u5316\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g042.webp", "type": "\u9053\u6559\u5BAB\u89C2" }] }, { "name": "\u4E24\u6E56", "subtitle": "\u5C71\u6C34\u6709\u7075\uFF0C\u597D\u8FD0\u5E38\u5728", "place": "\u6E56\u5317 \xB7 \u6B66\u6C49", "primary": "#272B30", "accent": "#E74738", "pale": "#F1F1F2", "god": "\u771F\u6B66\u5927\u5E1D", "offering": "\u7C73\u7CD5", "temples": [{ "name": "\u6B66\u6C49\u957F\u6625\u89C2", "place": "\u6E56\u5317 \xB7 \u6B66\u6C49", "faiths": ["tao"], "gods": ["\u4E18\u5904\u673A", "\u592A\u4E0A\u8001\u541B", "\u7389\u7687\u5927\u5E1D", "\u6597\u59C6\u5143\u541B"], "desc": "\u6B66\u6C49\u8457\u540D\u5168\u771F\u9053\u89C2\uFF0C\u540D\u79F0\u4E0E\u957F\u6625\u771F\u4EBA\u4E18\u5904\u673A\u76F8\u5173\u3002", "vegetarian": false, "paper": false, "img": "/images/temple-cover/t40.webp", "type": "\u9053\u6559\u5BAB\u89C2" }, { "name": "\u6B66\u6C49\u5F52\u5143\u7985\u5BFA", "place": "\u6E56\u5317 \xB7 \u6B66\u6C49", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428", "\u97E6\u9A6E\u83E9\u8428"], "desc": "\u6C49\u9633\u53E4\u5239\uFF0C\u4EE5\u7F57\u6C49\u6587\u5316\u4E0E\u4F20\u7EDF\u5BFA\u9662\u5EFA\u7B51\u95FB\u540D\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g100.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u5357\u5CB3\u5927\u5E99", "place": "\u6E56\u5357 \xB7 \u8861\u9633", "faiths": ["folk", "tao"], "gods": ["\u5357\u5CB3\u5723\u5E1D", "\u571F\u5730\u516C"], "desc": "\u8861\u5C71\u5C71\u9E93\u7684\u5927\u578B\u53E4\u5EFA\u7B51\u7FA4\uFF0C\u627F\u8F7D\u5357\u5CB3\u5730\u65B9\u4FE1\u4EF0\u4E0E\u796D\u7940\u6587\u5316\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g101.webp", "type": "\u9053\u6559\u5BAB\u89C2" }, { "name": "\u6B66\u6C49\u5B9D\u901A\u7985\u5BFA", "place": "\u6E56\u5317 \xB7 \u6B66\u6C49", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428", "\u5730\u85CF\u83E9\u8428"], "desc": "\u6D2A\u5C71\u5357\u9E93\u7684\u5386\u53F2\u53E4\u5239\uFF0C\u53E4\u5854\u4E0E\u57CE\u5E02\u5C71\u6797\u76F8\u4F34\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g043.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u6B66\u6C49\u53E4\u5FB7\u5BFA", "place": "\u6E56\u5317 \xB7 \u6B66\u6C49", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428"], "desc": "\u4EE5\u72EC\u7279\u7684\u5EFA\u7B51\u98CE\u683C\u8457\u79F0\uFF0C\u5C55\u73B0\u4F5B\u6559\u5EFA\u7B51\u4EA4\u6D41\u7684\u6587\u5316\u7279\u8272\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g044.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u6B66\u6C49\u83B2\u6EAA\u5BFA", "place": "\u6E56\u5317 \xB7 \u6B66\u6C49", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428"], "desc": "\u6B66\u6C49\u5386\u53F2\u5BFA\u9662\u4E4B\u4E00\uFF0C\u5728\u57CE\u5E02\u4E2D\u4FDD\u7559\u6734\u7D20\u5B89\u9759\u7684\u4F5B\u5BFA\u6C1B\u56F4\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g045.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u6B66\u5F53\u5C71\u7D2B\u9704\u5BAB", "place": "\u6E56\u5317 \xB7 \u5341\u5830", "faiths": ["tao"], "gods": ["\u771F\u6B66\u5927\u5E1D", "\u738B\u7075\u5B98", "\u7389\u7687\u5927\u5E1D"], "desc": "\u6B66\u5F53\u5C71\u7684\u91CD\u8981\u5BAB\u89C2\uFF0C\u91CD\u6A90\u6BBF\u5B87\u6620\u886C\u7FA4\u5C71\u4E0E\u9053\u6559\u6587\u5316\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g046.webp", "type": "\u9053\u6559\u5BAB\u89C2" }, { "name": "\u6B66\u5F53\u5C71\u592A\u548C\u5BAB", "place": "\u6E56\u5317 \xB7 \u5341\u5830", "faiths": ["tao"], "gods": ["\u771F\u6B66\u5927\u5E1D", "\u738B\u7075\u5B98"], "desc": "\u4F4D\u4E8E\u6B66\u5F53\u5C71\u5929\u67F1\u5CF0\u4E00\u5E26\uFF0C\u662F\u6B66\u5F53\u5EFA\u7B51\u7FA4\u7684\u91CD\u8981\u7EC4\u6210\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g047.webp", "type": "\u9053\u6559\u5BAB\u89C2" }, { "name": "\u957F\u6C99\u5F00\u798F\u5BFA", "place": "\u6E56\u5357 \xB7 \u957F\u6C99", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428", "\u5F25\u52D2\u4F5B"], "desc": "\u957F\u6C99\u5386\u53F2\u540D\u5239\uFF0C\u53E4\u5BFA\u9662\u843D\u4E0E\u57CE\u5E02\u751F\u6D3B\u6E29\u67D4\u76F8\u63A5\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g048.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u957F\u6C99\u706B\u5BAB\u6BBF", "place": "\u6E56\u5357 \xB7 \u957F\u6C99", "faiths": ["folk"], "gods": ["\u795D\u878D", "\u571F\u5730\u516C"], "desc": "\u5761\u5B50\u8857\u7684\u6C11\u4FD7\u5730\u6807\uFF0C\u706B\u795E\u6587\u5316\u4E0E\u957F\u6C99\u70DF\u706B\u6C14\u5728\u6B64\u76F8\u9047\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g049.webp", "type": "\u6C11\u4FD7\u5E99\u5B87" }, { "name": "\u5357\u5CB3\u795D\u5723\u5BFA", "place": "\u6E56\u5357 \xB7 \u8861\u9633", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428"], "desc": "\u5357\u5CB3\u91CD\u8981\u7684\u4F5B\u6559\u5BFA\u9662\uFF0C\u4F20\u627F\u8861\u5C71\u7684\u4F5B\u6559\u6587\u5316\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g050.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u5CB3\u9633\u5415\u4ED9\u7960", "place": "\u6E56\u5357 \xB7 \u5CB3\u9633", "faiths": ["tao"], "gods": ["\u5415\u6D1E\u5BBE"], "desc": "\u5CB3\u9633\u697C\u4E00\u5E26\u7684\u4F20\u7EDF\u6587\u5316\u5EFA\u7B51\uFF0C\u4E0E\u5415\u6D1E\u5BBE\u4F20\u8BF4\u76F8\u8FDE\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g051.webp", "type": "\u9053\u6559\u5BAB\u89C2" }, { "name": "\u8861\u5C71\u4E0A\u5C01\u5BFA", "place": "\u6E56\u5357 \xB7 \u8861\u9633", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428"], "desc": "\u8861\u5C71\u9AD8\u5904\u7684\u5386\u53F2\u5BFA\u9662\uFF0C\u4E91\u6D77\u4E0E\u53E4\u5239\u5171\u540C\u6784\u6210\u5357\u5CB3\u98CE\u666F\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g052.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }] }, { "name": "\u5DF4\u8700", "subtitle": "\u5DF4\u5C71\u8700\u6C34\uFF0C\u81EA\u5728\u6709\u798F", "place": "\u56DB\u5DDD \xB7 \u6210\u90FD", "primary": "#2C9A70", "accent": "#BB6844", "pale": "#F1F8F6", "god": "\u592A\u4E0A\u8001\u541B", "offering": "\u53F6\u513F\u7C91", "temples": [{ "name": "\u6210\u90FD\u9752\u7F8A\u5BAB", "place": "\u56DB\u5DDD \xB7 \u6210\u90FD", "faiths": ["tao"], "gods": ["\u592A\u4E0A\u8001\u541B", "\u5143\u59CB\u5929\u5C0A", "\u7075\u5B9D\u5929\u5C0A", "\u738B\u7075\u5B98"], "desc": "\u6210\u90FD\u8457\u540D\u9053\u89C2\uFF0C\u9752\u7F8A\u3001\u516B\u5366\u4EAD\u4E0E\u9053\u6559\u6587\u5316\u76F8\u6620\u3002", "vegetarian": false, "paper": false, "img": "/images/temple-cover/t50.webp", "type": "\u9053\u6559\u5BAB\u89C2" }, { "name": "\u6210\u90FD\u6587\u6B8A\u9662", "place": "\u56DB\u5DDD \xB7 \u6210\u90FD", "faiths": ["buddhist"], "gods": ["\u6587\u6B8A\u83E9\u8428", "\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428"], "desc": "\u6210\u90FD\u57CE\u4E2D\u7684\u5386\u53F2\u4F5B\u5BFA\uFF0C\u6587\u6B8A\u6587\u5316\u4E0E\u5DDD\u897F\u9662\u843D\u76F8\u878D\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g102.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u6210\u90FD\u5927\u6148\u5BFA", "place": "\u56DB\u5DDD \xB7 \u6210\u90FD", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428", "\u5730\u85CF\u83E9\u8428"], "desc": "\u6210\u90FD\u53E4\u5239\uFF0C\u4E0E\u73B0\u4EE3\u8857\u533A\u5171\u540C\u6784\u6210\u522B\u5177\u4E00\u683C\u7684\u57CE\u5E02\u666F\u89C2\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g103.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u6210\u90FD\u662D\u89C9\u5BFA", "place": "\u56DB\u5DDD \xB7 \u6210\u90FD", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428", "\u97E6\u9A6E\u83E9\u8428"], "desc": "\u5DDD\u897F\u8457\u540D\u7985\u9662\uFF0C\u53E4\u6811\u4E0E\u6BBF\u5B87\u5EF6\u7EED\u8700\u5730\u4F5B\u6559\u6587\u5316\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g053.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u6210\u90FD\u5B9D\u5149\u5BFA", "place": "\u56DB\u5DDD \xB7 \u6210\u90FD", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428", "\u5F25\u52D2\u4F5B"], "desc": "\u65B0\u90FD\u7684\u5386\u53F2\u4F5B\u5BFA\uFF0C\u53E4\u5854\u4E0E\u7F57\u6C49\u6587\u5316\u5E7F\u4E3A\u4EBA\u77E5\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g054.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u9752\u57CE\u5C71\u5929\u5E08\u6D1E", "place": "\u56DB\u5DDD \xB7 \u90FD\u6C5F\u5830", "faiths": ["tao"], "gods": ["\u5F20\u5929\u5E08", "\u592A\u4E0A\u8001\u541B", "\u5143\u59CB\u5929\u5C0A", "\u7075\u5B9D\u5929\u5C0A"], "desc": "\u9752\u57CE\u5C71\u7684\u91CD\u8981\u9053\u89C2\uFF0C\u4E0E\u5929\u5E08\u9053\u6587\u5316\u548C\u5E7D\u6DF1\u5C71\u6797\u76F8\u4F34\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g055.webp", "type": "\u9053\u6559\u5BAB\u89C2" }, { "name": "\u9752\u57CE\u5C71\u4E0A\u6E05\u5BAB", "place": "\u56DB\u5DDD \xB7 \u90FD\u6C5F\u5830", "faiths": ["tao"], "gods": ["\u592A\u4E0A\u8001\u541B", "\u5143\u59CB\u5929\u5C0A", "\u7075\u5B9D\u5929\u5C0A", "\u5415\u6D1E\u5BBE"], "desc": "\u9752\u57CE\u5C71\u9AD8\u5904\u7684\u5BAB\u89C2\uFF0C\u5728\u4E91\u96FE\u4E0E\u6797\u6728\u95F4\u4F53\u4F1A\u9053\u6CD5\u81EA\u7136\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g056.webp", "type": "\u9053\u6559\u5BAB\u89C2" }, { "name": "\u90FD\u6C5F\u5830\u4E8C\u738B\u5E99", "place": "\u56DB\u5DDD \xB7 \u90FD\u6C5F\u5830", "faiths": ["folk"], "gods": ["\u674E\u51B0", "\u571F\u5730\u516C"], "desc": "\u7EAA\u5FF5\u674E\u51B0\u7236\u5B50\u6CBB\u6C34\u529F\u7EE9\u7684\u5E99\u5B87\uFF0C\u5BC4\u6258\u611F\u6069\u4E0E\u6C34\u5229\u6587\u5316\u8BB0\u5FC6\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g057.webp", "type": "\u6C11\u4FD7\u5E99\u5B87" }, { "name": "\u5CE8\u7709\u5C71\u62A5\u56FD\u5BFA", "place": "\u56DB\u5DDD \xB7 \u4E50\u5C71", "faiths": ["buddhist"], "gods": ["\u5F25\u52D2\u4F5B", "\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u666E\u8D24\u83E9\u8428"], "desc": "\u5CE8\u7709\u5C71\u95E8\u6237\u5904\u7684\u5386\u53F2\u540D\u5BFA\uFF0C\u4E0E\u666E\u8D24\u6587\u5316\u76F8\u8FDE\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g058.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u5CE8\u7709\u5C71\u4E07\u5E74\u5BFA", "place": "\u56DB\u5DDD \xB7 \u4E50\u5C71", "faiths": ["buddhist"], "gods": ["\u666E\u8D24\u83E9\u8428", "\u91CA\u8FE6\u725F\u5C3C\u4F5B"], "desc": "\u5CE8\u7709\u5C71\u91CD\u8981\u5BFA\u9662\uFF0C\u767D\u8C61\u4E0A\u7684\u666E\u8D24\u5F62\u8C61\u4E3A\u4EBA\u719F\u77E5\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g059.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u5CE8\u7709\u5C71\u534E\u85CF\u5BFA", "place": "\u56DB\u5DDD \xB7 \u4E50\u5C71", "faiths": ["buddhist"], "gods": ["\u666E\u8D24\u83E9\u8428", "\u963F\u5F25\u9640\u4F5B"], "desc": "\u5CE8\u7709\u5C71\u91D1\u9876\u7684\u4F5B\u6559\u6587\u5316\u7A7A\u95F4\uFF0C\u4E0E\u4E91\u6D77\u65E5\u51FA\u76F8\u4F34\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g060.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u91CD\u5E86\u7F57\u6C49\u5BFA", "place": "\u91CD\u5E86 \xB7 \u6E1D\u4E2D", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428", "\u5730\u85CF\u83E9\u8428"], "desc": "\u91CD\u5E86\u57CE\u5E02\u4E2D\u5FC3\u7684\u5386\u53F2\u53E4\u5BFA\uFF0C\u95F9\u5E02\u4E0E\u7985\u9662\u76F8\u90BB\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g061.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u91CD\u5E86\u8001\u541B\u6D1E", "place": "\u91CD\u5E86 \xB7 \u5357\u5CB8", "faiths": ["tao"], "gods": ["\u592A\u4E0A\u8001\u541B", "\u7389\u7687\u5927\u5E1D", "\u5415\u6D1E\u5BBE"], "desc": "\u5357\u5C71\u4E0A\u7684\u8457\u540D\u9053\u89C2\uFF0C\u4FEF\u77B0\u5C71\u57CE\u4E0E\u957F\u6C5F\u98CE\u5149\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g062.webp", "type": "\u9053\u6559\u5BAB\u89C2" }, { "name": "\u6893\u6F7C\u4E03\u66F2\u5C71\u5927\u5E99", "place": "\u56DB\u5DDD \xB7 \u7EF5\u9633", "faiths": ["tao"], "gods": ["\u6587\u660C\u5E1D\u541B", "\u9B41\u661F"], "desc": "\u4E0E\u6587\u660C\u4FE1\u4EF0\u76F8\u5173\u7684\u8457\u540D\u5E99\u5B87\uFF0C\u53E4\u67CF\u4E0E\u8700\u9053\u6587\u5316\u76F8\u63A5\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g063.webp", "type": "\u9053\u6559\u5BAB\u89C2" }] }, { "name": "\u534E\u5317/\u4E1C\u5317", "subtitle": "\u4EBA\u95F4\u70DF\u706B\uFF0C\u5C81\u5C81\u5E73\u5B89", "place": "\u5317\u4EAC \xB7 \u4E1C\u57CE", "primary": "#C57A31", "accent": "#A31F32", "pale": "#FBF6F2", "god": "\u6587\u660C\u5E1D\u541B", "offering": "\u67A3\u7CD5", "temples": [{ "name": "\u5317\u4EAC\u96CD\u548C\u5BAB", "place": "\u5317\u4EAC \xB7 \u4E1C\u57CE", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u5F25\u52D2\u4F5B", "\u89C2\u97F3\u83E9\u8428"], "desc": "\u5317\u4EAC\u8457\u540D\u85CF\u4F20\u4F5B\u6559\u5BFA\u9662\uFF0C\u5BAB\u6BBF\u5F0F\u5EFA\u7B51\u4E0E\u4F5B\u6559\u827A\u672F\u76F8\u878D\u3002", "vegetarian": true, "paper": false, "img": "/images/temple-cover/t60.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u5317\u4EAC\u767D\u4E91\u89C2", "place": "\u5317\u4EAC \xB7 \u897F\u57CE", "faiths": ["tao"], "gods": ["\u592A\u4E0A\u8001\u541B", "\u5415\u6D1E\u5BBE", "\u4E18\u5904\u673A", "\u6597\u59C6\u5143\u541B", "\u6587\u660C\u5E1D\u541B"], "desc": "\u5168\u771F\u9053\u91CD\u8981\u5BAB\u89C2\uFF0C\u4F20\u627F\u5317\u4EAC\u5730\u533A\u7684\u9053\u6559\u5386\u53F2\u4E0E\u6587\u5316\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g104.webp", "type": "\u9053\u6559\u5BAB\u89C2" }, { "name": "\u6C88\u9633\u592A\u6E05\u5BAB", "place": "\u8FBD\u5B81 \xB7 \u6C88\u9633", "faiths": ["tao"], "gods": ["\u592A\u4E0A\u8001\u541B", "\u5143\u59CB\u5929\u5C0A", "\u7075\u5B9D\u5929\u5C0A", "\u5415\u6D1E\u5BBE"], "desc": "\u4E1C\u5317\u8457\u540D\u9053\u89C2\uFF0C\u7EA2\u5899\u9662\u843D\u8BB0\u5F55\u8FBD\u6C88\u5730\u533A\u7684\u9053\u6559\u4F20\u7EDF\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g064.webp", "type": "\u9053\u6559\u5BAB\u89C2" }, { "name": "\u5317\u4EAC\u4E1C\u5CB3\u5E99", "place": "\u5317\u4EAC \xB7 \u671D\u9633", "faiths": ["tao"], "gods": ["\u4E1C\u5CB3\u5927\u5E1D", "\u738B\u7075\u5B98", "\u7389\u7687\u5927\u5E1D"], "desc": "\u4E0E\u4E1C\u5CB3\u4FE1\u4EF0\u76F8\u5173\u7684\u5386\u53F2\u5BAB\u89C2\uFF0C\u4FDD\u5B58\u5317\u4EAC\u5730\u65B9\u6C11\u4FD7\u8BB0\u5FC6\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g105.webp", "type": "\u9053\u6559\u5BAB\u89C2" }, { "name": "\u5317\u4EAC\u6F6D\u67D8\u5BFA", "place": "\u5317\u4EAC \xB7 \u95E8\u5934\u6C9F", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428", "\u5730\u85CF\u83E9\u8428"], "desc": "\u897F\u5C71\u53E4\u5239\uFF0C\u4EE5\u53E4\u6811\u3001\u6BBF\u5B87\u548C\u60A0\u4E45\u5386\u53F2\u4E3A\u4EBA\u719F\u77E5\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g065.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u5317\u4EAC\u6212\u53F0\u5BFA", "place": "\u5317\u4EAC \xB7 \u95E8\u5934\u6C9F", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428"], "desc": "\u4EE5\u6212\u575B\u548C\u53E4\u677E\u8457\u79F0\u7684\u5317\u4EAC\u5386\u53F2\u4F5B\u5BFA\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g066.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u5317\u4EAC\u7EA2\u87BA\u5BFA", "place": "\u5317\u4EAC \xB7 \u6000\u67D4", "faiths": ["buddhist"], "gods": ["\u89C2\u97F3\u83E9\u8428", "\u963F\u5F25\u9640\u4F5B", "\u91CA\u8FE6\u725F\u5C3C\u4F5B"], "desc": "\u7EA2\u87BA\u5C71\u4E0B\u7684\u53E4\u5BFA\uFF0C\u7AF9\u6797\u3001\u53E4\u94F6\u674F\u4E0E\u5C71\u666F\u76F8\u4F34\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g067.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u5929\u6D25\u5927\u60B2\u7985\u9662", "place": "\u5929\u6D25 \xB7 \u6CB3\u5317\u533A", "faiths": ["buddhist"], "gods": ["\u89C2\u97F3\u83E9\u8428", "\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u97E6\u9A6E\u83E9\u8428"], "desc": "\u5929\u6D25\u91CD\u8981\u4F5B\u6559\u5BFA\u9662\uFF0C\u540D\u79F0\u4F53\u73B0\u6148\u60B2\u6587\u5316\u610F\u6DB5\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g068.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u5929\u6D25\u5929\u540E\u5BAB", "place": "\u5929\u6D25 \xB7 \u5357\u5F00", "faiths": ["folk"], "gods": ["\u5988\u7956", "\u571F\u5730\u516C"], "desc": "\u53E4\u6587\u5316\u8857\u4E0A\u7684\u5988\u7956\u5BAB\u5E99\uFF0C\u627F\u8F7D\u5929\u6D25\u6F15\u8FD0\u4E0E\u6D77\u6D0B\u6587\u5316\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g069.webp", "type": "\u6C11\u4FD7\u5E99\u5B87" }, { "name": "\u6B63\u5B9A\u9686\u5174\u5BFA", "place": "\u6CB3\u5317 \xB7 \u77F3\u5BB6\u5E84", "faiths": ["buddhist"], "gods": ["\u89C2\u97F3\u83E9\u8428", "\u91CA\u8FE6\u725F\u5C3C\u4F5B"], "desc": "\u4EE5\u53E4\u4EE3\u5EFA\u7B51\u4E0E\u89C2\u97F3\u827A\u672F\u8457\u79F0\u7684\u5317\u65B9\u540D\u5BFA\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g070.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u627F\u5FB7\u666E\u5B81\u5BFA", "place": "\u6CB3\u5317 \xB7 \u627F\u5FB7", "faiths": ["buddhist"], "gods": ["\u89C2\u97F3\u83E9\u8428", "\u91CA\u8FE6\u725F\u5C3C\u4F5B"], "desc": "\u627F\u5FB7\u5916\u516B\u5E99\u7684\u91CD\u8981\u5BFA\u9662\uFF0C\u878D\u5408\u591A\u6837\u7684\u4F5B\u6559\u5EFA\u7B51\u827A\u672F\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g071.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u4E94\u53F0\u5C71\u663E\u901A\u5BFA", "place": "\u5C71\u897F \xB7 \u5FFB\u5DDE", "faiths": ["buddhist"], "gods": ["\u6587\u6B8A\u83E9\u8428", "\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428"], "desc": "\u4E94\u53F0\u5C71\u7684\u91CD\u8981\u53E4\u5239\uFF0C\u4E0E\u6587\u6B8A\u4FE1\u4EF0\u548C\u53E4\u5EFA\u7B51\u6587\u5316\u76F8\u8FDE\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g072.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u4E94\u53F0\u5C71\u83E9\u8428\u9876", "place": "\u5C71\u897F \xB7 \u5FFB\u5DDE", "faiths": ["buddhist"], "gods": ["\u6587\u6B8A\u83E9\u8428", "\u91CA\u8FE6\u725F\u5C3C\u4F5B"], "desc": "\u4E94\u53F0\u5C71\u91CD\u8981\u85CF\u4F20\u4F5B\u6559\u5BFA\u9662\uFF0C\u91D1\u8272\u7409\u7483\u5C4B\u9876\u5177\u6709\u9C9C\u660E\u7279\u8272\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g073.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u5927\u540C\u534E\u4E25\u5BFA", "place": "\u5C71\u897F \xB7 \u5927\u540C", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428", "\u6587\u6B8A\u83E9\u8428"], "desc": "\u8FBD\u91D1\u5EFA\u7B51\u4E0E\u4F5B\u6559\u827A\u672F\u4EA4\u76F8\u8F89\u6620\u7684\u5386\u53F2\u540D\u5BFA\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g074.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u6C88\u9633\u5B9E\u80DC\u5BFA", "place": "\u8FBD\u5B81 \xB7 \u6C88\u9633", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428"], "desc": "\u6C88\u9633\u5386\u53F2\u4F5B\u5BFA\uFF0C\u4FDD\u7559\u4E1C\u5317\u5730\u533A\u591A\u5143\u4F5B\u6559\u6587\u5316\u5370\u8BB0\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g075.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u978D\u5C71\u5343\u5C71\u65E0\u91CF\u89C2", "place": "\u8FBD\u5B81 \xB7 \u978D\u5C71", "faiths": ["tao"], "gods": ["\u592A\u4E0A\u8001\u541B", "\u5415\u6D1E\u5BBE", "\u7389\u7687\u5927\u5E1D"], "desc": "\u5343\u5C71\u9053\u6559\u5BAB\u89C2\u4E2D\u7684\u4EE3\u8868\uFF0C\u5947\u5CF0\u4E0E\u6BBF\u5B87\u76F8\u4F9D\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g076.webp", "type": "\u9053\u6559\u5BAB\u89C2" }, { "name": "\u5409\u6797\u5317\u5C71\u7389\u7687\u9601", "place": "\u5409\u6797 \xB7 \u5409\u6797\u5E02", "faiths": ["tao"], "gods": ["\u7389\u7687\u5927\u5E1D", "\u592A\u4E0A\u8001\u541B"], "desc": "\u5409\u6797\u5317\u5C71\u7684\u4F20\u7EDF\u5BAB\u89C2\uFF0C\u5EF6\u7EED\u5F53\u5730\u9053\u6559\u4E0E\u767B\u5C71\u6587\u5316\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g077.webp", "type": "\u9053\u6559\u5BAB\u89C2" }, { "name": "\u54C8\u5C14\u6EE8\u6781\u4E50\u5BFA", "place": "\u9ED1\u9F99\u6C5F \xB7 \u54C8\u5C14\u6EE8", "faiths": ["buddhist"], "gods": ["\u963F\u5F25\u9640\u4F5B", "\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428"], "desc": "\u54C8\u5C14\u6EE8\u8457\u540D\u4F5B\u6559\u5BFA\u9662\uFF0C\u7EA2\u5899\u9EC4\u74E6\u4E0E\u5317\u65B9\u57CE\u5E02\u76F8\u878D\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g078.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u957F\u6625\u822C\u82E5\u5BFA", "place": "\u5409\u6797 \xB7 \u957F\u6625", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428", "\u5730\u85CF\u83E9\u8428"], "desc": "\u957F\u6625\u5E02\u5185\u7684\u91CD\u8981\u4F5B\u5BFA\uFF0C\u4EE5\u822C\u82E5\u667A\u6167\u7684\u6587\u5316\u610F\u6DB5\u4E3A\u540D\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g079.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }] }, { "name": "\u897F\u5317\u9655\u7518", "subtitle": "\u957F\u98CE\u9001\u613F\uFF0C\u798F\u6EE1\u957F\u5B89", "place": "\u9655\u897F \xB7 \u897F\u5B89", "primary": "#E8B53E", "accent": "#A7412E", "pale": "#FEFAF2", "god": "\u5415\u6D1E\u5BBE", "offering": "\u82B1\u998D", "temples": [{ "name": "\u897F\u5B89\u516B\u4ED9\u5BAB", "place": "\u9655\u897F \xB7 \u897F\u5B89", "faiths": ["tao"], "gods": ["\u5415\u6D1E\u5BBE", "\u592A\u4E0A\u8001\u541B", "\u6597\u59C6\u5143\u541B", "\u738B\u7075\u5B98"], "desc": "\u897F\u5B89\u8457\u540D\u9053\u89C2\uFF0C\u516B\u4ED9\u6587\u5316\u4E0E\u5173\u4E2D\u4F20\u7EDF\u5EFA\u7B51\u76F8\u878D\u3002", "vegetarian": false, "paper": false, "img": "/images/temple-cover/t70.webp", "type": "\u9053\u6559\u5BAB\u89C2" }, { "name": "\u897F\u5B89\u5927\u5174\u5584\u5BFA", "place": "\u9655\u897F \xB7 \u897F\u5B89", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428", "\u6587\u6B8A\u83E9\u8428"], "desc": "\u957F\u5B89\u5386\u53F2\u540D\u5239\uFF0C\u4E0E\u6C49\u4F20\u5BC6\u6559\u6587\u5316\u4EA4\u6D41\u6709\u6DF1\u539A\u8054\u7CFB\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g106.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u5170\u5DDE\u767D\u4E91\u89C2", "place": "\u7518\u8083 \xB7 \u5170\u5DDE", "faiths": ["tao"], "gods": ["\u5415\u6D1E\u5BBE", "\u592A\u4E0A\u8001\u541B", "\u7389\u7687\u5927\u5E1D"], "desc": "\u9EC4\u6CB3\u5357\u5CB8\u7684\u8457\u540D\u9053\u89C2\uFF0C\u4FDD\u5B58\u9647\u4E0A\u9053\u6559\u5386\u53F2\u4E0E\u5EFA\u7B51\u6587\u5316\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g080.webp", "type": "\u9053\u6559\u5BAB\u89C2" }, { "name": "\u897F\u5B89\u5927\u6148\u6069\u5BFA", "place": "\u9655\u897F \xB7 \u897F\u5B89", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428", "\u5F25\u52D2\u4F5B"], "desc": "\u4E0E\u7384\u5958\u8BD1\u7ECF\u548C\u5927\u96C1\u5854\u76F8\u8054\u7684\u957F\u5B89\u540D\u5BFA\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g107.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u897F\u5B89\u5E7F\u4EC1\u5BFA", "place": "\u9655\u897F \xB7 \u897F\u5B89", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428"], "desc": "\u897F\u5B89\u57CE\u5899\u65C1\u7684\u85CF\u4F20\u4F5B\u6559\u5BFA\u9662\uFF0C\u5448\u73B0\u591A\u5143\u7684\u4F5B\u6559\u827A\u672F\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g081.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u897F\u5B89\u9752\u9F99\u5BFA", "place": "\u9655\u897F \xB7 \u897F\u5B89", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428"], "desc": "\u4E0E\u5510\u4EE3\u4F5B\u6559\u6587\u5316\u4EA4\u6D41\u76F8\u5173\uFF0C\u53E4\u5BFA\u4E0E\u6A31\u82B1\u666F\u89C2\u5E7F\u4E3A\u4EBA\u77E5\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g082.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u897F\u5B89\u9999\u79EF\u5BFA", "place": "\u9655\u897F \xB7 \u897F\u5B89", "faiths": ["buddhist"], "gods": ["\u963F\u5F25\u9640\u4F5B", "\u89C2\u97F3\u83E9\u8428"], "desc": "\u4E0E\u51C0\u571F\u6587\u5316\u76F8\u5173\u7684\u5173\u4E2D\u53E4\u5239\uFF0C\u53E4\u5854\u8BB0\u5F55\u5C81\u6708\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g083.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u5B9D\u9E21\u6CD5\u95E8\u5BFA", "place": "\u9655\u897F \xB7 \u5B9D\u9E21", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428", "\u5730\u85CF\u83E9\u8428"], "desc": "\u56E0\u4F5B\u6559\u820D\u5229\u6587\u5316\u4E0E\u5386\u53F2\u9057\u5B58\u800C\u95FB\u540D\u7684\u5173\u4E2D\u540D\u5BFA\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g084.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u5468\u81F3\u697C\u89C2\u53F0", "place": "\u9655\u897F \xB7 \u897F\u5B89", "faiths": ["tao"], "gods": ["\u592A\u4E0A\u8001\u541B", "\u5143\u59CB\u5929\u5C0A", "\u7075\u5B9D\u5929\u5C0A"], "desc": "\u79E6\u5CAD\u5317\u9E93\u7684\u9053\u6559\u6587\u5316\u5730\u6807\uFF0C\u4E0E\u8001\u5B50\u6587\u5316\u76F8\u8FDE\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g085.webp", "type": "\u9053\u6559\u5BAB\u89C2" }, { "name": "\u897F\u5B89\u90FD\u57CE\u968D\u5E99", "place": "\u9655\u897F \xB7 \u897F\u5B89", "faiths": ["folk", "tao"], "gods": ["\u57CE\u968D\u7237", "\u8D22\u795E\u7237", "\u6708\u8001"], "desc": "\u897F\u5B89\u53E4\u57CE\u7684\u91CD\u8981\u6C11\u4FD7\u5BAB\u5E99\uFF0C\u8FDE\u63A5\u5173\u4E2D\u57CE\u5E02\u6587\u5316\u4E0E\u4F20\u7EDF\u4FE1\u4FD7\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g086.webp", "type": "\u9053\u6559\u5BAB\u89C2" }, { "name": "\u5929\u6C34\u7389\u6CC9\u89C2", "place": "\u7518\u8083 \xB7 \u5929\u6C34", "faiths": ["tao"], "gods": ["\u7389\u7687\u5927\u5E1D", "\u5143\u59CB\u5929\u5C0A", "\u7075\u5B9D\u5929\u5C0A", "\u592A\u4E0A\u8001\u541B"], "desc": "\u5929\u6C34\u5C71\u9E93\u7684\u8457\u540D\u9053\u89C2\uFF0C\u53E4\u67CF\u4E0E\u9053\u6559\u5EFA\u7B51\u76F8\u6620\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g087.webp", "type": "\u9053\u6559\u5BAB\u89C2" }, { "name": "\u5929\u6C34\u4F0F\u7FB2\u5E99", "place": "\u7518\u8083 \xB7 \u5929\u6C34", "faiths": ["folk"], "gods": ["\u4F0F\u7FB2"], "desc": "\u7EAA\u5FF5\u4E2D\u534E\u4EBA\u6587\u59CB\u7956\u4F0F\u7FB2\u7684\u5E99\u5B87\uFF0C\u516B\u5366\u4E0E\u796D\u7956\u6587\u5316\u5728\u6B64\u5EF6\u7EED\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g088.webp", "type": "\u6C11\u4FD7\u5E99\u5B87" }, { "name": "\u5E73\u51C9\u5D06\u5CD2\u5C71\u592A\u548C\u5BAB", "place": "\u7518\u8083 \xB7 \u5E73\u51C9", "faiths": ["tao"], "gods": ["\u771F\u6B66\u5927\u5E1D", "\u7389\u7687\u5927\u5E1D", "\u592A\u4E0A\u8001\u541B"], "desc": "\u5D06\u5CD2\u5C71\u7684\u91CD\u8981\u5BAB\u89C2\uFF0C\u7FA4\u5CF0\u4E0E\u9053\u6559\u6587\u5316\u5171\u540C\u6784\u6210\u9647\u4E1C\u98CE\u666F\u3002", "vegetarian": false, "paper": false, "img": "/pkgPhoto/images/g089.webp", "type": "\u9053\u6559\u5BAB\u89C2" }, { "name": "\u5F20\u6396\u5927\u4F5B\u5BFA", "place": "\u7518\u8083 \xB7 \u5F20\u6396", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428"], "desc": "\u6CB3\u897F\u8D70\u5ECA\u7684\u8457\u540D\u53E4\u5BFA\uFF0C\u4EE5\u5927\u578B\u5367\u4F5B\u548C\u4E1D\u8DEF\u5386\u53F2\u89C1\u957F\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g090.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }, { "name": "\u6B66\u5A01\u9E20\u6469\u7F57\u4EC0\u5BFA", "place": "\u7518\u8083 \xB7 \u6B66\u5A01", "faiths": ["buddhist"], "gods": ["\u91CA\u8FE6\u725F\u5C3C\u4F5B", "\u89C2\u97F3\u83E9\u8428"], "desc": "\u4E0E\u4F5B\u7ECF\u7FFB\u8BD1\u5BB6\u9E20\u6469\u7F57\u4EC0\u76F8\u5173\u7684\u5386\u53F2\u5BFA\u9662\uFF0C\u627F\u8F7D\u4E1D\u8DEF\u6587\u5316\u8BB0\u5FC6\u3002", "vegetarian": true, "paper": false, "img": "/pkgPhoto/images/g091.webp", "type": "\u4F5B\u6559\u5BFA\u9662" }] }], "deities": { "\u7389\u7687\u5927\u5E1D": { "name": "\u7389\u7687\u5927\u5E1D", "img": "/pkgFlow/images/art/a05.webp", "faiths": ["tao", "folk"], "matters": ["\u5E73\u5B89", "\u4E8B\u4E1A", "\u8D22\u5BCC", "\u5065\u5EB7"], "intro": "\u9053\u6559\u5C0A\u4E3A\u5929\u5EAD\u4E4B\u4E3B\uFF0C\u6C11\u95F4\u4E5F\u89C6\u5176\u7EDF\u5FA1\u8BF8\u795E\u3001\u62A4\u4F51\u82CD\u751F\u3002\u4FE1\u4F17\u591A\u5728\u5E74\u8282\u7948\u5BB6\u5B85\u5E73\u5B89\u3001\u4E8B\u4E1A\u987A\u9042\u3002" }, "\u592A\u4E0A\u8001\u541B": { "name": "\u592A\u4E0A\u8001\u541B", "img": "/pkgFlow/images/art/a06.webp", "faiths": ["tao"], "matters": ["\u5E73\u5B89", "\u5065\u5EB7"], "intro": "\u5373\u8001\u5B50\uFF0C\u88AB\u9053\u6559\u5949\u4E3A\u9053\u5BB6\u59CB\u7956\u4E0E\u4E09\u6E05\u5C0A\u795E\u4E4B\u4E00\uFF0C\u4F20\u8BF4\u8457\u6709\u300A\u9053\u5FB7\u7ECF\u300B\u3002\u4FE1\u4F17\u591A\u7948\u8EAB\u5FC3\u5065\u5EB7\u3001\u5FC3\u5883\u5B89\u5B81\u3002" }, "\u5143\u59CB\u5929\u5C0A": { "name": "\u5143\u59CB\u5929\u5C0A", "img": "/pkgFlow/images/art/a07.webp", "faiths": ["tao"], "matters": ["\u5E73\u5B89", "\u4E8B\u4E1A"], "intro": "\u9053\u6559\u4E09\u6E05\u4E4B\u9996\uFF0C\u8C61\u5F81\u5B87\u5B99\u5F00\u8F9F\u4E0E\u5927\u9053\u672C\u6E90\u3002\u4FE1\u4F17\u5728\u7948\u798F\u6CD5\u4F1A\u4E2D\u591A\u7948\u5E73\u5B89\u3001\u4E8B\u4E1A\u6839\u57FA\u7A33\u56FA\u3002" }, "\u7075\u5B9D\u5929\u5C0A": { "name": "\u7075\u5B9D\u5929\u5C0A", "img": "/pkgFlow/images/art/a08.webp", "faiths": ["tao"], "matters": ["\u5E73\u5B89", "\u5B66\u4E1A"], "intro": "\u9053\u6559\u4E09\u6E05\u4E4B\u4E00\uFF0C\u8F85\u4F50\u5143\u59CB\u5929\u5C0A\u6F14\u8BF4\u9053\u6CD5\u3001\u5EA6\u5316\u4F17\u751F\u3002\u4FE1\u4F17\u5E38\u7948\u5B66\u4E1A\u7CBE\u8FDB\u3001\u5904\u4E8B\u901A\u8FBE\u3002" }, "\u771F\u6B66\u5927\u5E1D": { "name": "\u771F\u6B66\u5927\u5E1D", "img": "/pkgFlow/images/art/a09.webp", "faiths": ["tao"], "matters": ["\u5E73\u5B89", "\u5065\u5EB7", "\u4E8B\u4E1A"], "intro": "\u9053\u6559\u5317\u6781\u7384\u5929\u4E0A\u5E1D\uFF0C\u4F20\u8BF4\u5728\u6B66\u5F53\u5C71\u4FEE\u9053\u6210\u771F\uFF0C\u62A4\u4F51\u5317\u65B9\u4E0E\u4FEE\u884C\u4E4B\u4EBA\u3002\u6C11\u95F4\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u4E0E\u4E8B\u4E1A\u7A33\u8FDB\u3002" }, "\u6587\u660C\u5E1D\u541B": { "name": "\u6587\u660C\u5E1D\u541B", "img": "/pkgFlow/images/art/a10.webp", "faiths": ["tao", "folk"], "matters": ["\u4E8B\u4E1A", "\u5B66\u4E1A"], "intro": "\u9053\u6559\u4E0E\u6C11\u95F4\u5171\u5949\u7684\u6587\u8FD0\u4E4B\u795E\uFF0C\u76F8\u4F20\u4E3B\u638C\u7984\u7C4D\u3001\u62A4\u4F51\u8BFB\u4E66\u4EBA\u3002\u65E7\u65F6\u5B66\u5B50\u8D76\u8003\u524D\u591A\u7948\u5B66\u4E1A\u8FDB\u6B65\u3001\u8003\u8BD5\u987A\u5229\u3002" }, "\u9B41\u661F": { "name": "\u9B41\u661F", "img": "/pkgFlow/images/art/a11.webp", "faiths": ["tao", "folk"], "matters": ["\u5B66\u4E1A", "\u4E8B\u4E1A"], "intro": "\u4E2D\u56FD\u79D1\u4E3E\u6587\u5316\u4E2D\u7684\u6587\u8FD0\u661F\u795E\uFF0C\u4F20\u8BF4\u4E3B\u5BB0\u6587\u7AE0\u5174\u8870\u3002\u65E7\u65F6\u8BFB\u4E66\u4EBA\u62DC\u9B41\u661F\uFF0C\u7948\u6C42\u5B66\u4E1A\u6709\u6210\u3001\u91D1\u699C\u9898\u540D\u3002" }, "\u5415\u6D1E\u5BBE": { "name": "\u5415\u6D1E\u5BBE", "img": "/pkgFlow/images/art/a12.webp", "faiths": ["tao"], "matters": ["\u5E73\u5B89", "\u4E8B\u4E1A", "\u5B66\u4E1A"], "intro": "\u516B\u4ED9\u4E4B\u4E00\uFF0C\u4F20\u8BF4\u5F03\u5112\u4ECE\u9053\u3001\u4E91\u6E38\u6D4E\u4E16\uFF0C\u5E38\u4EE5\u533B\u672F\u4E0E\u4FA0\u4E49\u6276\u52A9\u767E\u59D3\u3002\u6C11\u95F4\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u4E0E\u4E8B\u4E1A\u987A\u9042\u3002" }, "\u8D22\u795E\u7237": { "name": "\u8D22\u795E\u7237", "img": "/pkgFlow/images/art/a13.webp", "faiths": ["tao", "folk"], "matters": ["\u8D22\u5BCC", "\u4E8B\u4E1A"], "intro": "\u6C11\u95F4\u8D22\u795E\u4FE1\u4EF0\u4EE5\u8D75\u516C\u660E\u6700\u4E3A\u5E38\u89C1\uFF0C\u4F20\u8BF4\u5176\u638C\u7BA1\u8D22\u6E90\u3001\u62A4\u4F51\u5546\u8D3E\u3002\u4FE1\u4F17\u591A\u5728\u5F00\u5E02\u3001\u5E74\u8282\u7948\u4E8B\u4E1A\u987A\u5229\u3001\u8D22\u6E90\u7A33\u5F53\u3002" }, "\u6708\u8001": { "name": "\u6708\u8001", "img": "/pkgFlow/images/art/a14.webp", "faiths": ["tao", "folk"], "matters": ["\u7231\u60C5", "\u5E73\u5B89"], "intro": "\u6C11\u95F4\u4F20\u8BF4\u4E2D\u638C\u7BA1\u59FB\u7F18\u7684\u795E\u660E\uFF0C\u76F8\u4F20\u4EE5\u7EA2\u7EF3\u7CFB\u5408\u6709\u7F18\u7537\u5973\u3002\u4FE1\u4F17\u591A\u7948\u7231\u60C5\u987A\u9042\u3001\u826F\u7F18\u65E9\u9047\u3001\u5A5A\u59FB\u548C\u5408\u3002" }, "\u5173\u5723\u5E1D\u541B": { "name": "\u5173\u5723\u5E1D\u541B", "img": "/pkgFlow/images/art/a15.webp", "faiths": ["tao", "folk"], "matters": ["\u4E8B\u4E1A", "\u8D22\u5BCC", "\u5E73\u5B89"], "intro": "\u4E09\u56FD\u540D\u5C06\u5173\u7FBD\uFF0C\u540E\u4E16\u5C0A\u4E3A\u5FE0\u4E49\u5316\u8EAB\uFF0C\u9053\u6559\u5949\u4E3A\u5173\u5723\u5E1D\u541B\u3002\u5546\u8D3E\u4E0E\u4FE1\u4F17\u591A\u7948\u4E8B\u4E1A\u5B88\u4FE1\u3001\u8D22\u8FD0\u7A33\u5F53\u3001\u5BB6\u5B85\u5E73\u5B89\u3002" }, "\u738B\u7075\u5B98": { "name": "\u738B\u7075\u5B98", "img": "/pkgFlow/images/art/a16.webp", "faiths": ["tao"], "matters": ["\u5E73\u5B89", "\u4E8B\u4E1A"], "intro": "\u9053\u6559\u62A4\u6CD5\u5C0A\u795E\uFF0C\u76F8\u4F20\u9547\u5B88\u5BAB\u89C2\u3001\u7EA0\u5BDF\u5584\u6076\u3001\u62A4\u4F51\u4FEE\u884C\u8005\u3002\u4FE1\u4F17\u591A\u7948\u51FA\u5165\u5E73\u5B89\u3001\u4E8B\u4E1A\u987A\u9042\u3001\u90AA\u795F\u4E0D\u4FB5\u3002" }, "\u6597\u59C6\u5143\u541B": { "name": "\u6597\u59C6\u5143\u541B", "img": "/pkgFlow/images/art/a17.webp", "faiths": ["tao"], "matters": ["\u5E73\u5B89", "\u5065\u5EB7"], "intro": "\u9053\u6559\u661F\u6597\u4FE1\u4EF0\u7684\u5C0A\u795E\uFF0C\u76F8\u4F20\u4E3A\u5317\u6597\u4E5D\u661F\u4E4B\u6BCD\uFF0C\u638C\u7BA1\u661F\u8FB0\u8FD0\u8F6C\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u3001\u6D88\u707E\u89E3\u5384\u3002" }, "\u5F20\u5929\u5E08": { "name": "\u5F20\u5929\u5E08", "img": "/pkgFlow/images/art/a18.webp", "faiths": ["tao"], "matters": ["\u5E73\u5B89", "\u4E8B\u4E1A"], "intro": "\u5373\u5F20\u9053\u9675\uFF0C\u9053\u6559\u6B63\u4E00\u9053\u521B\u59CB\u4EBA\uFF0C\u76F8\u4F20\u5728\u9F99\u864E\u5C71\u7ACB\u6559\u4F20\u6CD5\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5BB6\u5B85\u5B89\u5B81\u3001\u4E8B\u4E1A\u987A\u9042\u3002" }, "\u4E18\u5904\u673A": { "name": "\u4E18\u5904\u673A", "img": "/pkgFlow/images/art/a19.webp", "faiths": ["tao"], "matters": ["\u5E73\u5B89", "\u5065\u5EB7", "\u5B66\u4E1A"], "intro": "\u91D1\u5143\u65F6\u671F\u5168\u771F\u9053\u9AD8\u9053\uFF0C\u53F7\u957F\u6625\u771F\u4EBA\uFF0C\u66FE\u8FDC\u8D74\u897F\u57DF\u529D\u6B62\u6740\u4F10\u3002\u4FE1\u4F17\u656C\u5176\u6D4E\u4E16\u4E4B\u5FB7\uFF0C\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u4E0E\u5B66\u4E1A\u7CBE\u8FDB\u3002" }, "\u4E1C\u5CB3\u5927\u5E1D": { "name": "\u4E1C\u5CB3\u5927\u5E1D", "img": "/pkgFlow/images/art/a20.webp", "faiths": ["tao", "folk"], "matters": ["\u5E73\u5B89", "\u5065\u5EB7"], "intro": "\u6CF0\u5C71\u795E\uFF0C\u53E4\u79F0\u4E1C\u5CB3\u5927\u5E1D\uFF0C\u76F8\u4F20\u638C\u7BA1\u751F\u6B7B\u5BFF\u592D\u4E0E\u4EBA\u95F4\u5584\u6076\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u3001\u5BB6\u5B85\u5B89\u5B81\u3002" }, "\u91CA\u8FE6\u725F\u5C3C\u4F5B": { "name": "\u91CA\u8FE6\u725F\u5C3C\u4F5B", "img": "/pkgFlow/images/art/a01.webp", "faiths": ["buddhist"], "matters": ["\u5E73\u5B89", "\u5065\u5EB7", "\u5B66\u4E1A"], "intro": "\u4F5B\u6559\u521B\u59CB\u4EBA\u91CA\u8FE6\u725F\u5C3C\uFF0C\u53E4\u5370\u5EA6\u8FE6\u6BD7\u7F57\u536B\u56FD\u592A\u5B50\uFF0C\u89C9\u609F\u540E\u521B\u7ACB\u4F5B\u6559\u3001\u8BF4\u6CD5\u5EA6\u4F17\u3002\u4FE1\u4F17\u656C\u5176\u667A\u6167\u4E0E\u6148\u60B2\uFF0C\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u3001\u5B66\u4E1A\u660E\u8FBE\u3002" }, "\u963F\u5F25\u9640\u4F5B": { "name": "\u963F\u5F25\u9640\u4F5B", "img": "/pkgFlow/images/art/a21.webp", "faiths": ["buddhist"], "matters": ["\u5E73\u5B89", "\u5065\u5EB7"], "intro": "\u51C0\u571F\u5B97\u4FE1\u4EF0\u7684\u6838\u5FC3\u4F5B\uFF0C\u4F20\u8BF4\u8FC7\u53BB\u4E16\u4E3A\u6CD5\u85CF\u6BD4\u4E18\uFF0C\u53D1\u56DB\u5341\u516B\u613F\u5EFA\u7ACB\u897F\u65B9\u51C0\u571F\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u3001\u4E34\u7EC8\u5B89\u8BE6\u3002" }, "\u836F\u5E08\u4F5B": { "name": "\u836F\u5E08\u4F5B", "img": "/pkgFlow/images/art/a22.webp", "faiths": ["buddhist"], "matters": ["\u5065\u5EB7", "\u5E73\u5B89"], "intro": "\u4F5B\u6559\u4E1C\u65B9\u51C0\u7409\u7483\u4E16\u754C\u4E4B\u4F5B\uFF0C\u4F20\u8BF4\u53D1\u5341\u4E8C\u5927\u613F\uFF0C\u6551\u5EA6\u4F17\u751F\u8EAB\u5FC3\u75BE\u82E6\u3002\u4FE1\u4F17\u591A\u7948\u5065\u5EB7\u3001\u5E73\u5B89\uFF0C\u4E5F\u63D0\u9192\u60A3\u75C5\u53CA\u65F6\u5C31\u533B\u3002" }, "\u5F25\u52D2\u4F5B": { "name": "\u5F25\u52D2\u4F5B", "img": "/pkgFlow/images/art/a23.webp", "faiths": ["buddhist"], "matters": ["\u5E73\u5B89", "\u8D22\u5BCC"], "intro": "\u4F5B\u6559\u4E2D\u7684\u672A\u6765\u4F5B\uFF0C\u4F20\u8BF4\u7EE7\u91CA\u8FE6\u725F\u5C3C\u4E4B\u540E\u4E0B\u751F\u6210\u4F5B\u3001\u9F99\u534E\u4E09\u4F1A\u8BF4\u6CD5\u5EA6\u4F17\u3002\u6C11\u95F4\u4E5F\u89C6\u5176\u4E3A\u5BBD\u548C\u6B22\u559C\u7684\u8C61\u5F81\uFF0C\u7948\u5E73\u5B89\u987A\u9042\u3002" }, "\u89C2\u97F3\u83E9\u8428": { "name": "\u89C2\u97F3\u83E9\u8428", "img": "/pkgFlow/images/art/a02.webp", "faiths": ["buddhist", "folk"], "matters": ["\u5E73\u5B89", "\u5065\u5EB7", "\u7231\u60C5"], "intro": "\u4F5B\u6559\u56DB\u5927\u83E9\u8428\u4E4B\u4E00\uFF0C\u4F20\u8BF4\u95FB\u58F0\u6551\u82E6\u3001\u5BFB\u58F0\u6551\u96BE\uFF0C\u4EE5\u6148\u60B2\u5E7F\u5EA6\u4F17\u751F\u3002\u6C11\u95F4\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u3001\u59FB\u7F18\u548C\u5408\u4E0E\u5BB6\u5EAD\u987A\u9042\u3002" }, "\u6587\u6B8A\u83E9\u8428": { "name": "\u6587\u6B8A\u83E9\u8428", "img": "/pkgFlow/images/art/a24.webp", "faiths": ["buddhist"], "matters": ["\u5B66\u4E1A", "\u4E8B\u4E1A", "\u5E73\u5B89"], "intro": "\u4F5B\u6559\u56DB\u5927\u83E9\u8428\u4E4B\u4E00\uFF0C\u8C61\u5F81\u822C\u82E5\u667A\u6167\uFF0C\u4F20\u8BF4\u5E38\u4F4F\u4E94\u53F0\u5C71\u8BF4\u6CD5\u3002\u4FE1\u4F17\u591A\u7948\u5B66\u4E1A\u8FDB\u6B65\u3001\u8003\u8BD5\u987A\u5229\u3001\u4E8B\u4E1A\u660E\u8FBE\u3002" }, "\u666E\u8D24\u83E9\u8428": { "name": "\u666E\u8D24\u83E9\u8428", "img": "/pkgFlow/images/art/a25.webp", "faiths": ["buddhist"], "matters": ["\u4E8B\u4E1A", "\u5E73\u5B89"], "intro": "\u4F5B\u6559\u56DB\u5927\u83E9\u8428\u4E4B\u4E00\uFF0C\u4EE5\u5341\u5927\u884C\u613F\u8457\u79F0\uFF0C\u8C61\u5F81\u5B9E\u8DF5\u4E0E\u884C\u52A8\u3002\u4FE1\u4F17\u591A\u7948\u4E8B\u4E1A\u987A\u9042\u3001\u884C\u613F\u6709\u6210\u3001\u5E73\u5B89\u5409\u7965\u3002" }, "\u5730\u85CF\u83E9\u8428": { "name": "\u5730\u85CF\u83E9\u8428", "img": "/pkgFlow/images/art/a04.webp", "faiths": ["buddhist"], "matters": ["\u5E73\u5B89", "\u5065\u5EB7"], "intro": "\u4F5B\u6559\u56DB\u5927\u83E9\u8428\u4E4B\u4E00\uFF0C\u56E0\u201C\u5730\u72F1\u4E0D\u7A7A\uFF0C\u8A93\u4E0D\u6210\u4F5B\u201D\u7684\u5927\u613F\u8457\u79F0\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u3001\u5148\u4EBA\u5B89\u606F\u4E0E\u5BB6\u5B85\u5B89\u5B81\u3002" }, "\u97E6\u9A6E\u83E9\u8428": { "name": "\u97E6\u9A6E\u83E9\u8428", "img": "/pkgFlow/images/art/a03.webp", "faiths": ["buddhist"], "matters": ["\u5E73\u5B89", "\u4E8B\u4E1A"], "intro": "\u4F5B\u6559\u62A4\u6CD5\u795E\uFF0C\u4F20\u8BF4\u53D1\u613F\u62A4\u6301\u4F5B\u6CD5\u3001\u5B88\u62A4\u4FEE\u884C\u4E4B\u4EBA\u3002\u4FE1\u4F17\u591A\u7948\u51FA\u5165\u5E73\u5B89\u3001\u4E8B\u4E1A\u987A\u9042\u3001\u90AA\u969C\u8FDC\u79BB\u3002" }, "\u516D\u7956\u6167\u80FD": { "name": "\u516D\u7956\u6167\u80FD", "img": "/pkgFlow/images/art/a26.webp", "faiths": ["buddhist"], "matters": ["\u5E73\u5B89", "\u5B66\u4E1A"], "intro": "\u5510\u4EE3\u7985\u5B97\u516D\u7956\uFF0C\u5F97\u4E94\u7956\u5F18\u5FCD\u4F20\u6CD5\uFF0C\u4E3B\u5F20\u660E\u5FC3\u89C1\u6027\u3001\u987F\u609F\u6210\u4F5B\u3002\u4FE1\u4F17\u656C\u5176\u667A\u6167\uFF0C\u7948\u5E73\u5B89\u3001\u5B66\u4E1A\u5F00\u609F\u3001\u5FC3\u5883\u5B89\u5B9A\u3002" }, "\u6E05\u6C34\u7956\u5E08": { "name": "\u6E05\u6C34\u7956\u5E08", "img": "/pkgFlow/images/art/a27.webp", "faiths": ["buddhist", "folk"], "matters": ["\u5E73\u5B89", "\u5065\u5EB7"], "intro": "\u5B8B\u4EE3\u798F\u5EFA\u5B89\u6EAA\u9AD8\u50E7\uFF0C\u6CD5\u53F7\u666E\u8DB3\uFF0C\u4E00\u751F\u884C\u533B\u6D4E\u4E16\u3001\u7948\u96E8\u6551\u707E\uFF0C\u88AB\u5C0A\u4E3A\u6E05\u6C34\u7956\u5E08\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u3001\u5BB6\u5B85\u987A\u9042\u3002" }, "\u4E09\u5E73\u7956\u5E08": { "name": "\u4E09\u5E73\u7956\u5E08", "img": "/pkgFlow/images/art/a28.webp", "faiths": ["buddhist", "folk"], "matters": ["\u5E73\u5B89", "\u5065\u5EB7"], "intro": "\u5510\u4EE3\u798F\u5EFA\u6F33\u5DDE\u9AD8\u50E7\u4E49\u4E2D\u7985\u5E08\uFF0C\u4F4F\u6301\u4E09\u5E73\u5BFA\u3001\u5F18\u6CD5\u5229\u751F\uFF0C\u88AB\u5C0A\u4E3A\u4E09\u5E73\u7956\u5E08\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u3001\u51FA\u884C\u987A\u9042\u3002" }, "\u5988\u7956": { "name": "\u5988\u7956", "img": "/pkgFlow/images/art/a29.webp", "faiths": ["folk", "tao"], "matters": ["\u5E73\u5B89", "\u5065\u5EB7"], "intro": "\u5B8B\u4EE3\u798F\u5EFA\u8386\u7530\u4EBA\u6797\u9ED8\uFF0C\u4F20\u8BF4\u901A\u6653\u5929\u6587\u3001\u5E38\u6551\u52A9\u6D77\u96BE\uFF0C\u540E\u88AB\u5C0A\u4E3A\u6D77\u4E0A\u5B88\u62A4\u795E\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u3001\u51FA\u884C\u4E0E\u822A\u6D77\u987A\u9042\u3002" }, "\u5B89\u6D4E\u5723\u738B": { "name": "\u5B89\u6D4E\u5723\u738B", "img": "/pkgFlow/images/art/a30.webp", "faiths": ["folk"], "matters": ["\u5E73\u5B89", "\u5065\u5EB7", "\u4E8B\u4E1A"], "intro": "\u6F6E\u5DDE\u9752\u9F99\u53E4\u5E99\u4F9B\u5949\u7684\u5730\u65B9\u5B88\u62A4\u795E\uFF0C\u4FE1\u4FD7\u6E90\u4E8E\u5BF9\u5FE0\u4E49\u5148\u8D24\u7684\u7EAA\u5FF5\u3002\u6F6E\u6C55\u6C11\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u3001\u4E8B\u4E1A\u987A\u9042\u3002" }, "\u57CE\u968D\u7237": { "name": "\u57CE\u968D\u7237", "img": "/pkgFlow/images/art/a31.webp", "faiths": ["folk", "tao"], "matters": ["\u5E73\u5B89", "\u4E8B\u4E1A", "\u8D22\u5BCC"], "intro": "\u4E2D\u56FD\u4F20\u7EDF\u57CE\u5E02\u5B88\u62A4\u795E\uFF0C\u76F8\u4F20\u638C\u7BA1\u4E00\u65B9\u5584\u6076\u3001\u62A4\u4F51\u57CE\u6C60\u767E\u59D3\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5BB6\u5B85\u5B89\u5B81\u3001\u4E8B\u4E1A\u987A\u9042\u3002" }, "\u571F\u5730\u516C": { "name": "\u571F\u5730\u516C", "img": "/pkgFlow/images/art/a32.webp", "faiths": ["folk", "tao"], "matters": ["\u5E73\u5B89", "\u8D22\u5BCC"], "intro": "\u53C8\u79F0\u798F\u5FB7\u6B63\u795E\uFF0C\u6E90\u4E8E\u53E4\u4EE3\u5BF9\u571F\u5730\u7684\u656C\u7940\uFF0C\u88AB\u89C6\u4E3A\u6700\u4EB2\u8FD1\u7684\u5730\u65B9\u5B88\u62A4\u795E\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5BB6\u5B85\u548C\u987A\u3001\u8D22\u6E90\u7A33\u5F53\u3002" }, "\u4E09\u5C71\u56FD\u738B": { "name": "\u4E09\u5C71\u56FD\u738B", "img": "/pkgFlow/images/art/a33.webp", "faiths": ["folk"], "matters": ["\u5E73\u5B89", "\u4E8B\u4E1A"], "intro": "\u7CA4\u4E1C\u6F6E\u6C55\u5730\u533A\u7684\u5B88\u62A4\u4FE1\u4EF0\uFF0C\u5949\u5DFE\u5C71\u3001\u660E\u5C71\u3001\u72EC\u5C71\u4E09\u5C71\u4E4B\u795E\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u3001\u4E8B\u4E1A\u987A\u9042\u3002" }, "\u4FDD\u751F\u5927\u5E1D": { "name": "\u4FDD\u751F\u5927\u5E1D", "img": "/pkgFlow/images/art/a34.webp", "faiths": ["folk", "tao"], "matters": ["\u5065\u5EB7", "\u5E73\u5B89"], "intro": "\u5B8B\u4EE3\u95FD\u5357\u540D\u533B\u5434\u5932\uFF0C\u7CBE\u4E8E\u533B\u672F\u3001\u60AC\u58F6\u6D4E\u4E16\uFF0C\u88AB\u5C0A\u4E3A\u4FDD\u751F\u5927\u5E1D\u3002\u4FE1\u4F17\u591A\u7948\u5065\u5EB7\u3001\u5E73\u5B89\uFF0C\u4E5F\u63D0\u9192\u60A3\u75C5\u53CA\u65F6\u5C31\u533B\u3002" }, "\u5E7F\u6CFD\u5C0A\u738B": { "name": "\u5E7F\u6CFD\u5C0A\u738B", "img": "/pkgFlow/images/art/a35.webp", "faiths": ["folk"], "matters": ["\u5E73\u5B89", "\u4E8B\u4E1A"], "intro": "\u95FD\u5357\u51E4\u5C71\u5BFA\u4F9B\u5949\u7684\u5B88\u62A4\u795E\uFF0C\u76F8\u4F20\u4E3A\u5510\u4EE3\u5B5D\u5B50\u90ED\u5FE0\u798F\uFF0C\u7267\u7AE5\u6210\u795E\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u4E8B\u4E1A\u987A\u9042\u3001\u5BB6\u5B85\u5B89\u5B81\u3002" }, "\u9648\u9756\u59D1": { "name": "\u9648\u9756\u59D1", "img": "/pkgFlow/images/art/a36.webp", "faiths": ["folk", "tao"], "matters": ["\u5065\u5EB7", "\u5E73\u5B89"], "intro": "\u5510\u4EE3\u798F\u5EFA\u4EBA\uFF0C\u4F20\u8BF4\u5B66\u6CD5\u884C\u9053\u3001\u62A4\u4F51\u5987\u5E7C\uFF0C\u88AB\u5C0A\u4E3A\u4E34\u6C34\u592B\u4EBA\u3002\u4FE1\u4F17\u591A\u7948\u5065\u5EB7\u3001\u5E73\u5B89\u3001\u6BCD\u5A74\u987A\u9042\u3002" }, "\u6CE8\u751F\u5A18\u5A18": { "name": "\u6CE8\u751F\u5A18\u5A18", "img": "/pkgFlow/images/art/a37.webp", "faiths": ["folk"], "matters": ["\u5E73\u5B89", "\u5065\u5EB7", "\u7231\u60C5"], "intro": "\u6C11\u95F4\u4FE1\u4EF0\u4E2D\u638C\u7BA1\u5B50\u55E3\u4E0E\u751F\u80B2\u7684\u5973\u795E\uFF0C\u5E38\u89C1\u4E8E\u95FD\u53F0\u5730\u533A\u3002\u4FE1\u4F17\u591A\u7948\u5065\u5EB7\u3001\u5E73\u5B89\u3001\u5BB6\u5EAD\u548C\u987A\u3001\u5B50\u55E3\u7EF5\u5EF6\u3002" }, "\u864E\u7237": { "name": "\u864E\u7237", "img": "/pkgFlow/images/art/a38.webp", "faiths": ["folk"], "matters": ["\u5E73\u5B89", "\u5065\u5EB7"], "intro": "\u95FD\u53F0\u6C11\u95F4\u4FE1\u4EF0\u4E2D\u7684\u864E\u5F62\u5B88\u62A4\u795E\uFF0C\u76F8\u4F20\u80FD\u9547\u5B88\u5E99\u95E8\u3001\u62A4\u4F51\u5B69\u7AE5\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u3001\u5BB6\u5B85\u5B89\u5B81\u3002" }, "\u5357\u5CB3\u5723\u5E1D": { "name": "\u5357\u5CB3\u5723\u5E1D", "img": "/pkgFlow/images/art/a39.webp", "faiths": ["folk", "tao"], "matters": ["\u5E73\u5B89", "\u4E8B\u4E1A", "\u5065\u5EB7"], "intro": "\u5357\u5CB3\u8861\u5C71\u7684\u5C71\u795E\uFF0C\u53E4\u79F0\u5357\u5CB3\u5927\u5E1D\uFF0C\u5386\u4EE3\u53D7\u671D\u5EF7\u796D\u7940\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u3001\u4E8B\u4E1A\u987A\u9042\u3002" }, "\u795D\u878D": { "name": "\u795D\u878D", "img": "/pkgFlow/images/art/a40.webp", "faiths": ["folk"], "matters": ["\u5E73\u5B89", "\u4E8B\u4E1A"], "intro": "\u4E2D\u56FD\u4E0A\u53E4\u795E\u8BDD\u4E2D\u7684\u706B\u795E\uFF0C\u76F8\u4F20\u6559\u6C11\u4F7F\u7528\u706B\u79CD\u3001\u638C\u7BA1\u5357\u65B9\u3002\u6C11\u95F4\u656C\u5176\u4E3A\u5149\u660E\u4E0E\u6E29\u6696\u4E4B\u6E90\uFF0C\u7948\u5E73\u5B89\u3001\u4E8B\u4E1A\u987A\u9042\u3002" }, "\u674E\u51B0": { "name": "\u674E\u51B0", "img": "/pkgFlow/images/art/a41.webp", "faiths": ["folk"], "matters": ["\u5E73\u5B89", "\u4E8B\u4E1A"], "intro": "\u6218\u56FD\u65F6\u671F\u79E6\u56FD\u8700\u90E1\u592A\u5B88\uFF0C\u4E3B\u6301\u4FEE\u5EFA\u90FD\u6C5F\u5830\uFF0C\u4F7F\u6210\u90FD\u5E73\u539F\u6210\u4E3A\u5929\u5E9C\u4E4B\u56FD\u3002\u540E\u4E16\u5728\u4E8C\u738B\u5E99\u7EAA\u5FF5\u4ED6\uFF0C\u7948\u5E73\u5B89\u3001\u4E8B\u4E1A\u987A\u9042\u3001\u6C34\u5229\u5B89\u6F9C\u3002" }, "\u4F0F\u7FB2": { "name": "\u4F0F\u7FB2", "img": "/pkgFlow/images/art/a42.webp", "faiths": ["folk"], "matters": ["\u5E73\u5B89", "\u5B66\u4E1A"], "intro": "\u4E2D\u56FD\u4E0A\u53E4\u795E\u8BDD\u4E2D\u7684\u6587\u5316\u59CB\u7956\uFF0C\u76F8\u4F20\u521B\u516B\u5366\u3001\u7ED3\u7F51\u7F5F\u3001\u6559\u6C11\u6E14\u730E\u3002\u4FE1\u4F17\u656C\u5176\u5F00\u521B\u6587\u660E\u4E4B\u529F\uFF0C\u7948\u5E73\u5B89\u3001\u5B66\u4E1A\u667A\u6167\u3001\u5BB6\u5B85\u548C\u987A\u3002" } }, "offerings": { "\u6F6E\u6C55": [{ "n": "\u5E73\u5B89\u82F9\u679C", "k": "\u6C34\u679C", "lv": 1, "d": "\u5E73\u5E73\u5B89\u5B89\uFF0C\u987A\u987A\u5F53\u5F53", "meat": false }, { "n": "\u5927\u5409\u67D1\u6A58", "k": "\u6C34\u679C", "lv": 1, "d": "\u5927\u5409\u5927\u5229\uFF0C\u597D\u4E8B\u53D1\u751F", "meat": false }, { "n": "\u6E05\u9999\u8317\u8336", "k": "\u996E\u6599", "lv": 1, "d": "\u4E00\u76CF\u6E05\u8336\uFF0C\u4E00\u5FF5\u5FC3\u8BDA", "meat": false }, { "n": "\u5C71\u6CC9\u51C0\u6C34", "k": "\u996E\u6599", "lv": 1, "d": "\u6E05\u6E05\u51C0\u51C0\uFF0C\u5FC3\u610F\u7EAF\u7CB9", "meat": false }, { "n": "\u65F6\u4EE4\u7D20\u83DC", "k": "\u4F9B\u83DC", "lv": 1, "d": "\u5E94\u65F6\u800C\u98DF\uFF0C\u81EA\u7136\u6B22\u559C", "meat": false }, { "n": "\u9C9C\u82B1\u4E00\u675F", "k": "\u9C9C\u82B1", "lv": 1, "d": "\u82B1\u5F00\u89C1\u559C\uFF0C\u5FC3\u751F\u7F8E\u597D", "meat": false }, { "n": "\u7EA2\u6843\u7CBF", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 2, "d": "\u4E00\u4EFD\u5730\u9053\u7684\u5BB6\u4E61\u5FC3\u610F", "meat": false }, { "n": "\u5982\u610F\u9999\u8549", "k": "\u6C34\u679C", "lv": 2, "d": "\u628A\u65E5\u5E38\u7684\u751C\uFF0C\u5206\u4EAB\u7ED9\u660E\u5929", "meat": false }, { "n": "\u798F\u6C14\u53D1\u7CD5", "k": "\u70B9\u5FC3", "lv": 3, "d": "\u6B65\u6B65\u9AD8\u5347\uFF0C\u798F\u6C14\u6EE1\u6EE1", "meat": false }, { "n": "\u56E2\u5706\u8461\u8404", "k": "\u6C34\u679C", "lv": 3, "d": "\u4E00\u4E32\u751C\u871C\uFF0C\u4E00\u4EFD\u56E2\u5706", "meat": false }, { "n": "\u6E05\u751C\u8C46\u4E73", "k": "\u996E\u6599", "lv": 3, "d": "\u6E29\u67D4\u65E5\u5E38\uFF0C\u4E5F\u6709\u597D\u5FC3\u610F", "meat": false }, { "n": "\u5409\u7965\u83E0\u841D", "k": "\u6C34\u679C", "lv": 4, "d": "\u91D1\u9EC4\u9C9C\u679C\uFF0C\u559C\u6C14\u6EE1\u6EE1", "meat": false }, { "n": "\u6E05\u9999\u83B2\u82B1", "k": "\u9C9C\u82B1", "lv": 4, "d": "\u4E00\u5FF5\u6E05\u51C0\uFF0C\u82B1\u5F00\u89C1\u559C", "meat": false }, { "n": "\u516B\u5B9D\u7D20\u658B", "k": "\u4F9B\u83DC", "lv": 4, "d": "\u7F24\u7EB7\u7D20\u98DF\uFF0C\u6734\u7D20\u4E30\u76DB", "meat": false }, { "n": "\u957F\u4E50\u5BFF\u6843", "k": "\u70B9\u5FC3", "lv": 5, "d": "\u613F\u957F\u8F88\u5B89\u5EB7\uFF0C\u5C81\u6708\u6E29\u67D4", "meat": false }, { "n": "\u5FC3\u610F\u871C\u6843", "k": "\u6C34\u679C", "lv": 5, "d": "\u6843\u9999\u5FAE\u751C\uFF0C\u751F\u6D3B\u53EF\u7231", "meat": false }, { "n": "\u6E05\u751C\u6930\u5B50", "k": "\u996E\u6599", "lv": 5, "d": "\u6E05\u6DA6\u4E00\u590F\uFF0C\u8F7B\u8F7B\u95EE\u5B89", "meat": false }, { "n": "\u77F3\u69B4\u6EE1\u613F", "k": "\u6C34\u679C", "lv": 6, "d": "\u7C7D\u7C7D\u76F8\u8FDE\uFF0C\u5BB6\u4EBA\u5E38\u4F34", "meat": false }, { "n": "\u9165\u9999\u83B2\u84C9\u997C", "k": "\u70B9\u5FC3", "lv": 6, "d": "\u4E00\u53E3\u7EF5\u751C\uFF0C\u60E6\u5FF5\u5F88\u8FD1", "meat": false }, { "n": "\u6E05\u6DA6\u767E\u5408", "k": "\u9C9C\u82B1", "lv": 6, "d": "\u82B1\u9999\u6E05\u6D45\uFF0C\u767E\u4E8B\u548C\u5408", "meat": false }, { "n": "\u6E05\u9999\u68A8\u679C", "k": "\u6C34\u679C", "lv": 7, "d": "\u5F53\u4EE4\u9C9C\u679C\uFF0C\u7B80\u7B80\u5355\u5355", "meat": false }, { "n": "\u6E05\u7092\u83B2\u85D5", "k": "\u4F9B\u83DC", "lv": 7, "d": "\u5FC3\u610F\u76F8\u8FDE\uFF0C\u6E05\u6E05\u723D\u723D", "meat": false }, { "n": "\u6E05\u65B0\u9752\u56E2", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 7, "d": "\u8282\u6C14\u7684\u6ECB\u5473\uFF0C\u5BB6\u4E61\u7684\u5FF5\u60F3", "meat": false }, { "n": "\u67FF\u4E8B\u5982\u610F", "k": "\u6C34\u679C", "lv": 8, "d": "\u628A\u4E00\u9897\u5C0F\u5C0F\u7684\u5982\u610F\u653E\u5728\u5FC3\u4E0A", "meat": false }, { "n": "\u6842\u82B1\u7C73\u7CD5", "k": "\u70B9\u5FC3", "lv": 8, "d": "\u6842\u9999\u8F7B\u8F7B\uFF0C\u597D\u4E8B\u6E10\u8FD1", "meat": false }, { "n": "\u96C5\u81F4\u5170\u82B1", "k": "\u9C9C\u82B1", "lv": 8, "d": "\u6E05\u96C5\u76F8\u4F34\uFF0C\u4E0D\u8D1F\u4ECA\u65E5", "meat": false }, { "n": "\u7EA2\u5FC3\u706B\u9F99\u679C", "k": "\u6C34\u679C", "lv": 9, "d": "\u4E00\u4EFD\u9C9C\u4EAE\uFF0C\u7167\u89C1\u597D\u5FC3\u60C5", "meat": false }, { "n": "\u798F\u5706\u6C64\u5706", "k": "\u70B9\u5FC3", "lv": 9, "d": "\u56E2\u56E2\u5706\u5706\uFF0C\u65E5\u65E5\u548C\u7F8E", "meat": false }, { "n": "\u9C9C\u69A8\u6A59\u6C41", "k": "\u996E\u6599", "lv": 9, "d": "\u65E5\u5E38\u9C9C\u751C\uFF0C\u4E5F\u503C\u5F97\u73CD\u60DC", "meat": false }, { "n": "\u5364\u9E45", "k": "\u8089\u98DF", "lv": 9, "d": "\u62DC\u8001\u7237\u4E09\u7272 \xB7 \u5364\u9999\u4E3B\u4F9B", "meat": true }, { "n": "\u56DB\u5B63\u7D20\u679C\u7BEE", "k": "\u7EC4\u5408", "lv": 10, "d": "\u56DB\u65F6\u6709\u5E8F\uFF0C\u5C81\u5C81\u6709\u798F", "meat": false }, { "n": "\u5409\u7965\u83CA\u82B1", "k": "\u9C9C\u82B1", "lv": 10, "d": "\u6E05\u9999\u6DE1\u96C5\uFF0C\u5BC4\u4E00\u4EFD\u60E6\u5FF5", "meat": false }, { "n": "\u6E05\u9999\u9999\u83C7", "k": "\u4F9B\u83DC", "lv": 10, "d": "\u5C71\u95F4\u597D\u98DF\uFF0C\u8D28\u6734\u5FC3\u610F", "meat": false }, { "n": "\u732A\u8089", "k": "\u8089\u98DF", "lv": 10, "d": "\u4E09\u7272\u4E4B\u732A\u8089 \xB7 \u6574\u5757\u712F\u719F", "meat": true }, { "n": "\u6842\u5706\u7EA2\u67A3", "k": "\u6C34\u679C", "lv": 11, "d": "\u613F\u751F\u6D3B\u5706\u6EE1\uFF0C\u65E5\u65E5\u6709\u5149", "meat": false }, { "n": "\u4E00\u76CF\u6842\u82B1\u8336", "k": "\u996E\u6599", "lv": 11, "d": "\u82B1\u9999\u5165\u8336\uFF0C\u5FC3\u6162\u4E0B\u6765", "meat": false }, { "n": "\u7EF5\u751C\u828B\u5934\u7CBF", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 11, "d": "\u8F6F\u7CEF\u4E61\u5473\uFF0C\u8BB0\u5F97\u56DE\u5BB6", "meat": false }, { "n": "\u9C7C", "k": "\u8089\u98DF", "lv": 11, "d": "\u4E09\u7272\u4E4B\u9C7C \xB7 \u5E74\u5E74\u6709\u4F59", "meat": true }, { "n": "\u7F24\u7EB7\u4E94\u8272\u679C", "k": "\u7EC4\u5408", "lv": 12, "d": "\u4E94\u8272\u9C9C\u679C\uFF0C\u4E00\u4EFD\u8BA4\u771F", "meat": false }, { "n": "\u6E05\u7096\u767D\u679C", "k": "\u4F9B\u83DC", "lv": 12, "d": "\u6696\u6696\u4E00\u76C5\uFF0C\u5FC3\u610F\u71A8\u5E16", "meat": false }, { "n": "\u7EE3\u7403\u82B1\u7BEE", "k": "\u9C9C\u82B1", "lv": 12, "d": "\u56E2\u56E2\u82B1\u7C07\uFF0C\u6E29\u67D4\u795D\u798F", "meat": false }, { "n": "\u624B\u4F5C\u798F\u5B57\u997C", "k": "\u70B9\u5FC3", "lv": 13, "d": "\u4E00\u7B14\u4E00\u753B\uFF0C\u90FD\u662F\u597D\u5BD3\u610F", "meat": false }, { "n": "\u6E05\u65B0\u67E0\u6AAC\u6C34", "k": "\u996E\u6599", "lv": 13, "d": "\u6E05\u65B0\u4E00\u523B\uFF0C\u5FC3\u60C5\u660E\u4EAE", "meat": false }, { "n": "\u65F6\u4EE4\u9C9C\u679C\u62FC\u76D8", "k": "\u7EC4\u5408", "lv": 14, "d": "\u5E94\u5B63\u9C9C\u679C\uFF0C\u5FC3\u610F\u6EE1\u76D8", "meat": false }, { "n": "\u7EA2\u67A3\u94F6\u8033\u7FB9", "k": "\u4F9B\u83DC", "lv": 14, "d": "\u7EC6\u5FC3\u6162\u7096\uFF0C\u6E29\u67D4\u76F8\u4F34", "meat": false }, { "n": "\u91D1\u6854\u6EE1\u679D", "k": "\u6C34\u679C", "lv": 15, "d": "\u91D1\u6854\u5C0F\u5C0F\uFF0C\u795D\u798F\u6EE1\u6EE1", "meat": false }, { "n": "\u9999\u751C\u9165\u7CD6", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 15, "d": "\u8F7B\u751C\u4E00\u53E3\uFF0C\u60F3\u8D77\u5BB6\u4E61", "meat": false }, { "n": "\u82B1\u679C\u540C\u5FC3\u793C", "k": "\u7EC4\u5408", "lv": 16, "d": "\u9C9C\u82B1\u4E0E\u65F6\u679C\uFF0C\u628A\u60E6\u5FF5\u88C5\u597D", "meat": false }, { "n": "\u6E05\u751C\u83B2\u5B50\u7FB9", "k": "\u4F9B\u83DC", "lv": 16, "d": "\u6E05\u751C\u7EC6\u817B\uFF0C\u5FC3\u610F\u7EF5\u957F", "meat": false }, { "n": "\u4E91\u96FE\u4E4C\u9F99", "k": "\u996E\u6599", "lv": 17, "d": "\u5C71\u95F4\u8336\u9999\uFF0C\u4E00\u76CF\u95EE\u5019", "meat": false }, { "n": "\u559C\u4E50\u9165\u70B9\u76D2", "k": "\u70B9\u5FC3", "lv": 17, "d": "\u516D\u5473\u70B9\u5FC3\uFF0C\u5206\u4EAB\u5C0F\u5C0F\u6B22\u559C", "meat": false }, { "n": "\u56DB\u65F6\u767E\u82B1\u4F9B", "k": "\u9C9C\u82B1", "lv": 18, "d": "\u56DB\u65F6\u6709\u82B1\uFF0C\u5904\u5904\u6709\u5FF5", "meat": false }, { "n": "\u4E30\u76DB\u7D20\u658B\u793C", "k": "\u7EC4\u5408", "lv": 18, "d": "\u6E05\u4F9B\u4E3A\u793C\uFF0C\u4E0D\u5728\u8D35\u91CD", "meat": false }, { "n": "\u5BB6\u4E61\u98CE\u5473\u793C", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 19, "d": "\u628A\u4E61\u97F3\u4E61\u5473\uFF0C\u8BA4\u771F\u88C5\u8FDB\u5FC3\u610F", "meat": false }, { "n": "\u6EE1\u613F\u7D20\u679C\u793C", "k": "\u7EC4\u5408", "lv": 20, "d": "\u4E30\u76DB\u662F\u4EEA\u5F0F\uFF0C\u771F\u5FC3\u624D\u73CD\u8D35", "meat": false }], "\u95FD\u5357": [{ "n": "\u5E73\u5B89\u82F9\u679C", "k": "\u6C34\u679C", "lv": 1, "d": "\u5E73\u5E73\u5B89\u5B89\uFF0C\u987A\u987A\u5F53\u5F53", "meat": false }, { "n": "\u5927\u5409\u67D1\u6A58", "k": "\u6C34\u679C", "lv": 1, "d": "\u5927\u5409\u5927\u5229\uFF0C\u597D\u4E8B\u53D1\u751F", "meat": false }, { "n": "\u6E05\u9999\u8317\u8336", "k": "\u996E\u6599", "lv": 1, "d": "\u4E00\u76CF\u6E05\u8336\uFF0C\u4E00\u5FF5\u5FC3\u8BDA", "meat": false }, { "n": "\u5C71\u6CC9\u51C0\u6C34", "k": "\u996E\u6599", "lv": 1, "d": "\u6E05\u6E05\u51C0\u51C0\uFF0C\u5FC3\u610F\u7EAF\u7CB9", "meat": false }, { "n": "\u65F6\u4EE4\u7D20\u83DC", "k": "\u4F9B\u83DC", "lv": 1, "d": "\u5E94\u65F6\u800C\u98DF\uFF0C\u81EA\u7136\u6B22\u559C", "meat": false }, { "n": "\u9C9C\u82B1\u4E00\u675F", "k": "\u9C9C\u82B1", "lv": 1, "d": "\u82B1\u5F00\u89C1\u559C\uFF0C\u5FC3\u751F\u7F8E\u597D", "meat": false }, { "n": "\u53D1\u7CD5", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 2, "d": "\u4E00\u4EFD\u5730\u9053\u7684\u5BB6\u4E61\u5FC3\u610F", "meat": false }, { "n": "\u5982\u610F\u9999\u8549", "k": "\u6C34\u679C", "lv": 2, "d": "\u628A\u65E5\u5E38\u7684\u751C\uFF0C\u5206\u4EAB\u7ED9\u660E\u5929", "meat": false }, { "n": "\u798F\u6C14\u53D1\u7CD5", "k": "\u70B9\u5FC3", "lv": 3, "d": "\u6B65\u6B65\u9AD8\u5347\uFF0C\u798F\u6C14\u6EE1\u6EE1", "meat": false }, { "n": "\u56E2\u5706\u8461\u8404", "k": "\u6C34\u679C", "lv": 3, "d": "\u4E00\u4E32\u751C\u871C\uFF0C\u4E00\u4EFD\u56E2\u5706", "meat": false }, { "n": "\u6E05\u751C\u8C46\u4E73", "k": "\u996E\u6599", "lv": 3, "d": "\u6E29\u67D4\u65E5\u5E38\uFF0C\u4E5F\u6709\u597D\u5FC3\u610F", "meat": false }, { "n": "\u5409\u7965\u83E0\u841D", "k": "\u6C34\u679C", "lv": 4, "d": "\u91D1\u9EC4\u9C9C\u679C\uFF0C\u559C\u6C14\u6EE1\u6EE1", "meat": false }, { "n": "\u6E05\u9999\u83B2\u82B1", "k": "\u9C9C\u82B1", "lv": 4, "d": "\u4E00\u5FF5\u6E05\u51C0\uFF0C\u82B1\u5F00\u89C1\u559C", "meat": false }, { "n": "\u516B\u5B9D\u7D20\u658B", "k": "\u4F9B\u83DC", "lv": 4, "d": "\u7F24\u7EB7\u7D20\u98DF\uFF0C\u6734\u7D20\u4E30\u76DB", "meat": false }, { "n": "\u957F\u4E50\u5BFF\u6843", "k": "\u70B9\u5FC3", "lv": 5, "d": "\u613F\u957F\u8F88\u5B89\u5EB7\uFF0C\u5C81\u6708\u6E29\u67D4", "meat": false }, { "n": "\u5FC3\u610F\u871C\u6843", "k": "\u6C34\u679C", "lv": 5, "d": "\u6843\u9999\u5FAE\u751C\uFF0C\u751F\u6D3B\u53EF\u7231", "meat": false }, { "n": "\u6E05\u751C\u6930\u5B50", "k": "\u996E\u6599", "lv": 5, "d": "\u6E05\u6DA6\u4E00\u590F\uFF0C\u8F7B\u8F7B\u95EE\u5B89", "meat": false }, { "n": "\u77F3\u69B4\u6EE1\u613F", "k": "\u6C34\u679C", "lv": 6, "d": "\u7C7D\u7C7D\u76F8\u8FDE\uFF0C\u5BB6\u4EBA\u5E38\u4F34", "meat": false }, { "n": "\u9165\u9999\u83B2\u84C9\u997C", "k": "\u70B9\u5FC3", "lv": 6, "d": "\u4E00\u53E3\u7EF5\u751C\uFF0C\u60E6\u5FF5\u5F88\u8FD1", "meat": false }, { "n": "\u6E05\u6DA6\u767E\u5408", "k": "\u9C9C\u82B1", "lv": 6, "d": "\u82B1\u9999\u6E05\u6D45\uFF0C\u767E\u4E8B\u548C\u5408", "meat": false }, { "n": "\u6E05\u9999\u68A8\u679C", "k": "\u6C34\u679C", "lv": 7, "d": "\u5F53\u4EE4\u9C9C\u679C\uFF0C\u7B80\u7B80\u5355\u5355", "meat": false }, { "n": "\u6E05\u7092\u83B2\u85D5", "k": "\u4F9B\u83DC", "lv": 7, "d": "\u5FC3\u610F\u76F8\u8FDE\uFF0C\u6E05\u6E05\u723D\u723D", "meat": false }, { "n": "\u6E05\u65B0\u9752\u56E2", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 7, "d": "\u8282\u6C14\u7684\u6ECB\u5473\uFF0C\u5BB6\u4E61\u7684\u5FF5\u60F3", "meat": false }, { "n": "\u67FF\u4E8B\u5982\u610F", "k": "\u6C34\u679C", "lv": 8, "d": "\u628A\u4E00\u9897\u5C0F\u5C0F\u7684\u5982\u610F\u653E\u5728\u5FC3\u4E0A", "meat": false }, { "n": "\u6842\u82B1\u7C73\u7CD5", "k": "\u70B9\u5FC3", "lv": 8, "d": "\u6842\u9999\u8F7B\u8F7B\uFF0C\u597D\u4E8B\u6E10\u8FD1", "meat": false }, { "n": "\u96C5\u81F4\u5170\u82B1", "k": "\u9C9C\u82B1", "lv": 8, "d": "\u6E05\u96C5\u76F8\u4F34\uFF0C\u4E0D\u8D1F\u4ECA\u65E5", "meat": false }, { "n": "\u7EA2\u5FC3\u706B\u9F99\u679C", "k": "\u6C34\u679C", "lv": 9, "d": "\u4E00\u4EFD\u9C9C\u4EAE\uFF0C\u7167\u89C1\u597D\u5FC3\u60C5", "meat": false }, { "n": "\u798F\u5706\u6C64\u5706", "k": "\u70B9\u5FC3", "lv": 9, "d": "\u56E2\u56E2\u5706\u5706\uFF0C\u65E5\u65E5\u548C\u7F8E", "meat": false }, { "n": "\u9C9C\u69A8\u6A59\u6C41", "k": "\u996E\u6599", "lv": 9, "d": "\u65E5\u5E38\u9C9C\u751C\uFF0C\u4E5F\u503C\u5F97\u73CD\u60DC", "meat": false }, { "n": "\u9E21", "k": "\u8089\u98DF", "lv": 9, "d": "\u571F\u5730\u516C\u5C3E\u7259 \xB7 \u5C0F\u4E09\u7272\u4E4B\u4E00", "meat": true }, { "n": "\u732A\u8089", "k": "\u8089\u98DF", "lv": 9, "d": "\u5C3E\u7259\u5C0F\u4E09\u7272 \xB7 \u5BB6\u5E38\u539A\u610F", "meat": true }, { "n": "\u56DB\u5B63\u7D20\u679C\u7BEE", "k": "\u7EC4\u5408", "lv": 10, "d": "\u56DB\u65F6\u6709\u5E8F\uFF0C\u5C81\u5C81\u6709\u798F", "meat": false }, { "n": "\u5409\u7965\u83CA\u82B1", "k": "\u9C9C\u82B1", "lv": 10, "d": "\u6E05\u9999\u6DE1\u96C5\uFF0C\u5BC4\u4E00\u4EFD\u60E6\u5FF5", "meat": false }, { "n": "\u6E05\u9999\u9999\u83C7", "k": "\u4F9B\u83DC", "lv": 10, "d": "\u5C71\u95F4\u597D\u98DF\uFF0C\u8D28\u6734\u5FC3\u610F", "meat": false }, { "n": "\u9C7C", "k": "\u8089\u98DF", "lv": 10, "d": "\u5C3E\u7259\u5C0F\u4E09\u7272 \xB7 \u6709\u5934\u6709\u5C3E", "meat": true }, { "n": "\u6842\u5706\u7EA2\u67A3", "k": "\u6C34\u679C", "lv": 11, "d": "\u613F\u751F\u6D3B\u5706\u6EE1\uFF0C\u65E5\u65E5\u6709\u5149", "meat": false }, { "n": "\u4E00\u76CF\u6842\u82B1\u8336", "k": "\u996E\u6599", "lv": 11, "d": "\u82B1\u9999\u5165\u8336\uFF0C\u5FC3\u6162\u4E0B\u6765", "meat": false }, { "n": "\u7EF5\u751C\u828B\u5934\u7CBF", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 11, "d": "\u8F6F\u7CEF\u4E61\u5473\uFF0C\u8BB0\u5F97\u56DE\u5BB6", "meat": false }, { "n": "\u732A\u811A", "k": "\u8089\u98DF", "lv": 11, "d": "\u4E2D\u5143\u796D\u4FD7 \xB7 \u732A\u811A\u4E3B\u4F9B", "meat": true }, { "n": "\u7F24\u7EB7\u4E94\u8272\u679C", "k": "\u7EC4\u5408", "lv": 12, "d": "\u4E94\u8272\u9C9C\u679C\uFF0C\u4E00\u4EFD\u8BA4\u771F", "meat": false }, { "n": "\u6E05\u7096\u767D\u679C", "k": "\u4F9B\u83DC", "lv": 12, "d": "\u6696\u6696\u4E00\u76C5\uFF0C\u5FC3\u610F\u71A8\u5E16", "meat": false }, { "n": "\u7EE3\u7403\u82B1\u7BEE", "k": "\u9C9C\u82B1", "lv": 12, "d": "\u56E2\u56E2\u82B1\u7C07\uFF0C\u6E29\u67D4\u795D\u798F", "meat": false }, { "n": "\u719F\u9C7C", "k": "\u8089\u98DF", "lv": 12, "d": "\u4E2D\u5143\u796D\u4FD7 \xB7 \u719F\u9C7C\u4E00\u76D8", "meat": true }, { "n": "\u624B\u4F5C\u798F\u5B57\u997C", "k": "\u70B9\u5FC3", "lv": 13, "d": "\u4E00\u7B14\u4E00\u753B\uFF0C\u90FD\u662F\u597D\u5BD3\u610F", "meat": false }, { "n": "\u6E05\u65B0\u67E0\u6AAC\u6C34", "k": "\u996E\u6599", "lv": 13, "d": "\u6E05\u65B0\u4E00\u523B\uFF0C\u5FC3\u60C5\u660E\u4EAE", "meat": false }, { "n": "\u9C7F\u9C7C", "k": "\u8089\u98DF", "lv": 13, "d": "\u4E2D\u5143\u796D\u4FD7 \xB7 \u6D77\u5473\u6DFB\u9C9C", "meat": true }, { "n": "\u65F6\u4EE4\u9C9C\u679C\u62FC\u76D8", "k": "\u7EC4\u5408", "lv": 14, "d": "\u5E94\u5B63\u9C9C\u679C\uFF0C\u5FC3\u610F\u6EE1\u76D8", "meat": false }, { "n": "\u7EA2\u67A3\u94F6\u8033\u7FB9", "k": "\u4F9B\u83DC", "lv": 14, "d": "\u7EC6\u5FC3\u6162\u7096\uFF0C\u6E29\u67D4\u76F8\u4F34", "meat": false }, { "n": "\u58A8\u9C7C", "k": "\u8089\u98DF", "lv": 14, "d": "\u4E2D\u5143\u796D\u4FD7 \xB7 \u58A8\u9C7C\u4E00\u5473", "meat": true }, { "n": "\u91D1\u6854\u6EE1\u679D", "k": "\u6C34\u679C", "lv": 15, "d": "\u91D1\u6854\u5C0F\u5C0F\uFF0C\u795D\u798F\u6EE1\u6EE1", "meat": false }, { "n": "\u9999\u751C\u9165\u7CD6", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 15, "d": "\u8F7B\u751C\u4E00\u53E3\uFF0C\u60F3\u8D77\u5BB6\u4E61", "meat": false }, { "n": "\u82B1\u679C\u540C\u5FC3\u793C", "k": "\u7EC4\u5408", "lv": 16, "d": "\u9C9C\u82B1\u4E0E\u65F6\u679C\uFF0C\u628A\u60E6\u5FF5\u88C5\u597D", "meat": false }, { "n": "\u6E05\u751C\u83B2\u5B50\u7FB9", "k": "\u4F9B\u83DC", "lv": 16, "d": "\u6E05\u751C\u7EC6\u817B\uFF0C\u5FC3\u610F\u7EF5\u957F", "meat": false }, { "n": "\u4E91\u96FE\u4E4C\u9F99", "k": "\u996E\u6599", "lv": 17, "d": "\u5C71\u95F4\u8336\u9999\uFF0C\u4E00\u76CF\u95EE\u5019", "meat": false }, { "n": "\u559C\u4E50\u9165\u70B9\u76D2", "k": "\u70B9\u5FC3", "lv": 17, "d": "\u516D\u5473\u70B9\u5FC3\uFF0C\u5206\u4EAB\u5C0F\u5C0F\u6B22\u559C", "meat": false }, { "n": "\u56DB\u65F6\u767E\u82B1\u4F9B", "k": "\u9C9C\u82B1", "lv": 18, "d": "\u56DB\u65F6\u6709\u82B1\uFF0C\u5904\u5904\u6709\u5FF5", "meat": false }, { "n": "\u4E30\u76DB\u7D20\u658B\u793C", "k": "\u7EC4\u5408", "lv": 18, "d": "\u6E05\u4F9B\u4E3A\u793C\uFF0C\u4E0D\u5728\u8D35\u91CD", "meat": false }, { "n": "\u5BB6\u4E61\u98CE\u5473\u793C", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 19, "d": "\u628A\u4E61\u97F3\u4E61\u5473\uFF0C\u8BA4\u771F\u88C5\u8FDB\u5FC3\u610F", "meat": false }, { "n": "\u6EE1\u613F\u7D20\u679C\u793C", "k": "\u7EC4\u5408", "lv": 20, "d": "\u4E30\u76DB\u662F\u4EEA\u5F0F\uFF0C\u771F\u5FC3\u624D\u73CD\u8D35", "meat": false }], "\u5BA2\u5BB6": [{ "n": "\u5E73\u5B89\u82F9\u679C", "k": "\u6C34\u679C", "lv": 1, "d": "\u5E73\u5E73\u5B89\u5B89\uFF0C\u987A\u987A\u5F53\u5F53", "meat": false }, { "n": "\u5927\u5409\u67D1\u6A58", "k": "\u6C34\u679C", "lv": 1, "d": "\u5927\u5409\u5927\u5229\uFF0C\u597D\u4E8B\u53D1\u751F", "meat": false }, { "n": "\u6E05\u9999\u8317\u8336", "k": "\u996E\u6599", "lv": 1, "d": "\u4E00\u76CF\u6E05\u8336\uFF0C\u4E00\u5FF5\u5FC3\u8BDA", "meat": false }, { "n": "\u5C71\u6CC9\u51C0\u6C34", "k": "\u996E\u6599", "lv": 1, "d": "\u6E05\u6E05\u51C0\u51C0\uFF0C\u5FC3\u610F\u7EAF\u7CB9", "meat": false }, { "n": "\u65F6\u4EE4\u7D20\u83DC", "k": "\u4F9B\u83DC", "lv": 1, "d": "\u5E94\u65F6\u800C\u98DF\uFF0C\u81EA\u7136\u6B22\u559C", "meat": false }, { "n": "\u9C9C\u82B1\u4E00\u675F", "k": "\u9C9C\u82B1", "lv": 1, "d": "\u82B1\u5F00\u89C1\u559C\uFF0C\u5FC3\u751F\u7F8E\u597D", "meat": false }, { "n": "\u827E\u7C84", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 2, "d": "\u4E00\u4EFD\u5730\u9053\u7684\u5BB6\u4E61\u5FC3\u610F", "meat": false }, { "n": "\u5982\u610F\u9999\u8549", "k": "\u6C34\u679C", "lv": 2, "d": "\u628A\u65E5\u5E38\u7684\u751C\uFF0C\u5206\u4EAB\u7ED9\u660E\u5929", "meat": false }, { "n": "\u798F\u6C14\u53D1\u7CD5", "k": "\u70B9\u5FC3", "lv": 3, "d": "\u6B65\u6B65\u9AD8\u5347\uFF0C\u798F\u6C14\u6EE1\u6EE1", "meat": false }, { "n": "\u56E2\u5706\u8461\u8404", "k": "\u6C34\u679C", "lv": 3, "d": "\u4E00\u4E32\u751C\u871C\uFF0C\u4E00\u4EFD\u56E2\u5706", "meat": false }, { "n": "\u6E05\u751C\u8C46\u4E73", "k": "\u996E\u6599", "lv": 3, "d": "\u6E29\u67D4\u65E5\u5E38\uFF0C\u4E5F\u6709\u597D\u5FC3\u610F", "meat": false }, { "n": "\u5409\u7965\u83E0\u841D", "k": "\u6C34\u679C", "lv": 4, "d": "\u91D1\u9EC4\u9C9C\u679C\uFF0C\u559C\u6C14\u6EE1\u6EE1", "meat": false }, { "n": "\u6E05\u9999\u83B2\u82B1", "k": "\u9C9C\u82B1", "lv": 4, "d": "\u4E00\u5FF5\u6E05\u51C0\uFF0C\u82B1\u5F00\u89C1\u559C", "meat": false }, { "n": "\u516B\u5B9D\u7D20\u658B", "k": "\u4F9B\u83DC", "lv": 4, "d": "\u7F24\u7EB7\u7D20\u98DF\uFF0C\u6734\u7D20\u4E30\u76DB", "meat": false }, { "n": "\u957F\u4E50\u5BFF\u6843", "k": "\u70B9\u5FC3", "lv": 5, "d": "\u613F\u957F\u8F88\u5B89\u5EB7\uFF0C\u5C81\u6708\u6E29\u67D4", "meat": false }, { "n": "\u5FC3\u610F\u871C\u6843", "k": "\u6C34\u679C", "lv": 5, "d": "\u6843\u9999\u5FAE\u751C\uFF0C\u751F\u6D3B\u53EF\u7231", "meat": false }, { "n": "\u6E05\u751C\u6930\u5B50", "k": "\u996E\u6599", "lv": 5, "d": "\u6E05\u6DA6\u4E00\u590F\uFF0C\u8F7B\u8F7B\u95EE\u5B89", "meat": false }, { "n": "\u77F3\u69B4\u6EE1\u613F", "k": "\u6C34\u679C", "lv": 6, "d": "\u7C7D\u7C7D\u76F8\u8FDE\uFF0C\u5BB6\u4EBA\u5E38\u4F34", "meat": false }, { "n": "\u9165\u9999\u83B2\u84C9\u997C", "k": "\u70B9\u5FC3", "lv": 6, "d": "\u4E00\u53E3\u7EF5\u751C\uFF0C\u60E6\u5FF5\u5F88\u8FD1", "meat": false }, { "n": "\u6E05\u6DA6\u767E\u5408", "k": "\u9C9C\u82B1", "lv": 6, "d": "\u82B1\u9999\u6E05\u6D45\uFF0C\u767E\u4E8B\u548C\u5408", "meat": false }, { "n": "\u6E05\u9999\u68A8\u679C", "k": "\u6C34\u679C", "lv": 7, "d": "\u5F53\u4EE4\u9C9C\u679C\uFF0C\u7B80\u7B80\u5355\u5355", "meat": false }, { "n": "\u6E05\u7092\u83B2\u85D5", "k": "\u4F9B\u83DC", "lv": 7, "d": "\u5FC3\u610F\u76F8\u8FDE\uFF0C\u6E05\u6E05\u723D\u723D", "meat": false }, { "n": "\u6E05\u65B0\u9752\u56E2", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 7, "d": "\u8282\u6C14\u7684\u6ECB\u5473\uFF0C\u5BB6\u4E61\u7684\u5FF5\u60F3", "meat": false }, { "n": "\u67FF\u4E8B\u5982\u610F", "k": "\u6C34\u679C", "lv": 8, "d": "\u628A\u4E00\u9897\u5C0F\u5C0F\u7684\u5982\u610F\u653E\u5728\u5FC3\u4E0A", "meat": false }, { "n": "\u6842\u82B1\u7C73\u7CD5", "k": "\u70B9\u5FC3", "lv": 8, "d": "\u6842\u9999\u8F7B\u8F7B\uFF0C\u597D\u4E8B\u6E10\u8FD1", "meat": false }, { "n": "\u96C5\u81F4\u5170\u82B1", "k": "\u9C9C\u82B1", "lv": 8, "d": "\u6E05\u96C5\u76F8\u4F34\uFF0C\u4E0D\u8D1F\u4ECA\u65E5", "meat": false }, { "n": "\u7EA2\u5FC3\u706B\u9F99\u679C", "k": "\u6C34\u679C", "lv": 9, "d": "\u4E00\u4EFD\u9C9C\u4EAE\uFF0C\u7167\u89C1\u597D\u5FC3\u60C5", "meat": false }, { "n": "\u798F\u5706\u6C64\u5706", "k": "\u70B9\u5FC3", "lv": 9, "d": "\u56E2\u56E2\u5706\u5706\uFF0C\u65E5\u65E5\u548C\u7F8E", "meat": false }, { "n": "\u9C9C\u69A8\u6A59\u6C41", "k": "\u996E\u6599", "lv": 9, "d": "\u65E5\u5E38\u9C9C\u751C\uFF0C\u4E5F\u503C\u5F97\u73CD\u60DC", "meat": false }, { "n": "\u767D\u5207\u9E21", "k": "\u8089\u98DF", "lv": 9, "d": "\u6885\u5DDE\u796D\u7956 \xB7 \u6574\u53EA\u767D\u5207\u9E21", "meat": true }, { "n": "\u56DB\u5B63\u7D20\u679C\u7BEE", "k": "\u7EC4\u5408", "lv": 10, "d": "\u56DB\u65F6\u6709\u5E8F\uFF0C\u5C81\u5C81\u6709\u798F", "meat": false }, { "n": "\u5409\u7965\u83CA\u82B1", "k": "\u9C9C\u82B1", "lv": 10, "d": "\u6E05\u9999\u6DE1\u96C5\uFF0C\u5BC4\u4E00\u4EFD\u60E6\u5FF5", "meat": false }, { "n": "\u6E05\u9999\u9999\u83C7", "k": "\u4F9B\u83DC", "lv": 10, "d": "\u5C71\u95F4\u597D\u98DF\uFF0C\u8D28\u6734\u5FC3\u610F", "meat": false }, { "n": "\u732A\u8089", "k": "\u8089\u98DF", "lv": 10, "d": "\u796D\u7956\u4E09\u7272 \xB7 \u732A\u8089\u4E00\u65B9", "meat": true }, { "n": "\u9C7C", "k": "\u8089\u98DF", "lv": 10, "d": "\u796D\u7956\u4E09\u7272 \xB7 \u9C9C\u9C7C\u4E00\u5C3E", "meat": true }, { "n": "\u6842\u5706\u7EA2\u67A3", "k": "\u6C34\u679C", "lv": 11, "d": "\u613F\u751F\u6D3B\u5706\u6EE1\uFF0C\u65E5\u65E5\u6709\u5149", "meat": false }, { "n": "\u4E00\u76CF\u6842\u82B1\u8336", "k": "\u996E\u6599", "lv": 11, "d": "\u82B1\u9999\u5165\u8336\uFF0C\u5FC3\u6162\u4E0B\u6765", "meat": false }, { "n": "\u7EF5\u751C\u828B\u5934\u7CBF", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 11, "d": "\u8F6F\u7CEF\u4E61\u5473\uFF0C\u8BB0\u5F97\u56DE\u5BB6", "meat": false }, { "n": "\u9E2D\u8089", "k": "\u8089\u98DF", "lv": 11, "d": "\u5BA2\u5BB6\u53D8\u4F53 \xB7 \u9E2D\u8089\u4E00\u76D8", "meat": true }, { "n": "\u7F24\u7EB7\u4E94\u8272\u679C", "k": "\u7EC4\u5408", "lv": 12, "d": "\u4E94\u8272\u9C9C\u679C\uFF0C\u4E00\u4EFD\u8BA4\u771F", "meat": false }, { "n": "\u6E05\u7096\u767D\u679C", "k": "\u4F9B\u83DC", "lv": 12, "d": "\u6696\u6696\u4E00\u76C5\uFF0C\u5FC3\u610F\u71A8\u5E16", "meat": false }, { "n": "\u7EE3\u7403\u82B1\u7BEE", "k": "\u9C9C\u82B1", "lv": 12, "d": "\u56E2\u56E2\u82B1\u7C07\uFF0C\u6E29\u67D4\u795D\u798F", "meat": false }, { "n": "\u9C7F\u9C7C", "k": "\u8089\u98DF", "lv": 12, "d": "\u5BA2\u5BB6\u53D8\u4F53 \xB7 \u9C7F\u9C7C\u6DFB\u5473", "meat": true }, { "n": "\u624B\u4F5C\u798F\u5B57\u997C", "k": "\u70B9\u5FC3", "lv": 13, "d": "\u4E00\u7B14\u4E00\u753B\uFF0C\u90FD\u662F\u597D\u5BD3\u610F", "meat": false }, { "n": "\u6E05\u65B0\u67E0\u6AAC\u6C34", "k": "\u996E\u6599", "lv": 13, "d": "\u6E05\u65B0\u4E00\u523B\uFF0C\u5FC3\u60C5\u660E\u4EAE", "meat": false }, { "n": "\u732A\u811A", "k": "\u8089\u98DF", "lv": 13, "d": "\u5BA2\u5BB6\u53D8\u4F53 \xB7 \u732A\u811A\u4E3B\u4F9B", "meat": true }, { "n": "\u65F6\u4EE4\u9C9C\u679C\u62FC\u76D8", "k": "\u7EC4\u5408", "lv": 14, "d": "\u5E94\u5B63\u9C9C\u679C\uFF0C\u5FC3\u610F\u6EE1\u76D8", "meat": false }, { "n": "\u7EA2\u67A3\u94F6\u8033\u7FB9", "k": "\u4F9B\u83DC", "lv": 14, "d": "\u7EC6\u5FC3\u6162\u7096\uFF0C\u6E29\u67D4\u76F8\u4F34", "meat": false }, { "n": "\u91D1\u6854\u6EE1\u679D", "k": "\u6C34\u679C", "lv": 15, "d": "\u91D1\u6854\u5C0F\u5C0F\uFF0C\u795D\u798F\u6EE1\u6EE1", "meat": false }, { "n": "\u9999\u751C\u9165\u7CD6", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 15, "d": "\u8F7B\u751C\u4E00\u53E3\uFF0C\u60F3\u8D77\u5BB6\u4E61", "meat": false }, { "n": "\u82B1\u679C\u540C\u5FC3\u793C", "k": "\u7EC4\u5408", "lv": 16, "d": "\u9C9C\u82B1\u4E0E\u65F6\u679C\uFF0C\u628A\u60E6\u5FF5\u88C5\u597D", "meat": false }, { "n": "\u6E05\u751C\u83B2\u5B50\u7FB9", "k": "\u4F9B\u83DC", "lv": 16, "d": "\u6E05\u751C\u7EC6\u817B\uFF0C\u5FC3\u610F\u7EF5\u957F", "meat": false }, { "n": "\u4E91\u96FE\u4E4C\u9F99", "k": "\u996E\u6599", "lv": 17, "d": "\u5C71\u95F4\u8336\u9999\uFF0C\u4E00\u76CF\u95EE\u5019", "meat": false }, { "n": "\u559C\u4E50\u9165\u70B9\u76D2", "k": "\u70B9\u5FC3", "lv": 17, "d": "\u516D\u5473\u70B9\u5FC3\uFF0C\u5206\u4EAB\u5C0F\u5C0F\u6B22\u559C", "meat": false }, { "n": "\u56DB\u65F6\u767E\u82B1\u4F9B", "k": "\u9C9C\u82B1", "lv": 18, "d": "\u56DB\u65F6\u6709\u82B1\uFF0C\u5904\u5904\u6709\u5FF5", "meat": false }, { "n": "\u4E30\u76DB\u7D20\u658B\u793C", "k": "\u7EC4\u5408", "lv": 18, "d": "\u6E05\u4F9B\u4E3A\u793C\uFF0C\u4E0D\u5728\u8D35\u91CD", "meat": false }, { "n": "\u5BB6\u4E61\u98CE\u5473\u793C", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 19, "d": "\u628A\u4E61\u97F3\u4E61\u5473\uFF0C\u8BA4\u771F\u88C5\u8FDB\u5FC3\u610F", "meat": false }, { "n": "\u6EE1\u613F\u7D20\u679C\u793C", "k": "\u7EC4\u5408", "lv": 20, "d": "\u4E30\u76DB\u662F\u4EEA\u5F0F\uFF0C\u771F\u5FC3\u624D\u73CD\u8D35", "meat": false }], "\u6C5F\u6D59\u5434\u8D8A": [{ "n": "\u5E73\u5B89\u82F9\u679C", "k": "\u6C34\u679C", "lv": 1, "d": "\u5E73\u5E73\u5B89\u5B89\uFF0C\u987A\u987A\u5F53\u5F53", "meat": false }, { "n": "\u5927\u5409\u67D1\u6A58", "k": "\u6C34\u679C", "lv": 1, "d": "\u5927\u5409\u5927\u5229\uFF0C\u597D\u4E8B\u53D1\u751F", "meat": false }, { "n": "\u6E05\u9999\u8317\u8336", "k": "\u996E\u6599", "lv": 1, "d": "\u4E00\u76CF\u6E05\u8336\uFF0C\u4E00\u5FF5\u5FC3\u8BDA", "meat": false }, { "n": "\u5C71\u6CC9\u51C0\u6C34", "k": "\u996E\u6599", "lv": 1, "d": "\u6E05\u6E05\u51C0\u51C0\uFF0C\u5FC3\u610F\u7EAF\u7CB9", "meat": false }, { "n": "\u65F6\u4EE4\u7D20\u83DC", "k": "\u4F9B\u83DC", "lv": 1, "d": "\u5E94\u65F6\u800C\u98DF\uFF0C\u81EA\u7136\u6B22\u559C", "meat": false }, { "n": "\u9C9C\u82B1\u4E00\u675F", "k": "\u9C9C\u82B1", "lv": 1, "d": "\u82B1\u5F00\u89C1\u559C\uFF0C\u5FC3\u751F\u7F8E\u597D", "meat": false }, { "n": "\u9752\u56E2", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 2, "d": "\u4E00\u4EFD\u5730\u9053\u7684\u5BB6\u4E61\u5FC3\u610F", "meat": false }, { "n": "\u5982\u610F\u9999\u8549", "k": "\u6C34\u679C", "lv": 2, "d": "\u628A\u65E5\u5E38\u7684\u751C\uFF0C\u5206\u4EAB\u7ED9\u660E\u5929", "meat": false }, { "n": "\u798F\u6C14\u53D1\u7CD5", "k": "\u70B9\u5FC3", "lv": 3, "d": "\u6B65\u6B65\u9AD8\u5347\uFF0C\u798F\u6C14\u6EE1\u6EE1", "meat": false }, { "n": "\u56E2\u5706\u8461\u8404", "k": "\u6C34\u679C", "lv": 3, "d": "\u4E00\u4E32\u751C\u871C\uFF0C\u4E00\u4EFD\u56E2\u5706", "meat": false }, { "n": "\u6E05\u751C\u8C46\u4E73", "k": "\u996E\u6599", "lv": 3, "d": "\u6E29\u67D4\u65E5\u5E38\uFF0C\u4E5F\u6709\u597D\u5FC3\u610F", "meat": false }, { "n": "\u5409\u7965\u83E0\u841D", "k": "\u6C34\u679C", "lv": 4, "d": "\u91D1\u9EC4\u9C9C\u679C\uFF0C\u559C\u6C14\u6EE1\u6EE1", "meat": false }, { "n": "\u6E05\u9999\u83B2\u82B1", "k": "\u9C9C\u82B1", "lv": 4, "d": "\u4E00\u5FF5\u6E05\u51C0\uFF0C\u82B1\u5F00\u89C1\u559C", "meat": false }, { "n": "\u516B\u5B9D\u7D20\u658B", "k": "\u4F9B\u83DC", "lv": 4, "d": "\u7F24\u7EB7\u7D20\u98DF\uFF0C\u6734\u7D20\u4E30\u76DB", "meat": false }, { "n": "\u957F\u4E50\u5BFF\u6843", "k": "\u70B9\u5FC3", "lv": 5, "d": "\u613F\u957F\u8F88\u5B89\u5EB7\uFF0C\u5C81\u6708\u6E29\u67D4", "meat": false }, { "n": "\u5FC3\u610F\u871C\u6843", "k": "\u6C34\u679C", "lv": 5, "d": "\u6843\u9999\u5FAE\u751C\uFF0C\u751F\u6D3B\u53EF\u7231", "meat": false }, { "n": "\u6E05\u751C\u6930\u5B50", "k": "\u996E\u6599", "lv": 5, "d": "\u6E05\u6DA6\u4E00\u590F\uFF0C\u8F7B\u8F7B\u95EE\u5B89", "meat": false }, { "n": "\u77F3\u69B4\u6EE1\u613F", "k": "\u6C34\u679C", "lv": 6, "d": "\u7C7D\u7C7D\u76F8\u8FDE\uFF0C\u5BB6\u4EBA\u5E38\u4F34", "meat": false }, { "n": "\u9165\u9999\u83B2\u84C9\u997C", "k": "\u70B9\u5FC3", "lv": 6, "d": "\u4E00\u53E3\u7EF5\u751C\uFF0C\u60E6\u5FF5\u5F88\u8FD1", "meat": false }, { "n": "\u6E05\u6DA6\u767E\u5408", "k": "\u9C9C\u82B1", "lv": 6, "d": "\u82B1\u9999\u6E05\u6D45\uFF0C\u767E\u4E8B\u548C\u5408", "meat": false }, { "n": "\u6E05\u9999\u68A8\u679C", "k": "\u6C34\u679C", "lv": 7, "d": "\u5F53\u4EE4\u9C9C\u679C\uFF0C\u7B80\u7B80\u5355\u5355", "meat": false }, { "n": "\u6E05\u7092\u83B2\u85D5", "k": "\u4F9B\u83DC", "lv": 7, "d": "\u5FC3\u610F\u76F8\u8FDE\uFF0C\u6E05\u6E05\u723D\u723D", "meat": false }, { "n": "\u6E05\u65B0\u9752\u56E2", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 7, "d": "\u8282\u6C14\u7684\u6ECB\u5473\uFF0C\u5BB6\u4E61\u7684\u5FF5\u60F3", "meat": false }, { "n": "\u67FF\u4E8B\u5982\u610F", "k": "\u6C34\u679C", "lv": 8, "d": "\u628A\u4E00\u9897\u5C0F\u5C0F\u7684\u5982\u610F\u653E\u5728\u5FC3\u4E0A", "meat": false }, { "n": "\u6842\u82B1\u7C73\u7CD5", "k": "\u70B9\u5FC3", "lv": 8, "d": "\u6842\u9999\u8F7B\u8F7B\uFF0C\u597D\u4E8B\u6E10\u8FD1", "meat": false }, { "n": "\u96C5\u81F4\u5170\u82B1", "k": "\u9C9C\u82B1", "lv": 8, "d": "\u6E05\u96C5\u76F8\u4F34\uFF0C\u4E0D\u8D1F\u4ECA\u65E5", "meat": false }, { "n": "\u7EA2\u5FC3\u706B\u9F99\u679C", "k": "\u6C34\u679C", "lv": 9, "d": "\u4E00\u4EFD\u9C9C\u4EAE\uFF0C\u7167\u89C1\u597D\u5FC3\u60C5", "meat": false }, { "n": "\u798F\u5706\u6C64\u5706", "k": "\u70B9\u5FC3", "lv": 9, "d": "\u56E2\u56E2\u5706\u5706\uFF0C\u65E5\u65E5\u548C\u7F8E", "meat": false }, { "n": "\u9C9C\u69A8\u6A59\u6C41", "k": "\u996E\u6599", "lv": 9, "d": "\u65E5\u5E38\u9C9C\u751C\uFF0C\u4E5F\u503C\u5F97\u73CD\u60DC", "meat": false }, { "n": "\u732A\u5934", "k": "\u8089\u98DF", "lv": 9, "d": "\u7389\u73AF\u8C22\u5E74 \xB7 \u732A\u5934\u4E09\u7272", "meat": true }, { "n": "\u56DB\u5B63\u7D20\u679C\u7BEE", "k": "\u7EC4\u5408", "lv": 10, "d": "\u56DB\u65F6\u6709\u5E8F\uFF0C\u5C81\u5C81\u6709\u798F", "meat": false }, { "n": "\u5409\u7965\u83CA\u82B1", "k": "\u9C9C\u82B1", "lv": 10, "d": "\u6E05\u9999\u6DE1\u96C5\uFF0C\u5BC4\u4E00\u4EFD\u60E6\u5FF5", "meat": false }, { "n": "\u6E05\u9999\u9999\u83C7", "k": "\u4F9B\u83DC", "lv": 10, "d": "\u5C71\u95F4\u597D\u98DF\uFF0C\u8D28\u6734\u5FC3\u610F", "meat": false }, { "n": "\u9C7C\u5E72", "k": "\u8089\u98DF", "lv": 10, "d": "\u7389\u73AF\u8C22\u5E74 \xB7 \u9C7C\u5E72\u4E00\u5473", "meat": true }, { "n": "\u6842\u5706\u7EA2\u67A3", "k": "\u6C34\u679C", "lv": 11, "d": "\u613F\u751F\u6D3B\u5706\u6EE1\uFF0C\u65E5\u65E5\u6709\u5149", "meat": false }, { "n": "\u4E00\u76CF\u6842\u82B1\u8336", "k": "\u996E\u6599", "lv": 11, "d": "\u82B1\u9999\u5165\u8336\uFF0C\u5FC3\u6162\u4E0B\u6765", "meat": false }, { "n": "\u7EF5\u751C\u828B\u5934\u7CBF", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 11, "d": "\u8F6F\u7CEF\u4E61\u5473\uFF0C\u8BB0\u5F97\u56DE\u5BB6", "meat": false }, { "n": "\u5927\u9C7C", "k": "\u8089\u98DF", "lv": 11, "d": "\u957F\u5174\u4E94\u5723 \xB7 \u5927\u9C7C\u4E3B\u4F9B", "meat": true }, { "n": "\u7F24\u7EB7\u4E94\u8272\u679C", "k": "\u7EC4\u5408", "lv": 12, "d": "\u4E94\u8272\u9C9C\u679C\uFF0C\u4E00\u4EFD\u8BA4\u771F", "meat": false }, { "n": "\u6E05\u7096\u767D\u679C", "k": "\u4F9B\u83DC", "lv": 12, "d": "\u6696\u6696\u4E00\u76C5\uFF0C\u5FC3\u610F\u71A8\u5E16", "meat": false }, { "n": "\u7EE3\u7403\u82B1\u7BEE", "k": "\u9C9C\u82B1", "lv": 12, "d": "\u56E2\u56E2\u82B1\u7C07\uFF0C\u6E29\u67D4\u795D\u798F", "meat": false }, { "n": "\u6574\u9E21", "k": "\u8089\u98DF", "lv": 12, "d": "\u957F\u5174\u4E94\u5723 \xB7 \u6574\u9E21\u4E00\u76D8", "meat": true }, { "n": "\u624B\u4F5C\u798F\u5B57\u997C", "k": "\u70B9\u5FC3", "lv": 13, "d": "\u4E00\u7B14\u4E00\u753B\uFF0C\u90FD\u662F\u597D\u5BD3\u610F", "meat": false }, { "n": "\u6E05\u65B0\u67E0\u6AAC\u6C34", "k": "\u996E\u6599", "lv": 13, "d": "\u6E05\u65B0\u4E00\u523B\uFF0C\u5FC3\u60C5\u660E\u4EAE", "meat": false }, { "n": "\u8783\u87F9", "k": "\u8089\u98DF", "lv": 13, "d": "\u6E29\u5DDE\u6797\u53F8 \xB7 \u87F9\u5473\u656C\u795E", "meat": true }, { "n": "\u65F6\u4EE4\u9C9C\u679C\u62FC\u76D8", "k": "\u7EC4\u5408", "lv": 14, "d": "\u5E94\u5B63\u9C9C\u679C\uFF0C\u5FC3\u610F\u6EE1\u76D8", "meat": false }, { "n": "\u7EA2\u67A3\u94F6\u8033\u7FB9", "k": "\u4F9B\u83DC", "lv": 14, "d": "\u7EC6\u5FC3\u6162\u7096\uFF0C\u6E29\u67D4\u76F8\u4F34", "meat": false }, { "n": "\u9CB3\u9C7C", "k": "\u8089\u98DF", "lv": 14, "d": "\u6E29\u5DDE\u6797\u53F8 \xB7 \u9CB3\u9C7C\u4E00\u5473", "meat": true }, { "n": "\u91D1\u6854\u6EE1\u679D", "k": "\u6C34\u679C", "lv": 15, "d": "\u91D1\u6854\u5C0F\u5C0F\uFF0C\u795D\u798F\u6EE1\u6EE1", "meat": false }, { "n": "\u9999\u751C\u9165\u7CD6", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 15, "d": "\u8F7B\u751C\u4E00\u53E3\uFF0C\u60F3\u8D77\u5BB6\u4E61", "meat": false }, { "n": "\u82B1\u679C\u540C\u5FC3\u793C", "k": "\u7EC4\u5408", "lv": 16, "d": "\u9C9C\u82B1\u4E0E\u65F6\u679C\uFF0C\u628A\u60E6\u5FF5\u88C5\u597D", "meat": false }, { "n": "\u6E05\u751C\u83B2\u5B50\u7FB9", "k": "\u4F9B\u83DC", "lv": 16, "d": "\u6E05\u751C\u7EC6\u817B\uFF0C\u5FC3\u610F\u7EF5\u957F", "meat": false }, { "n": "\u4E91\u96FE\u4E4C\u9F99", "k": "\u996E\u6599", "lv": 17, "d": "\u5C71\u95F4\u8336\u9999\uFF0C\u4E00\u76CF\u95EE\u5019", "meat": false }, { "n": "\u559C\u4E50\u9165\u70B9\u76D2", "k": "\u70B9\u5FC3", "lv": 17, "d": "\u516D\u5473\u70B9\u5FC3\uFF0C\u5206\u4EAB\u5C0F\u5C0F\u6B22\u559C", "meat": false }, { "n": "\u56DB\u65F6\u767E\u82B1\u4F9B", "k": "\u9C9C\u82B1", "lv": 18, "d": "\u56DB\u65F6\u6709\u82B1\uFF0C\u5904\u5904\u6709\u5FF5", "meat": false }, { "n": "\u4E30\u76DB\u7D20\u658B\u793C", "k": "\u7EC4\u5408", "lv": 18, "d": "\u6E05\u4F9B\u4E3A\u793C\uFF0C\u4E0D\u5728\u8D35\u91CD", "meat": false }, { "n": "\u5BB6\u4E61\u98CE\u5473\u793C", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 19, "d": "\u628A\u4E61\u97F3\u4E61\u5473\uFF0C\u8BA4\u771F\u88C5\u8FDB\u5FC3\u610F", "meat": false }, { "n": "\u6EE1\u613F\u7D20\u679C\u793C", "k": "\u7EC4\u5408", "lv": 20, "d": "\u4E30\u76DB\u662F\u4EEA\u5F0F\uFF0C\u771F\u5FC3\u624D\u73CD\u8D35", "meat": false }], "\u4E24\u6E56": [{ "n": "\u5E73\u5B89\u82F9\u679C", "k": "\u6C34\u679C", "lv": 1, "d": "\u5E73\u5E73\u5B89\u5B89\uFF0C\u987A\u987A\u5F53\u5F53", "meat": false }, { "n": "\u5927\u5409\u67D1\u6A58", "k": "\u6C34\u679C", "lv": 1, "d": "\u5927\u5409\u5927\u5229\uFF0C\u597D\u4E8B\u53D1\u751F", "meat": false }, { "n": "\u6E05\u9999\u8317\u8336", "k": "\u996E\u6599", "lv": 1, "d": "\u4E00\u76CF\u6E05\u8336\uFF0C\u4E00\u5FF5\u5FC3\u8BDA", "meat": false }, { "n": "\u5C71\u6CC9\u51C0\u6C34", "k": "\u996E\u6599", "lv": 1, "d": "\u6E05\u6E05\u51C0\u51C0\uFF0C\u5FC3\u610F\u7EAF\u7CB9", "meat": false }, { "n": "\u65F6\u4EE4\u7D20\u83DC", "k": "\u4F9B\u83DC", "lv": 1, "d": "\u5E94\u65F6\u800C\u98DF\uFF0C\u81EA\u7136\u6B22\u559C", "meat": false }, { "n": "\u9C9C\u82B1\u4E00\u675F", "k": "\u9C9C\u82B1", "lv": 1, "d": "\u82B1\u5F00\u89C1\u559C\uFF0C\u5FC3\u751F\u7F8E\u597D", "meat": false }, { "n": "\u7C73\u7CD5", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 2, "d": "\u4E00\u4EFD\u5730\u9053\u7684\u5BB6\u4E61\u5FC3\u610F", "meat": false }, { "n": "\u5982\u610F\u9999\u8549", "k": "\u6C34\u679C", "lv": 2, "d": "\u628A\u65E5\u5E38\u7684\u751C\uFF0C\u5206\u4EAB\u7ED9\u660E\u5929", "meat": false }, { "n": "\u798F\u6C14\u53D1\u7CD5", "k": "\u70B9\u5FC3", "lv": 3, "d": "\u6B65\u6B65\u9AD8\u5347\uFF0C\u798F\u6C14\u6EE1\u6EE1", "meat": false }, { "n": "\u56E2\u5706\u8461\u8404", "k": "\u6C34\u679C", "lv": 3, "d": "\u4E00\u4E32\u751C\u871C\uFF0C\u4E00\u4EFD\u56E2\u5706", "meat": false }, { "n": "\u6E05\u751C\u8C46\u4E73", "k": "\u996E\u6599", "lv": 3, "d": "\u6E29\u67D4\u65E5\u5E38\uFF0C\u4E5F\u6709\u597D\u5FC3\u610F", "meat": false }, { "n": "\u5409\u7965\u83E0\u841D", "k": "\u6C34\u679C", "lv": 4, "d": "\u91D1\u9EC4\u9C9C\u679C\uFF0C\u559C\u6C14\u6EE1\u6EE1", "meat": false }, { "n": "\u6E05\u9999\u83B2\u82B1", "k": "\u9C9C\u82B1", "lv": 4, "d": "\u4E00\u5FF5\u6E05\u51C0\uFF0C\u82B1\u5F00\u89C1\u559C", "meat": false }, { "n": "\u516B\u5B9D\u7D20\u658B", "k": "\u4F9B\u83DC", "lv": 4, "d": "\u7F24\u7EB7\u7D20\u98DF\uFF0C\u6734\u7D20\u4E30\u76DB", "meat": false }, { "n": "\u957F\u4E50\u5BFF\u6843", "k": "\u70B9\u5FC3", "lv": 5, "d": "\u613F\u957F\u8F88\u5B89\u5EB7\uFF0C\u5C81\u6708\u6E29\u67D4", "meat": false }, { "n": "\u5FC3\u610F\u871C\u6843", "k": "\u6C34\u679C", "lv": 5, "d": "\u6843\u9999\u5FAE\u751C\uFF0C\u751F\u6D3B\u53EF\u7231", "meat": false }, { "n": "\u6E05\u751C\u6930\u5B50", "k": "\u996E\u6599", "lv": 5, "d": "\u6E05\u6DA6\u4E00\u590F\uFF0C\u8F7B\u8F7B\u95EE\u5B89", "meat": false }, { "n": "\u77F3\u69B4\u6EE1\u613F", "k": "\u6C34\u679C", "lv": 6, "d": "\u7C7D\u7C7D\u76F8\u8FDE\uFF0C\u5BB6\u4EBA\u5E38\u4F34", "meat": false }, { "n": "\u9165\u9999\u83B2\u84C9\u997C", "k": "\u70B9\u5FC3", "lv": 6, "d": "\u4E00\u53E3\u7EF5\u751C\uFF0C\u60E6\u5FF5\u5F88\u8FD1", "meat": false }, { "n": "\u6E05\u6DA6\u767E\u5408", "k": "\u9C9C\u82B1", "lv": 6, "d": "\u82B1\u9999\u6E05\u6D45\uFF0C\u767E\u4E8B\u548C\u5408", "meat": false }, { "n": "\u6E05\u9999\u68A8\u679C", "k": "\u6C34\u679C", "lv": 7, "d": "\u5F53\u4EE4\u9C9C\u679C\uFF0C\u7B80\u7B80\u5355\u5355", "meat": false }, { "n": "\u6E05\u7092\u83B2\u85D5", "k": "\u4F9B\u83DC", "lv": 7, "d": "\u5FC3\u610F\u76F8\u8FDE\uFF0C\u6E05\u6E05\u723D\u723D", "meat": false }, { "n": "\u6E05\u65B0\u9752\u56E2", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 7, "d": "\u8282\u6C14\u7684\u6ECB\u5473\uFF0C\u5BB6\u4E61\u7684\u5FF5\u60F3", "meat": false }, { "n": "\u67FF\u4E8B\u5982\u610F", "k": "\u6C34\u679C", "lv": 8, "d": "\u628A\u4E00\u9897\u5C0F\u5C0F\u7684\u5982\u610F\u653E\u5728\u5FC3\u4E0A", "meat": false }, { "n": "\u6842\u82B1\u7C73\u7CD5", "k": "\u70B9\u5FC3", "lv": 8, "d": "\u6842\u9999\u8F7B\u8F7B\uFF0C\u597D\u4E8B\u6E10\u8FD1", "meat": false }, { "n": "\u96C5\u81F4\u5170\u82B1", "k": "\u9C9C\u82B1", "lv": 8, "d": "\u6E05\u96C5\u76F8\u4F34\uFF0C\u4E0D\u8D1F\u4ECA\u65E5", "meat": false }, { "n": "\u7EA2\u5FC3\u706B\u9F99\u679C", "k": "\u6C34\u679C", "lv": 9, "d": "\u4E00\u4EFD\u9C9C\u4EAE\uFF0C\u7167\u89C1\u597D\u5FC3\u60C5", "meat": false }, { "n": "\u798F\u5706\u6C64\u5706", "k": "\u70B9\u5FC3", "lv": 9, "d": "\u56E2\u56E2\u5706\u5706\uFF0C\u65E5\u65E5\u548C\u7F8E", "meat": false }, { "n": "\u9C9C\u69A8\u6A59\u6C41", "k": "\u996E\u6599", "lv": 9, "d": "\u65E5\u5E38\u9C9C\u751C\uFF0C\u4E5F\u503C\u5F97\u73CD\u60DC", "meat": false }, { "n": "\u6574\u516C\u9E21", "k": "\u8089\u98DF", "lv": 9, "d": "\u6E58\u6F6D\u4E2D\u5143 \xB7 \u6574\u53EA\u516C\u9E21", "meat": true }, { "n": "\u56DB\u5B63\u7D20\u679C\u7BEE", "k": "\u7EC4\u5408", "lv": 10, "d": "\u56DB\u65F6\u6709\u5E8F\uFF0C\u5C81\u5C81\u6709\u798F", "meat": false }, { "n": "\u5409\u7965\u83CA\u82B1", "k": "\u9C9C\u82B1", "lv": 10, "d": "\u6E05\u9999\u6DE1\u96C5\uFF0C\u5BC4\u4E00\u4EFD\u60E6\u5FF5", "meat": false }, { "n": "\u6E05\u9999\u9999\u83C7", "k": "\u4F9B\u83DC", "lv": 10, "d": "\u5C71\u95F4\u597D\u98DF\uFF0C\u8D28\u6734\u5FC3\u610F", "meat": false }, { "n": "\u9CA4\u9C7C", "k": "\u8089\u98DF", "lv": 10, "d": "\u6E58\u6F6D\u4E2D\u5143 \xB7 \u9CA4\u9C7C\u4E00\u5C3E", "meat": true }, { "n": "\u6842\u5706\u7EA2\u67A3", "k": "\u6C34\u679C", "lv": 11, "d": "\u613F\u751F\u6D3B\u5706\u6EE1\uFF0C\u65E5\u65E5\u6709\u5149", "meat": false }, { "n": "\u4E00\u76CF\u6842\u82B1\u8336", "k": "\u996E\u6599", "lv": 11, "d": "\u82B1\u9999\u5165\u8336\uFF0C\u5FC3\u6162\u4E0B\u6765", "meat": false }, { "n": "\u7EF5\u751C\u828B\u5934\u7CBF", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 11, "d": "\u8F6F\u7CEF\u4E61\u5473\uFF0C\u8BB0\u5F97\u56DE\u5BB6", "meat": false }, { "n": "\u8349\u9C7C", "k": "\u8089\u98DF", "lv": 11, "d": "\u6E58\u6F6D\u4E2D\u5143 \xB7 \u8349\u9C7C\u4E00\u5473", "meat": true }, { "n": "\u7F24\u7EB7\u4E94\u8272\u679C", "k": "\u7EC4\u5408", "lv": 12, "d": "\u4E94\u8272\u9C9C\u679C\uFF0C\u4E00\u4EFD\u8BA4\u771F", "meat": false }, { "n": "\u6E05\u7096\u767D\u679C", "k": "\u4F9B\u83DC", "lv": 12, "d": "\u6696\u6696\u4E00\u76C5\uFF0C\u5FC3\u610F\u71A8\u5E16", "meat": false }, { "n": "\u7EE3\u7403\u82B1\u7BEE", "k": "\u9C9C\u82B1", "lv": 12, "d": "\u56E2\u56E2\u82B1\u7C07\uFF0C\u6E29\u67D4\u795D\u798F", "meat": false }, { "n": "\u4E94\u82B1\u8089", "k": "\u8089\u98DF", "lv": 12, "d": "\u6E58\u6F6D\u4E2D\u5143 \xB7 \u4E94\u82B1\u4E00\u65B9", "meat": true }, { "n": "\u624B\u4F5C\u798F\u5B57\u997C", "k": "\u70B9\u5FC3", "lv": 13, "d": "\u4E00\u7B14\u4E00\u753B\uFF0C\u90FD\u662F\u597D\u5BD3\u610F", "meat": false }, { "n": "\u6E05\u65B0\u67E0\u6AAC\u6C34", "k": "\u996E\u6599", "lv": 13, "d": "\u6E05\u65B0\u4E00\u523B\uFF0C\u5FC3\u60C5\u660E\u4EAE", "meat": false }, { "n": "\u65F6\u4EE4\u9C9C\u679C\u62FC\u76D8", "k": "\u7EC4\u5408", "lv": 14, "d": "\u5E94\u5B63\u9C9C\u679C\uFF0C\u5FC3\u610F\u6EE1\u76D8", "meat": false }, { "n": "\u7EA2\u67A3\u94F6\u8033\u7FB9", "k": "\u4F9B\u83DC", "lv": 14, "d": "\u7EC6\u5FC3\u6162\u7096\uFF0C\u6E29\u67D4\u76F8\u4F34", "meat": false }, { "n": "\u91D1\u6854\u6EE1\u679D", "k": "\u6C34\u679C", "lv": 15, "d": "\u91D1\u6854\u5C0F\u5C0F\uFF0C\u795D\u798F\u6EE1\u6EE1", "meat": false }, { "n": "\u9999\u751C\u9165\u7CD6", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 15, "d": "\u8F7B\u751C\u4E00\u53E3\uFF0C\u60F3\u8D77\u5BB6\u4E61", "meat": false }, { "n": "\u82B1\u679C\u540C\u5FC3\u793C", "k": "\u7EC4\u5408", "lv": 16, "d": "\u9C9C\u82B1\u4E0E\u65F6\u679C\uFF0C\u628A\u60E6\u5FF5\u88C5\u597D", "meat": false }, { "n": "\u6E05\u751C\u83B2\u5B50\u7FB9", "k": "\u4F9B\u83DC", "lv": 16, "d": "\u6E05\u751C\u7EC6\u817B\uFF0C\u5FC3\u610F\u7EF5\u957F", "meat": false }, { "n": "\u4E91\u96FE\u4E4C\u9F99", "k": "\u996E\u6599", "lv": 17, "d": "\u5C71\u95F4\u8336\u9999\uFF0C\u4E00\u76CF\u95EE\u5019", "meat": false }, { "n": "\u559C\u4E50\u9165\u70B9\u76D2", "k": "\u70B9\u5FC3", "lv": 17, "d": "\u516D\u5473\u70B9\u5FC3\uFF0C\u5206\u4EAB\u5C0F\u5C0F\u6B22\u559C", "meat": false }, { "n": "\u56DB\u65F6\u767E\u82B1\u4F9B", "k": "\u9C9C\u82B1", "lv": 18, "d": "\u56DB\u65F6\u6709\u82B1\uFF0C\u5904\u5904\u6709\u5FF5", "meat": false }, { "n": "\u4E30\u76DB\u7D20\u658B\u793C", "k": "\u7EC4\u5408", "lv": 18, "d": "\u6E05\u4F9B\u4E3A\u793C\uFF0C\u4E0D\u5728\u8D35\u91CD", "meat": false }, { "n": "\u5BB6\u4E61\u98CE\u5473\u793C", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 19, "d": "\u628A\u4E61\u97F3\u4E61\u5473\uFF0C\u8BA4\u771F\u88C5\u8FDB\u5FC3\u610F", "meat": false }, { "n": "\u6EE1\u613F\u7D20\u679C\u793C", "k": "\u7EC4\u5408", "lv": 20, "d": "\u4E30\u76DB\u662F\u4EEA\u5F0F\uFF0C\u771F\u5FC3\u624D\u73CD\u8D35", "meat": false }], "\u5DF4\u8700": [{ "n": "\u5E73\u5B89\u82F9\u679C", "k": "\u6C34\u679C", "lv": 1, "d": "\u5E73\u5E73\u5B89\u5B89\uFF0C\u987A\u987A\u5F53\u5F53", "meat": false }, { "n": "\u5927\u5409\u67D1\u6A58", "k": "\u6C34\u679C", "lv": 1, "d": "\u5927\u5409\u5927\u5229\uFF0C\u597D\u4E8B\u53D1\u751F", "meat": false }, { "n": "\u6E05\u9999\u8317\u8336", "k": "\u996E\u6599", "lv": 1, "d": "\u4E00\u76CF\u6E05\u8336\uFF0C\u4E00\u5FF5\u5FC3\u8BDA", "meat": false }, { "n": "\u5C71\u6CC9\u51C0\u6C34", "k": "\u996E\u6599", "lv": 1, "d": "\u6E05\u6E05\u51C0\u51C0\uFF0C\u5FC3\u610F\u7EAF\u7CB9", "meat": false }, { "n": "\u65F6\u4EE4\u7D20\u83DC", "k": "\u4F9B\u83DC", "lv": 1, "d": "\u5E94\u65F6\u800C\u98DF\uFF0C\u81EA\u7136\u6B22\u559C", "meat": false }, { "n": "\u9C9C\u82B1\u4E00\u675F", "k": "\u9C9C\u82B1", "lv": 1, "d": "\u82B1\u5F00\u89C1\u559C\uFF0C\u5FC3\u751F\u7F8E\u597D", "meat": false }, { "n": "\u53F6\u513F\u7C91", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 2, "d": "\u4E00\u4EFD\u5730\u9053\u7684\u5BB6\u4E61\u5FC3\u610F", "meat": false }, { "n": "\u5982\u610F\u9999\u8549", "k": "\u6C34\u679C", "lv": 2, "d": "\u628A\u65E5\u5E38\u7684\u751C\uFF0C\u5206\u4EAB\u7ED9\u660E\u5929", "meat": false }, { "n": "\u798F\u6C14\u53D1\u7CD5", "k": "\u70B9\u5FC3", "lv": 3, "d": "\u6B65\u6B65\u9AD8\u5347\uFF0C\u798F\u6C14\u6EE1\u6EE1", "meat": false }, { "n": "\u56E2\u5706\u8461\u8404", "k": "\u6C34\u679C", "lv": 3, "d": "\u4E00\u4E32\u751C\u871C\uFF0C\u4E00\u4EFD\u56E2\u5706", "meat": false }, { "n": "\u6E05\u751C\u8C46\u4E73", "k": "\u996E\u6599", "lv": 3, "d": "\u6E29\u67D4\u65E5\u5E38\uFF0C\u4E5F\u6709\u597D\u5FC3\u610F", "meat": false }, { "n": "\u5409\u7965\u83E0\u841D", "k": "\u6C34\u679C", "lv": 4, "d": "\u91D1\u9EC4\u9C9C\u679C\uFF0C\u559C\u6C14\u6EE1\u6EE1", "meat": false }, { "n": "\u6E05\u9999\u83B2\u82B1", "k": "\u9C9C\u82B1", "lv": 4, "d": "\u4E00\u5FF5\u6E05\u51C0\uFF0C\u82B1\u5F00\u89C1\u559C", "meat": false }, { "n": "\u516B\u5B9D\u7D20\u658B", "k": "\u4F9B\u83DC", "lv": 4, "d": "\u7F24\u7EB7\u7D20\u98DF\uFF0C\u6734\u7D20\u4E30\u76DB", "meat": false }, { "n": "\u957F\u4E50\u5BFF\u6843", "k": "\u70B9\u5FC3", "lv": 5, "d": "\u613F\u957F\u8F88\u5B89\u5EB7\uFF0C\u5C81\u6708\u6E29\u67D4", "meat": false }, { "n": "\u5FC3\u610F\u871C\u6843", "k": "\u6C34\u679C", "lv": 5, "d": "\u6843\u9999\u5FAE\u751C\uFF0C\u751F\u6D3B\u53EF\u7231", "meat": false }, { "n": "\u6E05\u751C\u6930\u5B50", "k": "\u996E\u6599", "lv": 5, "d": "\u6E05\u6DA6\u4E00\u590F\uFF0C\u8F7B\u8F7B\u95EE\u5B89", "meat": false }, { "n": "\u77F3\u69B4\u6EE1\u613F", "k": "\u6C34\u679C", "lv": 6, "d": "\u7C7D\u7C7D\u76F8\u8FDE\uFF0C\u5BB6\u4EBA\u5E38\u4F34", "meat": false }, { "n": "\u9165\u9999\u83B2\u84C9\u997C", "k": "\u70B9\u5FC3", "lv": 6, "d": "\u4E00\u53E3\u7EF5\u751C\uFF0C\u60E6\u5FF5\u5F88\u8FD1", "meat": false }, { "n": "\u6E05\u6DA6\u767E\u5408", "k": "\u9C9C\u82B1", "lv": 6, "d": "\u82B1\u9999\u6E05\u6D45\uFF0C\u767E\u4E8B\u548C\u5408", "meat": false }, { "n": "\u6E05\u9999\u68A8\u679C", "k": "\u6C34\u679C", "lv": 7, "d": "\u5F53\u4EE4\u9C9C\u679C\uFF0C\u7B80\u7B80\u5355\u5355", "meat": false }, { "n": "\u6E05\u7092\u83B2\u85D5", "k": "\u4F9B\u83DC", "lv": 7, "d": "\u5FC3\u610F\u76F8\u8FDE\uFF0C\u6E05\u6E05\u723D\u723D", "meat": false }, { "n": "\u6E05\u65B0\u9752\u56E2", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 7, "d": "\u8282\u6C14\u7684\u6ECB\u5473\uFF0C\u5BB6\u4E61\u7684\u5FF5\u60F3", "meat": false }, { "n": "\u67FF\u4E8B\u5982\u610F", "k": "\u6C34\u679C", "lv": 8, "d": "\u628A\u4E00\u9897\u5C0F\u5C0F\u7684\u5982\u610F\u653E\u5728\u5FC3\u4E0A", "meat": false }, { "n": "\u6842\u82B1\u7C73\u7CD5", "k": "\u70B9\u5FC3", "lv": 8, "d": "\u6842\u9999\u8F7B\u8F7B\uFF0C\u597D\u4E8B\u6E10\u8FD1", "meat": false }, { "n": "\u96C5\u81F4\u5170\u82B1", "k": "\u9C9C\u82B1", "lv": 8, "d": "\u6E05\u96C5\u76F8\u4F34\uFF0C\u4E0D\u8D1F\u4ECA\u65E5", "meat": false }, { "n": "\u7EA2\u5FC3\u706B\u9F99\u679C", "k": "\u6C34\u679C", "lv": 9, "d": "\u4E00\u4EFD\u9C9C\u4EAE\uFF0C\u7167\u89C1\u597D\u5FC3\u60C5", "meat": false }, { "n": "\u798F\u5706\u6C64\u5706", "k": "\u70B9\u5FC3", "lv": 9, "d": "\u56E2\u56E2\u5706\u5706\uFF0C\u65E5\u65E5\u548C\u7F8E", "meat": false }, { "n": "\u9C9C\u69A8\u6A59\u6C41", "k": "\u996E\u6599", "lv": 9, "d": "\u65E5\u5E38\u9C9C\u751C\uFF0C\u4E5F\u503C\u5F97\u73CD\u60DC", "meat": false }, { "n": "\u732A\u5934", "k": "\u8089\u98DF", "lv": 9, "d": "\u6E14\u6C11\u796D\u6602 \xB7 \u732A\u9996\u4E09\u7272", "meat": true }, { "n": "\u56DB\u5B63\u7D20\u679C\u7BEE", "k": "\u7EC4\u5408", "lv": 10, "d": "\u56DB\u65F6\u6709\u5E8F\uFF0C\u5C81\u5C81\u6709\u798F", "meat": false }, { "n": "\u5409\u7965\u83CA\u82B1", "k": "\u9C9C\u82B1", "lv": 10, "d": "\u6E05\u9999\u6DE1\u96C5\uFF0C\u5BC4\u4E00\u4EFD\u60E6\u5FF5", "meat": false }, { "n": "\u6E05\u9999\u9999\u83C7", "k": "\u4F9B\u83DC", "lv": 10, "d": "\u5C71\u95F4\u597D\u98DF\uFF0C\u8D28\u6734\u5FC3\u610F", "meat": false }, { "n": "\u9C7C", "k": "\u8089\u98DF", "lv": 10, "d": "\u6E14\u6C11\u796D\u6602 \xB7 \u9C9C\u9C7C\u4E00\u5C3E", "meat": true }, { "n": "\u6842\u5706\u7EA2\u67A3", "k": "\u6C34\u679C", "lv": 11, "d": "\u613F\u751F\u6D3B\u5706\u6EE1\uFF0C\u65E5\u65E5\u6709\u5149", "meat": false }, { "n": "\u4E00\u76CF\u6842\u82B1\u8336", "k": "\u996E\u6599", "lv": 11, "d": "\u82B1\u9999\u5165\u8336\uFF0C\u5FC3\u6162\u4E0B\u6765", "meat": false }, { "n": "\u7EF5\u751C\u828B\u5934\u7CBF", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 11, "d": "\u8F6F\u7CEF\u4E61\u5473\uFF0C\u8BB0\u5F97\u56DE\u5BB6", "meat": false }, { "n": "\u9E21", "k": "\u8089\u98DF", "lv": 11, "d": "\u79B9\u738B\u796D\u7940 \xB7 \u9E21\u4F5C\u4E2D\u4F9B", "meat": true }, { "n": "\u7F24\u7EB7\u4E94\u8272\u679C", "k": "\u7EC4\u5408", "lv": 12, "d": "\u4E94\u8272\u9C9C\u679C\uFF0C\u4E00\u4EFD\u8BA4\u771F", "meat": false }, { "n": "\u6E05\u7096\u767D\u679C", "k": "\u4F9B\u83DC", "lv": 12, "d": "\u6696\u6696\u4E00\u76C5\uFF0C\u5FC3\u610F\u71A8\u5E16", "meat": false }, { "n": "\u7EE3\u7403\u82B1\u7BEE", "k": "\u9C9C\u82B1", "lv": 12, "d": "\u56E2\u56E2\u82B1\u7C07\uFF0C\u6E29\u67D4\u795D\u798F", "meat": false }, { "n": "\u732A\u8089", "k": "\u8089\u98DF", "lv": 12, "d": "\u79B9\u738B\u796D\u7940 \xB7 \u732A\u8089\u4FA7\u4F9B", "meat": true }, { "n": "\u624B\u4F5C\u798F\u5B57\u997C", "k": "\u70B9\u5FC3", "lv": 13, "d": "\u4E00\u7B14\u4E00\u753B\uFF0C\u90FD\u662F\u597D\u5BD3\u610F", "meat": false }, { "n": "\u6E05\u65B0\u67E0\u6AAC\u6C34", "k": "\u996E\u6599", "lv": 13, "d": "\u6E05\u65B0\u4E00\u523B\uFF0C\u5FC3\u60C5\u660E\u4EAE", "meat": false }, { "n": "\u7F8A\u8089", "k": "\u8089\u98DF", "lv": 13, "d": "\u79B9\u738B\u796D\u7940 \xB7 \u7F8A\u8089\u4FA7\u4F9B", "meat": true }, { "n": "\u65F6\u4EE4\u9C9C\u679C\u62FC\u76D8", "k": "\u7EC4\u5408", "lv": 14, "d": "\u5E94\u5B63\u9C9C\u679C\uFF0C\u5FC3\u610F\u6EE1\u76D8", "meat": false }, { "n": "\u7EA2\u67A3\u94F6\u8033\u7FB9", "k": "\u4F9B\u83DC", "lv": 14, "d": "\u7EC6\u5FC3\u6162\u7096\uFF0C\u6E29\u67D4\u76F8\u4F34", "meat": false }, { "n": "\u91D1\u6854\u6EE1\u679D", "k": "\u6C34\u679C", "lv": 15, "d": "\u91D1\u6854\u5C0F\u5C0F\uFF0C\u795D\u798F\u6EE1\u6EE1", "meat": false }, { "n": "\u9999\u751C\u9165\u7CD6", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 15, "d": "\u8F7B\u751C\u4E00\u53E3\uFF0C\u60F3\u8D77\u5BB6\u4E61", "meat": false }, { "n": "\u82B1\u679C\u540C\u5FC3\u793C", "k": "\u7EC4\u5408", "lv": 16, "d": "\u9C9C\u82B1\u4E0E\u65F6\u679C\uFF0C\u628A\u60E6\u5FF5\u88C5\u597D", "meat": false }, { "n": "\u6E05\u751C\u83B2\u5B50\u7FB9", "k": "\u4F9B\u83DC", "lv": 16, "d": "\u6E05\u751C\u7EC6\u817B\uFF0C\u5FC3\u610F\u7EF5\u957F", "meat": false }, { "n": "\u4E91\u96FE\u4E4C\u9F99", "k": "\u996E\u6599", "lv": 17, "d": "\u5C71\u95F4\u8336\u9999\uFF0C\u4E00\u76CF\u95EE\u5019", "meat": false }, { "n": "\u559C\u4E50\u9165\u70B9\u76D2", "k": "\u70B9\u5FC3", "lv": 17, "d": "\u516D\u5473\u70B9\u5FC3\uFF0C\u5206\u4EAB\u5C0F\u5C0F\u6B22\u559C", "meat": false }, { "n": "\u56DB\u65F6\u767E\u82B1\u4F9B", "k": "\u9C9C\u82B1", "lv": 18, "d": "\u56DB\u65F6\u6709\u82B1\uFF0C\u5904\u5904\u6709\u5FF5", "meat": false }, { "n": "\u4E30\u76DB\u7D20\u658B\u793C", "k": "\u7EC4\u5408", "lv": 18, "d": "\u6E05\u4F9B\u4E3A\u793C\uFF0C\u4E0D\u5728\u8D35\u91CD", "meat": false }, { "n": "\u5BB6\u4E61\u98CE\u5473\u793C", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 19, "d": "\u628A\u4E61\u97F3\u4E61\u5473\uFF0C\u8BA4\u771F\u88C5\u8FDB\u5FC3\u610F", "meat": false }, { "n": "\u6EE1\u613F\u7D20\u679C\u793C", "k": "\u7EC4\u5408", "lv": 20, "d": "\u4E30\u76DB\u662F\u4EEA\u5F0F\uFF0C\u771F\u5FC3\u624D\u73CD\u8D35", "meat": false }], "\u534E\u5317/\u4E1C\u5317": [{ "n": "\u5E73\u5B89\u82F9\u679C", "k": "\u6C34\u679C", "lv": 1, "d": "\u5E73\u5E73\u5B89\u5B89\uFF0C\u987A\u987A\u5F53\u5F53", "meat": false }, { "n": "\u5927\u5409\u67D1\u6A58", "k": "\u6C34\u679C", "lv": 1, "d": "\u5927\u5409\u5927\u5229\uFF0C\u597D\u4E8B\u53D1\u751F", "meat": false }, { "n": "\u6E05\u9999\u8317\u8336", "k": "\u996E\u6599", "lv": 1, "d": "\u4E00\u76CF\u6E05\u8336\uFF0C\u4E00\u5FF5\u5FC3\u8BDA", "meat": false }, { "n": "\u5C71\u6CC9\u51C0\u6C34", "k": "\u996E\u6599", "lv": 1, "d": "\u6E05\u6E05\u51C0\u51C0\uFF0C\u5FC3\u610F\u7EAF\u7CB9", "meat": false }, { "n": "\u65F6\u4EE4\u7D20\u83DC", "k": "\u4F9B\u83DC", "lv": 1, "d": "\u5E94\u65F6\u800C\u98DF\uFF0C\u81EA\u7136\u6B22\u559C", "meat": false }, { "n": "\u9C9C\u82B1\u4E00\u675F", "k": "\u9C9C\u82B1", "lv": 1, "d": "\u82B1\u5F00\u89C1\u559C\uFF0C\u5FC3\u751F\u7F8E\u597D", "meat": false }, { "n": "\u67A3\u7CD5", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 2, "d": "\u4E00\u4EFD\u5730\u9053\u7684\u5BB6\u4E61\u5FC3\u610F", "meat": false }, { "n": "\u5982\u610F\u9999\u8549", "k": "\u6C34\u679C", "lv": 2, "d": "\u628A\u65E5\u5E38\u7684\u751C\uFF0C\u5206\u4EAB\u7ED9\u660E\u5929", "meat": false }, { "n": "\u798F\u6C14\u53D1\u7CD5", "k": "\u70B9\u5FC3", "lv": 3, "d": "\u6B65\u6B65\u9AD8\u5347\uFF0C\u798F\u6C14\u6EE1\u6EE1", "meat": false }, { "n": "\u56E2\u5706\u8461\u8404", "k": "\u6C34\u679C", "lv": 3, "d": "\u4E00\u4E32\u751C\u871C\uFF0C\u4E00\u4EFD\u56E2\u5706", "meat": false }, { "n": "\u6E05\u751C\u8C46\u4E73", "k": "\u996E\u6599", "lv": 3, "d": "\u6E29\u67D4\u65E5\u5E38\uFF0C\u4E5F\u6709\u597D\u5FC3\u610F", "meat": false }, { "n": "\u5409\u7965\u83E0\u841D", "k": "\u6C34\u679C", "lv": 4, "d": "\u91D1\u9EC4\u9C9C\u679C\uFF0C\u559C\u6C14\u6EE1\u6EE1", "meat": false }, { "n": "\u6E05\u9999\u83B2\u82B1", "k": "\u9C9C\u82B1", "lv": 4, "d": "\u4E00\u5FF5\u6E05\u51C0\uFF0C\u82B1\u5F00\u89C1\u559C", "meat": false }, { "n": "\u516B\u5B9D\u7D20\u658B", "k": "\u4F9B\u83DC", "lv": 4, "d": "\u7F24\u7EB7\u7D20\u98DF\uFF0C\u6734\u7D20\u4E30\u76DB", "meat": false }, { "n": "\u957F\u4E50\u5BFF\u6843", "k": "\u70B9\u5FC3", "lv": 5, "d": "\u613F\u957F\u8F88\u5B89\u5EB7\uFF0C\u5C81\u6708\u6E29\u67D4", "meat": false }, { "n": "\u5FC3\u610F\u871C\u6843", "k": "\u6C34\u679C", "lv": 5, "d": "\u6843\u9999\u5FAE\u751C\uFF0C\u751F\u6D3B\u53EF\u7231", "meat": false }, { "n": "\u6E05\u751C\u6930\u5B50", "k": "\u996E\u6599", "lv": 5, "d": "\u6E05\u6DA6\u4E00\u590F\uFF0C\u8F7B\u8F7B\u95EE\u5B89", "meat": false }, { "n": "\u77F3\u69B4\u6EE1\u613F", "k": "\u6C34\u679C", "lv": 6, "d": "\u7C7D\u7C7D\u76F8\u8FDE\uFF0C\u5BB6\u4EBA\u5E38\u4F34", "meat": false }, { "n": "\u9165\u9999\u83B2\u84C9\u997C", "k": "\u70B9\u5FC3", "lv": 6, "d": "\u4E00\u53E3\u7EF5\u751C\uFF0C\u60E6\u5FF5\u5F88\u8FD1", "meat": false }, { "n": "\u6E05\u6DA6\u767E\u5408", "k": "\u9C9C\u82B1", "lv": 6, "d": "\u82B1\u9999\u6E05\u6D45\uFF0C\u767E\u4E8B\u548C\u5408", "meat": false }, { "n": "\u6E05\u9999\u68A8\u679C", "k": "\u6C34\u679C", "lv": 7, "d": "\u5F53\u4EE4\u9C9C\u679C\uFF0C\u7B80\u7B80\u5355\u5355", "meat": false }, { "n": "\u6E05\u7092\u83B2\u85D5", "k": "\u4F9B\u83DC", "lv": 7, "d": "\u5FC3\u610F\u76F8\u8FDE\uFF0C\u6E05\u6E05\u723D\u723D", "meat": false }, { "n": "\u6E05\u65B0\u9752\u56E2", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 7, "d": "\u8282\u6C14\u7684\u6ECB\u5473\uFF0C\u5BB6\u4E61\u7684\u5FF5\u60F3", "meat": false }, { "n": "\u67FF\u4E8B\u5982\u610F", "k": "\u6C34\u679C", "lv": 8, "d": "\u628A\u4E00\u9897\u5C0F\u5C0F\u7684\u5982\u610F\u653E\u5728\u5FC3\u4E0A", "meat": false }, { "n": "\u6842\u82B1\u7C73\u7CD5", "k": "\u70B9\u5FC3", "lv": 8, "d": "\u6842\u9999\u8F7B\u8F7B\uFF0C\u597D\u4E8B\u6E10\u8FD1", "meat": false }, { "n": "\u96C5\u81F4\u5170\u82B1", "k": "\u9C9C\u82B1", "lv": 8, "d": "\u6E05\u96C5\u76F8\u4F34\uFF0C\u4E0D\u8D1F\u4ECA\u65E5", "meat": false }, { "n": "\u7EA2\u5FC3\u706B\u9F99\u679C", "k": "\u6C34\u679C", "lv": 9, "d": "\u4E00\u4EFD\u9C9C\u4EAE\uFF0C\u7167\u89C1\u597D\u5FC3\u60C5", "meat": false }, { "n": "\u798F\u5706\u6C64\u5706", "k": "\u70B9\u5FC3", "lv": 9, "d": "\u56E2\u56E2\u5706\u5706\uFF0C\u65E5\u65E5\u548C\u7F8E", "meat": false }, { "n": "\u9C9C\u69A8\u6A59\u6C41", "k": "\u996E\u6599", "lv": 9, "d": "\u65E5\u5E38\u9C9C\u751C\uFF0C\u4E5F\u503C\u5F97\u73CD\u60DC", "meat": false }, { "n": "\u732A\u5934", "k": "\u8089\u98DF", "lv": 9, "d": "\u5A01\u6D77\u7076\u795E \xB7 \u732A\u5934\u4E3B\u4F9B", "meat": true }, { "n": "\u56DB\u5B63\u7D20\u679C\u7BEE", "k": "\u7EC4\u5408", "lv": 10, "d": "\u56DB\u65F6\u6709\u5E8F\uFF0C\u5C81\u5C81\u6709\u798F", "meat": false }, { "n": "\u5409\u7965\u83CA\u82B1", "k": "\u9C9C\u82B1", "lv": 10, "d": "\u6E05\u9999\u6DE1\u96C5\uFF0C\u5BC4\u4E00\u4EFD\u60E6\u5FF5", "meat": false }, { "n": "\u6E05\u9999\u9999\u83C7", "k": "\u4F9B\u83DC", "lv": 10, "d": "\u5C71\u95F4\u597D\u98DF\uFF0C\u8D28\u6734\u5FC3\u610F", "meat": false }, { "n": "\u9E21", "k": "\u8089\u98DF", "lv": 10, "d": "\u5A01\u6D77\u7076\u795E \xB7 \u6574\u9E21\u4E00\u76D8", "meat": true }, { "n": "\u6842\u5706\u7EA2\u67A3", "k": "\u6C34\u679C", "lv": 11, "d": "\u613F\u751F\u6D3B\u5706\u6EE1\uFF0C\u65E5\u65E5\u6709\u5149", "meat": false }, { "n": "\u4E00\u76CF\u6842\u82B1\u8336", "k": "\u996E\u6599", "lv": 11, "d": "\u82B1\u9999\u5165\u8336\uFF0C\u5FC3\u6162\u4E0B\u6765", "meat": false }, { "n": "\u7EF5\u751C\u828B\u5934\u7CBF", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 11, "d": "\u8F6F\u7CEF\u4E61\u5473\uFF0C\u8BB0\u5F97\u56DE\u5BB6", "meat": false }, { "n": "\u9E2D\u8089", "k": "\u8089\u98DF", "lv": 11, "d": "\u5A01\u6D77\u7076\u795E \xB7 \u9E2D\u8089\u4E00\u5473", "meat": true }, { "n": "\u7F24\u7EB7\u4E94\u8272\u679C", "k": "\u7EC4\u5408", "lv": 12, "d": "\u4E94\u8272\u9C9C\u679C\uFF0C\u4E00\u4EFD\u8BA4\u771F", "meat": false }, { "n": "\u6E05\u7096\u767D\u679C", "k": "\u4F9B\u83DC", "lv": 12, "d": "\u6696\u6696\u4E00\u76C5\uFF0C\u5FC3\u610F\u71A8\u5E16", "meat": false }, { "n": "\u7EE3\u7403\u82B1\u7BEE", "k": "\u9C9C\u82B1", "lv": 12, "d": "\u56E2\u56E2\u82B1\u7C07\uFF0C\u6E29\u67D4\u795D\u798F", "meat": false }, { "n": "\u9C7C", "k": "\u8089\u98DF", "lv": 12, "d": "\u5A01\u6D77\u7076\u795E \xB7 \u9C9C\u9C7C\u4E00\u5C3E", "meat": true }, { "n": "\u732A\u8089", "k": "\u8089\u98DF", "lv": 12, "d": "\u4E1C\u5317\u796D\u7956 \xB7 \u732A\u8089\u4E00\u65B9", "meat": true }, { "n": "\u624B\u4F5C\u798F\u5B57\u997C", "k": "\u70B9\u5FC3", "lv": 13, "d": "\u4E00\u7B14\u4E00\u753B\uFF0C\u90FD\u662F\u597D\u5BD3\u610F", "meat": false }, { "n": "\u6E05\u65B0\u67E0\u6AAC\u6C34", "k": "\u996E\u6599", "lv": 13, "d": "\u6E05\u65B0\u4E00\u523B\uFF0C\u5FC3\u60C5\u660E\u4EAE", "meat": false }, { "n": "\u7F8A\u8089", "k": "\u8089\u98DF", "lv": 13, "d": "\u4E1C\u5317\u796D\u7956 \xB7 \u7F8A\u8089\u4E00\u5473", "meat": true }, { "n": "\u65F6\u4EE4\u9C9C\u679C\u62FC\u76D8", "k": "\u7EC4\u5408", "lv": 14, "d": "\u5E94\u5B63\u9C9C\u679C\uFF0C\u5FC3\u610F\u6EE1\u76D8", "meat": false }, { "n": "\u7EA2\u67A3\u94F6\u8033\u7FB9", "k": "\u4F9B\u83DC", "lv": 14, "d": "\u7EC6\u5FC3\u6162\u7096\uFF0C\u6E29\u67D4\u76F8\u4F34", "meat": false }, { "n": "\u91D1\u6854\u6EE1\u679D", "k": "\u6C34\u679C", "lv": 15, "d": "\u91D1\u6854\u5C0F\u5C0F\uFF0C\u795D\u798F\u6EE1\u6EE1", "meat": false }, { "n": "\u9999\u751C\u9165\u7CD6", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 15, "d": "\u8F7B\u751C\u4E00\u53E3\uFF0C\u60F3\u8D77\u5BB6\u4E61", "meat": false }, { "n": "\u82B1\u679C\u540C\u5FC3\u793C", "k": "\u7EC4\u5408", "lv": 16, "d": "\u9C9C\u82B1\u4E0E\u65F6\u679C\uFF0C\u628A\u60E6\u5FF5\u88C5\u597D", "meat": false }, { "n": "\u6E05\u751C\u83B2\u5B50\u7FB9", "k": "\u4F9B\u83DC", "lv": 16, "d": "\u6E05\u751C\u7EC6\u817B\uFF0C\u5FC3\u610F\u7EF5\u957F", "meat": false }, { "n": "\u4E91\u96FE\u4E4C\u9F99", "k": "\u996E\u6599", "lv": 17, "d": "\u5C71\u95F4\u8336\u9999\uFF0C\u4E00\u76CF\u95EE\u5019", "meat": false }, { "n": "\u559C\u4E50\u9165\u70B9\u76D2", "k": "\u70B9\u5FC3", "lv": 17, "d": "\u516D\u5473\u70B9\u5FC3\uFF0C\u5206\u4EAB\u5C0F\u5C0F\u6B22\u559C", "meat": false }, { "n": "\u56DB\u65F6\u767E\u82B1\u4F9B", "k": "\u9C9C\u82B1", "lv": 18, "d": "\u56DB\u65F6\u6709\u82B1\uFF0C\u5904\u5904\u6709\u5FF5", "meat": false }, { "n": "\u4E30\u76DB\u7D20\u658B\u793C", "k": "\u7EC4\u5408", "lv": 18, "d": "\u6E05\u4F9B\u4E3A\u793C\uFF0C\u4E0D\u5728\u8D35\u91CD", "meat": false }, { "n": "\u5BB6\u4E61\u98CE\u5473\u793C", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 19, "d": "\u628A\u4E61\u97F3\u4E61\u5473\uFF0C\u8BA4\u771F\u88C5\u8FDB\u5FC3\u610F", "meat": false }, { "n": "\u6EE1\u613F\u7D20\u679C\u793C", "k": "\u7EC4\u5408", "lv": 20, "d": "\u4E30\u76DB\u662F\u4EEA\u5F0F\uFF0C\u771F\u5FC3\u624D\u73CD\u8D35", "meat": false }], "\u897F\u5317\u9655\u7518": [{ "n": "\u5E73\u5B89\u82F9\u679C", "k": "\u6C34\u679C", "lv": 1, "d": "\u5E73\u5E73\u5B89\u5B89\uFF0C\u987A\u987A\u5F53\u5F53", "meat": false }, { "n": "\u5927\u5409\u67D1\u6A58", "k": "\u6C34\u679C", "lv": 1, "d": "\u5927\u5409\u5927\u5229\uFF0C\u597D\u4E8B\u53D1\u751F", "meat": false }, { "n": "\u6E05\u9999\u8317\u8336", "k": "\u996E\u6599", "lv": 1, "d": "\u4E00\u76CF\u6E05\u8336\uFF0C\u4E00\u5FF5\u5FC3\u8BDA", "meat": false }, { "n": "\u5C71\u6CC9\u51C0\u6C34", "k": "\u996E\u6599", "lv": 1, "d": "\u6E05\u6E05\u51C0\u51C0\uFF0C\u5FC3\u610F\u7EAF\u7CB9", "meat": false }, { "n": "\u65F6\u4EE4\u7D20\u83DC", "k": "\u4F9B\u83DC", "lv": 1, "d": "\u5E94\u65F6\u800C\u98DF\uFF0C\u81EA\u7136\u6B22\u559C", "meat": false }, { "n": "\u9C9C\u82B1\u4E00\u675F", "k": "\u9C9C\u82B1", "lv": 1, "d": "\u82B1\u5F00\u89C1\u559C\uFF0C\u5FC3\u751F\u7F8E\u597D", "meat": false }, { "n": "\u82B1\u998D", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 2, "d": "\u4E00\u4EFD\u5730\u9053\u7684\u5BB6\u4E61\u5FC3\u610F", "meat": false }, { "n": "\u5982\u610F\u9999\u8549", "k": "\u6C34\u679C", "lv": 2, "d": "\u628A\u65E5\u5E38\u7684\u751C\uFF0C\u5206\u4EAB\u7ED9\u660E\u5929", "meat": false }, { "n": "\u798F\u6C14\u53D1\u7CD5", "k": "\u70B9\u5FC3", "lv": 3, "d": "\u6B65\u6B65\u9AD8\u5347\uFF0C\u798F\u6C14\u6EE1\u6EE1", "meat": false }, { "n": "\u56E2\u5706\u8461\u8404", "k": "\u6C34\u679C", "lv": 3, "d": "\u4E00\u4E32\u751C\u871C\uFF0C\u4E00\u4EFD\u56E2\u5706", "meat": false }, { "n": "\u6E05\u751C\u8C46\u4E73", "k": "\u996E\u6599", "lv": 3, "d": "\u6E29\u67D4\u65E5\u5E38\uFF0C\u4E5F\u6709\u597D\u5FC3\u610F", "meat": false }, { "n": "\u5409\u7965\u83E0\u841D", "k": "\u6C34\u679C", "lv": 4, "d": "\u91D1\u9EC4\u9C9C\u679C\uFF0C\u559C\u6C14\u6EE1\u6EE1", "meat": false }, { "n": "\u6E05\u9999\u83B2\u82B1", "k": "\u9C9C\u82B1", "lv": 4, "d": "\u4E00\u5FF5\u6E05\u51C0\uFF0C\u82B1\u5F00\u89C1\u559C", "meat": false }, { "n": "\u516B\u5B9D\u7D20\u658B", "k": "\u4F9B\u83DC", "lv": 4, "d": "\u7F24\u7EB7\u7D20\u98DF\uFF0C\u6734\u7D20\u4E30\u76DB", "meat": false }, { "n": "\u957F\u4E50\u5BFF\u6843", "k": "\u70B9\u5FC3", "lv": 5, "d": "\u613F\u957F\u8F88\u5B89\u5EB7\uFF0C\u5C81\u6708\u6E29\u67D4", "meat": false }, { "n": "\u5FC3\u610F\u871C\u6843", "k": "\u6C34\u679C", "lv": 5, "d": "\u6843\u9999\u5FAE\u751C\uFF0C\u751F\u6D3B\u53EF\u7231", "meat": false }, { "n": "\u6E05\u751C\u6930\u5B50", "k": "\u996E\u6599", "lv": 5, "d": "\u6E05\u6DA6\u4E00\u590F\uFF0C\u8F7B\u8F7B\u95EE\u5B89", "meat": false }, { "n": "\u77F3\u69B4\u6EE1\u613F", "k": "\u6C34\u679C", "lv": 6, "d": "\u7C7D\u7C7D\u76F8\u8FDE\uFF0C\u5BB6\u4EBA\u5E38\u4F34", "meat": false }, { "n": "\u9165\u9999\u83B2\u84C9\u997C", "k": "\u70B9\u5FC3", "lv": 6, "d": "\u4E00\u53E3\u7EF5\u751C\uFF0C\u60E6\u5FF5\u5F88\u8FD1", "meat": false }, { "n": "\u6E05\u6DA6\u767E\u5408", "k": "\u9C9C\u82B1", "lv": 6, "d": "\u82B1\u9999\u6E05\u6D45\uFF0C\u767E\u4E8B\u548C\u5408", "meat": false }, { "n": "\u6E05\u9999\u68A8\u679C", "k": "\u6C34\u679C", "lv": 7, "d": "\u5F53\u4EE4\u9C9C\u679C\uFF0C\u7B80\u7B80\u5355\u5355", "meat": false }, { "n": "\u6E05\u7092\u83B2\u85D5", "k": "\u4F9B\u83DC", "lv": 7, "d": "\u5FC3\u610F\u76F8\u8FDE\uFF0C\u6E05\u6E05\u723D\u723D", "meat": false }, { "n": "\u6E05\u65B0\u9752\u56E2", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 7, "d": "\u8282\u6C14\u7684\u6ECB\u5473\uFF0C\u5BB6\u4E61\u7684\u5FF5\u60F3", "meat": false }, { "n": "\u67FF\u4E8B\u5982\u610F", "k": "\u6C34\u679C", "lv": 8, "d": "\u628A\u4E00\u9897\u5C0F\u5C0F\u7684\u5982\u610F\u653E\u5728\u5FC3\u4E0A", "meat": false }, { "n": "\u6842\u82B1\u7C73\u7CD5", "k": "\u70B9\u5FC3", "lv": 8, "d": "\u6842\u9999\u8F7B\u8F7B\uFF0C\u597D\u4E8B\u6E10\u8FD1", "meat": false }, { "n": "\u96C5\u81F4\u5170\u82B1", "k": "\u9C9C\u82B1", "lv": 8, "d": "\u6E05\u96C5\u76F8\u4F34\uFF0C\u4E0D\u8D1F\u4ECA\u65E5", "meat": false }, { "n": "\u7EA2\u5FC3\u706B\u9F99\u679C", "k": "\u6C34\u679C", "lv": 9, "d": "\u4E00\u4EFD\u9C9C\u4EAE\uFF0C\u7167\u89C1\u597D\u5FC3\u60C5", "meat": false }, { "n": "\u798F\u5706\u6C64\u5706", "k": "\u70B9\u5FC3", "lv": 9, "d": "\u56E2\u56E2\u5706\u5706\uFF0C\u65E5\u65E5\u548C\u7F8E", "meat": false }, { "n": "\u9C9C\u69A8\u6A59\u6C41", "k": "\u996E\u6599", "lv": 9, "d": "\u65E5\u5E38\u9C9C\u751C\uFF0C\u4E5F\u503C\u5F97\u73CD\u60DC", "meat": false }, { "n": "\u56DB\u5B63\u7D20\u679C\u7BEE", "k": "\u7EC4\u5408", "lv": 10, "d": "\u56DB\u65F6\u6709\u5E8F\uFF0C\u5C81\u5C81\u6709\u798F", "meat": false }, { "n": "\u5409\u7965\u83CA\u82B1", "k": "\u9C9C\u82B1", "lv": 10, "d": "\u6E05\u9999\u6DE1\u96C5\uFF0C\u5BC4\u4E00\u4EFD\u60E6\u5FF5", "meat": false }, { "n": "\u6E05\u9999\u9999\u83C7", "k": "\u4F9B\u83DC", "lv": 10, "d": "\u5C71\u95F4\u597D\u98DF\uFF0C\u8D28\u6734\u5FC3\u610F", "meat": false }, { "n": "\u6842\u5706\u7EA2\u67A3", "k": "\u6C34\u679C", "lv": 11, "d": "\u613F\u751F\u6D3B\u5706\u6EE1\uFF0C\u65E5\u65E5\u6709\u5149", "meat": false }, { "n": "\u4E00\u76CF\u6842\u82B1\u8336", "k": "\u996E\u6599", "lv": 11, "d": "\u82B1\u9999\u5165\u8336\uFF0C\u5FC3\u6162\u4E0B\u6765", "meat": false }, { "n": "\u7EF5\u751C\u828B\u5934\u7CBF", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 11, "d": "\u8F6F\u7CEF\u4E61\u5473\uFF0C\u8BB0\u5F97\u56DE\u5BB6", "meat": false }, { "n": "\u7F24\u7EB7\u4E94\u8272\u679C", "k": "\u7EC4\u5408", "lv": 12, "d": "\u4E94\u8272\u9C9C\u679C\uFF0C\u4E00\u4EFD\u8BA4\u771F", "meat": false }, { "n": "\u6E05\u7096\u767D\u679C", "k": "\u4F9B\u83DC", "lv": 12, "d": "\u6696\u6696\u4E00\u76C5\uFF0C\u5FC3\u610F\u71A8\u5E16", "meat": false }, { "n": "\u7EE3\u7403\u82B1\u7BEE", "k": "\u9C9C\u82B1", "lv": 12, "d": "\u56E2\u56E2\u82B1\u7C07\uFF0C\u6E29\u67D4\u795D\u798F", "meat": false }, { "n": "\u624B\u4F5C\u798F\u5B57\u997C", "k": "\u70B9\u5FC3", "lv": 13, "d": "\u4E00\u7B14\u4E00\u753B\uFF0C\u90FD\u662F\u597D\u5BD3\u610F", "meat": false }, { "n": "\u6E05\u65B0\u67E0\u6AAC\u6C34", "k": "\u996E\u6599", "lv": 13, "d": "\u6E05\u65B0\u4E00\u523B\uFF0C\u5FC3\u60C5\u660E\u4EAE", "meat": false }, { "n": "\u65F6\u4EE4\u9C9C\u679C\u62FC\u76D8", "k": "\u7EC4\u5408", "lv": 14, "d": "\u5E94\u5B63\u9C9C\u679C\uFF0C\u5FC3\u610F\u6EE1\u76D8", "meat": false }, { "n": "\u7EA2\u67A3\u94F6\u8033\u7FB9", "k": "\u4F9B\u83DC", "lv": 14, "d": "\u7EC6\u5FC3\u6162\u7096\uFF0C\u6E29\u67D4\u76F8\u4F34", "meat": false }, { "n": "\u91D1\u6854\u6EE1\u679D", "k": "\u6C34\u679C", "lv": 15, "d": "\u91D1\u6854\u5C0F\u5C0F\uFF0C\u795D\u798F\u6EE1\u6EE1", "meat": false }, { "n": "\u9999\u751C\u9165\u7CD6", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 15, "d": "\u8F7B\u751C\u4E00\u53E3\uFF0C\u60F3\u8D77\u5BB6\u4E61", "meat": false }, { "n": "\u82B1\u679C\u540C\u5FC3\u793C", "k": "\u7EC4\u5408", "lv": 16, "d": "\u9C9C\u82B1\u4E0E\u65F6\u679C\uFF0C\u628A\u60E6\u5FF5\u88C5\u597D", "meat": false }, { "n": "\u6E05\u751C\u83B2\u5B50\u7FB9", "k": "\u4F9B\u83DC", "lv": 16, "d": "\u6E05\u751C\u7EC6\u817B\uFF0C\u5FC3\u610F\u7EF5\u957F", "meat": false }, { "n": "\u4E91\u96FE\u4E4C\u9F99", "k": "\u996E\u6599", "lv": 17, "d": "\u5C71\u95F4\u8336\u9999\uFF0C\u4E00\u76CF\u95EE\u5019", "meat": false }, { "n": "\u559C\u4E50\u9165\u70B9\u76D2", "k": "\u70B9\u5FC3", "lv": 17, "d": "\u516D\u5473\u70B9\u5FC3\uFF0C\u5206\u4EAB\u5C0F\u5C0F\u6B22\u559C", "meat": false }, { "n": "\u56DB\u65F6\u767E\u82B1\u4F9B", "k": "\u9C9C\u82B1", "lv": 18, "d": "\u56DB\u65F6\u6709\u82B1\uFF0C\u5904\u5904\u6709\u5FF5", "meat": false }, { "n": "\u4E30\u76DB\u7D20\u658B\u793C", "k": "\u7EC4\u5408", "lv": 18, "d": "\u6E05\u4F9B\u4E3A\u793C\uFF0C\u4E0D\u5728\u8D35\u91CD", "meat": false }, { "n": "\u5BB6\u4E61\u98CE\u5473\u793C", "k": "\u5730\u65B9\u70B9\u5FC3", "lv": 19, "d": "\u628A\u4E61\u97F3\u4E61\u5473\uFF0C\u8BA4\u771F\u88C5\u8FDB\u5FC3\u610F", "meat": false }, { "n": "\u6EE1\u613F\u7D20\u679C\u793C", "k": "\u7EC4\u5408", "lv": 20, "d": "\u4E30\u76DB\u662F\u4EEA\u5F0F\uFF0C\u771F\u5FC3\u624D\u73CD\u8D35", "meat": false }] }, "categories": ["\u5E73\u5B89", "\u7231\u60C5", "\u4E8B\u4E1A", "\u8D22\u5BCC", "\u5065\u5EB7", "\u5B66\u4E1A"], "godMatters": { "\u7389\u7687\u5927\u5E1D": ["\u5E73\u5B89", "\u4E8B\u4E1A", "\u8D22\u5BCC", "\u5065\u5EB7"], "\u592A\u4E0A\u8001\u541B": ["\u5E73\u5B89", "\u5065\u5EB7"], "\u5143\u59CB\u5929\u5C0A": ["\u5E73\u5B89", "\u4E8B\u4E1A"], "\u7075\u5B9D\u5929\u5C0A": ["\u5E73\u5B89", "\u5B66\u4E1A"], "\u771F\u6B66\u5927\u5E1D": ["\u5E73\u5B89", "\u5065\u5EB7", "\u4E8B\u4E1A"], "\u6587\u660C\u5E1D\u541B": ["\u4E8B\u4E1A", "\u5B66\u4E1A"], "\u9B41\u661F": ["\u5B66\u4E1A", "\u4E8B\u4E1A"], "\u5415\u6D1E\u5BBE": ["\u5E73\u5B89", "\u4E8B\u4E1A", "\u5B66\u4E1A"], "\u8D22\u795E\u7237": ["\u8D22\u5BCC", "\u4E8B\u4E1A"], "\u6708\u8001": ["\u7231\u60C5", "\u5E73\u5B89"], "\u5173\u5723\u5E1D\u541B": ["\u4E8B\u4E1A", "\u8D22\u5BCC", "\u5E73\u5B89"], "\u738B\u7075\u5B98": ["\u5E73\u5B89", "\u4E8B\u4E1A"], "\u6597\u59C6\u5143\u541B": ["\u5E73\u5B89", "\u5065\u5EB7"], "\u5F20\u5929\u5E08": ["\u5E73\u5B89", "\u4E8B\u4E1A"], "\u4E18\u5904\u673A": ["\u5E73\u5B89", "\u5065\u5EB7", "\u5B66\u4E1A"], "\u4E1C\u5CB3\u5927\u5E1D": ["\u5E73\u5B89", "\u5065\u5EB7"], "\u91CA\u8FE6\u725F\u5C3C\u4F5B": ["\u5E73\u5B89", "\u5065\u5EB7", "\u5B66\u4E1A"], "\u963F\u5F25\u9640\u4F5B": ["\u5E73\u5B89", "\u5065\u5EB7"], "\u836F\u5E08\u4F5B": ["\u5065\u5EB7", "\u5E73\u5B89"], "\u5F25\u52D2\u4F5B": ["\u5E73\u5B89", "\u8D22\u5BCC"], "\u89C2\u97F3\u83E9\u8428": ["\u5E73\u5B89", "\u5065\u5EB7", "\u7231\u60C5"], "\u6587\u6B8A\u83E9\u8428": ["\u5B66\u4E1A", "\u4E8B\u4E1A", "\u5E73\u5B89"], "\u666E\u8D24\u83E9\u8428": ["\u4E8B\u4E1A", "\u5E73\u5B89"], "\u5730\u85CF\u83E9\u8428": ["\u5E73\u5B89", "\u5065\u5EB7"], "\u97E6\u9A6E\u83E9\u8428": ["\u5E73\u5B89", "\u4E8B\u4E1A"], "\u516D\u7956\u6167\u80FD": ["\u5E73\u5B89", "\u5B66\u4E1A"], "\u6E05\u6C34\u7956\u5E08": ["\u5E73\u5B89", "\u5065\u5EB7"], "\u4E09\u5E73\u7956\u5E08": ["\u5E73\u5B89", "\u5065\u5EB7"], "\u5988\u7956": ["\u5E73\u5B89", "\u5065\u5EB7"], "\u5B89\u6D4E\u5723\u738B": ["\u5E73\u5B89", "\u5065\u5EB7", "\u4E8B\u4E1A"], "\u57CE\u968D\u7237": ["\u5E73\u5B89", "\u4E8B\u4E1A", "\u8D22\u5BCC"], "\u571F\u5730\u516C": ["\u5E73\u5B89", "\u8D22\u5BCC"], "\u4E09\u5C71\u56FD\u738B": ["\u5E73\u5B89", "\u4E8B\u4E1A"], "\u4FDD\u751F\u5927\u5E1D": ["\u5065\u5EB7", "\u5E73\u5B89"], "\u5E7F\u6CFD\u5C0A\u738B": ["\u5E73\u5B89", "\u4E8B\u4E1A"], "\u9648\u9756\u59D1": ["\u5065\u5EB7", "\u5E73\u5B89"], "\u6CE8\u751F\u5A18\u5A18": ["\u5E73\u5B89", "\u5065\u5EB7", "\u7231\u60C5"], "\u864E\u7237": ["\u5E73\u5B89", "\u5065\u5EB7"], "\u5357\u5CB3\u5723\u5E1D": ["\u5E73\u5B89", "\u4E8B\u4E1A", "\u5065\u5EB7"], "\u795D\u878D": ["\u5E73\u5B89", "\u4E8B\u4E1A"], "\u674E\u51B0": ["\u5E73\u5B89", "\u4E8B\u4E1A"], "\u4F0F\u7FB2": ["\u5E73\u5B89", "\u5B66\u4E1A"] }, "godInfo": { "\u7389\u7687\u5927\u5E1D": "\u9053\u6559\u5C0A\u4E3A\u5929\u5EAD\u4E4B\u4E3B\uFF0C\u6C11\u95F4\u4E5F\u89C6\u5176\u7EDF\u5FA1\u8BF8\u795E\u3001\u62A4\u4F51\u82CD\u751F\u3002\u4FE1\u4F17\u591A\u5728\u5E74\u8282\u7948\u5BB6\u5B85\u5E73\u5B89\u3001\u4E8B\u4E1A\u987A\u9042\u3002", "\u592A\u4E0A\u8001\u541B": "\u5373\u8001\u5B50\uFF0C\u88AB\u9053\u6559\u5949\u4E3A\u9053\u5BB6\u59CB\u7956\u4E0E\u4E09\u6E05\u5C0A\u795E\u4E4B\u4E00\uFF0C\u4F20\u8BF4\u8457\u6709\u300A\u9053\u5FB7\u7ECF\u300B\u3002\u4FE1\u4F17\u591A\u7948\u8EAB\u5FC3\u5065\u5EB7\u3001\u5FC3\u5883\u5B89\u5B81\u3002", "\u5143\u59CB\u5929\u5C0A": "\u9053\u6559\u4E09\u6E05\u4E4B\u9996\uFF0C\u8C61\u5F81\u5B87\u5B99\u5F00\u8F9F\u4E0E\u5927\u9053\u672C\u6E90\u3002\u4FE1\u4F17\u5728\u7948\u798F\u6CD5\u4F1A\u4E2D\u591A\u7948\u5E73\u5B89\u3001\u4E8B\u4E1A\u6839\u57FA\u7A33\u56FA\u3002", "\u7075\u5B9D\u5929\u5C0A": "\u9053\u6559\u4E09\u6E05\u4E4B\u4E00\uFF0C\u8F85\u4F50\u5143\u59CB\u5929\u5C0A\u6F14\u8BF4\u9053\u6CD5\u3001\u5EA6\u5316\u4F17\u751F\u3002\u4FE1\u4F17\u5E38\u7948\u5B66\u4E1A\u7CBE\u8FDB\u3001\u5904\u4E8B\u901A\u8FBE\u3002", "\u771F\u6B66\u5927\u5E1D": "\u9053\u6559\u5317\u6781\u7384\u5929\u4E0A\u5E1D\uFF0C\u4F20\u8BF4\u5728\u6B66\u5F53\u5C71\u4FEE\u9053\u6210\u771F\uFF0C\u62A4\u4F51\u5317\u65B9\u4E0E\u4FEE\u884C\u4E4B\u4EBA\u3002\u6C11\u95F4\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u4E0E\u4E8B\u4E1A\u7A33\u8FDB\u3002", "\u6587\u660C\u5E1D\u541B": "\u9053\u6559\u4E0E\u6C11\u95F4\u5171\u5949\u7684\u6587\u8FD0\u4E4B\u795E\uFF0C\u76F8\u4F20\u4E3B\u638C\u7984\u7C4D\u3001\u62A4\u4F51\u8BFB\u4E66\u4EBA\u3002\u65E7\u65F6\u5B66\u5B50\u8D76\u8003\u524D\u591A\u7948\u5B66\u4E1A\u8FDB\u6B65\u3001\u8003\u8BD5\u987A\u5229\u3002", "\u9B41\u661F": "\u4E2D\u56FD\u79D1\u4E3E\u6587\u5316\u4E2D\u7684\u6587\u8FD0\u661F\u795E\uFF0C\u4F20\u8BF4\u4E3B\u5BB0\u6587\u7AE0\u5174\u8870\u3002\u65E7\u65F6\u8BFB\u4E66\u4EBA\u62DC\u9B41\u661F\uFF0C\u7948\u6C42\u5B66\u4E1A\u6709\u6210\u3001\u91D1\u699C\u9898\u540D\u3002", "\u5415\u6D1E\u5BBE": "\u516B\u4ED9\u4E4B\u4E00\uFF0C\u4F20\u8BF4\u5F03\u5112\u4ECE\u9053\u3001\u4E91\u6E38\u6D4E\u4E16\uFF0C\u5E38\u4EE5\u533B\u672F\u4E0E\u4FA0\u4E49\u6276\u52A9\u767E\u59D3\u3002\u6C11\u95F4\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u4E0E\u4E8B\u4E1A\u987A\u9042\u3002", "\u8D22\u795E\u7237": "\u6C11\u95F4\u8D22\u795E\u4FE1\u4EF0\u4EE5\u8D75\u516C\u660E\u6700\u4E3A\u5E38\u89C1\uFF0C\u4F20\u8BF4\u5176\u638C\u7BA1\u8D22\u6E90\u3001\u62A4\u4F51\u5546\u8D3E\u3002\u4FE1\u4F17\u591A\u5728\u5F00\u5E02\u3001\u5E74\u8282\u7948\u4E8B\u4E1A\u987A\u5229\u3001\u8D22\u6E90\u7A33\u5F53\u3002", "\u6708\u8001": "\u6C11\u95F4\u4F20\u8BF4\u4E2D\u638C\u7BA1\u59FB\u7F18\u7684\u795E\u660E\uFF0C\u76F8\u4F20\u4EE5\u7EA2\u7EF3\u7CFB\u5408\u6709\u7F18\u7537\u5973\u3002\u4FE1\u4F17\u591A\u7948\u7231\u60C5\u987A\u9042\u3001\u826F\u7F18\u65E9\u9047\u3001\u5A5A\u59FB\u548C\u5408\u3002", "\u5173\u5723\u5E1D\u541B": "\u4E09\u56FD\u540D\u5C06\u5173\u7FBD\uFF0C\u540E\u4E16\u5C0A\u4E3A\u5FE0\u4E49\u5316\u8EAB\uFF0C\u9053\u6559\u5949\u4E3A\u5173\u5723\u5E1D\u541B\u3002\u5546\u8D3E\u4E0E\u4FE1\u4F17\u591A\u7948\u4E8B\u4E1A\u5B88\u4FE1\u3001\u8D22\u8FD0\u7A33\u5F53\u3001\u5BB6\u5B85\u5E73\u5B89\u3002", "\u738B\u7075\u5B98": "\u9053\u6559\u62A4\u6CD5\u5C0A\u795E\uFF0C\u76F8\u4F20\u9547\u5B88\u5BAB\u89C2\u3001\u7EA0\u5BDF\u5584\u6076\u3001\u62A4\u4F51\u4FEE\u884C\u8005\u3002\u4FE1\u4F17\u591A\u7948\u51FA\u5165\u5E73\u5B89\u3001\u4E8B\u4E1A\u987A\u9042\u3001\u90AA\u795F\u4E0D\u4FB5\u3002", "\u6597\u59C6\u5143\u541B": "\u9053\u6559\u661F\u6597\u4FE1\u4EF0\u7684\u5C0A\u795E\uFF0C\u76F8\u4F20\u4E3A\u5317\u6597\u4E5D\u661F\u4E4B\u6BCD\uFF0C\u638C\u7BA1\u661F\u8FB0\u8FD0\u8F6C\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u3001\u6D88\u707E\u89E3\u5384\u3002", "\u5F20\u5929\u5E08": "\u5373\u5F20\u9053\u9675\uFF0C\u9053\u6559\u6B63\u4E00\u9053\u521B\u59CB\u4EBA\uFF0C\u76F8\u4F20\u5728\u9F99\u864E\u5C71\u7ACB\u6559\u4F20\u6CD5\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5BB6\u5B85\u5B89\u5B81\u3001\u4E8B\u4E1A\u987A\u9042\u3002", "\u4E18\u5904\u673A": "\u91D1\u5143\u65F6\u671F\u5168\u771F\u9053\u9AD8\u9053\uFF0C\u53F7\u957F\u6625\u771F\u4EBA\uFF0C\u66FE\u8FDC\u8D74\u897F\u57DF\u529D\u6B62\u6740\u4F10\u3002\u4FE1\u4F17\u656C\u5176\u6D4E\u4E16\u4E4B\u5FB7\uFF0C\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u4E0E\u5B66\u4E1A\u7CBE\u8FDB\u3002", "\u4E1C\u5CB3\u5927\u5E1D": "\u6CF0\u5C71\u795E\uFF0C\u53E4\u79F0\u4E1C\u5CB3\u5927\u5E1D\uFF0C\u76F8\u4F20\u638C\u7BA1\u751F\u6B7B\u5BFF\u592D\u4E0E\u4EBA\u95F4\u5584\u6076\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u3001\u5BB6\u5B85\u5B89\u5B81\u3002", "\u91CA\u8FE6\u725F\u5C3C\u4F5B": "\u4F5B\u6559\u521B\u59CB\u4EBA\u91CA\u8FE6\u725F\u5C3C\uFF0C\u53E4\u5370\u5EA6\u8FE6\u6BD7\u7F57\u536B\u56FD\u592A\u5B50\uFF0C\u89C9\u609F\u540E\u521B\u7ACB\u4F5B\u6559\u3001\u8BF4\u6CD5\u5EA6\u4F17\u3002\u4FE1\u4F17\u656C\u5176\u667A\u6167\u4E0E\u6148\u60B2\uFF0C\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u3001\u5B66\u4E1A\u660E\u8FBE\u3002", "\u963F\u5F25\u9640\u4F5B": "\u51C0\u571F\u5B97\u4FE1\u4EF0\u7684\u6838\u5FC3\u4F5B\uFF0C\u4F20\u8BF4\u8FC7\u53BB\u4E16\u4E3A\u6CD5\u85CF\u6BD4\u4E18\uFF0C\u53D1\u56DB\u5341\u516B\u613F\u5EFA\u7ACB\u897F\u65B9\u51C0\u571F\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u3001\u4E34\u7EC8\u5B89\u8BE6\u3002", "\u836F\u5E08\u4F5B": "\u4F5B\u6559\u4E1C\u65B9\u51C0\u7409\u7483\u4E16\u754C\u4E4B\u4F5B\uFF0C\u4F20\u8BF4\u53D1\u5341\u4E8C\u5927\u613F\uFF0C\u6551\u5EA6\u4F17\u751F\u8EAB\u5FC3\u75BE\u82E6\u3002\u4FE1\u4F17\u591A\u7948\u5065\u5EB7\u3001\u5E73\u5B89\uFF0C\u4E5F\u63D0\u9192\u60A3\u75C5\u53CA\u65F6\u5C31\u533B\u3002", "\u5F25\u52D2\u4F5B": "\u4F5B\u6559\u4E2D\u7684\u672A\u6765\u4F5B\uFF0C\u4F20\u8BF4\u7EE7\u91CA\u8FE6\u725F\u5C3C\u4E4B\u540E\u4E0B\u751F\u6210\u4F5B\u3001\u9F99\u534E\u4E09\u4F1A\u8BF4\u6CD5\u5EA6\u4F17\u3002\u6C11\u95F4\u4E5F\u89C6\u5176\u4E3A\u5BBD\u548C\u6B22\u559C\u7684\u8C61\u5F81\uFF0C\u7948\u5E73\u5B89\u987A\u9042\u3002", "\u89C2\u97F3\u83E9\u8428": "\u4F5B\u6559\u56DB\u5927\u83E9\u8428\u4E4B\u4E00\uFF0C\u4F20\u8BF4\u95FB\u58F0\u6551\u82E6\u3001\u5BFB\u58F0\u6551\u96BE\uFF0C\u4EE5\u6148\u60B2\u5E7F\u5EA6\u4F17\u751F\u3002\u6C11\u95F4\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u3001\u59FB\u7F18\u548C\u5408\u4E0E\u5BB6\u5EAD\u987A\u9042\u3002", "\u6587\u6B8A\u83E9\u8428": "\u4F5B\u6559\u56DB\u5927\u83E9\u8428\u4E4B\u4E00\uFF0C\u8C61\u5F81\u822C\u82E5\u667A\u6167\uFF0C\u4F20\u8BF4\u5E38\u4F4F\u4E94\u53F0\u5C71\u8BF4\u6CD5\u3002\u4FE1\u4F17\u591A\u7948\u5B66\u4E1A\u8FDB\u6B65\u3001\u8003\u8BD5\u987A\u5229\u3001\u4E8B\u4E1A\u660E\u8FBE\u3002", "\u666E\u8D24\u83E9\u8428": "\u4F5B\u6559\u56DB\u5927\u83E9\u8428\u4E4B\u4E00\uFF0C\u4EE5\u5341\u5927\u884C\u613F\u8457\u79F0\uFF0C\u8C61\u5F81\u5B9E\u8DF5\u4E0E\u884C\u52A8\u3002\u4FE1\u4F17\u591A\u7948\u4E8B\u4E1A\u987A\u9042\u3001\u884C\u613F\u6709\u6210\u3001\u5E73\u5B89\u5409\u7965\u3002", "\u5730\u85CF\u83E9\u8428": "\u4F5B\u6559\u56DB\u5927\u83E9\u8428\u4E4B\u4E00\uFF0C\u56E0\u201C\u5730\u72F1\u4E0D\u7A7A\uFF0C\u8A93\u4E0D\u6210\u4F5B\u201D\u7684\u5927\u613F\u8457\u79F0\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u3001\u5148\u4EBA\u5B89\u606F\u4E0E\u5BB6\u5B85\u5B89\u5B81\u3002", "\u97E6\u9A6E\u83E9\u8428": "\u4F5B\u6559\u62A4\u6CD5\u795E\uFF0C\u4F20\u8BF4\u53D1\u613F\u62A4\u6301\u4F5B\u6CD5\u3001\u5B88\u62A4\u4FEE\u884C\u4E4B\u4EBA\u3002\u4FE1\u4F17\u591A\u7948\u51FA\u5165\u5E73\u5B89\u3001\u4E8B\u4E1A\u987A\u9042\u3001\u90AA\u969C\u8FDC\u79BB\u3002", "\u516D\u7956\u6167\u80FD": "\u5510\u4EE3\u7985\u5B97\u516D\u7956\uFF0C\u5F97\u4E94\u7956\u5F18\u5FCD\u4F20\u6CD5\uFF0C\u4E3B\u5F20\u660E\u5FC3\u89C1\u6027\u3001\u987F\u609F\u6210\u4F5B\u3002\u4FE1\u4F17\u656C\u5176\u667A\u6167\uFF0C\u7948\u5E73\u5B89\u3001\u5B66\u4E1A\u5F00\u609F\u3001\u5FC3\u5883\u5B89\u5B9A\u3002", "\u6E05\u6C34\u7956\u5E08": "\u5B8B\u4EE3\u798F\u5EFA\u5B89\u6EAA\u9AD8\u50E7\uFF0C\u6CD5\u53F7\u666E\u8DB3\uFF0C\u4E00\u751F\u884C\u533B\u6D4E\u4E16\u3001\u7948\u96E8\u6551\u707E\uFF0C\u88AB\u5C0A\u4E3A\u6E05\u6C34\u7956\u5E08\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u3001\u5BB6\u5B85\u987A\u9042\u3002", "\u4E09\u5E73\u7956\u5E08": "\u5510\u4EE3\u798F\u5EFA\u6F33\u5DDE\u9AD8\u50E7\u4E49\u4E2D\u7985\u5E08\uFF0C\u4F4F\u6301\u4E09\u5E73\u5BFA\u3001\u5F18\u6CD5\u5229\u751F\uFF0C\u88AB\u5C0A\u4E3A\u4E09\u5E73\u7956\u5E08\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u3001\u51FA\u884C\u987A\u9042\u3002", "\u5988\u7956": "\u5B8B\u4EE3\u798F\u5EFA\u8386\u7530\u4EBA\u6797\u9ED8\uFF0C\u4F20\u8BF4\u901A\u6653\u5929\u6587\u3001\u5E38\u6551\u52A9\u6D77\u96BE\uFF0C\u540E\u88AB\u5C0A\u4E3A\u6D77\u4E0A\u5B88\u62A4\u795E\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u3001\u51FA\u884C\u4E0E\u822A\u6D77\u987A\u9042\u3002", "\u5B89\u6D4E\u5723\u738B": "\u6F6E\u5DDE\u9752\u9F99\u53E4\u5E99\u4F9B\u5949\u7684\u5730\u65B9\u5B88\u62A4\u795E\uFF0C\u4FE1\u4FD7\u6E90\u4E8E\u5BF9\u5FE0\u4E49\u5148\u8D24\u7684\u7EAA\u5FF5\u3002\u6F6E\u6C55\u6C11\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u3001\u4E8B\u4E1A\u987A\u9042\u3002", "\u57CE\u968D\u7237": "\u4E2D\u56FD\u4F20\u7EDF\u57CE\u5E02\u5B88\u62A4\u795E\uFF0C\u76F8\u4F20\u638C\u7BA1\u4E00\u65B9\u5584\u6076\u3001\u62A4\u4F51\u57CE\u6C60\u767E\u59D3\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5BB6\u5B85\u5B89\u5B81\u3001\u4E8B\u4E1A\u987A\u9042\u3002", "\u571F\u5730\u516C": "\u53C8\u79F0\u798F\u5FB7\u6B63\u795E\uFF0C\u6E90\u4E8E\u53E4\u4EE3\u5BF9\u571F\u5730\u7684\u656C\u7940\uFF0C\u88AB\u89C6\u4E3A\u6700\u4EB2\u8FD1\u7684\u5730\u65B9\u5B88\u62A4\u795E\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5BB6\u5B85\u548C\u987A\u3001\u8D22\u6E90\u7A33\u5F53\u3002", "\u4E09\u5C71\u56FD\u738B": "\u7CA4\u4E1C\u6F6E\u6C55\u5730\u533A\u7684\u5B88\u62A4\u4FE1\u4EF0\uFF0C\u5949\u5DFE\u5C71\u3001\u660E\u5C71\u3001\u72EC\u5C71\u4E09\u5C71\u4E4B\u795E\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u3001\u4E8B\u4E1A\u987A\u9042\u3002", "\u4FDD\u751F\u5927\u5E1D": "\u5B8B\u4EE3\u95FD\u5357\u540D\u533B\u5434\u5932\uFF0C\u7CBE\u4E8E\u533B\u672F\u3001\u60AC\u58F6\u6D4E\u4E16\uFF0C\u88AB\u5C0A\u4E3A\u4FDD\u751F\u5927\u5E1D\u3002\u4FE1\u4F17\u591A\u7948\u5065\u5EB7\u3001\u5E73\u5B89\uFF0C\u4E5F\u63D0\u9192\u60A3\u75C5\u53CA\u65F6\u5C31\u533B\u3002", "\u5E7F\u6CFD\u5C0A\u738B": "\u95FD\u5357\u51E4\u5C71\u5BFA\u4F9B\u5949\u7684\u5B88\u62A4\u795E\uFF0C\u76F8\u4F20\u4E3A\u5510\u4EE3\u5B5D\u5B50\u90ED\u5FE0\u798F\uFF0C\u7267\u7AE5\u6210\u795E\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u4E8B\u4E1A\u987A\u9042\u3001\u5BB6\u5B85\u5B89\u5B81\u3002", "\u9648\u9756\u59D1": "\u5510\u4EE3\u798F\u5EFA\u4EBA\uFF0C\u4F20\u8BF4\u5B66\u6CD5\u884C\u9053\u3001\u62A4\u4F51\u5987\u5E7C\uFF0C\u88AB\u5C0A\u4E3A\u4E34\u6C34\u592B\u4EBA\u3002\u4FE1\u4F17\u591A\u7948\u5065\u5EB7\u3001\u5E73\u5B89\u3001\u6BCD\u5A74\u987A\u9042\u3002", "\u6CE8\u751F\u5A18\u5A18": "\u6C11\u95F4\u4FE1\u4EF0\u4E2D\u638C\u7BA1\u5B50\u55E3\u4E0E\u751F\u80B2\u7684\u5973\u795E\uFF0C\u5E38\u89C1\u4E8E\u95FD\u53F0\u5730\u533A\u3002\u4FE1\u4F17\u591A\u7948\u5065\u5EB7\u3001\u5E73\u5B89\u3001\u5BB6\u5EAD\u548C\u987A\u3001\u5B50\u55E3\u7EF5\u5EF6\u3002", "\u864E\u7237": "\u95FD\u53F0\u6C11\u95F4\u4FE1\u4EF0\u4E2D\u7684\u864E\u5F62\u5B88\u62A4\u795E\uFF0C\u76F8\u4F20\u80FD\u9547\u5B88\u5E99\u95E8\u3001\u62A4\u4F51\u5B69\u7AE5\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u3001\u5BB6\u5B85\u5B89\u5B81\u3002", "\u5357\u5CB3\u5723\u5E1D": "\u5357\u5CB3\u8861\u5C71\u7684\u5C71\u795E\uFF0C\u53E4\u79F0\u5357\u5CB3\u5927\u5E1D\uFF0C\u5386\u4EE3\u53D7\u671D\u5EF7\u796D\u7940\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u3001\u4E8B\u4E1A\u987A\u9042\u3002", "\u795D\u878D": "\u4E2D\u56FD\u4E0A\u53E4\u795E\u8BDD\u4E2D\u7684\u706B\u795E\uFF0C\u76F8\u4F20\u6559\u6C11\u4F7F\u7528\u706B\u79CD\u3001\u638C\u7BA1\u5357\u65B9\u3002\u6C11\u95F4\u656C\u5176\u4E3A\u5149\u660E\u4E0E\u6E29\u6696\u4E4B\u6E90\uFF0C\u7948\u5E73\u5B89\u3001\u4E8B\u4E1A\u987A\u9042\u3002", "\u674E\u51B0": "\u6218\u56FD\u65F6\u671F\u79E6\u56FD\u8700\u90E1\u592A\u5B88\uFF0C\u4E3B\u6301\u4FEE\u5EFA\u90FD\u6C5F\u5830\uFF0C\u4F7F\u6210\u90FD\u5E73\u539F\u6210\u4E3A\u5929\u5E9C\u4E4B\u56FD\u3002\u540E\u4E16\u5728\u4E8C\u738B\u5E99\u7EAA\u5FF5\u4ED6\uFF0C\u7948\u5E73\u5B89\u3001\u4E8B\u4E1A\u987A\u9042\u3001\u6C34\u5229\u5B89\u6F9C\u3002", "\u4F0F\u7FB2": "\u4E2D\u56FD\u4E0A\u53E4\u795E\u8BDD\u4E2D\u7684\u6587\u5316\u59CB\u7956\uFF0C\u76F8\u4F20\u521B\u516B\u5366\u3001\u7ED3\u7F51\u7F5F\u3001\u6559\u6C11\u6E14\u730E\u3002\u4FE1\u4F17\u656C\u5176\u5F00\u521B\u6587\u660E\u4E4B\u529F\uFF0C\u7948\u5E73\u5B89\u3001\u5B66\u4E1A\u667A\u6167\u3001\u5BB6\u5B85\u548C\u987A\u3002" }, "faithOptions": [{ "id": "tao", "name": "\u9053\u6559", "subtitle": "\u9053\u6CD5\u81EA\u7136\uFF0C\u6E05\u9759\u81EA\u5728", "desc": "\u4E09\u6E05\u3001\u7389\u7687\u3001\u771F\u6B66\u3001\u6587\u660C\u7B49\u9053\u6559\u6587\u5316", "god": "\u592A\u4E0A\u8001\u541B" }, { "id": "buddhist", "name": "\u4F5B\u6559", "subtitle": "\u6148\u60B2\u667A\u6167\uFF0C\u5FC3\u751F\u6B22\u559C", "desc": "\u8BF8\u4F5B\u83E9\u8428\u4E0E\u5404\u5730\u4F5B\u6559\u5BFA\u9662\u6587\u5316", "god": "\u89C2\u97F3\u83E9\u8428" }, { "id": "folk", "name": "\u672C\u571F\u5B97\u6559", "subtitle": "\u4E61\u571F\u6709\u60C5\uFF0C\u4E16\u4EE3\u5B88\u62A4", "desc": "\u5988\u7956\u3001\u57CE\u968D\u3001\u571F\u5730\u7B49\u5730\u65B9\u6C11\u95F4\u4FE1\u4FD7", "god": "\u5988\u7956" }], "tasks": [{ "id": "checkin", "title": "\u6BCF\u65E5\u7B7E\u5230", "sub": "\u6BCF\u5929\u89C1\u9762\uFF0C\u798F\u6C14\u591A\u4E00\u70B9", "reward": 10, "action": "checkin" }, { "id": "daily", "title": "\u6BCF\u65E5\u62DC\u62DC", "sub": "\u8BDA\u5FC3\u7948\u613F\uFF0C\u5F00\u542F\u597D\u5FC3\u60C5", "reward": 20, "action": "pray" }, { "id": "wish", "title": "\u5B8C\u6210\u4E00\u6B21\u7948\u798F", "sub": "\u628A\u7F8E\u597D\u5FC3\u613F\u8BA4\u771F\u8BF4\u51FA\u6765", "reward": 30, "action": "pray" }, { "id": "friend", "title": "\u5E2E\u4EB2\u53CB\u7948\u798F", "sub": "\u628A\u5173\u5FC3\u9001\u7ED9\u5728\u610F\u7684\u4EBA", "reward": 25, "action": "friend" }, { "id": "shop", "title": "\u8D2D\u4E70\u4E00\u4EF6\u6587\u521B", "sub": "\u628A\u4E00\u4EFD\u597D\u5BD3\u610F\u5E26\u56DE\u5BB6", "reward": 20, "action": "shop" }, { "id": "post", "title": "\u5206\u4EAB\u7948\u798F\u7B14\u8BB0", "sub": "\u5206\u4EAB\u6E29\u6696\uFF0C\u6536\u83B7\u795D\u798F", "reward": 15, "action": "compose" }], "meatNotes": { "\u6F6E\u6C55": "\u62DC\u8001\u7237\u4E09\u7272\u4F8B\uFF1A\u5364\u9E45\u3001\u732A\u8089\u3001\u9C7C\u3002\u5730\u65B9\u8BB0\u5F55\u300C\u8001\u9E45\u300D\u4E0D\u7528\u4E8E\u656C\u795E\uFF0C\u6545\u4E0D\u5217\uFF1B\u4E09\u7272\u7EC4\u5408\u4F9D\u6751\u793E\u4E0E\u8282\u5E86\u3002", "\u95FD\u5357": "\u6CC9\u5DDE\u571F\u5730\u516C\u5C3E\u7259\u5C0F\u4E09\u7272\u3001\u4E2D\u5143\u796D\u4FD7\u3002\u4F9B\u89C2\u97F3\u4EE5\u679C\u54C1\u6E05\u4F9B\uFF0C\u4E0D\u4F9B\u8364\u98DF\u3002", "\u5BA2\u5BB6": "\u6885\u5DDE\u796D\u7956\u4EE5\u6574\u53EA\u767D\u5207\u9E21\u4E3A\u4E3B\u4F9B\u3002\u90E8\u5206\u5BA2\u5BB6\u793E\u533A\u4E0D\u6740\u8015\u725B\u3001\u4E0D\u4EE5\u725B\u796D\uFF0C\u6545\u4E0D\u5217\u725B\u8089\u3002", "\u6C5F\u6D59\u5434\u8D8A": "\u7389\u73AF\u8C22\u5E74\u3001\u957F\u5174\u4E94\u5723\u3001\u6E29\u5DDE\u6797\u53F8\u7B49\u5730\u65B9\u4EEA\u5F0F\u3002\u732A\u5934\u4E0E\u6D77\u9C9C\u9650\u5177\u4F53\u5730\u533A\u4E0E\u795E\u660E\uFF0C\u975E\u5168\u533A\u901A\u7528\u3002", "\u4E24\u6E56": "\u6E58\u6F6D\u4E2D\u5143\u796D\u7956\u7684\u6574\u9E21\u3001\u9C7C\u4E0E\u4E94\u82B1\u8089\u3002\u4EC5\u8BB0\u300C\u4E09\u7272\u300D\u800C\u672A\u5217\u7269\u79CD\u8005\uFF0C\u4E0D\u8865\u5199\u5177\u4F53\u8089\u7C7B\u3002", "\u5DF4\u8700": "\u91CD\u5E86\u6E14\u6C11\u796D\u300C\u6602\u300D\u4E0E\u79B9\u738B\u7B49\u6C34\u795E\u3001\u884C\u4E1A\u795E\u4FE1\u4FD7\uFF0C\u732A\u9996\u4E09\u7272\u5E76\u89C1\u732A\u3001\u7F8A\u4FA7\u4F9B\u3002", "\u534E\u5317/\u4E1C\u5317": "\u534E\u5317\uFF08\u5A01\u6D77\u7076\u795E\uFF09\u4E0E\u4E1C\u5317\uFF08\u901A\u8FBD\u5173\u5E1D\u3001\u5BB6\u65CF\u796D\u7956\uFF09\u5206\u5217\uFF0C\u5929\u5730\u684C\u7D20\u4F9B\u4E0D\u5728\u6B64\u5217\u3002", "\u897F\u5317\u9655\u7518": "\u672C\u533A\u6682\u65E0\u660E\u786E\u51FA\u5904\u7684\u8364\u4F9B\u8BB0\u5F55\uFF0C\u4E0D\u5217\u8364\u98DF\u3002" } };
      var TEMPLE_INFO = require_temple_info();
      DATA.regions.forEach(function(region) {
        region.temples.forEach(function(temple) {
          const extra = TEMPLE_INFO[temple.name];
          if (extra) temple.desc = temple.desc + " " + extra;
        });
      });
      module.exports = {
        regions: DATA.regions,
        deities: DATA.deities,
        offerings: DATA.offerings,
        meatNotes: DATA.meatNotes,
        categories: DATA.categories,
        godMatters: DATA.godMatters,
        godInfo: DATA.godInfo,
        faithOptions: DATA.faithOptions,
        tasks: DATA.tasks
      };
    }
  });

  // ../拜神GO小程序原型11.19/utils/theme.js
  var require_theme = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/utils/theme.js"(exports, module) {
      var data = require_data();
      var store = require_store();
      function regionIndex() {
        const i = store.get("region");
        if (typeof i === "number" && i >= 0 && i < data.regions.length) return i;
        return 0;
      }
      function getRegion() {
        return data.regions[regionIndex()];
      }
      function rgbOf(hex) {
        const h = String(hex || "").replace("#", "");
        const full = h.length === 3 ? h.split("").map(function(c) {
          return c + c;
        }).join("") : h;
        const n = parseInt(full, 16) || 0;
        return (n >> 16 & 255) + ", " + (n >> 8 & 255) + ", " + (n & 255);
      }
      function mix(hexA, hexB, t) {
        const a = String(hexA).replace("#", "");
        const b = String(hexB).replace("#", "");
        const pa = parseInt(a, 16), pb = parseInt(b, 16);
        const out = [16, 8, 0].map(function(sh) {
          const ca = pa >> sh & 255, cb = pb >> sh & 255;
          const v = Math.round(ca * (1 - t) + cb * t);
          return ("0" + v.toString(16)).slice(-2);
        }).join("");
        return "#" + out;
      }
      function luminance(hex) {
        const h = String(hex).replace("#", "");
        const rgb = [16, 8, 0].map(function(sh) {
          const c = (parseInt(h, 16) >> sh & 255) / 255;
          return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
        });
        return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
      }
      function contrast(a, b) {
        const l1 = luminance(a), l2 = luminance(b);
        return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
      }
      var SHARED = {
        cream: "#FBF8F1",
        jade: "#B4D0BF",
        gold: "#E9CD82",
        coral: "#E39492"
      };
      function onColor(hex) {
        const dark = "#2b161e";
        const light = "#fffaf2";
        return contrast(hex, dark) >= contrast(hex, light) ? dark : light;
      }
      function readableInk(hex, bg) {
        let c = hex;
        for (let t = 0; t < 0.8; t += 0.05) {
          if (contrast(c, bg || SHARED.cream) >= 4) return c;
          c = mix(c, "#2b161e", 0.06);
        }
        return "#2b161e";
      }
      function inkOn(primary, accent, minRatio) {
        const target = minRatio || 3;
        let c = accent;
        for (let t = 0; t < 0.95; t += 0.05) {
          if (contrast(primary, c) >= target) return c;
          c = mix(c, "#ffffff", 0.06);
        }
        return "#ffffff";
      }
      function themeOf(region) {
        const r = region || getRegion();
        const lightPrimary = onColor(r.primary) === "#2b161e";
        const panelBg = lightPrimary ? "rgba(251,248,241,0.74)" : "rgba(0,0,0,0.18)";
        const panelLine = lightPrimary ? "rgba(43,22,30,0.16)" : "rgba(255,250,242,0.22)";
        const onPanel = lightPrimary ? "#2b161e" : "#fffaf2";
        const paper = mix(r.pale, "#ffffff", 0.76);
        const paper2 = mix(r.pale, "#ffffff", 0.55);
        const heroA = mix(r.pale, "#ffffff", 0.7);
        const heroB = mix(r.pale, r.primary, 0.1);
        const heroC = mix(r.pale, r.primary, 0.18);
        return {
          index: data.regions.indexOf(r),
          name: r.name,
          primary: r.primary,
          accent: r.accent,
          pale: r.pale,
          primaryText: readableInk(r.primary, r.pale),
          onPrimary: onColor(r.primary),
          onPrimaryRgb: rgbOf(onColor(r.primary)),
          onAccent: onColor(r.accent),
          onPanel,
          onPanelRgb: rgbOf(onPanel),
          panelBg,
          panelLine,
          accentText: inkOn(r.primary, r.accent),
          accentDeep: mix(r.accent, "#2b161e", 0.28),
          softGold: SHARED.gold,
          jade: SHARED.jade,
          coral: SHARED.coral,
          cream: SHARED.cream,
          onSoftGold: "#2b161e",
          pageBg: r.pale,
          paper,
          paper2,
          heroA,
          heroB,
          heroC,
          tint: mix(r.pale, r.primary, 0.03),
          tint2: mix(r.pale, r.primary, 0.08),
          lineSoft: mix(r.pale, r.primary, 0.16),
          primaryRgb: rgbOf(r.primary),
          accentRgb: rgbOf(r.accent),
          ink: mix("#2b161e", r.primary, 0.08),
          ink2: mix("#5a3f49", r.primary, 0.12),
          ink3: mix("#8a6d77", r.primary, 0.14),
          inkMute: mix("#c3adb5", r.primary, 0.1),
          primaryDeep: mix(r.primary, "#000000", 0.35),
          vars: "--page-bg:" + r.pale + ";--tint:" + mix(r.pale, r.primary, 0.03) + ";--tint-2:" + mix(r.pale, r.primary, 0.08) + ";--line-soft:" + mix(r.pale, r.primary, 0.16) + ";--ink:" + mix("#2b161e", r.primary, 0.08) + ";--ink-2:" + mix("#5a3f49", r.primary, 0.12) + ";--ink-3:" + mix("#8a6d77", r.primary, 0.14) + ";--ink-mute:" + mix("#c3adb5", r.primary, 0.1) + ";--primary-deep:" + mix(r.primary, "#000000", 0.35) + ";--primary-light:" + mix(r.primary, "#ffffff", 0.55) + ";--primary-text:" + readableInk(r.primary, r.pale) + ";--on-primary:" + onColor(r.primary) + ";--on-primary-rgb:" + rgbOf(onColor(r.primary)) + ";--on-accent:" + onColor(r.accent) + ";--primary:" + r.primary + ";--accent:" + r.accent + ";--accent-text:" + inkOn(r.primary, r.accent) + ";--pale:" + r.pale + ";--panel-bg:" + panelBg + ";--panel-line:" + panelLine + ";--on-panel:" + onPanel + ";--on-panel-rgb:" + rgbOf(onPanel) + ";--accent-deep:" + mix(r.accent, "#2b161e", 0.28) + ";--soft-gold:" + SHARED.gold + ";--jade:" + SHARED.jade + ";--coral:" + SHARED.coral + ";--base-cream:" + SHARED.cream + ";--on-soft-gold:#2b161e;--paper:" + paper + ";--paper-2:" + paper2 + ";--hero-a:" + heroA + ";--hero-b:" + heroB + ";--hero-c:" + heroC + ";--primary-rgb:" + rgbOf(r.primary) + ";--accent-rgb:" + rgbOf(r.accent),
          soft: "rgba(" + rgbOf(onColor(r.primary)) + ", 0.72)",
          line: "rgba(" + rgbOf(onColor(r.primary)) + ", 0.22)"
        };
      }
      function applyTabIcons(theme) {
        if (!wx.setTabBarItem || typeof theme.index !== "number") return;
        if (theme.index < 0 || theme.index === appliedIconIndex) return;
        appliedIconIndex = theme.index;
        TAB_ICONS.forEach(function(n, i) {
          try {
            wx.setTabBarItem({
              index: i,
              iconPath: "images/tab/" + n + ".png",
              selectedIconPath: TAB_CDN[theme.index][n]
            });
          } catch (e) {
          }
        });
      }
      function applyPageChrome(theme) {
        applyTabBar(theme);
        if (wx.setBackgroundColor) {
          try {
            wx.setBackgroundColor({ backgroundColor: theme.pageBg, backgroundColorTop: theme.pageBg });
          } catch (e) {
          }
        }
        if (wx.setNavigationBarColor) {
          try {
            wx.setNavigationBarColor({ frontColor: "#000000", backgroundColor: theme.pageBg });
          } catch (e) {
          }
        }
      }
      var TAB_ICONS = ["temples", "tree", "home", "community", "me"];
      var TAB_CDN = {
        0: { temples: "/images/tab/t0/temples.png", tree: "/images/tab/t0/tree.png", home: "/images/tab/t0/home.png", community: "/images/tab/t0/community.png", me: "/images/tab/t0/me.png" },
        1: { temples: "/images/tab/t1/temples.png", tree: "/images/tab/t1/tree.png", home: "/images/tab/t1/home.png", community: "/images/tab/t1/community.png", me: "/images/tab/t1/me.png" },
        2: { temples: "/images/tab/t2/temples.png", tree: "/images/tab/t2/tree.png", home: "/images/tab/t2/home.png", community: "/images/tab/t2/community.png", me: "/images/tab/t2/me.png" },
        3: { temples: "/images/tab/t3/temples.png", tree: "/images/tab/t3/tree.png", home: "/images/tab/t3/home.png", community: "/images/tab/t3/community.png", me: "/images/tab/t3/me.png" },
        4: { temples: "/images/tab/t4/temples.png", tree: "/images/tab/t4/tree.png", home: "/images/tab/t4/home.png", community: "/images/tab/t4/community.png", me: "/images/tab/t4/me.png" },
        5: { temples: "/images/tab/t5/temples.png", tree: "/images/tab/t5/tree.png", home: "/images/tab/t5/home.png", community: "/images/tab/t5/community.png", me: "/images/tab/t5/me.png" },
        6: { temples: "/images/tab/t6/temples.png", tree: "/images/tab/t6/tree.png", home: "/images/tab/t6/home.png", community: "/images/tab/t6/community.png", me: "/images/tab/t6/me.png" },
        7: { temples: "/images/tab/t7/temples.png", tree: "/images/tab/t7/tree.png", home: "/images/tab/t7/home.png", community: "/images/tab/t7/community.png", me: "/images/tab/t7/me.png" }
      };
      var appliedIconIndex = -1;
      function applyTabBar(theme) {
        applyTabIcons(theme);
        if (!wx.setTabBarStyle) return;
        try {
          wx.setTabBarStyle({
            color: "#8c6c75",
            selectedColor: theme.primaryText || theme.primary,
            backgroundColor: theme.pageBg || "#FDEEF4",
            borderStyle: "white"
          });
        } catch (e) {
        }
      }
      function templesFor(region, faiths) {
        const r = region || getRegion();
        if (!faiths || !faiths.length) return r.temples;
        return r.temples.filter(function(t) {
          return t.faiths.some(function(f) {
            return faiths.indexOf(f) >= 0;
          });
        });
      }
      function offeringsFor(region) {
        const list = data.offerings[region.name];
        return list || data.offerings[data.regions[0].name] || [];
      }
      function deity(name) {
        return data.deities[name] || null;
      }
      function allGodsOf(temples) {
        const set = [];
        temples.forEach(function(t) {
          t.gods.forEach(function(g) {
            if (set.indexOf(g) < 0) set.push(g);
          });
        });
        return set;
      }
      module.exports = {
        regionIndex,
        getRegion,
        themeOf,
        rgbOf,
        mix,
        contrast,
        inkOn,
        applyTabBar,
        applyPageChrome,
        templesFor,
        offeringsFor,
        deity,
        allGodsOf
      };
    }
  });

  // ../拜神GO小程序原型11.19/pages/splash/splash.js
  var require_splash = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/pages/splash/splash.js"() {
      var store = require_store();
      var themeUtil = require_theme();
      Page({
        data: { theme: null },
        onLoad() {
          const idx = store.get("region");
          const hasRegion = typeof idx === "number" && idx >= 0;
          const theme = themeUtil.themeOf();
          const deep = themeUtil.mix(theme.primary, "#000000", 0.16);
          this.setData({
            theme: Object.assign({}, theme, {
              splashBg: "radial-gradient(circle at 50% 34%, " + theme.primary + " 0%, " + theme.primary + " 46%, " + deep + " 100%)"
            })
          });
          themeUtil.applyTabBar(theme);
          this.timer = setTimeout(() => {
            if (hasRegion) {
              wx.switchTab({ url: "/pages/home/home" });
            } else {
              wx.reLaunch({ url: "/pkgRegion/pages/region/region" });
            }
          }, 2500);
        },
        onUnload() {
          if (this.timer) clearTimeout(this.timer);
        }
      });
    }
  });

  // ../拜神GO小程序原型11.19/utils/util.js
  var require_util = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/utils/util.js"(exports, module) {
      var growthLevels = [
        [0, "\u521D\u5FC3\u79CD\u5B50"],
        [80, "\u7834\u571F\u840C\u82BD"],
        [220, "\u53CC\u53F6\u8FCE\u98CE"],
        [420, "\u5AE9\u679D\u521D\u5C55"],
        [700, "\u7EFF\u610F\u6210\u836B"],
        [1080, "\u679D\u53F6\u8212\u5C55"],
        [1580, "\u6E05\u98CE\u5E38\u4F34"],
        [2230, "\u7E41\u679D\u6620\u613F"],
        [3080, "\u798F\u836B\u521D\u6210"],
        [4180, "\u9752\u7FE0\u6EE1\u5EAD"],
        [5580, "\u5C81\u5C81\u957F\u9752"],
        [7350, "\u82B1\u4FE1\u521D\u81F3"],
        [9580, "\u82B1\u5F00\u89C1\u559C"],
        [12380, "\u82B3\u534E\u6EE1\u679D"],
        [15880, "\u798F\u82B1\u76C8\u6811"],
        [20230, "\u91D1\u679D\u7ED3\u613F"],
        [25630, "\u5FC3\u613F\u6210\u6797"],
        [32330, "\u798F\u836B\u76F8\u8FDE"],
        [40630, "\u957F\u4E50\u672A\u592E"],
        [50930, "\u6EE1\u613F\u798F\u6811"]
      ].map(function(item, i) {
        return {
          level: i + 1,
          points: item[0],
          name: item[1],
          stage: Math.min(4, Math.floor(i / 5) + 1)
        };
      });
      function pad(n) {
        return n < 10 ? "0" + n : "" + n;
      }
      function dateKey(d) {
        return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
      }
      function seedFor(text) {
        let n = 17;
        for (let i = 0; i < text.length; i++) {
          n = n * 31 + text.charCodeAt(i) >>> 0;
        }
        return n;
      }
      function mockAlmanac(d, regionName) {
        const seed = seedFor(dateKey(d) + regionName);
        const recommendations = [
          ["\u796D\u7940", "\u7948\u798F", "\u51FA\u884C"],
          ["\u7EB3\u91C7", "\u4F1A\u53CB", "\u6574\u9970"],
          ["\u7948\u798F", "\u8BFB\u4E66", "\u8BBF\u53CB"],
          ["\u6C90\u6D74", "\u626B\u820D", "\u796D\u7940"],
          ["\u51FA\u884C", "\u4F1A\u4EB2\u53CB", "\u9759\u5FC3"],
          ["\u7948\u798F", "\u7EB3\u798F", "\u6574\u7406"]
        ];
        const avoid = [
          ["\u52A8\u571F", "\u7834\u571F"],
          ["\u4E89\u6267", "\u4ED3\u4FC3\u884C\u4E8B"],
          ["\u8FC1\u79FB", "\u52A8\u571F"],
          ["\u8FDC\u884C", "\u71AC\u591C"],
          ["\u7834\u571F", "\u51B2\u52A8"],
          ["\u52A8\u571F", "\u5927\u5174\u571F\u6728"]
        ];
        return {
          yi: recommendations[seed % recommendations.length],
          ji: avoid[(seed >>> 4) % avoid.length],
          motto: ["\u5FC3\u6000\u7F8E\u597D", "\u5E73\u5B89\u987A\u9042", "\u4ECE\u5BB9\u5411\u524D", "\u5584\u5F85\u81EA\u5DF1", "\u5E38\u5FF5\u5BB6\u4EBA", "\u4E07\u4E8B\u53EF\u671F"][seed % 6]
        };
      }
      function mockWeather(now, region) {
        const seed = seedFor(dateKey(now) + region.name + Math.floor(now.getHours() / 3));
        const north = ["\u534E\u5317/\u4E1C\u5317", "\u897F\u5317\u9655\u7518"].indexOf(region.name) >= 0;
        const seasonal = Math.round(
          (north ? 12 : 22) + Math.sin((now.getMonth() - 2) / 12 * Math.PI * 2) * (north ? 14 : 8)
        );
        return {
          condition: ["\u6674", "\u591A\u4E91", "\u9634", "\u5C0F\u96E8\u8F6C\u591A\u4E91", "\u6674\u95F4\u591A\u4E91"][seed % 5],
          temperature: seasonal + seed % 6 - 2,
          low: seasonal - 4,
          high: seasonal + 5,
          wind: ["\u4E1C\u5357\u98CE 2\u7EA7", "\u4E1C\u5317\u98CE 1\u7EA7", "\u5FAE\u98CE 1\u7EA7"][seed % 3],
          humidity: 50 + seed % 32
        };
      }
      function growthFor(points) {
        let current = growthLevels[0];
        for (let i = growthLevels.length - 1; i >= 0; i--) {
          if (points >= growthLevels[i].points) {
            current = growthLevels[i];
            break;
          }
        }
        const next = growthLevels[current.level] || null;
        return {
          level: current.level,
          name: current.name,
          stage: current.stage,
          next,
          remaining: next ? Math.max(0, next.points - points) : 0,
          progress: next ? Math.min(100, Math.max(0, (points - current.points) / (next.points - current.points) * 100)) : 100
        };
      }
      var STEMS = "\u7532\u4E59\u4E19\u4E01\u620A\u5DF1\u5E9A\u8F9B\u58EC\u7678";
      var BRANCHES = "\u5B50\u4E11\u5BC5\u536F\u8FB0\u5DF3\u5348\u672A\u7533\u9149\u620C\u4EA5";
      function ganZhiYear(year) {
        const s = ((year - 4) % 10 + 10) % 10;
        const b = ((year - 4) % 12 + 12) % 12;
        return STEMS.charAt(s) + BRANCHES.charAt(b);
      }
      var WEEK = ["\u661F\u671F\u65E5", "\u661F\u671F\u4E00", "\u661F\u671F\u4E8C", "\u661F\u671F\u4E09", "\u661F\u671F\u56DB", "\u661F\u671F\u4E94", "\u661F\u671F\u516D"];
      function todayLabel(d) {
        return d.getFullYear() + "\u5E74" + (d.getMonth() + 1) + "\u6708" + d.getDate() + "\u65E5 " + WEEK[d.getDay()];
      }
      function timeLabel(now) {
        const d = now || /* @__PURE__ */ new Date();
        return pad(d.getHours()) + ":" + pad(d.getMinutes());
      }
      function monthGrid(year, month) {
        const first = new Date(year, month, 1);
        const offset = (first.getDay() + 6) % 7;
        const days = new Date(year, month + 1, 0).getDate();
        const cells = [];
        for (let i = 0; i < offset; i++) cells.push(0);
        for (let i = 1; i <= days; i++) cells.push(i);
        return cells;
      }
      module.exports = {
        growthLevels,
        growthFor,
        mockAlmanac,
        mockWeather,
        seedFor,
        dateKey,
        ganZhiYear,
        todayLabel,
        timeLabel,
        monthGrid,
        WEEK,
        pad
      };
    }
  });

  // ../拜神GO小程序原型11.19/utils/proxy.js
  var require_proxy = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/utils/proxy.js"(exports, module) {
      var BASE = {
        name: "\u57FA\u7840\u4EE3\u7948\u798F",
        price: 30,
        unit: "/\u6B21",
        desc: "\u7531\u5BFA\u89C2\u5728\u5F53\u65E5\u6BBF\u524D\u4EE3\u4F60\u4E0A\u9999\u3001\u9648\u8BBE\u4F9B\u54C1\u5E76\u8BF5\u5FF5\u5FC3\u613F\uFF0C\u542B\u73B0\u573A\u5F71\u50CF\u56DE\u4F20\u3002"
      };
      var EXTRAS = [
        {
          k: "offering",
          name: "\u589E\u52A0\u4F9B\u54C1",
          price: 18,
          desc: "\u65F6\u4EE4\u679C\u54C1\u3001\u6E05\u8336\u4E0E\u7CD5\u70B9\u5404\u4E00\u4EFD\uFF0C\u6309\u5F53\u5730\u4E60\u4FD7\u9648\u8BBE\u4E8E\u6BBF\u524D\u3002"
        },
        {
          k: "ship",
          name: "\u4F9B\u54C1\u5BC4\u56DE",
          price: 12,
          desc: "\u7948\u798F\u540E\u628A\u4F9B\u54C1\u4E0E\u5E73\u5B89\u7B26\u5BC4\u5230\u4F60\u586B\u5199\u7684\u5730\u5740\uFF0C\u542B\u90AE\u8D39\u3002"
        },
        {
          k: "lamp",
          name: "\u70B9\u4E00\u76CF\u957F\u660E\u706F",
          price: 28,
          desc: "\u5728\u6BBF\u5185\u4E3A\u4F60\u70B9\u4E00\u76CF\u957F\u660E\u706F\uFF0C\u7EED\u4F9B\u4E09\u65E5\uFF0C\u706F\u4F4D\u53EF\u67E5\u3002"
        },
        {
          k: "chant",
          name: "\u8BF5\u7ECF\u56DE\u5411",
          price: 36,
          desc: "\u4E3A\u4F60\u4E0E\u5BB6\u4EBA\u8BF5\u7ECF\u4E00\u5802\uFF0C\u56DE\u5411\u5E73\u5B89\u987A\u9042\u3002"
        },
        {
          k: "card",
          name: "\u624B\u5199\u7948\u613F\u5361",
          price: 15,
          desc: "\u5E08\u5085\u624B\u5199\u7948\u613F\u5361\u4E00\u5F20\uFF0C\u968F\u4F9B\u54C1\u4E00\u540C\u5BC4\u56DE\u6216\u5355\u72EC\u53D1\u56FE\u3002"
        }
      ];
      var STEPS = ["\u5DF2\u53D7\u7406", "\u4EE3\u7948\u798F\u4E2D", "\u5DF2\u5B8C\u6210"];
      var TIMELINE = [
        {
          key: "accept",
          no: "01",
          short: "\u53D7\u7406",
          title: "\u8BA2\u5355\u5DF2\u751F\u6210",
          desc: "\u4ED8\u6B3E\u5B8C\u6210\uFF0C\u5BFA\u89C2\u5BA2\u5802\u786E\u8BA4\u6536\u5230\u8FD9\u4EFD\u5FC3\u610F\uFF0C\u5E76\u5B89\u6392\u5728\u5730\u4EBA\u5458\u63A5\u5355\u3002"
        },
        {
          key: "arrive",
          no: "02",
          short: "\u5230\u6BBF",
          title: "\u5230\u6BBF \xB7 \u6838\u5BF9\u5FC3\u613F",
          desc: "\u5728\u5730\u4EBA\u5458\u5230\u8FBE\u6BBF\u524D\uFF0C\u6838\u5BF9\u795E\u660E\u3001\u5FC3\u613F\u3001\u4F9B\u54C1\u4E0E\u589E\u503C\u670D\u52A1\uFF0C\u786E\u8BA4\u65E0\u8BEF\u3002"
        },
        {
          key: "offer",
          no: "03",
          short: "\u4E0A\u9999",
          title: "\u4E0A\u9999 \xB7 \u9648\u8BBE\u4F9B\u54C1",
          desc: "\u4E09\u70B7\u9999\u3001\u65F6\u4EE4\u679C\u54C1\u4E0E\u6E05\u8336\u9648\u4E8E\u6848\u524D\uFF0C\u66FF\u4F60\u628A\u60F3\u8BF4\u7684\u8BDD\u5E26\u5230\u3002"
        },
        {
          key: "chant",
          no: "04",
          short: "\u56DE\u5411",
          title: "\u8BF5\u5FF5 \xB7 \u56DE\u5411",
          desc: "\u5728\u5730\u4EBA\u5458\u4EE3\u4F60\u8BF5\u5FF5\u5FC3\u613F\uFF0C\u56DE\u5411\u7ED9\u81EA\u5DF1\u4E0E\u7275\u6302\u7684\u4EBA\uFF0C\u613F\u5E73\u5B89\u987A\u9042\u3002"
        },
        {
          key: "video",
          no: "05",
          short: "\u5F71\u50CF",
          title: "\u5F71\u50CF\u56DE\u4F20",
          desc: "\u73B0\u573A\u5F71\u50CF\u4E0A\u4F20\u540E\u5728\u6B64\u56DE\u4F20\uFF0C\u672A\u526A\u8F91\uFF0C\u53EF\u968F\u65F6\u70B9\u5F00\u6838\u5BF9\u5168\u8FC7\u7A0B\u3002"
        }
      ];
      function timelineOf(statusKey, doneCount, activeIndex) {
        return TIMELINE.map(function(item, i) {
          const done = i < doneCount;
          const active = i === activeIndex;
          return Object.assign({}, item, {
            done,
            active,
            state: done ? "\u5DF2\u5B8C\u6210" : active ? "\u8FDB\u884C\u4E2D" : "\u5F85\u8FDB\u884C"
          });
        });
      }
      function statusOf(order) {
        const now = Date.now();
        const born = order.createdAt || now;
        const mins = Math.floor((now - born) / 6e4);
        let statusKey = "wait";
        let statusText = "\u5DF2\u53D7\u7406 \xB7 \u5BFA\u89C2\u5DF2\u6536\u5230\u8FD9\u4EFD\u5FC3\u610F";
        let statusLabel = "\u5DF2\u53D7\u7406";
        let step = 0;
        let doneCount = 1;
        let activeIndex = 1;
        let progress = 20;
        let sealLines = ["\u53D7", "\u7406", "\u4E2D"];
        if (order.status === "done" || mins >= 60) {
          statusKey = "done";
          statusText = "\u5DF2\u5B8C\u6210 \xB7 \u7948\u798F\u5DF2\u56DE\u5411\uFF0C\u73B0\u573A\u5F71\u50CF\u5DF2\u56DE\u4F20";
          statusLabel = "\u5DF2\u56DE\u5411";
          step = 2;
          doneCount = TIMELINE.length;
          activeIndex = -1;
          progress = 100;
          sealLines = ["\u5DF2", "\u56DE", "\u5411"];
        } else if (mins >= 3) {
          statusKey = "doing";
          statusText = "\u4EE3\u7948\u798F\u4E2D \xB7 \u6BBF\u524D\u4E0A\u9999\u4E0E\u8BF5\u5FF5\u6B63\u5728\u8FDB\u884C";
          statusLabel = "\u8FDB\u884C\u4E2D";
          step = 1;
          doneCount = 3;
          activeIndex = 3;
          progress = 60;
          sealLines = ["\u4EE3", "\u529E", "\u4E2D"];
        }
        return {
          statusKey,
          statusText,
          statusLabel,
          step,
          steps: STEPS,
          timeline: timelineOf(statusKey, doneCount, activeIndex),
          doneCount,
          activeIndex,
          progress,
          sealLines
        };
      }
      function totalOf(extras) {
        let total = BASE.price;
        (extras || []).forEach(function(k) {
          const item = EXTRAS.filter(function(e) {
            return e.k === k;
          })[0];
          if (item) total += item.price;
        });
        return total;
      }
      module.exports = {
        BASE,
        EXTRAS,
        STEPS,
        TIMELINE,
        statusOf,
        totalOf
      };
    }
  });

  // ../拜神GO小程序原型11.19/utils/culture.js
  var require_culture = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/utils/culture.js"(exports, module) {
      var CULTURE = {
        \u6F6E\u6C55: {
          intro: "\u6F6E\u6C55\u4EBA\u628A\u62DC\u795E\u53EB\u300C\u62DC\u8001\u7237\u300D\u3002\u4E00\u5E74\u5230\u5934\uFF0C\u5404\u6751\u5404\u91CC\u90FD\u6709\u81EA\u5DF1\u7684\u795E\u660E\u51FA\u5DE1\u65E5\uFF0C\u7EA2\u6843\u7CBF\u7684\u751C\u9999\u3001\u9523\u9F13\u4E0E\u6F6E\u5267\uFF0C\u662F\u5F88\u591A\u4EBA\u5BF9\u6545\u4E61\u6700\u5177\u4F53\u7684\u8BB0\u5FC6\u3002",
          festivals: [
            { m: "\u6B63\u6708", t: "\u6E38\u795E\u8D5B\u4F1A\uFF08\u8425\u8001\u7237\uFF09", d: "\u795E\u660E\u51FA\u5DE1\uFF0C\u9523\u9F13\u5F00\u9053\uFF0C\u6751\u6C11\u62AC\u8F7F\u7ED5\u5883\uFF0C\u6CBF\u9014\u8BBE\u9999\u6848\u63A5\u9A7E\u3002" },
            { m: "\u4E8C\u6708", t: "\u52B3\u70ED", d: "\u5404\u4E61\u8F6E\u503C\u505A\u620F\u3001\u8BF7\u795E\u770B\u620F\uFF0C\u4EB2\u621A\u5F80\u6765\uFF0C\u662F\u4E00\u5E74\u91CC\u6700\u70ED\u95F9\u7684\u51E0\u65E5\u3002" },
            { m: "\u4E09\u6708", t: "\u5988\u7956\u8BDE", d: "\u6CBF\u6D77\u4E61\u91CC\u5907\u7CBF\u54C1\u4E0E\u9C9C\u679C\uFF0C\u5411\u6D77\u795E\u7948\u5E73\u5B89\uFF0C\u6E14\u8239\u4E5F\u5728\u8FD9\u65E5\u6B47\u4E00\u6B47\u3002" },
            { m: "\u4E03\u6708", t: "\u4E2D\u5143\u666E\u6E21", d: "\u65BD\u5B64\u3001\u653E\u7130\u53E3\uFF0C\u4F9B\u54C1\u4E30\u76DB\uFF0C\u5FF5\u7684\u662F\u300C\u666E\u6D4E\u300D\u4E24\u4E2A\u5B57\u3002" },
            { m: "\u5341\u4E8C\u6708", t: "\u8C22\u795E", d: "\u4E00\u5E74\u5C06\u5C3D\uFF0C\u5907\u4E09\u7272\u7CBF\u54C1\u7B54\u8C22\u795E\u660E\u8FD9\u4E00\u5E74\u7684\u7167\u62A4\u3002" }
          ],
          offerings: [
            { t: "\u7EA2\u6843\u7CBF", d: "\u7CEF\u7C73\u3001\u9999\u83C7\u3001\u867E\u7C73\u505A\u9985\uFF0C\u6843\u5F62\u5370\u6A21\u538B\u51FA\uFF0C\u84B8\u719F\u540E\u70B9\u4E00\u70B9\u7EA2\uFF0C\u53D6\u300C\u597D\u610F\u5934\u300D\u3002" },
            { t: "\u5364\u9E45", d: "\u6F6E\u6C55\u62DC\u795E\u5E2D\u4E0A\u7684\u786C\u83DC\uFF0C\u8BB2\u7A76\u6574\u53EA\u3001\u8272\u4EAE\u3001\u5207\u4EF6\u9F50\u6574\u3002" },
            { t: "\u5DE5\u592B\u8336\u4E09\u676F", d: "\u4E09\u53EA\u5C0F\u676F\u6446\u6210\u300C\u54C1\u300D\u5B57\uFF0C\u5148\u656C\u795E\uFF0C\u518D\u5206\u4E0E\u5BB6\u4EBA\u3002" }
          ],
          etiquette: ["\u8FDB\u5E99\u5148\u6D17\u624B\uFF0C\u9999\u4EE5\u4E09\u652F\u4E3A\u4E00\u70B7\uFF0C\u70B9\u71C3\u540E\u4E0D\u53EF\u7528\u5634\u5439\u706D\u3002", "\u4F9B\u54C1\u5148\u656C\u795E\u3001\u540E\u5206\u98DF\uFF0C\u53D6\u300C\u6CBE\u798F\u300D\u4E4B\u610F\u3002", "\u795E\u8F7F\u8FC7\u5883\u65F6\u8BA9\u9053\uFF0C\u4E0D\u6A2A\u7A7F\u961F\u4F0D\u3001\u4E0D\u6307\u70B9\u8BC4\u8BF4\u3002"],
          phrase: {
            text: "\u98DF\u8336\u672A\uFF1F",
            syllables: [
              { c: "\u98DF", p: "ziah" },
              { c: "\u8336", p: "d\xEA" },
              { c: "\u672A", p: "bhu\xEA" },
              { c: "\uFF1F", p: "" }
            ],
            mean: "\u559D\u8FC7\u8336\u4E86\u5417\u2014\u2014\u6F6E\u6C55\u4EBA\u6700\u65E5\u5E38\u7684\u4E00\u53E5\u95EE\u5019\u3002"
          },
          tip: "\u7CBF\u54C1\u8981\u5728\u5F53\u5929\u5403\u5B8C\u6216\u5206\u9001\u90BB\u91CC\uFF0C\u4E0D\u7559\u5230\u9694\u591C\u3002"
        },
        \u95FD\u5357: {
          intro: "\u6CC9\u5DDE\u3001\u6F33\u5DDE\u3001\u53A6\u95E8\u4E00\u5E26\u8BB2\u300C\u94FA\u5883\u300D\uFF0C\u4E00\u91CC\u4E00\u5883\uFF0C\u5883\u4E3B\u795E\u660E\u7BA1\u7740\u4E00\u65B9\u4EBA\u7684\u5E73\u5B89\u3002\u7EA2\u7816\u539D\u3001\u71D5\u5C3E\u810A\u4E0B\uFF0C\u9999\u706B\u5E38\u5E38\u662F\u6574\u6761\u8857\u6700\u4EAE\u7684\u90A3\u4E00\u70B9\u3002",
          festivals: [
            { m: "\u6B63\u6708\u521D\u4E5D", t: "\u5929\u516C\u751F", d: "\u7389\u7687\u8BDE\uFF0C\u5BB6\u5BB6\u8BBE\u9999\u6848\u4E8E\u95E8\u524D\uFF0C\u7518\u8517\u3001\u9762\u7EBF\u3001\u4E94\u679C\u6446\u5F97\u6574\u9F50\u3002" },
            { m: "\u4E09\u6708", t: "\u5988\u7956\u8BDE", d: "\u5929\u540E\u5BAB\u524D\u9999\u5BA2\u4E91\u96C6\uFF0C\u8BA8\u4E2A\u300C\u5E73\u5B89\u300D\u4E8C\u5B57\u3002" },
            { m: "\u4E09\u6708\u5341\u4E94", t: "\u4FDD\u751F\u5927\u5E1D\u8BDE", d: "\u533B\u795E\u8BDE\u8FB0\uFF0C\u8001\u4EBA\u5BB6\u4F1A\u6765\u6C42\u4E00\u4EFD\u5B89\u5EB7\u3002" },
            { m: "\u4E03\u6708", t: "\u666E\u6E21", d: "\u5404\u94FA\u8F6E\u666E\uFF0C\u95E8\u53E3\u6446\u4F9B\uFF0C\u706F\u706B\u901A\u5BB5\u3002" }
          ],
          offerings: [
            { t: "\u9762\u7EBF\u5BFF\u6843", d: "\u9762\u7EBF\u7F20\u6210\u6843\u5F62\uFF0C\u53D6\u957F\u5BFF\u7EF5\u957F\uFF0C\u662F\u795D\u5BFF\u4E0E\u7948\u798F\u7684\u5E38\u89C1\u4F9B\u54C1\u3002" },
            { t: "\u7C73\u7CD5\u4E0E\u53D1\u7CBF", d: "\u53D1\u7CBF\u8981\u300C\u53D1\u300D\u5F97\u5F00\u53E3\u7B11\uFF0C\u5BD3\u610F\u53D1\u8FBE\u5174\u65FA\u3002" },
            { t: "\u6E05\u8336\u4E09\u676F", d: "\u6E05\u8336\u4E3A\u656C\uFF0C\u4F9B\u795E\u5148\u4E8E\u4F9B\u4EBA\u3002" },
            { t: "\u4E09\u7272", d: "\u8364\u4F9B\u4E0E\u5426\u8981\u770B\u5BFA\u89C2\u89C4\u5B9A\uFF0C\u4F5B\u5BFA\u4E00\u5F8B\u7528\u6E05\u4F9B\u3002" }
          ],
          etiquette: ["\u8FDB\u6BBF\u4E0D\u8E29\u95E8\u69DB\uFF0C\u5148\u62DC\u5929\u516C\u3001\u540E\u62DC\u4E3B\u795E\u3002", "\u91D1\u7EB8\u4E0D\u843D\u5730\uFF0C\u5316\u91D1\u8981\u5728\u6307\u5B9A\u7089\u4F4D\u3002", "\u6BBF\u5185\u8F7B\u58F0\uFF0C\u62CD\u7167\u5148\u770B\u544A\u793A\u3002"],
          phrase: {
            text: "\u6709\u95F2\u6765\u5750",
            syllables: [
              { c: "\u6709", p: "\u016B" },
              { c: "\u95F2", p: "\xEAng" },
              { c: "\u6765", p: "l\xE2i" },
              { c: "\u5750", p: "ch\u0113" }
            ],
            mean: "\u6709\u7A7A\u6765\u5750\u5750\u2014\u2014\u95FD\u5357\u4EBA\u5F85\u5BA2\u7684\u5BA2\u6C14\u8BDD\u3002"
          },
          tip: "\u300C\u5883\u300D\u662F\u65E7\u65F6\u7684\u90BB\u91CC\u5355\u4F4D\uFF0C\u81F3\u4ECA\u4ECD\u5199\u5728\u4E0D\u5C11\u5BAB\u5E99\u7684\u533E\u989D\u4E0A\u3002"
        },
        \u5BA2\u5BB6: {
          intro: "\u5BA2\u5BB6\u5730\u533A\u591A\u56F4\u5C4B\u4E0E\u4F2F\u516C\uFF08\u571F\u5730\u516C\uFF09\u4FE1\u4EF0\uFF0C\u5C71\u591A\u8DEF\u8FDC\uFF0C\u795E\u660E\u4E5F\u4F4F\u5728\u79BB\u6751\u53E3\u6700\u8FD1\u7684\u5730\u65B9\u3002\u6DFB\u4E01\u4E0A\u706F\u3001\u8FCE\u4F2F\u516C\uFF0C\u90FD\u662F\u6574\u4E2A\u5B97\u65CF\u4E00\u8D77\u53C2\u4E0E\u7684\u5927\u4E8B\u3002",
          festivals: [
            { m: "\u6B63\u6708", t: "\u8FCE\u4F2F\u516C", d: "\u628A\u571F\u5730\u516C\u8BF7\u56DE\u6751\u4E2D\u5750\u9547\uFF0C\u9523\u9F13\u4E0E\u97AD\u70AE\u4E00\u8DEF\u8FCE\u5230\u7960\u5802\u524D\u3002" },
            { m: "\u4E8C\u6708", t: "\u6DFB\u4E01\u4E0A\u706F", d: "\u4E0A\u5E74\u6DFB\u4E86\u7537\u4E01\u7684\u4EBA\u5BB6\u5230\u7960\u5802\u6302\u706F\uFF0C\u5411\u7956\u5B97\u62A5\u559C\u3002" },
            { m: "\u56DB\u6708", t: "\u5988\u7956\u7ED5\u5883", d: "\u6CBF\u6CB3\u4E61\u91CC\u8FCE\u5988\u7956\uFF0C\u8239\u5BB6\u4E0E\u519C\u6237\u540C\u62DC\u3002" },
            { m: "\u516B\u6708", t: "\u4E2D\u79CB\u62DC\u6708", d: "\u6708\u4E0B\u8BBE\u6848\uFF0C\u6446\u6708\u997C\u3001\u67DA\u5B50\u4E0E\u6E05\u8336\uFF0C\u4E00\u5BB6\u4EBA\u5206\u98DF\u3002" }
          ],
          offerings: [
            { t: "\u827E\u7C84\u4E0E\u53D1\u7C84", d: "\u827E\u7C84\u7528\u9C9C\u827E\u8349\u6C41\u548C\u7CEF\u7C73\uFF0C\u6E05\u9999\u5FAE\u82E6\uFF1B\u53D1\u7C84\u53D6\u300C\u53D1\u300D\u7684\u597D\u610F\u5934\u3002" },
            { t: "\u76D0\u7117\u9E21", d: "\u5BA2\u5BB6\u62DC\u795E\u5E2D\u4E0A\u7684\u6574\u9E21\uFF0C\u8BB2\u7A76\u76AE\u8272\u91D1\u9EC4\u3001\u539F\u53EA\u4E0A\u684C\u3002" },
            { t: "\u7C73\u9152", d: "\u81EA\u5BB6\u917F\u7684\u7CEF\u7C73\u9152\uFF0C\u656C\u795E\u4E5F\u656C\u5BA2\u3002" }
          ],
          etiquette: ["\u62DC\u4F2F\u516C\u5148\u656C\u571F\u5730\uFF0C\u518D\u62DC\u4E3B\u795E\u3002", "\u796D\u7956\u6309\u8F88\u5206\u5148\u540E\uFF0C\u665A\u8F88\u5728\u540E\u3002", "\u6DFB\u9999\u6CB9\u968F\u559C\uFF0C\u4E0D\u6500\u6BD4\u6570\u989D\u3002"],
          phrase: {
            text: "\u98DF\u671D\u672A\uFF1F",
            syllables: [
              { c: "\u98DF", p: "shid" },
              { c: "\u671D", p: "zeu" },
              { c: "\u672A", p: "mi" },
              { c: "\uFF1F", p: "" }
            ],
            mean: "\u5403\u8FC7\u65E9\u996D\u4E86\u5417\u2014\u2014\u5BA2\u5BB6\u4EBA\u89C1\u9762\u6700\u5E38\u95EE\u7684\u4E00\u53E5\u3002"
          },
          tip: "\u56F4\u5C4B\u7684\u300C\u9F99\u5385\u300D\u591A\u4F9B\u7956\u5148\u724C\u4F4D\uFF0C\u53C2\u89C2\u65F6\u8BF7\u7ED5\u884C\u3001\u4E0D\u8D8A\u4F4D\u3002"
        },
        \u6C5F\u6D59\u5434\u8D8A: {
          intro: "\u6C5F\u5357\u7684\u4FE1\u4EF0\u5E38\u4E0E\u6C34\u3001\u4E0E\u8695\u6851\u8FDE\u5728\u4E00\u8D77\u3002\u5E99\u4F1A\u591A\u5728\u6625\u5929\uFF0C\u8239\u4E0A\u6302\u706F\u3001\u5CB8\u4E0A\u505A\u620F\uFF0C\u8695\u82B1\u4E0E\u6F6E\u6C34\u90FD\u662F\u8981\u656C\u7684\u3002",
          festivals: [
            { m: "\u4E8C\u6708", t: "\u8695\u82B1\u4F1A", d: "\u8695\u4E61\u8FCE\u8695\u795E\uFF0C\u624E\u8695\u82B1\u3001\u5212\u8239\u62F3\uFF0C\u7948\u4E00\u5E74\u8695\u4E8B\u987A\u9042\u3002" },
            { m: "\u4E09\u6708", t: "\u6E05\u660E\u796D", d: "\u626B\u5893\u4E0E\u8E0F\u9752\u540C\u5728\u4E00\u65E5\uFF0C\u4F9B\u9752\u56E2\u3001\u6446\u67F3\u679D\u3002" },
            { m: "\u4E94\u6708", t: "\u7AEF\u5348\u796D", d: "\u9F99\u821F\u7ADE\u6E21\u524D\u5148\u796D\u6C34\u795E\u4E0E\u5C48\u539F\uFF0C\u88F9\u7CBD\u6295\u6C5F\u7684\u65E7\u4FD7\u81F3\u4ECA\u7559\u6709\u5F71\u5B50\u3002" },
            { m: "\u4E5D\u6708", t: "\u89C2\u6F6E\u796D", d: "\u94B1\u5858\u6C5F\u7554\u796D\u6F6E\u795E\uFF0C\u89C2\u6F6E\u4E4B\u524D\u5148\u656C\u4E00\u676F\u3002" }
          ],
          offerings: [
            { t: "\u9752\u56E2", d: "\u827E\u8349\u6C41\u548C\u7CEF\u7C73\uFF0C\u8C46\u6C99\u6216\u8360\u83DC\u9985\uFF0C\u6E05\u660E\u65F6\u4EE4\uFF0C\u51B7\u98DF\u4E5F\u9999\u3002" },
            { t: "\u5B9A\u80DC\u7CD5", d: "\u7C73\u7C89\u84B8\u6210\uFF0C\u53D6\u300C\u5B9A\u80DC\u300D\u7684\u597D\u53E3\u5F69\uFF0C\u5E38\u4F5C\u559C\u5E86\u4F9B\u70B9\u3002" },
            { t: "\u6E05\u8336\u4E0E\u9C9C\u679C", d: "\u6C5F\u5357\u4F9B\u5E2D\u8BB2\u7A76\u6E05\u723D\uFF0C\u5FCC\u6CB9\u817B\u4E0E\u6D53\u5473\u3002" }
          ],
          etiquette: ["\u8F7B\u58F0\u6162\u6B65\uFF0C\u6BBF\u5185\u4E0D\u6491\u4F1E\u3001\u4E0D\u6234\u5E3D\u3002", "\u4F9B\u679C\u6D17\u51C0\u518D\u4E0A\uFF0C\u4E0D\u843D\u5730\u3001\u4E0D\u5806\u53E0\u8FC7\u9AD8\u3002", "\u6C34\u8FB9\u5E99\u5B87\u6CE8\u610F\u5CB8\u7EBF\u6E7F\u6ED1\uFF0C\u4E0D\u8D8A\u680F\u62CD\u7167\u3002"],
          phrase: {
            text: "\u5403\u8FC7\u996D\u52D2\uFF1F",
            syllables: [
              { c: "\u5403", p: "qih" },
              { c: "\u8FC7", p: "gu" },
              { c: "\u996D", p: "fae" },
              { c: "\u52D2", p: "leq" },
              { c: "\uFF1F", p: "" }
            ],
            mean: "\u996D\u5403\u8FC7\u4E86\u5417\u2014\u2014\u5434\u8BED\u533A\u6700\u5E38\u89C1\u7684\u5BD2\u6684\u3002"
          },
          tip: "\u300C\u8695\u82B1\u300D\u662F\u8695\u4E61\u7684\u5409\u7965\u7269\uFF0C\u65E7\u65F6\u7528\u5F69\u7EB8\u624E\u6210\uFF0C\u63D2\u5728\u8695\u533E\u4E0A\u3002"
        },
        \u4E24\u6E56: {
          intro: "\u695A\u5730\u6709\u5DEB\u50A9\u9057\u98CE\uFF0C\u6C34\u795E\u3001\u706B\u5B98\u4E0E\u9F99\u821F\uFF0C\u662F\u4E24\u6E56\u4EBA\u8BB0\u5FC6\u91CC\u6700\u70ED\u95F9\u7684\u90E8\u5206\u3002\u5E99\u91CC\u7684\u9F13\u4E00\u54CD\uFF0C\u6C5F\u8FB9\u7684\u4EBA\u5C31\u90FD\u51FA\u6765\u4E86\u3002",
          festivals: [
            { m: "\u6B63\u6708", t: "\u9F99\u706F", d: "\u624E\u9F99\u706F\u8D70\u6751\u4E32\u6237\uFF0C\u8FDB\u95E8\u5148\u62DC\u9999\u6848\uFF0C\u53D6\u4E00\u5E74\u5174\u65FA\u3002" },
            { m: "\u4E94\u6708", t: "\u7AEF\u5348\u9F99\u821F", d: "\u4E0B\u6C34\u524D\u796D\u9F99\u5934\u3001\u70B9\u6731\u7802\uFF0C\u9F99\u821F\u624D\u53EF\u5165\u6C5F\u3002" },
            { m: "\u516D\u6708", t: "\u6768\u6CD7\u5C06\u519B\u8BDE", d: "\u6C34\u795E\u8BDE\u8FB0\uFF0C\u8239\u5BB6\u5907\u4F9B\uFF0C\u7948\u884C\u8239\u5E73\u5B89\u3002" },
            { m: "\u4E03\u6708", t: "\u4E2D\u5143", d: "\u6CB3\u8FB9\u653E\u6CB3\u706F\uFF0C\u4E00\u76CF\u706F\u7167\u4E00\u6BB5\u6C34\u8DEF\u3002" }
          ],
          offerings: [
            { t: "\u7CBD\u5B50", d: "\u7AEF\u5348\u4F9B\u7CBD\uFF0C\u78B1\u6C34\u7CBD\u4E0E\u54B8\u8089\u7CBD\u5404\u5907\uFF0C\u656C\u795E\u4E5F\u5206\u90BB\u91CC\u3002" },
            { t: "\u7C73\u9152", d: "\u81EA\u5BB6\u917F\u7684\u7C73\u9152\u4E00\u7897\uFF0C\u656C\u6C34\u795E\u4E5F\u6696\u4EBA\u3002" },
            { t: "\u65F6\u4EE4\u9C9C\u679C", d: "\u516D\u6708\u7684\u6843\u3001\u4E03\u6708\u7684\u85D5\uFF0C\u4F9B\u54C1\u8DDF\u7740\u8282\u6C14\u8D70\u3002" }
          ],
          etiquette: ["\u9999\u70DB\u70B9\u71C3\u540E\u4E0D\u5439\u706D\uFF0C\u7528\u624B\u8F7B\u6247\u3002", "\u62DC\u795E\u65F6\u4E0D\u80CC\u624B\u3001\u4E0D\u63D2\u515C\uFF0C\u7AD9\u59FF\u7AEF\u6574\u3002", "\u6CB3\u706F\u4E0D\u635E\u53D6\uFF0C\u8BA9\u5B83\u987A\u6C34\u6F02\u8D70\u3002"],
          phrase: {
            text: "\u5477\u996D\u54D2\u5187\uFF1F",
            syllables: [
              { c: "\u5477", p: "qia" },
              { c: "\u996D", p: "fan" },
              { c: "\u54D2", p: "da" },
              { c: "\u5187", p: "mao" },
              { c: "\uFF1F", p: "" }
            ],
            mean: "\u5403\u8FC7\u996D\u6CA1\u6709\u2014\u2014\u6E58\u8BED\u91CC\u7684\u65E5\u5E38\u95EE\u5019\u3002"
          },
          tip: "\u300C\u50A9\u300D\u662F\u53E4\u8001\u7684\u9A71\u75AB\u4EEA\u5F0F\uFF0C\u5982\u4ECA\u591A\u5728\u6C11\u4FD7\u8282\u5E86\u4E2D\u91CD\u73B0\u3002"
        },
        \u5DF4\u8700: {
          intro: "\u5DDD\u6E1D\u4EBA\u628A\u5E99\u53EB\u300C\u5E99\u5B50\u300D\uFF0C\u5C71\u9053\u4E0A\u9999\u662F\u5E38\u4E8B\u3002\u4E8C\u90CE\u795E\u3001\u6587\u660C\u5E1D\u541B\u3001\u5DDD\u4E3B\uFF0C\u5404\u6709\u5404\u7684\u9999\u706B\uFF0C\u4E5F\u5404\u6709\u5404\u7684\u5C71\u5934\u3002",
          festivals: [
            { m: "\u6B63\u6708", t: "\u4E0A\u4E5D\u4F1A", d: "\u6B63\u6708\u521D\u4E5D\u8D76\u5E99\u4F1A\uFF0C\u767B\u9AD8\u4E0A\u9999\uFF0C\u6C42\u4E00\u5E74\u987A\u9042\u3002" },
            { m: "\u4E8C\u6708", t: "\u6587\u660C\u4F1A", d: "\u8BFB\u4E66\u4EBA\u62DC\u6587\u660C\uFF0C\u6C42\u4E00\u652F\u300C\u6587\u8FD0\u300D\u7684\u597D\u7B7E\u3002" },
            { m: "\u516D\u6708", t: "\u5DDD\u4E3B\u4F1A", d: "\u796D\u5DDD\u4E3B\u674E\u51B0\uFF0C\u5FF5\u7684\u662F\u6CBB\u6C34\u4E0E\u5B89\u6F9C\u3002" },
            { m: "\u4E03\u6708", t: "\u4E2D\u5143", d: "\u70E7\u88B1\u5B50\u3001\u5199\u5305\u5C01\uFF0C\u628A\u5FF5\u60F3\u5BC4\u7ED9\u8FDC\u53BB\u7684\u4EB2\u4EBA\u3002" }
          ],
          offerings: [
            { t: "\u76D6\u7897\u8336", d: "\u4E00\u7897\u76D6\u7897\u8336\u656C\u795E\uFF0C\u4E5F\u662F\u5DDD\u4EBA\u5F85\u5BA2\u7684\u57FA\u672C\u793C\u6570\u3002" },
            { t: "\u51C9\u7CD5\u4E0E\u7C73\u7CD5", d: "\u6E05\u751C\u4E0D\u817B\uFF0C\u590F\u5929\u4E0A\u4F9B\u6700\u5E38\u89C1\u3002" },
            { t: "\u9C9C\u679C", d: "\u5C71\u4E0A\u7684\u4F9B\u679C\u8BB2\u7A76\u65B0\u9C9C\uFF0C\u6446\u4E09\u6216\u4E94\u679A\uFF0C\u53D6\u5355\u6570\u3002" }
          ],
          etiquette: ["\u4E0A\u9999\u4ECE\u53F3\u4FA7\u8D77\uFF0C\u987A\u65F6\u9488\u4F9D\u6B21\u800C\u62DC\u3002", "\u6BBF\u5185\u4E0D\u6253\u4F1E\u3001\u4E0D\u5438\u70DF\uFF0C\u5C71\u8DEF\u6162\u884C\u3002", "\u9047\u5E99\u4F1A\u4EBA\u591A\uFF0C\u968F\u4EBA\u6D41\u8D70\uFF0C\u4E0D\u9006\u884C\u63A8\u6324\u3002"],
          phrase: {
            text: "\u5DF4\u9002\u5F97\u677F",
            syllables: [
              { c: "\u5DF4", p: "b\u0101" },
              { c: "\u9002", p: "s\xEC" },
              { c: "\u5F97", p: "d\xE8" },
              { c: "\u677F", p: "b\u01CEn" }
            ],
            mean: "\u8212\u670D\u5F97\u5F88\u2014\u2014\u5DDD\u6E1D\u4EBA\u5FC3\u91CC\u6700\u75DB\u5FEB\u7684\u4E00\u53E5\u3002"
          },
          tip: "\u5C71\u9053\u5BFA\u89C2\u591A\u5728\u6797\u533A\uFF0C\u660E\u706B\u4E0E\u9999\u70DB\u987B\u5728\u6307\u5B9A\u7089\u4F4D\u4F7F\u7528\u3002"
        },
        "\u534E\u5317/\u4E1C\u5317": {
          intro: "\u5317\u65B9\u7684\u5E99\u4F1A\u591A\u5728\u6625\u79CB\u4E24\u5B63\uFF0C\u78A7\u971E\u5143\u541B\u3001\u836F\u738B\u3001\u5173\u5E1D\u5404\u6709\u5E99\u4F1A\u65E5\u3002\u4EBA\u6324\u7740\u4EBA\u5F80\u4E0A\u8D70\uFF0C\u9999\u706B\u6C14\u6DF7\u7740\u7CD6\u7092\u6817\u5B50\u7684\u5473\u9053\u3002",
          festivals: [
            { m: "\u4E09\u6708", t: "\u5A18\u5A18\u8BDE", d: "\u78A7\u971E\u5143\u541B\u8BDE\u8FB0\uFF0C\u767B\u5C71\u8FDB\u9999\uFF0C\u6C42\u5B50\u6C42\u5E73\u5B89\u7684\u4EBA\u6700\u591A\u3002" },
            { m: "\u56DB\u6708", t: "\u836F\u738B\u5E99\u4F1A", d: "\u836F\u738B\u8BDE\uFF0C\u65E7\u65F6\u533B\u9986\u65BD\u8336\u3001\u9001\u836F\uFF0C\u5E99\u524D\u6446\u6EE1\u836F\u6750\u644A\u3002" },
            { m: "\u4E03\u6708", t: "\u4E2D\u5143", d: "\u653E\u6CB3\u706F\u3001\u70E7\u5305\u88B1\uFF0C\u5317\u65B9\u591A\u5728\u5C71\u53E3\u4E0E\u6CB3\u6E7E\u5904\u3002" },
            { m: "\u4E5D\u6708", t: "\u91CD\u9633", d: "\u767B\u9AD8\u656C\u8001\uFF0C\u4F9B\u91CD\u9633\u7CD5\u4E0E\u83CA\u82B1\u9152\u3002" }
          ],
          offerings: [
            { t: "\u67A3\u7CD5\u4E0E\u9762\u5851", d: "\u5317\u65B9\u9762\u98DF\u4E3A\u656C\uFF0C\u67A3\u7CD5\u84B8\u5F97\u9AD8\uFF0C\u53D6\u300C\u6B65\u6B65\u9AD8\u300D\u3002" },
            { t: "\u767D\u9152\u4E0E\u679C\u54C1", d: "\u4E00\u676F\u767D\u9152\u3001\u4E00\u76D8\u82F9\u679C\uFF0C\u8BB2\u7A76\u5B9E\u5728\u3002" },
            { t: "\u6E05\u8336", d: "\u4F5B\u5BFA\u4E00\u5F8B\u6E05\u4F9B\uFF0C\u4E0D\u5E26\u8364\u8165\u3002" }
          ],
          etiquette: ["\u8FDB\u6BBF\u8131\u5E3D\uFF0C\u53CC\u624B\u4E0A\u4F9B\uFF0C\u4E0D\u5355\u624B\u9012\u7269\u3002", "\u5E99\u4F1A\u4EBA\u591A\u4E0D\u63A8\u6324\uFF0C\u8001\u4EBA\u5C0F\u5B69\u5148\u884C\u3002", "\u8BB8\u613F\u540E\u8F7B\u58F0\u79BB\u5F00\uFF0C\u4E0D\u5728\u6BBF\u5185\u4E45\u7559\u55A7\u54D7\u3002"],
          phrase: {
            text: "\u5403\u4E86\u5417\u60A8",
            syllables: [
              { c: "\u5403", p: "ch\u012B" },
              { c: "\u4E86", p: "le" },
              { c: "\u5417", p: "ma" },
              { c: "\u60A8", p: "n\xEDn" }
            ],
            mean: "\u5403\u8FC7\u4E86\u5417\u2014\u2014\u5317\u4EAC\u8BDD\u91CC\u6700\u987A\u53E3\u7684\u4E00\u53E5\u95EE\u5019\u3002"
          },
          tip: "\u5317\u65B9\u5E99\u4F1A\u591A\u5728\u5C71\u4E0A\uFF0C\u4E0A\u5C71\u524D\u5148\u770B\u5929\u6C14\u4E0E\u9632\u706B\u516C\u544A\u3002"
        },
        \u897F\u5317\u9655\u7518: {
          intro: "\u9655\u7518\u4E00\u5E26\u5173\u5E1D\u5E99\u3001\u57CE\u968D\u5E99\u6700\u591A\u3002\u793E\u706B\u4E00\u5F00\uFF0C\u9523\u9F13\u80FD\u4ECE\u6751\u5934\u4F20\u5230\u6751\u5C3E\uFF1B\u5E99\u524D\u7684\u82B1\u998D\uFF0C\u662F\u4E3B\u5987\u4EEC\u4E00\u5E74\u91CC\u6700\u7528\u5FC3\u7684\u4E00\u4EF6\u624B\u4F5C\u3002",
          festivals: [
            { m: "\u6B63\u6708", t: "\u793E\u706B", d: "\u5316\u88C5\u5DE1\u6E38\u3001\u8E29\u9AD8\u8DF7\u3001\u821E\u9F99\u821E\u72EE\uFF0C\u5148\u5230\u5E99\u524D\u656C\u795E\u518D\u8D70\u6751\u3002" },
            { m: "\u4E94\u6708\u5341\u4E09", t: "\u5173\u5E1D\u78E8\u5200\u4F1A", d: "\u5173\u5E1D\u78E8\u5200\u65E5\uFF0C\u5E99\u524D\u5531\u620F\uFF0C\u53D6\u300C\u5FE0\u4E49\u300D\u4E8C\u5B57\u3002" },
            { m: "\u516D\u6708", t: "\u57CE\u968D\u51FA\u5DE1", d: "\u57CE\u968D\u795E\u50CF\u51FA\u5DE1\uFF0C\u524D\u6709\u4EEA\u4ED7\uFF0C\u6CBF\u9014\u8BBE\u9999\u6848\u3002" },
            { m: "\u4E5D\u6708", t: "\u91CD\u9633", d: "\u767B\u9AD8\u3001\u656C\u8001\uFF0C\u4F9B\u82B1\u998D\u4E0E\u82F9\u679C\u3002" }
          ],
          offerings: [
            { t: "\u82B1\u998D", d: "\u9762\u56E2\u634F\u6210\u82B1\u3001\u9E1F\u3001\u9C7C\u5F62\uFF0C\u84B8\u719F\u70B9\u7EA2\uFF0C\u662F\u9655\u7518\u4F9B\u684C\u4E0A\u7684\u4E3B\u89D2\u3002" },
            { t: "\u81CA\u5B50\u9762", d: "\u4E00\u7897\u9762\u656C\u795E\uFF0C\u4E5F\u5F85\u5BA2\uFF0C\u8BB2\u7A76\u300C\u8584\u7B4B\u5149\u3001\u714E\u7A00\u6C6A\u300D\u3002" },
            { t: "\u82F9\u679C", d: "\u897F\u5317\u679C\u54C1\u4EE5\u82F9\u679C\u4E3A\u5E38\uFF0C\u6446\u5355\u6570\uFF0C\u6D17\u51C0\u4E0D\u524A\u76AE\u3002" }
          ],
          etiquette: ["\u793E\u706B\u961F\u4F0D\u884C\u8FDB\u65F6\u4E0D\u6A2A\u7A7F\u3001\u4E0D\u6321\u9053\u3002", "\u8FDB\u6BBF\u8131\u5E3D\u3001\u6574\u8863\uFF0C\u9999\u706B\u94B1\u968F\u610F\u4E0D\u6500\u6BD4\u3002", "\u5E99\u524D\u644A\u4F4D\u591A\uFF0C\u6CE8\u610F\u660E\u706B\u4E0E\u6CB9\u9505\u3002"],
          phrase: {
            text: "\u5403\u4E86\u4E48",
            syllables: [
              { c: "\u5403", p: "ch\u012B" },
              { c: "\u4E86", p: "le" },
              { c: "\u4E48", p: "me" }
            ],
            mean: "\u5403\u8FC7\u4E86\u5417\u2014\u2014\u897F\u5317\u4EBA\u89C1\u9762\u6700\u5B9E\u5728\u7684\u4E00\u53E5\u3002"
          },
          tip: "\u82B1\u998D\u7684\u6837\u5F0F\u5404\u6709\u8BB2\u6CD5\uFF0C\u9C7C\u53D6\u300C\u6709\u4F59\u300D\u3001\u6843\u53D6\u300C\u957F\u5BFF\u300D\u3002"
        }
      };
      function of(regionName) {
        return CULTURE[regionName] || CULTURE["\u6F6E\u6C55"];
      }
      module.exports = { CULTURE, of };
    }
  });

  // ../拜神GO小程序原型11.19/pages/home/home.js
  var require_home = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/pages/home/home.js"() {
      var app = getApp();
      var store = require_store();
      var themeUtil = require_theme();
      var util = require_util();
      var proxy = require_proxy();
      var cultureUtil = require_culture();
      var templeData = require_data();
      var WEEK_LABELS = ["\u4E00", "\u4E8C", "\u4E09", "\u56DB", "\u4E94", "\u516D", "\u65E5"];
      var NAME_PREFIXES = [
        "\u5317\u4EAC",
        "\u4E0A\u6D77",
        "\u5E7F\u5DDE",
        "\u6DF1\u5733",
        "\u676D\u5DDE",
        "\u82CF\u5DDE",
        "\u5357\u4EAC",
        "\u6B66\u6C49",
        "\u957F\u6C99",
        "\u6210\u90FD",
        "\u91CD\u5E86",
        "\u897F\u5B89",
        "\u5170\u5DDE",
        "\u5929\u6C34",
        "\u592A\u539F",
        "\u5927\u540C",
        "\u6D1B\u9633",
        "\u5F00\u5C01",
        "\u6CC9\u5DDE",
        "\u53A6\u95E8",
        "\u6F33\u5DDE",
        "\u798F\u5DDE",
        "\u8386\u7530",
        "\u6F6E\u5DDE",
        "\u6C55\u5934",
        "\u63ED\u9633",
        "\u6885\u5DDE",
        "\u9976\u5E73",
        "\u540C\u5B89",
        "\u5B81\u6CE2",
        "\u821F\u5C71",
        "\u666E\u9640\u5C71",
        "\u6B66\u5F53\u5C71",
        "\u4E94\u53F0\u5C71",
        "\u5CE8\u7709\u5C71",
        "\u4E5D\u534E\u5C71",
        "\u5357\u5CB3"
      ];
      function aliasOf(name) {
        for (let i = 0; i < NAME_PREFIXES.length; i++) {
          const p = NAME_PREFIXES[i];
          if (name.indexOf(p) === 0 && name.length - p.length >= 3) {
            return name.slice(p.length);
          }
        }
        return "";
      }
      Page({
        data: {
          top: 20,
          navHeight: 44,
          theme: {},
          subtitle: "",
          sel: { year: 2026, month: 0, day: 1, dayText: "01" },
          weekText: "",
          ganZhi: "",
          weekLabels: WEEK_LABELS,
          weekDays: [],
          almanac: { yi: [], ji: [], motto: "" },
          yiText: "",
          jiText: "",
          weather: { condition: "", temperature: 0, wind: "" },
          teasers: [],
          phrase: {},
          proxyOrders: [],
          proxySub: ""
        },
        onLoad() {
          this.setData({
            top: app.globalData.statusBarTop,
            navHeight: app.globalData.navHeight
          });
          const now = /* @__PURE__ */ new Date();
          this.now = new Date(now.getFullYear(), now.getMonth(), now.getDate());
          const map = {};
          templeData.regions.forEach(function(r) {
            r.temples.forEach(function(t) {
              map[t.name] = r;
            });
          });
          this.templeRegionMap = map;
        },
        // 扫一扫：识别线下二维码里的寺观，跳到它的介绍页
        onScan() {
          wx.scanCode({
            onlyFromCamera: false,
            scanType: ["qrCode"],
            success: (res) => {
              this.openScannedTemple(res.result || res.rawData || res.path || "");
            },
            fail: () => {
            }
          });
        },
        // 扫码内容 → 候选寺观列表
        findTemples(raw) {
          const map = this.templeRegionMap || {};
          const out = [];
          const push = function(n) {
            if (map[n] && !out.some(function(x) {
              return x.name === n;
            })) {
              out.push({ name: n, region: map[n] });
            }
          };
          if (!raw) return out;
          let s = String(raw);
          try {
            s = decodeURIComponent(s);
          } catch (e) {
          }
          const m = s.match(/[?&](?:temple|name|tname|t)=([^&#]+)/);
          if (m) {
            let v = m[1];
            try {
              v = decodeURIComponent(v);
            } catch (e) {
            }
            if (map[v]) {
              push(v);
              return out;
            }
          }
          Object.keys(map).forEach(function(n) {
            if (s.indexOf(n) >= 0) push(n);
          });
          if (out.length) return out;
          Object.keys(map).forEach(function(n) {
            const alias = aliasOf(n);
            if (alias && s.indexOf(alias) >= 0) push(n);
          });
          return out;
        },
        matchTempleName(raw) {
          const list = this.findTemples(raw);
          if (!list.length) return "";
          return list.length === 1 ? list[0].name : "";
        },
        openScannedTemple(raw) {
          const list = this.findTemples(raw);
          if (!list.length) {
            wx.showModal({
              title: "\u6CA1\u8BA4\u51FA\u8FD9\u5904\u5BFA\u89C2",
              content: "\u4E8C\u7EF4\u7801\u91CC\u6CA1\u6709\u53EF\u8BC6\u522B\u7684\u5BFA\u89C2\u540D\u79F0\u3002\u53EF\u4EE5\u8BA9\u5BFA\u89C2\u628A\u540D\u79F0\u5199\u8FDB\u4E8C\u7EF4\u7801\uFF0C\u4F8B\u5982\u300C\u5317\u4EAC\u96CD\u548C\u5BAB\u300D\u3002",
              showCancel: false,
              confirmText: "\u77E5\u9053\u4E86",
              confirmColor: (this.data.theme || {}).primary
            });
            return;
          }
          if (list.length > 1) {
            wx.showActionSheet({
              itemList: list.slice(0, 6).map(function(x) {
                return x.name + " \xB7 " + x.region.name;
              }),
              success: (res) => {
                const pick = list[res.tapIndex];
                if (pick) this.gotoTemple(pick);
              },
              fail: () => {
              }
            });
            return;
          }
          this.gotoTemple(list[0]);
        },
        gotoTemple(item) {
          if (!item) return;
          wx.navigateTo({
            url: "/pkgFlow/pages/temple/temple?name=" + encodeURIComponent(item.name) + "&region=" + encodeURIComponent(item.region.name) + "&from=scan"
          });
        },
        onShow() {
          this.refresh();
          const theme = themeUtil.themeOf(themeUtil.getRegion());
          themeUtil.applyTabBar(theme);
          if (wx.setBackgroundColor) {
            try {
              wx.setBackgroundColor({
                backgroundColor: theme.primary,
                backgroundColorTop: theme.primary,
                backgroundColorBottom: theme.primary
              });
            } catch (e) {
            }
          }
        },
        refresh() {
          const region = themeUtil.getRegion();
          const theme = themeUtil.themeOf(region);
          const now = /* @__PURE__ */ new Date();
          this.now = new Date(now.getFullYear(), now.getMonth(), now.getDate());
          const culture = cultureUtil.of(region.name);
          this.setData({
            theme,
            subtitle: region.subtitle || "",
            weather: util.mockWeather(now, region),
            teasers: (culture.festivals || []).slice(0, 3),
            phrase: culture.phrase || {}
          });
          this.buildAlmanac(this.now);
          this.loadProxy();
        },
        buildAlmanac(date) {
          const region = themeUtil.getRegion();
          const now = this.now || date;
          const days = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
          const weekStart = new Date(now.getTime());
          weekStart.setDate(now.getDate() - (now.getDay() + 6) % 7);
          const weekDays = [];
          for (let i = 0; i < 7; i++) {
            const d = new Date(weekStart.getTime());
            d.setDate(weekStart.getDate() + i);
            const key = util.dateKey(d);
            weekDays.push({
              key,
              label: WEEK_LABELS[i],
              num: d.getDate(),
              isToday: d.getDate() === now.getDate() && d.getMonth() === now.getMonth(),
              selected: d.getFullYear() === date.getFullYear() && d.getMonth() === date.getMonth() && d.getDate() === date.getDate()
            });
          }
          const almanac = util.mockAlmanac(date, region.name);
          this.setData({
            sel: {
              year: date.getFullYear(),
              month: date.getMonth(),
              day: date.getDate(),
              dayText: util.pad(date.getDate())
            },
            weekText: util.WEEK[date.getDay()],
            weekDays,
            almanac,
            yiText: almanac.yi.join(" \xB7 "),
            jiText: almanac.ji.join(" \xB7 "),
            ganZhi: util.ganZhiYear(date.getFullYear()) + "\u5E74"
          });
          this.curDate = date;
        },
        pickWeek(e) {
          const key = e.currentTarget.dataset.key;
          const parts = key.split("-");
          const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
          this.buildAlmanac(d);
        },
        openCulture() {
          wx.navigateTo({ url: "/pkgRegion/pages/culture/culture" });
        },
        loadProxy() {
          const raw = store.get("proxyOrders") || [];
          const list = raw.map(function(o) {
            const st = proxy.statusOf(o);
            return Object.assign({}, o, {
              statusKey: st.statusKey,
              statusLabel: st.statusLabel,
              statusText: st.statusText
            });
          });
          let active = 0;
          list.forEach(function(o) {
            if (o.statusKey !== "done") active += 1;
          });
          const proxySub = list.length ? "\u5171 " + list.length + " \u5355" + (active ? " \xB7 " + active + " \u5355\u8FDB\u884C\u4E2D" : " \xB7 \u5168\u90E8\u5DF2\u5B8C\u6210") : "";
          this.setData({ proxyOrders: list, proxySub });
        },
        goProxyOrders() {
          wx.navigateTo({ url: "/pkgProxy/pages/orders/orders" });
        },
        goPray() {
          wx.navigateTo({ url: "/pkgFlow/pages/flow/flow" });
        },
        onShareAppMessage() {
          return {
            title: "\u62DC\u795EGO \xB7 \u5FC3\u6709\u6240\u613F\uFF0C\u798F\u6709\u6240\u5E94",
            path: "/pages/home/home"
          };
        }
      });
    }
  });

  // ../拜神GO小程序原型11.19/pages/community/community.js
  var require_community = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/pages/community/community.js"() {
      var store = require_store();
      var themeUtil = require_theme();
      var AVATARS = [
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
        "/images/community/avatars/a12.webp"
      ];
      function avatarFor(name) {
        const s = String(name || "\u798F\u4E3B");
        let h = 0;
        for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 1e5;
        return AVATARS[h % AVATARS.length];
      }
      var SEED = [
        { id: 1, author: "\u963F\u6995", regionName: "\u6F6E\u6C55", text: "\u52A0\u73ED\u5230\u4E5D\u70B9\uFF0C\u684C\u4E0A\u90A3\u676F\u8336\u5DF2\u7ECF\u51C9\u4E86\u3002\u4ECA\u5929\u6CA1\u8D76\u4E0A\u56DE\u5BB6\u62DC\u8001\u7237\uFF0C\u5C31\u5728\u5C0F\u7A0B\u5E8F\u91CC\u66FF\u5BB6\u91CC\u6DFB\u4E86\u4E00\u70B7\u9999\u3002\u770B\u5230\u56DE\u4F20\u7167\u7247\u7684\u65F6\u5019\uFF0C\u5DE5\u4F4D\u7A97\u5916\u7684\u706F\u8FD8\u4EAE\u7740\uFF0C\u5FC3\u91CC\u5012\u6162\u6162\u9759\u4E0B\u6765\u4E86\u3002", images: ["/images/community/c01.webp"], video: "", likes: 26, liked: false, avatar: AVATARS[0], ts: Date.now() - 36e5 },
        { id: 2, author: "\u5C0F\u6EE1", regionName: "\u95FD\u5357", text: "\u5468\u672B\u56DE\u5BB6\uFF0C\u5988\u5988\u4E00\u65E9\u5C31\u628A\u4F9B\u684C\u64E6\u5E72\u51C0\u4E86\u3002\u7EA2\u6843\u7CBF\u3001\u53D1\u7CD5\u3001\u4E09\u676F\u6E05\u8336\u6446\u597D\uFF0C\u6211\u8D1F\u8D23\u70B9\u9999\u3002\u5979\u8BF4\u62DC\u8001\u7237\u4E0D\u7528\u94FA\u5F20\uFF0C\u5FC3\u610F\u5230\u4E86\u5C31\u597D\u3002", images: ["/images/community/c02.webp"], video: "", likes: 18, liked: false, avatar: AVATARS[9], ts: Date.now() - 26 * 36e5 },
        { id: 3, author: "\u5C71\u95F4", regionName: "\u5DF4\u8700", text: "\u51FA\u95E8\u4E0A\u73ED\u524D\u5728\u9633\u53F0\u70B9\u4E86\u4E09\u70B7\u9999\uFF0C\u697C\u4E0B\u65E9\u70B9\u644A\u521A\u5F00\u706B\u3002\u70DF\u548C\u8C46\u6D46\u7684\u70ED\u6C14\u4E00\u8D77\u98D8\u4E0A\u6765\uFF0C\u7A81\u7136\u89C9\u5F97\u4ECA\u5929\u5E94\u8BE5\u4F1A\u987A\u5229\u4E00\u70B9\u3002", images: ["/images/community/c03.webp"], video: "", likes: 41, liked: false, avatar: AVATARS[6], ts: Date.now() - 3 * 864e5 },
        { id: 4, author: "\u963F\u51B0", regionName: "\u6F6E\u6C55", text: "\u52A0\u73ED\u5230\u5341\u70B9\uFF0C\u672C\u6765\u60F3\u5468\u672B\u53BB\u5F00\u5143\u5BFA\uFF0C\u7ED3\u679C\u53C8\u6392\u4E86\u73ED\u3002\u56DE\u9152\u5E97\u8DEF\u4E0A\u6253\u5F00\u5C0F\u7A0B\u5E8F\uFF0C\u628A\u5FC3\u613F\u5199\u4E0B\u6765\uFF0C\u9009\u4E86\u4E00\u6B21\u4EE3\u7948\u798F\u3002\u6D41\u7A0B\u5F88\u6162\uFF0C\u4E0D\u4F1A\u50AC\u4F60\uFF0C\u770B\u5230\u8FDB\u5EA6\u66F4\u65B0\u65F6\uFF0C\u8FD8\u662F\u6709\u70B9\u60F3\u5BB6\u3002", images: [], video: "", likes: 9, liked: false, avatar: AVATARS[2], ts: Date.now() - 2 * 36e5 },
        { id: 5, author: "\u5357\u97F3", regionName: "\u95FD\u5357", text: "\u5728\u5916\u5730\u5F85\u4E86\u4E09\u5E74\uFF0C\u5929\u540E\u5BAB\u53EA\u5728\u5C0F\u65F6\u5019\u53BB\u8FC7\u3002\u524D\u51E0\u5929\u7528\u5C0F\u7A0B\u5E8F\u7ED9\u5BB6\u91CC\u62A5\u4E86\u5E73\u5B89\uFF0C\u9694\u5929\u6536\u5230\u4E0A\u9999\u56DE\u4F20\u3002\u660E\u660E\u9694\u7740\u51E0\u767E\u516C\u91CC\uFF0C\u8FD8\u662F\u89C9\u5F97\u88AB\u7167\u987E\u5230\u4E86\u3002", images: [], video: "", likes: 33, liked: false, avatar: AVATARS[7], ts: Date.now() - 5 * 36e5 },
        { id: 6, author: "\u963F\u8D24", regionName: "\u6F6E\u6C55", text: "\u5976\u5976\u817F\u811A\u4E0D\u65B9\u4FBF\uFF0C\u4EE5\u524D\u603B\u50AC\u6211\u53BB\u5E99\u91CC\u3002\u73B0\u5728\u6211\u5728\u5C0F\u7A0B\u5E8F\u91CC\u66FF\u5979\u5199\u5FC3\u613F\u3001\u9009\u4F9B\u54C1\uFF0C\u518D\u628A\u56DE\u4F20\u8BB0\u5F55\u62FF\u7ED9\u5979\u770B\u3002\u5979\u6234\u7740\u8001\u82B1\u955C\u4E00\u5F20\u5F20\u7FFB\uFF0C\u6BD4\u6211\u8BF4\u4EC0\u4E48\u90FD\u9AD8\u5174\u3002", images: [], video: "", likes: 57, liked: false, avatar: AVATARS[1], ts: Date.now() - 9 * 36e5 },
        { id: 7, author: "\u6728\u9636", regionName: "\u5DF4\u8700", text: "\u5DE5\u4F4D\u642C\u5230\u9760\u7A97\u4EE5\u540E\uFF0C\u628A\u53BB\u5E74\u6C42\u7684\u5E73\u5B89\u7B26\u6302\u5728\u4E86\u663E\u793A\u5668\u65C1\u8FB9\u3002\u8D76\u65B9\u6848\u5361\u4F4F\u7684\u65F6\u5019\u62AC\u5934\u770B\u4E00\u773C\uFF0C\u63D0\u9192\u81EA\u5DF1\u522B\u6025\uFF0C\u5148\u628A\u773C\u524D\u8FD9\u4E00\u6B65\u505A\u5B8C\u3002", images: ["/images/community/c04.webp"], video: "", likes: 22, liked: false, avatar: AVATARS[4], ts: Date.now() - 1 * 864e5 },
        { id: 8, author: "\u963F\u5C9A", regionName: "\u95FD\u5357", text: "\u8FD9\u6B21\u56DE\u5BB6\uFF0C\u5976\u5976\u7167\u65E7\u6BCF\u5468\u64E6\u4E00\u904D\u4F9B\u684C\u3002\u6211\u5E2E\u5979\u6362\u4E86\u65B0\u7684\u4F9B\u82B1\uFF0C\u987A\u624B\u62CD\u4E86\u4E24\u5F20\u3002\u65E7\u74F7\u76D8\u91CC\u7684\u9999\u7070\u3001\u684C\u89D2\u7684\u8001\u82B1\u955C\uFF0C\u6BD4\u4EFB\u4F55\u6EE4\u955C\u90FD\u597D\u770B\u3002", images: ["/images/community/c05.webp", "/images/community/c06.webp"], video: "", likes: 15, liked: false, avatar: AVATARS[11], ts: Date.now() - 2 * 864e5 },
        { id: 9, author: "\u963F\u6B63", regionName: "\u5CAD\u5357", text: "\u4EE5\u524D\u62DC\u5B8C\u5C31\u5FD8\uFF0C\u73B0\u5728\u6BCF\u6B21\u7948\u798F\u90FD\u4F1A\u7559\u5728\u8BB0\u5F55\u91CC\u3002\u6628\u665A\u7FFB\u5230\u4E09\u4E2A\u6708\u524D\u5199\u7684\u90A3\u53E5\u300C\u5E0C\u671B\u7238\u7238\u5C11\u62BD\u70B9\u70DF\u300D\uFF0C\u5C45\u7136\u771F\u505A\u5230\u4E86\u3002", images: [], video: "", likes: 12, liked: false, avatar: AVATARS[8], ts: Date.now() - 3 * 864e5 },
        { id: 10, author: "\u9752\u82D4", regionName: "\u6C5F\u5357", text: "\u559C\u6B22\u6BCF\u5929\u6253\u5F00\u770B\u4E00\u773C\u9EC4\u5386\u3002\u5B9C\u5FCC\u4E0D\u4E00\u5B9A\u90FD\u7167\u7740\u505A\uFF0C\u4F46\u90A3\u79CD\u88AB\u4EBA\u8F7B\u58F0\u63D0\u9192\u4E00\u53E5\u300C\u4ECA\u5929\u6162\u4E00\u70B9\u300D\u7684\u611F\u89C9\u5F88\u597D\u3002", images: [], video: "", likes: 38, liked: false, avatar: AVATARS[3], ts: Date.now() - 4 * 864e5 },
        { id: 11, author: "\u963F\u6995", regionName: "\u6F6E\u6C55", text: "\u665A\u4E0A\u6536\u5DE5\u8DEF\u8FC7\u8001\u8857\uFF0C\u94FA\u5B50\u95E8\u53E3\u5DF2\u7ECF\u5728\u62DC\u8001\u7237\u3002\u6CA1\u8FDB\u53BB\u6253\u6270\uFF0C\u53EA\u5728\u8DEF\u8FB9\u62CD\u4E86\u4E00\u5F20\u706F\u548C\u9999\u3002\u5C0F\u65F6\u5019\u89C9\u5F97\u8FD9\u5957\u6D41\u7A0B\u5F88\u957F\uFF0C\u73B0\u5728\u53CD\u800C\u89C9\u5F97\u8E0F\u5B9E\u3002", images: ["/images/community/c07.webp"], video: "", likes: 7, liked: false, avatar: AVATARS[0], ts: Date.now() - 5 * 864e5 },
        { id: 12, author: "\u5C0F\u79BE", regionName: "\u5DF4\u8700", text: "\u5E26\u5988\u5988\u53BB\u8FD8\u613F\uFF0C\u56DE\u7A0B\u7684\u8F66\u4E0A\u5979\u4E00\u76F4\u5FF5\u53E8\u6211\u5C0F\u65F6\u5019\u3002\u665A\u4E0A\u628A\u8FD9\u6BB5\u5199\u8FDB\u7948\u798F\u8BB0\u5F55\uFF0C\u6015\u4EE5\u540E\u5FD8\u4E86\u3002", images: [], video: "", likes: 46, liked: false, avatar: AVATARS[5], ts: Date.now() - 6 * 864e5 }
      ];
      var DISLIKE_BASE = {
        1: 1,
        3: 2,
        6: 1,
        8: 1
      };
      var COMMENT_SEED = {
        1: [
          { author: "\u5C0F\u6EE1", avatar: AVATARS[9], text: "\u5DE5\u4F4D\u90A3\u76CF\u706F\u6211\u4E5F\u6709\u5370\u8C61\uFF0C\u8F9B\u82E6\u4E86\u3002", ts: Date.now() - 18e5 },
          { author: "\u963F\u51B0", avatar: AVATARS[2], text: "\u770B\u5230\u56DE\u4F20\u7167\u7247\u90A3\u4E00\u4E0B\uFF0C\u771F\u7684\u4F1A\u5B89\u5FC3\u3002", ts: Date.now() - 12e5 }
        ],
        3: [
          { author: "\u9752\u82D4", avatar: AVATARS[3], text: "\u70DF\u548C\u8C46\u6D46\u7684\u70ED\u6C14\uFF0C\u8FD9\u4E2A\u753B\u9762\u597D\u5177\u4F53\u3002", ts: Date.now() - 2 * 864e5 }
        ],
        6: [
          { author: "\u963F\u6995", avatar: AVATARS[0], text: "\u5976\u5976\u7FFB\u8BB0\u5F55\u90A3\u6BB5\uFF0C\u770B\u5F97\u6211\u60F3\u56DE\u5BB6\u3002", ts: Date.now() - 7 * 36e5 }
        ],
        8: [
          { author: "\u5357\u97F3", avatar: AVATARS[7], text: "\u65E7\u74F7\u76D8\u548C\u9999\u7070\uFF0C\u786E\u5B9E\u6BD4\u6EE4\u955C\u597D\u770B\u3002", ts: Date.now() - 40 * 36e5 }
        ],
        11: [
          { author: "\u6728\u9636", avatar: AVATARS[4], text: "\u8001\u8857\u7684\u706F\u548C\u9999\uFF0C\u62CD\u5F97\u5F88\u5B89\u9759\u3002", ts: Date.now() - 4 * 864e5 }
        ]
      };
      function commentsFor(id, storedMap) {
        const stored = storedMap || store.get("postComments") || {};
        const seed = COMMENT_SEED[id] || [];
        return seed.concat(stored[id] || []);
      }
      function decorateComment(c) {
        return Object.assign({}, c, {
          id: c.id || String(c.author || "\u798F\u4E3B") + "-" + c.ts,
          avatar: c.avatar || avatarFor(c.author),
          timeText: timeText(c.ts)
        });
      }
      function timeText(ts) {
        const diff = Date.now() - ts;
        if (diff < 36e5) return Math.max(1, Math.floor(diff / 6e4)) + " \u5206\u949F\u524D";
        if (diff < 864e5) return Math.floor(diff / 36e5) + " \u5C0F\u65F6\u524D";
        if (diff < 7 * 864e5) return Math.floor(diff / 864e5) + " \u5929\u524D";
        return new Date(ts).toLocaleDateString();
      }
      Page({
        data: {
          theme: {},
          regionName: "",
          posts: [],
          postFilter: "\u5168\u90E8",
          searchOpen: false,
          searchQuery: "",
          showCompose: false,
          draft: { text: "", images: [], video: "", poster: "" },
          canPost: false,
          name: "\u798F\u4E3B001",
          showComments: false,
          commentPost: { id: 0, author: "", text: "" },
          commentList: [],
          commentText: ""
        },
        onShow() {
          const region = themeUtil.getRegion();
          const theme = themeUtil.themeOf(region);
          this.setData({
            theme,
            regionName: region.name,
            name: store.get("profileName") || "\u798F\u4E3B001"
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
          return stored.concat(SEED).map(function(p) {
            const r = reactions[p.id] || {};
            const comments = commentsFor(p.id, storedComments);
            return Object.assign({}, p, {
              timeText: timeText(p.ts),
              type: p.video ? "\u89C6\u9891" : "\u56FE\u6587",
              avatar: p.avatar || avatarFor(p.author),
              likes: r.likes !== void 0 ? r.likes : p.likes || 0,
              dislikes: r.dislikes !== void 0 ? r.dislikes : p.dislikes !== void 0 ? p.dislikes : DISLIKE_BASE[p.id] || 0,
              liked: !!r.liked,
              disliked: !!r.disliked,
              commentCount: comments.length
            });
          }).sort(function(a, b) {
            return b.ts - a.ts;
          });
        },
        applyView(type, all) {
          const base = all || this.allPosts || [];
          const q = String(this.data.searchQuery || "").trim().toLowerCase();
          let list = base;
          if (type !== "\u5168\u90E8") {
            list = list.filter(function(p) {
              return p.type === type;
            });
          }
          if (q) {
            list = list.filter(function(p) {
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
          const q = e.detail && e.detail.value || "";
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
        noop() {
        },
        onPostInput(e) {
          const text = e.detail.value;
          this.setData({ "draft.text": text });
          this.checkDraft(text, this.data.draft.images, this.data.draft.video);
        },
        checkDraft(text, images, video) {
          const t = text === void 0 ? this.data.draft.text : text;
          const imgs = images === void 0 ? this.data.draft.images : images;
          const vid = video === void 0 ? this.data.draft.video : video;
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
            wx.showToast({ title: "\u6700\u591A 9 \u5F20\u56FE", icon: "none" });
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
              this.checkDraft(void 0, images, void 0);
            }
          });
        },
        takePhoto() {
          if (this.data.draft.images.length >= 9) {
            wx.showToast({ title: "\u6700\u591A 9 \u5F20\u56FE", icon: "none" });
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
              this.checkDraft(void 0, images, void 0);
              wx.previewImage({ current: path, urls: images });
            }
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
                "draft.images": []
              });
              this.checkDraft(void 0, [], f.tempFilePath);
            }
          });
        },
        previewImage(e) {
          const idx = Number(e.currentTarget.dataset.index);
          wx.previewImage({ current: this.data.draft.images[idx], urls: this.data.draft.images });
        },
        removeImage(e) {
          const idx = Number(e.currentTarget.dataset.index);
          const images = this.data.draft.images.filter(function(x, i) {
            return i !== idx;
          });
          this.setData({ "draft.images": images });
          this.checkDraft(void 0, images, void 0);
        },
        removeVideo() {
          this.setData({ "draft.video": "", "draft.poster": "" });
          this.checkDraft(void 0, void 0, "");
        },
        publishPost() {
          if (!this.data.canPost) {
            wx.showToast({ title: "\u5199\u70B9\u4EC0\u4E48\u6216\u9009\u5F20\u56FE\u5427", icon: "none" });
            return;
          }
          const draft = this.data.draft;
          const posts = store.get("posts") || [];
          posts.unshift({
            id: Date.now(),
            author: this.data.name || "\u798F\u4E3B001",
            avatar: avatarFor(this.data.name || "\u798F\u4E3B001"),
            regionName: this.data.regionName,
            text: (draft.text || "").trim(),
            images: draft.images.map((p) => this.saveTemp(p)),
            video: draft.video ? this.saveTemp(draft.video) : "",
            poster: draft.poster ? this.saveTemp(draft.poster) : "",
            likes: 0,
            liked: false,
            dislikes: 0,
            disliked: false,
            ts: Date.now()
          });
          store.set("posts", posts.slice(0, 30));
          this.setData({
            showCompose: false,
            draft: { text: "", images: [], video: "", poster: "" },
            canPost: false,
            postFilter: "\u5168\u90E8",
            searchOpen: false,
            searchQuery: ""
          });
          this.loadPosts();
          wx.showToast({ title: "\u5DF2\u53D1\u5E03", icon: "none" });
        },
        findPost(id) {
          const list = this.allPosts || [];
          for (let i = 0; i < list.length; i++) {
            if (Number(list[i].id) === id) return list[i];
          }
          return null;
        },
        commitReaction(id, patch) {
          this.allPosts = (this.allPosts || []).map(function(p) {
            return Number(p.id) === id ? Object.assign({}, p, patch) : p;
          });
          const view = (this.data.posts || []).map(function(p) {
            return Number(p.id) === id ? Object.assign({}, p, patch) : p;
          });
          this.setData({ posts: view });
          const reactions = store.get("postReactions") || {};
          reactions[id] = patch;
          store.set("postReactions", reactions);
          const mine = (store.get("posts") || []).map(function(p) {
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
          this.commitReaction(id, { liked, disliked, likes, dislikes });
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
          this.commitReaction(id, { liked, disliked, likes, dislikes });
        },
        openComments(e) {
          const id = Number(e.currentTarget.dataset.id);
          const post = this.findPost(id);
          if (!post) return;
          const list = commentsFor(id).map(decorateComment).sort(function(a, b) {
            return a.ts - b.ts;
          });
          this.setData({
            showComments: true,
            commentPost: { id, author: post.author, text: (post.text || "").slice(0, 46) },
            commentList: list,
            commentText: ""
          });
        },
        closeComments() {
          this.setData({ showComments: false, commentText: "" });
        },
        onCommentInput(e) {
          this.setData({ commentText: e.detail && e.detail.value || "" });
        },
        sendComment() {
          const text = String(this.data.commentText || "").trim();
          if (!text) {
            wx.showToast({ title: "\u5148\u5199\u4E00\u53E5\u518D\u53D1\u9001", icon: "none" });
            return;
          }
          const post = this.data.commentPost || {};
          const id = Number(post.id);
          if (!id) return;
          const name = this.data.name || "\u798F\u4E3B001";
          const comment = { author: name, avatar: avatarFor(name), text: text.slice(0, 80), ts: Date.now() };
          const stored = store.get("postComments") || {};
          stored[id] = (stored[id] || []).concat([comment]);
          store.set("postComments", stored);
          const list = commentsFor(id).map(decorateComment).sort(function(a, b) {
            return a.ts - b.ts;
          });
          const patch = { commentCount: list.length };
          this.allPosts = (this.allPosts || []).map(function(p) {
            return Number(p.id) === id ? Object.assign({}, p, patch) : p;
          });
          const view = (this.data.posts || []).map(function(p) {
            return Number(p.id) === id ? Object.assign({}, p, patch) : p;
          });
          this.setData({ posts: view, commentList: list, commentText: "" });
        },
        onShareAppMessage() {
          return { title: "\u62DC\u795EGO \xB7 \u62DC\u795E\u793E\u533A", path: "/pages/community/community" };
        }
      });
    }
  });

  // ../拜神GO小程序原型11.19/utils/level.js
  var require_level = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/utils/level.js"(exports, module) {
      var LEVELS = [
        {
          level: 1,
          name: "\u521D\u5FC3\u79CD\u5B50",
          points: 0,
          perk: "\u6BCF\u65E5 3 \u679A\u798F\u6C14\u6CE1\u3001\u7B7E\u5230 +10 \u798F\u6C14",
          offering: "\u6E05\u9999\u3001\u6E05\u6C34",
          coupon: "\u6682\u65E0"
        },
        {
          level: 2,
          name: "\u7834\u571F\u840C\u82BD",
          points: 80,
          perk: "\u798F\u6C14\u6C14\u6CE1\u6BCF\u65E5 +1 \u679A",
          offering: "\u65F6\u4EE4\u6C34\u679C",
          coupon: "\u6587\u521B\u6EE1 30 \u51CF 3"
        },
        {
          level: 3,
          name: "\u53CC\u53F6\u8FCE\u98CE",
          points: 220,
          perk: "\u6BCF\u65E5\u9996\u6B21\u62DC\u62DC\u591A\u52A0 5 \u798F\u6C14",
          offering: "\u7CD5\u70B9\u3001\u7C73\u7CD5",
          coupon: "\u6587\u521B\u6EE1 50 \u51CF 5"
        },
        {
          level: 4,
          name: "\u5AE9\u679D\u521D\u5C55",
          points: 420,
          perk: "\u6587\u521B\u8BA2\u5355\u514D\u914D\u9001\u8D39",
          offering: "\u6E05\u8336\u3001\u7D20\u997C",
          coupon: "\u4EE3\u7948\u798F\u7ACB\u51CF 5"
        },
        {
          level: 5,
          name: "\u7EFF\u610F\u6210\u836B",
          points: 700,
          perk: "\u798F\u6811\u8FDB\u5165\u5F00\u82B1\u671F\uFF0C\u82B1\u51A0\u591A\u4E00\u5C42\u4E91\u6735",
          offering: "\u9C9C\u82B1\u4F9B",
          coupon: "\u6587\u521B\u6EE1 60 \u51CF 8"
        },
        {
          level: 6,
          name: "\u679D\u53F6\u8212\u5C55",
          points: 1080,
          perk: "\u6BCF\u65E5\u9996\u6B21\u5B8C\u6210\u7948\u798F\u989D\u5916 +5 \u798F\u6C14",
          offering: "\u679C\u76D8",
          coupon: "\u6587\u521B\u5305\u90AE\u5238 1 \u5F20"
        },
        {
          level: 7,
          name: "\u6E05\u98CE\u5E38\u4F34",
          points: 1580,
          perk: "\u6BCF\u65E5\u62DC\u62DC\u989D\u5916 +5 \u798F\u6C14",
          offering: "\u9999\u70DB",
          coupon: "\u6587\u521B\u6EE1 80 \u51CF 12"
        },
        {
          level: 8,
          name: "\u7E41\u679D\u6620\u613F",
          points: 2230,
          perk: "\u798F\u6C14\u6CE1\u6BCF\u65E5 +2 \u679A",
          offering: "\u7D20\u658B",
          coupon: "\u4EE3\u7948\u798F\u7ACB\u51CF 8"
        },
        {
          level: 9,
          name: "\u798F\u836B\u521D\u6210",
          points: 3080,
          perk: "\u9996\u6B21\u5206\u4EAB\u7948\u798F\u7B14\u8BB0\u989D\u5916 +5 \u798F\u6C14",
          offering: "\u82B1\u4F9B",
          coupon: "\u6587\u521B\u6EE1 100 \u51CF 15"
        },
        {
          level: 10,
          name: "\u9752\u7FE0\u6EE1\u5EAD",
          points: 4180,
          perk: "\u89E3\u9501\u300C\u798F\u836B\u6EE1\u5EAD\u300D\u5EAD\u9662\u80CC\u666F",
          offering: "\u957F\u660E\u706F\u4F9B",
          coupon: "\u6587\u521B\u5305\u90AE\u5238 2 \u5F20"
        },
        {
          level: 11,
          name: "\u5C81\u5C81\u957F\u9752",
          points: 5580,
          perk: "\u798F\u6811\u5F00\u51FA\u7B2C\u4E00\u5C42\u82B1\u51A0",
          offering: "\u91D1\u7EB8\u83B2\u82B1",
          coupon: "\u6587\u521B\u6EE1 120 \u51CF 20"
        },
        {
          level: 12,
          name: "\u82B1\u4FE1\u521D\u81F3",
          points: 7350,
          perk: "\u4E13\u5C5E\u5238\u300C\u6587\u521B\u6EE1 99 \u51CF 15\u300D",
          offering: "\u4E94\u679C\u76D8",
          coupon: "\u4EE3\u7948\u798F\u7ACB\u51CF 10"
        },
        {
          level: 13,
          name: "\u82B1\u5F00\u89C1\u559C",
          points: 9580,
          perk: "\u6BCF\u65E5\u7B7E\u5230\u798F\u6C14\u7FFB\u500D",
          offering: "\u82B1\u7BEE",
          coupon: "\u6587\u521B\u6EE1 150 \u51CF 25"
        },
        {
          level: 14,
          name: "\u82B3\u534E\u6EE1\u679D",
          points: 12380,
          perk: "\u5E2E\u4EB2\u53CB\u7948\u798F\u989D\u5916 +10 \u798F\u6C14",
          offering: "\u706F\u4F9B",
          coupon: "\u6587\u521B\u5305\u90AE\u5238 3 \u5F20"
        },
        {
          level: 15,
          name: "\u798F\u82B1\u76C8\u6811",
          points: 15880,
          perk: "\u798F\u888B\u53EF\u6362\u4E0A\u81EA\u5B9A\u4E49\u6302\u9970",
          offering: "\u91D1\u7B94\u4F9B",
          coupon: "\u6587\u521B\u6EE1 180 \u51CF 30"
        },
        {
          level: 16,
          name: "\u91D1\u679D\u7ED3\u613F",
          points: 20230,
          perk: "\u5FC3\u613F\u4F18\u5148\u56DE\u5411\uFF0C24 \u5C0F\u65F6\u5185\u5B8C\u6210",
          offering: "\u4F9B\u706F\u7EC4",
          coupon: "\u4EE3\u7948\u798F\u7ACB\u51CF 15"
        },
        {
          level: 17,
          name: "\u5FC3\u613F\u6210\u6797",
          points: 25630,
          perk: "\u798F\u6C14\u6CE1\u6BCF\u65E5 +3 \u679A",
          offering: "\u9999\u5854",
          coupon: "\u6587\u521B\u6EE1 200 \u51CF 35"
        },
        {
          level: 18,
          name: "\u798F\u836B\u76F8\u8FDE",
          points: 32330,
          perk: "\u9080\u8BF7\u597D\u53CB\u7167\u6599\uFF0C\u53CC\u65B9\u5404\u5F97 10 \u798F\u6C14",
          offering: "\u5168\u4F9B\u9648\u5217",
          coupon: "\u6587\u521B\u5305\u90AE\u5238 5 \u5F20"
        },
        {
          level: 19,
          name: "\u957F\u4E50\u672A\u592E",
          points: 40630,
          perk: "\u798F\u6811\u4E13\u5C5E\u91D1\u8272\u5149\u73AF",
          offering: "\u5927\u4F9B",
          coupon: "\u6587\u521B\u6EE1 250 \u51CF 50"
        },
        {
          level: 20,
          name: "\u6EE1\u613F\u798F\u6811",
          points: 50930,
          perk: "\u300C\u6EE1\u613F\u300D\u79F0\u53F7\uFF0C\u4EE3\u7948\u798F\u4F18\u5148\u53D7\u7406",
          offering: "\u6EE1\u613F\u5927\u4F9B",
          coupon: "\u4EE3\u7948\u798F\u514D\u8D39 1 \u6B21"
        }
      ];
      function indexOfLevel(level) {
        for (let i = 0; i < LEVELS.length; i++) {
          if (LEVELS[i].level === level) return i;
        }
        return 0;
      }
      module.exports = { LEVELS, indexOfLevel };
    }
  });

  // ../拜神GO小程序原型11.19/utils/sfx.js
  var require_sfx = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/utils/sfx.js"(exports, module) {
      var FILES = {
        water: "/assets/sfx/sfx_water.m4a",
        bell: "/assets/sfx/sfx_bell.m4a",
        tap: "/assets/sfx/sfx_tap.m4a"
      };
      var ctx = null;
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
        } catch (e) {
        }
      }
      module.exports = { play, FILES };
    }
  });

  // ../拜神GO小程序原型11.19/pages/tree/tree.js
  var require_tree = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/pages/tree/tree.js"() {
      var data = require_data();
      var store = require_store();
      var themeUtil = require_theme();
      var util = require_util();
      var levelUtil = require_level();
      var sfx = require_sfx();
      var STAGE_NAMES = ["", "\u5E7C\u82D7\u671F", "\u5C0F\u6811\u671F", "\u7E41\u8302\u671F", "\u7ED3\u613F\u671F"];
      var STAGE_ART = [
        "",
        "/images/tree/stages/stage-1.webp",
        "/images/tree/stages/stage-2.webp",
        "/images/tree/stages/stage-3.webp",
        "/images/tree/stages/stage-4.webp"
      ];
      var STAGE_BAG_SPOTS = {
        1: [[59, 49]],
        2: [[28, 48], [64, 43], [62, 55]],
        3: [[26, 49], [40, 38], [52, 34], [78, 35], [79, 46], [58, 51]],
        4: [
          [19, 47],
          [26, 40],
          [37, 36],
          [55, 32],
          [76, 30],
          [32, 55],
          [53, 40],
          [72, 42],
          [83, 46],
          [64, 59],
          [25, 56]
        ]
      };
      var WISHES = [
        { text: "\u613F\u5916\u5A46\u8EAB\u4F53\u5EB7\u5065\uFF0C\u660E\u5E74\u8FD8\u80FD\u4E00\u8D77\u770B\u6D77\u3002", from: "\u95FD\u5357 \xB7 \u963F\u7EF5" },
        { text: "\u8FD9\u6B21\u8003\u8BD5\u987A\u987A\u5229\u5229\uFF0C\u4E0D\u8F9C\u8D1F\u6BCF\u5929\u7684\u81EA\u5DF1\u3002", from: "\u6C5F\u6D59 \xB7 \u5C0F\u6EE1" },
        { text: "\u7238\u5988\u5728\u5916\u5730\u6253\u5DE5\uFF0C\u613F\u4ED6\u4EEC\u5E73\u5E73\u5B89\u5B89\u3002", from: "\u5DF4\u8700 \xB7 \u963F\u79BE" },
        { text: "\u60F3\u548C\u559C\u6B22\u7684\u4EBA\uFF0C\u597D\u597D\u628A\u65E5\u5B50\u8FC7\u4E0B\u53BB\u3002", from: "\u6F6E\u6C55 \xB7 \u5C0F\u6995" },
        { text: "\u613F\u5BB6\u91CC\u7684\u5C0F\u5E97\u751F\u610F\u597D\u4E9B\uFF0C\u65E5\u5B50\u677E\u5FEB\u4E9B\u3002", from: "\u5BA2\u5BB6 \xB7 \u963F\u73CD" },
        { text: "\u7ED9\u521A\u51FA\u751F\u7684\u5B9D\u5B9D\u6C42\u4E00\u4EFD\u5E73\u5B89\u3002", from: "\u4E24\u6E56 \xB7 \u60A0\u60A0" },
        { text: "\u613F\u7237\u7237\u624B\u672F\u987A\u5229\uFF0C\u672F\u540E\u5C11\u53D7\u70B9\u7F6A\u3002", from: "\u534E\u5317 \xB7 \u5C0F\u5317" },
        { text: "\u4ECA\u5E74\u6512\u591F\u94B1\uFF0C\u5E26\u5988\u5988\u53BB\u770B\u4E00\u6B21\u6D77\u3002", from: "\u897F\u5317 \xB7 \u963F\u539F" },
        { text: "\u613F\u59B9\u59B9\u9AD8\u8003\u7A33\u4E00\u70B9\uFF0C\u53BB\u60F3\u53BB\u7684\u5730\u65B9\u3002", from: "\u6F6E\u6C55 \xB7 \u963F\u6D3D" },
        { text: "\u5E0C\u671B\u660E\u5E74\u80FD\u987A\u5229\u6BD5\u4E1A\uFF0C\u627E\u5230\u559C\u6B22\u7684\u5DE5\u4F5C\u3002", from: "\u6C5F\u6D59 \xB7 \u963F\u68E0" },
        { text: "\u613F\u7238\u7238\u5C11\u559D\u70B9\u9152\uFF0C\u8EAB\u4F53\u4E00\u76F4\u786C\u6717\u3002", from: "\u5BA2\u5BB6 \xB7 \u963F\u854A" },
        { text: "\u6C42\u4E00\u4EFD\u5B89\u7A33\uFF0C\u623F\u79DF\u522B\u518D\u6DA8\u4E86\u3002", from: "\u5DF4\u8700 \xB7 \u5C0F\u5468" },
        { text: "\u613F\u6211\u548C\u4ED6\u80FD\u628A\u8BDD\u597D\u597D\u8BF4\u5F00\u3002", from: "\u4E24\u6E56 \xB7 \u963F\u9752" },
        { text: "\u613F\u5976\u5976\u7684\u817F\u75BC\u5FEB\u70B9\u597D\uFF0C\u80FD\u81EA\u5DF1\u4E0B\u697C\u6652\u592A\u9633\u3002", from: "\u534E\u5317 \xB7 \u5C0F\u6EE1" },
        { text: "\u5E0C\u671B\u4ECA\u5E74\u51AC\u5929\uFF0C\u5BB6\u91CC\u4EBA\u90FD\u80FD\u56E2\u5706\u3002", from: "\u897F\u5317 \xB7 \u963F\u5B81" },
        { text: "\u613F\u963F\u516C\u7684\u8336\u644A\u6BCF\u5929\u90FD\u6709\u719F\u5BA2\uFF0C\u6536\u644A\u65F6\u5929\u8FD8\u4EAE\u7740\u3002", from: "\u6F6E\u6C55 \xB7 \u963F\u6F84" },
        { text: "\u5E0C\u671B\u8FD9\u6B21\u9762\u8BD5\u80FD\u8FC7\uFF0C\u7559\u5728\u5E7F\u5DDE\u4E5F\u597D\u3002", from: "\u5E7F\u5E9C \xB7 \u963F\u5C9A" },
        { text: "\u613F\u5988\u5988\u590D\u67E5\u4E00\u5207\u6B63\u5E38\uFF0C\u62A5\u544A\u5355\u4E0A\u6CA1\u6709\u7BAD\u5934\u3002", from: "\u5BA2\u5BB6 \xB7 \u963F\u6843" },
        { text: "\u60F3\u5728\u4ECA\u5E74\u628A\u6B20\u81EA\u5DF1\u7684\u90A3\u8D9F\u65C5\u884C\u8865\u4E0A\u3002", from: "\u6C5F\u6D59 \xB7 \u5C0F\u79BE" },
        { text: "\u613F\u6211\u548C\u5BA4\u53CB\u90FD\u80FD\u987A\u5229\u6BD5\u4E1A\uFF0C\u5404\u81EA\u6709\u7740\u843D\u3002", from: "\u534E\u5317 \xB7 \u963F\u8FDC" },
        { text: "\u5E0C\u671B\u94FA\u5934\u7684\u751F\u610F\u6162\u6162\u597D\u8D77\u6765\uFF0C\u4E0D\u7528\u518D\u71AC\u591C\u3002", from: "\u6F6E\u6C55 \xB7 \u963F\u76DB" },
        { text: "\u613F\u5BB6\u91CC\u8001\u4EBA\u817F\u811A\u5229\u7D22\uFF0C\u8FC7\u5E74\u8FD8\u80FD\u4E00\u8D77\u62DC\u8001\u7237\u3002", from: "\u6F6E\u6C55 \xB7 \u963F\u4EEA" },
        { text: "\u6C42\u4E00\u4E2A\u5B89\u7A33\u7684\u843D\u811A\u5904\uFF0C\u4E0D\u7528\u603B\u642C\u5BB6\u3002", from: "\u4E24\u6E56 \xB7 \u5C0F\u6D32" },
        { text: "\u613F\u5F1F\u5F1F\u61C2\u4E8B\u4E00\u70B9\uFF0C\u7238\u5988\u5C11\u64CD\u70B9\u5FC3\u3002", from: "\u5DF4\u8700 \xB7 \u963F\u6708" },
        { text: "\u5E0C\u671B\u8FD9\u6BB5\u611F\u60C5\u80FD\u597D\u597D\u8D70\u4E0B\u53BB\uFF0C\u4E0D\u518D\u4E92\u76F8\u6D88\u8017\u3002", from: "\u95FD\u5357 \xB7 \u963F\u771F" },
        { text: "\u613F\u81EA\u5DF1\u5C11\u5185\u8017\uFF0C\u7761\u5F97\u597D\u4E00\u70B9\u3002", from: "\u897F\u5317 \xB7 \u5C0F\u5B89" },
        { text: "\u5E0C\u671B\u660E\u5E74\u6625\u5929\uFF0C\u80FD\u5E26\u5976\u5976\u5750\u4E00\u6B21\u9AD8\u94C1\u3002", from: "\u534E\u5317 \xB7 \u963F\u6674" },
        { text: "\u613F\u5C0F\u5E97\u6491\u8FC7\u8FD9\u4E2A\u51AC\u5929\uFF0C\u5F00\u6625\u518D\u6DFB\u4E00\u5F20\u684C\u3002", from: "\u5BA2\u5BB6 \xB7 \u963F\u4E30" },
        { text: "\u6C42\u5BB6\u4EBA\u65E0\u75C5\u65E0\u707E\uFF0C\u65E5\u5B50\u5E73\u5E38\u5C31\u597D\u3002", from: "\u5E7F\u5E9C \xB7 \u963F\u5B81" },
        { text: "\u613F\u6211\u6512\u4E0B\u7684\u52C7\u6C14\uFF0C\u591F\u6211\u53BB\u505A\u60F3\u505A\u7684\u4E8B\u3002", from: "\u6C5F\u6D59 \xB7 \u5C0F\u6EE1" }
      ];
      function stageOf(level) {
        if (level <= 2) return 1;
        if (level <= 5) return 2;
        if (level <= 10) return 3;
        return 4;
      }
      Page({
        data: {
          theme: {},
          statusTop: 0,
          hudRight: 0,
          fortune: 0,
          growth: {},
          next: {},
          nextPerk: null,
          stage: 1,
          stageName: "",
          stageArt: STAGE_ART[1],
          progress: 0,
          remain: 0,
          bags: [],
          bubbles: [],
          tasks: [],
          taskOpen: false,
          recOpen: false,
          levelsOpen: false,
          levels: [],
          scrollTo: "",
          recordGroups: [],
          flyText: "",
          wishRows: [],
          wishTrackWidth: 4120,
          bubbleLeft: 3,
          bubbleTotal: 3,
          anim: "",
          levelUp: null
        },
        onLoad() {
          let statusTop = 0;
          let windowWidth = 375;
          let hudRight = 101;
          try {
            const info = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync();
            statusTop = info.statusBarHeight || 0;
            windowWidth = info.windowWidth || 375;
            hudRight = Math.round(windowWidth * 0.27);
          } catch (e) {
          }
          try {
            const rect = wx.getMenuButtonBoundingClientRect();
            if (rect && rect.left) {
              hudRight = Math.round(windowWidth - rect.left + 8);
            }
          } catch (e) {
          }
          this.setData({ theme: themeUtil.themeOf(), statusTop, hudRight });
          this.refresh();
          this.startWishes();
        },
        onShow() {
          const theme = themeUtil.themeOf();
          this.setData({ theme });
          themeUtil.applyTabBar(theme);
          if (wx.setBackgroundColor) {
            wx.setBackgroundColor({ backgroundColor: "#dcf2fb", backgroundColorTop: "#c6e9fa" });
          }
          this.refresh();
          if (!this.wishTimer) this.startWishes();
        },
        onHide() {
          this.stopWishes();
          this.clearLevelTimers();
        },
        onUnload() {
          this.stopWishes();
          this.clearLevelTimers();
          if (this.flyTimer) clearTimeout(this.flyTimer);
          if (this.animTimer) clearTimeout(this.animTimer);
        },
        /* ---------- 数据 ---------- */
        readDone() {
          const raw = store.get("tasksDone");
          if (raw && !Array.isArray(raw) && typeof raw === "object") return raw;
          return {};
        },
        writeDone(map) {
          store.set("tasksDone", map);
        },
        readBags() {
          const raw = store.get("bags");
          if (!Array.isArray(raw)) return [];
          return raw.slice(0, 10);
        },
        writeBags(list) {
          store.set("bags", list.slice(0, 10));
        },
        /* 福气泡泡每日定量：等级越高每日多 1 枚，收完当天不再自动出现 */
        bubbleTotal() {
          const level = this.data.growth && this.data.growth.level || 1;
          return level >= 2 ? 4 : 3;
        },
        readBubbleUsed() {
          const today = util.dateKey(/* @__PURE__ */ new Date());
          let raw = null;
          try {
            raw = wx.getStorageSync("bsgo_bubble_day");
          } catch (e) {
          }
          if (raw && raw.day === today) return raw.used || 0;
          return 0;
        },
        useBubble(count) {
          const today = util.dateKey(/* @__PURE__ */ new Date());
          const used = this.readBubbleUsed() + count;
          try {
            wx.setStorageSync("bsgo_bubble_day", { day: today, used });
          } catch (e) {
          }
          const total = this.bubbleTotal();
          return { used, total, left: Math.max(0, total - used) };
        },
        bubbleLeft() {
          return Math.max(0, this.bubbleTotal() - this.readBubbleUsed());
        },
        readRecords() {
          const raw = store.get("fortuneRecords");
          return Array.isArray(raw) ? raw : [];
        },
        pushRecord(reason, amount, date, time) {
          const records = this.readRecords();
          records.unshift({
            id: Date.now() + "-" + Math.round(Math.random() * 999),
            reason,
            amount,
            date,
            time
          });
          store.set("fortuneRecords", records.slice(0, 80));
        },
        growthOf(fortune) {
          const growth = util.growthFor(fortune);
          const stage = stageOf(growth.level);
          const nextPerk = growth.next && levelUtil.LEVELS[growth.next.level - 1] ? levelUtil.LEVELS[growth.next.level - 1] : null;
          return {
            growth,
            stage,
            stageName: STAGE_NAMES[stage],
            stageArt: STAGE_ART[stage],
            next: growth.next || {},
            nextPerk,
            progress: Math.round(growth.progress),
            remain: growth.remaining
          };
        },
        taskContext() {
          const today = util.dateKey(/* @__PURE__ */ new Date());
          const blessings = store.get("blessings") || [];
          const todayBless = blessings.filter(function(b) {
            return String(b.time || "").slice(0, 10) === today;
          }).length;
          const start = (/* @__PURE__ */ new Date(today + "T00:00:00")).getTime();
          const proxy = store.get("proxyOrders") || [];
          const proxyToday = proxy.filter(function(o) {
            return o.createdAt >= start;
          }).length;
          const shop = store.get("shopOrders") || [];
          const shopToday = shop.filter(function(o) {
            return o.ts >= start;
          }).length;
          const posts = store.get("posts") || [];
          const postToday = posts.filter(function(p) {
            return p.ts >= start;
          }).length;
          let prayed = false;
          try {
            prayed = wx.getStorageSync("bsgo_pray_day") === today;
          } catch (e) {
          }
          let checked = false;
          try {
            checked = wx.getStorageSync("bsgo_checkin_day") === today;
          } catch (e) {
          }
          return {
            today,
            checked,
            prayed,
            bless: todayBless,
            proxy: proxyToday,
            shop: shopToday,
            post: postToday
          };
        },
        isDone(task, ctx) {
          switch (task.action) {
            case "checkin":
              return ctx.checked;
            case "daily":
              return ctx.prayed;
            case "wish":
              return ctx.bless > 0;
            case "friend":
              return ctx.proxy > 0;
            case "shop":
              return ctx.shop > 0;
            case "compose":
              return ctx.post > 0;
            default:
              return false;
          }
        },
        buildTasks(ctx, doneMap) {
          const self = this;
          return data.tasks.map(function(t) {
            const done = self.isDone(t, ctx);
            const key = t.id + ":" + ctx.today;
            const claimed = done && !!doneMap[key];
            return {
              id: t.id,
              title: t.title,
              sub: t.sub,
              reward: t.reward,
              action: t.action,
              state: claimed ? "claimed" : "todo",
              stateText: claimed ? "\u5DF2\u5B8C\u6210" : "\u53BB\u5B8C\u6210"
            };
          });
        },
        refresh() {
          let fortune = store.get("fortune");
          let model = this.growthOf(fortune);
          const beforeLevel = model.growth.level;
          const ctx = this.taskContext();
          const doneMap = this.readDone();
          const newDone = data.tasks.filter((t) => this.isDone(t, ctx) && !doneMap[t.id + ":" + ctx.today]);
          if (newDone.length) {
            let sum = 0;
            const time = util.timeLabel(/* @__PURE__ */ new Date());
            newDone.forEach((t) => {
              doneMap[t.id + ":" + ctx.today] = true;
              sum += t.reward;
              this.pushRecord("\u4EFB\u52A1 \xB7 " + t.title, t.reward, ctx.today, time);
            });
            fortune = fortune + sum;
            store.set("fortune", fortune);
            this.writeDone(doneMap);
            model = this.growthOf(fortune);
            wx.showToast({ title: "\u4EFB\u52A1\u5B8C\u6210 \xB7 \u798F\u6C14 +" + sum, icon: "none" });
          }
          let bags = this.readBags();
          if (bags.length && bags[0].day !== ctx.today) {
            bags = [];
            this.writeBags(bags);
          }
          this.setData({
            fortune,
            growth: model.growth,
            next: model.next,
            nextPerk: model.nextPerk,
            stage: model.stage,
            stageName: model.stageName,
            stageArt: model.stageArt,
            progress: model.progress,
            remain: model.remain,
            bags,
            tasks: this.buildTasks(ctx, doneMap)
          });
          if (beforeLevel > 0 && model.growth.level > beforeLevel) {
            this.showLevelUp(model.growth);
          }
          const total = this.bubbleTotal();
          const left = this.bubbleLeft();
          this.setData({ bubbleTotal: total, bubbleLeft: left });
          if (!this.data.bubbles.length && left > 0) this.spawnBubbles(Math.min(left, 3));
        },
        /* ---------- 泡泡与福袋 ---------- */
        spawnBubbles(count) {
          const stage = this.data.stage || 1;
          const arr = [];
          for (let i = 0; i < count; i++) {
            arr.push({
              id: Date.now() + "-" + i,
              left: 14 + Math.round(Math.random() * 56),
              top: stage === 1 ? 50 + Math.round(Math.random() * 12) : 38 + Math.round(Math.random() * 18),
              value: 2 + Math.round(Math.random() * 4),
              delay: Math.round(Math.random() * 1200),
              fly: false,
              fx: 0,
              fy: 0
            });
          }
          this.setData({ bubbles: arr });
        },
        bubbleTarget(bubble) {
          let info = null;
          try {
            info = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync();
          } catch (e) {
          }
          if (!info || !info.windowWidth || !info.windowHeight) return null;
          const rate = 750 / info.windowWidth;
          const sceneH = info.windowHeight * rate;
          const sceneW = 750;
          const fromX = sceneW * bubble.left / 100;
          const fromY = sceneH * bubble.top / 100;
          const bags = this.data.bags || [];
          const spots = STAGE_BAG_SPOTS[this.data.stage || 1] || STAGE_BAG_SPOTS[4];
          const spot = spots[bags.length % spots.length];
          const toX = sceneW * spot[0] / 100;
          const toY = sceneH * spot[1] / 100;
          return { fx: Math.round(toX - fromX), fy: Math.round(toY - fromY), spot };
        },
        tapBubble(e) {
          const id = e.currentTarget.dataset.id;
          const now = Date.now();
          if (this.lastTap && now - this.lastTap < 700) return;
          this.lastTap = now;
          const bubble = this.data.bubbles.filter((b) => b.id === id)[0];
          if (!bubble || bubble.fly) return;
          sfx.play("bell");
          const target = this.bubbleTarget(bubble);
          if (!target) {
            this.settleBubble(bubble, [55, 68]);
            return;
          }
          const bubbles = this.data.bubbles.map(
            (b) => b.id === id ? Object.assign({}, b, { fly: true, fx: target.fx, fy: target.fy }) : b
          );
          this.setData({ bubbles, flyText: "+" + bubble.value + " \u798F\u6C14" });
          if (this.flyTimer) clearTimeout(this.flyTimer);
          this.flyTimer = setTimeout(() => {
            this.setData({ flyText: "" });
            this.settleBubble(bubble, target.spot);
          }, 560);
          this.addFortune(bubble.value, "\u6536\u4E0B\u798F\u6C14");
        },
        settleBubble(bubble, spot) {
          const today = util.dateKey(/* @__PURE__ */ new Date());
          const bags = this.readBags();
          bags.unshift({
            id: Date.now() + "-" + Math.round(Math.random() * 99),
            left: spot[0],
            top: spot[1],
            rot: Math.round(Math.random() * 10 - 5),
            value: bubble.value,
            day: today
          });
          const list = bags.slice(0, 10);
          this.writeBags(list);
          const remain = this.data.bubbles.filter((b) => b.id !== bubble.id);
          const quota = this.useBubble(1);
          this.setData({ bags: list, bubbles: remain, bubbleTotal: quota.total, bubbleLeft: quota.left });
          if (this.spawnTimer) clearTimeout(this.spawnTimer);
          if (!quota.left) return;
          this.spawnTimer = setTimeout(() => {
            if (!this.data.bubbles.length) this.spawnBubbles(Math.min(quota.left, 2));
          }, 1300);
        },
        /* ---------- 福气 ---------- */
        addFortune(amount, reason) {
          const beforeLevel = this.data.growth.level || 0;
          const fortune = store.get("fortune") + amount;
          store.set("fortune", fortune);
          const now = /* @__PURE__ */ new Date();
          this.pushRecord(reason, amount, util.dateKey(now), util.timeLabel(now));
          const model = this.growthOf(fortune);
          this.setData({
            fortune,
            growth: model.growth,
            next: model.next,
            nextPerk: model.nextPerk,
            stage: model.stage,
            stageName: model.stageName,
            stageArt: model.stageArt,
            progress: model.progress,
            remain: model.remain
          });
          if (beforeLevel > 0 && model.growth.level > beforeLevel) {
            this.showLevelUp(model.growth);
          }
        },
        clearLevelTimers() {
          if (this.levelUnlockTimer) clearTimeout(this.levelUnlockTimer);
          if (this.levelClaimTimer) clearTimeout(this.levelClaimTimer);
          this.levelUnlockTimer = null;
          this.levelClaimTimer = null;
        },
        showLevelUp(growth) {
          const petals = [];
          for (let i = 0; i < 9; i++) petals.push(8 + i * 10);
          const row = levelUtil.LEVELS[levelUtil.indexOfLevel(growth.level)];
          this.clearLevelTimers();
          this.setData({
            levelUp: {
              level: growth.level,
              name: growth.name,
              reward: 20,
              petals,
              perk: row ? row.perk : "",
              offering: row ? row.offering : "",
              coupon: row ? row.coupon : "",
              showUnlock: false,
              showClaim: false,
              art: STAGE_ART[stageOf(growth.level)]
            }
          });
          sfx.play("bell");
          this.levelUnlockTimer = setTimeout(() => this.revealLevelUnlock(), 1050);
          this.levelClaimTimer = setTimeout(() => this.revealLevelClaim(), 2050);
        },
        revealLevelUnlock() {
          if (!this.data.levelUp || this.data.levelUp.showUnlock) return;
          this.setData({ "levelUp.showUnlock": true });
          sfx.play("tap");
        },
        revealLevelClaim() {
          if (!this.data.levelUp || this.data.levelUp.showClaim) return;
          this.setData({ "levelUp.showClaim": true });
        },
        claimLevelUp() {
          if (!this.data.levelUp || !this.data.levelUp.showClaim) return;
          const reward = this.data.levelUp.reward;
          this.clearLevelTimers();
          this.quietLevel = true;
          this.addFortune(reward, "\u798F\u6811\u5347\u7EA7\u5956\u52B1");
          this.quietLevel = false;
          this.setData({ levelUp: null });
          wx.showToast({ title: "\u5347\u7EA7\u5956\u52B1 +" + reward + " \u798F\u6C14", icon: "none" });
        },
        closeLevelUp() {
          this.clearLevelTimers();
          this.setData({ levelUp: null });
        },
        /* ---------- 任务 ---------- */
        buildLevels() {
          const cur = this.data.growth && this.data.growth.level || 1;
          return levelUtil.LEVELS.map((it) => ({
            level: it.level,
            name: it.name,
            points: it.points,
            perk: it.perk,
            offering: it.offering,
            coupon: it.coupon,
            current: it.level === cur,
            reached: it.level <= cur
          }));
        },
        openLevels() {
          const cur = this.data.growth && this.data.growth.level || 1;
          this.setData({
            levelsOpen: true,
            levels: this.buildLevels(),
            scrollTo: "lv-" + Math.max(1, cur - 2)
          });
        },
        closeLevels() {
          this.setData({ levelsOpen: false });
        },
        openTasks() {
          sfx.play("tap");
          this.setData({ taskOpen: true, recOpen: false });
        },
        closeTasks() {
          if (this.data.taskOpen) this.setData({ taskOpen: false });
        },
        doTask(e) {
          const item = this.data.tasks.filter((t) => t.id === e.currentTarget.dataset.id)[0];
          if (!item) return;
          if (item.state === "claimed") {
            wx.showToast({ title: "\u8FD9\u9879\u4ECA\u5929\u5DF2\u7ECF\u5B8C\u6210\u5566", icon: "none" });
            return;
          }
          if (item.action === "checkin") {
            const today = util.dateKey(/* @__PURE__ */ new Date());
            wx.setStorageSync("bsgo_checkin_day", today);
            this.refresh();
            return;
          }
          if (item.action === "compose") {
            wx.switchTab({ url: "/pages/home/home" });
            return;
          }
          const urls = {
            daily: "/pkgFlow/pages/flow/flow",
            wish: "/pkgFlow/pages/flow/flow",
            friend: "/pkgProxy/pages/proxy/proxy",
            shop: "/pkgShop/pages/shop/shop"
          };
          const url = urls[item.action];
          if (!url) return;
          wx.navigateTo({ url });
        },
        /* ---------- 福气记录 ---------- */
        openRecords() {
          sfx.play("tap");
          this.setData({ recOpen: true, taskOpen: false, recordGroups: this.groupRecords() });
        },
        closeRecords() {
          if (this.data.recOpen) this.setData({ recOpen: false });
        },
        groupRecords() {
          const today = util.dateKey(/* @__PURE__ */ new Date());
          const yesterday = util.dateKey(new Date(Date.now() - 864e5));
          const groups = [];
          const map = {};
          this.readRecords().forEach((r) => {
            const d = r.date || "";
            const dayText = d === today ? "\u4ECA\u5929" : d === yesterday ? "\u6628\u5929" : d ? d.replace(/-/g, " / ") : "\u65E9\u671F\u7684\u8BB0\u5F55";
            if (!map[dayText]) {
              map[dayText] = { day: dayText, dayText, items: [] };
              groups.push(map[dayText]);
            }
            map[dayText].items.push({
              id: r.id,
              reason: r.reason,
              amount: r.amount,
              time: r.time || ""
            });
          });
          return groups;
        },
        /* ---------- 其他用户祈愿 ---------- */
        fillWishes() {
          const cards = WISHES.map((wish, i) => ({
            key: "w" + i,
            rot: (i % 2 ? 1 : -1) * (0.8 + i % 6 * 0.24),
            delay: i * 90,
            lift: [0, 12, 4, 16][i % 4],
            text: wish.text,
            from: wish.from
          }));
          const PER_ROW = 15;
          this.wishIdx = cards.length;
          this.setData({
            wishCards: cards,
            wishRows: [
              { key: "r0", pad: 26, mt: 0, cards: cards.slice(0, PER_ROW) },
              { key: "r1", pad: 142, mt: 14, cards: cards.slice(PER_ROW, PER_ROW * 2) }
            ],
            wishTrackWidth: 4120
          });
        },
        startWishes() {
          this.wishCursor = 0;
          this.fillWishes();
        },
        stopWishes() {
          if (this.wishTimer) clearInterval(this.wishTimer);
          this.wishTimer = null;
          if (this.wishSwap) clearTimeout(this.wishSwap);
          this.wishSwap = null;
        },
        /* ---------- 其他 ---------- */
        playAnim(kind) {
          this.setData({ anim: kind });
          if (this.animTimer) clearTimeout(this.animTimer);
          this.animTimer = setTimeout(() => {
            this.setData({ anim: "" });
          }, 1500);
        },
        noop() {
        }
      });
    }
  });

  // ../拜神GO小程序原型11.19/pages/temples/temples.js
  var require_temples = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/pages/temples/temples.js"() {
      var store = require_store();
      var data = require_data();
      var themeUtil = require_theme();
      function shapeTemple(t) {
        const tags = [];
        t.gods.forEach(function(g) {
          const ms = data.godMatters[g] || [];
          ms.forEach(function(m) {
            if (tags.indexOf(m) < 0) tags.push(m);
          });
        });
        return {
          name: t.name,
          place: t.place,
          type: t.type,
          desc: t.desc,
          img: t.img,
          vegetarian: t.vegetarian,
          gods: t.gods,
          matterTags: tags.slice(0, 2)
        };
      }
      Page({
        data: {
          theme: {},
          search: "",
          filterArea: "\u5168\u90E8\u5730\u533A",
          filterType: "\u5168\u90E8\u7C7B\u578B",
          filterMatter: "\u5168\u90E8\u7948\u613F",
          list: [],
          others: [],
          places: [],
          types: [],
          matters: [],
          cartCount: 0,
          cartTotal: 0
        },
        onLoad() {
          this.reload();
        },
        onShow() {
          const theme = themeUtil.themeOf(themeUtil.getRegion());
          this.setData({ theme });
          themeUtil.applyPageChrome(theme);
          this.reload();
          this.syncCart();
        },
        // 购物车角标：件数与金额
        syncCart() {
          const cart = store.get("shopCart") || [];
          let count = 0;
          let total = 0;
          cart.forEach(function(row) {
            count += row.qty || 0;
            total += (row.qty || 0) * (row.price || 0);
          });
          this.setData({ cartCount: count, cartTotal: Math.round(total * 100) / 100 });
        },
        reload() {
          const region = themeUtil.getRegion();
          const faiths = store.get("faiths") || [];
          const temples = themeUtil.templesFor(region, faiths).map(shapeTemple);
          this.temples = temples;
          const all = [];
          data.regions.forEach(function(r) {
            r.temples.forEach(function(t) {
              all.push({ temple: t, regionName: r.name });
            });
          });
          this.allTemples = all;
          const places = ["\u5168\u90E8\u5730\u533A"];
          const types = ["\u5168\u90E8\u7C7B\u578B"];
          temples.forEach(function(t) {
            if (places.indexOf(t.place) < 0) places.push(t.place);
            if (types.indexOf(t.type) < 0) types.push(t.type);
          });
          this.setData({
            theme: themeUtil.themeOf(region),
            places,
            types,
            matters: ["\u5168\u90E8\u7948\u613F"].concat(data.categories)
          });
          this.apply();
        },
        apply() {
          const search = this.data.search.trim();
          const area = this.data.filterArea;
          const type = this.data.filterType;
          const matter = this.data.filterMatter;
          const region = themeUtil.getRegion();
          const favorites = store.get("favorites") || [];
          function hitMatter(t) {
            return t.gods.some(function(g) {
              return (data.godMatters[g] || []).indexOf(matter) >= 0;
            });
          }
          function matchFilter(t) {
            if (area !== "\u5168\u90E8\u5730\u533A" && t.place !== area) return false;
            if (type !== "\u5168\u90E8\u7C7B\u578B" && t.type !== type) return false;
            if (matter !== "\u5168\u90E8\u7948\u613F" && t.matterTags.indexOf(matter) < 0 && !hitMatter(t)) return false;
            return true;
          }
          const list = (this.temples || []).filter(function(t) {
            if (!matchFilter(t)) return false;
            if (search && t.name.indexOf(search) < 0 && t.place.indexOf(search) < 0) return false;
            return true;
          }).map(function(t) {
            return Object.assign({}, t, {
              saved: favorites.some(function(f) {
                return f.name === t.name;
              }),
              regionName: ""
            });
          });
          let others = [];
          if (search) {
            const seen = {};
            list.forEach(function(t) {
              seen[t.name] = true;
            });
            others = (this.allTemples || []).filter(function(x) {
              return x.regionName !== region.name && !seen[x.temple.name];
            }).map(function(x) {
              const t = shapeTemple(x.temple);
              t.regionName = x.regionName;
              return t;
            }).filter(function(t) {
              if (t.name.indexOf(search) < 0 && t.place.indexOf(search) < 0) return false;
              return matchFilter(t);
            }).slice(0, 20).map(function(t) {
              t.saved = favorites.some(function(f) {
                return f.name === t.name;
              });
              return t;
            });
          }
          this.setData({ list, others });
        },
        onSearch(e) {
          this.setData({ search: e.detail.value });
          this.apply();
        },
        clearSearch() {
          this.setData({ search: "" });
          this.apply();
        },
        pickArea() {
          this.sheet(this.data.places, "filterArea", "\u6309\u5730\u533A\u7B5B\u9009");
        },
        pickType() {
          this.sheet(this.data.types, "filterType", "\u6309\u7C7B\u578B\u7B5B\u9009");
        },
        pickMatter() {
          this.sheet(this.data.matters, "filterMatter", "\u6309\u7948\u613F\u7B5B\u9009");
        },
        sheet(options, key, title) {
          this.setData({
            sheetOpen: true,
            sheetTitle: title,
            sheetOptions: options,
            sheetCurrent: this.data[key],
            sheetKey: key
          });
        },
        closeSheet() {
          this.setData({ sheetOpen: false });
        },
        noop() {
        },
        chooseSheet(e) {
          const value = e.currentTarget.dataset.value;
          const patch = { sheetOpen: false };
          patch[this.data.sheetKey] = value;
          this.setData(patch);
          this.apply();
        },
        reset() {
          this.setData({
            filterArea: "\u5168\u90E8\u5730\u533A",
            filterType: "\u5168\u90E8\u7C7B\u578B",
            filterMatter: "\u5168\u90E8\u7948\u613F",
            search: ""
          });
          this.apply();
        },
        goCart() {
          wx.navigateTo({ url: "/pkgShop/pages/cart/cart" });
        },
        toggleFav(e) {
          const name = e.currentTarget.dataset.name;
          const regionName = e.currentTarget.dataset.region || themeUtil.getRegion().name;
          let favorites = store.get("favorites") || [];
          const exists = favorites.some(function(f) {
            return f.name === name;
          });
          if (exists) {
            favorites = favorites.filter(function(f) {
              return f.name !== name;
            });
          } else {
            favorites = favorites.concat([{ name, region: regionName, addedAt: Date.now() }]);
            wx.showToast({ title: "\u5DF2\u6536\u85CF\u8FD9\u5904\u5BFA\u89C2", icon: "none" });
          }
          store.set("favorites", favorites);
          this.apply();
        },
        openTemple(e) {
          const name = e.currentTarget.dataset.name;
          const regionName = e.currentTarget.dataset.region || "";
          let url = "/pkgFlow/pages/temple/temple?name=" + encodeURIComponent(name);
          if (regionName) url += "&region=" + encodeURIComponent(regionName);
          wx.navigateTo({ url });
        },
        onShareAppMessage() {
          return { title: "\u4E00\u65B9\u5BFA\u89C2\uFF0C\u4E00\u65B9\u5FC3\u5B89 \xB7 \u62DC\u795EGO", path: "/pages/temples/temples" };
        }
      });
    }
  });

  // ../拜神GO小程序原型11.19/pages/profile/profile.js
  var require_profile = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/pages/profile/profile.js"() {
      var store = require_store();
      var data = require_data();
      var themeUtil = require_theme();
      var util = require_util();
      var audio = require_audio();
      Page({
        data: {
          theme: {},
          region: {},
          name: "",
          faithLabels: [],
          stats: {},
          fortune: 0,
          levelName: "",
          version: "1.0.0",
          bgmOn: true,
          bgmMode: "auto",
          bgmTracks: [],
          bgmCurrent: {},
          showBgm: false
        },
        onLoad() {
          if (!store.get("profileNameDefaulted")) {
            store.set("profileName", "\u798F\u4E3B001");
            store.set("profileNameDefaulted", true);
          }
          this.refresh();
        },
        onShow() {
          const theme = themeUtil.themeOf();
          this.setData({ theme });
          themeUtil.applyPageChrome(theme);
          this.refresh();
          if (!this._audioUnsub) {
            this._audioUnsub = audio.subscribe(() => this.refresh());
          }
        },
        onHide() {
          if (this._audioUnsub) {
            this._audioUnsub();
            this._audioUnsub = null;
          }
        },
        onUnload() {
          if (this._audioUnsub) {
            this._audioUnsub();
            this._audioUnsub = null;
          }
        },
        refresh() {
          const theme = themeUtil.themeOf();
          const region = themeUtil.getRegion();
          const name = store.get("profileName") || "\u798F\u4E3B001";
          const faiths = store.get("faiths") || [];
          const labels = data.faithOptions.filter(function(f) {
            return faiths.indexOf(f.id) >= 0;
          }).map(function(f) {
            return f.name;
          });
          const bgmMode = audio.mode();
          const current = audio.TRACKS[audio.trackKey() || "tao"] || audio.TRACKS.tao;
          const growth = util.growthFor(store.get("fortune"));
          const favNames = store.get("favorites") || [];
          const favs = [];
          favNames.forEach((fn) => {
            const favName = fn && fn.name ? fn.name : fn;
            data.regions.forEach((r) => {
              r.temples.forEach((t) => {
                if (t.name === favName) {
                  if (!favs.some((x) => x.name === t.name)) {
                    favs.push({
                      name: t.name,
                      place: t.place,
                      type: t.type,
                      img: t.img,
                      region: r.name
                    });
                  }
                }
              });
            });
          });
          this.setData({
            theme,
            region,
            name,
            faithLabels: labels.length ? labels : ["\u5C1A\u672A\u9009\u62E9"],
            fortune: store.get("fortune"),
            levelName: growth.name,
            bgmOn: bgmMode !== "off",
            bgmMode,
            bgmTracks: audio.list(),
            bgmCurrent: current,
            bgmSub: current.name + " \xB7 " + (bgmMode === "auto" ? "\u8DDF\u968F\u4FE1\u4EF0\u504F\u597D" : "\u624B\u52A8\u9009\u62E9"),
            stats: {
              bless: (store.get("blessings") || []).length,
              fortune: store.get("fortune"),
              fav: favs.length,
              order: (store.get("orders") || []).length
            }
          });
          themeUtil.applyTabBar(theme);
        },
        rename() {
          wx.showModal({
            title: "\u7ED9\u81EA\u5DF1\u4E00\u4E2A\u79F0\u547C",
            editable: true,
            placeholderText: "\u5982\uFF1A\u798F\u4E3B001",
            content: this.data.name,
            success: (res) => {
              if (!res.confirm) return;
              const v = (res.content || "").trim().slice(0, 12);
              if (!v) return;
              store.set("profileName", v);
              this.refresh();
              wx.showToast({ title: "\u5DF2\u66F4\u65B0", icon: "none" });
            }
          });
        },
        openBgm() {
          this.setData({ showBgm: true });
        },
        closeBgm() {
          this.setData({ showBgm: false });
        },
        noop() {
        },
        onBgmSwitch(e) {
          const on = e && e.detail ? e.detail.value : false;
          audio.setMode(on ? this.data.bgmMode === "off" ? audio.lastMode() : this.data.bgmMode : "off");
          wx.showToast({ title: on ? "\u80CC\u666F\u97F3\u4E50\u5DF2\u5F00\u542F" : "\u80CC\u666F\u97F3\u4E50\u5DF2\u5173\u95ED", icon: "none" });
        },
        toggleBgm() {
          const off = this.data.bgmOn;
          audio.setMode(off ? "off" : this.data.bgmMode === "off" ? audio.lastMode() : this.data.bgmMode);
        },
        turnOff() {
          audio.setMode("off");
          this.refresh();
          this.setData({ showBgm: false });
        },
        chooseTrack(e) {
          const key = e.currentTarget.dataset.key;
          audio.setMode(key);
          this.refresh();
          this.setData({ showBgm: false });
          wx.showToast({ title: "\u5DF2\u5207\u6362 \xB7 " + audio.TRACKS[key].name, icon: "none" });
        },
        useAuto() {
          audio.setMode("auto");
          this.refresh();
          this.setData({ showBgm: false });
          wx.showToast({ title: "\u5DF2\u8DDF\u968F\u4FE1\u4EF0\u504F\u597D", icon: "none" });
        },
        switchRegion() {
          wx.navigateTo({ url: "/pkgRegion/pages/region/region?mode=switch" });
        },
        editFaith() {
          wx.navigateTo({ url: "/pkgRegion/pages/faith/faith?mode=edit" });
        },
        goFavorites() {
          wx.navigateTo({ url: "/pages/favorites/favorites" });
        },
        openTemple(e) {
          const name = e.currentTarget.dataset.name;
          wx.navigateTo({ url: "/pkgFlow/pages/temple/temple?name=" + encodeURIComponent(name) });
        },
        goHistory() {
          wx.navigateTo({ url: "/pkgRegion/pages/history/history" });
        },
        about() {
          wx.showModal({
            title: "\u5173\u4E8E\u62DC\u795EGO",
            content: "\u62DC\u795EGO \u662F\u4E00\u6B3E\u6C11\u4FD7\u6587\u5316\u4F53\u9A8C\u5C0F\u7A0B\u5E8F\uFF1A\u4E86\u89E3\u4E00\u65B9\u6C34\u571F\u7684\u795E\u660E\u4E0E\u5BFA\u89C2\uFF0C\u6309\u5730\u65B9\u4E60\u4FD7\u5907\u4E00\u4EFD\u4F9B\u54C1\uFF0C\u5199\u4E0B\u5FC3\u613F\uFF0C\u656C\u4E0A\u4E00\u70B7\u9999\u3002\n\n\u5185\u5BB9\u56F4\u7ED5\u5404\u5730\u6C11\u4FD7\u8BB0\u5FC6\u6574\u7406\uFF0C\u4E0D\u63D0\u4F9B\u7EBF\u4E0A\u5B97\u6559\u670D\u52A1\u3001\u7968\u52A1\u6216\u5546\u54C1\u4EA4\u6613\u3002\u6570\u636E\u4EC5\u4FDD\u5B58\u5728\u4F60\u7684\u624B\u673A\u4E0A\uFF0C\u4E0D\u4E0A\u4F20\u670D\u52A1\u5668\u3002\u7248\u672C " + this.data.version,
            showCancel: false,
            confirmText: "\u77E5\u9053\u4E86",
            confirmColor: themeUtil.themeOf().primary
          });
        },
        clearData() {
          wx.showModal({
            title: "\u6E05\u9664\u672C\u5730\u6570\u636E\uFF1F",
            content: "\u5C06\u6E05\u7A7A\u6587\u5316\u533A\u3001\u4FE1\u4EF0\u504F\u597D\u3001\u798F\u6C14\u503C\u3001\u5FC3\u613F\u8BB0\u5F55\u4E0E\u6536\u85CF\uFF0C\u4E14\u65E0\u6CD5\u6062\u590D\u3002",
            confirmText: "\u6E05\u9664",
            confirmColor: themeUtil.themeOf().primary,
            success: (res) => {
              if (!res.confirm) return;
              store.clearAll();
              wx.removeStorageSync("bsgo_checkin_day");
              wx.showToast({ title: "\u5DF2\u6062\u590D\u521D\u59CB\u72B6\u6001", icon: "none" });
              setTimeout(() => {
                wx.reLaunch({ url: "/pages/splash/splash" });
              }, 800);
            }
          });
        },
        contact() {
          wx.showModal({
            title: "\u8054\u7CFB\u4E0E\u53CD\u9988",
            content: "\u5F53\u524D\u7248\u672C\u672A\u63A5\u5165\u5BA2\u670D\u7CFB\u7EDF\uFF0C\u5982\u9700\u53CD\u9988\u4E0E\u5EFA\u8BAE\uFF0C\u53EF\u5728\u5C0F\u7A0B\u5E8F\u540E\u53F0\u7559\u8A00\u3002",
            showCancel: false,
            confirmText: "\u597D",
            confirmColor: themeUtil.themeOf().primary
          });
        }
      });
    }
  });

  // ../拜神GO小程序原型11.19/pages/favorites/favorites.js
  var require_favorites = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/pages/favorites/favorites.js"() {
      var store = require_store();
      var data = require_data();
      var themeUtil = require_theme();
      Page({
        data: {
          theme: {},
          list: [],
          count: 0
        },
        onShow() {
          const theme = themeUtil.themeOf(themeUtil.getRegion());
          this.setData({ theme });
          this.load();
        },
        // 全量索引：收藏里只有名字，这里补上图片、地点、所属文化区
        buildIndex() {
          const index = {};
          data.regions.forEach(function(r) {
            r.temples.forEach(function(t) {
              index[t.name] = {
                name: t.name,
                place: t.place,
                type: t.type,
                img: t.img,
                regionName: r.name
              };
            });
          });
          return index;
        },
        load() {
          const index = this.buildIndex();
          const names = Object.keys(index);
          const favs = store.get("favorites") || [];
          const list = [];
          const seen = {};
          favs.slice().reverse().forEach(function(f) {
            const n = f && f.name ? f.name : f;
            if (!n || seen[n]) return;
            seen[n] = true;
            let t = index[n];
            if (!t && String(n).length >= 2) {
              const hit = names.filter(function(k) {
                return k.indexOf(n) >= 0;
              });
              if (hit.length === 1) t = index[hit[0]];
            }
            if (t && !list.some(function(x) {
              return x.name === t.name;
            })) {
              list.push(t);
            }
          });
          this.setData({ list, count: list.length });
        },
        openTemple(e) {
          const ds = e.currentTarget.dataset;
          wx.navigateTo({
            url: "/pkgFlow/pages/temple/temple?name=" + encodeURIComponent(ds.name) + "&region=" + encodeURIComponent(ds.region || "")
          });
        },
        removeFav(e) {
          const name = e.currentTarget.dataset.name;
          const favs = store.get("favorites") || [];
          const next = favs.filter(function(f) {
            const n = f && f.name ? f.name : f;
            return n !== name;
          });
          store.set("favorites", next);
          if (wx.vibrateShort) wx.vibrateShort({ type: "light" });
          wx.showToast({ title: "\u5DF2\u53D6\u6D88\u6536\u85CF", icon: "none" });
          this.load();
        },
        goTemples() {
          wx.switchTab({ url: "/pages/temples/temples" });
        }
      });
    }
  });

  // ../拜神GO小程序原型11.19/pages/service/service.js
  var require_service = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/pages/service/service.js"() {
      var themeUtil = require_theme();
      var seq = 0;
      var QUICK = ["\u8BA2\u5355\u5230\u54EA\u4E00\u6B65\u4E86", "\u60F3\u6539\u4E00\u4E0B\u5FC3\u613F", "\u5F71\u50CF\u5728\u54EA\u91CC\u770B", "\u9000\u6B3E\u600E\u4E48\u7B97"];
      var RULES = [
        {
          keys: ["\u9000\u6B3E", "\u9000\u94B1", "\u9000"],
          reply: "\u5C1A\u672A\u5F00\u59CB\u7684\u8BA2\u5355\u53EF\u4EE5\u5168\u989D\u9000\u6B3E\uFF1B\u5DF2\u7ECF\u5230\u6BBF\u4E0A\u9999\u7684\u8BA2\u5355\uFF0C\u4F9B\u54C1\u4E0E\u8BF5\u5FF5\u5DF2\u7ECF\u53D1\u751F\uFF0C\u53EA\u80FD\u9000\u8FD8\u672A\u4F7F\u7528\u7684\u90E8\u5206\u3002\u4F60\u628A\u8BA2\u5355\u53F7\u53D1\u6211\uFF0C\u6211\u8FD9\u8FB9\u5E2E\u4F60\u6838\u7B97\u3002"
        },
        {
          keys: ["\u8FDB\u5EA6", "\u5230\u54EA", "\u51E0\u6B65", "\u505A\u4E86\u5417", "\u5B8C\u6210"],
          reply: "\u4EE3\u7948\u798F\u4E00\u822C\u5206\u56DB\u6B65\uFF1A\u5230\u6BBF\u6838\u5BF9\u5FC3\u613F\u3001\u4E0A\u9999\u9648\u8BBE\u4F9B\u54C1\u3001\u8BF5\u5FF5\u56DE\u5411\u3001\u5F71\u50CF\u56DE\u4F20\u3002\u6BCF\u4E00\u6B65\u90FD\u4F1A\u6709\u8BB0\u5F55\uFF0C\u8BA2\u5355\u9875\u80FD\u770B\u5230\u5F53\u524D\u505C\u5728\u54EA\u4E00\u6B65\u3002"
        },
        {
          keys: ["\u6539", "\u4FEE\u6539", "\u6362\u5FC3\u613F", "\u5199\u9519"],
          reply: "\u5FC3\u613F\u8FD8\u6CA1\u5F00\u59CB\u6267\u884C\u7684\uFF0C\u53EF\u4EE5\u76F4\u63A5\u5728\u8FD9\u91CC\u544A\u8BC9\u6211\u6539\u6210\u4EC0\u4E48\uFF1B\u5982\u679C\u5DF2\u7ECF\u5230\u6BBF\uFF0C\u5E08\u5085\u4F1A\u5728\u4E0B\u4E00\u6B21\u4E0A\u9999\u65F6\u4EE3\u4E3A\u8865\u4E00\u53E5\uFF0C\u4F60\u628A\u60F3\u6539\u7684\u5185\u5BB9\u53D1\u6211\u5C31\u884C\u3002"
        },
        {
          keys: ["\u5F71\u50CF", "\u89C6\u9891", "\u7167\u7247", "\u56DE\u4F20", "\u4E0B\u8F7D"],
          reply: "\u5F71\u50CF\u56DE\u4F20\u540E\u4F1A\u6302\u5728\u8BA2\u5355\u8BE6\u60C5\u91CC\uFF0C\u6253\u5F00\u8BA2\u5355\u70B9\u5C01\u9762\u5C31\u80FD\u91CD\u770B\u3002\u76EE\u524D\u662F\u73B0\u573A\u539F\u7247\uFF0C\u4E0D\u505A\u526A\u8F91\uFF0C\u65B9\u4FBF\u4F60\u6838\u5BF9\u5168\u8FC7\u7A0B\u3002"
        },
        {
          keys: ["\u4F9B\u54C1", "\u9999", "\u82B1", "\u706F"],
          reply: "\u57FA\u7840\u5305\u542B\u4E09\u70B7\u9999\u3001\u65F6\u4EE4\u679C\u54C1\u4E0E\u6E05\u8336\uFF1B\u52A0\u8D2D\u7684\u82B1\u3001\u957F\u660E\u706F\u4F1A\u5355\u72EC\u5217\u5728\u8D39\u7528\u660E\u7EC6\u91CC\uFF0C\u90FD\u6709\u73B0\u573A\u5F71\u50CF\u53EF\u67E5\u3002"
        },
        {
          keys: ["\u591A\u4E45", "\u65F6\u95F4", "\u4EC0\u4E48\u65F6\u5019"],
          reply: "\u5F53\u5929\u8BA2\u5355\u901A\u5E38\u5728\u4E24\u5C0F\u65F6\u5185\u5B8C\u6210\uFF0C\u9047\u4E0A\u521D\u4E00\u5341\u4E94\u6216\u8282\u5047\u65E5\u4F1A\u987A\u5EF6\u4E00\u4E9B\u3002\u5B8C\u6210\u540E\u4F1A\u6709\u6D88\u606F\u63D0\u9192\uFF0C\u4E5F\u53EF\u4EE5\u968F\u65F6\u56DE\u6765\u67E5\u770B\u8FDB\u5EA6\u3002"
        },
        {
          keys: ["\u8C22\u8C22", "\u597D\u7684", "\u77E5\u9053\u4E86", "\u8F9B\u82E6"],
          reply: "\u4E0D\u5BA2\u6C14\u3002\u6709\u5FC3\u613F\u968F\u65F6\u53EF\u4EE5\u518D\u6765\uFF0C\u613F\u4F60\u548C\u5BB6\u4EBA\u90FD\u5E73\u5B89\u3002"
        }
      ];
      function answerOf(text) {
        for (let i = 0; i < RULES.length; i++) {
          const rule = RULES[i];
          for (let j = 0; j < rule.keys.length; j++) {
            if (text.indexOf(rule.keys[j]) !== -1) return rule.reply;
          }
        }
        return "\u8FD9\u4E2A\u95EE\u9898\u6211\u8BB0\u4E0B\u4E86\uFF0C\u4F1A\u8F6C\u7ED9\u5F53\u5730\u7684\u5DE5\u4F5C\u4EBA\u5458\u786E\u8BA4\u540E\u56DE\u590D\u4F60\u3002\u5982\u679C\u662F\u6025\u4E8B\uFF0C\u4E5F\u53EF\u4EE5\u5148\u628A\u8BA2\u5355\u53F7\u53D1\u6211\uFF0C\u6211\u4F18\u5148\u5E2E\u4F60\u67E5\u3002";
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
          anchor: ""
        },
        onLoad(q) {
          const theme = themeUtil.themeOf();
          this.setData({
            theme,
            temple: q.temple || "",
            orderNo: q.no || ""
          });
          themeUtil.applyPageChrome(theme);
          const hello = q.temple ? "\u4F60\u597D\uFF0C\u8FD9\u91CC\u662F" + q.temple + "\u7684\u7EBF\u4E0A\u5BA2\u670D\u3002" + (q.no ? "\u8BA2\u5355 " + q.no + " \u7684\u4E8B\uFF0C\u90FD\u53EF\u4EE5\u95EE\u6211\u3002" : "") : "\u4F60\u597D\uFF0C\u8FD9\u91CC\u662F\u5BFA\u89C2\u7EBF\u4E0A\u5BA2\u670D\uFF0C\u4EE3\u7948\u798F\u3001\u5F71\u50CF\u3001\u9000\u6B3E\u8FD9\u4E9B\u90FD\u53EF\u4EE5\u95EE\u6211\u3002";
          this.push({ from: "cs", text: hello });
        },
        onUnload() {
          if (this.timer) clearTimeout(this.timer);
        },
        push(msg) {
          seq += 1;
          const id = "m" + seq;
          const msgs = this.data.msgs.concat([
            { id, from: msg.from, text: msg.text }
          ]);
          this.setData({ msgs, anchor: "msg-" + id });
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
          this.push({ from: "me", text });
          this.setData({ draft: "", showQuick: false });
          this.replyFor(text);
        },
        replyFor(text) {
          const that = this;
          if (this.timer) clearTimeout(this.timer);
          this.setData({ typing: true, anchor: "typing" });
          this.timer = setTimeout(function() {
            that.setData({ typing: false });
            that.push({ from: "cs", text: answerOf(text) });
          }, 720);
        },
        noop() {
        }
      });
    }
  });

  // ../拜神GO小程序原型11.19/pkgFlow/utils/offering-art.js
  var require_offering_art = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/pkgFlow/utils/offering-art.js"(exports, module) {
      var ART = {
        "\u4E00\u76CF\u6842\u82B1\u8336": "/pkgFlow/images/off/o001.webp",
        "\u4E30\u76DB\u7D20\u658B\u793C": "/pkgFlow/images/off/o002.webp",
        "\u4E91\u96FE\u4E4C\u9F99": "/pkgFlow/images/off/o003.webp",
        "\u516B\u5B9D\u7D20\u658B": "/pkgFlow/images/off/o004.webp",
        "\u53D1\u7CD5": "/pkgFlow/images/off/o005.webp",
        "\u53F6\u513F\u7C91": "/pkgFlow/images/off/o006.webp",
        "\u5409\u7965\u83CA\u82B1": "/pkgFlow/images/off/o007.webp",
        "\u5409\u7965\u83E0\u841D": "/pkgFlow/images/off/o008.webp",
        "\u559C\u4E50\u9165\u70B9\u76D2": "/pkgFlow/images/off/o009.webp",
        "\u56DB\u5B63\u7D20\u679C\u7BEE": "/pkgFlow/images/off/o010.webp",
        "\u56DB\u65F6\u767E\u82B1\u4F9B": "/pkgFlow/images/off/o011.webp",
        "\u56E2\u5706\u8461\u8404": "/pkgFlow/images/off/o012.webp",
        "\u5927\u5409\u67D1\u6A58": "/pkgFlow/images/off/o013.webp",
        "\u5982\u610F\u9999\u8549": "/pkgFlow/images/off/o014.webp",
        "\u5BB6\u4E61\u98CE\u5473\u793C": "/pkgFlow/images/off/o015.webp",
        "\u5C71\u6CC9\u51C0\u6C34": "/pkgFlow/images/off/o016.webp",
        "\u5E73\u5B89\u82F9\u679C": "/pkgFlow/images/off/o017.webp",
        "\u5FC3\u610F\u871C\u6843": "/pkgFlow/images/off/o018.webp",
        "\u624B\u4F5C\u798F\u5B57\u997C": "/pkgFlow/images/off/o019.webp",
        "\u65F6\u4EE4\u7D20\u83DC": "/pkgFlow/images/off/o020.webp",
        "\u65F6\u4EE4\u9C9C\u679C\u62FC\u76D8": "/pkgFlow/images/off/o021.webp",
        "\u67A3\u7CD5": "/pkgFlow/images/off/o022.webp",
        "\u67FF\u4E8B\u5982\u610F": "/pkgFlow/images/off/o023.webp",
        "\u6842\u5706\u7EA2\u67A3": "/pkgFlow/images/off/o024.webp",
        "\u6842\u82B1\u7C73\u7CD5": "/pkgFlow/images/off/o025.webp",
        "\u6E05\u65B0\u67E0\u6AAC\u6C34": "/pkgFlow/images/off/o026.webp",
        "\u6E05\u65B0\u9752\u56E2": "/pkgFlow/images/off/o027.webp",
        "\u6E05\u6DA6\u767E\u5408": "/pkgFlow/images/off/o028.webp",
        "\u6E05\u7092\u83B2\u85D5": "/pkgFlow/images/off/o029.webp",
        "\u6E05\u7096\u767D\u679C": "/pkgFlow/images/off/o030.webp",
        "\u6E05\u751C\u6930\u5B50": "/pkgFlow/images/off/o031.webp",
        "\u6E05\u751C\u83B2\u5B50\u7FB9": "/pkgFlow/images/off/o032.webp",
        "\u6E05\u751C\u8C46\u4E73": "/pkgFlow/images/off/o033.webp",
        "\u6E05\u9999\u68A8\u679C": "/pkgFlow/images/off/o034.webp",
        "\u6E05\u9999\u8317\u8336": "/pkgFlow/images/off/o035.webp",
        "\u6E05\u9999\u83B2\u82B1": "/pkgFlow/images/off/o036.webp",
        "\u6E05\u9999\u9999\u83C7": "/pkgFlow/images/off/o037.webp",
        "\u6EE1\u613F\u7D20\u679C\u793C": "/pkgFlow/images/off/o038.webp",
        "\u77F3\u69B4\u6EE1\u613F": "/pkgFlow/images/off/o039.webp",
        "\u798F\u5706\u6C64\u5706": "/pkgFlow/images/off/o040.webp",
        "\u798F\u6C14\u53D1\u7CD5": "/pkgFlow/images/off/o041.webp",
        "\u7C73\u7CD5": "/pkgFlow/images/off/o042.webp",
        "\u7EA2\u5FC3\u706B\u9F99\u679C": "/pkgFlow/images/off/o043.webp",
        "\u7EA2\u67A3\u94F6\u8033\u7FB9": "/pkgFlow/images/off/o044.webp",
        "\u7EA2\u6843\u7CBF": "/pkgFlow/images/off/o045.webp",
        "\u7EE3\u7403\u82B1\u7BEE": "/pkgFlow/images/off/o046.webp",
        "\u7EF5\u751C\u828B\u5934\u7CBF": "/pkgFlow/images/off/o047.webp",
        "\u7F24\u7EB7\u4E94\u8272\u679C": "/pkgFlow/images/off/o048.webp",
        "\u827E\u7C84": "/pkgFlow/images/off/o049.webp",
        "\u82B1\u679C\u540C\u5FC3\u793C": "/pkgFlow/images/off/o050.webp",
        "\u82B1\u998D": "/pkgFlow/images/off/o051.webp",
        "\u9165\u9999\u83B2\u84C9\u997C": "/pkgFlow/images/off/o052.webp",
        "\u91D1\u6854\u6EE1\u679D": "/pkgFlow/images/off/o053.webp",
        "\u957F\u4E50\u5BFF\u6843": "/pkgFlow/images/off/o054.webp",
        "\u96C5\u81F4\u5170\u82B1": "/pkgFlow/images/off/o055.webp",
        "\u9752\u56E2": "/pkgFlow/images/off/o056.webp",
        "\u9999\u751C\u9165\u7CD6": "/pkgFlow/images/off/o057.webp",
        "\u9C9C\u69A8\u6A59\u6C41": "/pkgFlow/images/off/o058.webp",
        "\u9C9C\u82B1\u4E00\u675F": "/pkgFlow/images/off/o059.webp",
        "\u4E94\u82B1\u8089": "/pkgFlow/images/off/o060.webp",
        "\u5364\u9E45": "/pkgFlow/images/off/o061.webp",
        "\u58A8\u9C7C": "/pkgFlow/images/off/o062.webp",
        "\u5927\u9C7C": "/pkgFlow/images/off/o063.webp",
        "\u6574\u516C\u9E21": "/pkgFlow/images/off/o064.webp",
        "\u6574\u9E21": "/pkgFlow/images/off/o065.webp",
        "\u719F\u9C7C": "/pkgFlow/images/off/o066.webp",
        "\u732A\u5934": "/pkgFlow/images/off/o067.webp",
        "\u732A\u8089": "/pkgFlow/images/off/o068.webp",
        "\u732A\u811A": "/pkgFlow/images/off/o069.webp",
        "\u767D\u5207\u9E21": "/pkgFlow/images/off/o070.webp",
        "\u7F8A\u8089": "/pkgFlow/images/off/o071.webp",
        "\u8349\u9C7C": "/pkgFlow/images/off/o072.webp",
        "\u8783\u87F9": "/pkgFlow/images/off/o073.webp",
        "\u9C7C": "/pkgFlow/images/off/o074.webp",
        "\u9C7C\u5E72": "/pkgFlow/images/off/o075.webp",
        "\u9C7F\u9C7C": "/pkgFlow/images/off/o076.webp",
        "\u9CA4\u9C7C": "/pkgFlow/images/off/o077.webp",
        "\u9CB3\u9C7C": "/pkgFlow/images/off/o078.webp",
        "\u9E21": "/pkgFlow/images/off/o079.webp",
        "\u9E2D\u8089": "/pkgFlow/images/off/o080.webp"
      };
      function art(name) {
        return ART[name] || "";
      }
      module.exports = { ART, art };
    }
  });

  // ../拜神GO小程序原型11.19/pkgFlow/utils/incense.js
  var require_incense = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/pkgFlow/utils/incense.js"(exports, module) {
      var LIST = [
        {
          id: "basic",
          name: "\u57FA\u7840\u9999",
          lv: 1,
          desc: "\u4E00\u70B7\u6E05\u9999\uFF0C\u8BDA\u610F\u4E0D\u51CF",
          art: "/pkgFlow/images/incense/i1.webp",
          burn: "/pkgFlow/images/incense/burn1.webp"
        },
        {
          id: "medium",
          name: "\u4E2D\u7B49\u9999",
          lv: 5,
          desc: "\u9999\u6C14\u66F4\u6C89\uFF0C\u5FC3\u613F\u66F4\u957F",
          art: "/pkgFlow/images/incense/i2.webp",
          burn: "/pkgFlow/images/incense/burn2.webp"
        },
        {
          id: "top",
          name: "\u9AD8\u7EA7\u9999",
          lv: 10,
          desc: "\u4E0A\u597D\u9999\u6750\uFF0C\u90D1\u91CD\u656C\u4E0A",
          art: "/pkgFlow/images/incense/i3.webp",
          burn: "/pkgFlow/images/incense/burn3.webp"
        }
      ];
      function listFor(level, chosenId) {
        return LIST.map(function(item) {
          const locked = level < item.lv;
          return Object.assign({}, item, {
            locked,
            selected: !locked && item.id === chosenId,
            stateText: locked ? "Lv." + item.lv + " \u89E3\u9501" : item.desc
          });
        });
      }
      function find(id) {
        return LIST.filter(function(item) {
          return item.id === id;
        })[0];
      }
      function nameOf(id) {
        const item = find(id);
        return item ? item.name : "";
      }
      module.exports = { LIST, listFor, find, nameOf };
    }
  });

  // ../拜神GO小程序原型11.19/pkgFlow/utils/shrine-art.js
  var require_shrine_art = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/pkgFlow/utils/shrine-art.js"(exports, module) {
      var ART = {
        buddhist: {
          "\u91CA\u8FE6\u725F\u5C3C\u4F5B": "/pkgRegion/images/deities/d001.webp",
          "\u963F\u5F25\u9640\u4F5B": "/pkgRegion/images/deities/d021.webp",
          "\u836F\u5E08\u4F5B": "/pkgRegion/images/deities/d022.webp",
          "\u5F25\u52D2\u4F5B": "/pkgRegion/images/deities/d023.webp",
          "\u89C2\u97F3\u83E9\u8428": "/pkgRegion/images/deities/d002.webp",
          "\u6587\u6B8A\u83E9\u8428": "/pkgRegion/images/deities/d024.webp",
          "\u666E\u8D24\u83E9\u8428": "/pkgRegion/images/deities/d025.webp",
          "\u5730\u85CF\u83E9\u8428": "/pkgRegion/images/deities/d004.webp",
          "\u97E6\u9A6E\u83E9\u8428": "/pkgRegion/images/deities/d003.webp",
          "\u516D\u7956\u6167\u80FD": "/pkgRegion/images/deities/d026.webp",
          "\u6E05\u6C34\u7956\u5E08": "/pkgRegion/images/deities/d027.webp",
          "\u4E09\u5E73\u7956\u5E08": "/pkgRegion/images/deities/d028.webp"
        },
        tao: {
          "\u7389\u7687\u5927\u5E1D": "/pkgRegion/images/deities/d005.webp",
          "\u592A\u4E0A\u8001\u541B": "/pkgRegion/images/deities/d006.webp",
          "\u5143\u59CB\u5929\u5C0A": "/pkgRegion/images/deities/d007.webp",
          "\u7075\u5B9D\u5929\u5C0A": "/pkgRegion/images/deities/d008.webp",
          "\u771F\u6B66\u5927\u5E1D": "/pkgRegion/images/deities/d009.webp",
          "\u6587\u660C\u5E1D\u541B": "/pkgRegion/images/deities/d010.webp",
          "\u9B41\u661F": "/pkgRegion/images/deities/d011.webp",
          "\u5415\u6D1E\u5BBE": "/pkgRegion/images/deities/d012.webp",
          "\u8D22\u795E\u7237": "/pkgRegion/images/deities/d013.webp",
          "\u6708\u8001": "/pkgRegion/images/deities/d014.webp",
          "\u5173\u5723\u5E1D\u541B": "/pkgRegion/images/deities/d015.webp",
          "\u738B\u7075\u5B98": "/pkgRegion/images/deities/d016.webp",
          "\u6597\u59C6\u5143\u541B": "/pkgRegion/images/deities/d017.webp",
          "\u5F20\u5929\u5E08": "/pkgRegion/images/deities/d018.webp",
          "\u4E18\u5904\u673A": "/pkgRegion/images/deities/d019.webp",
          "\u4E1C\u5CB3\u5927\u5E1D": "/pkgRegion/images/deities/d020.webp",
          "\u5357\u5CB3\u5723\u5E1D": "/pkgRegion/images/deities/d039.webp"
        },
        folk: {
          "\u5988\u7956": "/pkgRegion/images/deities/d029.webp",
          "\u5B89\u6D4E\u5723\u738B": "/pkgRegion/images/deities/d030.webp",
          "\u57CE\u968D\u7237": "/pkgRegion/images/deities/d031.webp",
          "\u571F\u5730\u516C": "/pkgRegion/images/deities/d032.webp",
          "\u4E09\u5C71\u56FD\u738B": "/pkgRegion/images/deities/d033.webp",
          "\u4FDD\u751F\u5927\u5E1D": "/pkgRegion/images/deities/d034.webp",
          "\u5E7F\u6CFD\u5C0A\u738B": "/pkgRegion/images/deities/d035.webp",
          "\u9648\u9756\u59D1": "/pkgRegion/images/deities/d036.webp",
          "\u6CE8\u751F\u5A18\u5A18": "/pkgRegion/images/deities/d037.webp",
          "\u864E\u7237": "/pkgRegion/images/deities/d038.webp",
          "\u795D\u878D": "/pkgRegion/images/deities/d040.webp",
          "\u674E\u51B0": "/pkgRegion/images/deities/d041.webp",
          "\u4F0F\u7FB2": "/pkgRegion/images/deities/d042.webp"
        }
      };
      var FRAME = {
        buddhist: "/pkgFlow/images/shrines/buddhist.png",
        tao: "/pkgFlow/images/shrines/tao.png",
        folk: "/pkgFlow/images/shrines/folk.png"
      };
      function categoryOf(name) {
        if (!name) return "folk";
        if (ART.buddhist[name]) return "buddhist";
        if (ART.tao[name]) return "tao";
        return "folk";
      }
      function forDeity(name) {
        if (!name) return "";
        return ART.buddhist[name] || ART.tao[name] || ART.folk[name] || "";
      }
      function frameFor(name) {
        return FRAME[categoryOf(name)] || "";
      }
      module.exports = { ART, FRAME, forDeity, frameFor, categoryOf };
    }
  });

  // ../拜神GO小程序原型11.19/pkgFlow/utils/deity-art.js
  var require_deity_art = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/pkgFlow/utils/deity-art.js"(exports, module) {
      var ART = {
        "\u91CA\u8FE6\u725F\u5C3C\u4F5B": "/pkgFlow/images/art/a01.webp",
        "\u89C2\u97F3\u83E9\u8428": "/pkgFlow/images/art/a02.webp",
        "\u97E6\u9A6E\u83E9\u8428": "/pkgFlow/images/art/a03.webp",
        "\u5730\u85CF\u83E9\u8428": "/pkgFlow/images/art/a04.webp",
        "\u7389\u7687\u5927\u5E1D": "/pkgFlow/images/art/a05.webp",
        "\u592A\u4E0A\u8001\u541B": "/pkgFlow/images/art/a06.webp",
        "\u5143\u59CB\u5929\u5C0A": "/pkgFlow/images/art/a07.webp",
        "\u7075\u5B9D\u5929\u5C0A": "/pkgFlow/images/art/a08.webp",
        "\u771F\u6B66\u5927\u5E1D": "/pkgFlow/images/art/a09.webp",
        "\u6587\u660C\u5E1D\u541B": "/pkgFlow/images/art/a10.webp",
        "\u9B41\u661F": "/pkgFlow/images/art/a11.webp",
        "\u5415\u6D1E\u5BBE": "/pkgFlow/images/art/a12.webp",
        "\u8D22\u795E\u7237": "/pkgFlow/images/art/a13.webp",
        "\u6708\u8001": "/pkgFlow/images/art/a14.webp",
        "\u5173\u5723\u5E1D\u541B": "/pkgFlow/images/art/a15.webp",
        "\u738B\u7075\u5B98": "/pkgFlow/images/art/a16.webp",
        "\u6597\u59C6\u5143\u541B": "/pkgFlow/images/art/a17.webp",
        "\u5F20\u5929\u5E08": "/pkgFlow/images/art/a18.webp",
        "\u4E18\u5904\u673A": "/pkgFlow/images/art/a19.webp",
        "\u4E1C\u5CB3\u5927\u5E1D": "/pkgFlow/images/art/a20.webp",
        "\u963F\u5F25\u9640\u4F5B": "/pkgFlow/images/art/a21.webp",
        "\u836F\u5E08\u4F5B": "/pkgFlow/images/art/a22.webp",
        "\u5F25\u52D2\u4F5B": "/pkgFlow/images/art/a23.webp",
        "\u6587\u6B8A\u83E9\u8428": "/pkgFlow/images/art/a24.webp",
        "\u666E\u8D24\u83E9\u8428": "/pkgFlow/images/art/a25.webp",
        "\u516D\u7956\u6167\u80FD": "/pkgFlow/images/art/a26.webp",
        "\u6E05\u6C34\u7956\u5E08": "/pkgFlow/images/art/a27.webp",
        "\u4E09\u5E73\u7956\u5E08": "/pkgFlow/images/art/a28.webp",
        "\u5988\u7956": "/pkgFlow/images/art/a29.webp",
        "\u5B89\u6D4E\u5723\u738B": "/pkgFlow/images/art/a30.webp",
        "\u57CE\u968D\u7237": "/pkgFlow/images/art/a31.webp",
        "\u571F\u5730\u516C": "/pkgFlow/images/art/a32.webp",
        "\u4E09\u5C71\u56FD\u738B": "/pkgFlow/images/art/a33.webp",
        "\u4FDD\u751F\u5927\u5E1D": "/pkgFlow/images/art/a34.webp",
        "\u5E7F\u6CFD\u5C0A\u738B": "/pkgFlow/images/art/a35.webp",
        "\u9648\u9756\u59D1": "/pkgFlow/images/art/a36.webp",
        "\u6CE8\u751F\u5A18\u5A18": "/pkgFlow/images/art/a37.webp",
        "\u864E\u7237": "/pkgFlow/images/art/a38.webp",
        "\u5357\u5CB3\u5723\u5E1D": "/pkgFlow/images/art/a39.webp",
        "\u795D\u878D": "/pkgFlow/images/art/a40.webp",
        "\u674E\u51B0": "/pkgFlow/images/art/a41.webp",
        "\u4F0F\u7FB2": "/pkgFlow/images/art/a42.webp"
      };
      var TEMPLE_ART = {
        "\u5F20\u6396\u5927\u4F5B\u5BFA|\u91CA\u8FE6\u725F\u5C3C\u4F5B": "/pkgFlow/images/temple/t01.webp",
        "\u6B63\u5B9A\u9686\u5174\u5BFA|\u89C2\u97F3\u83E9\u8428": "/pkgFlow/images/temple/t02.webp",
        "\u627F\u5FB7\u666E\u5B81\u5BFA|\u89C2\u97F3\u83E9\u8428": "/pkgFlow/images/temple/t03.webp",
        "\u666E\u9640\u5C71\u666E\u6D4E\u5BFA|\u89C2\u97F3\u83E9\u8428": "/pkgFlow/images/temple/t04.webp",
        "\u666E\u9640\u5C71\u6CD5\u96E8\u5BFA|\u89C2\u97F3\u83E9\u8428": "/pkgFlow/images/temple/t05.webp",
        "\u5317\u4EAC\u96CD\u548C\u5BAB|\u5F25\u52D2\u4F5B": "/pkgFlow/images/temple/t06.webp",
        "\u4E94\u53F0\u5C71\u663E\u901A\u5BFA|\u6587\u6B8A\u83E9\u8428": "/pkgFlow/images/temple/t07.webp",
        "\u4E94\u53F0\u5C71\u83E9\u8428\u9876|\u6587\u6B8A\u83E9\u8428": "/pkgFlow/images/temple/t08.webp",
        "\u5927\u540C\u534E\u4E25\u5BFA|\u6587\u6B8A\u83E9\u8428": "/pkgFlow/images/temple/t09.webp",
        "\u676D\u5DDE\u7075\u9690\u5BFA|\u97E6\u9A6E\u83E9\u8428": "/pkgFlow/images/temple/t10.webp",
        "\u6B66\u5F53\u5C71\u7D2B\u9704\u5BAB|\u771F\u6B66\u5927\u5E1D": "/pkgFlow/images/temple/t11.webp",
        "\u6B66\u5F53\u5C71\u592A\u548C\u5BAB|\u771F\u6B66\u5927\u5E1D": "/pkgFlow/images/temple/t12.webp",
        "\u63ED\u897F\u9716\u7530\u7956\u5E99|\u4E09\u5C71\u56FD\u738B": "/pkgFlow/images/temple/t13.webp",
        "\u6885\u5DDE\u6CEE\u5751\u516C\u738B\u5E99|\u4E09\u5C71\u56FD\u738B": "/pkgFlow/images/temple/t14.webp",
        "\u5CB3\u9633\u5415\u4ED9\u7960|\u5415\u6D1E\u5BBE": "/pkgFlow/images/temple/t15.webp"
      };
      function templeKey(name, temple) {
        if (!name || !temple) return "";
        return temple + "|" + name;
      }
      function imgOf(name, temple) {
        const key = templeKey(name, temple);
        if (key && TEMPLE_ART[key]) return TEMPLE_ART[key];
        return ART[name] || "";
      }
      function hasTempleArt(name, temple) {
        const key = templeKey(name, temple);
        return !!(key && TEMPLE_ART[key]);
      }
      module.exports = { ART, TEMPLE_ART, imgOf, hasTempleArt };
    }
  });

  // ../拜神GO小程序原型11.19/pkgFlow/pages/flow/flow.js
  var require_flow = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/pkgFlow/pages/flow/flow.js"() {
      var app = getApp();
      var store = require_store();
      var data = require_data();
      var themeUtil = require_theme();
      var util = require_util();
      var offeringArt = require_offering_art();
      var incenseUtil = require_incense();
      var sfx = require_sfx();
      var shrineArt = require_shrine_art();
      var deityArt = require_deity_art();
      function shapeTemple(t) {
        const tags = [];
        t.gods.forEach(function(g) {
          (data.godMatters[g] || []).forEach(function(m) {
            if (tags.indexOf(m) < 0) tags.push(m);
          });
        });
        return {
          name: t.name,
          place: t.place,
          type: t.type,
          desc: t.desc,
          img: t.img,
          gods: t.gods,
          vegetarian: t.vegetarian,
          faiths: t.faiths,
          matterTags: tags.slice(0, 2)
        };
      }
      function meatReason(temple, god) {
        if (!temple) return "\u8BF7\u5148\u9009\u62E9\u4E00\u5904\u6C11\u4FD7\u5E99\u5B87";
        if (god === "\u89C2\u97F3\u83E9\u8428") return "\u4F9B\u89C2\u97F3\u4EE5\u679C\u54C1\u4E3A\u656C\uFF0C\u4E0D\u8BBE\u8364\u98DF";
        const faiths = temple.faiths || [];
        if (temple.vegetarian || faiths.indexOf("buddhist") >= 0) return "\u4F5B\u5BFA\u4F9B\u4F5B\u4EE5\u82B1\u679C\u6E05\u4F9B\uFF0C\u4E0D\u8BBE\u8364\u98DF";
        if (temple.type === "\u9053\u6559\u5BAB\u89C2") return "\u9053\u6559\u6D3B\u52A8\u573A\u6240\u6BBF\u5802\u4E0D\u6536\u8364\u8165";
        if (faiths.indexOf("folk") < 0) return "\u6B64\u5BFA\u89C2\u4E0D\u8BBE\u8364\u4F9B";
        return "";
      }
      var TITLES = [
        "\u4E3A\u8C01\u9001\u4E0A\u8FD9\u4EFD\u795D\u798F\uFF1F",
        "\u76F8\u9047\u4E00\u4F4D\u5B88\u62A4\u795E\u660E",
        "\u4E00\u4EFD\u4F9B\u54C1\uFF0C\u4E00\u4EFD\u5FC3\u610F",
        "\u9759\u4E0B\u5FC3\uFF0C\u8BDA\u5FC3\u4E00\u62DC",
        "\u9759\u4E0B\u5FC3\uFF0C\u656C\u4E00\u70B7\u9999",
        "\u5199\u4E0B\u5FC3\u613F",
        "\u4F60\u7684\u5FC3\u613F\uFF0C\u5DF2\u88AB\u6E29\u67D4\u6536\u4E0B"
      ];
      var SUBS = [
        "\u4E3A\u81EA\u5DF1\uFF0C\u4E5F\u4E3A\u6BCF\u4E00\u4F4D\u5728\u610F\u7684\u4EBA\u3002",
        "\u4ECE\u4E00\u65B9\u5BFA\u89C2\u5F00\u59CB\uFF0C\u6216\u5FAA\u7740\u5FC3\u613F\u627E\u5230\u7942\u3002",
        "\u4E0D\u5728\u4E30\u76DB\uFF0C\u8D35\u5728\u5FC3\u8BDA\u3002\u8BF7\u9009\u62E9 1\u20139 \u4EFD\u4F9B\u54C1\u3002",
        "\u53CC\u624B\u5408\u5341\uFF0C\u628A\u624B\u673A\u5408\u5728\u638C\u5FC3\u3002",
        "\u9999\u706B\u5DF2\u8D77\uFF0C\u9759\u5FC3\u7247\u523B\uFF0C\u5FC3\u613F\u6B63\u5728\u9001\u8FBE\u3002",
        "\u4E0D\u5FC5\u534E\u4E3D\uFF0C\u771F\u5FC3\u5C31\u662F\u6700\u597D\u7684\u8BED\u8A00\u3002",
        "\u613F\u6240\u6C42\u7686\u5982\u613F\uFF0C\u6240\u884C\u7686\u5766\u9014\u3002"
      ];
      var KIND_ORDER = ["\u6C34\u679C", "\u996E\u6599", "\u4F9B\u83DC", "\u8089\u98DF", "\u9C9C\u82B1", "\u5730\u65B9\u70B9\u5FC3", "\u70B9\u5FC3", "\u7EC4\u5408"];
      var MATTER_WISH = {
        \u5E73\u5B89: "\u5E73\u5B89\u987A\u9042",
        \u5065\u5EB7: "\u8EAB\u4F53\u5065\u5EB7",
        \u5B66\u4E1A: "\u5B66\u4E1A\u8FDB\u6B65",
        \u4E8B\u4E1A: "\u4E8B\u4E1A\u987A\u5229",
        \u8D22\u5BCC: "\u8D22\u8FD0\u987A\u9042",
        \u7231\u60C5: "\u59FB\u7F18\u548C\u5408"
      };
      function wishTextOf(name) {
        return (data.godMatters[name] || []).slice(0, 2).map(function(m) {
          return MATTER_WISH[m] || m;
        }).join(" \xB7 ");
      }
      var GLYPH = {
        \u6C34\u679C: "\u679C",
        \u996E\u6599: "\u8336",
        \u4F9B\u83DC: "\u83DC",
        \u9C9C\u82B1: "\u82B1",
        \u5730\u65B9\u70B9\u5FC3: "\u7CBF",
        \u70B9\u5FC3: "\u70B9",
        \u7EC4\u5408: "\u5408",
        \u8089\u98DF: "\u8364"
      };
      var TEMPLATES = [
        "\u613F\u5BB6\u4EBA\u5E73\u5B89\u5065\u5EB7\uFF0C\u65E5\u5B50\u6E29\u6696\u6709\u5149\u3002",
        "\u613F\u6240\u884C\u7686\u5766\u9014\uFF0C\u6240\u9047\u7686\u6E29\u67D4\u3002",
        "\u613F\u5B66\u4E1A\u7CBE\u8FDB\uFF0C\u4E0D\u8D1F\u6BCF\u4E00\u4EFD\u52AA\u529B\u3002",
        "\u613F\u5DE5\u4F5C\u987A\u9042\uFF0C\u597D\u4E8B\u6162\u6162\u53D1\u751F\u3002"
      ];
      Page({
        data: {
          top: 20,
          step: 0,
          stage: "source",
          isCover: true,
          startFrom: "",
          regionName: "",
          mode: "temple",
          deckTemples: [],
          favTemples: [],
          deckSource: "region",
          templeRegionName: "",
          regionBorrowed: false,
          progressText: "A MOMENT FOR YOUR WISH \xB7 01 / 07",
          title: TITLES[0],
          subtitle: SUBS[0],
          theme: {},
          // 第 0 步
          targetName: "\u81EA\u5DF1",
          // 第 1 步
          pathMode: "temple",
          temples: [],
          gods: [],
          templesForGod: [],
          activeDeckIndex: -1,
          activeDeckIndexForGod: -1,
          matter: "\u5E73\u5B89",
          categories: [],
          temple: null,
          templeGods: [],
          ruleText: "",
          godName: "",
          godImg: "",
          godWish: "",
          shrineImg: "",
          shrineFrame: "",
          plainArt: false,
          godIntro: "",
          // 第 2 步
          offerings: [],
          offeringKinds: [],
          meatBlocked: false,
          offeringFilter: "\u5168\u90E8",
          chosen: [],
          level: 1,
          chosenCount: 0,
          chosenItems: [],
          altarRows: [],
          chosenText: "",
          incenseOptions: [],
          incenseId: "",
          incenseName: "",
          incenseArt: "",
          incenseBurnArt: "",
          stepDots: [0, 1, 2, 3, 4, 5, 6],
          // 第 3 步：诚心一拜
          gestureImg: "/images/ui/shake.webp",
          bowing: false,
          shaking: false,
          bowDone: false,
          shakePercent: 0,
          bowTip: "",
          // 第 4 步：敬香
          incensing: false,
          incenseReady: false,
          burnerImg: "/images/ui/burner.webp",
          // 第 5 步：心愿
          relation: "",
          wish: "",
          templates: TEMPLATES,
          wishCount: 0,
          wishTying: false,
          wishTieOut: false,
          wishTieText: "",
          // 第 6 步：完成
          fortune: 0,
          growthName: "",
          orderCreated: false,
          summary: {},
          canContinue: false
        },
        onShow() {
          const map = this.templeRegionMap || {};
          const picked = this.data.temple;
          const pickedRegion = picked ? map[picked.name] : null;
          const theme = themeUtil.themeOf(pickedRegion || void 0);
          this.setData({
            theme,
            templeRegionName: (pickedRegion || this.region || {}).name || (this.data.theme || {}).name || "",
            regionBorrowed: !!(pickedRegion && this.region && pickedRegion.name !== this.region.name)
          });
          themeUtil.applyPageChrome(theme);
          this.syncPageChrome();
          try {
            wx.setStorageSync("bsgo_pray_day", util.dateKey(/* @__PURE__ */ new Date()));
          } catch (e) {
          }
          if (this.data.step === 3 && !this.data.bowDone && !this.data.incensing) {
            this.enterShake();
          }
        },
        onLoad(query) {
          const region = themeUtil.getRegion();
          const faiths = store.get("faiths") || [];
          const fortune = store.get("fortune");
          const growth = util.growthFor(fortune);
          const templeRegionMap = {};
          data.regions.forEach(function(r) {
            r.temples.forEach(function(t) {
              templeRegionMap[t.name] = r;
            });
          });
          this.templeRegionMap = templeRegionMap;
          const temples = themeUtil.templesFor(region, faiths).map(shapeTemple);
          const offerings = themeUtil.offeringsFor(region).map(function(o) {
            return {
              name: o.n,
              kind: o.k,
              lv: o.lv,
              desc: o.d,
              meat: o.meat,
              glyph: GLYPH[o.k] || "\u4F9B",
              art: offeringArt.art(o.n)
            };
          });
          this.allOfferings = offerings;
          this.region = region;
          const favTemples = this.buildFavTemples();
          const gods = this.buildGods("\u5E73\u5B89", temples);
          this.setData({
            top: (app.globalData.statusBarTop || 20) + 6,
            theme: themeUtil.themeOf(region),
            temples,
            favTemples,
            deckTemples: temples,
            deckSource: "region",
            startFrom: "",
            regionName: region ? region.name : "",
            isCover: true,
            categories: data.categories,
            gods,
            level: growth.level,
            fortune,
            growthName: growth.name,
            offerings: this.buildOfferings({ level: growth.level, temple: null }),
            offeringKinds: this.buildKinds(),
            meatHidden: this.meatInfo.hidden,
            meatNote: this.meatInfo.note,
            meatBlocked: this.meatInfo.blocked,
            chosenText: "",
            incenseOptions: incenseUtil.listFor(growth.level, "")
          });
          if (query && query.temple) {
            const name = decodeURIComponent(query.temple);
            let t = temples.filter(function(x) {
              return x.name === name;
            })[0];
            if (!t) {
              data.regions.forEach(function(r) {
                r.temples.forEach(function(x) {
                  if (!t && x.name === name) t = shapeTemple(x);
                });
              });
            }
            if (t) {
              this.pickTemple(t);
              if (query.god) {
                this.pickGod(decodeURIComponent(query.god));
              }
              const stage = query.god && this.data.godName ? "confirmed" : "gods";
              this.setData({ step: 1, stage });
              this.syncStep(1, stage);
            }
          }
        },
        // 收藏的寺观，按收藏顺序，可跨文化区
        buildFavTemples() {
          const favorites = store.get("favorites") || [];
          const map = this.templeRegionMap || {};
          const out = [];
          favorites.forEach(function(f) {
            const name = f && f.name ? f.name : f;
            if (!name || !map[name]) return;
            if (out.some(function(x) {
              return x.name === name;
            })) return;
            let raw = null;
            const r = map[name];
            r.temples.forEach(function(t) {
              if (t.name === name) raw = t;
            });
            if (!raw) return;
            const item = shapeTemple(raw);
            item.regionName = r.name;
            out.push(item);
          });
          return out;
        },
        // 切换寺观列表来源：本区 / 我的收藏
        switchDeckSource(e) {
          const source = e.currentTarget.dataset.source;
          if (source === this.data.deckSource) return;
          if (source === "fav" && !this.data.favTemples.length) {
            wx.showToast({ title: "\u8FD8\u6CA1\u6709\u6536\u85CF\u7684\u5BFA\u89C2", icon: "none" });
            return;
          }
          this.setData({
            deckSource: source,
            deckTemples: source === "fav" ? this.data.favTemples : this.data.temples,
            activeDeckIndex: -1
          });
        },
        // 拜拜流程内借用该寺所属文化区的配色，不改动全局文化区
        applyThemeForTemple(t) {
          const map = this.templeRegionMap || {};
          const r = t ? map[t.name] : null;
          const region = r || this.region;
          const borrowed = !!(r && this.region && r.name !== this.region.name);
          const theme = themeUtil.themeOf(region);
          this.setData({
            theme,
            templeRegionName: region.name,
            regionBorrowed: borrowed
          });
          if (this.syncPageChrome) this.syncPageChrome();
        },
        syncPageChrome() {
          const theme = this.data.theme || themeUtil.themeOf();
          const dark = this.data.step === 0 || this.data.step === 1 && (this.data.stage === "method" || this.data.stage === "source");
          if (wx.setNavigationBarColor) {
            try {
              wx.setNavigationBarColor({
                frontColor: dark ? "#ffffff" : "#000000",
                backgroundColor: dark ? theme.primaryDeep : theme.pageBg
              });
            } catch (e) {
            }
          }
          if (wx.setBackgroundColor) {
            try {
              wx.setBackgroundColor({
                backgroundColor: dark ? theme.primaryDeep : theme.pageBg,
                backgroundColorTop: dark ? theme.primaryDeep : theme.pageBg
              });
            } catch (e) {
            }
          }
        },
        buildGods(matter, temples) {
          const list = temples || this.data.temples || [];
          const names = [];
          list.forEach(function(t) {
            t.gods.forEach(function(g) {
              const ms = data.godMatters[g] || [];
              if (ms.indexOf(matter) >= 0 && names.indexOf(g) < 0) names.push(g);
            });
          });
          const fallback = names.length ? names : themeUtil.allGodsOf(list).slice(0, 4);
          return fallback.map(function(name) {
            const d = data.deities[name];
            return {
              name,
              img: deityArt.imgOf(name),
              intro: d ? d.intro : data.godInfo[name] || "\u627F\u8F7D\u4E00\u65B9\u6C11\u4FD7\u8BB0\u5FC6\uFF0C\u5BC4\u6258\u751F\u6D3B\u4E2D\u7684\u7F8E\u597D\u5FC3\u613F\u3002",
              matters: (data.godMatters[name] || []).slice(0, 2).join(" \xB7 "),
              wishText: wishTextOf(name)
            };
          });
        },
        chosenItems(list) {
          const all = this.allOfferings || [];
          return (list || []).map(function(name) {
            const o = all.filter(function(x) {
              return x.name === name;
            })[0];
            return {
              name,
              kind: o ? o.kind : "",
              art: offeringArt.art(name)
            };
          });
        },
        // 供桌固定每行 3 个：9 个供品正好 3×3
        altarRows(list) {
          const items = this.chosenItems(list);
          const rows = [];
          for (let i = 0; i < items.length; i += 3) {
            rows.push({ cls: ["front", "mid", "back"][rows.length] || "back", items: items.slice(i, i + 3) });
          }
          return rows;
        },
        buildKinds() {
          const blocked = this.meatInfo && this.meatInfo.blocked;
          return ["\u5168\u90E8"].concat(
            this.allOfferings.map(function(o) {
              return o.kind;
            }).filter(function(k, i, arr) {
              return arr.indexOf(k) === i && !(blocked && k === "\u8089\u98DF");
            }).sort(function(a, b) {
              const ia = KIND_ORDER.indexOf(a);
              const ib = KIND_ORDER.indexOf(b);
              return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
            })
          );
        },
        buildOfferings(patch) {
          const p = patch || {};
          const temple = p.temple !== void 0 ? p.temple : this.data.temple;
          const god = p.god !== void 0 ? p.god : this.data.godName;
          const level = p.level !== void 0 ? p.level : this.data.level;
          const filter = p.filter !== void 0 ? p.filter : this.data.offeringFilter;
          const chosen = p.chosen !== void 0 ? p.chosen : this.data.chosen;
          const blocked = temple ? meatReason(temple, god) : "";
          const list = [];
          let hidden = 0;
          this.allOfferings.forEach(function(o) {
            if (filter !== "\u5168\u90E8" && o.kind !== filter) return;
            if (o.meat && blocked) {
              hidden += 1;
              return;
            }
            const disallowed = o.meat && !temple;
            const locked = level < o.lv;
            list.push({
              name: o.name,
              kind: o.kind,
              desc: o.desc,
              glyph: o.glyph,
              art: o.art,
              lv: o.lv,
              disallowed,
              disallowReason: disallowed ? "\u9009\u62E9\u6C11\u4FD7\u5E99\u5B87\u540E\u53EF\u4F9B" : "",
              locked,
              selected: chosen.indexOf(o.name) >= 0
            });
          });
          this.meatInfo = {
            hidden,
            blocked: !!blocked,
            note: this.region && data.meatNotes && data.meatNotes[this.region] || ""
          };
          return list;
        },
        pickMatter(e) {
          const matter = e.currentTarget.dataset.matter;
          this.setData({
            matter,
            gods: this.buildGods(matter),
            activeDeckIndex: -1,
            activeDeckIndexForGod: -1
          });
        },
        syncStep(step, stage) {
          const isSource = step === 1 && stage === "source";
          const isMethod = step === 1 && stage === "method";
          const isConfirm = step === 1 && stage === "confirmed";
          const isFavList = step === 1 && stage === "list" && this.data.startFrom === "fav";
          const isCover = step === 0 || isSource || isMethod;
          const chosenIncense = incenseUtil.find(this.data.incenseId);
          if (this.data.step === 3 && step !== 3) this.stopShake();
          if (step === 3 && this.data.step !== 3) {
            this.syncStepArgs = null;
            setTimeout(() => {
              if (this.data.step === 3) this.enterShake();
            }, 60);
          }
          this.setData({
            step,
            stage: stage || this.data.stage,
            isCover,
            incensing: step === 4,
            incenseReady: false,
            incenseArt: chosenIncense ? chosenIncense.art : "",
            incenseBurnArt: chosenIncense ? chosenIncense.burn : "",
            progressText: step === 6 ? "YOUR WISH, WELL RECEIVED" : "A MOMENT FOR YOUR WISH \xB7 0" + (step + 1) + " / 07",
            title: isSource ? "\u8FD9\u4E00\u70B7\u9999\uFF0C\u4ECE\u54EA\u91CC\u8D77" : isFavList ? "\u6536\u85CF\u91CC\u7684\u5BFA\u89C2" : isMethod ? "\u9009\u62E9\u4F60\u7684\u7948\u613F\u8DEF\u5F84" : isConfirm ? "\u786E\u8BA4\u5BFA\u89C2\u53CA\u795E\u660E" : TITLES[step],
            subtitle: isSource ? "\u6536\u85CF\u8FC7\u7684\u5BFA\u89C2\u53EF\u76F4\u63A5\u62DC\uFF0C\u4E5F\u53EF\u4EE5\u5728\u672C\u6587\u5316\u533A\u91CC\u6162\u6162\u627E\u3002" : isFavList ? "\u6311\u4E00\u5904\u719F\u6089\u7684\uFF0C\u76F4\u63A5\u5F00\u59CB\u8FD9\u4E00\u70B7\u9999\u3002" : isMethod ? "\u4ECE\u4E00\u65B9\u5BFA\u89C2\u5F00\u59CB\uFF0C\u6216\u5FAA\u7740\u5FC3\u613F\u627E\u5230\u7942\u3002" : isConfirm ? "\u6838\u5BF9\u5BFA\u89C2\u4E0E\u795E\u660E\uFF0C\u518D\u4E3A\u7942\u5907\u4E00\u4EFD\u5FC3\u610F\u3002" : SUBS[step]
          });
          if (step === 4) this.startIncenseTimer();
          else this.clearIncenseTimer();
          this.syncPageChrome();
        },
        /* ---------- 第 0 步 ---------- */
        chooseTarget(e) {
          this.setData({ targetName: e.currentTarget.dataset.name });
        },
        toStep1() {
          this.setData({ stage: "source" });
          this.syncStep(1, "source");
        },
        /* ---------- 起点：收藏寺观 / 本区寺观 ---------- */
        pickSource(e) {
          const source = e.currentTarget.dataset.source;
          if (source === "fav" && !this.data.favTemples.length) {
            wx.showToast({ title: "\u8FD8\u6CA1\u6709\u6536\u85CF\u7684\u5BFA\u89C2", icon: "none" });
            return;
          }
          this.setData({
            startFrom: source,
            deckSource: source === "fav" ? "fav" : "region",
            deckTemples: source === "fav" ? this.data.favTemples : this.data.temples,
            activeDeckIndex: -1,
            activeDeckIndexForGod: -1
          });
        },
        confirmSource() {
          if (!this.data.startFrom) {
            wx.showToast({ title: "\u5148\u9009\u4E00\u5904\u8D77\u70B9", icon: "none" });
            return;
          }
          if (this.data.startFrom === "fav") {
            this.setData({
              stage: "list",
              mode: "temple",
              pathMode: "temple",
              deckSource: "fav",
              deckTemples: this.data.favTemples,
              activeDeckIndex: -1,
              activeDeckIndexForGod: -1
            });
            this.syncStep(1, "list");
            return;
          }
          this.setData({ stage: "method" });
          this.syncStep(1, "method");
        },
        /* ---------- 第 1 步 ---------- */
        choosePath(e) {
          const mode = e.currentTarget.dataset.mode;
          this.setData({ pathMode: mode, mode });
        },
        confirmPath() {
          if (!this.data.pathMode) {
            wx.showToast({ title: "\u5148\u9009\u4E00\u6761\u7948\u613F\u8DEF\u5F84", icon: "none" });
            return;
          }
          this.setData({
            stage: "list",
            mode: this.data.pathMode,
            activeDeckIndex: -1,
            activeDeckIndexForGod: -1
          });
          this.syncPageChrome();
        },
        closeDeckCard() {
          this.setData({ activeDeckIndex: -1, activeDeckIndexForGod: -1 });
        },
        noop() {
        },
        tapTempleCard(e) {
          const index = Number(e.currentTarget.dataset.index);
          if (this.data.activeDeckIndex === index) {
            this.pickTempleByEvent(e);
            return;
          }
          this.setData({ activeDeckIndex: index });
        },
        pickTempleByEvent(e) {
          const name = e.currentTarget.dataset.name;
          const list = this.data.deckTemples && this.data.deckTemples.length ? this.data.deckTemples : this.data.temples;
          const t = list.filter(function(x) {
            return x.name === name;
          })[0];
          if (t) this.pickTemple(t);
        },
        pickTemple(t) {
          const all = this.allOfferings;
          const chosen = this.data.chosen.filter((name) => {
            const o = all.filter((x) => x.name === name)[0];
            if (!o || !o.meat) return true;
            return !meatReason(t, this.data.godName);
          });
          const list = this.buildOfferings({ temple: t, chosen });
          const blocked = this.meatInfo.blocked;
          this.setData({
            temple: t,
            templeGods: t.gods.map(function(g) {
              const d = data.deities[g];
              return {
                name: g,
                img: deityArt.imgOf(g, t.name),
                intro: d ? d.intro : data.godInfo[g] || "\u627F\u8F7D\u4E00\u65B9\u6C11\u4FD7\u8BB0\u5FC6\u3002",
                matters: (data.godMatters[g] || []).slice(0, 2).join(" \xB7 "),
                wishText: wishTextOf(g)
              };
            }),
            ruleText: meatReason(t, this.data.godName) ? meatReason(t, this.data.godName) + "\uFF1B\u672C\u6B21\u53EA\u5907\u82B1\u679C\u8336\u70B9\u7B49\u6E05\u4F9B\u3002" : "\u53EF\u6309\u672C\u5E99\u5F53\u5730\u6C11\u4FD7\u5907\u4E09\u7272\u8364\u4F9B\u3002",
            chosen,
            chosenCount: chosen.length,
            chosenItems: this.chosenItems(chosen),
            altarRows: this.altarRows(chosen),
            chosenText: chosen.join(" \xB7 "),
            offerings: list,
            offeringKinds: this.buildKinds(),
            offeringFilter: blocked ? "\u5168\u90E8" : this.data.offeringFilter,
            meatHidden: this.meatInfo.hidden,
            meatNote: this.meatInfo.note,
            meatBlocked: blocked,
            activeDeckIndex: -1,
            activeDeckIndexForGod: -1,
            stage: "gods"
          });
          this.applyThemeForTemple(t);
        },
        pickGodByEvent(e) {
          this.pickGod(e.currentTarget.dataset.name);
        },
        pickGod(name) {
          const d = data.deities[name];
          const all = this.allOfferings;
          const chosen = this.data.chosen.filter((n) => {
            const o = all.filter((x) => x.name === n)[0];
            if (!o || !o.meat) return true;
            return !meatReason(this.data.temple, name);
          });
          const list = this.buildOfferings({ god: name, chosen });
          const templeName = this.data.temple ? this.data.temple.name : "";
          const ownArt = deityArt.hasTempleArt(name, templeName);
          this.setData({
            godName: name,
            godImg: deityArt.imgOf(name, templeName),
            godWish: wishTextOf(name),
            // 寺观专属插图只出素像，不再叠神龛
            plainArt: ownArt,
            shrineImg: ownArt ? "" : shrineArt.forDeity(name),
            shrineFrame: ownArt ? "" : shrineArt.frameFor(name),
            godIntro: d ? d.intro : data.godInfo[name] || "\u627F\u8F7D\u4E00\u65B9\u6C11\u4FD7\u8BB0\u5FC6\u3002",
            title: this.data.mode === "matter" ? TITLES[1] : "\u786E\u8BA4\u5BFA\u89C2\u53CA\u795E\u660E",
            subtitle: this.data.mode === "matter" ? SUBS[1] : "\u6838\u5BF9\u5BFA\u89C2\u4E0E\u795E\u660E\uFF0C\u518D\u4E3A\u7942\u5907\u4E00\u4EFD\u5FC3\u610F\u3002",
            chosen,
            chosenCount: chosen.length,
            chosenItems: this.chosenItems(chosen),
            altarRows: this.altarRows(chosen),
            chosenText: chosen.join(" \xB7 "),
            offerings: list,
            offeringKinds: this.buildKinds(),
            offeringFilter: this.meatInfo.blocked ? "\u5168\u90E8" : this.data.offeringFilter,
            meatHidden: this.meatInfo.hidden,
            meatNote: this.meatInfo.note,
            meatBlocked: this.meatInfo.blocked
          });
          if (this.data.mode === "matter") {
            const temples = this.data.temples.filter(function(t) {
              return t.gods.indexOf(name) >= 0;
            });
            this.setData({ templesForGod: temples, stage: "templesForGod" });
          } else {
            this.setData({ stage: "confirmed" });
          }
        },
        tapTempleForGodCard(e) {
          const index = Number(e.currentTarget.dataset.index);
          if (this.data.activeDeckIndexForGod === index) {
            this.pickTempleForGod(e);
            return;
          }
          this.setData({ activeDeckIndexForGod: index });
        },
        pickTempleForGod(e) {
          const name = e.currentTarget.dataset.name;
          const t = this.data.temples.filter(function(x) {
            return x.name === name;
          })[0];
          if (!t) return;
          const all = this.allOfferings;
          const chosen = this.data.chosen.filter((n) => {
            const o = all.filter((x) => x.name === n)[0];
            if (!o || !o.meat) return true;
            return !meatReason(t, this.data.godName);
          });
          const list = this.buildOfferings({ temple: t, chosen });
          const blocked = this.meatInfo.blocked;
          this.setData({
            temple: t,
            templeGods: t.gods.map(function(g) {
              const d = data.deities[g];
              return {
                name: g,
                img: deityArt.imgOf(g, t.name),
                intro: d ? d.intro : data.godInfo[g] || "\u627F\u8F7D\u4E00\u65B9\u6C11\u4FD7\u8BB0\u5FC6\u3002",
                matters: (data.godMatters[g] || []).slice(0, 2).join(" \xB7 "),
                wishText: wishTextOf(g)
              };
            }),
            ruleText: meatReason(t, this.data.godName) ? meatReason(t, this.data.godName) + "\uFF1B\u672C\u6B21\u53EA\u5907\u82B1\u679C\u8336\u70B9\u7B49\u6E05\u4F9B\u3002" : "\u53EF\u6309\u672C\u5E99\u5F53\u5730\u6C11\u4FD7\u5907\u4E09\u7272\u8364\u4F9B\u3002",
            chosen,
            chosenCount: chosen.length,
            chosenItems: this.chosenItems(chosen),
            altarRows: this.altarRows(chosen),
            chosenText: chosen.join(" \xB7 "),
            offerings: list,
            offeringKinds: this.buildKinds(),
            offeringFilter: blocked ? "\u5168\u90E8" : this.data.offeringFilter,
            meatHidden: this.meatInfo.hidden,
            meatNote: this.meatInfo.note,
            meatBlocked: blocked,
            title: "\u786E\u8BA4\u5BFA\u89C2\u53CA\u795E\u660E",
            subtitle: "\u6838\u5BF9\u5BFA\u89C2\u4E0E\u795E\u660E\uFF0C\u518D\u4E3A\u7942\u5907\u4E00\u4EFD\u5FC3\u610F\u3002",
            activeDeckIndex: -1,
            activeDeckIndexForGod: -1,
            stage: "confirmed"
          });
        },
        changePath() {
          this.setData({
            stage: "method",
            activeDeckIndex: -1,
            activeDeckIndexForGod: -1,
            title: "\u9009\u62E9\u4F60\u7684\u7948\u613F\u8DEF\u5F84",
            subtitle: "\u4ECE\u4E00\u65B9\u5BFA\u89C2\u5F00\u59CB\uFF0C\u6216\u5FAA\u7740\u5FC3\u613F\u627E\u5230\u7942\u3002"
          });
        },
        changeSelection() {
          this.setData({
            stage: this.data.mode === "temple" ? "gods" : "templesForGod",
            title: TITLES[1],
            subtitle: SUBS[1]
          });
        },
        toStep2() {
          this.syncStep(2, "confirmed");
        },
        /* ---------- 第 2 步 ---------- */
        pickOffering(e) {
          const name = e.currentTarget.dataset.name;
          const item = this.data.offerings.filter(function(o) {
            return o.name === name;
          })[0];
          if (!item || item.locked || item.disallowed) return;
          let chosen = this.data.chosen.slice(0);
          const idx = chosen.indexOf(name);
          if (idx >= 0) {
            chosen.splice(idx, 1);
          } else {
            if (chosen.length >= 9) {
              wx.showToast({ title: "\u5FC3\u610F\u5DF2\u6EE1\uFF0C\u6700\u591A\u9009\u62E9\u4E5D\u4EFD\u4F9B\u54C1", icon: "none" });
              return;
            }
            chosen.push(name);
          }
          this.setData({
            chosen,
            chosenCount: chosen.length,
            chosenItems: this.chosenItems(chosen),
            altarRows: this.altarRows(chosen),
            chosenText: chosen.join(" \xB7 "),
            offerings: this.buildOfferings({ chosen }),
            meatHidden: this.meatInfo.hidden,
            meatNote: this.meatInfo.note,
            meatBlocked: this.meatInfo.blocked
          });
        },
        pickIncense(e) {
          const id = e.currentTarget.dataset.id;
          const item = incenseUtil.find(id);
          if (!item) return;
          if (this.data.level < item.lv) {
            wx.showToast({ title: "\u798F\u6811 Lv." + item.lv + " \u89E3\u9501\u8FD9\u70B7\u9999", icon: "none" });
            return;
          }
          this.setData({
            incenseId: item.id,
            incenseName: item.name,
            incenseArt: item.art,
            incenseBurnArt: item.burn,
            incenseOptions: incenseUtil.listFor(this.data.level, item.id)
          });
        },
        filterOffering(e) {
          const kind = e.currentTarget.dataset.kind;
          this.setData({
            offeringFilter: kind,
            offerings: this.buildOfferings({ filter: kind }),
            meatHidden: this.meatInfo.hidden,
            meatNote: this.meatInfo.note,
            meatBlocked: this.meatInfo.blocked
          });
        },
        toStep3() {
          if (!this.data.chosen.length) {
            wx.showToast({ title: "\u81F3\u5C11\u9009\u4E00\u4EFD\u5FC3\u610F", icon: "none" });
            return;
          }
          if (!this.data.incenseId) {
            wx.showToast({ title: "\u518D\u9009\u4E00\u70B7\u9999\uFF0C\u5FC3\u610F\u624D\u7B97\u5907\u9F50", icon: "none" });
            return;
          }
          this.syncStep(3, "confirmed");
        },
        /* ---------- 第 3 步：双手合十包住手机，摇一摇 ---------- */
        enterShake() {
          this.shakeDone = false;
          this.shakeAccum = 0;
          this.lastAcc = null;
          this.lastAccAt = 0;
          this.lastPaint = 0;
          this.idleFor = 0;
          this.gRef = 0;
          this.setData({
            shaking: false,
            bowDone: false,
            incensing: false,
            bowing: false,
            shakePercent: 0,
            bowTip: ""
          });
          if (!wx.startAccelerometer || !wx.onAccelerometerChange) return;
          try {
            wx.startAccelerometer({ interval: "ui" });
          } catch (e) {
            return;
          }
          this.accHandler = (res) => this.onAccel(res);
          wx.onAccelerometerChange(this.accHandler);
        },
        stopShake() {
          if (this.accHandler && wx.offAccelerometerChange) {
            try {
              wx.offAccelerometerChange(this.accHandler);
            } catch (e) {
            }
          }
          this.accHandler = null;
          if (wx.stopAccelerometer) {
            try {
              wx.stopAccelerometer();
            } catch (e) {
            }
          }
          if (this.timerBow) {
            clearTimeout(this.timerBow);
            this.timerBow = null;
          }
        },
        onAccel(res) {
          if (this.shakeDone || this.data.step !== 3) return;
          const now = Date.now();
          const prev = this.lastAcc;
          this.lastAcc = res;
          if (!prev) {
            this.lastAccAt = now;
            return;
          }
          const dt = Math.min(0.12, Math.max(0.016, (now - this.lastAccAt) / 1e3));
          this.lastAccAt = now;
          const dx = res.x - prev.x;
          const dy = res.y - prev.y;
          const dz = res.z - prev.z;
          const mag = Math.sqrt(dx * dx + dy * dy + dz * dz);
          const norm = Math.sqrt(res.x * res.x + res.y * res.y + res.z * res.z);
          if (!this.gRef) this.gRef = Math.max(1, norm);
          else if (mag <= 0.3 * this.gRef) this.gRef = this.gRef * 0.85 + norm * 0.15;
          const thr = Math.max(0.18, 0.22 * this.gRef);
          if (mag > thr) {
            this.shakeAccum += dt;
            this.idleFor = 0;
          } else {
            this.idleFor += dt;
            if (this.idleFor > 0.35 && this.shakeAccum > 0) {
              this.shakeAccum = 0;
              this.lastPaint = now;
              this.setData({
                shaking: false,
                shakePercent: 0,
                bowTip: ""
              });
            }
          }
          const pct = Math.min(100, Math.round(this.shakeAccum / 3 * 100));
          if (now - this.lastPaint > 90 || pct >= 100) {
            this.lastPaint = now;
            const remain = Math.max(1, Math.ceil(3 - this.shakeAccum));
            this.setData({
              shaking: pct > 0 && pct < 100,
              shakePercent: pct,
              bowTip: this.shakeAccum > 0.25 ? "\u518D\u6447 " + remain + " \u79D2" : ""
            });
          }
          if (this.shakeAccum >= 3) this.finishBow();
        },
        finishBow() {
          if (this.shakeDone) return;
          this.shakeDone = true;
          this.stopShake();
          this.setData({
            shaking: false,
            bowDone: true,
            bowing: true,
            shakePercent: 100,
            bowTip: "\u793C\u6210\uFF0C\u9999\u706B\u5C06\u8D77"
          });
          this.playBowFeedback();
          this.timerBow = setTimeout(() => {
            this.timerBow = null;
            this.setData({ bowing: false });
            this.syncStep(4, "confirmed");
          }, 1250);
        },
        // 不方便合掌时，点一下也会播放一拜动画，再进入敬香
        tapBowFallback() {
          if (this.shakeDone) return;
          this.shakeDone = true;
          this.stopShake();
          this.setData({
            shaking: false,
            bowDone: true,
            bowing: true,
            shakePercent: 100,
            bowTip: "\u5DF2\u4E3A\u60A8\u5B8C\u6210\u8FD9\u4E00\u62DC"
          });
          this.playBowFeedback();
          this.timerBow = setTimeout(() => {
            this.timerBow = null;
            this.setData({ bowing: false });
            this.syncStep(4, "confirmed");
          }, 1500);
        },
        playBowFeedback() {
          try {
            wx.vibrateShort({ type: "heavy" });
            setTimeout(function() {
              try {
                wx.vibrateShort({ type: "medium" });
              } catch (e) {
              }
            }, 150);
          } catch (e) {
          }
          try {
            sfx.play("bell");
          } catch (e) {
          }
        },
        startIncenseTimer() {
          this.clearIncenseTimer();
          this.timerIncense = setTimeout(() => {
            this.timerIncense = null;
            if (this.data.step !== 4) return;
            this.setData({ incenseReady: true });
          }, 5e3);
        },
        clearIncenseTimer() {
          if (this.timerIncense) {
            clearTimeout(this.timerIncense);
            this.timerIncense = null;
          }
        },
        incenseNext() {
          if (this.data.step !== 4 || !this.data.incenseReady) return;
          this.clearIncenseTimer();
          this.syncStep(5, "confirmed");
        },
        /* ---------- 第 4 步 ---------- */
        onRelation(e) {
          this.setData({ relation: e.detail.value.slice(0, 20) });
          this.checkCanContinue();
        },
        onWish(e) {
          const v = e.detail.value.slice(0, 200);
          this.setData({ wish: v, wishCount: v.length });
          this.checkCanContinue();
        },
        useTemplate(e) {
          const v = e.currentTarget.dataset.text;
          this.setData({ wish: v, wishCount: v.length });
          this.checkCanContinue();
        },
        checkCanContinue() {
          const wish = (this.data.wish || "").trim();
          const needRelation = this.data.targetName === "\u4EB2\u53CB";
          const ok = !!wish && (!needRelation || !!(this.data.relation || "").trim());
          if (ok !== this.data.canContinue) this.setData({ canContinue: ok });
        },
        toFinish() {
          if (this.data.wishTying) return;
          if (!this.data.wish.trim()) {
            wx.showToast({ title: "\u5199\u4E0B\u5FC3\u613F\uFF0C\u518D\u7EE7\u7EED", icon: "none" });
            return;
          }
          if (this.data.targetName === "\u4EB2\u53CB" && !this.data.relation.trim()) {
            wx.showToast({ title: "\u5199\u4E0B\u8981\u795D\u798F\u7684\u4EBA", icon: "none" });
            return;
          }
          this.beginWishTie();
        },
        beginWishTie() {
          if (this.wishTyingLock || this.data.wishTying) return;
          this.wishTyingLock = true;
          this.clearWishTie();
          const rawWish = (this.data.wish || "").trim();
          const wishTieText = rawWish.length > 42 ? rawWish.slice(0, 42) + "\u2026" : rawWish;
          this.setData({ wishTying: true, wishTieOut: false, wishTieText });
          try {
            wx.vibrateShort({ type: "light" });
          } catch (e) {
          }
          this.wishTieTimer = setTimeout(() => {
            this.finish(true);
            this.setData({ wishTieOut: true });
            this.wishTieOutTimer = setTimeout(() => {
              this.setData({ wishTying: false, wishTieOut: false });
            }, 380);
          }, 3650);
        },
        clearWishTie() {
          if (this.wishTieTimer) {
            clearTimeout(this.wishTieTimer);
            this.wishTieTimer = null;
          }
          if (this.wishTieOutTimer) {
            clearTimeout(this.wishTieOutTimer);
            this.wishTieOutTimer = null;
          }
        },
        /* ---------- 完成 ---------- */
        finish(keepOverlay) {
          this.clearWishTie();
          this.wishTyingLock = false;
          const region = this.region;
          const now = /* @__PURE__ */ new Date();
          const fortune = store.get("fortune") + 30;
          store.set("fortune", fortune);
          const records = store.get("fortuneRecords") || [];
          records.unshift({
            id: Date.now(),
            reason: "\u5B8C\u6210\u7948\u798F",
            amount: 30,
            date: util.dateKey(now),
            time: util.timeLabel(now)
          });
          store.set("fortuneRecords", records);
          const blessing = {
            id: Date.now(),
            deity: this.data.godName,
            deityImg: this.data.godImg,
            temple: this.data.temple ? this.data.temple.name : "",
            region: region.name,
            target: this.data.targetName,
            relation: this.data.relation,
            wish: this.data.wish,
            matter: this.data.matter,
            offerings: this.data.chosen,
            incense: this.data.incenseName,
            incenseId: this.data.incenseId,
            time: now.getFullYear() + "-" + util.pad(now.getMonth() + 1) + "-" + util.pad(now.getDate()) + " " + util.timeLabel(now)
          };
          const list = store.get("blessings") || [];
          list.unshift(blessing);
          store.set("blessings", list.slice(0, 80));
          const growth = util.growthFor(fortune);
          const summary = Object.assign({}, blessing, {
            offeringsText: (blessing.offerings || []).join(" \xB7 "),
            incenseText: blessing.incense || ""
          });
          this.setData({
            fortune,
            growthName: growth.name,
            level: growth.level,
            summary,
            incensing: false,
            wishTying: !!keepOverlay,
            wishTieOut: false,
            step: 6,
            progressText: "YOUR WISH, WELL RECEIVED",
            title: TITLES[6],
            subtitle: SUBS[6],
            stage: "confirmed"
          }, function() {
            try {
              wx.pageScrollTo({ scrollTop: 0, duration: 0 });
            } catch (e) {
            }
          });
        },
        goProxy() {
          const s = this.data.summary || {};
          wx.navigateTo({
            url: "/pkgProxy/pages/proxy/proxy?temple=" + encodeURIComponent(s.temple || "") + "&god=" + encodeURIComponent(s.deity || this.data.godName || "") + "&img=" + encodeURIComponent(this.data.godImg || "")
          });
        },
        finishAll() {
          wx.switchTab({ url: "/pages/home/home" });
        },
        goHistory() {
          wx.navigateTo({ url: "/pkgRegion/pages/history/history" });
        },
        prevStep() {
          const step = this.data.step;
          if (this.data.bowing || this.data.incensing) {
            wx.showToast({ title: "\u4EEA\u5F0F\u6B63\u5728\u8FDB\u884C", icon: "none" });
            return;
          }
          if (step === 0) {
            wx.navigateBack();
            return;
          }
          if (step === 1) {
            if (this.data.stage === "source") {
              this.syncStep(0, "confirmed");
              return;
            }
            if (this.data.stage === "method") {
              this.setData({ stage: "source" });
              this.syncStep(1, "source");
              return;
            }
            if (this.data.stage === "list" && this.data.startFrom === "fav") {
              this.setData({ stage: "source" });
              this.syncStep(1, "source");
              return;
            }
            this.setData({ stage: "method" });
            this.syncStep(1, "method");
            return;
          }
          this.syncStep(step - 1, this.data.stage);
        },
        onHide() {
          if (this.data.bowing || this.data.incensing) return;
          this.stopShake();
        },
        onUnload() {
          this.stopShake();
          this.clearIncenseTimer();
          this.clearWishTie();
        },
        onShareAppMessage() {
          return { title: "\u4E00\u70B7\u5FC3\u9999\uFF0C\u613F\u4F60\u5982\u610F \xB7 \u62DC\u795EGO", path: "/pages/home/home" };
        }
      });
    }
  });

  // ../拜神GO小程序原型11.19/pkgFlow/utils/temple-profile.js
  var require_temple_profile = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/pkgFlow/utils/temple-profile.js"(exports, module) {
      var TEMPLE_INFO = require_temple_info();
      var TYPE_PRESENT = {
        "\u4F5B\u6559\u5BFA\u9662": "\u73B0\u4E3A\u4F4D\u4E8E{place}\u7684\u5F00\u653E\u4F5B\u6559\u5BFA\u9662\uFF0C\u65E5\u5E38\u793C\u4F5B\u3001\u9999\u5BA2\u53C2\u8BBF\u4E0E\u6CD5\u4F1A\u6D3B\u52A8\u5EF6\u7EED\uFF1B\u5F00\u653E\u65F6\u6BB5\u4E0E\u6CD5\u4F1A\u5B89\u6392\u4EE5\u5BFA\u9662\u5BA2\u5802\u516C\u544A\u4E3A\u51C6\u3002",
        "\u9053\u6559\u5BAB\u89C2": "\u73B0\u4E3A\u4F4D\u4E8E{place}\u7684\u5F00\u653E\u9053\u6559\u5BAB\u89C2\uFF0C\u65E5\u5E38\u53C2\u8BBF\u3001\u8BF5\u7ECF\u4E0E\u8282\u5E86\u79D1\u4EEA\u5EF6\u7EED\uFF1B\u5F00\u653E\u65F6\u6BB5\u4E0E\u79D1\u4EEA\u5B89\u6392\u4EE5\u5BAB\u89C2\u516C\u544A\u4E3A\u51C6\u3002",
        "\u6C11\u4FD7\u5E99\u5B87": "\u73B0\u4E3A\u4F4D\u4E8E{place}\u7684\u5F00\u653E\u6C11\u4FD7\u5E99\u5B87\uFF0C\u65E5\u5E38\u9999\u706B\u4E0E\u793E\u533A\u796D\u7940\u5EF6\u7EED\uFF1B\u5E99\u4F1A\u3001\u6E38\u795E\u4E0E\u5F00\u653E\u5B89\u6392\u4EE5\u7406\u4E8B\u4F1A\u516C\u544A\u4E3A\u51C6\u3002"
      };
      var GOD_FESTIVALS = {
        "\u91CA\u8FE6\u725F\u5C3C\u4F5B": { when: "\u4E0B\u4E00\u5C4A \xB7 \u519C\u5386\u56DB\u6708\u521D\u516B", title: "\u4F5B\u8BDE\u6D74\u4F5B \xB7 \u7948\u798F\u6CD5\u4F1A" },
        "\u89C2\u97F3\u83E9\u8428": { when: "\u4E0B\u4E00\u5C4A \xB7 \u519C\u5386\u4E8C\u6708\u5341\u4E5D", title: "\u89C2\u97F3\u8BDE \xB7 \u6148\u60B2\u7948\u798F" },
        "\u963F\u5F25\u9640\u4F5B": { when: "\u4E0B\u4E00\u5C4A \xB7 \u519C\u5386\u5341\u4E00\u6708\u5341\u4E03", title: "\u5F25\u9640\u8BDE \xB7 \u5FF5\u4F5B\u7948\u798F" },
        "\u836F\u5E08\u4F5B": { when: "\u4E0B\u4E00\u5C4A \xB7 \u519C\u5386\u4E5D\u6708\u4E09\u5341", title: "\u836F\u5E08\u8BDE \xB7 \u5065\u5EB7\u7948\u798F" },
        "\u5F25\u52D2\u4F5B": { when: "\u4E0B\u4E00\u5C4A \xB7 \u519C\u5386\u6B63\u6708\u521D\u4E00", title: "\u5F25\u52D2\u8BDE \xB7 \u6B22\u559C\u7EB3\u798F" },
        "\u6587\u6B8A\u83E9\u8428": { when: "\u4E0B\u4E00\u5C4A \xB7 \u519C\u5386\u56DB\u6708\u521D\u56DB", title: "\u6587\u6B8A\u8BDE \xB7 \u5B66\u4E1A\u7948\u798F" },
        "\u666E\u8D24\u83E9\u8428": { when: "\u4E0B\u4E00\u5C4A \xB7 \u519C\u5386\u4E8C\u6708\u5EFF\u4E00", title: "\u666E\u8D24\u8BDE \xB7 \u884C\u613F\u7948\u798F" },
        "\u5730\u85CF\u83E9\u8428": { when: "\u4E0B\u4E00\u5C4A \xB7 \u519C\u5386\u4E03\u6708\u4E09\u5341", title: "\u5730\u85CF\u8BDE \xB7 \u5E73\u5B89\u7948\u798F" },
        "\u592A\u4E0A\u8001\u541B": { when: "\u4E0B\u4E00\u5C4A \xB7 \u519C\u5386\u4E8C\u6708\u5341\u4E94", title: "\u8001\u541B\u8BDE \xB7 \u8BF5\u7ECF\u7948\u798F" },
        "\u7389\u7687\u5927\u5E1D": { when: "\u4E0B\u4E00\u5C4A \xB7 \u519C\u5386\u6B63\u6708\u521D\u4E5D", title: "\u7389\u7687\u8BDE \xB7 \u65B0\u6625\u7EB3\u798F" },
        "\u771F\u6B66\u5927\u5E1D": { when: "\u4E0B\u4E00\u5C4A \xB7 \u519C\u5386\u4E09\u6708\u521D\u4E09", title: "\u771F\u6B66\u8BDE \xB7 \u5E73\u5B89\u7948\u798F" },
        "\u6587\u660C\u5E1D\u541B": { when: "\u4E0B\u4E00\u5C4A \xB7 \u519C\u5386\u4E8C\u6708\u521D\u4E09", title: "\u6587\u660C\u8BDE \xB7 \u5B66\u4E1A\u7948\u798F" },
        "\u5415\u6D1E\u5BBE": { when: "\u4E0B\u4E00\u5C4A \xB7 \u519C\u5386\u56DB\u6708\u5341\u56DB", title: "\u5415\u7956\u8BDE \xB7 \u6D4E\u4E16\u7948\u798F" },
        "\u4E18\u5904\u673A": { when: "\u4E0B\u4E00\u5C4A \xB7 \u519C\u5386\u6B63\u6708\u5341\u4E5D", title: "\u957F\u6625\u771F\u4EBA\u8BDE \xB7 \u5E73\u5B89\u7948\u798F" },
        "\u8D22\u795E\u7237": { when: "\u4E0B\u4E00\u5C4A \xB7 \u519C\u5386\u6B63\u6708\u521D\u4E94", title: "\u8FCE\u8D22\u795E \xB7 \u5F00\u5E02\u7EB3\u798F" },
        "\u5173\u5723\u5E1D\u541B": { when: "\u4E0B\u4E00\u5C4A \xB7 \u519C\u5386\u516D\u6708\u5EFF\u56DB", title: "\u5173\u5E1D\u8BDE \xB7 \u5FE0\u4E49\u7948\u798F" },
        "\u5988\u7956": { when: "\u4E0B\u4E00\u5C4A \xB7 \u519C\u5386\u4E09\u6708\u5EFF\u4E09", title: "\u5988\u7956\u8BDE \xB7 \u6D77\u4E0A\u5E73\u5B89" },
        "\u57CE\u968D\u7237": { when: "\u4E0B\u4E00\u5C4A \xB7 \u519C\u5386\u4E94\u6708\u5341\u4E00", title: "\u57CE\u968D\u8BDE \xB7 \u62A4\u57CE\u7948\u798F" },
        "\u571F\u5730\u516C": { when: "\u4E0B\u4E00\u5C4A \xB7 \u519C\u5386\u4E8C\u6708\u521D\u4E8C", title: "\u571F\u5730\u516C\u8BDE \xB7 \u5BB6\u5B85\u5E73\u5B89" },
        "\u4FDD\u751F\u5927\u5E1D": { when: "\u4E0B\u4E00\u5C4A \xB7 \u519C\u5386\u4E09\u6708\u5341\u4E94", title: "\u4FDD\u751F\u5927\u5E1D\u8BDE \xB7 \u5065\u5EB7\u7948\u798F" },
        "\u4E09\u5C71\u56FD\u738B": { when: "\u4E0B\u4E00\u5C4A \xB7 \u519C\u5386\u4E8C\u6708\u5EFF\u4E94", title: "\u4E09\u5C71\u56FD\u738B\u8BDE \xB7 \u5408\u5883\u5E73\u5B89" }
      };
      function shortPlace(place) {
        if (!place) return "\u5F53\u5730";
        const parts = String(place).split(" \xB7 ");
        return parts.join("") || place;
      }
      function splitStory(text, desc) {
        const raw = String(text || desc || "").trim();
        if (!raw) {
          return {
            origin: "\u5BFA\u89C2\u521B\u5EFA\u5E74\u4EE3\u4E0E\u6CBF\u9769\uFF0C\u4EE5\u73B0\u5B58\u7891\u523B\u4E0E\u5730\u65B9\u5FD7\u8BB0\u8F7D\u4E3A\u51C6\u3002",
            standing: "\u5728\u5730\u65B9\u4FE1\u4EF0\u4E0E\u793E\u533A\u8BB0\u5FC6\u4E2D\u5EF6\u7EED\u81F3\u4ECA\u3002"
          };
        }
        const idx = raw.indexOf("\uFF0C");
        if (idx < 0) {
          return { origin: raw, standing: "\u5728\u5730\u65B9\u4FE1\u4EF0\u4E0E\u793E\u533A\u8BB0\u5FC6\u4E2D\u5EF6\u7EED\u81F3\u4ECA\u3002" };
        }
        return {
          origin: raw.slice(0, idx) + "\u3002",
          standing: raw.slice(idx + 1)
        };
      }
      function presentOf(temple) {
        const tpl = TYPE_PRESENT[temple.type] || TYPE_PRESENT["\u6C11\u4FD7\u5E99\u5B87"];
        return tpl.replace("{place}", shortPlace(temple.place));
      }
      function eventsOf(temple) {
        const buddhist = temple.type === "\u4F5B\u6559\u5BFA\u9662";
        const tao = temple.type === "\u9053\u6559\u5BAB\u89C2";
        const events = [];
        if (buddhist) {
          events.push({
            phase: "\u5F53\u4E0B",
            when: "\u6BCF\u65E5\u5F00\u653E",
            title: "\u5C71\u95E8\u5F00\u653E \xB7 \u65E5\u5E38\u793C\u4F5B",
            note: "\u6BBF\u5185\u53EF\u968F\u559C\u4E0A\u9999\u3001\u793C\u4F5B\uFF1B\u5BA2\u5802\u53EF\u54A8\u8BE2\u8BB2\u89E3\u3001\u6CD5\u4F1A\u4E0E\u7D20\u658B\u5B89\u6392\u3002"
          });
          events.push({
            phase: "\u5F53\u4E0B",
            when: "\u519C\u5386\u521D\u4E00\u3001\u5341\u4E94",
            title: "\u6714\u671B\u4E0A\u9999 \xB7 \u968F\u559C\u8BF5\u7ECF",
            note: "\u9999\u5BA2\u8F83\u591A\uFF0C\u8BF7\u6309\u73B0\u573A\u5F15\u5BFC\u4F9D\u6B21\u8FDB\u6BBF\uFF0C\u4FDD\u6301\u8F7B\u58F0\u6162\u6B65\u3002"
          });
        } else if (tao) {
          events.push({
            phase: "\u5F53\u4E0B",
            when: "\u6BCF\u65E5\u5F00\u653E",
            title: "\u5BAB\u89C2\u5F00\u653E \xB7 \u65E5\u5E38\u53C2\u8BBF",
            note: "\u6BBF\u5185\u53EF\u968F\u559C\u656C\u9999\uFF1B\u79D1\u4EEA\u3001\u89E3\u7B7E\u4E0E\u8BB2\u89E3\u5B89\u6392\u4EE5\u5BAB\u89C2\u516C\u544A\u4E3A\u51C6\u3002"
          });
          events.push({
            phase: "\u5F53\u4E0B",
            when: "\u519C\u5386\u521D\u4E00\u3001\u5341\u4E94",
            title: "\u6714\u671B\u8BF5\u7ECF \xB7 \u7948\u798F\u79D1\u4EEA",
            note: "\u9022\u6714\u671B\u65E5\u8BF5\u7ECF\u7948\u798F\uFF0C\u53C2\u4E0E\u65B9\u5F0F\u4E0E\u65F6\u6BB5\u8BF7\u54A8\u8BE2\u73B0\u573A\u9053\u957F\u3002"
          });
        } else {
          events.push({
            phase: "\u5F53\u4E0B",
            when: "\u6BCF\u65E5\u5F00\u653E",
            title: "\u5E99\u95E8\u5F00\u653E \xB7 \u65E5\u5E38\u9999\u706B",
            note: "\u5468\u8FB9\u5C45\u6C11\u65E5\u5E38\u53C2\u62DC\uFF0C\u9999\u6848\u3001\u7B7E\u7B52\u4E0E\u796D\u54C1\u6309\u5E99\u5185\u60EF\u4F8B\u4F7F\u7528\u3002"
          });
          events.push({
            phase: "\u5F53\u4E0B",
            when: "\u519C\u5386\u521D\u4E00\u3001\u5341\u4E94",
            title: "\u6714\u671B\u656C\u9999 \xB7 \u5408\u5883\u5E73\u5B89",
            note: "\u6714\u671B\u65E5\u9999\u5BA2\u8F83\u591A\uFF0C\u796D\u62DC\u987A\u5E8F\u4E0E\u4F9B\u54C1\u6446\u653E\u8BF7\u542C\u4ECE\u5E99\u65B9\u5F15\u5BFC\u3002"
          });
        }
        events.push({
          phase: "\u672A\u6765",
          when: "2027\u5E742\u67086\u65E5 \xB7 \u6625\u8282",
          title: buddhist ? "\u65B0\u6625\u7948\u798F \xB7 \u649E\u949F\u7EB3\u798F" : tao ? "\u65B0\u6625\u7EB3\u798F \xB7 \u656C\u9999\u7948\u798F" : "\u65B0\u6625\u6E38\u795E \xB7 \u5E99\u4F1A\u8D77\u9A7E",
          note: buddhist ? "\u6625\u8282\u5BA2\u6D41\u96C6\u4E2D\uFF0C\u649E\u949F\u3001\u5934\u9999\u4E0E\u65B0\u6625\u6CD5\u4F1A\u4EE5\u5BFA\u9662\u5BA2\u5802\u516C\u544A\u4E3A\u51C6\u3002" : tao ? "\u65B0\u6625\u656C\u9999\u3001\u62DC\u592A\u5C81\u4E0E\u7948\u798F\u79D1\u4EEA\u4EE5\u5BAB\u89C2\u516C\u544A\u4E3A\u51C6\u3002" : "\u6E38\u795E\u3001\u5E99\u4F1A\u3001\u5934\u9999\u4E0E\u8D77\u9A7E\u8DEF\u7EBF\u4EE5\u7406\u4E8B\u4F1A\u516C\u544A\u4E3A\u51C6\u3002"
        });
        const mainGod = temple.gods && temple.gods[0];
        const fest = GOD_FESTIVALS[mainGod];
        if (fest) {
          events.push({
            phase: "\u672A\u6765",
            when: fest.when,
            title: fest.title,
            note: "\u4E3B\u795E\u6BBF\u524D\u6709\u795D\u8BDE\u4E0E\u7948\u798F\u5B89\u6392\uFF0C\u5177\u4F53\u573A\u6B21\u4E0E\u53C2\u4E0E\u65B9\u5F0F\u4EE5\u5BFA\u89C2\u516C\u544A\u4E3A\u51C6\u3002"
          });
        } else {
          events.push({
            phase: "\u672A\u6765",
            when: "2027\u5E742\u670820\u65E5 \xB7 \u5143\u5BB5",
            title: buddhist ? "\u5143\u5BB5\u4F9B\u706F \xB7 \u7948\u613F\u56E2\u5706" : tao ? "\u4E0A\u5143\u706F\u4F1A \xB7 \u7948\u613F\u987A\u9042" : "\u5143\u5BB5\u706F\u4F1A \xB7 \u5408\u5883\u5E73\u5B89",
            note: "\u4F9B\u706F\u3001\u5199\u613F\u4E0E\u706F\u4F1A\u5B89\u6392\u4EE5\u5BFA\u89C2\u516C\u544A\u4E3A\u51C6\u3002"
          });
        }
        return events;
      }
      function profileFor(temple) {
        const story = splitStory(TEMPLE_INFO[temple.name], temple.desc);
        return {
          origin: story.origin,
          standing: story.standing,
          present: presentOf(temple),
          events: eventsOf(temple)
        };
      }
      module.exports = { profileFor };
    }
  });

  // ../拜神GO小程序原型11.19/pkgFlow/utils/god-intro.js
  var require_god_intro = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/pkgFlow/utils/god-intro.js"(exports, module) {
      var LONG = {
        "\u7389\u7687\u5927\u5E1D": "\u9053\u6559\u5C0A\u4E3A\u4E09\u754C\u5341\u65B9\u6700\u9AD8\u795E\u660E\uFF0C\u6C11\u95F4\u5E38\u79F0\u300C\u5929\u516C\u300D\u3002\u6B63\u6708\u521D\u4E5D\u300C\u5929\u516C\u751F\u300D\u662F\u95FD\u53F0\u4E0E\u4E1C\u5357\u4E9A\u534E\u4EBA\u793E\u533A\u7684\u91CD\u8981\u65E5\u5B50\uFF0C\u5BB6\u5BB6\u8BBE\u4F9B\u3001\u4E0A\u9999\u795D\u5BFF\uFF0C\u591A\u7948\u98CE\u8C03\u96E8\u987A\u3001\u5BB6\u5B85\u5E73\u5B89\u3002",
        "\u592A\u4E0A\u8001\u541B": "\u5373\u8001\u5B50\uFF0C\u9053\u6559\u5949\u4E3A\u9053\u7956\uFF0C\u4E0E\u5143\u59CB\u5929\u5C0A\u3001\u7075\u5B9D\u5929\u5C0A\u5E76\u79F0\u4E09\u6E05\u3002\u5BAB\u89C2\u5E38\u8BBE\u4E09\u6E05\u6BBF\uFF0C\u4FE1\u4F17\u656C\u5176\u6E05\u9759\u81EA\u7136\u4E4B\u9053\uFF0C\u591A\u7948\u8EAB\u5FC3\u5B89\u5EB7\u3001\u5FC3\u5883\u5B89\u5B81\u3002",
        "\u5143\u59CB\u5929\u5C0A": "\u4E09\u6E05\u4E4B\u9996\uFF0C\u9053\u6559\u4EE5\u300C\u5143\u59CB\u300D\u8C61\u5F81\u5B87\u5B99\u5F00\u8F9F\u4E4B\u672C\u6E90\u3002\u4E00\u822C\u4E0E\u7075\u5B9D\u5929\u5C0A\u3001\u9053\u5FB7\u5929\u5C0A\u540C\u7940\u4E8E\u4E09\u6E05\u6BBF\uFF0C\u6C11\u95F4\u591A\u7948\u5E73\u5B89\u987A\u9042\u3001\u5BB6\u5B85\u5B89\u5B81\u3002",
        "\u7075\u5B9D\u5929\u5C0A": "\u4E09\u6E05\u4E4B\u4E00\uFF0C\u9053\u6559\u4E2D\u4EE5\u300C\u7075\u5B9D\u300D\u8C61\u5F81\u5927\u9053\u6559\u5316\u4E0E\u6D4E\u5EA6\u4F17\u751F\u3002\u4E0E\u5143\u59CB\u3001\u9053\u5FB7\u4E8C\u5929\u5C0A\u5408\u7940\uFF0C\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u5065\u5EB7\u3001\u5316\u89E3\u70E6\u5FE7\u3002",
        "\u771F\u6B66\u5927\u5E1D": "\u53C8\u79F0\u7384\u5929\u4E0A\u5E1D\u3001\u5317\u5E1D\uFF0C\u9053\u6559\u5949\u4E3A\u5317\u6781\u4E4B\u795E\uFF0C\u6E56\u5317\u6B66\u5F53\u5C71\u662F\u5176\u91CD\u8981\u9053\u573A\u3002\u6C11\u95F4\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u4E0E\u5BB6\u5B85\u5B89\u5B81\uFF0C\u6CBF\u6D77\u5730\u533A\u4E5F\u6709\u9547\u6C34\u62A4\u822A\u7684\u4FE1\u4EF0\u3002",
        "\u6587\u660C\u5E1D\u541B": "\u6587\u660C\u4FE1\u4EF0\u5728\u56DB\u5DDD\u6893\u6F7C\u4E03\u66F2\u5C71\u5927\u5E99\u4E00\u5E26\u5C24\u4E3A\u5174\u76DB\uFF0C\u5E38\u4E0E\u9B41\u661F\u540C\u7940\u3002\u65E7\u65F6\u4E66\u9662\u3001\u4F1A\u9986\u591A\u8BBE\u6587\u660C\u9601\uFF0C\u5B66\u5B50\u8003\u524D\u656C\u9999\uFF0C\u591A\u7948\u5B66\u4E1A\u8FDB\u6B65\u3001\u8003\u8BD5\u987A\u5229\u4E0E\u4E8B\u4E1A\u987A\u9042\u3002",
        "\u9B41\u661F": "\u6C11\u95F4\u4F20\u8BF4\u9B41\u661F\u4E3B\u638C\u6587\u8FD0\u4E0E\u79D1\u4E3E\uFF0C\u65E7\u65F6\u4E66\u9662\u3001\u6587\u660C\u5E99\u5E38\u5EFA\u9B41\u661F\u9601\u3002\u4FE1\u4F17\u591A\u5728\u8003\u8BD5\u3001\u5347\u5B66\u4E0E\u6C42\u804C\u524D\u7948\u613F\uFF0C\u53D6\u300C\u72EC\u5360\u9CCC\u5934\u300D\u7684\u597D\u610F\u5934\u3002",
        "\u5415\u6D1E\u5BBE": "\u516B\u4ED9\u4E4B\u4E00\uFF0C\u4F20\u8BF4\u5F03\u5112\u4ECE\u9053\u3001\u4E91\u6E38\u56DB\u65B9\uFF0C\u4EE5\u533B\u672F\u4E0E\u4FA0\u4E49\u6276\u52A9\u767E\u59D3\u3002\u6C11\u95F4\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u4E0E\u4E8B\u4E1A\u987A\u9042\uFF0C\u4E5F\u656C\u5176\u6D12\u8131\u81EA\u5728\u7684\u5904\u4E16\u59FF\u6001\u3002",
        "\u8D22\u795E\u7237": "\u6C11\u95F4\u8D22\u795E\u5E76\u975E\u5355\u4E00\u795E\u683C\uFF0C\u6587\u8D22\u795E\u6709\u6BD4\u5E72\u3001\u8303\u8821\u4E4B\u8BF4\uFF0C\u6B66\u8D22\u795E\u6709\u8D75\u516C\u660E\u3001\u5173\u516C\u4E4B\u8BF4\u3002\u5546\u5BB6\u591A\u7948\u751F\u610F\u7A33\u5F53\u3001\u8D22\u6E90\u987A\u9042\uFF0C\u666E\u901A\u5BB6\u5EAD\u4E5F\u7948\u6536\u652F\u5B89\u7A33\u3002",
        "\u6708\u8001": "\u6708\u4E0B\u8001\u4EBA\uFF0C\u4F20\u8BF4\u4EE5\u7EA2\u7EBF\u7275\u5408\u59FB\u7F18\u3002\u6C11\u95F4\u591A\u5728\u4E2D\u79CB\u3001\u4E03\u5915\u6216\u5A5A\u524D\u656C\u62DC\uFF0C\u7948\u59FB\u7F18\u548C\u5408\u3001\u611F\u60C5\u987A\u9042\uFF0C\u4E5F\u5EF6\u4F38\u4E3A\u7948\u4EBA\u9645\u5584\u7F18\u3002",
        "\u5173\u5723\u5E1D\u541B": "\u5373\u5173\u7FBD\uFF0C\u56E0\u5FE0\u4E49\u4EC1\u52C7\u53D7\u5112\u3001\u91CA\u3001\u9053\u5171\u540C\u5C0A\u5949\u3002\u6C11\u95F4\u591A\u7948\u5E73\u5B89\u3001\u4E8B\u4E1A\u4E0E\u8BDA\u4FE1\u5B88\u4E49\uFF0C\u5546\u754C\u4E5F\u5E38\u4EE5\u5173\u516C\u4E3A\u5B88\u4FE1\u91CD\u8BFA\u7684\u8C61\u5F81\u3002",
        "\u738B\u7075\u5B98": "\u9053\u6559\u62A4\u6CD5\u5C0A\u795E\uFF0C\u5E38\u9547\u5B88\u5BAB\u89C2\u5C71\u95E8\u3001\u7EA0\u5BDF\u5584\u6076\u3002\u4FE1\u4F17\u656C\u5176\u521A\u6B63\uFF0C\u591A\u7948\u5BB6\u5B85\u5B89\u5B81\u3001\u51FA\u884C\u5E73\u5B89\uFF0C\u4E5F\u63D0\u9192\u81EA\u8EAB\u5B88\u89C4\u77E9\u3001\u5B58\u5584\u5FF5\u3002",
        "\u6597\u59C6\u5143\u541B": "\u9053\u6559\u5C0A\u795E\uFF0C\u4F20\u8BF4\u4E3A\u5317\u6597\u4F17\u661F\u4E4B\u6BCD\u3002\u6C11\u95F4\u591A\u7948\u5065\u5EB7\u3001\u5E73\u5B89\u4E0E\u6D88\u707E\u89E3\u5384\uFF0C\u5BAB\u89C2\u5E38\u4E0E\u5317\u6597\u4E03\u661F\u3001\u4E8C\u5341\u516B\u5BBF\u540C\u7940\u3002",
        "\u5F20\u5929\u5E08": "\u5373\u5F20\u9053\u9675\uFF0C\u9053\u6559\u6B63\u4E00\u9053\u5C0A\u4E3A\u7956\u5929\u5E08\uFF0C\u4F20\u8BF4\u5728\u56DB\u5DDD\u9E64\u9E23\u5C71\u521B\u6559\u4F20\u9053\u3002\u4FE1\u4F17\u591A\u7948\u5BB6\u5B85\u5E73\u5B89\u3001\u8EAB\u5FC3\u5B89\u5B81\uFF0C\u4E5F\u656C\u5176\u5B88\u6B63\u8F9F\u90AA\u4E4B\u610F\u3002",
        "\u4E18\u5904\u673A": "\u91D1\u5143\u65F6\u671F\u5168\u771F\u9053\u9AD8\u9053\uFF0C\u66FE\u8FDC\u884C\u89D0\u89C1\u6210\u5409\u601D\u6C57\uFF0C\u4EE5\u656C\u5929\u7231\u6C11\u76F8\u529D\u3002\u5168\u771F\u9F99\u95E8\u6D3E\u5949\u4E3A\u7956\u5E08\uFF0C\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u5065\u5EB7\u3001\u5FC3\u6027\u5B89\u5B9A\u3002",
        "\u4E1C\u5CB3\u5927\u5E1D": "\u6CF0\u5C71\u795E\uFF0C\u53E4\u79F0\u4E1C\u5CB3\u5929\u9F50\u4EC1\u5723\u5927\u5E1D\uFF0C\u5386\u4EE3\u5217\u5165\u56FD\u5BB6\u796D\u7940\u3002\u6C11\u95F4\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u4E0E\u5BB6\u5B85\u5B89\u5B81\uFF0C\u6CF0\u5C71\u5CB1\u5E99\u662F\u5176\u91CD\u8981\u5949\u7940\u5730\u3002",
        "\u91CA\u8FE6\u725F\u5C3C\u4F5B": "\u4F5B\u6559\u521B\u59CB\u4EBA\uFF0C\u672C\u540D\u4E54\u8FBE\u6469\xB7\u6089\u8FBE\u591A\u3002\u5BFA\u9662\u4E8E\u56DB\u6708\u521D\u516B\u4F5B\u8BDE\u65E5\u4E3E\u884C\u6D74\u4F5B\uFF0C\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u667A\u6167\u4E0E\u79BB\u82E6\u5F97\u4E50\u3002",
        "\u963F\u5F25\u9640\u4F5B": "\u4F5B\u6559\u51C0\u571F\u5B97\u6838\u5FC3\uFF0C\u610F\u4E3A\u65E0\u91CF\u5149\u3001\u65E0\u91CF\u5BFF\u3002\u4FE1\u4F17\u5E38\u79F0\u5FF5\u540D\u53F7\uFF0C\u7948\u5E73\u5B89\u3001\u5584\u7F18\u4E0E\u5F80\u751F\u5584\u5904\uFF0C\u5BFA\u9662\u665A\u8BFE\u4E5F\u591A\u5FF5\u5176\u540D\u53F7\u3002",
        "\u836F\u5E08\u4F5B": "\u5168\u79F0\u836F\u5E08\u7409\u7483\u5149\u5982\u6765\uFF0C\u4F5B\u6559\u4EE5\u4E1C\u65B9\u51C0\u7409\u7483\u4E16\u754C\u4E3A\u5176\u613F\u571F\u3002\u6C11\u95F4\u591A\u7948\u5065\u5EB7\u3001\u6D88\u707E\u4E0E\u75C5\u82E6\u51CF\u8F7B\uFF0C\u4E5F\u63D0\u9192\u60A3\u75C5\u53CA\u65F6\u5C31\u533B\u3002",
        "\u5F25\u52D2\u4F5B": "\u4F5B\u6559\u4E2D\u7684\u672A\u6765\u4F5B\uFF0C\u6C11\u95F4\u5E38\u4EE5\u7B11\u53E3\u5F25\u52D2\u7684\u5F62\u8C61\u8868\u8FBE\u6B22\u559C\u548C\u5305\u5BB9\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u6B22\u559C\u4E0E\u4E8B\u4E1A\u987A\u9042\uFF0C\u5BFA\u9662\u4E5F\u5E38\u8BBE\u5F25\u52D2\u6BBF\u3002",
        "\u89C2\u97F3\u83E9\u8428": "\u4F5B\u6559\u4E2D\u6148\u60B2\u7684\u8C61\u5F81\uFF0C\u6C11\u95F4\u6709\u4E8C\u6708\u5341\u4E5D\u3001\u516D\u6708\u5341\u4E5D\u3001\u4E5D\u6708\u5341\u4E5D\u4E09\u4E2A\u7EAA\u5FF5\u65E5\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u3001\u5B50\u55E3\u4E0E\u4EBA\u9645\u548C\u987A\uFF0C\u9047\u4E8B\u4E5F\u5E38\u79F0\u5FF5\u5176\u540D\u53F7\u3002",
        "\u6587\u6B8A\u83E9\u8428": "\u4F5B\u6559\u4E2D\u667A\u6167\u7684\u8C61\u5F81\uFF0C\u5C71\u897F\u4E94\u53F0\u5C71\u88AB\u5949\u4E3A\u9053\u573A\u3002\u4FE1\u4F17\u591A\u5728\u8003\u8BD5\u3001\u5347\u5B66\u524D\u7948\u5B66\u4E1A\u8FDB\u6B65\u3001\u601D\u8DEF\u6E05\u660E\uFF0C\u4E5F\u7948\u589E\u957F\u5224\u65AD\u529B\u3002",
        "\u666E\u8D24\u83E9\u8428": "\u4F5B\u6559\u4E2D\u884C\u613F\u7684\u8C61\u5F81\uFF0C\u56DB\u5DDD\u5CE8\u7709\u5C71\u88AB\u5949\u4E3A\u9053\u573A\u3002\u4FE1\u4F17\u591A\u7948\u4E8B\u4E1A\u987A\u9042\u3001\u884C\u613F\u6709\u6210\uFF0C\u4E5F\u63D0\u9192\u628A\u5FC3\u613F\u843D\u5230\u5B9E\u9645\u884C\u52A8\u3002",
        "\u5730\u85CF\u83E9\u8428": "\u4F5B\u6559\u4E2D\u4EE5\u300C\u5927\u613F\u300D\u8457\u79F0\uFF0C\u5B89\u5FBD\u4E5D\u534E\u5C71\u88AB\u5949\u4E3A\u9053\u573A\u3002\u6C11\u95F4\u591A\u7948\u5148\u4EBA\u5B89\u606F\u3001\u5BB6\u5B85\u5E73\u5B89\uFF0C\u4E5F\u7948\u5316\u89E3\u5FE7\u60E7\u3001\u589E\u957F\u5B5D\u5FC3\u3002",
        "\u97E6\u9A6E\u83E9\u8428": "\u4F5B\u6559\u62A4\u6CD5\u5C0A\u795E\uFF0C\u5E38\u7ACB\u4E8E\u5BFA\u9662\u5929\u738B\u6BBF\u540E\uFF0C\u62A4\u6301\u9053\u573A\u4E0E\u4FEE\u884C\u8005\u3002\u4FE1\u4F17\u591A\u7948\u51FA\u884C\u5E73\u5B89\u3001\u5BB6\u5B85\u5B89\u5B81\uFF0C\u4E5F\u656C\u5176\u62A4\u5584\u62A4\u6CD5\u7684\u62C5\u5F53\u3002",
        "\u516D\u7956\u6167\u80FD": "\u7985\u5B97\u516D\u7956\uFF0C\u627F\u7EE7\u8863\u94B5\u5E76\u5F18\u6CD5\u4E8E\u5CAD\u5357\uFF0C\u7559\u4E0B\u300A\u516D\u7956\u575B\u7ECF\u300B\u3002\u4FE1\u4F17\u591A\u7948\u5FC3\u5883\u5B89\u5B9A\u3001\u667A\u6167\u5F00\u663E\uFF0C\u4E5F\u656C\u5176\u300C\u660E\u5FC3\u89C1\u6027\u300D\u7684\u7985\u95E8\u7CBE\u795E\u3002",
        "\u6E05\u6C34\u7956\u5E08": "\u5B8B\u4EE3\u798F\u5EFA\u5B89\u6EAA\u9AD8\u50E7\uFF0C\u6CD5\u53F7\u666E\u8DB3\uFF0C\u4F20\u8BF4\u884C\u533B\u6D4E\u4E16\u3001\u7948\u96E8\u6551\u707E\u3002\u5B89\u6EAA\u6E05\u6C34\u5CA9\u4E3A\u5176\u7956\u5EAD\uFF0C\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u4E0E\u5BB6\u5B85\u987A\u9042\u3002",
        "\u4E09\u5E73\u7956\u5E08": "\u5510\u4EE3\u6F33\u5DDE\u9AD8\u50E7\u4E49\u4E2D\u7985\u5E08\uFF0C\u4F4F\u6301\u4E09\u5E73\u5BFA\u3001\u5F18\u6CD5\u5229\u751F\u3002\u95FD\u5357\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u4E0E\u51FA\u884C\u987A\u9042\uFF0C\u4E09\u5E73\u5BFA\u4E5F\u662F\u5730\u65B9\u91CD\u8981\u7956\u5EAD\u3002",
        "\u5988\u7956": "\u5317\u5B8B\u8386\u7530\u4EBA\u6797\u9ED8\uFF0C\u6C11\u95F4\u5C0A\u4E3A\u6D77\u4E0A\u5B88\u62A4\u795E\u3002\u4E09\u6708\u5EFF\u4E09\u8BDE\u8FB0\u3001\u4E5D\u6708\u521D\u4E5D\u5347\u5929\u65E5\u6CBF\u6D77\u591A\u6709\u796D\u5178\uFF0C\u4FE1\u4F17\u591A\u7948\u822A\u884C\u5E73\u5B89\u3001\u5BB6\u4EBA\u987A\u9042\u3002",
        "\u5B89\u6D4E\u5723\u738B": "\u6F6E\u5DDE\u9752\u9F99\u53E4\u5E99\u4F9B\u5949\u7684\u5730\u65B9\u5B88\u62A4\u795E\uFF0C\u4FE1\u4FD7\u4E0E\u5FE0\u4E49\u5148\u8D24\u7EAA\u5FF5\u3001\u97E9\u6C5F\u822A\u8FD0\u548C\u4FA8\u4E61\u8BB0\u5FC6\u76F8\u8FDE\u3002\u5F53\u5730\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u4E0E\u4E8B\u4E1A\u987A\u9042\u3002",
        "\u57CE\u968D\u7237": "\u4F20\u7EDF\u57CE\u5E02\u5B88\u62A4\u795E\uFF0C\u76F8\u4F20\u638C\u7BA1\u4E00\u65B9\u5584\u6076\u3001\u62A4\u4F51\u57CE\u6C60\u767E\u59D3\u3002\u57CE\u968D\u5E99\u591A\u4E0E\u5730\u65B9\u6CBB\u7406\u3001\u8D48\u6D4E\u548C\u6559\u5316\u76F8\u5173\uFF0C\u4FE1\u4F17\u7948\u5BB6\u5B85\u5B89\u5B81\u3001\u5730\u65B9\u5E73\u5B89\u3002",
        "\u571F\u5730\u516C": "\u53C8\u79F0\u798F\u5FB7\u6B63\u795E\uFF0C\u88AB\u89C6\u4E3A\u6700\u4EB2\u8FD1\u65E5\u5E38\u751F\u6D3B\u7684\u5B88\u62A4\u795E\u3002\u95FD\u53F0\u5546\u5BB6\u6709\u6BCF\u6708\u521D\u4E8C\u3001\u5341\u516D\u300C\u505A\u7259\u300D\u7684\u65E7\u4FD7\uFF0C\u591A\u7948\u751F\u610F\u7A33\u5F53\u3001\u5BB6\u5B85\u548C\u987A\u3002",
        "\u4E09\u5C71\u56FD\u738B": "\u7CA4\u4E1C\u6F6E\u6C55\u4E0E\u5BA2\u5BB6\u5730\u533A\u7684\u5B88\u62A4\u4FE1\u4EF0\uFF0C\u5949\u5DFE\u5C71\u3001\u660E\u5C71\u3001\u72EC\u5C71\u4E09\u5C71\u4E4B\u795E\u3002\u63ED\u897F\u9716\u7530\u7956\u5E99\u4E3A\u91CD\u8981\u7956\u5E99\uFF0C\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u4E0E\u4E8B\u4E1A\u987A\u9042\u3002",
        "\u4FDD\u751F\u5927\u5E1D": "\u5B8B\u4EE3\u95FD\u5357\u540D\u533B\u5434\u5932\uFF0C\u7CBE\u4E8E\u533B\u672F\u3001\u60AC\u58F6\u6D4E\u4E16\uFF0C\u88AB\u5C0A\u4E3A\u533B\u795E\u3002\u53A6\u95E8\u3001\u6F33\u5DDE\u3001\u6CC9\u5DDE\u4E00\u5E26\u591A\u6709\u5176\u5BAB\u5E99\uFF0C\u4FE1\u4F17\u7948\u5065\u5EB7\u5E73\u5B89\uFF0C\u4E5F\u63D0\u9192\u53CA\u65F6\u5C31\u533B\u3002",
        "\u5E7F\u6CFD\u5C0A\u738B": "\u95FD\u5357\u51E4\u5C71\u5BFA\u4F9B\u5949\u7684\u5B88\u62A4\u795E\uFF0C\u76F8\u4F20\u4E3A\u5510\u4EE3\u5B5D\u5B50\u90ED\u5FE0\u798F\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u4E8B\u4E1A\u987A\u9042\u4E0E\u5BB6\u5B85\u5B89\u5B81\uFF0C\u798F\u5EFA\u5357\u5B89\u51E4\u5C71\u5BFA\u4E3A\u91CD\u8981\u7956\u5EAD\u3002",
        "\u9648\u9756\u59D1": "\u5510\u4EE3\u798F\u5EFA\u4EBA\uFF0C\u4F20\u8BF4\u5B66\u6CD5\u884C\u9053\u3001\u62A4\u4F51\u5987\u5E7C\uFF0C\u88AB\u5C0A\u4E3A\u4E34\u6C34\u592B\u4EBA\u3002\u53E4\u7530\u4E34\u6C34\u5BAB\u4E3A\u5176\u91CD\u8981\u7956\u5E99\uFF0C\u4FE1\u4F17\u591A\u7948\u5B55\u4EA7\u5E73\u5B89\u3001\u5B69\u7AE5\u5065\u5EB7\u3002",
        "\u6CE8\u751F\u5A18\u5A18": "\u6C11\u95F4\u4FE1\u4EF0\u4E2D\u638C\u7BA1\u5B50\u55E3\u4E0E\u751F\u80B2\u7684\u5973\u795E\uFF0C\u5E38\u89C1\u4E8E\u95FD\u53F0\u5730\u533A\u3002\u4FE1\u4F17\u591A\u7948\u5B55\u4EA7\u5E73\u5B89\u3001\u5B50\u55E3\u7EF5\u5EF6\u4E0E\u5BB6\u5EAD\u548C\u987A\uFF0C\u4E5F\u63D0\u9192\u5C0A\u91CD\u4E2A\u4F53\u9009\u62E9\u3002",
        "\u864E\u7237": "\u95FD\u53F0\u6C11\u95F4\u4FE1\u4EF0\u4E2D\u7684\u864E\u5F62\u5B88\u62A4\u795E\uFF0C\u5E38\u966A\u7940\u4E8E\u571F\u5730\u516C\u6216\u5E99\u5B87\u4E4B\u4E0B\u3002\u4FE1\u4F17\u591A\u7948\u5B69\u7AE5\u5E73\u5B89\u3001\u5BB6\u5B85\u5B89\u5B81\uFF0C\u4E5F\u89C6\u5176\u4E3A\u9A71\u90AA\u5B88\u95E8\u7684\u5E2E\u624B\u3002",
        "\u5357\u5CB3\u5723\u5E1D": "\u5357\u5CB3\u8861\u5C71\u7684\u5C71\u795E\uFF0C\u53E4\u79F0\u5357\u5CB3\u5927\u5E1D\uFF0C\u5386\u4EE3\u53D7\u671D\u5EF7\u796D\u7940\u3002\u4FE1\u4F17\u591A\u7948\u5E73\u5B89\u3001\u5065\u5EB7\u4E0E\u5BB6\u5B85\u987A\u9042\uFF0C\u767B\u5C71\u8FDB\u9999\u4E5F\u591A\u656C\u5176\u62A4\u4F51\u4E00\u65B9\u3002",
        "\u795D\u878D": "\u4E2D\u56FD\u4E0A\u53E4\u795E\u8BDD\u4E2D\u7684\u706B\u795E\uFF0C\u76F8\u4F20\u6559\u6C11\u4F7F\u7528\u706B\u79CD\u3001\u638C\u7BA1\u5357\u65B9\u3002\u6E56\u5357\u8861\u5C71\u795D\u878D\u5CF0\u4F20\u4E3A\u5176\u5C45\u6240\uFF0C\u6C11\u95F4\u591A\u7948\u5149\u660E\u6E29\u6696\u3001\u4E8B\u4E1A\u5174\u65FA\u3002",
        "\u674E\u51B0": "\u6218\u56FD\u65F6\u671F\u79E6\u56FD\u8700\u90E1\u592A\u5B88\uFF0C\u4E3B\u6301\u4FEE\u5EFA\u90FD\u6C5F\u5830\uFF0C\u4F7F\u6210\u90FD\u5E73\u539F\u6210\u4E3A\u5929\u5E9C\u4E4B\u56FD\u3002\u540E\u4E16\u5728\u90FD\u6C5F\u5830\u4E8C\u738B\u5E99\u7EAA\u5FF5\uFF0C\u4FE1\u4F17\u591A\u7948\u6C34\u5229\u5B89\u6F9C\u3001\u4E8B\u4E1A\u987A\u9042\u3002",
        "\u4F0F\u7FB2": "\u4E2D\u56FD\u4E0A\u53E4\u795E\u8BDD\u4E2D\u7684\u6587\u5316\u59CB\u7956\uFF0C\u76F8\u4F20\u521B\u516B\u5366\u3001\u7ED3\u7F51\u7F5F\u3001\u6559\u6C11\u6E14\u730E\u3002\u6C11\u95F4\u656C\u5176\u5F00\u521B\u6587\u660E\u4E4B\u529F\uFF0C\u591A\u7948\u5B66\u4E1A\u667A\u6167\u3001\u5BB6\u5B85\u548C\u987A\u3002"
      };
      function longFor(name) {
        return LONG[name] || "";
      }
      module.exports = { longFor };
    }
  });

  // ../拜神GO小程序原型11.19/utils/shop-catalog.js
  var require_shop_catalog = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/utils/shop-catalog.js"(exports, module) {
      var PRODUCTS = [{ "i": 1, "n": "\u300C\u597D\u4E8B\u53D1\u751F\u300D\u7948\u613F\u624B\u4E32", "s": "\u6E29\u6DA6\u6728\u73E0 \xB7 \u624B\u4F5C\u7F16\u7EC7", "p": 68, "c": "\u624B\u4E32", "a": "beads", "k": "#f2dcbf" }, { "i": 2, "n": "\u300C\u5E73\u5B89\u559C\u4E50\u300D\u968F\u8EAB\u798F\u888B", "s": "\u7EC7\u9526\u523A\u7EE3 \xB7 \u628A\u795D\u798F\u5E26\u5728\u8EAB\u8FB9", "p": 29, "c": "\u7B26\u4E0E\u798F\u888B", "a": "pouch", "k": "#f5c9c7" }, { "i": 3, "n": "\u300C\u65E5\u65E5\u662F\u597D\u65E5\u300D\u9999\u63D2", "s": "\u9676\u74F7\u5C0F\u7269 \xB7 \u65E5\u5E38\u7684\u4E00\u70B9\u4EEA\u5F0F\u611F", "p": 48, "c": "\u9999\u4E0E\u5668\u7269", "a": "incense", "k": "#d8e7d8" }, { "i": 4, "n": "\u300C\u798F\u6C14\u6EE1\u6EE1\u300D\u5E06\u5E03\u888B", "s": "\u68C9\u9EBB\u8D28\u611F \xB7 \u88C5\u4E0B\u751F\u6D3B\u7684\u5C0F\u7F8E\u597D", "p": 39, "c": "\u65E5\u5E38\u5C0F\u7269", "a": "daily", "k": "#eadcbf" }, { "i": 5, "n": "\u300C\u5C81\u5C81\u5E73\u5B89\u300D\u7948\u613F\u7B26", "s": "\u7EC7\u9526\u6587\u5316\u6302\u9970 \xB7 \u4E0D\u5BA3\u79F0\u529F\u6548", "p": 19, "c": "\u7B26\u4E0E\u798F\u888B", "a": "pouch", "k": "#efd0bb" }, { "i": 6, "n": "\u300C\u91D1\u699C\u9898\u540D\u300D\u6587\u8FD0\u7B26", "s": "\u6587\u660C\u4E3B\u9898\u523A\u7EE3 \xB7 \u52E4\u5B66\u7684\u597D\u5BD3\u610F", "p": 22, "c": "\u7B26\u4E0E\u798F\u888B", "a": "pouch", "k": "#d8e4d9" }, { "i": 7, "n": "\u300C\u6240\u613F\u7686\u5B89\u300D\u5E73\u5B89\u6302\u5760", "s": "\u6E29\u6DA6\u9676\u74F7 \xB7 \u53EF\u8C03\u8282\u6302\u7EF3", "p": 38, "c": "\u6302\u5760", "a": "pendant", "k": "#d5e5d8" }, { "i": 8, "n": "\u300C\u83B2\u5FC3\u300D\u83B2\u82B1\u6302\u5760", "s": "\u83B2\u7EB9\u9676\u74F7 \xB7 \u65E5\u5E38\u5C0F\u5C0F\u5FC3\u610F", "p": 46, "c": "\u6302\u5760", "a": "pendant", "k": "#e7d7d3" }, { "i": 9, "n": "\u300C\u4E91\u6765\u300D\u5982\u610F\u94A5\u5319\u6302\u4EF6", "s": "\u8F6F\u80F6\u4E91\u7EB9 \xB7 \u597D\u8FD0\u968F\u884C", "p": 25, "c": "\u6302\u5760", "a": "pendant", "k": "#e4e0cd" }, { "i": 10, "n": "\u300C\u4E00\u57CE\u4E00\u613F\u300D\u5BFA\u89C2\u660E\u4FE1\u7247", "s": "\u5730\u65B9\u5EFA\u7B51\u63D2\u753B \xB7 6\u5F20\u5957\u88C5", "p": 18, "c": "\u660E\u4FE1\u7247", "a": "card", "k": "#e6d4b6" }, { "i": 11, "n": "\u300C\u795E\u660E\u7684\u795D\u798F\u300D\u63D2\u753B\u660E\u4FE1\u7247", "s": "\u539F\u521B\u6C11\u4FD7\u63D2\u753B \xB7 8\u5F20\u5957\u88C5", "p": 28, "c": "\u660E\u4FE1\u7247", "a": "card", "k": "#e5c8c7" }, { "i": 12, "n": "\u300C\u56DB\u65F6\u597D\u65E5\u300D\u8282\u6C14\u660E\u4FE1\u7247", "s": "\u6708\u767D\u4E0E\u7AF9\u9752 \xB7 12\u5F20\u5957\u88C5", "p": 32, "c": "\u660E\u4FE1\u7247", "a": "card", "k": "#d7e2ce" }, { "i": 13, "n": "\u300C\u5C0F\u7389\u7687\u300D\u798F\u6C14\u516C\u4ED4", "s": "\u62DC\u795EGO\u539F\u521BIP \xB7 \u8F6F\u840C\u966A\u4F34", "p": 79, "c": "\u539F\u521BIP", "a": "ip", "k": "#f1dba9" }, { "i": 14, "n": "\u300C\u5C0F\u864E\u7237\u300D\u5B88\u62A4\u516C\u4ED4", "s": "\u62DC\u795EGO\u539F\u521BIP \xB7 \u5C0F\u5C0F\u7684\u52C7\u6C14", "p": 69, "c": "\u539F\u521BIP", "a": "ip", "k": "#ead2b3" }, { "i": 15, "n": "\u300C\u963F\u5988\u4FDD\u5E87\u300D\u5988\u7956\u516C\u4ED4", "s": "\u62DC\u795EGO\u539F\u521BIP \xB7 \u60E6\u8BB0\u4F60\u7684\u5E73\u5B89", "p": 89, "c": "\u539F\u521BIP", "a": "ip", "k": "#d0dfeb" }, { "i": 16, "n": "\u300C\u89C1\u559C\u300DIP\u5FBD\u7AE0\u5957\u88C5", "s": "\u4E00\u7EC4\u73D0\u7405\u5FBD\u7AE0 \xB7 \u522B\u5728\u597D\u65E5\u5B50\u91CC", "p": 35, "c": "\u539F\u521BIP", "a": "ip", "k": "#ecd6bb" }, { "i": 17, "n": "\u300C\u4E00\u9875\u5FC3\u5B89\u300D\u91D1\u5C5E\u4E66\u7B7E", "s": "\u4E91\u7EB9\u9542\u7A7A \xB7 \u4E0E\u4E66\u9999\u76F8\u4F34", "p": 26, "c": "\u65E5\u5E38\u5C0F\u7269", "a": "daily", "k": "#d4dfd2" }, { "i": 18, "n": "\u300C\u5FC3\u613F\u6709\u56DE\u54CD\u300D\u624B\u8D26\u672C", "s": "\u7A7A\u767D\u4E0E\u70B9\u9635 \xB7 \u7559\u4F4F\u8BA4\u771F\u8BB8\u4E0B\u7684\u613F", "p": 39, "c": "\u65E5\u5E38\u5C0F\u7269", "a": "daily", "k": "#e3d4c0" }, { "i": 19, "n": "\u300C\u7AF9\u95F4\u98CE\u300D\u7EBF\u9999\u793C\u76D2", "s": "\u65E5\u5E38\u9999\u6C1B \xB7 \u4F7F\u7528\u65F6\u6CE8\u610F\u901A\u98CE", "p": 58, "c": "\u9999\u4E0E\u5668\u7269", "a": "incense", "k": "#d9e0ca" }, { "i": 20, "n": "\u300C\u82B1\u5F00\u89C1\u559C\u300D\u9676\u74F7\u676F", "s": "\u624B\u7ED8\u83B2\u7EB9 \xB7 \u76DB\u4E00\u676F\u65E5\u5E38\u6E29\u6696", "p": 49, "c": "\u9999\u4E0E\u5668\u7269", "a": "incense", "k": "#e3d0c6" }, { "i": 21, "n": "\u300C\u540C\u5FC3\u300D\u7EA2\u7EF3\u624B\u4E32", "s": "\u624B\u4F5C\u7F16\u7ED3 \xB7 \u628A\u7275\u6302\u6234\u5728\u8155\u95F4", "p": 36, "c": "\u624B\u4E32", "a": "beads", "k": "#edd1c7" }, { "i": 22, "n": "\u300C\u6E05\u98CE\u300D\u7AF9\u9752\u624B\u4E32", "s": "\u6E05\u900F\u914D\u8272 \xB7 \u8F7B\u8F7B\u966A\u4F34\u6BCF\u4E00\u5929", "p": 52, "c": "\u624B\u4E32", "a": "beads", "k": "#d2e1d2" }, { "i": 23, "n": "\u300C\u5BB6\u4E61\u6709\u798F\u300D\u6587\u5316\u8D34\u7EB8", "s": "\u5730\u65B9\u7EB9\u6837\u4E0E\u6C11\u4FD7IP \xB7 4\u5F20\u5957\u88C5", "p": 15, "c": "\u539F\u521BIP", "a": "ip", "k": "#ead9b8" }, { "i": 24, "n": "\u300C\u5FF5\u5FF5\u5E73\u5B89\u300D\u968F\u8EAB\u7B26\u888B", "s": "\u68C9\u9EBB\u6536\u7EB3 \xB7 \u88C5\u4E00\u4EFD\u597D\u5FC3\u610F", "p": 32, "c": "\u7B26\u4E0E\u798F\u888B", "a": "pouch", "k": "#e6d1d5" }];
      var IMAGES = {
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
        p024: "/pkgShop/images/products/p024.webp"
      };
      function productImg(id) {
        const key = "p" + ("000" + String(id)).slice(-3);
        return IMAGES[key] || "";
      }
      module.exports = { PRODUCTS, IMAGES, productImg };
    }
  });

  // ../拜神GO小程序原型11.19/utils/temple-shop.js
  var require_temple_shop = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/utils/temple-shop.js"(exports, module) {
      var shopData = require_shop_catalog();
      var DESC = {
        beads: "\u5929\u7136\u6728\u73E0\u624B\u5DE5\u4E32\u5236\uFF0C\u7EB9\u8DEF\u5404\u4E0D\u76F8\u540C\u3002\u6234\u5728\u8155\u95F4\uFF0C\u50CF\u628A\u4E00\u65B9\u5B89\u7A33\u968F\u8EAB\u5E26\u7740\u3002",
        pouch: "\u68C9\u9EBB\u5C0F\u888B\uFF0C\u5185\u9644\u4E00\u679A\u7948\u798F\u7B7E\u3002\u53EF\u6302\u5728\u5305\u4E0A\uFF0C\u4E5F\u53EF\u6536\u8FDB\u8863\u888B\u3002",
        incense: "\u9999\u63D2\u4E0E\u7EBF\u9999\u7EC4\u5408\uFF0C\u70B9\u71C3\u540E\u70DF\u6C14\u7F13\u6162\u4E0A\u5347\uFF0C\u9002\u5408\u5B89\u9759\u7684\u65F6\u5019\u3002",
        pendant: "\u5C0F\u5DE7\u6302\u5760\uFF0C\u53EF\u7CFB\u4E8E\u94A5\u5319\u6216\u5305\u5E26\uFF0C\u4E5F\u53EF\u5355\u72EC\u6536\u7740\u3002",
        daily: "\u65E5\u5E38\u53EF\u7528\u7684\u5C0F\u7269\uFF0C\u628A\u4E00\u4EFD\u5FC3\u610F\u653E\u8FDB\u6BCF\u5929\u7684\u4F7F\u7528\u91CC\u3002",
        card: "\u539A\u78C5\u7EB8\u5370\u5237\uFF0C\u7559\u767D\u5904\u53EF\u5199\u4E00\u884C\u5B57\uFF0C\u5BC4\u7ED9\u5728\u610F\u7684\u4EBA\u3002",
        ip: "\u539F\u521B\u5F62\u8C61\u5468\u8FB9\uFF0C\u5706\u6DA6\u624B\u611F\uFF0C\u6446\u5728\u684C\u4E0A\u6216\u968F\u8EAB\u5E26\u7740\u90FD\u5408\u9002\u3002"
      };
      var POOL = {
        buddhist: [8, 19, 17, 3, 22, 1, 18, 20, 16],
        tao: [9, 22, 19, 17, 1, 7, 20, 3, 16],
        folk: [2, 5, 21, 23, 14, 24, 4, 16, 6],
        common: [10, 11, 12, 13, 15, 4, 18, 16, 24, 20, 6, 7, 14, 23]
      };
      var KIND = {
        \u4F5B\u6559\u5BFA\u9662: "buddhist",
        \u9053\u6559\u5BAB\u89C2: "tao",
        \u6C11\u4FD7\u5E99\u5B87: "folk"
      };
      var OWN_PRICE = [18, 22, 26];
      function hashOf(str) {
        let h = 5381;
        for (let i = 0; i < str.length; i++) {
          h = (h << 5) + h + str.charCodeAt(i) >>> 0;
        }
        return h;
      }
      function wrap(id) {
        const p = shopData.PRODUCTS.filter(function(x) {
          return x.i === id;
        })[0];
        if (!p) return null;
        return {
          id: p.i,
          name: p.n,
          sub: p.s,
          price: p.p,
          cat: p.c,
          art: p.a,
          color: p.k,
          img: shopData.productImg(p.i),
          desc: DESC[p.a] || DESC.daily,
          own: false
        };
      }
      function pick(arr, seed, n) {
        const a = arr.slice();
        let s = seed >>> 0 || 1;
        for (let i = a.length - 1; i > 0; i--) {
          s = s * 1664525 + 1013904223 >>> 0;
          const j = s % (i + 1);
          const t = a[i];
          a[i] = a[j];
          a[j] = t;
        }
        return a.slice(0, Math.min(n, a.length));
      }
      function ownOf(temple, h) {
        return {
          id: 9e5 + h % 1e5,
          name: "\u300C" + temple.name + "\u300D\u7948\u613F\u660E\u4FE1\u7247",
          sub: "\u672C\u5BFA\u9650\u5B9A \xB7 \u53EA\u6709\u5728\u8FD9\u5EA7\u5BFA\u89C2\u624D\u4E70\u5F97\u5230",
          price: OWN_PRICE[h % OWN_PRICE.length],
          cat: "\u672C\u5BFA\u9650\u5B9A",
          art: "card",
          color: "#e6d4b6",
          img: shopData.productImg(10 + h % 3),
          desc: "\u4EE5\u8FD9\u5EA7\u5BFA\u89C2\u7684\u5EFA\u7B51\u4E0E\u4FE1\u7269\u4E3A\u56FE\u6837\uFF0C\u539A\u78C5\u7EB8\u5370\u5237\uFF0C\u7559\u767D\u5904\u53EF\u4EE5\u5199\u4E00\u884C\u5B57\u3002",
          own: true
        };
      }
      function shopOf(temple) {
        if (!temple || !temple.name) return null;
        const h = hashOf(temple.name + "|" + (temple.place || ""));
        const key = KIND[temple.type] || "folk";
        const items = [ownOf(temple, h)];
        pick(POOL[key], h, 3).forEach(function(id) {
          const it = wrap(id);
          if (it) items.push(it);
        });
        const used = items.map(function(x) {
          return x.id;
        });
        pick(
          POOL.common.filter(function(id) {
            return used.indexOf(id) < 0;
          }),
          h >> 5,
          2
        ).forEach(function(id) {
          const it = wrap(id);
          if (it) items.push(it);
        });
        return {
          temple: temple.name,
          place: temple.place || "",
          type: temple.type || "",
          title: temple.name + " \xB7 \u6587\u521B\u5C0F\u5E97",
          subtitle: "\u8FD9\u5EA7\u5BFA\u89C2\u81EA\u5DF1\u7684\u4E00\u4EFD\u5FC3\u610F\uFF0C\u522B\u5904\u4E70\u4E0D\u5230",
          count: items.length,
          items
        };
      }
      function findTemple(regions, name) {
        let hit = null;
        let hitRegion = null;
        regions.forEach(function(r) {
          r.temples.forEach(function(t) {
            if (!hit && t.name === name) {
              hit = t;
              hitRegion = r;
            }
          });
        });
        if (!hit) return null;
        return { temple: hit, region: hitRegion };
      }
      module.exports = { shopOf, findTemple, KIND };
    }
  });

  // ../拜神GO小程序原型11.19/pkgFlow/pages/temple/temple.js
  var require_temple = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/pkgFlow/pages/temple/temple.js"() {
      var store = require_store();
      var data = require_data();
      var themeUtil = require_theme();
      var templeProfile = require_temple_profile();
      var godIntro = require_god_intro();
      var deityArt = require_deity_art();
      var templeShop = require_temple_shop();
      Page({
        data: {
          theme: {},
          temple: {},
          templeRegionName: "",
          foreignRegion: "",
          scanHint: false,
          favHint: false,
          profile: { origin: "", standing: "", present: "", events: [] },
          gods: [],
          saved: false,
          notFound: false,
          godOpen: false,
          godSheet: null,
          shop: null,
          shopPreview: []
        },
        onShow() {
          const theme = themeUtil.themeOf();
          this.setData({ theme });
          themeUtil.applyPageChrome(theme);
        },
        onLoad(query) {
          const region = themeUtil.getRegion();
          const rawName = query && (query.name || query.temple) || "";
          const name = rawName ? decodeURIComponent(rawName) : "";
          const wantRegion = query && query.region ? decodeURIComponent(query.region) : "";
          let target = null;
          let targetRegion = region;
          if (wantRegion) {
            const hitRegion = data.regions.filter(function(r) {
              return r.name === wantRegion;
            })[0];
            if (hitRegion) {
              const hit = hitRegion.temples.filter(function(t) {
                return t.name === name;
              })[0];
              if (hit) {
                target = hit;
                targetRegion = hitRegion;
              }
            }
          }
          if (!target) {
            const pool = themeUtil.templesFor(region, store.get("faiths") || []);
            target = pool.filter(function(t) {
              return t.name === name;
            })[0];
          }
          if (!target) {
            data.regions.forEach(function(r) {
              r.temples.forEach(function(t) {
                if (!target && t.name === name) {
                  target = t;
                  targetRegion = r;
                }
              });
            });
          }
          if (!target) {
            this.setData({ theme: themeUtil.themeOf(region), notFound: true });
            wx.showToast({ title: "\u672A\u627E\u5230\u8FD9\u5904\u5BFA\u89C2", icon: "none" });
            return;
          }
          this.temple = target;
          this.templeRegion = targetRegion;
          const gods = target.gods.map(function(g) {
            const d = data.deities[g];
            const ms = data.godMatters[g] || [];
            return {
              name: g,
              img: deityArt.imgOf(g, target.name),
              matters: ms.slice(0, 2).join(" \xB7 ") + "\u7948\u613F",
              intro: d ? d.intro : data.godInfo[g] || "\u627F\u8F7D\u4E00\u65B9\u6C11\u4FD7\u8BB0\u5FC6\u3002",
              more: godIntro.longFor(g)
            };
          });
          const favorites = store.get("favorites") || [];
          const saved = favorites.some(function(f) {
            return f.name === target.name;
          });
          const fromScan = query && query.from === "scan";
          const shop = templeShop.shopOf(target);
          this.setData({
            // 不在详情页自动切换文化区，主题仍沿用当前区
            theme: themeUtil.themeOf(region),
            temple: target,
            templeRegionName: targetRegion.name,
            foreignRegion: targetRegion.name !== region.name ? targetRegion.name : "",
            profile: templeProfile.profileFor(target),
            gods,
            saved,
            shop,
            shopPreview: shop ? shop.items.slice(0, 3) : [],
            scanHint: fromScan && !saved
          });
          wx.setNavigationBarTitle({ title: target.name });
        },
        // 没找到寺观时的出口
        backToList() {
          wx.switchTab({ url: "/pages/temples/temples" });
        },
        // 本寺文创 → 这处寺观自己的小店
        goShop() {
          if (!this.temple) return;
          wx.navigateTo({
            url: "/pkgShop/pages/shop/shop?temple=" + encodeURIComponent(this.temple.name)
          });
        },
        // 活动行 → 活动详情（可预约）
        goEvent(e) {
          const idx = Number(e.currentTarget.dataset.index);
          const ev = (this.data.profile.events || [])[idx];
          if (!ev || !this.temple) return;
          wx.navigateTo({
            url: "/pkgFlow/pages/event/event?temple=" + encodeURIComponent(this.temple.name) + "&title=" + encodeURIComponent(ev.title)
          });
        },
        // 直达这处寺观的拜拜流程
        goPray() {
          if (!this.temple) return;
          wx.navigateTo({
            url: "/pkgFlow/pages/flow/flow?temple=" + encodeURIComponent(this.temple.name)
          });
        },
        // 关掉扫码引导弹窗：同时在左上角收藏按钮上做三下脉冲，指一下位置
        closeScanHint() {
          if (!this.data.scanHint) return;
          this.setData({ scanHint: false, favHint: true });
          if (this.favTimer) clearTimeout(this.favTimer);
          this.favTimer = setTimeout(() => {
            this.setData({ favHint: false });
          }, 4200);
        },
        noop() {
        },
        onUnload() {
          if (this.favTimer) clearTimeout(this.favTimer);
        },
        // 扫码到访时的一键收藏
        favFromScan() {
          if (!this.data.saved) this.toggleFav();
          this.setData({ scanHint: false });
          wx.showToast({
            title: "\u5DF2\u6536\u85CF\uFF0C\u62DC\u62DC\u65F6\u53EF\u5728\u300C\u6211\u7684\u6536\u85CF\u300D\u91CC\u76F4\u63A5\u9009",
            icon: "none",
            duration: 2200
          });
        },
        // 用户确认后才切换文化区
        switchRegion() {
          const name = this.data.foreignRegion;
          if (!name) return;
          let index = -1;
          data.regions.forEach(function(r, i) {
            if (r.name === name) index = i;
          });
          if (index < 0) return;
          store.set("region", index);
          const theme = themeUtil.themeOf(data.regions[index]);
          this.setData({ theme, foreignRegion: "" });
          themeUtil.applyPageChrome(theme);
          wx.showToast({ title: "\u5DF2\u5207\u6362\u5230" + name + "\u6587\u5316\u533A", icon: "none" });
        },
        toggleFav() {
          if (this.favTimer) clearTimeout(this.favTimer);
          this.setData({ favHint: false });
          let favorites = store.get("favorites") || [];
          const regionName = this.templeRegion && this.templeRegion.name || themeUtil.getRegion().name;
          const exists = favorites.some((f) => f.name === this.temple.name);
          if (exists) {
            favorites = favorites.filter((f) => f.name !== this.temple.name);
          } else {
            favorites = favorites.concat([
              { name: this.temple.name, region: regionName, addedAt: Date.now() }
            ]);
            wx.showToast({ title: "\u5DF2\u6536\u85CF\u8FD9\u5904\u5BFA\u89C2", icon: "none" });
          }
          store.set("favorites", favorites);
          this.setData({ saved: !exists });
        },
        openGod(e) {
          const item = this.data.gods[Number(e.currentTarget.dataset.index)];
          if (!item) return;
          this.setData({ godSheet: item, godOpen: true });
        },
        closeGod() {
          if (!this.data.godOpen) return;
          this.setData({ godOpen: false });
        },
        noop() {
        },
        bookTicket() {
          wx.showModal({
            title: "\u95E8\u7968\u4E0E\u65F6\u6BB5\u9884\u7EA6",
            content: "\u7EBF\u4E0A\u9884\u7EA6\u9700\u8981\u63A5\u5165\u7968\u52A1\u7CFB\u7EDF\uFF0C\u5F53\u524D\u7248\u672C\u4FDD\u7559\u670D\u52A1\u5165\u53E3\u4ECB\u7ECD\uFF0C\u53EF\u5230\u73B0\u573A\u8D2D\u7968\u6216\u54A8\u8BE2\u5BFA\u89C2\u3002",
            showCancel: false,
            confirmText: "\u77E5\u9053\u4E86",
            confirmColor: themeUtil.themeOf().primary
          });
        },
        onShareAppMessage() {
          return {
            title: this.temple.name + " \xB7 \u62DC\u795EGO",
            path: "/pkgFlow/pages/temple/temple?name=" + encodeURIComponent(this.temple.name)
          };
        }
      });
    }
  });

  // ../拜神GO小程序原型11.19/pkgFlow/utils/event-detail.js
  var require_event_detail = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/pkgFlow/utils/event-detail.js"(exports, module) {
      var SLOTS = {
        "\u4F5B\u6559\u5BFA\u9662": ["08:30", "10:00", "14:00", "16:00"],
        "\u9053\u6559\u5BAB\u89C2": ["09:00", "11:00", "14:00", "16:30"],
        "\u6C11\u4FD7\u5E99\u5B87": ["07:30", "09:30", "14:30", "16:00"]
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
        const type = temple.type || "\u6C11\u4FD7\u5E99\u5B87";
        const slots = SLOTS[type] || SLOTS["\u6C11\u4FD7\u5E99\u5B87"];
        let desc = "";
        let steps = [];
        let tips = [];
        let duration = "";
        let fee = "";
        let place = "";
        let notice = "";
        if (kind === "daily") {
          desc = t + "\u6BCF\u65E5\u56FA\u5B9A\u65F6\u6BB5\u5F00\u653E\uFF0C\u9999\u5BA2\u53EF\u81EA\u884C\u8FDB\u6BBF\u4E0A\u9999\u3001\u793C\u4F5B\u3002\u901A\u8FC7\u672C\u9875\u9884\u7EA6\uFF0C\u53EF\u6309\u6240\u9009\u65F6\u6BB5\u96C6\u4E2D\u5165\u6BBF\uFF0C\u4E0D\u5FC5\u5728\u5C71\u95E8\u524D\u4E45\u5019\uFF1B\u5230\u573A\u540E\u5728\u5BA2\u5802\u62A5\u9884\u7EA6\u53F7\u5373\u53EF\u3002";
          steps = [
            "\u5728\u5C71\u95E8\u51FA\u793A\u9884\u7EA6\u53F7\uFF0C\u6838\u9A8C\u540E\u5165\u5185",
            "\u5230\u5BA2\u5802\u767B\u8BB0\uFF0C\u9886\u53D6\u5F53\u65E5\u9999\u652F",
            "\u4F9D\u6B21\u8FDB\u6BBF\u4E0A\u9999\u3001\u793C\u4F5B\uFF0C\u968F\u540E\u53EF\u81EA\u884C\u53C2\u8BBF"
          ];
          tips = [
            "\u8BF7\u7740\u957F\u8863\u957F\u88E4\uFF0C\u6BBF\u5185\u4E0D\u6234\u5E3D\u3001\u4E0D\u55A7\u54D7",
            "\u795E\u50CF\u4E0E\u6CD5\u5668\u524D\u8BF7\u52FF\u62CD\u6444",
            "\u9999\u652F\u7531\u5BFA\u89C2\u7EDF\u4E00\u63D0\u4F9B\uFF0C\u8BF7\u52FF\u81EA\u5E26\u9AD8\u9999\u5165\u6BBF"
          ];
          duration = "\u7EA6 40 \u5206\u949F";
          fee = "\u514D\u8D39\uFF0C\u9999\u652F\u968F\u559C";
          place = t + " \xB7 \u5C71\u95E8\u4E0E\u5BA2\u5802";
          notice = "\u6BCF\u65E5\u540D\u989D\u6309\u65F6\u6BB5\u5206\u6279\u653E\u884C\uFF0C\u5F53\u65E5\u672A\u5230\u89C6\u4E3A\u653E\u5F03\u3002";
        } else if (kind === "shuowang") {
          desc = "\u519C\u5386\u521D\u4E00\u3001\u5341\u4E94\u9999\u5BA2\u6700\u96C6\u4E2D\uFF0C" + t + "\u4F1A\u63D0\u524D\u5F00\u6BBF\u5E76\u5B89\u6392\u8BF5\u7ECF\u3002\u9884\u7EA6\u540E\u53EF\u4F18\u5148\u8FDB\u5165\u4E3B\u6BBF\uFF0C\u6309\u6279\u6B21\u53C2\u4E0E\u8BF5\u7ECF\u4E0E\u4E0A\u9999\uFF0C\u4E0D\u5FC5\u5728\u6BBF\u5916\u7B49\u5019\u3002";
          steps = [
            "\u63D0\u524D 10 \u5206\u949F\u5230\u5BA2\u5802\u96C6\u5408\uFF0C\u51FA\u793A\u9884\u7EA6\u53F7",
            "\u968F\u6CD5\u5E08\u4F9D\u6B21\u5165\u6BBF\uFF0C\u53C2\u4E0E\u8BF5\u7ECF",
            "\u8BF5\u7ECF\u7ED3\u675F\u540E\u4E0A\u9999\u3001\u56DE\u5411"
          ];
          tips = [
            "\u8BF5\u7ECF\u671F\u95F4\u8BF7\u5C06\u624B\u673A\u8C03\u81F3\u9759\u97F3\uFF0C\u4E0D\u5728\u6BBF\u5185\u8D70\u52A8",
            "\u8BF7\u968F\u4F17\u8282\u594F\u8D77\u7ACB\u3001\u793C\u62DC\uFF0C\u4E0D\u5355\u72EC\u62CD\u7167",
            "\u513F\u7AE5\u9700\u7531\u6210\u4EBA\u5168\u7A0B\u966A\u540C"
          ];
          duration = "\u7EA6 1 \u5C0F\u65F6";
          fee = "\u514D\u8D39\uFF0C\u4F9B\u54C1\u968F\u559C";
          place = t + " \xB7 \u4E3B\u6BBF";
          notice = "\u6714\u671B\u65E5\u5BA2\u6D41\u5927\uFF0C\u8BF7\u5728\u6240\u9009\u65F6\u6BB5\u524D 10 \u5206\u949F\u5230\u573A\u3002";
        } else if (kind === "spring") {
          desc = "\u6625\u8282\u671F\u95F4\u662F" + t + "\u6700\u70ED\u95F9\u7684\u65F6\u5019\uFF0C\u649E\u949F\u3001\u5934\u9999\u4E0E\u65B0\u6625\u7948\u798F\u4F9D\u6B21\u8FDB\u884C\u3002\u9884\u7EA6\u540E\u6309\u6240\u9009\u65F6\u6BB5\u5230\u573A\uFF0C\u649E\u949F\u6309\u9884\u7EA6\u53F7\u987A\u5E8F\u5B89\u6392\uFF0C\u4E0D\u5FC5\u73B0\u573A\u6392\u961F\u3002";
          steps = [
            "\u51ED\u9884\u7EA6\u53F7\u5728\u6BBF\u524D\u9886\u53D6\u65B0\u5E74\u7948\u798F\u724C",
            "\u6309\u987A\u5E8F\u649E\u949F\u4E09\u54CD\uFF0C\u9ED8\u5FF5\u5FC3\u613F",
            "\u4E0A\u9999\u3001\u5199\u4E0B\u65B0\u5E74\u5FC3\u613F\uFF0C\u60AC\u6302\u4E8E\u7948\u613F\u67B6"
          ];
          tips = [
            "\u6625\u8282\u5BA2\u6D41\u96C6\u4E2D\uFF0C\u8BF7\u4E25\u683C\u6309\u9884\u7EA6\u65F6\u6BB5\u5230\u573A",
            "\u649E\u949F\u6BCF\u6B21\u4E09\u54CD\uFF0C\u8BF7\u52FF\u91CD\u590D\u6392\u961F",
            "\u5BFA\u89C2\u5185\u7981\u6B62\u71C3\u653E\u70DF\u82B1\u7206\u7AF9"
          ];
          duration = "\u7EA6 30 \u5206\u949F";
          fee = "\u649E\u949F\u968F\u559C\uFF0C\u7948\u798F\u724C\u514D\u8D39";
          place = t + " \xB7 \u4E3B\u6BBF\u524D";
          notice = "\u6625\u8282\u9AD8\u5CF0\u671F\u540D\u989D\u6709\u9650\uFF0C\u9884\u7EA6\u540E\u8BF7\u6309\u65F6\u5230\u573A\u3002";
        } else {
          desc = event.title + "\u662F" + t + "\u4E00\u5E74\u4E2D\u91CD\u8981\u7684\u795D\u8BDE\u5B89\u6392\uFF0C\u542B\u795D\u8BDE\u4EEA\u3001\u8BF5\u7ECF\u4E0E\u4F9B\u706F\u3002\u9884\u7EA6\u540E\u53EF\u53C2\u4E0E\u795D\u8BDE\u4EEA\uFF0C\u7ED3\u675F\u540E\u9886\u53D6\u4E00\u4EFD\u5F53\u65E5\u795D\u8BDE\u4F9B\u54C1\u3002";
          steps = [
            "\u63D0\u524D 15 \u5206\u949F\u5230\u4E3B\u6BBF\u524D\u96C6\u5408",
            "\u53C2\u4E0E\u795D\u8BDE\u4EEA\u4E0E\u8BF5\u7ECF",
            "\u732E\u4F9B\u3001\u4F9B\u706F\uFF0C\u968F\u540E\u9886\u53D6\u795D\u8BDE\u4F9B\u54C1"
          ];
          tips = [
            "\u8BF7\u63D0\u524D\u5230\u573A\uFF0C\u4EEA\u8F68\u5F00\u59CB\u540E\u4E0D\u518D\u5165\u6BBF",
            "\u4F9B\u54C1\u7531\u5BFA\u89C2\u7EDF\u4E00\u51C6\u5907\uFF0C\u8BF7\u52FF\u81EA\u5E26\u660E\u706B",
            "\u6BBF\u5185\u5E2D\u4F4D\u6709\u9650\uFF0C\u6309\u9884\u7EA6\u53F7\u5148\u540E\u5165\u5EA7"
          ];
          duration = "\u7EA6 1.5 \u5C0F\u65F6";
          fee = "\u514D\u8D39\uFF0C\u4F9B\u706F\u968F\u559C";
          place = t + " \xB7 \u4E3B\u6BBF\u524D";
          notice = "\u795D\u8BDE\u65E5\u4EBA\u6D41\u96C6\u4E2D\uFF0C\u5EFA\u8BAE\u63D0\u524D 15 \u5206\u949F\u5230\u573A\u3002";
        }
        return {
          kind,
          temple: t,
          title: event.title,
          when: event.when,
          phase: event.phase,
          note: event.note,
          desc,
          steps,
          tips,
          duration,
          fee,
          place,
          notice,
          slots
        };
      }
      module.exports = { detailOf };
    }
  });

  // ../拜神GO小程序原型11.19/pkgFlow/pages/event/event.js
  var require_event = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/pkgFlow/pages/event/event.js"() {
      var store = require_store();
      var data = require_data();
      var themeUtil = require_theme();
      var templeProfile = require_temple_profile();
      var eventDetail = require_event_detail();
      var KEY = "eventBookings";
      var WEEK = ["\u5468\u65E5", "\u5468\u4E00", "\u5468\u4E8C", "\u5468\u4E09", "\u5468\u56DB", "\u5468\u4E94", "\u5468\u516D"];
      function pad(n) {
        return n < 10 ? "0" + n : "" + n;
      }
      function nextDays(count) {
        const out = [];
        const now = /* @__PURE__ */ new Date();
        for (let i = 0; i < count; i++) {
          const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
          out.push({
            key: d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()),
            label: i === 0 ? "\u4ECA\u5929" : i === 1 ? "\u660E\u5929" : WEEK[d.getDay()],
            sub: d.getMonth() + 1 + "/" + d.getDate(),
            month: d.getMonth() + 1,
            day: d.getDate()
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
          booked: null
        },
        onShow() {
          const theme = themeUtil.themeOf();
          this.setData({ theme });
          themeUtil.applyPageChrome(theme);
        },
        onLoad(query) {
          const templeName = query && query.temple ? decodeURIComponent(query.temple) : "";
          const title = query && query.title ? decodeURIComponent(query.title) : "";
          const temple = templeName ? findTemple(templeName) : null;
          if (!temple) {
            wx.showToast({ title: "\u6CA1\u6709\u627E\u5230\u8FD9\u573A\u6D3B\u52A8", icon: "none" });
            return;
          }
          const events = templeProfile.profileFor(temple).events || [];
          const hit = events.filter(function(e) {
            return e.title === title;
          })[0] || events[0];
          if (!hit) {
            wx.showToast({ title: "\u6CA1\u6709\u627E\u5230\u8FD9\u573A\u6D3B\u52A8", icon: "none" });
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
            booked
          });
          wx.setNavigationBarTitle({ title: "\u6D3B\u52A8\u8BE6\u60C5" });
        },
        lookupBooking(temple, title) {
          const list = store.get(KEY) || [];
          const hit = list.filter(function(b) {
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
            wx.showToast({ title: "\u8BF7\u586B\u5199\u9884\u7EA6\u4EBA\u59D3\u540D", icon: "none" });
            return;
          }
          const day = this.data.dates[this.data.dateIdx];
          const slot = this.data.slots[this.data.slotIdx];
          const now = /* @__PURE__ */ new Date();
          const no = "EV" + pad(now.getMonth() + 1) + pad(now.getDate()) + Math.floor(Math.random() * 900 + 100);
          const record = {
            no,
            temple: this.data.ev.temple,
            title: this.data.ev.title,
            date: day.key,
            dateText: day.sub + " " + day.label,
            slot,
            people: this.data.people,
            name,
            createdAt: now.getTime()
          };
          const list = store.get(KEY) || [];
          const rest = list.filter(function(b) {
            return !(b.temple === record.temple && b.title === record.title);
          });
          rest.push(record);
          store.set(KEY, rest);
          store.set("profileName", name);
          this.setData({ booked: record });
          wx.showToast({ title: "\u9884\u7EA6\u6210\u529F", icon: "success" });
        },
        cancel() {
          const b = this.data.booked;
          if (!b) return;
          const list = store.get(KEY) || [];
          store.set(
            KEY,
            list.filter(function(x) {
              return x.no !== b.no;
            })
          );
          this.setData({ booked: null });
          wx.showToast({ title: "\u5DF2\u53D6\u6D88\u9884\u7EA6", icon: "none" });
        },
        callTemple() {
          wx.showToast({ title: "\u539F\u578B\u6F14\u793A\uFF1A\u6B63\u5F0F\u4E0A\u7EBF\u540E\u53EF\u76F4\u63A5\u62E8\u6253\u5BFA\u89C2\u7535\u8BDD", icon: "none" });
        }
      });
    }
  });

  // ../拜神GO小程序原型11.19/pkgProxy/pages/orders/orders.js
  var require_orders = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/pkgProxy/pages/orders/orders.js"() {
      var store = require_store();
      var themeUtil = require_theme();
      var proxy = require_proxy();
      function pad2(n) {
        return n < 10 ? "0" + n : "" + n;
      }
      function timeText(ts) {
        if (!ts) return "\u521A\u521A";
        const d = new Date(ts);
        return d.getMonth() + 1 + "\u6708" + d.getDate() + "\u65E5 " + pad2(d.getHours()) + ":" + pad2(d.getMinutes());
      }
      Page({
        data: {
          theme: {},
          list: [],
          count: 0,
          activeCount: 0,
          doneCount: 0
        },
        onShow() {
          const theme = themeUtil.themeOf();
          this.setData({ theme });
          themeUtil.applyPageChrome(theme);
          this.load();
        },
        load() {
          const raw = store.get("proxyOrders") || [];
          let activeCount = 0;
          let doneCount = 0;
          const list = raw.map(function(o) {
            const st = proxy.statusOf(o);
            if (st.statusKey === "done") doneCount += 1;
            else activeCount += 1;
            return {
              no: o.no,
              temple: o.temple,
              god: o.god,
              statusKey: st.statusKey,
              statusLabel: st.statusLabel,
              statusText: st.statusText,
              progress: st.progress,
              timeText: timeText(o.createdAt)
            };
          });
          this.setData({
            list,
            count: list.length,
            activeCount,
            doneCount
          });
        },
        openOrder(e) {
          wx.navigateTo({ url: "/pkgProxy/pages/proxy/proxy?no=" + e.currentTarget.dataset.no });
        },
        goHome() {
          wx.switchTab({ url: "/pages/home/home" });
        }
      });
    }
  });

  // ../拜神GO小程序原型11.19/pkgProxy/pages/proxy/proxy.js
  var require_proxy2 = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/pkgProxy/pages/proxy/proxy.js"() {
      var store = require_store();
      var themeUtil = require_theme();
      var proxy = require_proxy();
      var siteData = require_data();
      var INTRO_SETS = {
        buddhist: {
          tag: "\u4F5B\u5BFA\u73B0\u573A \xB7 \u4EE3\u7948\u798F",
          role: "\u6CD5\u5E08",
          photos: [
            "/pkgProxy/images/live/buddhist-altar.webp",
            "/pkgProxy/images/live/buddhist-bow.webp",
            "/pkgProxy/images/live/buddhist-chant.webp",
            "/pkgProxy/images/live/buddhist-temple.webp"
          ],
          scenes: [
            "\u4E00\u70B7\u9999\u7684\u65F6\u95F4\uFF0C\u66FF\u4F60\u628A\u60F3\u8BF4\u7684\u8BDD\u8BF4\u5B8C",
            "\u4F60\u5199\u4E0B\u7684\u5FC3\u613F\uFF0C\u4F1A\u5728\u4F5B\u524D\u88AB\u5FF5\u51FA\u6765",
            "\u9999\u706B\u3001\u4F9B\u54C1\u3001\u53E9\u62DC\uFF0C\u90FD\u7531\u5728\u5730\u6CD5\u5E08\u66FF\u4F60\u5B8C\u6210",
            "\u6BCF\u4E00\u5355\u90FD\u542B\u73B0\u573A\u5F71\u50CF\u56DE\u4F20\uFF0C\u5B8C\u6210\u540E\u53D1\u7ED9\u4F60"
          ],
          replay: "/pkgProxy/images/live/tao-altar.webp"
        },
        tao: {
          tag: "\u9053\u89C2\u73B0\u573A \xB7 \u4EE3\u7948\u798F",
          role: "\u9053\u957F",
          photos: [
            "/pkgProxy/images/live/tao-chant.webp",
            "/pkgProxy/images/live/tao-light.webp",
            "/pkgProxy/images/live/tao-temple.webp",
            "/pkgProxy/images/live/folk-altar.webp"
          ],
          scenes: [
            "\u4E00\u70B7\u9999\u7684\u65F6\u95F4\uFF0C\u66FF\u4F60\u628A\u60F3\u8BF4\u7684\u8BDD\u8BF4\u5B8C",
            "\u4F60\u5199\u4E0B\u7684\u5FC3\u613F\uFF0C\u4F1A\u5728\u6BBF\u524D\u88AB\u5FF5\u51FA\u6765",
            "\u9999\u706B\u3001\u4F9B\u54C1\u3001\u53E9\u62DC\uFF0C\u90FD\u7531\u5728\u5730\u9053\u957F\u66FF\u4F60\u5B8C\u6210",
            "\u6BCF\u4E00\u5355\u90FD\u542B\u73B0\u573A\u5F71\u50CF\u56DE\u4F20\uFF0C\u5B8C\u6210\u540E\u53D1\u7ED9\u4F60"
          ],
          replay: "/pkgProxy/images/live/folk-incense.webp"
        },
        folk: {
          tag: "\u5E99\u5B87\u73B0\u573A \xB7 \u4EE3\u7948\u798F",
          role: "\u5E08\u5085",
          photos: [
            "/pkgProxy/images/live/folk-offer.webp",
            "/pkgProxy/images/live/folk-temple.webp",
            "/pkgProxy/images/live/folk-temple.webp",
            "/pkgProxy/images/live/folk-temple.webp"
          ],
          scenes: [
            "\u4E00\u70B7\u9999\u7684\u65F6\u95F4\uFF0C\u66FF\u4F60\u628A\u60F3\u8BF4\u7684\u8BDD\u8BF4\u5B8C",
            "\u4F60\u5199\u4E0B\u7684\u5FC3\u613F\uFF0C\u4F1A\u5728\u6848\u524D\u88AB\u5FF5\u51FA\u6765",
            "\u9999\u706B\u3001\u4F9B\u54C1\u3001\u53E9\u62DC\uFF0C\u90FD\u7531\u5728\u5730\u5E08\u5085\u66FF\u4F60\u5B8C\u6210",
            "\u6BCF\u4E00\u5355\u90FD\u542B\u73B0\u573A\u5F71\u50CF\u56DE\u4F20\uFF0C\u5B8C\u6210\u540E\u53D1\u7ED9\u4F60"
          ],
          replay: "/pkgProxy/images/live/folk-temple.webp"
        }
      };
      function faithOfTemple(name) {
        const regions = siteData.regions || [];
        for (let i = 0; i < regions.length; i++) {
          const temples = regions[i].temples || [];
          for (let j = 0; j < temples.length; j++) {
            if (temples[j].name !== name) continue;
            if (temples[j].type === "\u4F5B\u6559\u5BFA\u9662") return "buddhist";
            if (temples[j].type === "\u9053\u6559\u5BAB\u89C2") return "tao";
            return "folk";
          }
        }
        return "";
      }
      function faithOfGod(name) {
        const god = (siteData.deities || {})[name];
        const faiths = god && god.faiths || [];
        for (let i = 0; i < faiths.length; i++) {
          if (INTRO_SETS[faiths[i]]) return faiths[i];
        }
        return "";
      }
      function resolveIntroFaith(templeName, godName) {
        return faithOfGod(godName) || faithOfTemple(templeName) || "folk";
      }
      function pad2(n) {
        return n < 10 ? "0" + n : String(n);
      }
      function formatCreated(ts) {
        if (!ts) return "\u521A\u521A";
        const d = new Date(ts);
        return d.getMonth() + 1 + "\u6708" + d.getDate() + "\u65E5 " + pad2(d.getHours()) + ":" + pad2(d.getMinutes());
      }
      function buildPriceRows(order) {
        const rows = [{ label: proxy.BASE.name, price: proxy.BASE.price }];
        (order.extras || []).forEach(function(k) {
          const item = proxy.EXTRAS.filter(function(e) {
            return e.k === k;
          })[0];
          if (item) rows.push({ label: item.name, price: item.price });
        });
        return rows;
      }
      Page({
        data: {
          theme: {},
          regionName: "",
          mode: "new",
          step: "intro",
          scene: 0,
          progress: 0,
          img: "",
          religion: "folk",
          introPhotos: INTRO_SETS.folk.photos,
          introTag: INTRO_SETS.folk.tag,
          introRole: INTRO_SETS.folk.role,
          templeName: "\u5728\u5730\u5BFA\u89C2",
          godName: "\u6BBF\u524D\u795E\u660E",
          scenes: INTRO_SETS.folk.scenes,
          wish: "",
          name: "",
          extras: [],
          total: 30,
          extraCount: 0,
          needAddress: false,
          addr: { name: "", phone: "", detail: "" },
          paying: false,
          order: {},
          status: { steps: proxy.STEPS, step: 0, statusText: "", timeline: [], doneCount: 0, progress: 0, statusLabel: "" },
          createdText: "",
          priceRows: [],
          role: "\u5E08\u5085",
          replaySrc: "",
          replayPoster: "",
          replayDuration: "00:11",
          showVideo: false,
          videoIsDemo: true
        },
        onShow() {
          if (this.data.mode === "status") {
            const now = themeUtil.themeOf();
            this.setData({ theme: now, regionName: now.name });
            this.paintStatusBar();
            return;
          }
          const theme = themeUtil.themeOf();
          this.setData({ theme, regionName: theme.name });
          themeUtil.applyPageChrome(theme);
        },
        paintStatusBar() {
          themeUtil.applyPageChrome(this.data.theme || themeUtil.themeOf());
        },
        onLoad(options) {
          const bootTheme = themeUtil.themeOf();
          this.setData({ theme: bootTheme, regionName: bootTheme.name });
          const o = options || {};
          if (o.no) {
            const list = store.get("proxyOrders") || [];
            const found = list.filter(function(x) {
              return x.no === o.no;
            })[0];
            if (found) {
              const st = proxy.statusOf(found);
              const faith = resolveIntroFaith(found.temple, found.god);
              const intro2 = INTRO_SETS[faith] || INTRO_SETS.folk;
              const poster = intro2.photos && intro2.photos[3] || found.image || "";
              const regionTheme = themeUtil.themeOf();
              wx.setNavigationBarTitle({ title: "\u4EE3\u7948\u798F\u8FDB\u5EA6" });
              this.setData({
                mode: "status",
                theme: regionTheme,
                regionName: regionTheme.name,
                order: Object.assign({}, found, {
                  extrasText: (found.extrasNames || []).join(" \xB7 ")
                }),
                status: st,
                role: intro2.role,
                createdText: formatCreated(found.createdAt),
                priceRows: buildPriceRows(found),
                replaySrc: found.videoUrl || intro2.replay || "",
                replayPoster: found.videoPoster || poster,
                replayDuration: found.videoDuration || "00:11",
                showVideo: false,
                videoIsDemo: !found.videoUrl
              });
              this.paintStatusBar();
              return;
            }
            wx.showToast({ title: "\u672A\u627E\u5230\u8BE5\u8BA2\u5355", icon: "none" });
            wx.navigateBack();
            return;
          }
          const templeName = o.temple ? decodeURIComponent(o.temple) : "\u5728\u5730\u5BFA\u89C2";
          const godName = o.god ? decodeURIComponent(o.god) : "\u6BBF\u524D\u795E\u660E";
          const img = o.img ? decodeURIComponent(o.img) : "";
          const religion = resolveIntroFaith(templeName, godName);
          const intro = INTRO_SETS[religion] || INTRO_SETS.folk;
          const last = (store.get("blessings") || [])[0];
          this.setData({
            templeName,
            godName,
            img,
            religion,
            introPhotos: intro.photos,
            introTag: intro.tag,
            introRole: intro.role,
            scenes: intro.scenes,
            wish: last && last.wish || "",
            name: store.get("profileName") || "",
            extras: proxy.EXTRAS.map(function(e) {
              return Object.assign({}, e, { on: false });
            }),
            total: proxy.BASE.price
          });
          wx.setNavigationBarTitle({ title: "\u5BFA\u89C2\u4EE3\u7948\u798F" });
          this.playIntro();
        },
        onUnload() {
          if (this.introTimer) clearInterval(this.introTimer);
          if (this.payTimer) clearTimeout(this.payTimer);
          if (this.replayTimer) clearTimeout(this.replayTimer);
        },
        // ---------- 开场动画 ----------
        playIntro() {
          const dur = 9.2;
          let p = 0;
          this.introTimer = setInterval(() => {
            p += 100 / (dur * 10);
            if (p >= 100) {
              p = 100;
              this.setData({ progress: 100 });
              clearInterval(this.introTimer);
              this.introTimer = null;
              this.setData({ step: "confirm" });
              return;
            }
            const scene = Math.min(3, Math.floor(p / 25));
            this.setData({ progress: Math.round(p), scene });
          }, 100);
        },
        skipIntro() {
          if (this.introTimer) clearInterval(this.introTimer);
          this.introTimer = null;
          this.setData({ step: "confirm", progress: 100 });
        },
        // ---------- 确认心意 ----------
        onWishInput(e) {
          this.setData({ wish: e.detail.value });
        },
        onNameInput(e) {
          this.setData({ name: e.detail.value });
        },
        toExtras() {
          const wish = (this.data.wish || "").trim();
          if (wish.length < 2) {
            wx.showToast({ title: "\u5148\u5199\u4E00\u53E5\u8981\u8BF4\u7684\u8BDD", icon: "none" });
            return;
          }
          this.setData({ step: "extras", wish });
        },
        // ---------- 增值服务 ----------
        toggleExtra(e) {
          const i = Number(e.currentTarget.dataset.index);
          const extras = this.data.extras.map(function(it, idx) {
            if (idx === i) return Object.assign({}, it, { on: !it.on });
            return it;
          });
          this.applyExtras(extras);
        },
        applyExtras(extras) {
          const picked = extras.filter(function(e) {
            return e.on;
          });
          let total = proxy.BASE.price;
          picked.forEach(function(p) {
            total += p.price;
          });
          const ship = picked.filter(function(p) {
            return p.k === "ship";
          }).length > 0;
          const old = store.get("shopAddress") || {};
          this.setData({
            extras,
            total,
            extraCount: picked.length,
            needAddress: ship,
            addr: this.data.needAddress ? this.data.addr : {
              name: old.name || this.data.addr.name,
              phone: old.phone || this.data.addr.phone,
              detail: old.detail || this.data.addr.detail
            }
          });
        },
        onAddr(e) {
          const k = e.currentTarget.dataset.k;
          const addr = Object.assign({}, this.data.addr);
          addr[k] = e.detail.value;
          this.setData({ addr });
        },
        // ---------- 付款 ----------
        goPay() {
          if (this.data.needAddress) {
            const a = this.data.addr || {};
            const name = (a.name || "").trim();
            const phone = (a.phone || "").trim();
            const detail = (a.detail || "").trim();
            if (!name) {
              wx.showToast({ title: "\u8BF7\u586B\u5199\u6536\u4EF6\u4EBA", icon: "none" });
              return;
            }
            if (!phone) {
              wx.showToast({ title: "\u8BF7\u586B\u5199\u624B\u673A\u53F7", icon: "none" });
              return;
            }
            if (!/^1\d{10}$/.test(phone)) {
              const digits = phone.replace(/\D/g, "").length;
              wx.showToast({
                title: digits < 11 ? "\u624B\u673A\u53F7\u8FD8\u5DEE " + (11 - digits) + " \u4F4D" : "\u8BF7\u68C0\u67E5\u624B\u673A\u53F7",
                icon: "none"
              });
              return;
            }
            if (!detail) {
              wx.showToast({ title: "\u8BF7\u586B\u5199\u8BE6\u7EC6\u5730\u5740", icon: "none" });
              return;
            }
          }
          this.setData({ step: "pay" });
        },
        backExtras() {
          this.setData({ step: "extras" });
        },
        confirmPay() {
          this.setData({ paying: true });
          this.payTimer = setTimeout(() => {
            this.createOrder();
          }, 1400);
        },
        createOrder() {
          const picked = this.data.extras.filter(function(e) {
            return e.on;
          });
          const now = Date.now();
          const order = {
            no: "DX" + String(now).slice(-8),
            temple: this.data.templeName,
            god: this.data.godName,
            regionIndex: themeUtil.regionIndex(),
            image: this.data.img,
            wish: (this.data.wish || "").trim(),
            name: (this.data.name || "").trim() || "\u798F\u4E3B001",
            extras: picked.map(function(p) {
              return p.k;
            }),
            extrasNames: picked.map(function(p) {
              return p.name;
            }),
            extrasText: picked.length ? picked.map(function(p) {
              return p.name;
            }).join(" \xB7 ") : "",
            total: this.data.total,
            addr: this.data.needAddress ? this.data.addr : null,
            createdAt: now,
            status: "wait",
            videoUrl: "",
            videoPoster: "",
            videoDuration: ""
          };
          const list = store.get("proxyOrders") || [];
          list.unshift(order);
          store.set("proxyOrders", list.slice(0, 20));
          const st = proxy.statusOf(order);
          const faith = resolveIntroFaith(order.temple, order.god);
          const intro = INTRO_SETS[faith] || INTRO_SETS.folk;
          const poster = intro.photos && intro.photos[3] || order.image || "";
          this.setData({
            paying: false,
            step: "done",
            order: Object.assign({}, order),
            status: st,
            role: intro.role,
            createdText: formatCreated(order.createdAt),
            priceRows: buildPriceRows(order),
            replaySrc: intro.replay || "",
            replayPoster: poster,
            replayDuration: "00:11",
            showVideo: false,
            videoIsDemo: true
          });
        },
        playReplay() {
          if (!this.data.replaySrc) {
            wx.showToast({ title: "\u5F71\u50CF\u8FD8\u5728\u56DE\u4F20\uFF0C\u8BF7\u7A0D\u540E\u518D\u770B", icon: "none" });
            return;
          }
          this.setData({ showVideo: true });
        },
        onReplayError() {
          this.setData({ showVideo: false });
          wx.showToast({ title: "\u5F71\u50CF\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5", icon: "none" });
        },
        replayAgain() {
          this.setData({ showVideo: false });
          wx.pageScrollTo({ selector: "#replayCard", duration: 260 });
          this.replayTimer = setTimeout(() => {
            this.setData({ showVideo: true });
          }, 320);
        },
        goService() {
          const order = this.data.order || {};
          const q = [];
          if (order.no) q.push("no=" + encodeURIComponent(order.no));
          if (order.temple) q.push("temple=" + encodeURIComponent(order.temple));
          const url = "/pages/service/service" + (q.length ? "?" + q.join("&") : "");
          wx.navigateTo({
            url,
            fail: (err) => {
              console.error("\u5BA2\u670D\u9875 navigateTo \u5931\u8D25", err);
              wx.redirectTo({
                url,
                fail: (err2) => {
                  console.error("\u5BA2\u670D\u9875 redirectTo \u4E5F\u5931\u8D25", err2);
                  wx.showToast({ title: "\u5BA2\u670D\u9875\u6682\u65F6\u6253\u4E0D\u5F00\uFF0C\u8BF7\u91CD\u65B0\u7F16\u8BD1\u540E\u518D\u8BD5", icon: "none" });
                }
              });
            }
          });
        },
        backHome() {
          wx.switchTab({ url: "/pages/home/home" });
        },
        noop() {
        }
      });
    }
  });

  // ../拜神GO小程序原型11.19/pkgRegion/pages/region/region.js
  var require_region = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/pkgRegion/pages/region/region.js"() {
      var app = getApp();
      var data = require_data();
      var store = require_store();
      var themeUtil = require_theme();
      Page({
        data: {
          top: 20,
          navHeight: 44,
          canBack: false,
          regions: [],
          pendingIndex: 0,
          pending: {},
          theme: {}
        },
        onLoad(query) {
          const idx = store.get("region");
          const start = typeof idx === "number" && idx >= 0 ? idx : 0;
          const regions = data.regions.map(function(r, i) {
            return {
              name: r.name,
              subtitle: r.subtitle,
              godImg: data.deities[r.god] ? data.deities[r.god].img : "",
              primary: r.primary,
              accent: r.accent,
              accentText: themeUtil.inkOn(r.primary, r.accent)
            };
          });
          this.setData({
            top: app.globalData.statusBarTop,
            navHeight: app.globalData.navHeight,
            canBack: query && query.mode === "switch",
            regions,
            pendingIndex: start,
            pending: regions[start],
            theme: themeUtil.themeOf(data.regions[start])
          });
        },
        // 没有确认按钮：点到哪个区就立刻生效，再自动往下走
        choose(e) {
          if (this._going) return;
          const index = Number(e.currentTarget.dataset.index);
          this.setData({
            pendingIndex: index,
            pending: this.data.regions[index],
            theme: themeUtil.themeOf(data.regions[index])
          });
          store.set("region", index);
          themeUtil.applyTabBar(themeUtil.themeOf(data.regions[index]));
          this._going = true;
          const that = this;
          setTimeout(function() {
            that._going = false;
            if (that.data.canBack) {
              wx.navigateBack();
            } else {
              wx.navigateTo({ url: "/pkgRegion/pages/faith/faith?mode=onboard" });
            }
          }, 200);
        },
        back() {
          wx.navigateBack();
        }
      });
    }
  });

  // ../拜神GO小程序原型11.19/pkgRegion/pages/faith/faith.js
  var require_faith = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/pkgRegion/pages/faith/faith.js"() {
      var store = require_store();
      var data = require_data();
      var themeUtil = require_theme();
      Page({
        data: {
          theme: {},
          mode: "onboard",
          regionName: "",
          options: [],
          selected: [],
          allSelected: false
        },
        onShow() {
          const theme = themeUtil.themeOf();
          this.setData({ theme });
          themeUtil.applyPageChrome(theme);
        },
        onLoad(query) {
          const region = themeUtil.getRegion();
          const saved = store.get("faiths") || [];
          const options = data.faithOptions.map(function(f) {
            const d = data.deities[f.god];
            return {
              id: f.id,
              name: f.name,
              subtitle: f.subtitle,
              desc: f.desc,
              img: d ? d.img : "",
              checked: saved.indexOf(f.id) >= 0
            };
          });
          this.setData({
            theme: themeUtil.themeOf(region),
            mode: query && query.mode || "onboard",
            regionName: region.name,
            options,
            selected: saved.slice(0),
            allSelected: saved.length === data.faithOptions.length
          });
        },
        toggle(e) {
          const id = e.currentTarget.dataset.id;
          const selected = this.data.selected.slice(0);
          const i = selected.indexOf(id);
          if (i >= 0) selected.splice(i, 1);
          else selected.push(id);
          store.set("faiths", selected);
          this.setData({
            selected,
            options: this.data.options.map(function(o) {
              return {
                id: o.id,
                name: o.name,
                subtitle: o.subtitle,
                desc: o.desc,
                img: o.img,
                checked: selected.indexOf(o.id) >= 0
              };
            }),
            allSelected: selected.length === data.faithOptions.length
          });
        },
        toggleAll() {
          const all = this.data.allSelected ? [] : data.faithOptions.map(function(f) {
            return f.id;
          });
          store.set("faiths", all);
          this.setData({
            selected: all,
            allSelected: all.length === data.faithOptions.length,
            options: this.data.options.map(function(o) {
              return {
                id: o.id,
                name: o.name,
                subtitle: o.subtitle,
                desc: o.desc,
                img: o.img,
                checked: all.indexOf(o.id) >= 0
              };
            })
          });
        },
        finish() {
          if (!this.data.selected.length) {
            wx.showToast({ title: "\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u79CD", icon: "none" });
            return;
          }
          store.set("faiths", this.data.selected);
          const region = themeUtil.getRegion();
          themeUtil.applyTabBar(themeUtil.themeOf(region));
          if (this.data.mode === "onboard") {
            wx.reLaunch({ url: "/pages/home/home" });
          } else {
            wx.navigateBack();
          }
        }
      });
    }
  });

  // ../拜神GO小程序原型11.19/pkgRegion/pages/calendar/calendar.js
  var require_calendar = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/pkgRegion/pages/calendar/calendar.js"() {
      var store = require_store();
      var themeUtil = require_theme();
      var util = require_util();
      var cultureUtil = require_culture();
      var WEEK_LABELS = ["\u4E00", "\u4E8C", "\u4E09", "\u56DB", "\u4E94", "\u516D", "\u65E5"];
      Page({
        data: {
          theme: {},
          subtitle: "",
          weekText: "",
          ganZhi: "",
          monthLabels: WEEK_LABELS,
          weekLabels: WEEK_LABELS,
          weekDays: [],
          cells: [],
          monthLabel: "",
          calendarMode: false,
          monthOffset: 0,
          sel: { year: 2026, month: 0, day: 1, dayText: "01" },
          almanac: { yi: [], ji: [], motto: "" },
          jiText: "",
          weather: { condition: "", temperature: 0, wind: "" },
          today: { y: 0, m: 0, d: 0 },
          teasers: [],
          phrase: {}
        },
        onLoad() {
          const now = /* @__PURE__ */ new Date();
          const region = themeUtil.getRegion();
          this.now = new Date(now.getFullYear(), now.getMonth(), now.getDate());
          this.setData({
            theme: themeUtil.themeOf(region),
            subtitle: region.subtitle,
            today: { y: now.getFullYear(), m: now.getMonth(), d: now.getDate() },
            weather: util.mockWeather(now, region),
            ganZhi: util.ganZhiYear(now.getFullYear()) + "\u5E74"
          });
          const culture = cultureUtil.of(region.name);
          this.setData({
            teasers: culture.festivals.slice(0, 3),
            phrase: culture.phrase
          });
          this.build(this.now);
          themeUtil.applyTabBar(themeUtil.themeOf(region));
        },
        onShow() {
          const region = themeUtil.getRegion();
          this.setData({
            theme: themeUtil.themeOf(region),
            subtitle: region.subtitle
          });
          themeUtil.applyPageChrome(themeUtil.themeOf(region));
        },
        build(date) {
          const region = themeUtil.getRegion();
          const now = this.now || /* @__PURE__ */ new Date();
          const offset = (date.getFullYear() - now.getFullYear()) * 12 + (date.getMonth() - now.getMonth());
          const days = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
          const weekStart = new Date(now.getTime());
          weekStart.setDate(now.getDate() - (now.getDay() + 6) % 7);
          const weekDays = [];
          for (let i = 0; i < 7; i++) {
            const d = new Date(weekStart.getTime());
            d.setDate(weekStart.getDate() + i);
            const key = util.dateKey(d);
            weekDays.push({
              key,
              label: WEEK_LABELS[i],
              num: d.getDate(),
              isToday: d.getDate() === now.getDate() && d.getMonth() === now.getMonth(),
              selected: d.getFullYear() === date.getFullYear() && d.getMonth() === date.getMonth() && d.getDate() === date.getDate()
            });
          }
          const grid = util.monthGrid(date.getFullYear(), date.getMonth());
          const cells = grid.map(function(day) {
            return { day, selected: day === date.getDate() };
          });
          const almanac = util.mockAlmanac(date, region.name);
          this.setData({
            monthOffset: offset,
            sel: {
              year: date.getFullYear(),
              month: date.getMonth(),
              day: date.getDate(),
              dayText: util.pad(date.getDate())
            },
            weekText: util.WEEK[date.getDay()],
            weekDays,
            cells,
            monthLabel: date.getFullYear() + " \u5E74 " + (date.getMonth() + 1) + " \u6708",
            almanac,
            jiText: almanac.ji.join(" \xB7 "),
            ganZhi: util.ganZhiYear(date.getFullYear()) + "\u5E74"
          });
          this.curDate = date;
        },
        pickWeek(e) {
          const key = e.currentTarget.dataset.key;
          const parts = key.split("-");
          const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
          this.build(d);
        },
        pickCell(e) {
          const day = Number(e.currentTarget.dataset.day);
          if (!day) return;
          const base = new Date(this.curDate.getFullYear(), this.curDate.getMonth(), day);
          this.build(base);
        },
        shiftMonth(e) {
          const step = Number(e.currentTarget.dataset.step);
          const base = new Date(
            this.curDate.getFullYear(),
            this.curDate.getMonth() + step,
            this.curDate.getDate()
          );
          const days = new Date(base.getFullYear(), base.getMonth() + 1, 0).getDate();
          this.build(new Date(base.getFullYear(), base.getMonth(), Math.min(base.getDate(), days)));
        },
        toggleMonth() {
          this.setData({ calendarMode: !this.data.calendarMode });
        },
        openCulture() {
          wx.navigateTo({ url: "/pkgRegion/pages/culture/culture" });
        },
        onShareAppMessage() {
          return { title: "\u65E5\u65E5\u662F\u597D\u65E5 \xB7 \u62DC\u795EGO", path: "/pkgRegion/pages/calendar/calendar" };
        }
      });
    }
  });

  // ../拜神GO小程序原型11.19/pkgRegion/pages/culture/culture.js
  var require_culture2 = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/pkgRegion/pages/culture/culture.js"() {
      var themeUtil = require_theme();
      var cultureUtil = require_culture();
      Page({
        data: {
          theme: {},
          cultureTitle: "",
          culture: {}
        },
        onShow() {
          const theme = themeUtil.themeOf();
          this.setData({ theme });
          themeUtil.applyPageChrome(theme);
        },
        onLoad() {
          const region = themeUtil.getRegion();
          const theme = themeUtil.themeOf(region);
          const culture = cultureUtil.of(region.name);
          this.setData({
            theme,
            cultureTitle: region.name + "\u7684\u8282\u4FD7\u4E0E\u4F9B\u684C",
            culture
          });
          wx.setNavigationBarTitle({ title: region.name + "\u6C11\u4FD7\u5C0F\u8BB0" });
        }
      });
    }
  });

  // ../拜神GO小程序原型11.19/pkgRegion/pages/history/history.js
  var require_history = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/pkgRegion/pages/history/history.js"() {
      var store = require_store();
      var themeUtil = require_theme();
      var data = require_data();
      var WEEK = ["\u65E5", "\u4E00", "\u4E8C", "\u4E09", "\u56DB", "\u4E94", "\u516D"];
      var MATTERS = ["\u5168\u90E8", "\u5E73\u5B89", "\u5065\u5EB7", "\u4E8B\u4E1A", "\u5B66\u4E1A", "\u8D22\u5BCC", "\u7231\u60C5"];
      var USERNAME = "\u798F\u4E3B001";
      var CLOUD_TERMS = [
        ["\u5E73\u5B89", 5],
        ["\u5065\u5EB7", 3],
        ["\u5BB6\u4EBA", 3],
        ["\u987A\u9042", 2],
        ["\u6E29\u6696", 2],
        ["\u6709\u5149", 1],
        ["\u5DE5\u4F5C", 2],
        ["\u987A\u5229", 2],
        ["\u597D\u4E8B", 2],
        ["\u53D1\u751F", 1],
        ["\u4E8B\u4E1A", 2],
        ["\u5B66\u4E1A", 2],
        ["\u8FDB\u6B65", 1],
        ["\u8D22\u5BCC", 1],
        ["\u8D22\u8FD0", 1],
        ["\u5982\u610F", 1],
        ["\u7231\u60C5", 1],
        ["\u59FB\u7F18", 1],
        ["\u548C\u5408", 1],
        ["\u56E2\u5706", 1],
        ["\u6B22\u559C", 1],
        ["\u5B89\u5FC3", 1],
        ["\u5FC3\u613F", 1],
        ["\u6240\u613F", 1],
        ["\u6210\u771F", 1],
        ["\u65E5\u5B50", 1],
        ["\u751F\u6D3B", 1],
        ["\u7236\u6BCD", 1],
        ["\u5B69\u5B50", 1],
        ["\u8003\u8BD5", 1],
        ["\u5347\u804C", 1]
      ];
      var CLOUD_BIG = [
        [39.1, 24.45, 49, 0],
        [78.37, 23.32, 42, 0],
        [74.76, 31.23, 37, 0],
        [59.66, 28.8, 34, 0],
        [18.08, 27.95, 32, 1],
        [59.41, 13.14, 31, 0],
        [62.54, 36.09, 28, 0],
        [37.9, 46.81, 27, 0],
        [76.26, 44.97, 26, 1],
        [22.64, 19.96, 25, 0],
        [69.84, 47.14, 24, 0],
        [37.6, 12.21, 23, 1],
        [26.8, 24.05, 22, 0],
        [24.49, 35.89, 21, 0]
      ];
      var CLOUD_SMALL = [
        [51.74, 71.14, 21, 1],
        [44.03, 69.02, 21, 0],
        [27.9, 52.31, 21, 0],
        [56.76, 93.62, 21, 1],
        [86.02, 47.84, 21, 0],
        [51.34, 90.58, 21, 0],
        [61.26, 43.74, 21, 1],
        [45.93, 75.77, 21, 0],
        [45.86, 35.27, 21, 0],
        [46.44, 60.5, 21, 0],
        [53.78, 42.26, 21, 0],
        [51.12, 95.37, 21, 0],
        [42.81, 51.35, 21, 0],
        [78.11, 13.92, 21, 0],
        [52.26, 20.12, 21, 1],
        [29.6, 42.69, 21, 0],
        [57.24, 52.08, 21, 0],
        [46.92, 54.94, 21, 0],
        [30.76, 48.63, 21, 0],
        [47.01, 65.46, 21, 0],
        [49.65, 80.04, 21, 0],
        [21.4, 16.28, 21, 0],
        [12.57, 47.75, 21, 0],
        [21.55, 47.58, 21, 0],
        [84.27, 38.11, 21, 0],
        [56.95, 58.64, 21, 0],
        [72.25, 39.82, 21, 1],
        [76, 53.09, 21, 1],
        [56.92, 63.12, 21, 0],
        [34.22, 4.23, 20, 0],
        [41.95, 41.57, 20, 0],
        [68.13, 25.8, 20, 0],
        [23.82, 39.39, 20, 0],
        [11.75, 44.21, 20, 0],
        [42.68, 93.16, 20, 1],
        [59.78, 67.57, 20, 0],
        [46.79, 16.49, 20, 1],
        [67.15, 51.5, 20, 0],
        [88.85, 43.97, 20, 0],
        [53.04, 86.8, 20, 0],
        [77.59, 38.13, 20, 1],
        [18.26, 9.45, 20, 0],
        [36.64, 18.44, 20, 0],
        [43.68, 86.21, 20, 1],
        [35.36, 38.68, 20, 0],
        [55.16, 72.34, 20, 1],
        [40.56, 32.32, 20, 1],
        [29.43, 17.46, 20, 0],
        [84.35, 56.23, 20, 0],
        [56.08, 45.56, 20, 0],
        [45.75, 31.5, 19, 0],
        [36.18, 58.68, 19, 0],
        [81.79, 44.67, 19, 0],
        [17.55, 52.2, 19, 0],
        [18.32, 43.09, 19, 0],
        [22.99, 56.27, 19, 0],
        [33.15, 33.38, 19, 0],
        [76.82, 62.3, 19, 1],
        [12.95, 35.13, 19, 0],
        [66.33, 42.31, 19, 0],
        [91.53, 36.47, 19, 1],
        [61.04, 18.1, 19, 0],
        [8.58, 51.42, 19, 0],
        [68.59, 60.72, 19, 0],
        [16.1, 38.94, 19, 0],
        [5.32, 45.99, 19, 1],
        [28.13, 28.54, 19, 0],
        [38.37, 63.64, 19, 1],
        [92.56, 23.27, 18, 0],
        [52.8, 35.07, 18, 0],
        [48.44, 85.64, 18, 1],
        [62.71, 53.16, 18, 1],
        [81.1, 52.01, 18, 0],
        [29.62, 9.55, 18, 0],
        [28.89, 13.17, 18, 0],
        [48, 38.93, 18, 0],
        [37.83, 55.53, 18, 0],
        [51.02, 49.87, 18, 1],
        [46.4, 94.98, 18, 1],
        [45.14, 72.59, 18, 0],
        [56.79, 8.29, 18, 0],
        [51.8, 26.56, 18, 1],
        [12.04, 19.77, 18, 0],
        [10.93, 27.63, 18, 0],
        [54.56, 78.47, 18, 1],
        [90.82, 51.15, 18, 1],
        [52.29, 58.37, 18, 1],
        [84.06, 29.54, 18, 1],
        [3.46, 36.74, 18, 1],
        [53, 83.68, 18, 0],
        [10.11, 32.26, 18, 0],
        [9.81, 40.53, 18, 0],
        [28.39, 55.57, 17, 0],
        [47.94, 26.08, 17, 1],
        [45.28, 47.35, 17, 0],
        [18.44, 35.56, 17, 0],
        [44.03, 7.86, 17, 0],
        [36.11, 43.26, 17, 0],
        [91.55, 18.45, 17, 0],
        [89.63, 15.43, 17, 0],
        [83.15, 41.09, 17, 0],
        [61.93, 4.55, 17, 1],
        [40.62, 13.92, 17, 1],
        [48.09, 10.13, 17, 1],
        [47.55, 44.06, 17, 0],
        [66.62, 11.87, 17, 0],
        [23.84, 43.12, 17, 0],
        [52.32, 64.73, 17, 1],
        [31.9, 59.55, 17, 1],
        [64.29, 47, 17, 1],
        [69.12, 3.86, 17, 0],
        [70.63, 9.22, 17, 0],
        [25.25, 4.86, 17, 0],
        [65.31, 16.37, 17, 1],
        [59.64, 22.56, 17, 0],
        [65.29, 22.44, 17, 0],
        [51.98, 12.94, 17, 0],
        [66.83, 31.26, 17, 1],
        [52.28, 2.46, 17, 0],
        [88.84, 27.67, 17, 0],
        [62.83, 32.65, 16, 0],
        [66.26, 63.76, 16, 0],
        [96.07, 35.52, 16, 0],
        [60.23, 49.06, 16, 0],
        [43.18, 80.55, 16, 1],
        [10.2, 11.29, 16, 1],
        [53.56, 38.67, 16, 0],
        [81.13, 9.05, 16, 1],
        [13.06, 56.57, 16, 1],
        [27.28, 32, 16, 0],
        [33.5, 29.42, 16, 0],
        [73.01, 51.72, 16, 1],
        [63.02, 59.4, 16, 0],
        [69.33, 15.21, 16, 0],
        [7.68, 37.8, 16, 0],
        [94.71, 50.35, 16, 0],
        [38.02, 51.4, 16, 1],
        [88.21, 33.2, 16, 1],
        [57.67, 55.35, 16, 0],
        [22.43, 51.77, 16, 1],
        [9.89, 16.39, 16, 0],
        [41.54, 60.47, 16, 1],
        [7.41, 24.11, 16, 0],
        [48.33, 4.93, 16, 1],
        [70.79, 35.39, 16, 0],
        [29.94, 39.02, 16, 0]
      ];
      var CLOUD_FILLERS = [
        "\u559C\u4E50",
        "\u65E0\u5FE7",
        "\u5E38\u5B89",
        "\u6E05\u6B22",
        "\u987A\u610F",
        "\u798F\u81F3",
        "\u5C81\u5C81",
        "\u7686\u5F97",
        "\u6625\u6696",
        "\u82B1\u5F00",
        "\u6708\u5706",
        "\u4EBA\u5B89",
        "\u5FC3\u8BDA",
        "\u613F\u6210",
        "\u7236\u6BCD",
        "\u5B69\u5B50",
        "\u8003\u8BD5",
        "\u5347\u804C",
        "\u59FB\u7F18",
        "\u548C\u5408",
        "\u6B22\u559C",
        "\u5B89\u5FC3",
        "\u5FC3\u613F",
        "\u6240\u613F",
        "\u6210\u771F",
        "\u751F\u6D3B",
        "\u5DE5\u4F5C",
        "\u987A\u5229",
        "\u597D\u4E8B",
        "\u53D1\u751F",
        "\u8FDB\u6B65",
        "\u8D22\u8FD0",
        "\u5982\u610F",
        "\u9759\u597D",
        "\u5B89\u7136",
        "\u77E5\u8DB3",
        "\u6E29\u67D4",
        "\u5149\u4EAE",
        "\u671D\u5915",
        "\u56DB\u5B63",
        "\u957F\u4E50",
        "\u672A\u592E",
        "\u5EB7\u5065",
        "\u76F8\u805A",
        "\u966A\u4F34",
        "\u60E6\u5FF5",
        "\u7275\u6302",
        "\u671F\u5F85",
        "\u76F8\u9022",
        "\u826F\u8FB0",
        "\u7F8E\u666F",
        "\u6709\u4F59",
        "\u4E30\u8DB3",
        "\u8E0F\u5B9E",
        "\u4ECE\u5BB9",
        "\u6674\u6717",
        "\u5FAE\u98CE",
        "\u65B0\u5C81",
        "\u65E7\u53CB",
        "\u5F52\u5BB6",
        "\u706F\u706B",
        "\u996D\u9999",
        "\u7761\u597D",
        "\u5C11\u5FE7",
        "\u591A\u559C",
        "\u5E38\u89C1",
        "\u7B11\u989C",
        "\u81EA\u5728",
        "\u677E\u5F1B",
        "\u6709\u76FC",
        "\u6709\u5F97",
        "\u65E0\u865E",
        "\u65E0\u6059",
        "\u987A\u5FC3",
        "\u9042\u610F",
        "\u4E30\u5E74",
        "\u597D\u68A6",
        "\u4F73\u97F3",
        "\u5C0F\u6EE1",
        "\u957F\u5B89",
        "\u6E29\u6696",
        "\u5E73\u548C",
        "\u8212\u5C55",
        "\u660E\u4EAE",
        "\u8F7B\u76C8",
        "\u7A33\u59A5",
        "\u5706\u6EE1",
        "\u548C\u987A",
        "\u5B81\u9759",
        "\u7518\u751C",
        "\u6E05\u6F88",
        "\u5BBD\u88D5",
        "\u6B65\u6B65",
        "\u9AD8\u5347",
        "\u91D1\u699C",
        "\u9898\u540D",
        "\u5BCC\u8D35",
        "\u5409\u7965",
        "\u5B89\u5EB7",
        "\u798F\u6C14",
        "\u597D\u8FD0",
        "\u6210\u529F",
        "\u6536\u83B7",
        "\u5E0C\u671B",
        "\u68A6\u60F3",
        "\u8FDC\u65B9",
        "\u5F52\u9014",
        "\u6545\u4E61",
        "\u4EB2\u4EBA",
        "\u7231\u4EBA",
        "\u77E5\u5DF1",
        "\u91CD\u9022",
        "\u76F8\u4F34",
        "\u76F8\u5B88",
        "\u767D\u5934",
        "\u540C\u5FC3",
        "\u6267\u624B",
        "\u6210\u5BB6",
        "\u7ACB\u4E1A",
        "\u5B89\u7A33",
        "\u6E05\u6717",
        "\u660E\u5A9A",
        "\u67D4\u8F6F",
        "\u575A\u97E7",
        "\u52C7\u6562",
        "\u5766\u8361",
        "\u771F\u8BDA",
        "\u5584\u826F",
        "\u70ED\u5FF1",
        "\u5929\u771F",
        "\u53EF\u7231",
        "\u73CD\u8D35",
        "\u503C\u5F97",
        "\u88AB\u7231",
        "\u81EA\u7231",
        "\u81EA\u7531",
        "\u5FEB\u4E50",
        "\u5E78\u798F",
        "\u6EE1\u8DB3",
        "\u611F\u6069",
        "\u73CD\u60DC",
        "\u5F53\u4E0B",
        "\u660E\u5929",
        "\u4EE5\u540E",
        "\u5E74\u5E74",
        "\u6708\u6708",
        "\u65E5\u65E5",
        "\u65F6\u65F6",
        "\u5904\u5904",
        "\u4EBA\u4EBA",
        "\u5BB6\u5BB6",
        "\u6237\u6237",
        "\u4E8B\u4E8B",
        "\u4EF6\u4EF6",
        "\u6869\u6869"
      ];
      function pad2(n) {
        return n < 10 ? "0" + n : "" + n;
      }
      function dayKey(d) {
        return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
      }
      function greetingOf(hour) {
        if (hour < 5) return "\u591C\u6DF1\u4E86";
        if (hour < 11) return "\u4E0A\u5348\u597D";
        if (hour < 14) return "\u4E2D\u5348\u597D";
        if (hour < 18) return "\u4E0B\u5348\u597D";
        return "\u665A\u4E0A\u597D";
      }
      function wishTreeOf(list) {
        const text = list.map(function(b) {
          return (b.wish || "") + " " + (b.matter || "");
        }).join(" ");
        const scored = CLOUD_TERMS.map(function(t, i) {
          const count = text.split(t[0]).length - 1;
          if (!count) return null;
          return { word: t[0], score: count * 2 + t[1], order: i };
        }).filter(function(t) {
          return !!t;
        }).sort(function(a, b) {
          return b.score - a.score || a.order - b.order;
        });
        if (!scored.length) return [];
        const used = {};
        const cloud = CLOUD_BIG.map(function(slot, i) {
          const real = scored[i];
          const word = real ? real.word : CLOUD_FILLERS[i];
          used[word] = 1;
          return {
            word,
            left: slot[0],
            top: slot[1],
            size: slot[2],
            dir: slot[3] ? "v" : "h",
            tone: i < 3 ? 0 : i < 7 ? 1 : 2,
            opacity: real ? Math.round((0.86 + (1 - i / CLOUD_BIG.length) * 0.14) * 100) / 100 : 0.72
          };
        });
        let fi = 0;
        CLOUD_SMALL.forEach(function(slot, i) {
          while (fi < CLOUD_FILLERS.length && used[CLOUD_FILLERS[fi]]) fi++;
          const word = fi < CLOUD_FILLERS.length ? CLOUD_FILLERS[fi++] : CLOUD_FILLERS[i % CLOUD_FILLERS.length];
          cloud.push({
            word,
            left: slot[0],
            top: slot[1],
            size: slot[2],
            dir: slot[3] ? "v" : "h",
            tone: i % 5 === 0 ? 1 : i % 3 === 0 ? 3 : 2,
            opacity: 0.56 + i % 4 * 0.04
          });
        });
        return cloud;
      }
      function offeringStatsOf(list) {
        const counts = {};
        list.forEach(function(b) {
          (b.offerings || []).forEach(function(name) {
            if (!name) return;
            counts[name] = (counts[name] || 0) + 1;
          });
        });
        const all = Object.keys(counts).map(function(name) {
          return { name, count: counts[name] };
        }).sort(function(a, b) {
          return b.count - a.count || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0);
        });
        const top = all.slice(0, 8);
        const max = top.length ? top[0].count : 1;
        return {
          rows: top.map(function(item, i) {
            return {
              rank: i + 1,
              name: item.name,
              count: item.count,
              width: Math.max(10, Math.round(item.count / max * 100)),
              isTop: i < 3
            };
          }),
          total: all.reduce(function(sum, item) {
            return sum + item.count;
          }, 0),
          distinct: all.length,
          more: Math.max(0, all.length - top.length)
        };
      }
      Page({
        data: {
          theme: {},
          name: USERNAME,
          greeting: "\u665A\u4E0A\u597D",
          dateLine: "",
          list: [],
          visible: [],
          fortune: 0,
          count: 0,
          monthCount: 0,
          weekCount: 0,
          templeCount: 0,
          trend: [],
          wishWords: [],
          offeringRows: [],
          offeringTotal: 0,
          offeringDistinct: 0,
          offeringMore: 0,
          matters: [],
          filter: "\u5168\u90E8",
          showBook: false,
          showRhythm: false,
          earliestTime: "",
          latestTime: ""
        },
        onShow() {
          try {
            const theme = themeUtil.themeOf();
            this.setData({ theme });
            themeUtil.applyPageChrome(theme);
            if (this._loaded) this.refresh();
          } catch (e) {
            console.error("history onShow", e);
          }
        },
        onLoad() {
          try {
            this.setData({ theme: themeUtil.themeOf() });
            this._loaded = true;
            this.refresh();
            if (wx.pageScrollTo) wx.pageScrollTo({ scrollTop: 0, duration: 0 });
          } catch (e) {
            console.error("history onLoad", e);
          }
        },
        refresh() {
          const now = /* @__PURE__ */ new Date();
          const raw = store.get("blessings") || [];
          const list = raw.map(function(b, i) {
            return Object.assign({}, b, {
              no: raw.length - i,
              deityImg: data.deities[b.deity] && data.deities[b.deity].img || b.deityImg || "",
              offeringsText: (b.offerings || []).join(" \xB7 "),
              shortTime: (b.time || "").split(" ")[0].slice(5),
              dateText: (b.time || "").split(" ")[0]
            });
          });
          this._all = list;
          const monthKey = now.getFullYear() + "-" + pad2(now.getMonth() + 1);
          const monthCount = list.filter(function(b) {
            return (b.time || "").slice(0, 7) === monthKey;
          }).length;
          const temples = {};
          list.forEach(function(b) {
            if (b.temple) temples[b.temple] = 1;
          });
          const templeCount = Object.keys(temples).length;
          const days = [];
          const values = [];
          let max = 1;
          for (let i = 0; i < 7; i++) {
            const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (6 - i));
            const key = dayKey(d);
            const value = list.filter(function(b) {
              return (b.time || "").slice(0, 10) === key;
            }).length;
            values.push(value);
            if (value > max) max = value;
          }
          for (let i = 0; i < 7; i++) {
            const back = 6 - i;
            const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - back);
            const key = dayKey(d);
            const value = values[i];
            days.push({
              key,
              label: back === 0 ? "\u4ECA" : "" + d.getDate(),
              week: "\u5468" + WEEK[d.getDay()],
              dateText: d.getMonth() + 1 + "." + d.getDate(),
              value,
              on: value > 0,
              today: back === 0,
              h: value ? 34 + Math.round(value / max * 112) : 8,
              miniH: value ? 12 + Math.round(value / max * 68) : 4
            });
          }
          const matters = MATTERS.map(function(name) {
            return {
              name,
              count: name === "\u5168\u90E8" ? list.length : list.filter(function(b) {
                return b.matter === name;
              }).length
            };
          });
          const filter = this.data.filter && matters.some(function(m) {
            return m.name === this.data.filter;
          }, this) ? this.data.filter : "\u5168\u90E8";
          const visible = this.filterList(list, filter);
          const dateLine = now.getMonth() + 1 + " \u6708 " + now.getDate() + " \u65E5 \xB7 \u5468" + WEEK[now.getDay()];
          const wishWords = wishTreeOf(list);
          const offerStats = offeringStatsOf(list);
          const timeList = list.map(function(b) {
            return b.time || "";
          }).filter(Boolean).sort();
          const earliestTime = timeList.length ? timeList[0].slice(0, 16) : "";
          const latestTime = timeList.length ? timeList[timeList.length - 1].slice(0, 16) : "";
          this.setData({
            name: USERNAME,
            greeting: greetingOf(now.getHours()),
            dateLine,
            list,
            visible,
            count: list.length,
            monthCount,
            weekCount: days.reduce(function(sum, d) {
              return sum + d.value;
            }, 0),
            templeCount,
            trend: days,
            wishWords,
            offeringRows: offerStats.rows,
            offeringTotal: offerStats.total,
            offeringDistinct: offerStats.distinct,
            offeringMore: offerStats.more,
            matters,
            filter,
            fortune: store.get("fortune"),
            earliestTime,
            latestTime
          });
        },
        filterList(list, filter) {
          if (!filter || filter === "\u5168\u90E8") return list;
          return list.filter(function(b) {
            return b.matter === filter;
          });
        },
        openRhythm() {
          this.setData({ showRhythm: true });
        },
        closeRhythm() {
          this.setData({ showRhythm: false });
        },
        openBook() {
          this.setData({ showBook: true });
        },
        closeBook() {
          this.setData({ showBook: false });
        },
        noop() {
        },
        pickMatter(e) {
          const name = e.currentTarget.dataset.name || "\u5168\u90E8";
          this.setData({
            filter: name,
            visible: this.filterList(this._all || [], name)
          });
        },
        again(e) {
          const name = e.currentTarget.dataset.temple;
          const god = e.currentTarget.dataset.god;
          const url = "/pkgFlow/pages/flow/flow?temple=" + encodeURIComponent(name || "") + (god ? "&god=" + encodeURIComponent(god) : "");
          this.setData({ showBook: false });
          wx.navigateTo({ url });
        },
        remove(e) {
          const id = e.currentTarget.dataset.id;
          wx.showModal({
            title: "\u5220\u9664\u8FD9\u6761\u5FC3\u613F\u8BB0\u5F55\uFF1F",
            content: "\u4EC5\u5220\u9664\u672C\u673A\u8BB0\u5F55\uFF0C\u65E0\u6CD5\u6062\u590D\u3002",
            confirmText: "\u5220\u9664",
            confirmColor: themeUtil.themeOf().primary,
            success: (res) => {
              if (!res.confirm) return;
              const raw = store.get("blessings") || [];
              store.set(
                "blessings",
                raw.filter(function(b) {
                  return b.id !== id;
                })
              );
              this.refresh();
              wx.showToast({ title: "\u5DF2\u5220\u9664", icon: "none" });
            }
          });
        },
        goFlow() {
          this.setData({ showBook: false });
          wx.navigateTo({ url: "/pkgFlow/pages/flow/flow" });
        },
        goTemples() {
          wx.switchTab({ url: "/pages/temples/temples" });
        }
      });
    }
  });

  // ../拜神GO小程序原型11.19/pkgShop/utils/temple-shop.js
  var require_temple_shop2 = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/pkgShop/utils/temple-shop.js"(exports, module) {
      module.exports = require_temple_shop();
    }
  });

  // ../拜神GO小程序原型11.19/pkgShop/pages/shop/shop.js
  var require_shop = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/pkgShop/pages/shop/shop.js"() {
      var store = require_store();
      var themeUtil = require_theme();
      var data = require_data();
      var templeShop = require_temple_shop2();
      Page({
        data: {
          theme: {},
          shops: [],
          cats: [],
          active: "\u5168\u90E8",
          list: [],
          count: 0,
          detail: null,
          shop: null,
          templeName: "",
          cartCount: 0,
          cartTotal: 0
        },
        onShow() {
          const theme = themeUtil.themeOf();
          this.setData({ theme });
          themeUtil.applyPageChrome(theme);
          this.syncCart();
        },
        onLoad(query) {
          const name = query && query.temple ? decodeURIComponent(query.temple) : "";
          this.all = [];
          if (!name) {
            const region = themeUtil.getRegion();
            const shops = region.temples.map(function(t) {
              const s = templeShop.shopOf(t);
              return {
                name: t.name,
                place: t.place,
                type: t.type,
                count: s.count,
                cover: s.items[0].img
              };
            });
            this.setData({
              theme: themeUtil.themeOf(),
              shops,
              shop: null,
              templeName: "",
              cats: [],
              list: [],
              count: 0
            });
            this.syncCart();
            return;
          }
          const found = templeShop.findTemple(data.regions, name);
          const shop = found ? templeShop.shopOf(found.temple) : null;
          this.all = shop ? shop.items : [];
          const cats = ["\u5168\u90E8"].concat(
            this.all.map(function(p) {
              return p.cat;
            }).filter(function(c, i, arr) {
              return arr.indexOf(c) === i;
            })
          );
          this.setData({
            theme: themeUtil.themeOf(),
            shops: [],
            shop,
            templeName: name,
            cats,
            active: "\u5168\u90E8",
            list: this.all,
            count: this.all.length
          });
          this.syncCart();
        },
        /* ---------------- 货架 ---------------- */
        filterCat(e) {
          const cat = e.currentTarget.dataset.cat;
          const list = cat === "\u5168\u90E8" ? this.all : this.all.filter(function(p) {
            return p.cat === cat;
          });
          this.setData({ active: cat, list });
        },
        openDetail(e) {
          const id = e.currentTarget.dataset.id;
          const item = this.all.filter(function(p) {
            return String(p.id) === String(id);
          })[0];
          if (!item) return;
          this.setData({ detail: Object.assign({}, item, { num: 1 }) });
        },
        closeDetail() {
          this.setData({ detail: null });
        },
        noop() {
        },
        /* ---------------- 购物车 ---------------- */
        syncCart() {
          const cart = store.get("shopCart") || [];
          let count = 0;
          let total = 0;
          cart.forEach(function(row) {
            count += row.qty || 0;
            total += (row.qty || 0) * (row.price || 0);
          });
          this.setData({ cartCount: count, cartTotal: Math.round(total * 100) / 100 });
        },
        addCart() {
          const item = this.data.detail;
          if (!item) return;
          const cart = store.get("shopCart") || [];
          const temple = this.data.templeName || "";
          const key = String(item.id) + "@" + temple;
          const row = cart.filter(function(r) {
            return (r.key || String(r.id) + "@" + (r.temple || "")) === key;
          })[0];
          if (row) {
            row.qty += item.num || 1;
          } else {
            cart.push({
              id: item.id,
              key,
              qty: item.num || 1,
              name: item.name,
              price: item.price,
              img: item.img,
              temple
            });
          }
          store.set("shopCart", cart);
          this.syncCart();
          this.setData({ detail: null });
          wx.showToast({ title: "\u5DF2\u653E\u5165\u8D2D\u7269\u8F66", icon: "none" });
        },
        numStep(e) {
          const step = Number(e.currentTarget.dataset.step);
          const detail = this.data.detail;
          if (!detail) return;
          const num = Math.min(99, Math.max(1, (detail.num || 1) + step));
          this.setData({ "detail.num": num });
        },
        openCart() {
          wx.navigateTo({ url: "/pkgShop/pages/cart/cart" });
        },
        /* ---------------- 客服 ---------------- */
        openService() {
          wx.navigateTo({
            url: "/pages/service/service?from=shop&temple=" + encodeURIComponent(this.data.templeName || "")
          });
        },
        pickShop(e) {
          const name = e.currentTarget.dataset.name;
          wx.navigateTo({ url: "/pkgShop/pages/shop/shop?temple=" + encodeURIComponent(name) });
        },
        onShareAppMessage() {
          return {
            title: this.data.shop ? this.data.shop.title : "\u62DC\u795EGO \xB7 \u5BFA\u89C2\u6587\u521B",
            path: "/pkgShop/pages/shop/shop" + (this.data.templeName ? "?temple=" + encodeURIComponent(this.data.templeName) : "")
          };
        }
      });
    }
  });

  // ../拜神GO小程序原型11.19/pkgShop/pages/cart/cart.js
  var require_cart = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/pkgShop/pages/cart/cart.js"() {
      var store = require_store();
      var themeUtil = require_theme();
      var util = require_util();
      var catalog = require_shop_catalog();
      var EMPTY_ADDR = { name: "", phone: "", city: "", detail: "" };
      function money(n) {
        return Math.round(n * 100) / 100;
      }
      Page({
        data: {
          theme: {},
          items: [],
          count: 0,
          total: 0,
          gain: 0,
          addr: EMPTY_ADDR,
          addrReady: false,
          paying: false
        },
        onShow() {
          const theme = themeUtil.themeOf();
          this.setData({ theme });
          themeUtil.applyPageChrome(theme);
          this.load();
        },
        load() {
          const cart = store.get("shopCart") || [];
          let count = 0;
          let total = 0;
          let repaired = false;
          const items = cart.map(function(row) {
            const hit = catalog.PRODUCTS.filter(function(x) {
              return String(x.i) === String(row.id);
            })[0];
            if (hit) {
              const fixedImg = catalog.productImg(hit.i);
              if (row.name !== hit.n || row.price !== hit.p || row.img !== fixedImg) {
                row.name = hit.n;
                row.price = hit.p;
                row.img = fixedImg;
                row.cat = row.cat || hit.c;
                repaired = true;
              }
            } else if (row.temple || !row.name) {
              if (!row.name && row.temple) row.name = "\u300C" + row.temple + "\u300D\u7948\u613F\u660E\u4FE1\u7247";
              if (!row.price) row.price = 22;
              if (!row.img) row.img = catalog.productImg(10);
              repaired = true;
            }
            count += row.qty || 0;
            total += (row.qty || 0) * (row.price || 0);
            return Object.assign({}, row, {
              key: row.key || String(row.id) + "@" + (row.temple || ""),
              line: money((row.qty || 0) * (row.price || 0))
            });
          });
          if (repaired) store.set("shopCart", cart);
          const addr = store.get("shopAddress") || EMPTY_ADDR;
          total = money(total);
          this.setData({
            items,
            count,
            total,
            gain: Math.min(150, Math.floor(total)),
            addr,
            addrReady: !!(addr.name && addr.phone && addr.city && addr.detail)
          });
        },
        step(e) {
          const key = e.currentTarget.dataset.key;
          const step = Number(e.currentTarget.dataset.step);
          const cart = store.get("shopCart") || [];
          const row = cart.filter(function(r) {
            return (r.key || String(r.id) + "@" + (r.temple || "")) === key;
          })[0];
          if (!row) return;
          row.qty = (row.qty || 0) + step;
          store.set(
            "shopCart",
            cart.filter(function(r) {
              return r.qty > 0;
            })
          );
          this.load();
        },
        remove(e) {
          const key = e.currentTarget.dataset.key;
          const next = (store.get("shopCart") || []).filter(function(r) {
            return (r.key || String(r.id) + "@" + (r.temple || "")) !== key;
          });
          store.set("shopCart", next);
          this.load();
        },
        clear() {
          const that = this;
          wx.showModal({
            title: "\u6E05\u7A7A\u8D2D\u7269\u8F66",
            content: "\u5DF2\u6311\u7684\u597D\u7269\u90FD\u4F1A\u79FB\u9664\u3002",
            confirmText: "\u6E05\u7A7A",
            confirmColor: "#C0453F",
            success: function(res) {
              if (!res.confirm) return;
              store.set("shopCart", []);
              that.load();
            }
          });
        },
        goShop() {
          wx.navigateTo({ url: "/pkgShop/pages/shop/shop" });
        },
        /* ---------------- 结算 ---------------- */
        toPay() {
          if (!this.data.count) return;
          this.setData({ paying: true });
        },
        closePay() {
          this.setData({ paying: false });
        },
        noop() {
        },
        onAddrInput(e) {
          const field = e.currentTarget.dataset.field;
          const value = e.detail.value;
          this.setData({ ["addr." + field]: value });
          const a = Object.assign({}, this.data.addr, { [field]: value });
          this.setData({ addrReady: !!(a.name && a.phone && a.city && a.detail) });
        },
        pickCity(e) {
          const value = (e.detail.value || []).join(" ");
          this.setData({ "addr.city": value });
          const a = Object.assign({}, this.data.addr, { city: value });
          this.setData({ addrReady: !!(a.name && a.phone && a.city && a.detail) });
        },
        submit() {
          const a = this.data.addr;
          if (!a.name.trim()) {
            wx.showToast({ title: "\u8BF7\u586B\u5199\u6536\u4EF6\u4EBA", icon: "none" });
            return;
          }
          if (!/^1\d{10}$/.test(a.phone)) {
            wx.showToast({ title: "\u8BF7\u586B\u5199 11 \u4F4D\u624B\u673A\u53F7", icon: "none" });
            return;
          }
          if (!a.city.trim()) {
            wx.showToast({ title: "\u8BF7\u9009\u62E9\u6240\u5728\u5730\u533A", icon: "none" });
            return;
          }
          if (!a.detail.trim()) {
            wx.showToast({ title: "\u8BF7\u586B\u5199\u8BE6\u7EC6\u5730\u5740", icon: "none" });
            return;
          }
          const items = this.data.items.map(function(p) {
            return {
              id: p.id,
              name: p.name,
              qty: p.qty,
              price: p.price,
              img: p.img,
              temple: p.temple || ""
            };
          });
          const orders = store.get("shopOrders") || [];
          const no = "BS" + String(Date.now()).slice(-8);
          orders.unshift({
            no,
            ts: Date.now(),
            time: (/* @__PURE__ */ new Date()).toLocaleString(),
            total: this.data.total,
            address: Object.assign({}, a),
            items
          });
          store.set("shopOrders", orders.slice(0, 20));
          store.set("shopAddress", a);
          const gain = this.data.gain;
          const before = store.get("fortune");
          store.set("fortune", before + gain);
          const records = store.get("fortuneRecords") || [];
          records.unshift({
            id: Date.now(),
            reason: "\u6587\u521B\u6D88\u8D39 \xB7 " + items.length + " \u79CD\u597D\u7269",
            amount: gain,
            date: util.dateKey(/* @__PURE__ */ new Date()),
            time: util.timeLabel(/* @__PURE__ */ new Date())
          });
          store.set("fortuneRecords", records.slice(0, 60));
          store.set("shopCart", []);
          this.setData({ paying: false });
          this.load();
          wx.showModal({
            title: "\u4E0B\u5355\u6210\u529F \xB7 \u798F\u6C14 +" + gain,
            content: "\u8BA2\u5355\u53F7 " + no + "\n\u5171 " + items.length + " \u79CD " + this.data.count + " \u4EF6\uFF0C\u5408\u8BA1 \xA5" + money(this.data.total) + "\n\n\u83B7\u5F97\u798F\u6C14 +" + gain + "\uFF0C\u5DF2\u8BA1\u5165\u4F60\u7684\u798F\u6811\uFF08\u73B0\u6709 " + (before + gain) + "\uFF09\u3002\n\u4E0B\u5355\u53EA\u8BB0\u5F55\u5728\u672C\u673A\uFF0C\u4E0D\u4F1A\u771F\u5B9E\u6263\u6B3E\u4E0E\u53D1\u8D27",
            showCancel: false,
            confirmText: "\u77E5\u9053\u4E86",
            confirmColor: themeUtil.themeOf().primary
          });
        }
      });
    }
  });

  // ../拜神GO小程序原型11.19/pkgPhoto/pages/blank/blank.js
  var require_blank = __commonJS({
    "../\u62DC\u795EGO\u5C0F\u7A0B\u5E8F\u539F\u578B11.19/pkgPhoto/pages/blank/blank.js"() {
      Page({ data: {} });
    }
  });

  // gen/entry.cjs
  var require_entry = __commonJS({
    "gen/entry.cjs"() {
      globalThis.__APP__ = { "pages": ["pages/splash/splash", "pages/home/home", "pages/community/community", "pages/tree/tree", "pages/temples/temples", "pages/profile/profile", "pages/favorites/favorites", "pages/service/service"], "tabBar": { "color": "#8c6c75", "selectedColor": "#DE0050", "backgroundColor": "#FDEEF4", "borderStyle": "white", "list": [{ "pagePath": "pages/temples/temples", "text": "\u5BFA\u89C2", "iconPath": "images/tab/temples.png", "selectedIconPath": "images/tab/temples-on.png" }, { "pagePath": "pages/tree/tree", "text": "\u798F\u6811", "iconPath": "images/tab/tree.png", "selectedIconPath": "images/tab/tree-on.png" }, { "pagePath": "pages/home/home", "text": "\u62DC\u62DC", "iconPath": "images/tab/home.png", "selectedIconPath": "images/tab/home-on.png" }, { "pagePath": "pages/community/community", "text": "\u793E\u533A", "iconPath": "images/tab/community.png", "selectedIconPath": "images/tab/community-on.png" }, { "pagePath": "pages/profile/profile", "text": "\u6211\u7684", "iconPath": "images/tab/me.png", "selectedIconPath": "images/tab/me-on.png" }] }, "window": { "navigationBarBackgroundColor": "#FDEEF4", "navigationBarTextStyle": "black", "navigationBarTitleText": "\u62DC\u795EGO", "backgroundColor": "#FDEEF4", "backgroundTextStyle": "dark", "enablePullDownRefresh": false }, "titles": { "pages/community/community": "\u62DC\u795E\u793E\u533A", "pages/tree/tree": "\u6211\u7684\u798F\u6811", "pages/temples/temples": "\u4E00\u65B9\u5BFA\u89C2", "pages/profile/profile": "\u6211\u7684", "pages/favorites/favorites": "\u6536\u85CF\u5BFA\u89C2", "pages/service/service": "\u8054\u7CFB\u5BA2\u670D", "pkgFlow/pages/temple/temple": "\u5BFA\u89C2", "pkgFlow/pages/event/event": "\u6D3B\u52A8\u8BE6\u60C5", "pkgProxy/pages/orders/orders": "\u4EE3\u7948\u798F\u8FDB\u5EA6", "pkgProxy/pages/proxy/proxy": "\u5BFA\u89C2\u4EE3\u7948\u798F", "pkgRegion/pages/faith/faith": "\u6587\u5316\u504F\u597D", "pkgRegion/pages/calendar/calendar": "\u65E5\u65E5\u662F\u597D\u65E5", "pkgRegion/pages/culture/culture": "\u6C11\u4FD7\u5C0F\u8BB0", "pkgRegion/pages/history/history": "\u7948\u798F\u8BB0\u5F55", "pkgShop/pages/shop/shop": "\u6587\u521B\u5546\u57CE", "pkgShop/pages/cart/cart": "\u8D2D\u7269\u8F66" }, "custom": { "pages/splash/splash": true, "pages/home/home": true, "pages/tree/tree": true, "pkgFlow/pages/flow/flow": true, "pkgRegion/pages/region/region": true }, "pageBg": { "pages/community/community": "#FDEEF4", "pages/temples/temples": "#FDEEF4", "pages/profile/profile": "#FDEEF4", "pages/favorites/favorites": "#FDEEF4", "pages/service/service": "#FBF4EF", "pkgFlow/pages/temple/temple": "#FDEEF4", "pkgProxy/pages/orders/orders": "#FBF4EF", "pkgProxy/pages/proxy/proxy": "#F1F6F6", "pkgRegion/pages/faith/faith": "#FDEEF4", "pkgRegion/pages/calendar/calendar": "#FDEEF4", "pkgRegion/pages/culture/culture": "#fffafc", "pkgRegion/pages/history/history": "#FDEEF4", "pkgShop/pages/shop/shop": "#FDEEF4" }, "topBg": { "pages/splash/splash": "#de0050", "pages/home/home": "#DE0050", "pages/community/community": "#FDEEF4", "pages/tree/tree": "#dcf2fb", "pages/temples/temples": "#FDEEF4", "pages/profile/profile": "#FDEEF4", "pages/favorites/favorites": "#FDEEF4", "pages/service/service": "#FBF4EF", "pkgFlow/pages/flow/flow": "#FDEEF4", "pkgFlow/pages/temple/temple": "#FDEEF4", "pkgProxy/pages/orders/orders": "#FBF4EF", "pkgProxy/pages/proxy/proxy": "#F1F6F6", "pkgRegion/pages/region/region": "#DF0752", "pkgRegion/pages/faith/faith": "#FDEEF4", "pkgRegion/pages/calendar/calendar": "#FDEEF4", "pkgRegion/pages/culture/culture": "#fdf8f2", "pkgRegion/pages/history/history": "#FDEEF4", "pkgShop/pages/shop/shop": "#FDEEF4" }, "textStyle": { "pages/splash/splash": "white", "pages/home/home": "white", "pages/community/community": "black", "pages/temples/temples": "black", "pages/profile/profile": "black", "pages/favorites/favorites": "black", "pages/service/service": "black", "pkgFlow/pages/flow/flow": "white", "pkgFlow/pages/temple/temple": "black", "pkgProxy/pages/orders/orders": "black", "pkgProxy/pages/proxy/proxy": "black", "pkgRegion/pages/region/region": "white", "pkgRegion/pages/faith/faith": "black", "pkgRegion/pages/calendar/calendar": "black", "pkgRegion/pages/culture/culture": "black", "pkgRegion/pages/history/history": "black", "pkgShop/pages/shop/shop": "black" } };
      globalThis.__PAGES__ = {};
      globalThis.__RENDERS__ = {};
      require_wx();
      globalThis.__RENDERS__["pages/splash/splash"] = require_pages_splash_splash();
      globalThis.__RENDERS__["pages/home/home"] = require_pages_home_home();
      globalThis.__RENDERS__["pages/community/community"] = require_pages_community_community();
      globalThis.__RENDERS__["pages/tree/tree"] = require_pages_tree_tree();
      globalThis.__RENDERS__["pages/temples/temples"] = require_pages_temples_temples();
      globalThis.__RENDERS__["pages/profile/profile"] = require_pages_profile_profile();
      globalThis.__RENDERS__["pages/favorites/favorites"] = require_pages_favorites_favorites();
      globalThis.__RENDERS__["pages/service/service"] = require_pages_service_service();
      globalThis.__RENDERS__["pkgFlow/pages/flow/flow"] = require_pkgFlow_pages_flow_flow();
      globalThis.__RENDERS__["pkgFlow/pages/temple/temple"] = require_pkgFlow_pages_temple_temple();
      globalThis.__RENDERS__["pkgFlow/pages/event/event"] = require_pkgFlow_pages_event_event();
      globalThis.__RENDERS__["pkgProxy/pages/orders/orders"] = require_pkgProxy_pages_orders_orders();
      globalThis.__RENDERS__["pkgProxy/pages/proxy/proxy"] = require_pkgProxy_pages_proxy_proxy();
      globalThis.__RENDERS__["pkgRegion/pages/region/region"] = require_pkgRegion_pages_region_region();
      globalThis.__RENDERS__["pkgRegion/pages/faith/faith"] = require_pkgRegion_pages_faith_faith();
      globalThis.__RENDERS__["pkgRegion/pages/calendar/calendar"] = require_pkgRegion_pages_calendar_calendar();
      globalThis.__RENDERS__["pkgRegion/pages/culture/culture"] = require_pkgRegion_pages_culture_culture();
      globalThis.__RENDERS__["pkgRegion/pages/history/history"] = require_pkgRegion_pages_history_history();
      globalThis.__RENDERS__["pkgShop/pages/shop/shop"] = require_pkgShop_pages_shop_shop();
      globalThis.__RENDERS__["pkgShop/pages/cart/cart"] = require_pkgShop_pages_cart_cart();
      globalThis.__RENDERS__["pkgPhoto/pages/blank/blank"] = require_pkgPhoto_pages_blank_blank();
      require_app();
      globalThis.__CURRENT_KEY__ = "pages/splash/splash";
      require_splash();
      globalThis.__CURRENT_KEY__ = "pages/home/home";
      require_home();
      globalThis.__CURRENT_KEY__ = "pages/community/community";
      require_community();
      globalThis.__CURRENT_KEY__ = "pages/tree/tree";
      require_tree();
      globalThis.__CURRENT_KEY__ = "pages/temples/temples";
      require_temples();
      globalThis.__CURRENT_KEY__ = "pages/profile/profile";
      require_profile();
      globalThis.__CURRENT_KEY__ = "pages/favorites/favorites";
      require_favorites();
      globalThis.__CURRENT_KEY__ = "pages/service/service";
      require_service();
      globalThis.__CURRENT_KEY__ = "pkgFlow/pages/flow/flow";
      require_flow();
      globalThis.__CURRENT_KEY__ = "pkgFlow/pages/temple/temple";
      require_temple();
      globalThis.__CURRENT_KEY__ = "pkgFlow/pages/event/event";
      require_event();
      globalThis.__CURRENT_KEY__ = "pkgProxy/pages/orders/orders";
      require_orders();
      globalThis.__CURRENT_KEY__ = "pkgProxy/pages/proxy/proxy";
      require_proxy2();
      globalThis.__CURRENT_KEY__ = "pkgRegion/pages/region/region";
      require_region();
      globalThis.__CURRENT_KEY__ = "pkgRegion/pages/faith/faith";
      require_faith();
      globalThis.__CURRENT_KEY__ = "pkgRegion/pages/calendar/calendar";
      require_calendar();
      globalThis.__CURRENT_KEY__ = "pkgRegion/pages/culture/culture";
      require_culture2();
      globalThis.__CURRENT_KEY__ = "pkgRegion/pages/history/history";
      require_history();
      globalThis.__CURRENT_KEY__ = "pkgShop/pages/shop/shop";
      require_shop();
      globalThis.__CURRENT_KEY__ = "pkgShop/pages/cart/cart";
      require_cart();
      globalThis.__CURRENT_KEY__ = "pkgPhoto/pages/blank/blank";
      require_blank();
      globalThis.__CURRENT_KEY__ = null;
    }
  });
  require_entry();
})();
