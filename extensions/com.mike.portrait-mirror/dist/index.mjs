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
var __privateMethod = (obj, member, method2) => (__accessCheck(obj, member, "access private method"), method2);
var _PortraitMirrorExtension_decorators, _init, _a;
import { Extension, method, extension, parseCharacterStageTarget } from "@avg-studio/sdk";
const CHARACTER_SYSTEM = 4;
const AVATAR_ATTRIBUTE = "data-avg-portrait-mirror-avatar";
const originalDirections = /* @__PURE__ */ new WeakMap();
const replayMirrors = /* @__PURE__ */ new WeakMap();
const appearanceQueues = /* @__PURE__ */ new WeakMap();
const avatarBindings = /* @__PURE__ */ new WeakMap();
function engineFor(ctx) {
  const host = ctx.getHost();
  return (host == null ? void 0 : host.mode) === "engine" ? host.application : void 0;
}
function portraitIn(app, id, layer) {
  var _a2, _b;
  const renderLayer = (_a2 = app.getRenderLayer) == null ? void 0 : _a2.call(app, layer === "overlay" ? "OverlayCharacter" : "NormalCharacter");
  const portrait = (_b = renderLayer == null ? void 0 : renderLayer.getSprite) == null ? void 0 : _b.call(renderLayer, id);
  if (!(portrait == null ? void 0 : portrait.destroyed) && typeof (portrait == null ? void 0 : portrait.isHorizontallyFlipped) === "function" && typeof portrait.setHorizontalFlip === "function") return portrait;
}
function attachAvatarMirror(ctx, app) {
  var _a2;
  const signal = ctx.flow.signal;
  const previous = avatarBindings.get(app);
  if ((previous == null ? void 0 : previous.signal) === signal) return;
  previous == null ? void 0 : previous.dispose();
  if (signal.aborted) return;
  const root = (_a2 = app.getRootContainerElement) == null ? void 0 : _a2.call(app);
  if (!(root == null ? void 0 : root.ownerDocument)) return;
  const style = root.ownerDocument.createElement("style");
  style.textContent = `[${AVATAR_ATTRIBUTE}] [data-visual-ui-smart-component="dialogue-portrait"] { scale: -1 1; }`;
  root.appendChild(style);
  const update = () => {
    var _a3, _b, _c;
    const id = (_a3 = ctx.dialogue.line()) == null ? void 0 : _a3.characterId;
    const system = (_b = app.getSubSystem) == null ? void 0 : _b.call(app, CHARACTER_SYSTEM);
    const requested = id && system && ((_c = appearanceQueues.get(system)) == null ? void 0 : _c.requests.has(id));
    const stageMirrored = id && ["normal", "overlay"].some((layer) => {
      const portrait = portraitIn(app, id, layer);
      const original = portrait && originalDirections.get(portrait);
      return original !== void 0 && (portrait == null ? void 0 : portrait.isHorizontallyFlipped()) === !original;
    });
    root.toggleAttribute(AVATAR_ATTRIBUTE, Boolean(requested || stageMirrored));
  };
  const unsubscribe = ctx.subscribe("dialogue:changed", update);
  const dispose = () => {
    unsubscribe();
    signal.removeEventListener("abort", dispose);
    root.removeAttribute(AVATAR_ATTRIBUTE);
    style.remove();
    avatarBindings.delete(app);
  };
  signal.addEventListener("abort", dispose, { once: true });
  avatarBindings.set(app, { signal, update, dispose });
}
function commitReplayBookkeeping(app, system, run) {
  var _a2;
  replayMirrors.delete(system);
  if (system.seekGeneration !== run.transaction.generation) return;
  for (const [id, { state, original }] of run.portraits) {
    const portrait = portraitIn(app, id, "normal");
    if (state.alive && (portrait == null ? void 0 : portrait.isHorizontallyFlipped()) === !original) {
      originalDirections.set(portrait, original);
    }
  }
  (_a2 = avatarBindings.get(app)) == null ? void 0 : _a2.update();
}
function replayRun(app, system, transaction, signal) {
  const previous = replayMirrors.get(system);
  if ((previous == null ? void 0 : previous.transaction) === transaction) return previous;
  const run = { transaction, portraits: /* @__PURE__ */ new Map() };
  replayMirrors.set(system, run);
  const afterCommit = () => {
    if (replayMirrors.get(system) !== run) return;
    if (signal.aborted || system.seekGeneration !== transaction.generation) {
      replayMirrors.delete(system);
      return;
    }
    if (system.isSeekCharacterTransactionActive()) requestAnimationFrame(afterCommit);
    else commitReplayBookkeeping(app, system, run);
  };
  requestAnimationFrame(afterCommit);
  return run;
}
function cancelAppearance(system, id) {
  const queue = appearanceQueues.get(system);
  const request = queue == null ? void 0 : queue.requests.get(id);
  if (!queue || !request) return;
  request.signal.removeEventListener("abort", request.abort);
  queue.requests.delete(id);
  if (queue.requests.size) return;
  if (system.showCharacter === queue.intercept) system.showCharacter = queue.original;
  appearanceQueues.delete(system);
}
function queueAppearance(app, system, id, signal) {
  if (signal.aborted || typeof system.showCharacter !== "function") return;
  let queue = appearanceQueues.get(system);
  if (!queue) {
    const original = system.showCharacter;
    const requests = /* @__PURE__ */ new Map();
    const intercept = function(data, ...args) {
      var _a2, _b, _c;
      const id2 = data.id;
      const request = id2 ? requests.get(id2) : void 0;
      if (!id2 || !request) return original.call(this, data, ...args);
      cancelAppearance(system, id2);
      if (request.signal.aborted) return original.call(this, data, ...args);
      const existing = (_b = (_a2 = system.characterController) == null ? void 0 : _a2.characterPoseStates) == null ? void 0 : _b.get(id2);
      const prior = ((_c = data.pose) == null ? void 0 : _c.flipX) ?? data.flipX ?? (existing == null ? void 0 : existing.flipX) ?? false;
      const flipX = !prior;
      const result = original.call(this, { ...data, flipX, pose: { ...data.pose, flipX } }, ...args);
      return Promise.resolve(result).then(() => {
        var _a3;
        if (request.signal.aborted) return;
        const transaction = system.pendingSeekCharacters;
        const state = transaction == null ? void 0 : transaction.states.get(id2);
        if (transaction && (state == null ? void 0 : state.alive) && system.isSeekCharacterTransactionActive()) {
          replayRun(app, system, transaction, request.signal).portraits.set(id2, { state, original: prior });
          return;
        }
        const portrait = portraitIn(app, id2, "normal");
        if ((portrait == null ? void 0 : portrait.isHorizontallyFlipped()) === flipX) originalDirections.set(portrait, prior);
        (_a3 = avatarBindings.get(app)) == null ? void 0 : _a3.update();
      });
    };
    queue = { original, intercept, requests };
    appearanceQueues.set(system, queue);
    system.showCharacter = intercept;
  }
  const previous = queue.requests.get(id);
  previous == null ? void 0 : previous.signal.removeEventListener("abort", previous.abort);
  const abort = () => cancelAppearance(system, id);
  queue.requests.set(id, { signal, abort });
  signal.addEventListener("abort", abort, { once: true });
}
function applyDuringReplay(ctx, app, system, target, restoring) {
  var _a2, _b, _c;
  const transaction = system.pendingSeekCharacters;
  if (!system.isSeekCharacterTransactionActive() || !((transaction == null ? void 0 : transaction.states) instanceof Map)) return;
  const exactTarget = parseCharacterStageTarget(target);
  if ((exactTarget == null ? void 0 : exactTarget.layer) === "overlay" || !exactTarget && portraitIn(app, target, "overlay")) return;
  const id = (exactTarget == null ? void 0 : exactTarget.characterId) ?? target;
  const state = transaction.states.get(id);
  if (!state) return;
  if (!state.alive || !restoring && (state.visibility ?? state.baselineVisibility) === false) return "waiting";
  const run = replayRun(app, system, transaction, ctx.flow.signal);
  const live = state.resetPhysicalBeforeShow ? void 0 : portraitIn(app, id, "normal");
  const saved = ((_a2 = run.portraits.get(id)) == null ? void 0 : _a2.original) ?? (live && originalDirections.get(live));
  const original = saved ?? ((_b = state.pose) == null ? void 0 : _b.flipX) ?? ((_c = state.showData) == null ? void 0 : _c.flipX) ?? (live == null ? void 0 : live.isHorizontallyFlipped()) ?? false;
  if (restoring && saved === void 0) return "applied";
  const flipX = restoring ? original : !original;
  state.pose = { ...state.pose, flipX };
  if (state.showData) {
    state.showData = { ...state.showData, flipX, pose: { ...state.showData.pose, flipX } };
  }
  if (state.expressionData) state.expressionData = { ...state.expressionData, flipX };
  if (restoring) {
    run.portraits.delete(id);
    if (live) originalDirections.delete(live);
  } else {
    run.portraits.set(id, { state, original });
  }
  return "applied";
}
function setMirror(ctx, target, restoring) {
  var _a2;
  const app = engineFor(ctx);
  if (!app) return;
  attachAvatarMirror(ctx, app);
  applyMirror(ctx, app, target, restoring);
  (_a2 = avatarBindings.get(app)) == null ? void 0 : _a2.update();
}
function applyMirror(ctx, app, target, restoring) {
  var _a2, _b;
  const system = (_a2 = app.getSubSystem) == null ? void 0 : _a2.call(app, CHARACTER_SYSTEM);
  const exactTarget = parseCharacterStageTarget(target);
  const id = (exactTarget == null ? void 0 : exactTarget.characterId) ?? target;
  let waiting = false;
  if (typeof (system == null ? void 0 : system.isSeekCharacterTransactionActive) === "function") {
    if (restoring && (exactTarget == null ? void 0 : exactTarget.layer) !== "overlay") cancelAppearance(system, id);
    const result = applyDuringReplay(ctx, app, system, target, restoring);
    if (result === "applied") return;
    waiting = result === "waiting";
    const replay = replayMirrors.get(system);
    if (replay && !system.isSeekCharacterTransactionActive()) commitReplayBookkeeping(app, system, replay);
  }
  const placement = waiting ? void 0 : ctx.character.getStagePlacement(target);
  if (!placement || !restoring && !placement.visible) {
    if (!restoring && system && (exactTarget == null ? void 0 : exactTarget.layer) !== "overlay" && ctx.character.get(id)) {
      queueAppearance(app, system, id, ctx.flow.signal);
    }
    return;
  }
  const portrait = portraitIn(app, placement.characterId, placement.layer);
  if (!portrait) return;
  const saved = originalDirections.get(portrait);
  if (restoring && saved === void 0) return;
  const original = saved ?? portrait.isHorizontallyFlipped();
  const flipX = restoring ? original : !original;
  portrait.setHorizontalFlip(flipX);
  const styleBase = portrait.characterStyleBase;
  if (styleBase && Number.isFinite(styleBase.scaleX)) {
    styleBase.scaleX = (flipX ? -1 : 1) * Math.abs(styleBase.scaleX);
  }
  if (placement.layer === "normal") {
    const poses = (_b = system == null ? void 0 : system.characterController) == null ? void 0 : _b.characterPoseStates;
    const pose = poses instanceof Map ? poses.get(placement.characterId) : void 0;
    if (pose) poses == null ? void 0 : poses.set(placement.characterId, { ...pose, flipX });
  }
  if (restoring) originalDirections.delete(portrait);
  else originalDirections.set(portrait, original);
}
const portraitParameter = {
  portrait: { type: "stageCharacter", label: "舞台立绘", required: true }
};
function mirror(ctx, { portrait }) {
  setMirror(ctx, portrait, false);
}
function restore(ctx, { portrait }) {
  setMirror(ctx, portrait, true);
}
_PortraitMirrorExtension_decorators = [extension({ id: "portrait-mirror", label: "立绘镜转", exposeUI: false })];
let _PortraitMirrorExtension = class _PortraitMirrorExtension extends (_a = Extension) {
};
_init = __decoratorStart(_a);
_PortraitMirrorExtension = __decorateElement(_init, 0, "PortraitMirrorExtension", _PortraitMirrorExtension_decorators, _PortraitMirrorExtension);
_PortraitMirrorExtension.mirror = method({
  id: "mirror",
  title: "镜转指定立绘",
  description: "左右翻转所选角色的舞台立绘与对白头像。普通立绘尚未登场时，在它下次登场时镜转。",
  schema: portraitParameter,
  performanceSafe: true,
  run: mirror,
  runImmediately: mirror
});
_PortraitMirrorExtension.restore = method({
  id: "restore",
  title: "恢复立绘方向",
  description: "恢复所选立绘镜转前的朝向，也可取消尚未生效的镜转。",
  schema: portraitParameter,
  performanceSafe: true,
  run: restore,
  runImmediately: restore
});
__runInitializers(_init, 1, _PortraitMirrorExtension);
let PortraitMirrorExtension = _PortraitMirrorExtension;
export {
  PortraitMirrorExtension as default
};
//# sourceMappingURL=index.mjs.map
