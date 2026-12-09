import { defineSave, normalizeShortcut, settings, extension, Extension, method } from "@avg-studio/sdk";
const manifest = {
  id: "ink.zenly.glossary",
  name: "用语辞典",
  description: "在资产中心的数据集合中配置世界观词条(TIPS),剧本按词条名称解锁;支持分类浏览、未读红点、可视化解锁横幅与玩家主题换色。",
  author: "LetsGal Studio",
  version: "1.1.3",
  entry: "dist/index.mjs",
  sdkVersion: ">=1.12.0",
  riskTier: "safe",
  permissions: [],
  dataDependencies: {
    glossaryCatalog: {
      contract: "ink.zenly.glossary-catalog",
      version: "^1.0.0",
      name: "用语辞典词条",
      description: "用语辞典的词条目录。词条名称是唯一键，正文、分类、配图等内容均在资产中心维护。",
      access: "read",
      autoCreate: {
        name: "用语辞典",
        contractVersion: "1.0.0",
        runtimePolicy: "readonly",
        schema: {
          type: "object",
          required: ["title"],
          additionalProperties: true,
          properties: {
            title: { type: "string", description: "业务唯一的词条名称" },
            category: { type: "string" },
            subtitle: { type: "string" },
            body: { type: "string" },
            image: { type: "string" },
            order: { type: "number" },
            unlocked: { type: "boolean" }
          },
          columns: [
            {
              key: "title",
              label: "词条名称",
              type: "text",
              description: "必填且必须唯一；剧本中的解锁指令直接使用这个名称。"
            },
            { key: "category", label: "分类", type: "text" },
            { key: "subtitle", label: "副标题", type: "text" },
            { key: "body", label: "正文", type: "long-text" },
            { key: "image", label: "配图", type: "image" },
            {
              key: "order",
              label: "排序权重",
              type: "number",
              description: "数值越小越靠前；留空时按数据集合中的顺序。"
            },
            {
              key: "unlocked",
              label: "初始解锁",
              type: "boolean",
              default: false
            }
          ],
          titleColumn: "title",
          imageColumn: "image"
        },
        documents: []
      }
    }
  }
};
function materializeCatalog(documents, previous) {
  const unlockedNames = new Set(
    previous.filter((entry) => entry.unlocked).map((entry) => entry.title)
  );
  const seen = /* @__PURE__ */ new Set();
  const records = [];
  for (const document of documents) {
    if (!document || typeof document !== "object") continue;
    const title = text(document.title).trim();
    if (!title || seen.has(title)) continue;
    seen.add(title);
    const order = document.order;
    records.push({
      title,
      category: text(document.category),
      subtitle: text(document.subtitle),
      body: text(document.body),
      image: text(document.image),
      order: typeof order === "number" && Number.isFinite(order) ? order : records.length + 1,
      unlocked: unlockedNames.has(title) || document.unlocked === true
    });
  }
  return records;
}
function text(value) {
  return typeof value === "string" ? value : "";
}
function unlockEntry(entries, title) {
  const idx = entries.findIndex((entry) => entry.title === title);
  if (idx === -1 || entries[idx].unlocked) return [[...entries], false];
  const next = entries.slice();
  next[idx] = { ...next[idx], unlocked: true };
  return [next, true];
}
function markEntryRead(read, id) {
  if (read.some((r) => r.id === id)) return [...read];
  return [...read, { id }];
}
function formatUnlockText(template, title) {
  return template.split("{title}").join(title);
}
const GLOSSARY_CATALOG_ALIAS = "glossaryCatalog";
const GLOSSARY_SAVE_SCHEMA = defineSave({
  // 数据集合内容的运行时投影；解锁态仍按 TIPS 惯例跨存档共享。
  entries: {
    type: "list",
    persistence: "shared",
    default: []
  },
  read: {
    type: "list",
    persistence: "shared",
    default: []
  },
  theme: {
    type: "string",
    persistence: "shared",
    default: ""
  }
});
function glossarySave(self) {
  return self.save;
}
async function syncGlossaryCatalog(self, ctx) {
  const documents = await ctx.database.collection(GLOSSARY_CATALOG_ALIAS).find();
  warnDuplicateTitles(documents);
  const save = glossarySave(self);
  const entries = materializeCatalog(documents, save.get("entries"));
  save.set("entries", entries);
  return entries;
}
function warnDuplicateTitles(documents) {
  const seen = /* @__PURE__ */ new Set();
  const warned = /* @__PURE__ */ new Set();
  for (const document of documents) {
    const title = typeof document.title === "string" ? document.title.trim() : "";
    if (!title || !seen.has(title)) {
      if (title) seen.add(title);
      continue;
    }
    if (warned.has(title)) continue;
    warned.add(title);
    console.warn(
      `[glossary] 数据集合中存在重名词条“${title}”，已保留第一条；词条名称必须唯一`
    );
  }
}
const DEFAULT_SCREEN = "@ink.zenly.glossary/glossary-screen";
const OPEN_GLOSSARY_ACTION = "ink.zenly.glossary.open";
const DEFAULT_OPEN_SHORTCUT = "KeyT";
function normalizeOpenShortcut(value) {
  if (typeof value !== "string" || !value.trim()) return DEFAULT_OPEN_SHORTCUT;
  try {
    return normalizeShortcut(value);
  } catch (error) {
    console.warn("[glossary] 打开辞典快捷键无效,已回退 KeyT", value, error);
    return DEFAULT_OPEN_SHORTCUT;
  }
}
function expandShortcutDefaultKeys(shortcut) {
  const keys = /* @__PURE__ */ new Set([shortcut]);
  const codeLetter = /^Key([A-Z])$/.exec(shortcut);
  if (codeLetter) {
    const upper = codeLetter[1];
    keys.add(upper.toLowerCase());
    keys.add(upper);
  } else if (/^[a-z]$/.test(shortcut)) {
    keys.add(`Key${shortcut.toUpperCase()}`);
    keys.add(shortcut.toUpperCase());
  } else if (/^[A-Z]$/.test(shortcut)) {
    keys.add(`Key${shortcut}`);
    keys.add(shortcut.toLowerCase());
  }
  return [...keys];
}
let lastOpenAt = 0;
function openGlossaryScreen(ctx) {
  const now = Date.now();
  if (now - lastOpenAt < 400) return;
  lastOpenAt = now;
  void ctx.visualUI.open(DEFAULT_SCREEN).catch((error) => {
    console.error("[glossary] 打开用语辞典失败", error);
  });
}
var __defProp$1 = Object.defineProperty;
var __getOwnPropDesc$1 = Object.getOwnPropertyDescriptor;
var __defNormalProp$1 = (obj, key, value) => key in obj ? __defProp$1(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __decorateClass$1 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$1(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = decorator(result) || result;
  return result;
};
var __publicField$1 = (obj, key, value) => __defNormalProp$1(obj, typeof key !== "symbol" ? key + "" : key, value);
const CONTROLLER_UI_ID = "glossary-toast-layer";
const GlossaryControllerView = () => null;
let GlossaryControllerLayer = class extends Extension {
  render() {
    return { component: GlossaryControllerView, props: {} };
  }
  onInit() {
    void syncGlossaryCatalog(this, this.context).catch((error) => {
      console.error("[glossary] 从资产数据集合载入词条失败", error);
    });
  }
};
__publicField$1(GlossaryControllerLayer, "saveSchema", GLOSSARY_SAVE_SCHEMA);
__publicField$1(GlossaryControllerLayer, "settings", settings((s) => ({
  showToast: s.boolean("解锁时显示横幅").default(true).describe("关闭后，解锁只写入辞典。"),
  toastDuration: s.number("横幅停留秒数").default(2.6).range(1, 10).step(0.2).enabledWhen("showToast"),
  unlockText: s.string("横幅文案模板").default("{title}").describe("{title} 会替换成词条名称。").enabledWhen("showToast"),
  openShortcut: s.shortcut("打开辞典快捷键").default("KeyT").describe(
    "普通游玩时翻开词条书的默认按键。玩家仍可在「输入按键」面板里单独重映射。"
  )
})));
GlossaryControllerLayer = __decorateClass$1([
  extension({
    id: CONTROLLER_UI_ID,
    label: "用语辞典·控制器",
    autonomous: true
  })
], GlossaryControllerLayer);
const DEFAULT_TOAST_SCREEN = "@ink.zenly.glossary/glossary-unlock-toast";
const TOAST_TEXT_REF = "glossary-toast-text";
const TOAST_CATEGORY_REF = "glossary-toast-category";
const FALLBACK_ENGINE_KEY = {};
const toastQueues = /* @__PURE__ */ new WeakMap();
function enqueueGlossaryToast(ctx, request) {
  const host = ctx.getHost();
  const engineKey = (host == null ? void 0 : host.application) ?? FALLBACK_ENGINE_KEY;
  const previous = toastQueues.get(engineKey) ?? Promise.resolve();
  const current = previous.catch(() => void 0).then(() => showGlossaryToast(ctx, request));
  toastQueues.set(engineKey, current);
  void current.catch((error) => {
    console.error("[glossary] 打开可视化解锁横幅失败", error);
  }).finally(() => {
    if (toastQueues.get(engineKey) === current) toastQueues.delete(engineKey);
  });
}
async function showGlossaryToast(ctx, request) {
  const view = await ctx.visualUI.open(DEFAULT_TOAST_SCREEN, {
    interactable: false,
    pointerEventsPassthrough: true
  });
  const text2 = view.get(TOAST_TEXT_REF);
  if (!text2) {
    console.warn(
      `[glossary] 内置横幅界面缺少标识符 ${TOAST_TEXT_REF}`
    );
  } else {
    text2.setProps({ text: request.text });
  }
  const category = view.get(TOAST_CATEGORY_REF);
  category == null ? void 0 : category.setProps({ text: request.category });
  category == null ? void 0 : category.setHidden(!request.category);
  const seconds = Number.isFinite(request.durationSeconds) && request.durationSeconds > 0 ? request.durationSeconds : 2.6;
  await closeAfter(view, seconds * 1e3);
}
function closeAfter(view, durationMs) {
  return new Promise((resolve) => {
    let settled = false;
    let closeTimer;
    let fallbackTimer;
    let unsubscribe = () => {
    };
    const finish = () => {
      if (settled) return;
      settled = true;
      if (closeTimer !== void 0) clearTimeout(closeTimer);
      if (fallbackTimer !== void 0) clearTimeout(fallbackTimer);
      unsubscribe();
      resolve();
    };
    unsubscribe = view.onClose(finish);
    closeTimer = setTimeout(() => {
      view.close();
      fallbackTimer = setTimeout(finish, 5e3);
    }, durationMs);
  });
}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __decorateClass = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = decorator(result) || result;
  return result;
};
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
function resolveEngineSource(ctx) {
  const host = ctx.getHost();
  return (host == null ? void 0 : host.application) ?? null;
}
function normalizeEntryName(raw) {
  return typeof raw === "string" ? raw.trim() : "";
}
function readControllerSetting(ctx, key) {
  try {
    return ctx.settings.cross.get(CONTROLLER_UI_ID, key);
  } catch (error) {
    console.warn(`[glossary] 读取设置 ${CONTROLLER_UI_ID}.${key} 失败`, error);
    return void 0;
  }
}
async function applyUnlock(self, ctx, params, notify) {
  const title = normalizeEntryName(params.title);
  if (!title) {
    console.warn("[glossary] 「解锁用语」词条名称为空,指令跳过");
    return;
  }
  const save = glossarySave(self);
  const catalog = await syncGlossaryCatalog(self, ctx);
  const [next, firstUnlock] = unlockEntry(catalog, title);
  if (next.findIndex((entry2) => entry2.title === title) === -1) {
    console.warn(`[glossary] 「解锁用语」在数据集合中找不到“${title}”,指令跳过`);
    return;
  }
  save.set("entries", next);
  if (!notify || !firstUnlock || params.silent === true) return;
  if (readControllerSetting(ctx, "showToast") === false) return;
  const entry = next.find((candidate) => candidate.title === title);
  if (!entry) return;
  const templateRaw = readControllerSetting(ctx, "unlockText");
  const template = typeof templateRaw === "string" && templateRaw.trim() ? templateRaw : "{title}";
  const durationRaw = readControllerSetting(ctx, "toastDuration");
  enqueueGlossaryToast(ctx, {
    text: formatUnlockText(template, entry.title),
    category: entry.category,
    durationSeconds: typeof durationRaw === "number" && Number.isFinite(durationRaw) ? durationRaw : 2.6
  });
}
const controllerMountedEngines = /* @__PURE__ */ new WeakSet();
const openShortcutCleanups = /* @__PURE__ */ new WeakMap();
const CONTROLLER_LAYER_OPTIONS = {
  size: "(100%, 100%)",
  position: "(0, 0)",
  interactable: false
};
function installOpenGlossaryShortcut(ctx) {
  let registeredShortcut = normalizeOpenShortcut(
    readControllerSetting(ctx, "openShortcut")
  );
  let unbindHard = null;
  const bindHardShortcut = (shortcut) => {
    unbindHard == null ? void 0 : unbindHard();
    unbindHard = null;
    try {
      unbindHard = ctx.input.bindShortcut(shortcut, () => {
        openGlossaryScreen(ctx);
      });
    } catch (error) {
      console.warn("[glossary] bindShortcut 失败", { shortcut }, error);
    }
  };
  const registerOpenAction = (shortcut) => {
    const defaultKeys = expandShortcutDefaultKeys(shortcut);
    try {
      ctx.input.registerAction({
        id: OPEN_GLOSSARY_ACTION,
        label: "翻开辞典",
        defaultKeys
      });
    } catch (error) {
      console.error(
        "[glossary] registerAction 失败",
        { actionId: OPEN_GLOSSARY_ACTION, shortcut, defaultKeys },
        error
      );
    }
    bindHardShortcut(shortcut || DEFAULT_OPEN_SHORTCUT);
  };
  registerOpenAction(registeredShortcut);
  const unsubAction = ctx.input.onAction(OPEN_GLOSSARY_ACTION, () => {
    openGlossaryScreen(ctx);
  });
  let unsubSettings = null;
  try {
    unsubSettings = ctx.settings.cross.subscribe(
      CONTROLLER_UI_ID,
      "openShortcut",
      (value) => {
        const nextShortcut = normalizeOpenShortcut(value);
        if (nextShortcut === registeredShortcut) return;
        registeredShortcut = nextShortcut;
        registerOpenAction(nextShortcut);
      }
    );
  } catch (error) {
    console.warn("[glossary] 订阅 openShortcut 失败(默认键仍生效)", error);
  }
  return () => {
    unsubAction();
    unsubSettings == null ? void 0 : unsubSettings();
    unbindHard == null ? void 0 : unbindHard();
  };
}
let GlossarySystem = class extends Extension {
  /**
   * 启动期挂无视觉控制器 + 绑定「翻开辞典」快捷键。
   *
   * 控制器层按 engine 去重;快捷键每次 onRegister 都重绑 —— Preview/热重载会清掉
   * handler,若这里也 early-return,T 键会永久没反应。
   */
  static onRegister(ctx) {
    var _a;
    const engineKey = resolveEngineSource(ctx);
    if (!(engineKey && controllerMountedEngines.has(engineKey))) {
      if (engineKey) controllerMountedEngines.add(engineKey);
      void ctx.ui.show(
        CONTROLLER_UI_ID,
        void 0,
        CONTROLLER_LAYER_OPTIONS
      );
    }
    if (engineKey) (_a = openShortcutCleanups.get(engineKey)) == null ? void 0 : _a();
    const cleanup = installOpenGlossaryShortcut(ctx);
    if (engineKey) openShortcutCleanups.set(engineKey, cleanup);
  }
  // 注意:GlossarySystem 不实现 render —— 词典界面是可视化界面(智能组件),
  // 解锁横幅由扩展自带的可视化 UI 承载。
};
__publicField(GlossarySystem, "saveSchema", GLOSSARY_SAVE_SCHEMA);
__publicField(GlossarySystem, "unlockEntry", method({
  id: "unlock-entry",
  title: "解锁用语",
  description: "按词条名称解锁资产中心数据集合中的用语:辞典里从「???」变为可读,正常播放且首次解锁时弹书签横幅(勾选「静默」只入库)。快进/读档重放不弹。",
  schema: {
    title: {
      type: "string",
      label: "词条名称",
      required: true,
      suggestions: { key: "glossary-title" }
    },
    silent: { type: "boolean", label: "静默解锁(不弹横幅)", default: false }
  },
  run(ctx, params) {
    return applyUnlock(this, ctx, params, true);
  },
  runImmediately(ctx, params) {
    return applyUnlock(this, ctx, params, false);
  },
  skip(ctx, params) {
    return applyUnlock(this, ctx, params, false);
  }
}));
__publicField(GlossarySystem, "openGlossary", method({
  id: "open-glossary",
  title: "打开用语辞典",
  description: "打开扩展自带的词典界面让玩家浏览。这是阻塞式指令:玩家合上辞典后剧情才继续。",
  schema: {},
  async run(ctx) {
    const view = await ctx.visualUI.open(DEFAULT_SCREEN, {
      modal: true
    });
    await new Promise((resolve) => view.onClose(resolve));
  },
  // seek 重放/快进:不停下来弹一个阻塞式辞典。
  runImmediately() {
  },
  skip() {
  }
}));
__publicField(GlossarySystem, "markRead", method({
  id: "mark-read",
  title: "标记用语已读",
  description: "把一条用语标为已读(消掉红点)。词条书界面点击词条时会自动调用,一般不需要在剧本里手动使用。",
  schema: {
    entryId: { type: "string", label: "词条名称", required: true }
  },
  run(_ctx, params) {
    applyMarkRead(this, params);
  },
  runImmediately(_ctx, params) {
    applyMarkRead(this, params);
  },
  skip(_ctx, params) {
    applyMarkRead(this, params);
  }
}));
GlossarySystem = __decorateClass([
  extension({
    id: "glossary-system",
    label: "用语辞典",
    autonomous: true
  })
], GlossarySystem);
function applyMarkRead(self, params) {
  const id = normalizeEntryName(params.entryId);
  if (!id) return;
  const save = glossarySave(self);
  save.set("read", markEntryRead(save.get("read"), id));
}
export {
  GlossaryControllerLayer,
  GlossarySystem,
  manifest
};
//# sourceMappingURL=index.mjs.map
