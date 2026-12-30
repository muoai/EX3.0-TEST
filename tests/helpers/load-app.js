"use strict";

// 零依賴測試載具：在 vm 沙箱中執行入口 HTML 的內嵌腳本。
// 僅於記憶體中注入匯出點，不修改任何檔案。
// 這是最小 DOM 模擬，不驗證版面、CSS 與真實瀏覽器行為。

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const rootDir = path.resolve(__dirname, "../..");
const version = JSON.parse(fs.readFileSync(path.join(rootDir, "VERSION.json"), "utf8"));

const EXPORTS = [
  "fmt", "parseNum", "getMetrics", "applyRounding", "escapeHtml",
  "getUnitWeightModuleResult", "getScaleMetrics", "parseScaleLine"
];

class FakeElement {
  constructor(attrs = {}) {
    this.id = attrs.id || "";
    this.value = attrs.value || "";
    this.textContent = "";
    this.innerHTML = "";
    this.disabled = false;
    this.readOnly = false;
    this.files = null;
    this.style = { setProperty() {} };
    this.dataset = {};
    for (const [k, v] of Object.entries(attrs)) {
      if (k.startsWith("data-")) {
        this.dataset[k.slice(5).replace(/-(\w)/g, (_, c) => c.toUpperCase())] = v;
      }
    }
    const classes = new Set((attrs.class || "").split(/\s+/).filter(Boolean));
    this.classList = {
      add: (c) => classes.add(c),
      remove: (c) => classes.delete(c),
      contains: (c) => classes.has(c),
      toggle: (c, force) => {
        const on = force === undefined ? !classes.has(c) : Boolean(force);
        if (on) classes.add(c); else classes.delete(c);
        return on;
      }
    };
    this.listeners = {};
  }
  addEventListener(type, fn) { (this.listeners[type] ||= []).push(fn); }
  emit(type, event = {}) {
    for (const fn of this.listeners[type] || []) fn({ target: this, ...event });
  }
  setAttribute() {}
  appendChild() {}
  removeChild() {}
  click() { this.emit("click"); }
  select() {}
}

function parseElements(markup) {
  const elements = [];
  for (const tag of markup.matchAll(/<[a-zA-Z][^<>]*>/g)) {
    const attrs = {};
    for (const a of tag[0].matchAll(/([\w-]+)\s*=\s*"([^"]*)"/g)) attrs[a[1]] = a[2];
    if (attrs.id || attrs.class) elements.push(new FakeElement(attrs));
  }
  return elements;
}

/**
 * @param {{ stored?: object|string, now?: string }} [options]
 *   stored：預先寫入 localStorage 的狀態；now：固定系統時間（ISO 8601）。
 */
function loadApp({ stored, now } = {}) {
  const html = fs.readFileSync(path.join(rootDir, version.entryFile), "utf8");
  const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const elements = parseElements(html.replace(/<script>[\s\S]*?<\/script>|<style>[\s\S]*?<\/style>/g, ""));
  const byId = new Map(elements.filter((e) => e.id).map((e) => [e.id, e]));

  const storage = new Map();
  if (stored !== undefined) {
    storage.set(version.storageKey, typeof stored === "string" ? stored : JSON.stringify(stored));
  }
  const downloads = [];
  let pendingBlob = null;

  const RealDate = Date;
  const FakeDate = now
    ? class extends RealDate {
        constructor(...args) { super(...(args.length ? args : [now])); }
      }
    : RealDate;

  const document = {
    body: new FakeElement(),
    documentElement: new FakeElement(),
    getElementById: (id) => byId.get(id) || null,
    querySelectorAll: (selector) => {
      if (!/^\.[\w-]+$/.test(selector)) throw new Error(`測試載具不支援選擇器: ${selector}`);
      return elements.filter((e) => e.classList.contains(selector.slice(1)));
    },
    createElement: () => {
      const node = new FakeElement();
      node.click = () => downloads.push({ filename: node.download, content: pendingBlob });
      return node;
    },
    execCommand: () => true
  };

  const sandbox = {
    document,
    window: { print() {} },
    navigator: {},
    localStorage: {
      getItem: (k) => (storage.has(k) ? storage.get(k) : null),
      setItem: (k, v) => storage.set(k, String(v))
    },
    Blob: class { constructor(parts) { pendingBlob = parts.join(""); } },
    URL: { createObjectURL: () => "blob:test", revokeObjectURL() {} },
    FileReader: class {
      readAsText(file) { this.result = file.text; this.onload(); }
    },
    Date: FakeDate,
    setTimeout: () => 0,
    clearTimeout: () => {}
  };

  const end = script.lastIndexOf("})();");
  if (end === -1) throw new Error("找不到 IIFE 結尾，請更新測試載具");
  const hook = `globalThis.__app = { ${EXPORTS.join(", ")}, get state() { return state; } };\n`;
  vm.runInNewContext(script.slice(0, end) + hook + script.slice(end), sandbox, { filename: version.entryFile });

  return {
    app: sandbox.__app,
    el: (id) => {
      const node = byId.get(id);
      if (!node) throw new Error(`DOM ID 不存在: ${id}`);
      return node;
    },
    savedState: () => JSON.parse(storage.get(version.storageKey)),
    downloads,
    importJson(data) {
      const input = byId.get("importJsonFile");
      const text = typeof data === "string" ? data : JSON.stringify(data);
      input.emit("change", { target: { files: [{ text }] } });
    }
  };
}

module.exports = { loadApp };
