import { jsxDEV, Fragment } from "react/jsx-dev-runtime";
import { useStudioLocale, useSetting, useInspectorEnvironment, FieldRow, Row, ParamField, useParam, Stack, SectionTitle, Button, Section, TextInput, NumberSlider, Switch, AutoSettings, SettingField, toast, Tabs, confirm, CharacterPicker, CharacterExpressionPicker, UIRefPicker, ShortcutInput, FragmentRefPicker, Select, ColorPicker, FontPicker, Segmented, AssetPicker, Panel, useParams, AutoParams } from "@avg-studio/studio-ui";
import { useState } from "react";
const CARD_MODULE = "showcase-card";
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
const TONES = ["info", "success", "warning"];
const CARD_WIDTH = { min: 280, max: 720, step: 10, default: 460 };
const CARD_RADIUS = { default: 14 };
const SHOW_CARD_METHOD = "show-card";
const RATE_SCORE_METHOD = "rate-score";
const SHOW_CARD_PARAMS = {
  title: "title",
  body: "body",
  tone: "tone",
  speaker: "speaker",
  seconds: "seconds",
  waitForClick: "waitForClick"
};
const CARD_SECONDS = { default: 3 };
const RATE_SCORE_PARAMS = {
  score: "score",
  tiers: "tiers",
  display: "display"
};
const SCORE_RANGE = { min: 0, max: 100 };
const SCORE_DEFAULT = 60;
const MIN_TIERS = 1;
const MAX_TIERS = 6;
function deepFreeze(value) {
  if (typeof value === "object" && value !== null) {
    for (const child of Object.values(value)) deepFreeze(child);
    Object.freeze(value);
  }
  return value;
}
deepFreeze([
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
function findShadowedTiers(tiers) {
  const shadowed = /* @__PURE__ */ new Map();
  for (let index = 1; index < tiers.length; index += 1) {
    const min = isUsableNumber(tiers[index].min) ? tiers[index].min : 0;
    for (let earlier = 0; earlier < index; earlier += 1) {
      const earlierMin = isUsableNumber(tiers[earlier].min) ? tiers[earlier].min : 0;
      if (earlierMin <= min) {
        shadowed.set(index, earlier);
        break;
      }
    }
  }
  return shadowed;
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
const ZH = {
  preview: {
    title: "实时预览 · useSetting",
    description: "样例卡片读了外观设置。每一块各读各的设置，改哪一项只重画读了它的那一块。",
    sampleTitle: "卡片标题示例",
    sampleBody: "正文来自方法的指令，外观来自这一页的设置。",
    hostName: "主持角色",
    footerTip: "（页脚小字留空：游戏里随机显示一条启用的页脚小贴士，没有就不显示）",
    positions: { top: "顶部", center: "居中", bottom: "底部" },
    animations: { slide: "滑入", fade: "淡入", none: "无动画" },
    status: (position, width, animation) => `位置：${position} · 宽 ${width}px · ${animation}`,
    screenName: (position) => `卡片在画面${position}`,
    continueLabel: "继续"
  },
  tabs: {
    look: "外观",
    behavior: "行为",
    basics: "基础件与布局",
    auto: "现成字段与自动表单",
    ariaLabel: "演示分组"
  },
  restore: "恢复默认",
  look: {
    textSection: "文字 · TextInput",
    textSectionHint: "单行与多行输入框。「恢复默认」改过之后才能点，用的是 useSetting 返回的 isModified 与 reset。",
    badge: "角标文字",
    badgeHint: "单行 TextInput",
    badgePlaceholder: "留空不显示角标",
    footer: "页脚小字",
    footerHint: "多行 TextInput（multiline）",
    footerPlaceholder: "留空时游戏里随机显示一条「页脚小贴士」",
    colorSection: "颜色 · ColorPicker",
    colorSectionHint: "色块、调色面板和精确输入。",
    accent: "强调色",
    accentHint: "allowAlpha={false}：只能选不透明的颜色",
    background: "卡片底色",
    backgroundHint: "默认可以调透明度",
    typeSection: "字体与版式 · FontPicker / Segmented / NumberSlider",
    typeSectionHint: "字体、位置和宽度都会反映在上面的预览里。",
    font: "卡片字体",
    fontHint: "FontPicker：工程字体、系统字体或默认字体",
    position: "卡片位置",
    positionHint: "Segmented：适合两到五个短选项",
    width: "卡片宽度",
    widthHint: "NumberSlider：拖动松手、回车或离开输入框时才写入",
    assetSection: "素材 · AssetPicker",
    assetSectionHint: "只要图片时打开素材浏览器（只列 assets/ui/ 这一层）；其他类型是路径输入框。",
    frame: "背景纹理",
    frameHint: 'accepts={["image"]}：素材浏览器',
    sound: "出现音效",
    soundHint: 'accepts={["audio"]}：填写相对 assets/ 的路径'
  },
  behavior: {
    hostSection: "署名角色 · Switch / CharacterPicker / CharacterExpressionPicker",
    hostSectionHint: "关掉开关后，下面两行用 FieldRow 的 disabled 置灰（看的是 useSetting 返回的 isEnabled）。",
    useHost: "没填署名时用主持角色",
    useHostHint: "Switch",
    host: "主持角色",
    hostHint: "CharacterPicker：存的是角色 id，改名也不会失效",
    face: "主持角色表情",
    faceHint: "CharacterExpressionPicker：先选角色，再点表情",
    linkSection: "界面、快捷键与片段 · UIRefPicker / ShortcutInput / FragmentRefPicker",
    linkSectionHint: "三种引用：本扩展的界面、键盘快捷键、剧本片段。",
    cardUI: "卡片使用的界面",
    cardUIHint: "UIRefPicker：本扩展隐藏的「演示横幅」也能选",
    replay: "重看上一张卡片",
    replayHint: "ShortcutInput：点一下再按组合键，冲突时会提示",
    fragment: "页脚提到的片段",
    fragmentChosen: "FragmentRefPicker：卡片页脚会写上它的名字",
    fragmentEmpty: "FragmentRefPicker：还没选，页脚不写片段名",
    displaySection: "显示 · Switch / Select",
    displaySectionHint: "开关与下拉框。",
    avatar: "显示角色头像",
    avatarHint: "Switch：与自动表单里的开关一样大",
    animation: "出场动画",
    animationHint: "Select：选项文字原样显示"
  },
  basics: {
    buttonSection: "Button · 四种样式、两种尺寸",
    buttonSectionHint: "点一下会弹出一条轻提示（toast）。",
    small: '小号（size="sm"，默认）',
    medium: '中号（size="md"）',
    states: "禁用与悬停提示",
    variants: { primary: "主要", secondary: "次要", ghost: "幽灵", danger: "危险" },
    clicked: (name) => `点了「${name}」按钮`,
    disabledButton: "禁用的按钮",
    tooltipButton: "悬停看提示",
    tooltip: "这是 title 给的悬停提示",
    toastSection: "toast · 四种类型",
    toastSectionHint: "几秒后自动消失，文字原样显示。",
    toastRow: "轻提示",
    toastTypes: { info: "提示", success: "成功", warning: "警告", error: "出错" },
    toastTitle: (type) => `这是一条「${type}」提示`,
    toastDescription: "description 写在标题下面。",
    confirmSection: "confirm · 普通与危险",
    confirmSectionHint: "确认框：点确认得到 true，取消或关闭得到 false。",
    fillRow: "填入示例文字",
    fillHint: "普通确认框，自定义按钮文字",
    fillButton: "填入示例…",
    fillTitle: "填入示例文字？",
    fillDescription: "会改写「角标文字」和「页脚小字」。",
    fillConfirm: "填入",
    fillCancel: "先不要",
    fillDone: "已填入示例文字",
    nothingChanged: "没有改动",
    sampleBadge: "新",
    sampleFooter: "这是一段示例页脚。",
    resetRow: "恢复「外观」标签页",
    resetHint: "危险确认框：确认按钮是红色的",
    resetButton: "全部恢复…",
    resetTitle: "把「外观」标签页的设置全部恢复默认？",
    resetDescription: "角标、页脚、强调色、卡片底色、字体、位置、宽度、背景纹理和出现音效都会回到默认值。",
    resetDone: "「外观」标签页已恢复默认",
    titleSection: "SectionTitle · 分组里的小标题",
    titleSectionHint: "把一个分组里的行再分几组；右边可以放按钮。",
    localeTitle: "界面语言 · useStudioLocale",
    localeAction: "报一下",
    localeRow: "当前语言",
    localeValue: (code) => `${code}，本扩展显示中文`,
    plainTitle: "不带操作区的小标题",
    plainRow: "层级",
    plainValue: "SectionTitle 是第 4 级标题，比所在的 Section 低一级。",
    layoutSection: "Stack 与 Row · 纵向与横向排列",
    layoutSectionHint: "间距 xs 4px、sm 8px、md 12px、lg 20px。",
    stackRow: "Stack 的四种间距",
    justifyRow: "Row 的 justify",
    wrapRow: "Row 的 wrap",
    fieldRowSection: "FieldRow · divider 与 disabled",
    fieldRowSectionHint: "第一行带分隔线；打开开关后，第二行整行置灰，里面的控件也不会写入。",
    lockRow: "锁定下一行",
    lockedRow: "会被锁定的一行",
    lockedPlaceholder: "随便写点什么",
    lockedButton: "说出来",
    lockedToast: (text) => text.trim() ? `你写的是：${text}` : "还什么都没写",
    tabsSection: "Tabs · 受控的标签页",
    tabsSectionHint: "value 与 onChange 由页面自己管；第三个标签是 disabled。",
    innerTabs: { first: "第一页", second: "第二页", locked: "点不开" },
    innerContent: { first: "这是第一页的内容。", second: "这是第二页的内容。" },
    tabsCurrent: (label) => `当前标签：${label}`,
    collapsedSection: "可折叠的 Section（默认收起）",
    collapsedSectionHint: "collapsible + defaultOpen={false}，点标题展开。里面是本扩展用到的组件清单。",
    index: [
      { label: "布局件", value: "Panel、Section、FieldRow、Stack、Row、Tabs" },
      {
        label: "基础件",
        value: "Button、Select、Segmented、TextInput、Switch、SectionTitle、toast、confirm、useStudioLocale"
      },
      {
        label: "选择器",
        value: "AssetPicker、CharacterPicker、CharacterExpressionPicker、ColorPicker、FontPicker、UIRefPicker、FragmentRefPicker、ShortcutInput、NumberSlider"
      },
      { label: "设置读写", value: "useSetting、SettingField、AutoSettings" },
      {
        label: "方法参数",
        value: "useParam、useParams、ParamField、AutoParams、useInspectorEnvironment（在两个方法的检查器里）"
      }
    ]
  },
  auto: {
    fieldSection: "SettingField · 嵌入现成的一行",
    fieldSectionHint: "与自动表单完全一样：标签、说明、已修改圆点、重置按钮都自带。",
    includeTitle: "AutoSettings include · 只放两项（来自两个模块，所以带搜索）",
    excludeTitle: "AutoSettings exclude · 其余没有自己排版的设置"
  },
  env: {
    label: "显示位置 · useInspectorEnvironment",
    placement: { inspector: "剧本检查器", dialog: "条件判断对话框", "ui-editor": "界面编辑器" },
    variables: { yes: "能绑定变量", no: "只能填固定值" },
    readOnly: { yes: "只读", no: "可编辑" }
  },
  card: {
    titleRow: "标题 · useParam",
    titleHint: "自定义输入框直接读写这个参数；按钮一键填入，「恢复默认」清空参数。",
    phrases: ["今日提示", "获得道具", "章节完成"],
    toneRow: "色调 · useParam + Segmented",
    tones: { info: "提示", success: "好消息", warning: "注意" },
    presetRow: "一键套用 · useParams",
    presetHint: "一次写入色调、停留秒数、等待方式三个参数，只算一步撤销。",
    presets: { quick: "轻提示", good: "好消息", confirm: "要确认" },
    previewRow: "预览 · useParams + useSetting",
    previewHint: "内容来自这条指令，外观来自扩展设置。",
    speakerChosen: "署名：已选角色",
    speakerHost: "署名：主持角色（扩展设置里选）",
    speakerVariable: (name) => `署名：变量「${name}」`,
    fromVariable: (name) => `（来自变量「${name}」）`,
    toneFromVariable: (name) => `色调来自变量「${name}」`,
    waitFromVariable: (name) => `等不等玩家点「继续」来自变量「${name}」`,
    secondsFromVariable: (name) => `停留秒数来自变量「${name}」`,
    waitSummary: "等玩家点「继续」",
    secondsSummary: (seconds) => `停留 ${seconds} 秒后自动消失`,
    afterSummary: "然后调用一个片段",
    playbackSection: "播放方式 · AutoParams include",
    playbackSectionHint: "只放两项；等玩家点「继续」时，停留秒数按 visibleWhen 自动隐藏。",
    afterSection: "之后 · AutoParams exclude",
    afterSectionHint: "上面排过版的参数都排除，剩下的交给自动表单。"
  },
  score: {
    listTitle: "评级档位 · useParam 读写列表",
    tierTitle: (index, name) => `第 ${index + 1} 档 · ${name}`,
    name: "评级名",
    min: "最低分",
    highlight: "醒目显示",
    order: "顺序",
    up: "上移",
    down: "下移",
    remove: "删除",
    add: "添加一档",
    count: (count, max) => `共 ${count} 档，最多 ${max} 档`,
    newTier: "新档位",
    shadowed: (name, by) => `「${name}」永远轮不到：排在前面的「${by}」最低分不比它高。把它往上移试试。`,
    unnamed: "（未命名）",
    previewRow: "评级预览",
    previewFixed: (score, tier) => `${score} 分 → 「${tier}」`,
    previewNone: (score) => `${score} 分 → 没有满足的档位（返回空文字）`,
    previewVariable: (name) => `分数来自变量「${name}」，游戏运行时才知道结果。`,
    dataRow: "卡片配置 · 任意数据预览",
    dataHint: "按游戏里的同一规则读出；下面一行是现成的数据编辑框（ParamField）。",
    dataFields: { title: "标题", message: "文案", tags: "标签", showCard: "显示卡片" },
    yes: "是",
    no: "否",
    noTags: "没有标签",
    cardHidden: "showCard 为 false：游戏里只返回评级名，不显示卡片。",
    sampleButton: "填入示例",
    resetButton: "恢复默认",
    sample: {
      title: "期末成绩",
      message: "你的评价是「{tier}」，得分 {score}。",
      tags: ["学园", "期末"],
      showCard: true
    },
    invalid: (reason) => `存的值不符合要求，先按默认值显示：${reason}`,
    validateFailed: (reason) => `卡片配置没通过扩展自己的校验（validate）：${reason}。游戏里缺的部分按默认值补上。`
  }
};
const EN = {
  preview: {
    title: "Live preview · useSetting",
    description: "The sample card reads the look settings. Each part reads its own settings, so a change only redraws that part.",
    sampleTitle: "Sample title",
    sampleBody: "The text comes from the method call; the look comes from this page.",
    hostName: "Host",
    footerTip: "(Footer is empty: the game shows a random enabled footer tip, if there is one)",
    positions: { top: "Top", center: "Center", bottom: "Bottom" },
    animations: { slide: "Slide in", fade: "Fade in", none: "No animation" },
    status: (position, width, animation) => `Position: ${position} · ${width}px wide · ${animation}`,
    screenName: (position) => `Card position: ${position}`,
    continueLabel: "Continue"
  },
  tabs: {
    look: "Look",
    behavior: "Behavior",
    basics: "Controls & layout",
    auto: "Ready-made fields",
    ariaLabel: "Showcase sections"
  },
  restore: "Reset",
  look: {
    textSection: "Text · TextInput",
    textSectionHint: "Single-line and multi-line text boxes. Reset only works after a change, using the isModified and reset that useSetting returns.",
    badge: "Badge text",
    badgeHint: "Single-line TextInput",
    badgePlaceholder: "Leave empty to hide the badge",
    footer: "Footer",
    footerHint: "Multi-line TextInput (multiline)",
    footerPlaceholder: "Leave empty to show a random footer tip in the game",
    colorSection: "Colors · ColorPicker",
    colorSectionHint: "Swatch, palette and exact input.",
    accent: "Accent color",
    accentHint: "allowAlpha={false}: opaque colors only",
    background: "Card background",
    backgroundHint: "Transparency allowed (the default)",
    typeSection: "Font and layout · FontPicker / Segmented / NumberSlider",
    typeSectionHint: "Font, position and width show up in the preview above.",
    font: "Card font",
    fontHint: "FontPicker: project fonts, system fonts or the default",
    position: "Card position",
    positionHint: "Segmented: for two to five short options",
    width: "Card width",
    widthHint: "NumberSlider: saves when you let go, press Enter or leave the box",
    assetSection: "Assets · AssetPicker",
    assetSectionHint: "Images only opens the asset browser (just the top level of assets/ui/); other kinds show a path box.",
    frame: "Background texture",
    frameHint: 'accepts={["image"]}: asset browser',
    sound: "Appear sound",
    soundHint: 'accepts={["audio"]}: type a path relative to assets/'
  },
  behavior: {
    hostSection: "Signature · Switch / CharacterPicker / CharacterExpressionPicker",
    hostSectionHint: "Turn the switch off and the next two rows are dimmed with FieldRow disabled (driven by isEnabled from useSetting).",
    useHost: "Use the host when no signature is set",
    useHostHint: "Switch",
    host: "Host character",
    hostHint: "CharacterPicker: stores the character id, so renaming is safe",
    face: "Host expression",
    faceHint: "CharacterExpressionPicker: pick a character first, then an expression",
    linkSection: "UI, shortcut and fragment · UIRefPicker / ShortcutInput / FragmentRefPicker",
    linkSectionHint: "Three kinds of reference: this extension's UIs, a keyboard shortcut, a story fragment.",
    cardUI: "Card UI",
    cardUIHint: "UIRefPicker: this extension's hidden banner is listed too",
    replay: "Show the last card again",
    replayHint: "ShortcutInput: click, then press the keys; conflicts are flagged",
    fragment: "Fragment in the footer",
    fragmentChosen: "FragmentRefPicker: its name goes in the card footer",
    fragmentEmpty: "FragmentRefPicker: not chosen yet, so the footer names no fragment",
    displaySection: "Display · Switch / Select",
    displaySectionHint: "A switch and a dropdown.",
    avatar: "Show the avatar",
    avatarHint: "Switch: the same switch as in the automatic form",
    animation: "Entrance",
    animationHint: "Select: option labels are shown as written"
  },
  basics: {
    buttonSection: "Button · four variants, two sizes",
    buttonSectionHint: "Each click shows a toast.",
    small: 'Small (size="sm", default)',
    medium: 'Medium (size="md")',
    states: "Disabled and tooltip",
    variants: { primary: "Primary", secondary: "Secondary", ghost: "Ghost", danger: "Danger" },
    clicked: (name) => `Clicked "${name}"`,
    disabledButton: "Disabled",
    tooltipButton: "Hover me",
    tooltip: "This tooltip comes from title",
    toastSection: "toast · four types",
    toastSectionHint: "Hides itself after a few seconds; text is shown as written.",
    toastRow: "Toasts",
    toastTypes: { info: "Info", success: "Success", warning: "Warning", error: "Error" },
    toastTitle: (type) => `This is a toast of type "${type}"`,
    toastDescription: "The description goes under the title.",
    confirmSection: "confirm · normal and danger",
    confirmSectionHint: "Resolves to true when confirmed, false when cancelled or closed.",
    fillRow: "Fill in sample text",
    fillHint: "A normal dialog with custom button text",
    fillButton: "Fill in…",
    fillTitle: "Fill in sample text?",
    fillDescription: "This replaces the badge text and the footer.",
    fillConfirm: "Fill in",
    fillCancel: "Not now",
    fillDone: "Sample text filled in",
    nothingChanged: "Nothing changed",
    sampleBadge: "New",
    sampleFooter: "This is a sample footer.",
    resetRow: "Reset the Look tab",
    resetHint: "A danger dialog: the confirm button is red",
    resetButton: "Reset all…",
    resetTitle: "Reset every setting on the Look tab?",
    resetDescription: "Badge, footer, accent color, card background, font, position, width, background texture and appear sound go back to their defaults.",
    resetDone: "Look tab reset",
    titleSection: "SectionTitle · headings inside a section",
    titleSectionHint: "Splits the rows of a section into groups; buttons can go on the right.",
    localeTitle: "Interface language · useStudioLocale",
    localeAction: "Announce",
    localeRow: "Current language",
    localeValue: (code) => `${code}, this extension shows English`,
    plainTitle: "A heading without actions",
    plainRow: "Level",
    plainValue: "SectionTitle is a level 4 heading, one below its Section.",
    layoutSection: "Stack and Row · vertical and horizontal",
    layoutSectionHint: "Gaps: xs 4px, sm 8px, md 12px, lg 20px.",
    stackRow: "Stack gaps",
    justifyRow: "Row justify",
    wrapRow: "Row wrap",
    fieldRowSection: "FieldRow · divider and disabled",
    fieldRowSectionHint: "The first row has a divider. Switch it on and the second row is dimmed, and its controls stop writing.",
    lockRow: "Lock the next row",
    lockedRow: "The row that gets locked",
    lockedPlaceholder: "Type anything",
    lockedButton: "Say it",
    lockedToast: (text) => text.trim() ? `You wrote: ${text}` : "Nothing written yet",
    tabsSection: "Tabs · controlled",
    tabsSectionHint: "The page holds value and onChange; the third tab is disabled.",
    innerTabs: { first: "First", second: "Second", locked: "Locked" },
    innerContent: { first: "This is the first tab.", second: "This is the second tab." },
    tabsCurrent: (label) => `Current tab: ${label}`,
    collapsedSection: "Collapsible Section (starts closed)",
    collapsedSectionHint: "collapsible + defaultOpen={false}; click the title to open. Inside: the kit parts this extension uses.",
    index: [
      { label: "Layout", value: "Panel, Section, FieldRow, Stack, Row, Tabs" },
      {
        label: "Basic controls",
        value: "Button, Select, Segmented, TextInput, Switch, SectionTitle, toast, confirm, useStudioLocale"
      },
      {
        label: "Pickers",
        value: "AssetPicker, CharacterPicker, CharacterExpressionPicker, ColorPicker, FontPicker, UIRefPicker, FragmentRefPicker, ShortcutInput, NumberSlider"
      },
      { label: "Settings", value: "useSetting, SettingField, AutoSettings" },
      {
        label: "Method parameters",
        value: "useParam, useParams, ParamField, AutoParams, useInspectorEnvironment (in the two inspectors)"
      }
    ]
  },
  auto: {
    fieldSection: "SettingField · a ready-made row",
    fieldSectionHint: "Exactly like the automatic form: label, description, modified dot and reset button included.",
    includeTitle: "AutoSettings include · just two settings (from two modules, so search shows)",
    excludeTitle: "AutoSettings exclude · everything not laid out elsewhere"
  },
  env: {
    label: "Where · useInspectorEnvironment",
    placement: { inspector: "Script inspector", dialog: "If condition dialog", "ui-editor": "UI editor" },
    variables: { yes: "Variables allowed", no: "Fixed values only" },
    readOnly: { yes: "Read-only", no: "Editable" }
  },
  card: {
    titleRow: "Title · useParam",
    titleHint: "A custom text box reads and writes the parameter; the buttons fill it in, Reset clears it.",
    phrases: ["Tip of the day", "New item", "Chapter clear"],
    toneRow: "Tone · useParam + Segmented",
    tones: { info: "Info", success: "Good news", warning: "Caution" },
    presetRow: "Presets · useParams",
    presetHint: "Writes tone, seconds and waiting in one step, so one undo reverts them.",
    presets: { quick: "Quick tip", good: "Good news", confirm: "Needs a click" },
    previewRow: "Preview · useParams + useSetting",
    previewHint: "The content comes from this call; the look comes from the extension settings.",
    speakerChosen: "Signed: chosen character",
    speakerHost: "Signed: the host (from the extension settings)",
    speakerVariable: (name) => `Signed: variable "${name}"`,
    fromVariable: (name) => `(from variable "${name}")`,
    toneFromVariable: (name) => `Tone from variable "${name}"`,
    waitFromVariable: (name) => `Waiting set by variable "${name}"`,
    secondsFromVariable: (name) => `Seconds from variable "${name}"`,
    waitSummary: "Waits for a click on Continue",
    secondsSummary: (seconds) => `Hides after ${seconds} s`,
    afterSummary: "Then calls a fragment",
    playbackSection: "Playback · AutoParams include",
    playbackSectionHint: "Just two parameters; seconds hides itself (visibleWhen) while the card waits for a click.",
    afterSection: "Afterwards · AutoParams exclude",
    afterSectionHint: "Leaves out everything laid out above; the rest is the automatic form."
  },
  score: {
    listTitle: "Tiers · reading and writing a list with useParam",
    tierTitle: (index, name) => `Tier ${index + 1} · ${name}`,
    name: "Name",
    min: "Minimum",
    highlight: "Highlight",
    order: "Order",
    up: "Move up",
    down: "Move down",
    remove: "Remove",
    add: "Add a tier",
    count: (count, max) => `${count} of at most ${max} tiers`,
    newTier: "New tier",
    shadowed: (name, by) => `"${name}" can never be reached: "${by}" above it has a lower or equal minimum. Try moving it up.`,
    unnamed: "(unnamed)",
    previewRow: "Result preview",
    previewFixed: (score, tier) => `${score} points → "${tier}"`,
    previewNone: (score) => `${score} points → no tier matches (returns empty text)`,
    previewVariable: (name) => `The score comes from variable "${name}"; the result is only known while the game runs.`,
    dataRow: "Card config · data preview",
    dataHint: "Read with the game's own rules. The row below is the ready-made data editor (ParamField).",
    dataFields: { title: "Title", message: "Message", tags: "Tags", showCard: "Show card" },
    yes: "Yes",
    no: "No",
    noTags: "No tags",
    cardHidden: "showCard is false: the game only returns the tier name and shows no card.",
    sampleButton: "Fill in sample",
    resetButton: "Reset",
    sample: {
      title: "Final grade",
      message: 'You got "{tier}" with {score} points.',
      tags: ["School", "Finals"],
      showCard: true
    },
    invalid: (reason) => `The stored value doesn't fit, so the default is shown: ${reason}`,
    validateFailed: (reason) => `The card config fails the extension's own validate: ${reason}. The game fills in the missing parts with defaults.`
  }
};
function useText() {
  return useStudioLocale().startsWith("zh") ? ZH : EN;
}
function textOr(value, fallback) {
  return typeof value === "string" && value.trim() !== "" ? value : fallback;
}
function useToneColor(tone) {
  const [accent] = useSetting(SETTING.accentColor);
  if (tone === "success") return "var(--accent)";
  if (tone === "warning") return "var(--warn)";
  return textOr(accent, "var(--accent)");
}
function CardSurface({ children }) {
  const [background] = useSetting(SETTING.backgroundColor);
  const [color] = useSetting(SETTING.textColor);
  const [fontFamily] = useSetting(SETTING.fontFamily);
  const [radius] = useSetting(SETTING.radius);
  const [shadow] = useSetting(SETTING.shadow);
  const [width] = useSetting(SETTING.width);
  const style = {
    position: "relative",
    boxSizing: "border-box",
    width: typeof width === "number" ? width : CARD_WIDTH.default,
    maxWidth: "100%",
    margin: "0 auto",
    padding: "12px 14px 10px 18px",
    borderRadius: typeof radius === "number" ? radius : CARD_RADIUS.default,
    overflow: "hidden",
    background: textOr(background, "var(--bg-canvas)"),
    color: textOr(color, "var(--fg-primary)"),
    fontFamily: textOr(fontFamily, "inherit"),
    boxShadow: shadow === false ? "none" : "0 6px 16px color-mix(in srgb, var(--fg-primary) 22%, transparent)"
  };
  return /* @__PURE__ */ jsxDEV("div", { "data-testid": "showcase-card-mock", style, children }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/card-preview.tsx",
    lineNumber: 67,
    columnNumber: 5
  }, this);
}
function CardStripe({ tone }) {
  const color = useToneColor(tone);
  return /* @__PURE__ */ jsxDEV(
    "span",
    {
      "aria-hidden": true,
      "data-part": "stripe",
      style: { position: "absolute", left: 0, top: 0, bottom: 0, width: 5, background: color }
    },
    void 0,
    false,
    {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/card-preview.tsx",
      lineNumber: 76,
      columnNumber: 5
    },
    this
  );
}
function CardTitle({ text, tone }) {
  const color = useToneColor(tone);
  return /* @__PURE__ */ jsxDEV("strong", { "data-part": "title", style: { flex: 1, minWidth: 0, fontSize: 14, lineHeight: 1.35, color, overflowWrap: "anywhere" }, children: text }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/card-preview.tsx",
    lineNumber: 87,
    columnNumber: 5
  }, this);
}
function CardBadge() {
  const [badge] = useSetting(SETTING.badge);
  const [accent] = useSetting(SETTING.accentColor);
  if (typeof badge !== "string" || badge.trim() === "") return null;
  const color = textOr(accent, "var(--accent)");
  return /* @__PURE__ */ jsxDEV(
    "span",
    {
      "data-part": "badge",
      style: { flex: "none", padding: "0 7px", borderRadius: 999, border: `1px solid ${color}`, color, fontSize: 10, lineHeight: "16px" },
      children: badge
    },
    void 0,
    false,
    {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/card-preview.tsx",
      lineNumber: 99,
      columnNumber: 5
    },
    this
  );
}
function CardAvatar({ tone }) {
  const [showAvatar] = useSetting(SETTING.showAvatar);
  const color = useToneColor(tone);
  if (showAvatar === false) return null;
  return /* @__PURE__ */ jsxDEV(
    "span",
    {
      "aria-hidden": true,
      "data-part": "avatar",
      style: {
        width: 32,
        height: 32,
        flex: "none",
        display: "grid",
        placeItems: "center",
        borderRadius: "50%",
        border: `2px solid ${color}`,
        background: "color-mix(in srgb, currentColor 10%, transparent)"
      }
    },
    void 0,
    false,
    {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/card-preview.tsx",
      lineNumber: 114,
      columnNumber: 5
    },
    this
  );
}
function useHostSpeaker() {
  const text = useText();
  const [useHost] = useSetting(SETTING.useHost);
  const [host] = useSetting(SETTING.hostCharacter);
  return useHost !== false && typeof host === "string" && host.trim() !== "" ? text.preview.hostName : null;
}
function HostAvatar({ tone }) {
  const name = useHostSpeaker();
  return name ? /* @__PURE__ */ jsxDEV(CardAvatar, { tone }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/card-preview.tsx",
    lineNumber: 141,
    columnNumber: 17
  }, this) : null;
}
function SpeakerLine({ label }) {
  return /* @__PURE__ */ jsxDEV("div", { "data-part": "speaker", style: { marginTop: 1, fontSize: 11, opacity: 0.72, overflowWrap: "anywhere" }, children: label }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/card-preview.tsx",
    lineNumber: 146,
    columnNumber: 5
  }, this);
}
function HostSpeakerLine() {
  const name = useHostSpeaker();
  return name ? /* @__PURE__ */ jsxDEV(SpeakerLine, { label: name }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/card-preview.tsx",
    lineNumber: 154,
    columnNumber: 17
  }, this) : null;
}
function CardFooter({ note, waiting }) {
  const text = useText();
  const [footer] = useSetting(SETTING.footer);
  const left = note ?? textOr(footer, text.preview.footerTip);
  return /* @__PURE__ */ jsxDEV(
    "div",
    {
      "data-part": "footer",
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        marginTop: 10,
        paddingTop: 8,
        borderTop: "1px solid color-mix(in srgb, currentColor 18%, transparent)",
        fontSize: 11
      },
      children: [
        /* @__PURE__ */ jsxDEV("span", { style: { flex: 1, minWidth: 0, opacity: 0.72, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }, children: left }, void 0, false, {
          fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/card-preview.tsx",
          lineNumber: 175,
          columnNumber: 7
        }, this),
        waiting && /* @__PURE__ */ jsxDEV(
          "span",
          {
            "aria-hidden": true,
            style: { flex: "none", padding: "1px 10px", borderRadius: 999, border: "1px solid currentColor", fontSize: 11 },
            children: text.preview.continueLabel
          },
          void 0,
          false,
          {
            fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/card-preview.tsx",
            lineNumber: 177,
            columnNumber: 9
          },
          this
        )
      ]
    },
    void 0,
    true,
    {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/card-preview.tsx",
      lineNumber: 163,
      columnNumber: 5
    },
    this
  );
}
function CardMock({ content }) {
  const { speaker, tone } = content;
  const tags = (content.tags ?? []).filter((tag) => tag.trim() !== "");
  return /* @__PURE__ */ jsxDEV(CardSurface, { children: [
    /* @__PURE__ */ jsxDEV(CardStripe, { tone }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/card-preview.tsx",
      lineNumber: 194,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { style: { display: "flex", gap: 10, alignItems: "flex-start" }, children: [
      speaker.kind === "named" && /* @__PURE__ */ jsxDEV(CardAvatar, { tone }, void 0, false, {
        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/card-preview.tsx",
        lineNumber: 196,
        columnNumber: 38
      }, this),
      speaker.kind === "host" && /* @__PURE__ */ jsxDEV(HostAvatar, { tone }, void 0, false, {
        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/card-preview.tsx",
        lineNumber: 197,
        columnNumber: 37
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { flex: 1, minWidth: 0 }, children: [
        /* @__PURE__ */ jsxDEV("div", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
          /* @__PURE__ */ jsxDEV(CardTitle, { text: content.title, tone }, void 0, false, {
            fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/card-preview.tsx",
            lineNumber: 200,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(CardBadge, {}, void 0, false, {
            fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/card-preview.tsx",
            lineNumber: 201,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/card-preview.tsx",
          lineNumber: 199,
          columnNumber: 11
        }, this),
        speaker.kind === "named" && /* @__PURE__ */ jsxDEV(SpeakerLine, { label: speaker.label }, void 0, false, {
          fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/card-preview.tsx",
          lineNumber: 203,
          columnNumber: 40
        }, this),
        speaker.kind === "host" && /* @__PURE__ */ jsxDEV(HostSpeakerLine, {}, void 0, false, {
          fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/card-preview.tsx",
          lineNumber: 204,
          columnNumber: 39
        }, this),
        content.body && /* @__PURE__ */ jsxDEV("p", { "data-part": "body", style: { margin: "6px 0 0", fontSize: 12, lineHeight: 1.6, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }, children: content.body }, void 0, false, {
          fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/card-preview.tsx",
          lineNumber: 206,
          columnNumber: 13
        }, this),
        tags.length > 0 && /* @__PURE__ */ jsxDEV("div", { style: { display: "flex", flexWrap: "wrap", gap: 4, marginTop: 8 }, children: tags.map((tag, index) => /* @__PURE__ */ jsxDEV(
          "span",
          {
            "data-part": "tag",
            style: {
              padding: "0 6px",
              borderRadius: 4,
              background: "color-mix(in srgb, currentColor 14%, transparent)",
              fontSize: 10,
              lineHeight: "16px"
            },
            children: tag
          },
          `${tag}-${index}`,
          false,
          {
            fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/card-preview.tsx",
            lineNumber: 213,
            columnNumber: 17
          },
          this
        )) }, void 0, false, {
          fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/card-preview.tsx",
          lineNumber: 211,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/card-preview.tsx",
        lineNumber: 198,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/card-preview.tsx",
      lineNumber: 195,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(CardFooter, { note: content.note, waiting: content.waiting }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/card-preview.tsx",
      lineNumber: 231,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/card-preview.tsx",
    lineNumber: 193,
    columnNumber: 5
  }, this);
}
const PREVIEW_FRAME = {
  boxSizing: "border-box",
  width: "100%",
  padding: 12,
  borderRadius: 8,
  background: "var(--bg-sunken)",
  border: "1px solid var(--border-subtle)"
};
const NOTE = {
  fontSize: 12,
  lineHeight: "18px",
  color: "var(--fg-tertiary)",
  overflowWrap: "anywhere"
};
const PLAIN = {
  fontSize: 12.5,
  lineHeight: "18px",
  color: "var(--fg-secondary)",
  overflowWrap: "anywhere"
};
const CHIP = {
  display: "inline-block",
  padding: "1px 8px",
  borderRadius: 999,
  border: "1px solid var(--border-default)",
  background: "var(--bg-subtle)",
  color: "var(--fg-secondary)",
  fontSize: 11,
  lineHeight: "18px",
  whiteSpace: "nowrap"
};
const CHIP_ACTIVE = {
  ...CHIP,
  border: "1px solid var(--accent)",
  background: "color-mix(in srgb, var(--accent) 14%, var(--bg-canvas))",
  color: "var(--fg-primary)"
};
const WARNING = {
  boxSizing: "border-box",
  padding: "5px 8px",
  borderRadius: 6,
  fontSize: 12,
  lineHeight: "18px",
  color: "var(--fg-primary)",
  background: "color-mix(in srgb, var(--warn) 12%, var(--bg-canvas))",
  border: "1px solid color-mix(in srgb, var(--warn) 45%, var(--bg-canvas))",
  overflowWrap: "anywhere"
};
const CODE_BLOCK = {
  boxSizing: "border-box",
  margin: 0,
  maxHeight: 160,
  overflow: "auto",
  padding: "8px 10px",
  borderRadius: 6,
  background: "var(--bg-sunken)",
  border: "1px solid var(--border-subtle)",
  color: "var(--fg-secondary)",
  fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
  fontSize: 11,
  lineHeight: "16px",
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere"
};
const BLOCK = {
  boxSizing: "border-box",
  minWidth: 28,
  padding: "2px 8px",
  borderRadius: 4,
  border: "1px solid var(--border-default)",
  background: "var(--bg-subtle)",
  color: "var(--fg-secondary)",
  fontSize: 11,
  lineHeight: "16px",
  textAlign: "center"
};
const DEMO_BOX = {
  boxSizing: "border-box",
  width: "100%",
  padding: 6,
  borderRadius: 6,
  border: "1px dashed var(--border-default)"
};
function EnvironmentRow() {
  const text = useText();
  const { placement, canUseVariables, readOnly } = useInspectorEnvironment();
  return /* @__PURE__ */ jsxDEV(FieldRow, { label: text.env.label, children: /* @__PURE__ */ jsxDEV(Row, { gap: "xs", wrap: true, children: [
    /* @__PURE__ */ jsxDEV("span", { "data-env": "placement", "data-value": placement, style: CHIP_ACTIVE, children: text.env.placement[placement] }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/inspector-environment.tsx",
      lineNumber: 15,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("span", { "data-env": "variables", "data-value": String(canUseVariables), style: CHIP, children: canUseVariables ? text.env.variables.yes : text.env.variables.no }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/inspector-environment.tsx",
      lineNumber: 18,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("span", { "data-env": "read-only", "data-value": String(readOnly), style: CHIP, children: readOnly ? text.env.readOnly.yes : text.env.readOnly.no }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/inspector-environment.tsx",
      lineNumber: 21,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/inspector-environment.tsx",
    lineNumber: 14,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/inspector-environment.tsx",
    lineNumber: 13,
    columnNumber: 5
  }, this);
}
const PREVIEW_FALLBACK_SCORE = SCORE_DEFAULT;
function TierCard({
  index,
  tier,
  isLast,
  canRemove,
  shadowedBy,
  onChange,
  onMove,
  onRemove
}) {
  const text = useText();
  const { readOnly } = useInspectorEnvironment();
  const name = tier.name.trim() !== "" ? tier.name : text.score.unnamed;
  const position = String(index + 1);
  return /* @__PURE__ */ jsxDEV(
    Section,
    {
      title: text.score.tierTitle(index, name),
      actions: /* @__PURE__ */ jsxDEV(Button, { variant: "ghost", disabled: readOnly || !canRemove, onClick: onRemove, children: text.score.remove }, void 0, false, {
        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
        lineNumber: 70,
        columnNumber: 9
      }, this),
      children: [
        shadowedBy !== null && /* @__PURE__ */ jsxDEV("div", { role: "note", style: { ...WARNING, marginTop: 8 }, children: text.score.shadowed(name, shadowedBy) }, void 0, false, {
          fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
          lineNumber: 76,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(FieldRow, { label: text.score.name, disabled: readOnly, children: /* @__PURE__ */ jsxDEV(TextInput, { value: tier.name, onChange: (next) => onChange({ name: next }), ariaLabel: `${text.score.name} ${position}` }, void 0, false, {
          fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
          lineNumber: 81,
          columnNumber: 9
        }, this) }, void 0, false, {
          fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
          lineNumber: 80,
          columnNumber: 7
        }, this),
        /* @__PURE__ */ jsxDEV(FieldRow, { label: text.score.min, disabled: readOnly, children: /* @__PURE__ */ jsxDEV(
          NumberSlider,
          {
            value: tier.min,
            onChange: (min) => onChange({ min }),
            min: SCORE_RANGE.min,
            max: SCORE_RANGE.max,
            ariaLabel: `${text.score.min} ${position}`
          },
          void 0,
          false,
          {
            fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
            lineNumber: 84,
            columnNumber: 9
          },
          this
        ) }, void 0, false, {
          fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
          lineNumber: 83,
          columnNumber: 7
        }, this),
        /* @__PURE__ */ jsxDEV(FieldRow, { label: text.score.highlight, disabled: readOnly, children: /* @__PURE__ */ jsxDEV(
          Switch,
          {
            checked: tier.highlight,
            onChange: (highlight) => onChange({ highlight }),
            ariaLabel: `${text.score.highlight} ${position}`
          },
          void 0,
          false,
          {
            fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
            lineNumber: 93,
            columnNumber: 9
          },
          this
        ) }, void 0, false, {
          fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
          lineNumber: 92,
          columnNumber: 7
        }, this),
        /* @__PURE__ */ jsxDEV(FieldRow, { label: text.score.order, disabled: readOnly, children: /* @__PURE__ */ jsxDEV(Row, { gap: "xs", wrap: true, children: [
          /* @__PURE__ */ jsxDEV(Button, { variant: "ghost", disabled: index === 0, onClick: () => onMove(-1), children: text.score.up }, void 0, false, {
            fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
            lineNumber: 101,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV(Button, { variant: "ghost", disabled: isLast, onClick: () => onMove(1), children: text.score.down }, void 0, false, {
            fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
            lineNumber: 104,
            columnNumber: 11
          }, this)
        ] }, void 0, true, {
          fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
          lineNumber: 100,
          columnNumber: 9
        }, this) }, void 0, false, {
          fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
          lineNumber: 99,
          columnNumber: 7
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
      lineNumber: 67,
      columnNumber: 5
    },
    this
  );
}
function TierRows() {
  const text = useText();
  const { readOnly } = useInspectorEnvironment();
  const [rows, setTiers] = useParam(RATE_SCORE_PARAMS.tiers);
  const tiers = rows ?? [];
  const shadowed = findShadowedTiers(tiers);
  const canRemove = tiers.length > MIN_TIERS;
  const canAdd = tiers.length < MAX_TIERS;
  const update = (index, patch) => setTiers(tiers.map((row, i) => i === index ? { ...row, ...patch } : row));
  const move = (index, offset) => {
    const target = index + offset;
    if (target < 0 || target >= tiers.length) return;
    const next = tiers.slice();
    [next[index], next[target]] = [next[target], next[index]];
    setTiers(next);
  };
  const remove = (index) => setTiers(tiers.filter((_, i) => i !== index));
  const add = () => setTiers([...tiers, { name: text.score.newTier, min: SCORE_RANGE.min, highlight: false }]);
  const nameOf = (index) => {
    var _a;
    const name = ((_a = tiers[index]) == null ? void 0 : _a.name.trim()) ?? "";
    return name !== "" ? name : text.score.unnamed;
  };
  return /* @__PURE__ */ jsxDEV("div", { children: [
    /* @__PURE__ */ jsxDEV(SectionTitle, { children: text.score.listTitle }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
      lineNumber: 143,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(Stack, { gap: "sm", children: [
      tiers.map((tier, index) => {
        const by = shadowed.get(index);
        return /* @__PURE__ */ jsxDEV(
          TierCard,
          {
            index,
            tier,
            isLast: index === tiers.length - 1,
            canRemove,
            shadowedBy: by === void 0 ? null : nameOf(by),
            onChange: (patch) => update(index, patch),
            onMove: (offset) => move(index, offset),
            onRemove: () => remove(index)
          },
          index,
          false,
          {
            fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
            lineNumber: 148,
            columnNumber: 13
          },
          this
        );
      }),
      /* @__PURE__ */ jsxDEV(Row, { justify: "between", children: [
        /* @__PURE__ */ jsxDEV("span", { style: NOTE, children: text.score.count(tiers.length, MAX_TIERS) }, void 0, false, {
          fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
          lineNumber: 162,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV(Button, { disabled: readOnly || !canAdd, onClick: add, children: text.score.add }, void 0, false, {
          fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
          lineNumber: 163,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
        lineNumber: 161,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
      lineNumber: 144,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
    lineNumber: 142,
    columnNumber: 5
  }, this);
}
function RatingPreviewRow() {
  const text = useText();
  const [score, , scoreInfo] = useParam(RATE_SCORE_PARAMS.score);
  const [rows] = useParam(RATE_SCORE_PARAMS.tiers);
  const tiers = rows ?? [];
  const value = typeof score === "number" ? score : PREVIEW_FALLBACK_SCORE;
  const picked = scoreInfo.isVariable ? null : pickTier(tiers, value);
  let summary;
  if (scoreInfo.isVariable) summary = text.score.previewVariable(scoreInfo.variable ?? "");
  else if (picked) summary = text.score.previewFixed(value, picked.tier.name || text.score.unnamed);
  else summary = text.score.previewNone(value);
  return /* @__PURE__ */ jsxDEV(FieldRow, { label: text.score.previewRow, children: /* @__PURE__ */ jsxDEV(Stack, { gap: "xs", children: [
    /* @__PURE__ */ jsxDEV("span", { "data-testid": "showcase-rating-summary", style: NOTE, children: summary }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
      lineNumber: 187,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV(Row, { gap: "xs", wrap: true, children: tiers.map((tier, index) => /* @__PURE__ */ jsxDEV(
      "span",
      {
        "data-matched": (picked == null ? void 0 : picked.index) === index ? "true" : void 0,
        style: (picked == null ? void 0 : picked.index) === index ? CHIP_ACTIVE : CHIP,
        children: `${tier.name || text.score.unnamed} ≥ ${tier.min}`
      },
      index,
      false,
      {
        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
        lineNumber: 192,
        columnNumber: 13
      },
      this
    )) }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
      lineNumber: 190,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
    lineNumber: 186,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
    lineNumber: 185,
    columnNumber: 5
  }, this);
}
function DisplayPreviewRow() {
  const text = useText();
  const { readOnly } = useInspectorEnvironment();
  const [display, setDisplay, info] = useParam(RATE_SCORE_PARAMS.display);
  const [score] = useParam(RATE_SCORE_PARAMS.score);
  const [rows] = useParam(RATE_SCORE_PARAMS.tiers);
  const data = readScoreDisplay(display);
  const checked = info.isInvalid ? true : checkScoreDisplay(display);
  const value = typeof score === "number" ? score : PREVIEW_FALLBACK_SCORE;
  const picked = pickTier(rows ?? [], value);
  const fields = text.score.dataFields;
  const tags = data.tags.length > 0 ? data.tags.join("、") : text.score.noTags;
  return /* @__PURE__ */ jsxDEV(FieldRow, { label: text.score.dataRow, description: text.score.dataHint, children: /* @__PURE__ */ jsxDEV(Stack, { gap: "xs", children: [
    info.isInvalid && /* @__PURE__ */ jsxDEV("div", { role: "note", style: WARNING, children: text.score.invalid(info.reason ?? "") }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
      lineNumber: 224,
      columnNumber: 11
    }, this),
    checked !== true && /* @__PURE__ */ jsxDEV("div", { role: "note", style: WARNING, children: text.score.validateFailed(checked) }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
      lineNumber: 229,
      columnNumber: 11
    }, this),
    data.showCard ? /* @__PURE__ */ jsxDEV("div", { style: PREVIEW_FRAME, children: /* @__PURE__ */ jsxDEV(
      CardMock,
      {
        content: {
          title: data.title,
          body: fillMessage(data.message, { tier: (picked == null ? void 0 : picked.tier.name) || NO_TIER_LABEL, score: value }),
          tone: (picked == null ? void 0 : picked.tier.highlight) ? "success" : "info",
          speaker: { kind: "none" },
          tags: data.tags
        }
      },
      void 0,
      false,
      {
        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
        lineNumber: 235,
        columnNumber: 13
      },
      this
    ) }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
      lineNumber: 234,
      columnNumber: 11
    }, this) : /* @__PURE__ */ jsxDEV("span", { style: NOTE, children: text.score.cardHidden }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
      lineNumber: 246,
      columnNumber: 11
    }, this),
    /* @__PURE__ */ jsxDEV("span", { style: NOTE, children: `${fields.title}：${data.title} · ${fields.tags}：${tags} · ${fields.showCard}：${data.showCard ? text.score.yes : text.score.no}` }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
      lineNumber: 248,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("pre", { "data-testid": "showcase-display-json", style: CODE_BLOCK, children: JSON.stringify(display ?? data, null, 2) }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
      lineNumber: 251,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV(Row, { gap: "xs", wrap: true, children: [
      /* @__PURE__ */ jsxDEV(Button, { disabled: readOnly, onClick: () => setDisplay(text.score.sample), children: text.score.sampleButton }, void 0, false, {
        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
        lineNumber: 255,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV(Button, { variant: "ghost", disabled: readOnly || !info.isSet, onClick: info.reset, children: text.score.resetButton }, void 0, false, {
        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
        lineNumber: 258,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
      lineNumber: 254,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
    lineNumber: 222,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
    lineNumber: 221,
    columnNumber: 5
  }, this);
}
function RateScoreInspector() {
  return /* @__PURE__ */ jsxDEV(Fragment, { children: [
    /* @__PURE__ */ jsxDEV(EnvironmentRow, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
      lineNumber: 271,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(ParamField, { name: RATE_SCORE_PARAMS.score }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
      lineNumber: 272,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(RatingPreviewRow, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
      lineNumber: 273,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(TierRows, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
      lineNumber: 274,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(DisplayPreviewRow, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
      lineNumber: 275,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(ParamField, { name: RATE_SCORE_PARAMS.display }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
      lineNumber: 276,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/rate-score-inspector.tsx",
    lineNumber: 270,
    columnNumber: 5
  }, this);
}
const SETTING_FIELD_NAMES = [SETTING.textColor, SETTING.radius];
const INCLUDED_NAMES = [SETTING.shadow, SETTING.logLevel];
const LAID_OUT_NAMES = [
  SETTING.badge,
  SETTING.footer,
  SETTING.accentColor,
  SETTING.backgroundColor,
  SETTING.fontFamily,
  SETTING.position,
  SETTING.width,
  SETTING.frameImage,
  SETTING.appearSound,
  SETTING.useHost,
  SETTING.hostCharacter,
  SETTING.hostExpression,
  SETTING.cardUI,
  SETTING.replayKey,
  SETTING.footerFragment,
  SETTING.showAvatar,
  SETTING.animation
];
const EXCLUDED_NAMES = [...LAID_OUT_NAMES, ...SETTING_FIELD_NAMES, ...INCLUDED_NAMES];
function SettingFieldSection() {
  const text = useText();
  return /* @__PURE__ */ jsxDEV(Section, { title: text.auto.fieldSection, description: text.auto.fieldSectionHint, children: [
    /* @__PURE__ */ jsxDEV(SettingField, { name: SETTING.textColor, divider: true }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-auto-tab.tsx",
      lineNumber: 46,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(SettingField, { name: SETTING.radius }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-auto-tab.tsx",
      lineNumber: 47,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-auto-tab.tsx",
    lineNumber: 45,
    columnNumber: 5
  }, this);
}
function AutoTab() {
  const text = useText();
  return /* @__PURE__ */ jsxDEV(Stack, { gap: "md", children: [
    /* @__PURE__ */ jsxDEV(SettingFieldSection, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-auto-tab.tsx",
      lineNumber: 56,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { children: [
      /* @__PURE__ */ jsxDEV(SectionTitle, { children: text.auto.includeTitle }, void 0, false, {
        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-auto-tab.tsx",
        lineNumber: 58,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV(AutoSettings, { include: INCLUDED_NAMES }, void 0, false, {
        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-auto-tab.tsx",
        lineNumber: 59,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-auto-tab.tsx",
      lineNumber: 57,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { children: [
      /* @__PURE__ */ jsxDEV(SectionTitle, { children: text.auto.excludeTitle }, void 0, false, {
        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-auto-tab.tsx",
        lineNumber: 62,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV(AutoSettings, { exclude: EXCLUDED_NAMES }, void 0, false, {
        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-auto-tab.tsx",
        lineNumber: 63,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-auto-tab.tsx",
      lineNumber: 61,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-auto-tab.tsx",
    lineNumber: 55,
    columnNumber: 5
  }, this);
}
const VARIANTS = ["primary", "secondary", "ghost", "danger"];
const TOAST_TYPES = ["info", "success", "warning", "error"];
const GAPS = ["xs", "sm", "md", "lg"];
const JUSTIFY = ["start", "center", "end", "between"];
function ButtonsRow({ label, size, divider }) {
  const text = useText();
  return /* @__PURE__ */ jsxDEV(FieldRow, { label, divider, children: /* @__PURE__ */ jsxDEV(Row, { gap: "xs", wrap: true, children: VARIANTS.map((variant) => /* @__PURE__ */ jsxDEV(
    Button,
    {
      variant,
      size,
      onClick: () => toast({ title: text.basics.clicked(text.basics.variants[variant]) }),
      children: text.basics.variants[variant]
    },
    variant,
    false,
    {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 41,
      columnNumber: 11
    },
    this
  )) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
    lineNumber: 39,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
    lineNumber: 38,
    columnNumber: 5
  }, this);
}
function ButtonStatesRow() {
  const text = useText();
  return /* @__PURE__ */ jsxDEV(FieldRow, { label: text.basics.states, children: /* @__PURE__ */ jsxDEV(Row, { gap: "xs", wrap: true, children: [
    /* @__PURE__ */ jsxDEV(Button, { disabled: true, onClick: () => toast({ title: text.basics.disabledButton }), children: text.basics.disabledButton }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 60,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV(
      Button,
      {
        variant: "ghost",
        title: text.basics.tooltip,
        onClick: () => toast({ title: text.basics.clicked(text.basics.tooltipButton) }),
        children: text.basics.tooltipButton
      },
      void 0,
      false,
      {
        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
        lineNumber: 63,
        columnNumber: 9
      },
      this
    )
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
    lineNumber: 59,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
    lineNumber: 58,
    columnNumber: 5
  }, this);
}
function ButtonSection() {
  const text = useText();
  return /* @__PURE__ */ jsxDEV(Section, { title: text.basics.buttonSection, description: text.basics.buttonSectionHint, children: [
    /* @__PURE__ */ jsxDEV(ButtonsRow, { label: text.basics.small, size: "sm", divider: true }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 79,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(ButtonsRow, { label: text.basics.medium, size: "md", divider: true }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 80,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(ButtonStatesRow, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 81,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
    lineNumber: 78,
    columnNumber: 5
  }, this);
}
function ToastSection() {
  const text = useText();
  return /* @__PURE__ */ jsxDEV(Section, { title: text.basics.toastSection, description: text.basics.toastSectionHint, children: /* @__PURE__ */ jsxDEV(FieldRow, { label: text.basics.toastRow, children: /* @__PURE__ */ jsxDEV(Row, { gap: "xs", wrap: true, children: TOAST_TYPES.map((type) => /* @__PURE__ */ jsxDEV(
    Button,
    {
      onClick: () => toast({
        title: text.basics.toastTitle(text.basics.toastTypes[type]),
        description: text.basics.toastDescription,
        type
      }),
      children: text.basics.toastTypes[type]
    },
    type,
    false,
    {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 93,
      columnNumber: 13
    },
    this
  )) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
    lineNumber: 91,
    columnNumber: 9
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
    lineNumber: 90,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
    lineNumber: 89,
    columnNumber: 5
  }, this);
}
function FillSampleRow() {
  const text = useText();
  const [, setBadge] = useSetting(SETTING.badge);
  const [, setFooter] = useSetting(SETTING.footer);
  const fill = async () => {
    const ok = await confirm({
      title: text.basics.fillTitle,
      description: text.basics.fillDescription,
      confirmText: text.basics.fillConfirm,
      cancelText: text.basics.fillCancel
    });
    if (!ok) {
      toast({ title: text.basics.nothingChanged });
      return;
    }
    setBadge(text.basics.sampleBadge);
    setFooter(text.basics.sampleFooter);
    toast({ title: text.basics.fillDone, type: "success" });
  };
  return /* @__PURE__ */ jsxDEV(FieldRow, { label: text.basics.fillRow, description: text.basics.fillHint, divider: true, children: /* @__PURE__ */ jsxDEV(Button, { onClick: () => void fill(), children: text.basics.fillButton }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
    lineNumber: 134,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
    lineNumber: 133,
    columnNumber: 5
  }, this);
}
function ResetLookRow() {
  const text = useText();
  const badge = useSetting(SETTING.badge)[2];
  const footer = useSetting(SETTING.footer)[2];
  const accent = useSetting(SETTING.accentColor)[2];
  const background = useSetting(SETTING.backgroundColor)[2];
  const font = useSetting(SETTING.fontFamily)[2];
  const position = useSetting(SETTING.position)[2];
  const width = useSetting(SETTING.width)[2];
  const frameImage = useSetting(SETTING.frameImage)[2];
  const appearSound = useSetting(SETTING.appearSound)[2];
  const resetAll = async () => {
    const ok = await confirm({ title: text.basics.resetTitle, description: text.basics.resetDescription, danger: true });
    if (!ok) {
      toast({ title: text.basics.nothingChanged });
      return;
    }
    for (const info of [badge, footer, accent, background, font, position, width, frameImage, appearSound]) info.reset();
    toast({ title: text.basics.resetDone, type: "success" });
  };
  return /* @__PURE__ */ jsxDEV(FieldRow, { label: text.basics.resetRow, description: text.basics.resetHint, children: /* @__PURE__ */ jsxDEV(Button, { variant: "danger", onClick: () => void resetAll(), children: text.basics.resetButton }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
    lineNumber: 162,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
    lineNumber: 161,
    columnNumber: 5
  }, this);
}
function ConfirmSection() {
  const text = useText();
  return /* @__PURE__ */ jsxDEV(Section, { title: text.basics.confirmSection, description: text.basics.confirmSectionHint, children: [
    /* @__PURE__ */ jsxDEV(FillSampleRow, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 173,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(ResetLookRow, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 174,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
    lineNumber: 172,
    columnNumber: 5
  }, this);
}
function LocaleRows() {
  const text = useText();
  const locale = useStudioLocale();
  return /* @__PURE__ */ jsxDEV(Fragment, { children: [
    /* @__PURE__ */ jsxDEV(
      SectionTitle,
      {
        actions: /* @__PURE__ */ jsxDEV(Button, { variant: "ghost", onClick: () => toast({ title: locale }), children: text.basics.localeAction }, void 0, false, {
          fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
          lineNumber: 186,
          columnNumber: 11
        }, this),
        children: text.basics.localeTitle
      },
      void 0,
      false,
      {
        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
        lineNumber: 184,
        columnNumber: 7
      },
      this
    ),
    /* @__PURE__ */ jsxDEV(FieldRow, { label: text.basics.localeRow, children: /* @__PURE__ */ jsxDEV("span", { style: PLAIN, children: text.basics.localeValue(locale) }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 194,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 193,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
    lineNumber: 183,
    columnNumber: 5
  }, this);
}
function SectionTitleSection() {
  const text = useText();
  return /* @__PURE__ */ jsxDEV(Section, { title: text.basics.titleSection, description: text.basics.titleSectionHint, children: [
    /* @__PURE__ */ jsxDEV(LocaleRows, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 204,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(SectionTitle, { children: text.basics.plainTitle }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 205,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(FieldRow, { label: text.basics.plainRow, children: /* @__PURE__ */ jsxDEV("span", { style: PLAIN, children: text.basics.plainValue }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 207,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 206,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
    lineNumber: 203,
    columnNumber: 5
  }, this);
}
function StackGapsRow() {
  const text = useText();
  return /* @__PURE__ */ jsxDEV(FieldRow, { label: text.basics.stackRow, divider: true, children: /* @__PURE__ */ jsxDEV(Row, { gap: "lg", align: "start", wrap: true, children: GAPS.map((gap) => /* @__PURE__ */ jsxDEV(Stack, { gap, children: [
    /* @__PURE__ */ jsxDEV("span", { style: NOTE, children: gap }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 220,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV("span", { style: BLOCK, children: "1" }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 221,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV("span", { style: BLOCK, children: "2" }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 222,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV("span", { style: BLOCK, children: "3" }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 223,
      columnNumber: 13
    }, this)
  ] }, gap, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
    lineNumber: 219,
    columnNumber: 11
  }, this)) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
    lineNumber: 217,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
    lineNumber: 216,
    columnNumber: 5
  }, this);
}
function RowJustifyRow() {
  const text = useText();
  return /* @__PURE__ */ jsxDEV(FieldRow, { label: text.basics.justifyRow, divider: true, children: /* @__PURE__ */ jsxDEV(Stack, { gap: "xs", children: JUSTIFY.map((justify) => /* @__PURE__ */ jsxDEV("div", { style: DEMO_BOX, children: /* @__PURE__ */ jsxDEV(Row, { justify, gap: "xs", children: [
    /* @__PURE__ */ jsxDEV("span", { style: BLOCK, children: justify }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 239,
      columnNumber: 15
    }, this),
    /* @__PURE__ */ jsxDEV("span", { style: BLOCK, children: "A" }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 240,
      columnNumber: 15
    }, this),
    /* @__PURE__ */ jsxDEV("span", { style: BLOCK, children: "B" }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 241,
      columnNumber: 15
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
    lineNumber: 238,
    columnNumber: 13
  }, this) }, justify, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
    lineNumber: 237,
    columnNumber: 11
  }, this)) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
    lineNumber: 235,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
    lineNumber: 234,
    columnNumber: 5
  }, this);
}
function RowWrapRow() {
  const text = useText();
  return /* @__PURE__ */ jsxDEV(FieldRow, { label: text.basics.wrapRow, children: /* @__PURE__ */ jsxDEV("div", { style: DEMO_BOX, children: /* @__PURE__ */ jsxDEV(Row, { wrap: true, gap: "xs", children: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"].map((letter) => /* @__PURE__ */ jsxDEV("span", { style: BLOCK, children: letter }, letter, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
    lineNumber: 257,
    columnNumber: 13
  }, this)) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
    lineNumber: 255,
    columnNumber: 9
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
    lineNumber: 254,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
    lineNumber: 253,
    columnNumber: 5
  }, this);
}
function LayoutSection() {
  const text = useText();
  return /* @__PURE__ */ jsxDEV(Section, { title: text.basics.layoutSection, description: text.basics.layoutSectionHint, children: [
    /* @__PURE__ */ jsxDEV(StackGapsRow, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 271,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(RowJustifyRow, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 272,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(RowWrapRow, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 273,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
    lineNumber: 270,
    columnNumber: 5
  }, this);
}
function FieldRowSection() {
  const text = useText();
  const [locked, setLocked] = useState(false);
  const [draft, setDraft] = useState("");
  return /* @__PURE__ */ jsxDEV(Section, { title: text.basics.fieldRowSection, description: text.basics.fieldRowSectionHint, children: [
    /* @__PURE__ */ jsxDEV(FieldRow, { label: text.basics.lockRow, divider: true, children: /* @__PURE__ */ jsxDEV(Switch, { checked: locked, onChange: setLocked, ariaLabel: text.basics.lockRow }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 286,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 285,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(FieldRow, { label: text.basics.lockedRow, disabled: locked, children: /* @__PURE__ */ jsxDEV(Row, { gap: "xs", children: [
      /* @__PURE__ */ jsxDEV(
        TextInput,
        {
          value: draft,
          onChange: setDraft,
          placeholder: text.basics.lockedPlaceholder,
          ariaLabel: text.basics.lockedRow
        },
        void 0,
        false,
        {
          fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
          lineNumber: 290,
          columnNumber: 11
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(Button, { onClick: () => toast({ title: text.basics.lockedToast(draft) }), children: text.basics.lockedButton }, void 0, false, {
        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
        lineNumber: 296,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 289,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 288,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
    lineNumber: 284,
    columnNumber: 5
  }, this);
}
function TabsSection() {
  const text = useText();
  const [tab, setTab] = useState("first");
  const tabs = text.basics.innerTabs;
  const current = tab === "second" ? tabs.second : tabs.first;
  return /* @__PURE__ */ jsxDEV(Section, { title: text.basics.tabsSection, description: text.basics.tabsSectionHint, children: /* @__PURE__ */ jsxDEV("div", { style: { padding: "12px 0" }, children: [
    /* @__PURE__ */ jsxDEV(
      Tabs,
      {
        value: tab,
        onChange: setTab,
        items: [
          { value: "first", label: tabs.first, content: /* @__PURE__ */ jsxDEV("span", { style: PLAIN, children: text.basics.innerContent.first }, void 0, false, {
            fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
            lineNumber: 316,
            columnNumber: 59
          }, this) },
          { value: "second", label: tabs.second, content: /* @__PURE__ */ jsxDEV("span", { style: PLAIN, children: text.basics.innerContent.second }, void 0, false, {
            fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
            lineNumber: 317,
            columnNumber: 61
          }, this) },
          { value: "locked", label: tabs.locked, content: null, disabled: true }
        ]
      },
      void 0,
      false,
      {
        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
        lineNumber: 312,
        columnNumber: 9
      },
      this
    ),
    /* @__PURE__ */ jsxDEV("div", { style: { ...NOTE, marginTop: 8 }, children: text.basics.tabsCurrent(current) }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 321,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
    lineNumber: 311,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
    lineNumber: 310,
    columnNumber: 5
  }, this);
}
function IndexSection() {
  const text = useText();
  return /* @__PURE__ */ jsxDEV(
    Section,
    {
      title: text.basics.collapsedSection,
      description: text.basics.collapsedSectionHint,
      collapsible: true,
      defaultOpen: false,
      children: text.basics.index.map((entry, index) => /* @__PURE__ */ jsxDEV(FieldRow, { label: entry.label, divider: index < text.basics.index.length - 1, children: /* @__PURE__ */ jsxDEV("span", { style: PLAIN, children: entry.value }, void 0, false, {
        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
        lineNumber: 339,
        columnNumber: 11
      }, this) }, entry.label, false, {
        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
        lineNumber: 338,
        columnNumber: 9
      }, this))
    },
    void 0,
    false,
    {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 331,
      columnNumber: 5
    },
    this
  );
}
function BasicsTab() {
  return /* @__PURE__ */ jsxDEV(Stack, { gap: "md", children: [
    /* @__PURE__ */ jsxDEV(ButtonSection, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 349,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(ToastSection, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 350,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(ConfirmSection, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 351,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(SectionTitleSection, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 352,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(LayoutSection, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 353,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(FieldRowSection, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 354,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(TabsSection, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 355,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(IndexSection, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
      lineNumber: 356,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-basics-tab.tsx",
    lineNumber: 348,
    columnNumber: 5
  }, this);
}
function UseHostRow() {
  const text = useText();
  const [useHost, setUseHost] = useSetting(SETTING.useHost);
  return /* @__PURE__ */ jsxDEV(FieldRow, { label: text.behavior.useHost, description: text.behavior.useHostHint, divider: true, children: /* @__PURE__ */ jsxDEV(Switch, { checked: useHost !== false, onChange: setUseHost, ariaLabel: text.behavior.useHost }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-behavior-tab.tsx",
    lineNumber: 28,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-behavior-tab.tsx",
    lineNumber: 27,
    columnNumber: 5
  }, this);
}
function HostRow() {
  const text = useText();
  const [host, setHost, { isEnabled }] = useSetting(SETTING.hostCharacter);
  return /* @__PURE__ */ jsxDEV(FieldRow, { label: text.behavior.host, description: text.behavior.hostHint, disabled: !isEnabled, divider: true, children: /* @__PURE__ */ jsxDEV(CharacterPicker, { value: host, onChange: setHost, ariaLabel: text.behavior.host }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-behavior-tab.tsx",
    lineNumber: 42,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-behavior-tab.tsx",
    lineNumber: 41,
    columnNumber: 5
  }, this);
}
function HostExpressionRow() {
  const text = useText();
  const [host] = useSetting(SETTING.hostCharacter);
  const [face, setFace, { isEnabled }] = useSetting(SETTING.hostExpression);
  return /* @__PURE__ */ jsxDEV(FieldRow, { label: text.behavior.face, description: text.behavior.faceHint, disabled: !isEnabled, children: /* @__PURE__ */ jsxDEV(CharacterExpressionPicker, { characterId: host, value: face, onChange: setFace, ariaLabel: text.behavior.face }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-behavior-tab.tsx",
    lineNumber: 54,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-behavior-tab.tsx",
    lineNumber: 53,
    columnNumber: 5
  }, this);
}
function HostSection() {
  const text = useText();
  return /* @__PURE__ */ jsxDEV(Section, { title: text.behavior.hostSection, description: text.behavior.hostSectionHint, children: [
    /* @__PURE__ */ jsxDEV(UseHostRow, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-behavior-tab.tsx",
      lineNumber: 63,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(HostRow, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-behavior-tab.tsx",
      lineNumber: 64,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(HostExpressionRow, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-behavior-tab.tsx",
      lineNumber: 65,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-behavior-tab.tsx",
    lineNumber: 62,
    columnNumber: 5
  }, this);
}
function CardUIRow() {
  const text = useText();
  const [cardUI, setCardUI] = useSetting(SETTING.cardUI);
  return /* @__PURE__ */ jsxDEV(FieldRow, { label: text.behavior.cardUI, description: text.behavior.cardUIHint, divider: true, children: /* @__PURE__ */ jsxDEV(UIRefPicker, { value: cardUI, onChange: setCardUI, ariaLabel: text.behavior.cardUI }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-behavior-tab.tsx",
    lineNumber: 75,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-behavior-tab.tsx",
    lineNumber: 74,
    columnNumber: 5
  }, this);
}
function ReplayKeyRow() {
  const text = useText();
  const [replayKey, setReplayKey] = useSetting(SETTING.replayKey);
  return /* @__PURE__ */ jsxDEV(FieldRow, { label: text.behavior.replay, description: text.behavior.replayHint, divider: true, children: /* @__PURE__ */ jsxDEV(ShortcutInput, { value: replayKey, onChange: setReplayKey, name: SETTING.replayKey, ariaLabel: text.behavior.replay }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-behavior-tab.tsx",
    lineNumber: 86,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-behavior-tab.tsx",
    lineNumber: 84,
    columnNumber: 5
  }, this);
}
function FooterFragmentRow() {
  const text = useText();
  const [fragment, setFragment] = useSetting(SETTING.footerFragment);
  const chosen = fragment !== void 0 && fragment.fragmentId !== "";
  return /* @__PURE__ */ jsxDEV(
    FieldRow,
    {
      label: text.behavior.fragment,
      description: chosen ? text.behavior.fragmentChosen : text.behavior.fragmentEmpty,
      children: /* @__PURE__ */ jsxDEV(FragmentRefPicker, { value: fragment, onChange: setFragment, ariaLabel: text.behavior.fragment }, void 0, false, {
        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-behavior-tab.tsx",
        lineNumber: 101,
        columnNumber: 7
      }, this)
    },
    void 0,
    false,
    {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-behavior-tab.tsx",
      lineNumber: 97,
      columnNumber: 5
    },
    this
  );
}
function LinkSection() {
  const text = useText();
  return /* @__PURE__ */ jsxDEV(Section, { title: text.behavior.linkSection, description: text.behavior.linkSectionHint, children: [
    /* @__PURE__ */ jsxDEV(CardUIRow, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-behavior-tab.tsx",
      lineNumber: 110,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(ReplayKeyRow, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-behavior-tab.tsx",
      lineNumber: 111,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(FooterFragmentRow, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-behavior-tab.tsx",
      lineNumber: 112,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-behavior-tab.tsx",
    lineNumber: 109,
    columnNumber: 5
  }, this);
}
function AvatarRow() {
  const text = useText();
  const [showAvatar, setShowAvatar] = useSetting(SETTING.showAvatar);
  return /* @__PURE__ */ jsxDEV(FieldRow, { label: text.behavior.avatar, description: text.behavior.avatarHint, divider: true, children: /* @__PURE__ */ jsxDEV(Switch, { checked: showAvatar !== false, onChange: setShowAvatar, ariaLabel: text.behavior.avatar }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-behavior-tab.tsx",
    lineNumber: 122,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-behavior-tab.tsx",
    lineNumber: 121,
    columnNumber: 5
  }, this);
}
function AnimationRow() {
  const text = useText();
  const [animation, setAnimation] = useSetting(SETTING.animation);
  return /* @__PURE__ */ jsxDEV(FieldRow, { label: text.behavior.animation, description: text.behavior.animationHint, children: /* @__PURE__ */ jsxDEV(
    Select,
    {
      value: animation ?? "slide",
      onChange: setAnimation,
      options: CARD_ANIMATIONS.map((value) => ({ value, label: text.preview.animations[value] })),
      ariaLabel: text.behavior.animation
    },
    void 0,
    false,
    {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-behavior-tab.tsx",
      lineNumber: 132,
      columnNumber: 7
    },
    this
  ) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-behavior-tab.tsx",
    lineNumber: 131,
    columnNumber: 5
  }, this);
}
function DisplaySection() {
  const text = useText();
  return /* @__PURE__ */ jsxDEV(Section, { title: text.behavior.displaySection, description: text.behavior.displaySectionHint, children: [
    /* @__PURE__ */ jsxDEV(AvatarRow, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-behavior-tab.tsx",
      lineNumber: 146,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(AnimationRow, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-behavior-tab.tsx",
      lineNumber: 147,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-behavior-tab.tsx",
    lineNumber: 145,
    columnNumber: 5
  }, this);
}
function BehaviorTab() {
  return /* @__PURE__ */ jsxDEV(Stack, { gap: "md", children: [
    /* @__PURE__ */ jsxDEV(HostSection, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-behavior-tab.tsx",
      lineNumber: 155,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(LinkSection, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-behavior-tab.tsx",
      lineNumber: 156,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(DisplaySection, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-behavior-tab.tsx",
      lineNumber: 157,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-behavior-tab.tsx",
    lineNumber: 154,
    columnNumber: 5
  }, this);
}
function BadgeRow() {
  const text = useText();
  const [badge, setBadge, { isModified, reset }] = useSetting(SETTING.badge);
  return /* @__PURE__ */ jsxDEV(FieldRow, { label: text.look.badge, description: text.look.badgeHint, divider: true, children: /* @__PURE__ */ jsxDEV(Row, { gap: "xs", children: [
    /* @__PURE__ */ jsxDEV(
      TextInput,
      {
        value: badge ?? "",
        onChange: setBadge,
        placeholder: text.look.badgePlaceholder,
        ariaLabel: text.look.badge
      },
      void 0,
      false,
      {
        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
        lineNumber: 30,
        columnNumber: 9
      },
      this
    ),
    /* @__PURE__ */ jsxDEV(Button, { variant: "ghost", disabled: !isModified, onClick: reset, children: text.restore }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
      lineNumber: 36,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
    lineNumber: 29,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
    lineNumber: 28,
    columnNumber: 5
  }, this);
}
function FooterRow() {
  const text = useText();
  const [footer, setFooter, { isModified, reset }] = useSetting(SETTING.footer);
  return /* @__PURE__ */ jsxDEV(FieldRow, { label: text.look.footer, description: text.look.footerHint, children: /* @__PURE__ */ jsxDEV(Stack, { gap: "xs", children: [
    /* @__PURE__ */ jsxDEV(
      TextInput,
      {
        value: footer ?? "",
        onChange: setFooter,
        placeholder: text.look.footerPlaceholder,
        multiline: true,
        ariaLabel: text.look.footer
      },
      void 0,
      false,
      {
        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
        lineNumber: 50,
        columnNumber: 9
      },
      this
    ),
    /* @__PURE__ */ jsxDEV(Row, { justify: "end", children: /* @__PURE__ */ jsxDEV(Button, { variant: "ghost", disabled: !isModified, onClick: reset, children: text.restore }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
      lineNumber: 58,
      columnNumber: 11
    }, this) }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
      lineNumber: 57,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
    lineNumber: 49,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
    lineNumber: 48,
    columnNumber: 5
  }, this);
}
function TextSection() {
  const text = useText();
  return /* @__PURE__ */ jsxDEV(Section, { title: text.look.textSection, description: text.look.textSectionHint, children: [
    /* @__PURE__ */ jsxDEV(BadgeRow, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
      lineNumber: 71,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(FooterRow, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
      lineNumber: 72,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
    lineNumber: 70,
    columnNumber: 5
  }, this);
}
function AccentRow() {
  const text = useText();
  const [accent, setAccent] = useSetting(SETTING.accentColor);
  return /* @__PURE__ */ jsxDEV(FieldRow, { label: text.look.accent, description: text.look.accentHint, divider: true, children: /* @__PURE__ */ jsxDEV(ColorPicker, { value: accent, onChange: setAccent, allowAlpha: false, ariaLabel: text.look.accent }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
    lineNumber: 82,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
    lineNumber: 81,
    columnNumber: 5
  }, this);
}
function BackgroundRow() {
  const text = useText();
  const [background, setBackground] = useSetting(SETTING.backgroundColor);
  return /* @__PURE__ */ jsxDEV(FieldRow, { label: text.look.background, description: text.look.backgroundHint, children: /* @__PURE__ */ jsxDEV(ColorPicker, { value: background, onChange: setBackground, ariaLabel: text.look.background }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
    lineNumber: 92,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
    lineNumber: 91,
    columnNumber: 5
  }, this);
}
function ColorSection() {
  const text = useText();
  return /* @__PURE__ */ jsxDEV(Section, { title: text.look.colorSection, description: text.look.colorSectionHint, children: [
    /* @__PURE__ */ jsxDEV(AccentRow, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
      lineNumber: 101,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(BackgroundRow, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
      lineNumber: 102,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
    lineNumber: 100,
    columnNumber: 5
  }, this);
}
function FontRow() {
  const text = useText();
  const [font, setFont] = useSetting(SETTING.fontFamily);
  return /* @__PURE__ */ jsxDEV(FieldRow, { label: text.look.font, description: text.look.fontHint, divider: true, children: /* @__PURE__ */ jsxDEV(FontPicker, { value: font, onChange: setFont, ariaLabel: text.look.font }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
    lineNumber: 112,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
    lineNumber: 111,
    columnNumber: 5
  }, this);
}
function PositionRow() {
  const text = useText();
  const [position, setPosition] = useSetting(SETTING.position);
  return /* @__PURE__ */ jsxDEV(FieldRow, { label: text.look.position, description: text.look.positionHint, divider: true, children: /* @__PURE__ */ jsxDEV(
    Segmented,
    {
      value: position ?? "bottom",
      onChange: setPosition,
      options: CARD_POSITIONS.map((value) => ({ value, label: text.preview.positions[value] })),
      fullWidth: true,
      ariaLabel: text.look.position
    },
    void 0,
    false,
    {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
      lineNumber: 122,
      columnNumber: 7
    },
    this
  ) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
    lineNumber: 121,
    columnNumber: 5
  }, this);
}
function WidthRow() {
  const text = useText();
  const [width, setWidth] = useSetting(SETTING.width);
  return /* @__PURE__ */ jsxDEV(FieldRow, { label: text.look.width, description: text.look.widthHint, children: /* @__PURE__ */ jsxDEV(
    NumberSlider,
    {
      value: width,
      onChange: setWidth,
      min: CARD_WIDTH.min,
      max: CARD_WIDTH.max,
      step: CARD_WIDTH.step,
      unit: "px",
      ariaLabel: text.look.width
    },
    void 0,
    false,
    {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
      lineNumber: 138,
      columnNumber: 7
    },
    this
  ) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
    lineNumber: 137,
    columnNumber: 5
  }, this);
}
function TypeSection() {
  const text = useText();
  return /* @__PURE__ */ jsxDEV(Section, { title: text.look.typeSection, description: text.look.typeSectionHint, children: [
    /* @__PURE__ */ jsxDEV(FontRow, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
      lineNumber: 155,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(PositionRow, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
      lineNumber: 156,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(WidthRow, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
      lineNumber: 157,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
    lineNumber: 154,
    columnNumber: 5
  }, this);
}
function FrameImageRow() {
  const text = useText();
  const [image, setImage] = useSetting(SETTING.frameImage);
  return /* @__PURE__ */ jsxDEV(FieldRow, { label: text.look.frame, description: text.look.frameHint, divider: true, children: /* @__PURE__ */ jsxDEV(AssetPicker, { value: image, onChange: setImage, accepts: ["image"], ariaLabel: text.look.frame }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
    lineNumber: 167,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
    lineNumber: 166,
    columnNumber: 5
  }, this);
}
function AppearSoundRow() {
  const text = useText();
  const [sound, setSound] = useSetting(SETTING.appearSound);
  return /* @__PURE__ */ jsxDEV(FieldRow, { label: text.look.sound, description: text.look.soundHint, children: /* @__PURE__ */ jsxDEV(AssetPicker, { value: sound, onChange: setSound, accepts: ["audio"], ariaLabel: text.look.sound }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
    lineNumber: 177,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
    lineNumber: 176,
    columnNumber: 5
  }, this);
}
function AssetSection() {
  const text = useText();
  return /* @__PURE__ */ jsxDEV(Section, { title: text.look.assetSection, description: text.look.assetSectionHint, children: [
    /* @__PURE__ */ jsxDEV(FrameImageRow, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
      lineNumber: 186,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(AppearSoundRow, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
      lineNumber: 187,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
    lineNumber: 185,
    columnNumber: 5
  }, this);
}
function LookTab() {
  return /* @__PURE__ */ jsxDEV(Stack, { gap: "md", children: [
    /* @__PURE__ */ jsxDEV(TextSection, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
      lineNumber: 195,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(ColorSection, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
      lineNumber: 196,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(TypeSection, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
      lineNumber: 197,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(AssetSection, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
      lineNumber: 198,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-look-tab.tsx",
    lineNumber: 194,
    columnNumber: 5
  }, this);
}
function oneOf(value, options, fallback) {
  return typeof value === "string" && options.includes(value) ? value : fallback;
}
function ScreenMap({ position, name }) {
  const top = position === "top" ? "14%" : position === "center" ? "41%" : "68%";
  return /* @__PURE__ */ jsxDEV(
    "div",
    {
      role: "img",
      "aria-label": name,
      "data-position": position,
      style: {
        position: "relative",
        flex: "none",
        width: 48,
        height: 27,
        borderRadius: 3,
        border: "1px solid var(--border-default)",
        background: "var(--bg-canvas)"
      },
      children: /* @__PURE__ */ jsxDEV(
        "span",
        {
          style: { position: "absolute", left: "22%", right: "22%", top, height: "18%", borderRadius: 2, background: "var(--accent)" }
        },
        void 0,
        false,
        {
          fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-page.tsx",
          lineNumber: 45,
          columnNumber: 7
        },
        this
      )
    },
    void 0,
    false,
    {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-page.tsx",
      lineNumber: 31,
      columnNumber: 5
    },
    this
  );
}
function PreviewStatus() {
  const text = useText();
  const [positionValue] = useSetting(SETTING.position);
  const [width] = useSetting(SETTING.width);
  const [animationValue] = useSetting(SETTING.animation);
  const position = oneOf(positionValue, CARD_POSITIONS, "bottom");
  const animation = oneOf(animationValue, CARD_ANIMATIONS, "slide");
  const positionName = text.preview.positions[position];
  return /* @__PURE__ */ jsxDEV(Row, { gap: "sm", children: [
    /* @__PURE__ */ jsxDEV(ScreenMap, { position, name: text.preview.screenName(positionName) }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-page.tsx",
      lineNumber: 63,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("span", { style: NOTE, children: text.preview.status(
      positionName,
      typeof width === "number" ? width : CARD_WIDTH.default,
      text.preview.animations[animation]
    ) }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-page.tsx",
      lineNumber: 64,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-page.tsx",
    lineNumber: 62,
    columnNumber: 5
  }, this);
}
function PreviewSection() {
  const text = useText();
  return /* @__PURE__ */ jsxDEV(Section, { title: text.preview.title, description: text.preview.description, children: /* @__PURE__ */ jsxDEV("div", { style: { display: "flex", flexDirection: "column", gap: 8, padding: "12px 0" }, children: [
    /* @__PURE__ */ jsxDEV("div", { style: PREVIEW_FRAME, children: /* @__PURE__ */ jsxDEV(
      CardMock,
      {
        content: {
          title: text.preview.sampleTitle,
          body: text.preview.sampleBody,
          tone: "info",
          speaker: { kind: "host" }
        }
      },
      void 0,
      false,
      {
        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-page.tsx",
        lineNumber: 81,
        columnNumber: 11
      },
      this
    ) }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-page.tsx",
      lineNumber: 80,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV(PreviewStatus, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-page.tsx",
      lineNumber: 90,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-page.tsx",
    lineNumber: 79,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-page.tsx",
    lineNumber: 78,
    columnNumber: 5
  }, this);
}
function ShowcaseSettingsPage() {
  const text = useText();
  return /* @__PURE__ */ jsxDEV(Panel, { children: [
    /* @__PURE__ */ jsxDEV(PreviewSection, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-page.tsx",
      lineNumber: 100,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(
      Tabs,
      {
        ariaLabel: text.tabs.ariaLabel,
        items: [
          { value: "look", label: text.tabs.look, content: /* @__PURE__ */ jsxDEV(LookTab, {}, void 0, false, {
            fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-page.tsx",
            lineNumber: 104,
            columnNumber: 60
          }, this) },
          { value: "behavior", label: text.tabs.behavior, content: /* @__PURE__ */ jsxDEV(BehaviorTab, {}, void 0, false, {
            fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-page.tsx",
            lineNumber: 105,
            columnNumber: 68
          }, this) },
          { value: "basics", label: text.tabs.basics, content: /* @__PURE__ */ jsxDEV(BasicsTab, {}, void 0, false, {
            fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-page.tsx",
            lineNumber: 106,
            columnNumber: 64
          }, this) },
          { value: "auto", label: text.tabs.auto, content: /* @__PURE__ */ jsxDEV(AutoTab, {}, void 0, false, {
            fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-page.tsx",
            lineNumber: 107,
            columnNumber: 60
          }, this) }
        ]
      },
      void 0,
      false,
      {
        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-page.tsx",
        lineNumber: 101,
        columnNumber: 7
      },
      this
    )
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/settings-page.tsx",
    lineNumber: 99,
    columnNumber: 5
  }, this);
}
function TitleRow() {
  const text = useText();
  const { readOnly } = useInspectorEnvironment();
  const [title, setTitle, info] = useParam(SHOW_CARD_PARAMS.title);
  if (info.isVariable) return /* @__PURE__ */ jsxDEV(ParamField, { name: SHOW_CARD_PARAMS.title }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/show-card-inspector.tsx",
    lineNumber: 43,
    columnNumber: 31
  }, this);
  return /* @__PURE__ */ jsxDEV(FieldRow, { label: text.card.titleRow, description: text.card.titleHint, disabled: readOnly, children: /* @__PURE__ */ jsxDEV(Stack, { gap: "xs", children: [
    /* @__PURE__ */ jsxDEV(TextInput, { value: title ?? "", onChange: setTitle, ariaLabel: text.card.titleRow }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/show-card-inspector.tsx",
      lineNumber: 47,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV(Row, { gap: "xs", wrap: true, children: [
      text.card.phrases.map((phrase) => /* @__PURE__ */ jsxDEV(Button, { onClick: () => setTitle(phrase), children: phrase }, phrase, false, {
        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/show-card-inspector.tsx",
        lineNumber: 50,
        columnNumber: 13
      }, this)),
      /* @__PURE__ */ jsxDEV(Button, { variant: "ghost", disabled: !info.isSet, onClick: info.reset, children: text.restore }, void 0, false, {
        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/show-card-inspector.tsx",
        lineNumber: 54,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/show-card-inspector.tsx",
      lineNumber: 48,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/show-card-inspector.tsx",
    lineNumber: 46,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/show-card-inspector.tsx",
    lineNumber: 45,
    columnNumber: 5
  }, this);
}
function ToneRow() {
  const text = useText();
  const { readOnly } = useInspectorEnvironment();
  const [tone, setTone, info] = useParam(SHOW_CARD_PARAMS.tone);
  if (info.isVariable) return /* @__PURE__ */ jsxDEV(ParamField, { name: SHOW_CARD_PARAMS.tone }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/show-card-inspector.tsx",
    lineNumber: 67,
    columnNumber: 31
  }, this);
  return /* @__PURE__ */ jsxDEV(FieldRow, { label: text.card.toneRow, disabled: readOnly, children: /* @__PURE__ */ jsxDEV(
    Segmented,
    {
      value: tone ?? "info",
      onChange: (value) => setTone(value),
      options: TONES.map((value) => ({ value, label: text.card.tones[value] })),
      fullWidth: true,
      ariaLabel: text.card.toneRow
    },
    void 0,
    false,
    {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/show-card-inspector.tsx",
      lineNumber: 70,
      columnNumber: 7
    },
    this
  ) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/show-card-inspector.tsx",
    lineNumber: 69,
    columnNumber: 5
  }, this);
}
const PRESETS = [
  { key: "quick", patch: { tone: "info", seconds: 2, waitForClick: false } },
  { key: "good", patch: { tone: "success", seconds: 4, waitForClick: false } },
  { key: "confirm", patch: { tone: "warning", waitForClick: true } }
];
function PresetRow() {
  const text = useText();
  const { readOnly } = useInspectorEnvironment();
  const [values, setParams] = useParams();
  const isActive = (patch) => Object.entries(patch).every(([name, value]) => values[name] === value);
  return /* @__PURE__ */ jsxDEV(FieldRow, { label: text.card.presetRow, description: text.card.presetHint, disabled: readOnly, children: /* @__PURE__ */ jsxDEV(Row, { gap: "xs", wrap: true, children: PRESETS.map((preset) => /* @__PURE__ */ jsxDEV(
    Button,
    {
      variant: isActive(preset.patch) ? "primary" : "secondary",
      onClick: () => setParams(preset.patch),
      children: text.card.presets[preset.key]
    },
    preset.key,
    false,
    {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/show-card-inspector.tsx",
      lineNumber: 98,
      columnNumber: 11
    },
    this
  )) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/show-card-inspector.tsx",
    lineNumber: 96,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/show-card-inspector.tsx",
    lineNumber: 95,
    columnNumber: 5
  }, this);
}
function PreviewRow() {
  const text = useText();
  const [values] = useParams();
  const [, , titleInfo] = useParam(SHOW_CARD_PARAMS.title);
  const [, , bodyInfo] = useParam(SHOW_CARD_PARAMS.body);
  const [, , speakerInfo] = useParam(SHOW_CARD_PARAMS.speaker);
  const [, , toneInfo] = useParam(SHOW_CARD_PARAMS.tone);
  const [, , secondsInfo] = useParam(SHOW_CARD_PARAMS.seconds);
  const [, , waitInfo] = useParam(SHOW_CARD_PARAMS.waitForClick);
  const title = titleInfo.isVariable ? text.card.fromVariable(titleInfo.variable ?? "") : values.title ?? "";
  const body = bodyInfo.isVariable ? text.card.fromVariable(bodyInfo.variable ?? "") : values.body ?? "";
  let speaker;
  if (speakerInfo.isVariable) speaker = { kind: "named", label: text.card.speakerVariable(speakerInfo.variable ?? "") };
  else if (typeof values.speaker === "string" && values.speaker.trim() !== "") speaker = { kind: "named", label: text.card.speakerChosen };
  else speaker = { kind: "host" };
  const waiting = values.waitForClick === true;
  const notes = [];
  if (toneInfo.isVariable) notes.push(text.card.toneFromVariable(toneInfo.variable ?? ""));
  if (waitInfo.isVariable) notes.push(text.card.waitFromVariable(waitInfo.variable ?? ""));
  else if (waiting) notes.push(text.card.waitSummary);
  if (!waiting) {
    notes.push(
      secondsInfo.isVariable ? text.card.secondsFromVariable(secondsInfo.variable ?? "") : text.card.secondsSummary(values.seconds ?? CARD_SECONDS.default)
    );
  }
  if (typeof values.afterFragment === "string" && values.afterFragment !== "") notes.push(text.card.afterSummary);
  return /* @__PURE__ */ jsxDEV(FieldRow, { label: text.card.previewRow, description: text.card.previewHint, children: /* @__PURE__ */ jsxDEV("div", { style: PREVIEW_FRAME, children: /* @__PURE__ */ jsxDEV(CardMock, { content: { title, body, tone: values.tone ?? "info", speaker, note: notes.join(" · "), waiting } }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/show-card-inspector.tsx",
    lineNumber: 146,
    columnNumber: 9
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/show-card-inspector.tsx",
    lineNumber: 145,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/show-card-inspector.tsx",
    lineNumber: 144,
    columnNumber: 5
  }, this);
}
function PlaybackSection() {
  const text = useText();
  return /* @__PURE__ */ jsxDEV(Section, { title: text.card.playbackSection, description: text.card.playbackSectionHint, children: /* @__PURE__ */ jsxDEV(AutoParams, { include: [SHOW_CARD_PARAMS.seconds, SHOW_CARD_PARAMS.waitForClick] }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/show-card-inspector.tsx",
    lineNumber: 156,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/show-card-inspector.tsx",
    lineNumber: 155,
    columnNumber: 5
  }, this);
}
function AfterSection() {
  const text = useText();
  return /* @__PURE__ */ jsxDEV(Section, { title: text.card.afterSection, description: text.card.afterSectionHint, children: /* @__PURE__ */ jsxDEV(AutoParams, { exclude: [SHOW_CARD_PARAMS.title, SHOW_CARD_PARAMS.body, SHOW_CARD_PARAMS.tone, SHOW_CARD_PARAMS.speaker, SHOW_CARD_PARAMS.seconds, SHOW_CARD_PARAMS.waitForClick] }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/show-card-inspector.tsx",
    lineNumber: 165,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/show-card-inspector.tsx",
    lineNumber: 164,
    columnNumber: 5
  }, this);
}
function ShowCardInspector() {
  return /* @__PURE__ */ jsxDEV(Fragment, { children: [
    /* @__PURE__ */ jsxDEV(EnvironmentRow, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/show-card-inspector.tsx",
      lineNumber: 174,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(TitleRow, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/show-card-inspector.tsx",
      lineNumber: 175,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(ParamField, { name: SHOW_CARD_PARAMS.body }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/show-card-inspector.tsx",
      lineNumber: 176,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(ToneRow, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/show-card-inspector.tsx",
      lineNumber: 177,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(ParamField, { name: SHOW_CARD_PARAMS.speaker }, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/show-card-inspector.tsx",
      lineNumber: 178,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(PresetRow, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/show-card-inspector.tsx",
      lineNumber: 179,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(PreviewRow, {}, void 0, false, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/show-card-inspector.tsx",
      lineNumber: 180,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(Stack, { gap: "sm", children: [
      /* @__PURE__ */ jsxDEV(PlaybackSection, {}, void 0, false, {
        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/show-card-inspector.tsx",
        lineNumber: 182,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV(AfterSection, {}, void 0, false, {
        fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/show-card-inspector.tsx",
        lineNumber: 183,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/show-card-inspector.tsx",
      lineNumber: 181,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/Users/angrypowman/Workspace/Programming/Revisions/avg-plus/light-engine/official-extensions/avg.official.studio-ui-showcase/src/editor/show-card-inspector.tsx",
    lineNumber: 173,
    columnNumber: 5
  }, this);
}
const settingsPage = ShowcaseSettingsPage;
const inspectors = {
  [SHOW_CARD_METHOD]: ShowCardInspector,
  [RATE_SCORE_METHOD]: RateScoreInspector
};
export {
  inspectors,
  settingsPage
};
//# sourceMappingURL=studio.mjs.map
