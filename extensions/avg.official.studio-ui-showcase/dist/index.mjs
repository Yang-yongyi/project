import { jsxDEV } from "react/jsx-dev-runtime";
import { useRef, useEffect, useState } from "react";
import { useExtensionContext, settings, extension, Extension, resolveUIRef, normalizeShortcut, method } from "@avg-studio/sdk";
const manifest = {
  id: "avg.official.studio-ui-showcase",
  name: "Studio 组件包演示",
  description: "给扩展开发者看的示例：演示怎样自定义扩展设置页和扩展方法的检查器。不用于游戏项目。",
  author: "LetsGal Studio",
  version: "1.0.0",
  entry: "dist/index.mjs",
  studioEntry: "dist/studio.mjs",
  sdkVersion: ">=1.0.0",
  riskTier: "safe",
  permissions: []
};
const EXTENSION_ID = "avg.official.studio-ui-showcase";
const CARD_MODULE = "showcase-card";
const BANNER_MODULE = "showcase-banner";
const SYSTEM_MODULE = "showcase-system";
const CARD_FIELDS = {
  badge: "badge",
  footer: "footer",
  accentColor: "accentColor",
  backgroundColor: "backgroundColor",
  textColor: "textColor",
  fontFamily: "fontFamily",
  position: "position",
  width: "width",
  radius: "radius",
  shadow: "shadow",
  showAvatar: "showAvatar",
  frameImage: "frameImage",
  appearSound: "appearSound",
  animation: "animation"
};
const SYSTEM_FIELDS = {
  useHost: "useHost",
  hostCharacter: "hostCharacter",
  hostExpression: "hostExpression",
  cardUI: "cardUI",
  replayKey: "replayKey",
  footerFragment: "footerFragment",
  logLevel: "logLevel",
  tips: "tips"
};
function prefixed(module, fields) {
  return Object.fromEntries(
    Object.entries(fields).map(([key, field]) => [key, `${module}.${field}`])
  );
}
const SETTING = Object.freeze({
  ...prefixed(CARD_MODULE, CARD_FIELDS),
  ...prefixed(SYSTEM_MODULE, SYSTEM_FIELDS)
});
const CARD_POSITIONS = ["top", "center", "bottom"];
const CARD_ANIMATIONS = ["slide", "fade", "none"];
const LOG_LEVELS = ["quiet", "normal", "verbose"];
const TONES = ["info", "success", "warning"];
const CARD_WIDTH = { min: 280, max: 720, step: 10, default: 460 };
const CARD_RADIUS = { min: 0, max: 32, default: 14 };
const DEFAULT_REPLAY_KEY = "Alt+KeyD";
const SHOW_CARD_METHOD = "show-card";
const RATE_SCORE_METHOD = "rate-score";
const CARD_SECONDS = { min: 1, max: 10, step: 0.5, default: 3 };
const SCORE_RANGE = { min: 0, max: 100 };
const SCORE_DEFAULT = 60;
const MIN_TIERS = 1;
const MAX_TIERS = 6;
const CARD_DEFAULTS = {
  badge: "演示",
  footer: "",
  accentColor: "#8b7cf6",
  backgroundColor: "rgba(22, 24, 34, 0.92)",
  textColor: "#f4f4f8",
  fontFamily: "",
  position: "bottom",
  width: CARD_WIDTH.default,
  radius: CARD_RADIUS.default,
  shadow: true,
  showAvatar: true,
  animation: "slide"
};
function toneColor(tone, accent) {
  if (tone === "success") return "#3dbb84";
  if (tone === "warning") return "#e5a13a";
  return accent;
}
function text$1(value, fallback) {
  return typeof value === "string" ? value : fallback;
}
function nonEmptyText(value, fallback) {
  return typeof value === "string" && value.trim() !== "" ? value : fallback;
}
function clamp(value, min, max, fallback) {
  return typeof value === "number" && Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;
}
function oneOf(value, options, fallback) {
  return typeof value === "string" && options.includes(value) ? value : fallback;
}
function resolveAssetUrl(ctx, uri) {
  if (typeof uri !== "string" || uri.trim() === "") return null;
  try {
    return ctx.asset.resolve(uri).url || null;
  } catch (error) {
    console.warn("[studio-ui-showcase] 素材路径解析失败", { uri }, error);
    return null;
  }
}
function useCardLook() {
  const ctx = useExtensionContext();
  const [badge] = ctx.settings.useValue(SETTING.badge);
  const [footer] = ctx.settings.useValue(SETTING.footer);
  const [accentColor] = ctx.settings.useValue(SETTING.accentColor);
  const [backgroundColor] = ctx.settings.useValue(SETTING.backgroundColor);
  const [textColor] = ctx.settings.useValue(SETTING.textColor);
  const [fontFamily] = ctx.settings.useValue(SETTING.fontFamily);
  const [position] = ctx.settings.useValue(SETTING.position);
  const [width] = ctx.settings.useValue(SETTING.width);
  const [radius] = ctx.settings.useValue(SETTING.radius);
  const [shadow] = ctx.settings.useValue(SETTING.shadow);
  const [showAvatar] = ctx.settings.useValue(SETTING.showAvatar);
  const [animation] = ctx.settings.useValue(SETTING.animation);
  const [frameImage] = ctx.settings.useValue(SETTING.frameImage);
  return {
    badge: text$1(badge, CARD_DEFAULTS.badge),
    footer: text$1(footer, CARD_DEFAULTS.footer),
    accentColor: nonEmptyText(accentColor, CARD_DEFAULTS.accentColor),
    backgroundColor: nonEmptyText(backgroundColor, CARD_DEFAULTS.backgroundColor),
    textColor: nonEmptyText(textColor, CARD_DEFAULTS.textColor),
    fontFamily: text$1(fontFamily, CARD_DEFAULTS.fontFamily),
    position: oneOf(position, CARD_POSITIONS, CARD_DEFAULTS.position),
    width: clamp(width, CARD_WIDTH.min, CARD_WIDTH.max, CARD_DEFAULTS.width),
    radius: clamp(radius, CARD_RADIUS.min, CARD_RADIUS.max, CARD_DEFAULTS.radius),
    shadow: typeof shadow === "boolean" ? shadow : CARD_DEFAULTS.shadow,
    showAvatar: typeof showAvatar === "boolean" ? showAvatar : CARD_DEFAULTS.showAvatar,
    animation: oneOf(animation, CARD_ANIMATIONS, CARD_DEFAULTS.animation),
    frameImageUrl: resolveAssetUrl(ctx, frameImage)
  };
}
function stopGameInput(event) {
  event.stopPropagation();
}
function stopGameKeys(event) {
  if (event.key === "Enter" || event.key === " ") event.stopPropagation();
}
function useContinueFocus(waiting) {
  const ref = useRef(null);
  useEffect(() => {
    var _a;
    if (waiting) (_a = ref.current) == null ? void 0 : _a.focus({ preventScroll: true });
  }, [waiting]);
  return ref;
}
var __defProp$1 = Object.defineProperty;
var __getOwnPropDesc$2 = Object.getOwnPropertyDescriptor;
var __defNormalProp$1 = (obj, key, value) => key in obj ? __defProp$1(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __decorateClass$2 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$2(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = decorator(result) || result;
  return result;
};
var __publicField$1 = (obj, key, value) => __defNormalProp$1(obj, key + "", value);
const VERTICAL = {
  top: "flex-start",
  center: "center",
  bottom: "flex-end"
};
const CARD_CSS = `
@keyframes sus-card-slide { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@keyframes sus-card-fade { from { opacity: 0; } to { opacity: 1; } }
.sus-card[data-animation="slide"] { animation: sus-card-slide 260ms cubic-bezier(0.2, 0, 0, 1) both; }
.sus-card[data-animation="fade"] { animation: sus-card-fade 220ms ease-out both; }
.sus-card-continue { appearance: none; border-radius: 999px; padding: 5px 16px; font: inherit; font-size: 13px; cursor: pointer; }
.sus-card-continue:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) { .sus-card { animation: none !important; } }
`;
function Avatar({ url, name, color }) {
  const [failedUrl, setFailedUrl] = useState(null);
  const frame = {
    width: 44,
    height: 44,
    flex: "none",
    borderRadius: "50%",
    overflow: "hidden",
    display: "grid",
    placeItems: "center",
    border: `2px solid ${color}`,
    fontWeight: 700,
    fontSize: 18
  };
  if (url && failedUrl !== url) {
    return /* @__PURE__ */ jsxDEV("span", { style: frame, "aria-hidden": true, children: /* @__PURE__ */ jsxDEV(
      "img",
      {
        src: url,
        alt: "",
        style: { width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" },
        onError: () => setFailedUrl(url)
      },
      void 0,
      false,
      {
        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/showcase-card.tsx",
        lineNumber: 57,
        columnNumber: 9
      },
      this
    ) }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/showcase-card.tsx",
      lineNumber: 56,
      columnNumber: 7
    }, this);
  }
  return /* @__PURE__ */ jsxDEV("span", { style: frame, "aria-hidden": true, children: Array.from(name)[0] ?? "" }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/showcase-card.tsx",
    lineNumber: 67,
    columnNumber: 5
  }, this);
}
function ShowcaseCardView(props) {
  var _a;
  const ctx = useExtensionContext();
  const look = useCardLook();
  const stripe = toneColor(props.tone, look.accentColor);
  const speaker = ((_a = props.speakerName) == null ? void 0 : _a.trim()) ?? "";
  const avatarUrl = look.showAvatar ? resolveAssetUrl(ctx, props.avatarUri) : null;
  const footer = look.footer.trim() !== "" ? look.footer : props.tip ?? "";
  const tags = (props.tags ?? []).filter((tag) => tag.trim() !== "");
  const waiting = props.waitForClick === true;
  const continueRef = useContinueFocus(waiting);
  return /* @__PURE__ */ jsxDEV(
    "div",
    {
      style: {
        position: "absolute",
        inset: 0,
        display: "flex",
        justifyContent: "center",
        alignItems: VERTICAL[look.position],
        padding: "4% 3%",
        boxSizing: "border-box",
        pointerEvents: "none"
      },
      children: [
        /* @__PURE__ */ jsxDEV("style", { children: CARD_CSS }, void 0, false, {
          fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/showcase-card.tsx",
          lineNumber: 97,
          columnNumber: 7
        }, this),
        /* @__PURE__ */ jsxDEV(
          "section",
          {
            className: "sus-card",
            "data-animation": look.animation,
            "data-tone": props.tone ?? "info",
            role: waiting ? "dialog" : "status",
            "aria-label": props.title || void 0,
            style: {
              position: "relative",
              boxSizing: "border-box",
              width: look.width,
              maxWidth: "94%",
              padding: "16px 20px 14px 24px",
              borderRadius: look.radius,
              overflow: "hidden",
              background: look.backgroundColor,
              color: look.textColor,
              fontFamily: look.fontFamily || void 0,
              boxShadow: look.shadow ? "0 18px 40px rgba(0, 0, 0, 0.35)" : "none",
              pointerEvents: waiting ? "auto" : "none"
            },
            children: [
              /* @__PURE__ */ jsxDEV(
                "span",
                {
                  "aria-hidden": true,
                  style: { position: "absolute", left: 0, top: 0, bottom: 0, width: 6, background: stripe }
                },
                void 0,
                false,
                {
                  fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/showcase-card.tsx",
                  lineNumber: 119,
                  columnNumber: 9
                },
                this
              ),
              look.frameImageUrl && /* @__PURE__ */ jsxDEV(
                "span",
                {
                  "aria-hidden": true,
                  style: {
                    position: "absolute",
                    inset: 0,
                    backgroundImage: `url("${look.frameImageUrl}")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    opacity: 0.22,
                    pointerEvents: "none"
                  }
                },
                void 0,
                false,
                {
                  fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/showcase-card.tsx",
                  lineNumber: 124,
                  columnNumber: 11
                },
                this
              ),
              /* @__PURE__ */ jsxDEV("div", { style: { position: "relative", display: "flex", gap: 12, alignItems: "flex-start" }, children: [
                look.showAvatar && speaker && /* @__PURE__ */ jsxDEV(Avatar, { url: avatarUrl, name: speaker, color: stripe }, void 0, false, {
                  fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/showcase-card.tsx",
                  lineNumber: 138,
                  columnNumber: 42
                }, this),
                /* @__PURE__ */ jsxDEV("div", { style: { flex: 1, minWidth: 0 }, children: [
                  /* @__PURE__ */ jsxDEV("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                    /* @__PURE__ */ jsxDEV("strong", { style: { flex: 1, minWidth: 0, fontSize: 17, lineHeight: 1.35, color: stripe }, children: props.title }, void 0, false, {
                      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/showcase-card.tsx",
                      lineNumber: 141,
                      columnNumber: 15
                    }, this),
                    look.badge.trim() !== "" && /* @__PURE__ */ jsxDEV(
                      "span",
                      {
                        style: {
                          flex: "none",
                          padding: "1px 8px",
                          borderRadius: 999,
                          border: `1px solid ${look.accentColor}`,
                          color: look.accentColor,
                          fontSize: 11,
                          lineHeight: "18px"
                        },
                        children: look.badge
                      },
                      void 0,
                      false,
                      {
                        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/showcase-card.tsx",
                        lineNumber: 145,
                        columnNumber: 17
                      },
                      this
                    )
                  ] }, void 0, true, {
                    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/showcase-card.tsx",
                    lineNumber: 140,
                    columnNumber: 13
                  }, this),
                  speaker && /* @__PURE__ */ jsxDEV("div", { style: { marginTop: 2, fontSize: 12, opacity: 0.72 }, children: speaker }, void 0, false, {
                    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/showcase-card.tsx",
                    lineNumber: 160,
                    columnNumber: 25
                  }, this),
                  props.body && /* @__PURE__ */ jsxDEV("p", { style: { margin: "8px 0 0", fontSize: 14, lineHeight: 1.6, whiteSpace: "pre-wrap" }, children: props.body }, void 0, false, {
                    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/showcase-card.tsx",
                    lineNumber: 162,
                    columnNumber: 15
                  }, this),
                  tags.length > 0 && /* @__PURE__ */ jsxDEV("div", { style: { display: "flex", flexWrap: "wrap", gap: 6, marginTop: 10 }, children: tags.map((tag, index) => /* @__PURE__ */ jsxDEV(
                    "span",
                    {
                      style: { padding: "1px 8px", borderRadius: 4, background: "rgba(255, 255, 255, 0.1)", fontSize: 11 },
                      children: tag
                    },
                    `${tag}-${index}`,
                    false,
                    {
                      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/showcase-card.tsx",
                      lineNumber: 167,
                      columnNumber: 19
                    },
                    this
                  )) }, void 0, false, {
                    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/showcase-card.tsx",
                    lineNumber: 165,
                    columnNumber: 15
                  }, this)
                ] }, void 0, true, {
                  fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/showcase-card.tsx",
                  lineNumber: 139,
                  columnNumber: 11
                }, this)
              ] }, void 0, true, {
                fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/showcase-card.tsx",
                lineNumber: 137,
                columnNumber: 9
              }, this),
              (footer || props.fragmentLabel || waiting) && /* @__PURE__ */ jsxDEV(
                "div",
                {
                  style: {
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    marginTop: 12,
                    paddingTop: 10,
                    borderTop: "1px solid rgba(255, 255, 255, 0.12)",
                    fontSize: 12
                  },
                  children: [
                    /* @__PURE__ */ jsxDEV("div", { style: { flex: 1, minWidth: 0, opacity: 0.7, whiteSpace: "pre-wrap" }, children: [
                      footer,
                      footer && props.fragmentLabel ? " · " : "",
                      props.fragmentLabel ? `相关片段：${props.fragmentLabel}` : ""
                    ] }, void 0, true, {
                      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/showcase-card.tsx",
                      lineNumber: 191,
                      columnNumber: 13
                    }, this),
                    waiting && /* @__PURE__ */ jsxDEV(
                      "button",
                      {
                        ref: continueRef,
                        type: "button",
                        className: "sus-card-continue",
                        onPointerDownCapture: stopGameInput,
                        onMouseDownCapture: stopGameInput,
                        onKeyDownCapture: stopGameKeys,
                        onKeyUpCapture: stopGameKeys,
                        onClick: (event) => {
                          var _a2;
                          event.stopPropagation();
                          (_a2 = props.onClose) == null ? void 0 : _a2.call(props);
                        },
                        style: { border: `1px solid ${stripe}`, background: "transparent", color: look.textColor },
                        children: "继续"
                      },
                      void 0,
                      false,
                      {
                        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/showcase-card.tsx",
                        lineNumber: 197,
                        columnNumber: 15
                      },
                      this
                    )
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/showcase-card.tsx",
                  lineNumber: 179,
                  columnNumber: 11
                },
                this
              )
            ]
          },
          void 0,
          true,
          {
            fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/showcase-card.tsx",
            lineNumber: 98,
            columnNumber: 7
          },
          this
        )
      ]
    },
    void 0,
    true,
    {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/showcase-card.tsx",
      lineNumber: 85,
      columnNumber: 5
    },
    this
  );
}
let ShowcaseCard = class extends Extension {
  render() {
    return { component: ShowcaseCardView, props: this.data ?? {} };
  }
};
__publicField$1(ShowcaseCard, "settings", settings((s) => ({
  [CARD_FIELDS.badge]: s.string("角标文字").default(CARD_DEFAULTS.badge).describe("卡片右上角的小标签；留空不显示。"),
  [CARD_FIELDS.footer]: s.string("页脚小字").multiline().default(CARD_DEFAULTS.footer).describe("卡片底部的一行小字；留空时随机显示一条启用的「页脚小贴士」。"),
  [CARD_FIELDS.accentColor]: s.color("强调色").default(CARD_DEFAULTS.accentColor).allowAlpha(false).describe("标题、角标和「提示」色条的颜色。"),
  [CARD_FIELDS.backgroundColor]: s.color("卡片底色").default(CARD_DEFAULTS.backgroundColor).describe("可以调透明度，让卡片后面的画面透出来。"),
  [CARD_FIELDS.textColor]: s.color("文字颜色").default(CARD_DEFAULTS.textColor).allowAlpha(false),
  [CARD_FIELDS.fontFamily]: s.string("卡片字体").default(CARD_DEFAULTS.fontFamily).describe("CSS 字体名；留空跟随游戏默认字体。"),
  [CARD_FIELDS.position]: s.enum("卡片位置", CARD_POSITIONS).labels({ top: "顶部", center: "居中", bottom: "底部" }).default(CARD_DEFAULTS.position),
  [CARD_FIELDS.width]: s.number("卡片宽度").default(CARD_WIDTH.default).range(CARD_WIDTH.min, CARD_WIDTH.max).step(CARD_WIDTH.step).describe("单位是像素；画面比卡片窄时自动收窄。"),
  [CARD_FIELDS.radius]: s.number("圆角").default(CARD_RADIUS.default).range(CARD_RADIUS.min, CARD_RADIUS.max).step(1),
  [CARD_FIELDS.shadow]: s.boolean("卡片投影").default(CARD_DEFAULTS.shadow),
  [CARD_FIELDS.showAvatar]: s.boolean("显示角色头像").default(CARD_DEFAULTS.showAvatar).describe("有署名角色时在标题左边显示头像。"),
  [CARD_FIELDS.frameImage]: s.asset("背景纹理").accepts("image").describe("一张图片，淡淡地铺在卡片底下。"),
  [CARD_FIELDS.appearSound]: s.asset("出现音效").accepts("audio").describe("卡片出现时播放一次。"),
  [CARD_FIELDS.animation]: s.enum("出场动画", CARD_ANIMATIONS).labels({ slide: "滑入", fade: "淡入", none: "无" }).default(CARD_DEFAULTS.animation)
})));
ShowcaseCard = __decorateClass$2([
  extension({ id: CARD_MODULE, label: "演示卡片" })
], ShowcaseCard);
var __getOwnPropDesc$1 = Object.getOwnPropertyDescriptor;
var __decorateClass$1 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$1(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = decorator(result) || result;
  return result;
};
const BANNER_CSS = `
@keyframes sus-banner-drop { from { opacity: 0; transform: translateY(-12px); } to { opacity: 1; transform: none; } }
@keyframes sus-banner-fade { from { opacity: 0; } to { opacity: 1; } }
.sus-banner[data-animation="slide"] { animation: sus-banner-drop 240ms cubic-bezier(0.2, 0, 0, 1) both; }
.sus-banner[data-animation="fade"] { animation: sus-banner-fade 220ms ease-out both; }
.sus-banner-continue { appearance: none; border-radius: 999px; padding: 3px 12px; font: inherit; font-size: 12px; cursor: pointer; }
.sus-banner-continue:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) { .sus-banner { animation: none !important; } }
`;
function ShowcaseBannerView(props) {
  const look = useCardLook();
  const stripe = toneColor(props.tone, look.accentColor);
  const waiting = props.waitForClick === true;
  const continueRef = useContinueFocus(waiting);
  const wrapper = {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    display: "flex",
    justifyContent: "center",
    padding: "2% 3% 0",
    boxSizing: "border-box",
    pointerEvents: "none"
  };
  return /* @__PURE__ */ jsxDEV("div", { style: wrapper, children: [
    /* @__PURE__ */ jsxDEV("style", { children: BANNER_CSS }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/showcase-banner.tsx",
      lineNumber: 44,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(
      "div",
      {
        className: "sus-banner",
        "data-animation": look.animation,
        role: waiting ? "dialog" : "status",
        "aria-label": props.title || void 0,
        style: {
          display: "flex",
          alignItems: "center",
          gap: 12,
          boxSizing: "border-box",
          width: Math.round(look.width * 1.3),
          maxWidth: "94%",
          padding: "10px 16px",
          borderRadius: look.radius,
          borderLeft: `6px solid ${stripe}`,
          background: look.backgroundColor,
          color: look.textColor,
          fontFamily: look.fontFamily || void 0,
          boxShadow: look.shadow ? "0 10px 28px rgba(0, 0, 0, 0.3)" : "none",
          pointerEvents: waiting ? "auto" : "none"
        },
        children: [
          look.badge.trim() !== "" && /* @__PURE__ */ jsxDEV("span", { style: { flex: "none", fontSize: 11, color: look.accentColor }, children: look.badge }, void 0, false, {
            fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/showcase-banner.tsx",
            lineNumber: 68,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("strong", { style: { flex: "none", color: stripe }, children: props.title }, void 0, false, {
            fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/showcase-banner.tsx",
            lineNumber: 70,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDEV(
            "span",
            {
              style: { flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", opacity: 0.85 },
              children: [
                props.speakerName ? `${props.speakerName}：` : "",
                props.body
              ]
            },
            void 0,
            true,
            {
              fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/showcase-banner.tsx",
              lineNumber: 71,
              columnNumber: 9
            },
            this
          ),
          waiting && /* @__PURE__ */ jsxDEV(
            "button",
            {
              ref: continueRef,
              type: "button",
              className: "sus-banner-continue",
              onPointerDownCapture: stopGameInput,
              onMouseDownCapture: stopGameInput,
              onKeyDownCapture: stopGameKeys,
              onKeyUpCapture: stopGameKeys,
              onClick: (event) => {
                var _a;
                event.stopPropagation();
                (_a = props.onClose) == null ? void 0 : _a.call(props);
              },
              style: { border: `1px solid ${stripe}`, background: "transparent", color: look.textColor },
              children: "继续"
            },
            void 0,
            false,
            {
              fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/showcase-banner.tsx",
              lineNumber: 78,
              columnNumber: 11
            },
            this
          )
        ]
      },
      void 0,
      true,
      {
        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/showcase-banner.tsx",
        lineNumber: 45,
        columnNumber: 7
      },
      this
    )
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/showcase-banner.tsx",
    lineNumber: 43,
    columnNumber: 5
  }, this);
}
let ShowcaseBanner = class extends Extension {
  render() {
    return { component: ShowcaseBannerView, props: this.data ?? {} };
  }
};
ShowcaseBanner = __decorateClass$1([
  extension({ id: BANNER_MODULE, label: "演示横幅", hidden: true })
], ShowcaseBanner);
const PASSIVE_OPTIONS = { size: "(100%, 100%)", position: "(0, 0)", interactable: false };
const WAITING_OPTIONS = { size: "(100%, 100%)", position: "(0, 0)", interactable: true };
const engineStates = /* @__PURE__ */ new WeakMap();
const NO_ENGINE = {};
function engineOf(ctx) {
  const host = ctx.getHost();
  return (host == null ? void 0 : host.application) ?? NO_ENGINE;
}
function stateOf(ctx) {
  const engine = engineOf(ctx);
  let state = engineStates.get(engine);
  if (!state) {
    state = { token: 0, last: null, waiting: null };
    engineStates.set(engine, state);
  }
  return state;
}
function isPlainObject$1(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function logLevelOf(ctx) {
  const value = ctx.settings.get(SETTING.logLevel);
  return LOG_LEVELS.includes(value ?? "") ? value : "normal";
}
function log(ctx, level, message, detail) {
  const current = logLevelOf(ctx);
  if (current === "quiet" || level === "verbose" && current !== "verbose") return;
  if (detail === void 0) console.info(`[studio-ui-showcase] ${message}`);
  else console.info(`[studio-ui-showcase] ${message}`, detail);
}
const warnedCardUIs = /* @__PURE__ */ new Set();
function resolveCardUI(ref) {
  if (typeof ref !== "string" || ref.trim() === "") return CARD_MODULE;
  const trimmed = ref.trim();
  try {
    const { extensionId, uiId } = resolveUIRef(trimmed, EXTENSION_ID);
    if (extensionId === EXTENSION_ID && (uiId === CARD_MODULE || uiId === BANNER_MODULE)) return uiId;
  } catch {
  }
  if (!warnedCardUIs.has(trimmed)) {
    warnedCardUIs.add(trimmed);
    console.warn(
      `[studio-ui-showcase] 「卡片使用的界面」只能选本扩展的「演示卡片」或「演示横幅」，${trimmed} 用不了，先用演示卡片。`
    );
  }
  return CARD_MODULE;
}
function toSeconds(value) {
  return typeof value === "number" && Number.isFinite(value) ? Math.min(CARD_SECONDS.max, Math.max(CARD_SECONDS.min, value)) : CARD_SECONDS.default;
}
function closeOpenCards(ctx) {
  for (const id of [CARD_MODULE, BANNER_MODULE]) {
    if (ctx.ui.isVisible(id)) void ctx.ui.hide(id);
  }
}
function playAppearSound(ctx) {
  const uri = ctx.settings.get(SETTING.appearSound);
  if (typeof uri !== "string" || uri.trim() === "") return;
  try {
    void Promise.resolve(ctx.sound.play(uri)).catch((error) => {
      console.warn("[studio-ui-showcase] 出现音效播放失败", { uri }, error);
    });
  } catch (error) {
    console.warn("[studio-ui-showcase] 出现音效播放失败", { uri }, error);
  }
}
const WAITING_CHECK_MS = 400;
let lastShownCtx = null;
function presentCard(ctx, payload, options) {
  const { signal } = options;
  if (signal == null ? void 0 : signal.aborted) return Promise.resolve();
  const state = stateOf(ctx);
  const previousWaiting = state.waiting;
  state.waiting = null;
  previousWaiting == null ? void 0 : previousWaiting();
  const token = ++state.token;
  const seconds = toSeconds(options.seconds);
  const uiId = resolveCardUI(ctx.settings.get(SETTING.cardUI));
  state.last = { payload: { ...payload, waitForClick: false, onClose: void 0 }, seconds };
  lastShownCtx = ctx;
  closeOpenCards(ctx);
  playAppearSound(ctx);
  if (!options.waitForClick) {
    try {
      void Promise.resolve(ctx.ui.show(uiId, { ...payload, waitForClick: false }, PASSIVE_OPTIONS)).catch((error) => {
        console.warn("[studio-ui-showcase] 卡片没能打开", error);
      });
    } catch (error) {
      console.warn("[studio-ui-showcase] 卡片没能打开", error);
    }
    setTimeout(() => {
      if (state.token === token && ctx.ui.isVisible(uiId)) void ctx.ui.hide(uiId);
    }, seconds * 1e3);
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    let finished = false;
    let watcher = null;
    const finish = () => {
      if (finished) return;
      finished = true;
      if (state.waiting === finish) state.waiting = null;
      if (watcher !== null) clearInterval(watcher);
      signal == null ? void 0 : signal.removeEventListener("abort", finish);
      if (state.token === token && ctx.ui.isVisible(uiId)) void ctx.ui.hide(uiId);
      resolve();
    };
    state.waiting = finish;
    signal == null ? void 0 : signal.addEventListener("abort", finish, { once: true });
    const watch = () => {
      if (finished) return;
      if (!ctx.ui.isVisible(uiId)) {
        console.warn("[studio-ui-showcase] 等待中的卡片不在画面上了，剧情继续");
        finish();
        return;
      }
      watcher = setInterval(() => {
        if (!ctx.ui.isVisible(uiId)) {
          console.warn("[studio-ui-showcase] 等待中的卡片不在画面上了，剧情继续");
          finish();
        }
      }, WAITING_CHECK_MS);
    };
    try {
      Promise.resolve(ctx.ui.show(uiId, { ...payload, waitForClick: true, onClose: finish }, WAITING_OPTIONS)).then(
        watch,
        (error) => {
          console.warn("[studio-ui-showcase] 卡片没能打开，剧情继续", error);
          finish();
        }
      );
    } catch (error) {
      console.warn("[studio-ui-showcase] 卡片没能打开，剧情继续", error);
      finish();
    }
  });
}
function replayLastCard() {
  const ctx = lastShownCtx;
  if (!ctx) {
    console.info("[studio-ui-showcase] 还没有显示过卡片，没有可以重看的。");
    return;
  }
  const state = stateOf(ctx);
  if (state.waiting) {
    log(ctx, "normal", "卡片正在等玩家点「继续」，先不重看。");
    return;
  }
  const last = state.last;
  if (!last) return;
  log(ctx, "normal", `重看卡片「${last.payload.title ?? ""}」`);
  log(ctx, "verbose", "卡片内容", last.payload);
  void presentCard(ctx, last.payload, { waitForClick: false, seconds: last.seconds });
}
function normalizeReplayKey(value) {
  if (typeof value !== "string") {
    if (value !== void 0 && value !== null) {
      console.warn("[studio-ui-showcase] 「重看上一张卡片」不是快捷键文字，改用默认的 Alt+KeyD", value);
    }
    return DEFAULT_REPLAY_KEY;
  }
  const trimmed = value.trim();
  if (trimmed === "") return "";
  try {
    return normalizeShortcut(trimmed);
  } catch (error) {
    console.warn("[studio-ui-showcase] 「重看上一张卡片」快捷键写坏了，改用默认的 Alt+KeyD", value, error);
    return DEFAULT_REPLAY_KEY;
  }
}
let replayBinding = null;
let unsubscribeReplayKey = null;
function bindReplayKey(ctx, value) {
  const shortcut = normalizeReplayKey(value);
  if ((replayBinding == null ? void 0 : replayBinding.shortcut) === shortcut) return;
  replayBinding == null ? void 0 : replayBinding.unbind();
  replayBinding = null;
  if (!shortcut) return;
  try {
    replayBinding = { shortcut, unbind: ctx.input.bindShortcut(shortcut, replayLastCard) };
  } catch (error) {
    console.warn("[studio-ui-showcase] 「重看上一张卡片」快捷键绑定失败", { shortcut }, error);
  }
}
function installReplayShortcut(ctx) {
  bindReplayKey(ctx, ctx.settings.get(SETTING.replayKey));
  if (unsubscribeReplayKey) return;
  try {
    unsubscribeReplayKey = ctx.settings.subscribe(SETTING.replayKey, (next) => bindReplayKey(ctx, next));
  } catch (error) {
    console.warn("[studio-ui-showcase] 订阅快捷键设置失败（当前快捷键仍然有效）", error);
  }
}
function resolveSpeaker(ctx, speakerParam) {
  var _a;
  let characterId = typeof speakerParam === "string" ? speakerParam.trim() : "";
  let expression = "";
  if (!characterId && ctx.settings.get(SETTING.useHost) !== false) {
    const host = ctx.settings.get(SETTING.hostCharacter);
    characterId = typeof host === "string" ? host.trim() : "";
    const face = ctx.settings.get(SETTING.hostExpression);
    expression = typeof face === "string" ? face.trim() : "";
  }
  if (!characterId) return {};
  const character = ctx.character.get(characterId);
  if (!character) {
    log(ctx, "normal", `署名角色 ${characterId} 在工程里找不到，这张卡片不署名。`);
    return {};
  }
  const portrait = expression ? character.portraits.find((item) => item.name === expression || item.id === expression) : void 0;
  return {
    speakerName: character.name,
    avatarUri: (portrait == null ? void 0 : portrait.uri) ?? character.avatarUri ?? ((_a = character.portraits[0]) == null ? void 0 : _a.uri)
  };
}
function pickTip(ctx, random = Math.random) {
  const rows = ctx.settings.get(SETTING.tips);
  if (!Array.isArray(rows)) return void 0;
  const usable = rows.filter(isPlainObject$1).filter((row) => row.enabled !== false && typeof row.text === "string" && row.text.trim() !== "").map((row) => row.text);
  if (usable.length === 0) return void 0;
  return usable[Math.min(usable.length - 1, Math.floor(random() * usable.length))];
}
async function describeFooterFragment(ctx) {
  const ref = ctx.settings.get(SETTING.footerFragment);
  if (!isPlainObject$1(ref) || typeof ref.fragmentId !== "string" || ref.fragmentId === "") return void 0;
  const fragmentId = ref.fragmentId;
  const chapterId = typeof ref.chapterId === "string" ? ref.chapterId : "";
  try {
    const chapterIds = chapterId ? [chapterId] : ctx.story.listChapters().map((chapter) => chapter.id);
    for (const id of chapterIds) {
      const chapter = await ctx.story.getChapter(id);
      const fragment = chapter == null ? void 0 : chapter.fragments.find((item) => item.id === fragmentId);
      if (chapter && fragment) return `${chapter.name} · ${fragment.name}`;
    }
  } catch (error) {
    console.warn("[studio-ui-showcase] 读取「页脚提到的片段」的名字失败", error);
  }
  return void 0;
}
function deepFreeze(value) {
  if (typeof value === "object" && value !== null) {
    for (const child of Object.values(value)) deepFreeze(child);
    Object.freeze(value);
  }
  return value;
}
const DEFAULT_TIERS = deepFreeze([
  { name: "挚友", min: 80, highlight: true },
  { name: "朋友", min: 50, highlight: false },
  { name: "路人", min: 0, highlight: false }
]);
const DEFAULT_DISPLAY = deepFreeze({
  title: "评级结果",
  message: "当前评级：{tier}（{score} 分）",
  tags: ["演示"],
  showCard: true
});
const MAX_DISPLAY_TAGS = 5;
const NO_TIER_LABEL = "无";
function isUsableNumber(value) {
  return typeof value === "number" && Number.isFinite(value);
}
function pickTier(tiers, score) {
  const value = isUsableNumber(score) ? score : 0;
  for (let index = 0; index < tiers.length; index += 1) {
    const tier = tiers[index];
    if (value >= (isUsableNumber(tier.min) ? tier.min : 0)) return { index, tier };
  }
  return null;
}
function fillMessage(template, values) {
  return template.replace(
    /\{(tier|score)\}/g,
    (_match, key) => key === "tier" ? values.tier : String(values.score)
  );
}
function isPlainObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function checkScoreDisplay(value) {
  if (!isPlainObject(value)) return '卡片配置必须是一个对象，例如 { "title": "评级结果", ... }';
  if (typeof value.title !== "string") return "title（标题）必须是文字";
  if (typeof value.message !== "string") return "message（文案）必须是文字";
  if (!Array.isArray(value.tags) || value.tags.some((tag) => typeof tag !== "string")) {
    return "tags（标签）必须是文字列表";
  }
  if (value.tags.length > MAX_DISPLAY_TAGS) return `tags（标签）最多 ${MAX_DISPLAY_TAGS} 个`;
  if (typeof value.showCard !== "boolean") return "showCard（显示卡片）必须是 true 或 false";
  const extra = Object.keys(value).filter((key) => !["title", "message", "tags", "showCard"].includes(key));
  if (extra.length > 0) return `卡片配置里有不认识的字段：${extra.join("、")}`;
  return true;
}
function readScoreDisplay(value) {
  const source = isPlainObject(value) ? value : {};
  const tags = Array.isArray(source.tags) ? source.tags.filter((tag) => typeof tag === "string").slice(0, MAX_DISPLAY_TAGS) : [...DEFAULT_DISPLAY.tags];
  return {
    title: typeof source.title === "string" ? source.title : DEFAULT_DISPLAY.title,
    message: typeof source.message === "string" ? source.message : DEFAULT_DISPLAY.message,
    tags,
    showCard: typeof source.showCard === "boolean" ? source.showCard : DEFAULT_DISPLAY.showCard
  };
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
async function callAfterFragment(ctx, params, signal) {
  const fragmentId = typeof params.afterFragment === "string" ? params.afterFragment.trim() : "";
  if (!fragmentId || (signal == null ? void 0 : signal.aborted)) return;
  const chapterId = typeof params.afterChapter === "string" ? params.afterChapter.trim() : "";
  log(ctx, "normal", `调用片段 ${fragmentId}`);
  try {
    await ctx.flow.callFragment(fragmentId, chapterId ? { chapterId } : void 0);
  } catch (error) {
    if (signal == null ? void 0 : signal.aborted) return;
    console.warn("[studio-ui-showcase] 调用片段失败", { fragmentId, chapterId }, error);
  }
}
function toTone(value) {
  return typeof value === "string" && TONES.includes(value) ? value : "info";
}
function text(value) {
  return typeof value === "string" ? value : "";
}
function toScore(value) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (value === void 0 || value === null) return SCORE_DEFAULT;
  if (typeof value === "string") {
    if (value.trim() === "") return SCORE_DEFAULT;
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return 0;
}
async function showCard(ctx, params) {
  const signal = ctx.flow.signal;
  if (ctx.flow.isRestoring) {
    await callAfterFragment(ctx, params, signal);
    return;
  }
  const payload = {
    title: text(params.title),
    body: text(params.body),
    tone: toTone(params.tone),
    ...resolveSpeaker(ctx, params.speaker),
    tip: pickTip(ctx),
    fragmentLabel: await describeFooterFragment(ctx)
  };
  if (signal == null ? void 0 : signal.aborted) return;
  const waitForClick = params.waitForClick === true;
  log(ctx, "normal", `显示卡片「${payload.title}」${waitForClick ? "，等玩家点「继续」" : ""}`);
  log(ctx, "verbose", "卡片内容", payload);
  await presentCard(ctx, payload, { waitForClick, seconds: params.seconds, signal });
  await callAfterFragment(ctx, params, signal);
}
function readTiers(value) {
  if (!Array.isArray(value)) return [...DEFAULT_TIERS];
  return value.filter((row) => typeof row === "object" && row !== null).map((row) => ({
    name: text(row.name),
    min: typeof row.min === "number" && Number.isFinite(row.min) ? row.min : 0,
    highlight: row.highlight === true
  }));
}
async function rateScore(ctx, params, mode) {
  const signal = ctx.flow.signal;
  const score = toScore(params.score);
  const tiers = readTiers(params.tiers);
  const picked = pickTier(tiers, score);
  const tierName = (picked == null ? void 0 : picked.tier.name) ?? "";
  const display = readScoreDisplay(params.display);
  log(ctx, "normal", `${score} 分 → ${tierName ? `「${tierName}」` : "没有满足的档位"}`);
  if (mode === "run" && display.showCard) {
    const payload = {
      title: display.title,
      body: fillMessage(display.message, { tier: tierName || NO_TIER_LABEL, score }),
      tone: (picked == null ? void 0 : picked.tier.highlight) ? "success" : "info",
      tags: display.tags,
      tip: pickTip(ctx),
      fragmentLabel: await describeFooterFragment(ctx)
    };
    log(ctx, "verbose", "卡片内容", payload);
    void presentCard(ctx, payload, { waitForClick: false, seconds: CARD_SECONDS.default, signal });
  }
  return tierName;
}
let ShowcaseSystem = class extends Extension {
  /** 绑定「重看上一张卡片」快捷键（整个扩展一份，重复调用是安全的）。 */
  static onRegister(ctx) {
    installReplayShortcut(ctx);
  }
};
__publicField(ShowcaseSystem, "settings", settings((s) => ({
  [SYSTEM_FIELDS.useHost]: s.boolean("没填署名时用主持角色").default(true).describe("「显示演示卡片」没选署名角色时，卡片上显示下面的主持角色。"),
  [SYSTEM_FIELDS.hostCharacter]: s.character("主持角色").describe("默认署名的角色。").enabledWhen(SYSTEM_FIELDS.useHost),
  [SYSTEM_FIELDS.hostExpression]: s.string("主持角色表情").default("").describe("头像用这个表情的立绘；留空用角色头像。").enabledWhen(SYSTEM_FIELDS.useHost),
  [SYSTEM_FIELDS.cardUI]: s.uiRef("卡片使用的界面").default(CARD_MODULE).describe("本扩展的「演示卡片」或隐藏的「演示横幅」。"),
  [SYSTEM_FIELDS.replayKey]: s.shortcut("重看上一张卡片").default(DEFAULT_REPLAY_KEY).describe("游戏里按下后，再显示一次最近的卡片。留空不绑定。"),
  [SYSTEM_FIELDS.footerFragment]: s.fragmentRef("页脚提到的片段").describe("卡片页脚写上这个片段的「章节 · 片段」名字，只显示，不跳转。"),
  [SYSTEM_FIELDS.logLevel]: s.enum("控制台日志", LOG_LEVELS).labels({ quiet: "只报问题", normal: "每张卡片一行", verbose: "详细（含卡片内容）" }).default("normal"),
  [SYSTEM_FIELDS.tips]: s.array("页脚小贴士", (item) => ({
    text: item.string("文字"),
    enabled: item.boolean("启用").default(true)
  })).itemDefault({ text: "", enabled: true }).maxItems(5).addLabel("添加小贴士").emptyHint("还没有小贴士").describe("「页脚小字」留空时，卡片页脚随机显示一条启用的小贴士。")
})));
__publicField(ShowcaseSystem, "showCard", method({
  id: SHOW_CARD_METHOD,
  title: "显示演示卡片",
  description: "在画面上显示一张卡片，外观在扩展设置里调。可以停留几秒自动消失，也可以等玩家点「继续」；之后还能调用一个片段。",
  schema: {
    title: { type: "string", label: "标题", default: "组件包演示" },
    body: {
      type: "string",
      label: "正文",
      multiline: true,
      default: "卡片的外观来自扩展设置，内容来自这条指令。"
    },
    tone: {
      type: "enum",
      label: "色调",
      default: "info",
      options: [
        { label: "提示", value: "info" },
        { label: "好消息", value: "success" },
        { label: "注意", value: "warning" }
      ]
    },
    speaker: { type: "character", label: "署名角色" },
    seconds: {
      type: "number",
      label: "停留秒数",
      default: CARD_SECONDS.default,
      min: CARD_SECONDS.min,
      max: CARD_SECONDS.max,
      step: CARD_SECONDS.step,
      unit: "秒",
      visibleWhen: { field: "waitForClick", equals: false }
    },
    waitForClick: { type: "boolean", label: "等玩家点「继续」", default: false },
    afterFragment: { type: "fragment", label: "然后调用的片段（可选）", chapterField: "afterChapter" }
  },
  async run(ctx, params) {
    await showCard(ctx, params);
  },
  // 定位、读档重放：不显示卡片，片段照常调用（重建剧情路线）。
  async runImmediately(ctx, params) {
    await callAfterFragment(ctx, params, ctx.flow.signal);
  },
  // 快进：不停下来显示卡片，片段照常调用（片段里的内容按引擎规则快进）。
  async skip(ctx, params) {
    await callAfterFragment(ctx, params, ctx.flow.signal);
  }
}));
__publicField(ShowcaseSystem, "rateScore", method({
  id: RATE_SCORE_METHOD,
  title: "按分数评级",
  description: "从上往下比较「评级档位」，分数达到某一档的最低分就返回这一档的名字（都不满足时返回空文字），可以直接放进条件判断。正常执行时按「卡片配置」显示一张结果卡片。",
  returns: { type: "string", label: "评级名" },
  performanceSafe: true,
  schema: {
    score: {
      type: "number",
      label: "分数",
      default: SCORE_DEFAULT,
      min: SCORE_RANGE.min,
      max: SCORE_RANGE.max
    },
    tiers: {
      type: "list",
      label: "评级档位",
      description: "从上往下比较，分数达到「最低分」就用这一档；排在前面的先比较。",
      item: {
        name: { type: "string", label: "评级名" },
        min: { type: "number", label: "最低分", default: 0, min: SCORE_RANGE.min, max: SCORE_RANGE.max },
        highlight: { type: "boolean", label: "醒目显示", default: false }
      },
      minItems: MIN_TIERS,
      maxItems: MAX_TIERS,
      default: DEFAULT_TIERS
    },
    display: {
      type: "data",
      label: "卡片配置",
      description: "{ title: string; message: string; tags: string[]; showCard: boolean }。message 里的 {tier}、{score} 会换成评级名与分数。",
      default: DEFAULT_DISPLAY,
      validate: (value) => checkScoreDisplay(value)
    }
  },
  async run(ctx, params) {
    return rateScore(ctx, params, "run");
  },
  async runImmediately(ctx, params) {
    return rateScore(ctx, params, "quiet");
  },
  async skip(ctx, params) {
    return rateScore(ctx, params, "quiet");
  }
}));
ShowcaseSystem = __decorateClass([
  extension({ id: SYSTEM_MODULE, label: "演示方法" })
], ShowcaseSystem);
export {
  ShowcaseBanner,
  ShowcaseCard,
  ShowcaseSystem,
  manifest
};
//# sourceMappingURL=index.mjs.map
