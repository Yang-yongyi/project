var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __knownSymbol = (name, symbol) => (symbol = Symbol[name]) ? symbol : Symbol.for("Symbol." + name);
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __decoratorStart = (base) => [, , , __create((base == null ? void 0 : base[__knownSymbol("metadata")]) ?? null)];
var __decoratorStrings = ["class", "method", "getter", "setter", "accessor", "field", "value", "get", "set"];
var __expectFn = (fn) => fn !== void 0 && typeof fn !== "function" ? __typeError("Function expected") : fn;
var __decoratorContext = (kind, name, done, metadata, fns) => ({ kind: __decoratorStrings[kind], name, metadata, addInitializer: (fn) => done._ ? __typeError("Already initialized") : fns.push(__expectFn(fn || null)) });
var __decoratorMetadata = (array, target) => __defNormalProp(target, __knownSymbol("metadata"), array[3]);
var __runInitializers = (array, flags, self, value) => {
  for (var i = 0, fns = array[flags >> 1], n = fns && fns.length; i < n; i++) flags & 1 ? fns[i].call(self) : value = fns[i].call(self, value);
  return value;
};
var __decorateElement = (array, flags, name, decorators, target, extra) => {
  var fn, it, done, ctx, access, k = flags & 7, s = !!(flags & 8), p = !!(flags & 16);
  var j = k > 3 ? array.length + 1 : k ? s ? 1 : 2 : 0, key = __decoratorStrings[k + 5];
  var initializers = k > 3 && (array[j - 1] = []), extraInitializers = array[j] || (array[j] = []);
  var desc = k && (!p && !s && (target = target.prototype), k < 5 && (k > 3 || !p) && __getOwnPropDesc(k < 4 ? target : { get [name]() {
    return __privateGet(this, extra);
  }, set [name](x) {
    return __privateSet(this, extra, x);
  } }, name));
  k ? p && k < 4 && __name(extra, (k > 2 ? "set " : k > 1 ? "get " : "") + name) : __name(target, name);
  for (var i = decorators.length - 1; i >= 0; i--) {
    ctx = __decoratorContext(k, name, done = {}, array[3], extraInitializers);
    if (k) {
      ctx.static = s, ctx.private = p, access = ctx.access = { has: p ? (x) => __privateIn(target, x) : (x) => name in x };
      if (k ^ 3) access.get = p ? (x) => (k ^ 1 ? __privateGet : __privateMethod)(x, target, k ^ 4 ? extra : desc.get) : (x) => x[name];
      if (k > 2) access.set = p ? (x, y) => __privateSet(x, target, y, k ^ 4 ? extra : desc.set) : (x, y) => x[name] = y;
    }
    it = (0, decorators[i])(k ? k < 4 ? p ? extra : desc[key] : k > 4 ? void 0 : { get: desc.get, set: desc.set } : target, ctx), done._ = 1;
    if (k ^ 4 || it === void 0) __expectFn(it) && (k > 4 ? initializers.unshift(it) : k ? p ? extra = it : desc[key] = it : target = it);
    else if (typeof it !== "object" || it === null) __typeError("Object expected");
    else __expectFn(fn = it.get) && (desc.get = fn), __expectFn(fn = it.set) && (desc.set = fn), __expectFn(fn = it.init) && initializers.unshift(fn);
  }
  return k || __decoratorMetadata(array, target), desc && __defProp(target, name, desc), p ? k ^ 4 ? extra : desc : target;
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateIn = (member, obj) => Object(obj) !== obj ? __typeError('Cannot use the "in" operator on this value') : member.has(obj);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
var _SaveExitExtension_decorators, _init, _a, _SavingExtension_decorators, _init2, _b;
import { Extension, defineSave, extension } from "@avg-studio/sdk";
const id = "com.mike.bookmark";
const manifest = {
  id
};
const FIRST_SLOT = 1e6;
const LAST_SLOT = 1009999;
class SuspendController {
  constructor(owner, port, legacyOwners = []) {
    this.owner = owner;
    this.port = port;
    this.legacyOwners = legacyOwners;
    this.busy = false;
    this.bootChecked = false;
  }
  stamp(slot) {
    const x = slot.userParams;
    if (!x || typeof x !== "object") return;
    const s = x;
    if (s.owner !== this.owner && !this.legacyOwners.includes(s.owner ?? "") || s.protocol !== 1 || s.role !== "checkpoint" && s.role !== "ticket" || typeof s.token !== "string" || !s.token || !Number.isSafeInteger(s.checkpoint) || (s.checkpoint ?? 0) < FIRST_SLOT || (s.checkpoint ?? Infinity) > LAST_SLOT || slot.id < FIRST_SLOT || slot.id > LAST_SLOT) return;
    return s;
  }
  async removeTicket(slot) {
    var _a2, _b2, _c, _d, _e, _f;
    if (((_a2 = this.stamp(slot)) == null ? void 0 : _a2.role) !== "ticket") throw new Error("恢复凭据身份不匹配");
    const current = (await this.port.archive.list()).find((s) => s.id === slot.id);
    if (!current) return;
    if (((_b2 = this.stamp(current)) == null ? void 0 : _b2.role) !== "ticket" || ((_c = this.stamp(current)) == null ? void 0 : _c.token) !== ((_d = this.stamp(slot)) == null ? void 0 : _d.token) || ((_e = this.stamp(current)) == null ? void 0 : _e.owner) !== ((_f = this.stamp(slot)) == null ? void 0 : _f.owner)) throw new Error("恢复凭据已被其他操作替换");
    await this.port.archive.delete(slot.id);
    if ((await this.port.archive.list()).some((s) => s.id === slot.id)) throw new Error("无法清除一次性恢复凭据");
  }
  async resumeOnce() {
    if (this.bootChecked || this.busy) return;
    this.bootChecked = true;
    this.busy = true;
    try {
      const slots = await this.port.archive.list();
      const tickets = slots.filter((s) => {
        var _a2;
        return ((_a2 = this.stamp(s)) == null ? void 0 : _a2.role) === "ticket";
      }).sort((a, b) => b.modifiedTime - a.modifiedTime);
      if (!tickets.length) {
        this.port.log("本次启动没有保存退出凭据");
        return;
      }
      const ticket = this.stamp(tickets[0]);
      const checkpoint = slots.find((s) => {
        var _a2, _b2, _c;
        return s.id === ticket.checkpoint && ((_a2 = this.stamp(s)) == null ? void 0 : _a2.role) === "checkpoint" && ((_b2 = this.stamp(s)) == null ? void 0 : _b2.token) === ticket.token && ((_c = this.stamp(s)) == null ? void 0 : _c.owner) === ticket.owner;
      });
      for (const t of tickets) await this.removeTicket(t);
      if (!checkpoint) throw new Error("保存退出的进度已被移除或替换，已保留正常启动流程");
      await this.port.archive.load(checkpoint.id);
      this.port.stopPlayback();
      this.port.log("一次性恢复完成");
    } catch (e) {
      this.port.log("恢复失败：" + String(e));
      try {
        await this.port.error("未能自动恢复。" + this.message(e));
      } catch (alertError) {
        this.port.log("恢复错误提示失败：" + String(alertError));
      }
    } finally {
      this.busy = false;
    }
  }
  async saveAndExit() {
    var _a2, _b2, _c, _d;
    if (this.busy) return;
    if (!this.port.eligible()) {
      await this.port.error("请在剧情对白或旁白停下时使用“保存并退出”。");
      return;
    }
    this.busy = true;
    let ticket;
    let lockAttempted = false;
    try {
      if (!await this.port.confirm()) return;
      this.port.stopPlayback();
      lockAttempted = true;
      await this.port.lock();
      if (!this.port.eligible()) throw new Error("当前剧情状态已改变，请返回对白后重试");
      const previous = await this.port.archive.list();
      const used = new Set(previous.map((s) => s.id));
      const free = [];
      for (let id2 = FIRST_SLOT; id2 <= LAST_SLOT && free.length < 2; id2++) if (!used.has(id2)) free.push(id2);
      if (free.length < 2) throw new Error("保存退出的专用存档区已满");
      const [checkpointId, ticketId] = free;
      const token = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
      const checkpoint = { owner: this.owner, protocol: 1, role: "checkpoint", token, checkpoint: checkpointId };
      if (!await this.port.archive.save(checkpointId, { userParams: checkpoint, confirmOverwrite: false })) throw new Error("进度保存未完成");
      const written = (await this.port.archive.list()).find((s) => s.id === checkpointId);
      if (!written || ((_a2 = this.stamp(written)) == null ? void 0 : _a2.token) !== token) throw new Error("进度写入后校验失败");
      await this.port.archive.flushShared();
      const stamp = { ...checkpoint, role: "ticket" };
      ticket = { id: ticketId, modifiedTime: Date.now(), userParams: stamp };
      if (!await this.port.archive.save(ticketId, { userParams: stamp, confirmOverwrite: false })) throw new Error("恢复凭据未保存");
      const committed = (await this.port.archive.list()).find((s) => s.id === ticketId);
      if (!committed || ((_b2 = this.stamp(committed)) == null ? void 0 : _b2.token) !== token || ((_c = this.stamp(committed)) == null ? void 0 : _c.role) !== "ticket") throw new Error("恢复凭据写入后校验失败");
      for (const s of previous) if (this.stamp(s)) {
        if (((_d = this.stamp(s)) == null ? void 0 : _d.role) === "ticket") await this.removeTicket(s);
        else {
          try {
            await this.port.archive.delete(s.id);
          } catch {
            this.port.log("旧恢复点未清理，本次进度仍有效");
          }
        }
      }
      this.port.log("进度和一次性凭据已写入，退出");
      await this.port.unlock();
      lockAttempted = false;
      this.port.exit();
    } catch (e) {
      if (ticket) {
        try {
          await this.removeTicket(ticket);
        } catch (cleanup) {
          this.port.log("凭据回滚失败：" + String(cleanup));
        }
      }
      if (lockAttempted) {
        try {
          await this.port.unlock();
          lockAttempted = false;
        } catch (unlockError) {
          this.port.log("释放保存交互锁失败：" + String(unlockError));
        }
      }
      try {
        await this.port.error("没有退出游戏。" + this.message(e));
      } catch (alertError) {
        this.port.log("退出错误提示失败：" + String(alertError));
      }
    } finally {
      if (lockAttempted) {
        try {
          await this.port.unlock();
        } catch (unlockError) {
          this.port.log("释放保存交互锁失败：" + String(unlockError));
        }
      }
      this.busy = false;
    }
  }
  message(e) {
    return e instanceof Error ? e.message : String(e);
  }
}
async function confirmSaveExit(ctx, name) {
  const signal = ctx.flow.signal;
  if (signal.aborted) return false;
  const view = await ctx.visualUI.open(name, { modal: true });
  const cancel = view.get("bookmark-cancel");
  const confirm = view.get("bookmark-confirm");
  if (!cancel || !confirm) {
    view.close();
    throw new Error("确认菜单缺少功能按钮，请保留标识符 bookmark-cancel 和 bookmark-confirm");
  }
  return new Promise((resolve, reject) => {
    let settled = false;
    const subscriptions = [];
    const cleanup = () => {
      for (const unsubscribe of subscriptions.splice(0)) {
        try {
          unsubscribe();
        } catch {
        }
      }
    };
    const finish = (accepted) => {
      if (settled) return;
      settled = true;
      cleanup();
      try {
        view.close();
        resolve(accepted);
      } catch (error) {
        reject(error);
      }
    };
    try {
      subscriptions.push(cancel.on("click", () => finish(false)));
      subscriptions.push(confirm.on("click", () => finish(true)));
      subscriptions.push(view.onClose(() => finish(false)));
      subscriptions.push(ctx.input.bindShortcut("Escape", () => finish(false)));
      const onAbort = () => finish(false);
      signal.addEventListener("abort", onAbort, { once: true });
      subscriptions.push(() => signal.removeEventListener("abort", onAbort));
      if (signal.aborted) finish(false);
    } catch (error) {
      settled = true;
      cleanup();
      view.close();
      reject(error);
    }
  });
}
const controllers = /* @__PURE__ */ new WeakMap();
const launchKey = `${manifest.id}.launchChecked`;
const busyUI = "saving";
const confirmUI = "confirm-exit";
function controller(ctx) {
  let value = controllers.get(ctx.archive);
  if (value) return value;
  value = new SuspendController(manifest.id, {
    archive: ctx.archive,
    eligible: () => !!ctx.dialogue.line() && !ctx.dialogue.choice() && !ctx.performance.isActive(),
    confirm: () => confirmSaveExit(ctx, `@${manifest.id}/${confirmUI}`),
    stopPlayback: () => {
      ctx.dialogue.setAutoMode(false);
      ctx.dialogue.setSkipMode(false);
    },
    lock: () => new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error("保存交互锁未能就绪")), 6e3);
      const ready = () => {
        clearTimeout(timer);
        resolve();
      };
      try {
        Promise.resolve(ctx.ui.show(busyUI, { ready }, { modal: true })).catch((e) => {
          clearTimeout(timer);
          reject(e);
        });
      } catch (e) {
        clearTimeout(timer);
        reject(e);
      }
    }),
    unlock: async () => {
      try {
        await ctx.ui.hide(busyUI);
      } finally {
        ctx.archive.clearGameSnapshot();
      }
    },
    exit: () => ctx.game.exit(),
    error: async (message) => {
      await ctx.system.invoke("internal.system.message", { mode: "alert", title: "保存并退出", message, confirmText: "返回游戏", tone: "warning" }, { modal: true });
    },
    log: (message) => console.info("[保存并退出]", message)
  }, ["ext-b9635e"]);
  controllers.set(ctx.archive, value);
  return value;
}
_SaveExitExtension_decorators = [extension({ id: "save-exit", label: "保存并退出", exposeUI: false })];
let _SaveExitExtension = class _SaveExitExtension extends (_a = Extension.withSave(defineSave({
  launchChecked: { type: "boolean", persistence: "session", default: false }
}))) {
  static onRegister(ctx) {
    if (ctx.variables.get(launchKey) === true) return;
    const c = controller(ctx);
    const stop = ctx.subscribe("runtime:started", () => {
      stop();
      if (ctx.variables.get(launchKey) === true) return;
      ctx.variables.set(launchKey, true);
      setTimeout(() => {
        void c.resumeOnce();
      }, 0);
    });
  }
};
_init = __decoratorStart(_a);
_SaveExitExtension = __decorateElement(_init, 0, "SaveExitExtension", _SaveExitExtension_decorators, _SaveExitExtension);
_SaveExitExtension.saveAndExit = _SaveExitExtension.method({
  id: "save-and-exit",
  title: "保存并退出",
  description: "由创作者的按钮调用；确认保存当前对白并退出，下次启动恢复一次。",
  schema: {},
  async run(ctx) {
    await controller(ctx).saveAndExit();
  },
  skip() {
  },
  runImmediately() {
  }
});
__runInitializers(_init, 1, _SaveExitExtension);
let SaveExitExtension = _SaveExitExtension;
_SavingExtension_decorators = [extension({ id: busyUI, label: "保存交互锁", hidden: true })];
class SavingExtension extends (_b = Extension) {
  onInit() {
    var _a2, _b2;
    (_b2 = (_a2 = this.data) == null ? void 0 : _a2.ready) == null ? void 0 : _b2.call(_a2);
  }
  render() {
    return { component: SaveInputLock, props: {} };
  }
}
_init2 = __decoratorStart(_b);
SavingExtension = __decorateElement(_init2, 0, "SavingExtension", _SavingExtension_decorators, SavingExtension);
__runInitializers(_init2, 1, SavingExtension);
function SaveInputLock() {
  return null;
}
export {
  SavingExtension,
  SaveExitExtension as default
};
//# sourceMappingURL=index.mjs.map
