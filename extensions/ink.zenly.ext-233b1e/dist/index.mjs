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
var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _A, _B, _C, _D, _E, _F, _G, _H, _I, _J, _K, _L, _M, _N, _O, _P, _Q, _R, _S, _T, _U, _V, _W, _X, _Y, _Z, __, _$, _aa, _ba, _ca, _da, _ea, _fa, _ga, _ha, _ia, _ja, _ParticleLabExtension_decorators, _init, _ka, _ParticleOverlayExtension_decorators, _init2, _la, _ParticleTopExtension_decorators, _init3, _ma, _ParticleBottomExtension_decorators, _init4, _na, _ParticleBehindSceneExtension_decorators, _init5, _oa, _ParticleEffectsExtension_decorators, _init6, _pa;
import { useExtensionContext, Extension, extension, defineSave, settings, method } from "@avg-studio/sdk";
import { jsxs, jsx as jsx$1, Fragment } from "react/jsx-runtime";
import * as React from "react";
import { forwardRef, useContext, createContext as createContext$2, useMemo, useCallback, memo as memo$3, createElement, cloneElement, isValidElement, Children, useRef, useLayoutEffect, useEffect, useState, useId, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
function memoize(fn) {
  var cache2 = /* @__PURE__ */ Object.create(null);
  return function(arg) {
    if (cache2[arg] === void 0) cache2[arg] = fn(arg);
    return cache2[arg];
  };
}
var reactPropsRegex = /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/;
var isPropValid$1 = /* @__PURE__ */ memoize(
  function(prop) {
    return reactPropsRegex.test(prop) || prop.charCodeAt(0) === 111 && prop.charCodeAt(1) === 110 && prop.charCodeAt(2) < 91;
  }
  /* Z+1 */
);
function sheetForTag(tag) {
  if (tag.sheet) {
    return tag.sheet;
  }
  for (var i = 0; i < document.styleSheets.length; i++) {
    if (document.styleSheets[i].ownerNode === tag) {
      return document.styleSheets[i];
    }
  }
  return void 0;
}
function createStyleElement(options) {
  var tag = document.createElement("style");
  tag.setAttribute("data-emotion", options.key);
  if (options.nonce !== void 0) {
    tag.setAttribute("nonce", options.nonce);
  }
  tag.appendChild(document.createTextNode(""));
  tag.setAttribute("data-s", "");
  return tag;
}
var StyleSheet = /* @__PURE__ */ function() {
  function StyleSheet2(options) {
    var _this = this;
    this._insertTag = function(tag) {
      var before;
      if (_this.tags.length === 0) {
        if (_this.insertionPoint) {
          before = _this.insertionPoint.nextSibling;
        } else if (_this.prepend) {
          before = _this.container.firstChild;
        } else {
          before = _this.before;
        }
      } else {
        before = _this.tags[_this.tags.length - 1].nextSibling;
      }
      _this.container.insertBefore(tag, before);
      _this.tags.push(tag);
    };
    this.isSpeedy = options.speedy === void 0 ? true : options.speedy;
    this.tags = [];
    this.ctr = 0;
    this.nonce = options.nonce;
    this.key = options.key;
    this.container = options.container;
    this.prepend = options.prepend;
    this.insertionPoint = options.insertionPoint;
    this.before = null;
  }
  var _proto = StyleSheet2.prototype;
  _proto.hydrate = function hydrate(nodes) {
    nodes.forEach(this._insertTag);
  };
  _proto.insert = function insert(rule) {
    if (this.ctr % (this.isSpeedy ? 65e3 : 1) === 0) {
      this._insertTag(createStyleElement(this));
    }
    var tag = this.tags[this.tags.length - 1];
    if (this.isSpeedy) {
      var sheet = sheetForTag(tag);
      try {
        sheet.insertRule(rule, sheet.cssRules.length);
      } catch (e) {
      }
    } else {
      tag.appendChild(document.createTextNode(rule));
    }
    this.ctr++;
  };
  _proto.flush = function flush2() {
    this.tags.forEach(function(tag) {
      var _tag$parentNode;
      return (_tag$parentNode = tag.parentNode) == null ? void 0 : _tag$parentNode.removeChild(tag);
    });
    this.tags = [];
    this.ctr = 0;
  };
  return StyleSheet2;
}();
var MS = "-ms-";
var MOZ = "-moz-";
var WEBKIT = "-webkit-";
var COMMENT = "comm";
var RULESET = "rule";
var DECLARATION = "decl";
var IMPORT = "@import";
var KEYFRAMES = "@keyframes";
var LAYER = "@layer";
var abs$1 = Math.abs;
var from = String.fromCharCode;
var assign = Object.assign;
function hash(value, length2) {
  return charat(value, 0) ^ 45 ? (((length2 << 2 ^ charat(value, 0)) << 2 ^ charat(value, 1)) << 2 ^ charat(value, 2)) << 2 ^ charat(value, 3) : 0;
}
function trim(value) {
  return value.trim();
}
function match(value, pattern) {
  return (value = pattern.exec(value)) ? value[0] : value;
}
function replace(value, pattern, replacement) {
  return value.replace(pattern, replacement);
}
function indexof(value, search) {
  return value.indexOf(search);
}
function charat(value, index) {
  return value.charCodeAt(index) | 0;
}
function substr(value, begin, end) {
  return value.slice(begin, end);
}
function strlen(value) {
  return value.length;
}
function sizeof(value) {
  return value.length;
}
function append(value, array) {
  return array.push(value), value;
}
function combine(array, callback) {
  return array.map(callback).join("");
}
var line = 1;
var column = 1;
var length = 0;
var position = 0;
var character = 0;
var characters = "";
function node(value, root, parent, type, props, children, length2) {
  return { value, root, parent, type, props, children, line, column, length: length2, return: "" };
}
function copy(root, props) {
  return assign(node("", null, null, "", null, null, 0), root, { length: -root.length }, props);
}
function char() {
  return character;
}
function prev() {
  character = position > 0 ? charat(characters, --position) : 0;
  if (column--, character === 10)
    column = 1, line--;
  return character;
}
function next() {
  character = position < length ? charat(characters, position++) : 0;
  if (column++, character === 10)
    column = 1, line++;
  return character;
}
function peek() {
  return charat(characters, position);
}
function caret() {
  return position;
}
function slice(begin, end) {
  return substr(characters, begin, end);
}
function token(type) {
  switch (type) {
    case 0:
    case 9:
    case 10:
    case 13:
    case 32:
      return 5;
    case 33:
    case 43:
    case 44:
    case 47:
    case 62:
    case 64:
    case 126:
    case 59:
    case 123:
    case 125:
      return 4;
    case 58:
      return 3;
    case 34:
    case 39:
    case 40:
    case 91:
      return 2;
    case 41:
    case 93:
      return 1;
  }
  return 0;
}
function alloc(value) {
  return line = column = 1, length = strlen(characters = value), position = 0, [];
}
function dealloc(value) {
  return characters = "", value;
}
function delimit(type) {
  return trim(slice(position - 1, delimiter(type === 91 ? type + 2 : type === 40 ? type + 1 : type)));
}
function whitespace(type) {
  while (character = peek())
    if (character < 33)
      next();
    else
      break;
  return token(type) > 2 || token(character) > 3 ? "" : " ";
}
function escaping(index, count) {
  while (--count && next())
    if (character < 48 || character > 102 || character > 57 && character < 65 || character > 70 && character < 97)
      break;
  return slice(index, caret() + (count < 6 && peek() == 32 && next() == 32));
}
function delimiter(type) {
  while (next())
    switch (character) {
      case type:
        return position;
      case 34:
      case 39:
        if (type !== 34 && type !== 39)
          delimiter(character);
        break;
      case 40:
        if (type === 41)
          delimiter(type);
        break;
      case 92:
        next();
        break;
    }
  return position;
}
function commenter(type, index) {
  while (next())
    if (type + character === 47 + 10)
      break;
    else if (type + character === 42 + 42 && peek() === 47)
      break;
  return "/*" + slice(index, position - 1) + "*" + from(type === 47 ? type : next());
}
function identifier(index) {
  while (!token(peek()))
    next();
  return slice(index, position);
}
function compile(value) {
  return dealloc(parse("", null, null, null, [""], value = alloc(value), 0, [0], value));
}
function parse(value, root, parent, rule, rules, rulesets, pseudo, points, declarations) {
  var index = 0;
  var offset = 0;
  var length2 = pseudo;
  var atrule = 0;
  var property = 0;
  var previous = 0;
  var variable = 1;
  var scanning = 1;
  var ampersand = 1;
  var character2 = 0;
  var type = "";
  var props = rules;
  var children = rulesets;
  var reference = rule;
  var characters2 = type;
  while (scanning)
    switch (previous = character2, character2 = next()) {
      case 40:
        if (previous != 108 && charat(characters2, length2 - 1) == 58) {
          if (indexof(characters2 += replace(delimit(character2), "&", "&\f"), "&\f") != -1)
            ampersand = -1;
          break;
        }
      case 34:
      case 39:
      case 91:
        characters2 += delimit(character2);
        break;
      case 9:
      case 10:
      case 13:
      case 32:
        characters2 += whitespace(previous);
        break;
      case 92:
        characters2 += escaping(caret() - 1, 7);
        continue;
      case 47:
        switch (peek()) {
          case 42:
          case 47:
            append(comment(commenter(next(), caret()), root, parent), declarations);
            break;
          default:
            characters2 += "/";
        }
        break;
      case 123 * variable:
        points[index++] = strlen(characters2) * ampersand;
      case 125 * variable:
      case 59:
      case 0:
        switch (character2) {
          case 0:
          case 125:
            scanning = 0;
          case 59 + offset:
            if (ampersand == -1) characters2 = replace(characters2, /\f/g, "");
            if (property > 0 && strlen(characters2) - length2)
              append(property > 32 ? declaration(characters2 + ";", rule, parent, length2 - 1) : declaration(replace(characters2, " ", "") + ";", rule, parent, length2 - 2), declarations);
            break;
          case 59:
            characters2 += ";";
          default:
            append(reference = ruleset(characters2, root, parent, index, offset, rules, points, type, props = [], children = [], length2), rulesets);
            if (character2 === 123)
              if (offset === 0)
                parse(characters2, root, reference, reference, props, rulesets, length2, points, children);
              else
                switch (atrule === 99 && charat(characters2, 3) === 110 ? 100 : atrule) {
                  case 100:
                  case 108:
                  case 109:
                  case 115:
                    parse(value, reference, reference, rule && append(ruleset(value, reference, reference, 0, 0, rules, points, type, rules, props = [], length2), children), rules, children, length2, points, rule ? props : children);
                    break;
                  default:
                    parse(characters2, reference, reference, reference, [""], children, 0, points, children);
                }
        }
        index = offset = property = 0, variable = ampersand = 1, type = characters2 = "", length2 = pseudo;
        break;
      case 58:
        length2 = 1 + strlen(characters2), property = previous;
      default:
        if (variable < 1) {
          if (character2 == 123)
            --variable;
          else if (character2 == 125 && variable++ == 0 && prev() == 125)
            continue;
        }
        switch (characters2 += from(character2), character2 * variable) {
          case 38:
            ampersand = offset > 0 ? 1 : (characters2 += "\f", -1);
            break;
          case 44:
            points[index++] = (strlen(characters2) - 1) * ampersand, ampersand = 1;
            break;
          case 64:
            if (peek() === 45)
              characters2 += delimit(next());
            atrule = peek(), offset = length2 = strlen(type = characters2 += identifier(caret())), character2++;
            break;
          case 45:
            if (previous === 45 && strlen(characters2) == 2)
              variable = 0;
        }
    }
  return rulesets;
}
function ruleset(value, root, parent, index, offset, rules, points, type, props, children, length2) {
  var post = offset - 1;
  var rule = offset === 0 ? rules : [""];
  var size = sizeof(rule);
  for (var i = 0, j = 0, k = 0; i < index; ++i)
    for (var x = 0, y = substr(value, post + 1, post = abs$1(j = points[i])), z = value; x < size; ++x)
      if (z = trim(j > 0 ? rule[x] + " " + y : replace(y, /&\f/g, rule[x])))
        props[k++] = z;
  return node(value, root, parent, offset === 0 ? RULESET : type, props, children, length2);
}
function comment(value, root, parent) {
  return node(value, root, parent, COMMENT, from(char()), substr(value, 2, -2), 0);
}
function declaration(value, root, parent, length2) {
  return node(value, root, parent, DECLARATION, substr(value, 0, length2), substr(value, length2 + 1, -1), length2);
}
function serialize$1(children, callback) {
  var output = "";
  var length2 = sizeof(children);
  for (var i = 0; i < length2; i++)
    output += callback(children[i], i, children, callback) || "";
  return output;
}
function stringify(element, index, children, callback) {
  switch (element.type) {
    case LAYER:
      if (element.children.length) break;
    case IMPORT:
    case DECLARATION:
      return element.return = element.return || element.value;
    case COMMENT:
      return "";
    case KEYFRAMES:
      return element.return = element.value + "{" + serialize$1(element.children, callback) + "}";
    case RULESET:
      element.value = element.props.join(",");
  }
  return strlen(children = serialize$1(element.children, callback)) ? element.return = element.value + "{" + children + "}" : "";
}
function middleware(collection) {
  var length2 = sizeof(collection);
  return function(element, index, children, callback) {
    var output = "";
    for (var i = 0; i < length2; i++)
      output += collection[i](element, index, children, callback) || "";
    return output;
  };
}
function rulesheet(callback) {
  return function(element) {
    if (!element.root) {
      if (element = element.return)
        callback(element);
    }
  };
}
var identifierWithPointTracking = function identifierWithPointTracking2(begin, points, index) {
  var previous = 0;
  var character2 = 0;
  while (true) {
    previous = character2;
    character2 = peek();
    if (previous === 38 && character2 === 12) {
      points[index] = 1;
    }
    if (token(character2)) {
      break;
    }
    next();
  }
  return slice(begin, position);
};
var toRules = function toRules2(parsed, points) {
  var index = -1;
  var character2 = 44;
  do {
    switch (token(character2)) {
      case 0:
        if (character2 === 38 && peek() === 12) {
          points[index] = 1;
        }
        parsed[index] += identifierWithPointTracking(position - 1, points, index);
        break;
      case 2:
        parsed[index] += delimit(character2);
        break;
      case 4:
        if (character2 === 44) {
          parsed[++index] = peek() === 58 ? "&\f" : "";
          points[index] = parsed[index].length;
          break;
        }
      default:
        parsed[index] += from(character2);
    }
  } while (character2 = next());
  return parsed;
};
var getRules = function getRules2(value, points) {
  return dealloc(toRules(alloc(value), points));
};
var fixedElements = /* @__PURE__ */ new WeakMap();
var compat = function compat2(element) {
  if (element.type !== "rule" || !element.parent || // positive .length indicates that this rule contains pseudo
  // negative .length indicates that this rule has been already prefixed
  element.length < 1) {
    return;
  }
  var value = element.value;
  var parent = element.parent;
  var isImplicitRule = element.column === parent.column && element.line === parent.line;
  while (parent.type !== "rule") {
    parent = parent.parent;
    if (!parent) return;
  }
  if (element.props.length === 1 && value.charCodeAt(0) !== 58 && !fixedElements.get(parent)) {
    return;
  }
  if (isImplicitRule) {
    return;
  }
  fixedElements.set(element, true);
  var points = [];
  var rules = getRules(value, points);
  var parentRules = parent.props;
  for (var i = 0, k = 0; i < rules.length; i++) {
    for (var j = 0; j < parentRules.length; j++, k++) {
      element.props[k] = points[i] ? rules[i].replace(/&\f/g, parentRules[j]) : parentRules[j] + " " + rules[i];
    }
  }
};
var removeLabel = function removeLabel2(element) {
  if (element.type === "decl") {
    var value = element.value;
    if (
      // charcode for l
      value.charCodeAt(0) === 108 && // charcode for b
      value.charCodeAt(2) === 98
    ) {
      element["return"] = "";
      element.value = "";
    }
  }
};
function prefix(value, length2) {
  switch (hash(value, length2)) {
    case 5103:
      return WEBKIT + "print-" + value + value;
    case 5737:
    case 4201:
    case 3177:
    case 3433:
    case 1641:
    case 4457:
    case 2921:
    case 5572:
    case 6356:
    case 5844:
    case 3191:
    case 6645:
    case 3005:
    case 6391:
    case 5879:
    case 5623:
    case 6135:
    case 4599:
    case 4855:
    case 4215:
    case 6389:
    case 5109:
    case 5365:
    case 5621:
    case 3829:
      return WEBKIT + value + value;
    case 5349:
    case 4246:
    case 4810:
    case 6968:
    case 2756:
      return WEBKIT + value + MOZ + value + MS + value + value;
    case 6828:
    case 4268:
      return WEBKIT + value + MS + value + value;
    case 6165:
      return WEBKIT + value + MS + "flex-" + value + value;
    case 5187:
      return WEBKIT + value + replace(value, /(\w+).+(:[^]+)/, WEBKIT + "box-$1$2" + MS + "flex-$1$2") + value;
    case 5443:
      return WEBKIT + value + MS + "flex-item-" + replace(value, /flex-|-self/, "") + value;
    case 4675:
      return WEBKIT + value + MS + "flex-line-pack" + replace(value, /align-content|flex-|-self/, "") + value;
    case 5548:
      return WEBKIT + value + MS + replace(value, "shrink", "negative") + value;
    case 5292:
      return WEBKIT + value + MS + replace(value, "basis", "preferred-size") + value;
    case 6060:
      return WEBKIT + "box-" + replace(value, "-grow", "") + WEBKIT + value + MS + replace(value, "grow", "positive") + value;
    case 4554:
      return WEBKIT + replace(value, /([^-])(transform)/g, "$1" + WEBKIT + "$2") + value;
    case 6187:
      return replace(replace(replace(value, /(zoom-|grab)/, WEBKIT + "$1"), /(image-set)/, WEBKIT + "$1"), value, "") + value;
    case 5495:
    case 3959:
      return replace(value, /(image-set\([^]*)/, WEBKIT + "$1$`$1");
    case 4968:
      return replace(replace(value, /(.+:)(flex-)?(.*)/, WEBKIT + "box-pack:$3" + MS + "flex-pack:$3"), /s.+-b[^;]+/, "justify") + WEBKIT + value + value;
    case 4095:
    case 3583:
    case 4068:
    case 2532:
      return replace(value, /(.+)-inline(.+)/, WEBKIT + "$1$2") + value;
    case 8116:
    case 7059:
    case 5753:
    case 5535:
    case 5445:
    case 5701:
    case 4933:
    case 4677:
    case 5533:
    case 5789:
    case 5021:
    case 4765:
      if (strlen(value) - 1 - length2 > 6) switch (charat(value, length2 + 1)) {
        case 109:
          if (charat(value, length2 + 4) !== 45) break;
        case 102:
          return replace(value, /(.+:)(.+)-([^]+)/, "$1" + WEBKIT + "$2-$3$1" + MOZ + (charat(value, length2 + 3) == 108 ? "$3" : "$2-$3")) + value;
        case 115:
          return ~indexof(value, "stretch") ? prefix(replace(value, "stretch", "fill-available"), length2) + value : value;
      }
      break;
    case 4949:
      if (charat(value, length2 + 1) !== 115) break;
    case 6444:
      switch (charat(value, strlen(value) - 3 - (~indexof(value, "!important") && 10))) {
        case 107:
          return replace(value, ":", ":" + WEBKIT) + value;
        case 101:
          return replace(value, /(.+:)([^;!]+)(;|!.+)?/, "$1" + WEBKIT + (charat(value, 14) === 45 ? "inline-" : "") + "box$3$1" + WEBKIT + "$2$3$1" + MS + "$2box$3") + value;
      }
      break;
    case 5936:
      switch (charat(value, length2 + 11)) {
        case 114:
          return WEBKIT + value + MS + replace(value, /[svh]\w+-[tblr]{2}/, "tb") + value;
        case 108:
          return WEBKIT + value + MS + replace(value, /[svh]\w+-[tblr]{2}/, "tb-rl") + value;
        case 45:
          return WEBKIT + value + MS + replace(value, /[svh]\w+-[tblr]{2}/, "lr") + value;
      }
      return WEBKIT + value + MS + value + value;
  }
  return value;
}
var prefixer = function prefixer2(element, index, children, callback) {
  if (element.length > -1) {
    if (!element["return"]) switch (element.type) {
      case DECLARATION:
        element["return"] = prefix(element.value, element.length);
        break;
      case KEYFRAMES:
        return serialize$1([copy(element, {
          value: replace(element.value, "@", "@" + WEBKIT)
        })], callback);
      case RULESET:
        if (element.length) return combine(element.props, function(value) {
          switch (match(value, /(::plac\w+|:read-\w+)/)) {
            case ":read-only":
            case ":read-write":
              return serialize$1([copy(element, {
                props: [replace(value, /:(read-\w+)/, ":" + MOZ + "$1")]
              })], callback);
            case "::placeholder":
              return serialize$1([copy(element, {
                props: [replace(value, /:(plac\w+)/, ":" + WEBKIT + "input-$1")]
              }), copy(element, {
                props: [replace(value, /:(plac\w+)/, ":" + MOZ + "$1")]
              }), copy(element, {
                props: [replace(value, /:(plac\w+)/, MS + "input-$1")]
              })], callback);
          }
          return "";
        });
    }
  }
};
var defaultStylisPlugins = [prefixer];
var createCache = function createCache2(options) {
  var key = options.key;
  if (key === "css") {
    var ssrStyles = document.querySelectorAll("style[data-emotion]:not([data-s])");
    Array.prototype.forEach.call(ssrStyles, function(node2) {
      var dataEmotionAttribute = node2.getAttribute("data-emotion");
      if (dataEmotionAttribute.indexOf(" ") === -1) {
        return;
      }
      document.head.appendChild(node2);
      node2.setAttribute("data-s", "");
    });
  }
  var stylisPlugins = options.stylisPlugins || defaultStylisPlugins;
  var inserted = {};
  var container;
  var nodesToHydrate = [];
  {
    container = options.container || document.head;
    Array.prototype.forEach.call(
      // this means we will ignore elements which don't have a space in them which
      // means that the style elements we're looking at are only Emotion 11 server-rendered style elements
      document.querySelectorAll('style[data-emotion^="' + key + ' "]'),
      function(node2) {
        var attrib = node2.getAttribute("data-emotion").split(" ");
        for (var i = 1; i < attrib.length; i++) {
          inserted[attrib[i]] = true;
        }
        nodesToHydrate.push(node2);
      }
    );
  }
  var _insert;
  var omnipresentPlugins = [compat, removeLabel];
  {
    var currentSheet;
    var finalizingPlugins = [stringify, rulesheet(function(rule) {
      currentSheet.insert(rule);
    })];
    var serializer = middleware(omnipresentPlugins.concat(stylisPlugins, finalizingPlugins));
    var stylis = function stylis2(styles) {
      return serialize$1(compile(styles), serializer);
    };
    _insert = function insert(selector, serialized, sheet, shouldCache) {
      currentSheet = sheet;
      stylis(selector ? selector + "{" + serialized.styles + "}" : serialized.styles);
      if (shouldCache) {
        cache2.inserted[serialized.name] = true;
      }
    };
  }
  var cache2 = {
    key,
    sheet: new StyleSheet({
      key,
      container,
      nonce: options.nonce,
      speedy: options.speedy,
      prepend: options.prepend,
      insertionPoint: options.insertionPoint
    }),
    nonce: options.nonce,
    inserted,
    registered: {},
    insert: _insert
  };
  cache2.sheet.hydrate(nodesToHydrate);
  return cache2;
};
var reactIs$1 = { exports: {} };
var reactIs_production_min = {};
/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var hasRequiredReactIs_production_min;
function requireReactIs_production_min() {
  if (hasRequiredReactIs_production_min) return reactIs_production_min;
  hasRequiredReactIs_production_min = 1;
  var b = "function" === typeof Symbol && Symbol.for, c = b ? Symbol.for("react.element") : 60103, d = b ? Symbol.for("react.portal") : 60106, e = b ? Symbol.for("react.fragment") : 60107, f = b ? Symbol.for("react.strict_mode") : 60108, g = b ? Symbol.for("react.profiler") : 60114, h = b ? Symbol.for("react.provider") : 60109, k = b ? Symbol.for("react.context") : 60110, l = b ? Symbol.for("react.async_mode") : 60111, m = b ? Symbol.for("react.concurrent_mode") : 60111, n = b ? Symbol.for("react.forward_ref") : 60112, p = b ? Symbol.for("react.suspense") : 60113, q = b ? Symbol.for("react.suspense_list") : 60120, r = b ? Symbol.for("react.memo") : 60115, t = b ? Symbol.for("react.lazy") : 60116, v = b ? Symbol.for("react.block") : 60121, w = b ? Symbol.for("react.fundamental") : 60117, x = b ? Symbol.for("react.responder") : 60118, y = b ? Symbol.for("react.scope") : 60119;
  function z(a) {
    if ("object" === typeof a && null !== a) {
      var u = a.$$typeof;
      switch (u) {
        case c:
          switch (a = a.type, a) {
            case l:
            case m:
            case e:
            case g:
            case f:
            case p:
              return a;
            default:
              switch (a = a && a.$$typeof, a) {
                case k:
                case n:
                case t:
                case r:
                case h:
                  return a;
                default:
                  return u;
              }
          }
        case d:
          return u;
      }
    }
  }
  function A(a) {
    return z(a) === m;
  }
  reactIs_production_min.AsyncMode = l;
  reactIs_production_min.ConcurrentMode = m;
  reactIs_production_min.ContextConsumer = k;
  reactIs_production_min.ContextProvider = h;
  reactIs_production_min.Element = c;
  reactIs_production_min.ForwardRef = n;
  reactIs_production_min.Fragment = e;
  reactIs_production_min.Lazy = t;
  reactIs_production_min.Memo = r;
  reactIs_production_min.Portal = d;
  reactIs_production_min.Profiler = g;
  reactIs_production_min.StrictMode = f;
  reactIs_production_min.Suspense = p;
  reactIs_production_min.isAsyncMode = function(a) {
    return A(a) || z(a) === l;
  };
  reactIs_production_min.isConcurrentMode = A;
  reactIs_production_min.isContextConsumer = function(a) {
    return z(a) === k;
  };
  reactIs_production_min.isContextProvider = function(a) {
    return z(a) === h;
  };
  reactIs_production_min.isElement = function(a) {
    return "object" === typeof a && null !== a && a.$$typeof === c;
  };
  reactIs_production_min.isForwardRef = function(a) {
    return z(a) === n;
  };
  reactIs_production_min.isFragment = function(a) {
    return z(a) === e;
  };
  reactIs_production_min.isLazy = function(a) {
    return z(a) === t;
  };
  reactIs_production_min.isMemo = function(a) {
    return z(a) === r;
  };
  reactIs_production_min.isPortal = function(a) {
    return z(a) === d;
  };
  reactIs_production_min.isProfiler = function(a) {
    return z(a) === g;
  };
  reactIs_production_min.isStrictMode = function(a) {
    return z(a) === f;
  };
  reactIs_production_min.isSuspense = function(a) {
    return z(a) === p;
  };
  reactIs_production_min.isValidElementType = function(a) {
    return "string" === typeof a || "function" === typeof a || a === e || a === m || a === g || a === f || a === p || a === q || "object" === typeof a && null !== a && (a.$$typeof === t || a.$$typeof === r || a.$$typeof === h || a.$$typeof === k || a.$$typeof === n || a.$$typeof === w || a.$$typeof === x || a.$$typeof === y || a.$$typeof === v);
  };
  reactIs_production_min.typeOf = z;
  return reactIs_production_min;
}
var reactIs_development = {};
/** @license React v16.13.1
 * react-is.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var hasRequiredReactIs_development;
function requireReactIs_development() {
  if (hasRequiredReactIs_development) return reactIs_development;
  hasRequiredReactIs_development = 1;
  if (process.env.NODE_ENV !== "production") {
    (function() {
      var hasSymbol = typeof Symbol === "function" && Symbol.for;
      var REACT_ELEMENT_TYPE = hasSymbol ? Symbol.for("react.element") : 60103;
      var REACT_PORTAL_TYPE = hasSymbol ? Symbol.for("react.portal") : 60106;
      var REACT_FRAGMENT_TYPE = hasSymbol ? Symbol.for("react.fragment") : 60107;
      var REACT_STRICT_MODE_TYPE = hasSymbol ? Symbol.for("react.strict_mode") : 60108;
      var REACT_PROFILER_TYPE = hasSymbol ? Symbol.for("react.profiler") : 60114;
      var REACT_PROVIDER_TYPE = hasSymbol ? Symbol.for("react.provider") : 60109;
      var REACT_CONTEXT_TYPE = hasSymbol ? Symbol.for("react.context") : 60110;
      var REACT_ASYNC_MODE_TYPE = hasSymbol ? Symbol.for("react.async_mode") : 60111;
      var REACT_CONCURRENT_MODE_TYPE = hasSymbol ? Symbol.for("react.concurrent_mode") : 60111;
      var REACT_FORWARD_REF_TYPE = hasSymbol ? Symbol.for("react.forward_ref") : 60112;
      var REACT_SUSPENSE_TYPE = hasSymbol ? Symbol.for("react.suspense") : 60113;
      var REACT_SUSPENSE_LIST_TYPE = hasSymbol ? Symbol.for("react.suspense_list") : 60120;
      var REACT_MEMO_TYPE = hasSymbol ? Symbol.for("react.memo") : 60115;
      var REACT_LAZY_TYPE2 = hasSymbol ? Symbol.for("react.lazy") : 60116;
      var REACT_BLOCK_TYPE = hasSymbol ? Symbol.for("react.block") : 60121;
      var REACT_FUNDAMENTAL_TYPE = hasSymbol ? Symbol.for("react.fundamental") : 60117;
      var REACT_RESPONDER_TYPE = hasSymbol ? Symbol.for("react.responder") : 60118;
      var REACT_SCOPE_TYPE = hasSymbol ? Symbol.for("react.scope") : 60119;
      function isValidElementType(type) {
        return typeof type === "string" || typeof type === "function" || // Note: its typeof might be other than 'symbol' or 'number' if it's a polyfill.
        type === REACT_FRAGMENT_TYPE || type === REACT_CONCURRENT_MODE_TYPE || type === REACT_PROFILER_TYPE || type === REACT_STRICT_MODE_TYPE || type === REACT_SUSPENSE_TYPE || type === REACT_SUSPENSE_LIST_TYPE || typeof type === "object" && type !== null && (type.$$typeof === REACT_LAZY_TYPE2 || type.$$typeof === REACT_MEMO_TYPE || type.$$typeof === REACT_PROVIDER_TYPE || type.$$typeof === REACT_CONTEXT_TYPE || type.$$typeof === REACT_FORWARD_REF_TYPE || type.$$typeof === REACT_FUNDAMENTAL_TYPE || type.$$typeof === REACT_RESPONDER_TYPE || type.$$typeof === REACT_SCOPE_TYPE || type.$$typeof === REACT_BLOCK_TYPE);
      }
      function typeOf(object) {
        if (typeof object === "object" && object !== null) {
          var $$typeof = object.$$typeof;
          switch ($$typeof) {
            case REACT_ELEMENT_TYPE:
              var type = object.type;
              switch (type) {
                case REACT_ASYNC_MODE_TYPE:
                case REACT_CONCURRENT_MODE_TYPE:
                case REACT_FRAGMENT_TYPE:
                case REACT_PROFILER_TYPE:
                case REACT_STRICT_MODE_TYPE:
                case REACT_SUSPENSE_TYPE:
                  return type;
                default:
                  var $$typeofType = type && type.$$typeof;
                  switch ($$typeofType) {
                    case REACT_CONTEXT_TYPE:
                    case REACT_FORWARD_REF_TYPE:
                    case REACT_LAZY_TYPE2:
                    case REACT_MEMO_TYPE:
                    case REACT_PROVIDER_TYPE:
                      return $$typeofType;
                    default:
                      return $$typeof;
                  }
              }
            case REACT_PORTAL_TYPE:
              return $$typeof;
          }
        }
        return void 0;
      }
      var AsyncMode = REACT_ASYNC_MODE_TYPE;
      var ConcurrentMode = REACT_CONCURRENT_MODE_TYPE;
      var ContextConsumer = REACT_CONTEXT_TYPE;
      var ContextProvider = REACT_PROVIDER_TYPE;
      var Element = REACT_ELEMENT_TYPE;
      var ForwardRef = REACT_FORWARD_REF_TYPE;
      var Fragment2 = REACT_FRAGMENT_TYPE;
      var Lazy = REACT_LAZY_TYPE2;
      var Memo = REACT_MEMO_TYPE;
      var Portal = REACT_PORTAL_TYPE;
      var Profiler = REACT_PROFILER_TYPE;
      var StrictMode = REACT_STRICT_MODE_TYPE;
      var Suspense = REACT_SUSPENSE_TYPE;
      var hasWarnedAboutDeprecatedIsAsyncMode = false;
      function isAsyncMode(object) {
        {
          if (!hasWarnedAboutDeprecatedIsAsyncMode) {
            hasWarnedAboutDeprecatedIsAsyncMode = true;
            console["warn"]("The ReactIs.isAsyncMode() alias has been deprecated, and will be removed in React 17+. Update your code to use ReactIs.isConcurrentMode() instead. It has the exact same API.");
          }
        }
        return isConcurrentMode(object) || typeOf(object) === REACT_ASYNC_MODE_TYPE;
      }
      function isConcurrentMode(object) {
        return typeOf(object) === REACT_CONCURRENT_MODE_TYPE;
      }
      function isContextConsumer(object) {
        return typeOf(object) === REACT_CONTEXT_TYPE;
      }
      function isContextProvider(object) {
        return typeOf(object) === REACT_PROVIDER_TYPE;
      }
      function isElement(object) {
        return typeof object === "object" && object !== null && object.$$typeof === REACT_ELEMENT_TYPE;
      }
      function isForwardRef(object) {
        return typeOf(object) === REACT_FORWARD_REF_TYPE;
      }
      function isFragment(object) {
        return typeOf(object) === REACT_FRAGMENT_TYPE;
      }
      function isLazy(object) {
        return typeOf(object) === REACT_LAZY_TYPE2;
      }
      function isMemo(object) {
        return typeOf(object) === REACT_MEMO_TYPE;
      }
      function isPortal(object) {
        return typeOf(object) === REACT_PORTAL_TYPE;
      }
      function isProfiler(object) {
        return typeOf(object) === REACT_PROFILER_TYPE;
      }
      function isStrictMode(object) {
        return typeOf(object) === REACT_STRICT_MODE_TYPE;
      }
      function isSuspense(object) {
        return typeOf(object) === REACT_SUSPENSE_TYPE;
      }
      reactIs_development.AsyncMode = AsyncMode;
      reactIs_development.ConcurrentMode = ConcurrentMode;
      reactIs_development.ContextConsumer = ContextConsumer;
      reactIs_development.ContextProvider = ContextProvider;
      reactIs_development.Element = Element;
      reactIs_development.ForwardRef = ForwardRef;
      reactIs_development.Fragment = Fragment2;
      reactIs_development.Lazy = Lazy;
      reactIs_development.Memo = Memo;
      reactIs_development.Portal = Portal;
      reactIs_development.Profiler = Profiler;
      reactIs_development.StrictMode = StrictMode;
      reactIs_development.Suspense = Suspense;
      reactIs_development.isAsyncMode = isAsyncMode;
      reactIs_development.isConcurrentMode = isConcurrentMode;
      reactIs_development.isContextConsumer = isContextConsumer;
      reactIs_development.isContextProvider = isContextProvider;
      reactIs_development.isElement = isElement;
      reactIs_development.isForwardRef = isForwardRef;
      reactIs_development.isFragment = isFragment;
      reactIs_development.isLazy = isLazy;
      reactIs_development.isMemo = isMemo;
      reactIs_development.isPortal = isPortal;
      reactIs_development.isProfiler = isProfiler;
      reactIs_development.isStrictMode = isStrictMode;
      reactIs_development.isSuspense = isSuspense;
      reactIs_development.isValidElementType = isValidElementType;
      reactIs_development.typeOf = typeOf;
    })();
  }
  return reactIs_development;
}
if (process.env.NODE_ENV === "production") {
  reactIs$1.exports = requireReactIs_production_min();
} else {
  reactIs$1.exports = requireReactIs_development();
}
var reactIsExports = reactIs$1.exports;
var reactIs = reactIsExports;
var FORWARD_REF_STATICS = {
  "$$typeof": true,
  render: true,
  defaultProps: true,
  displayName: true,
  propTypes: true
};
var MEMO_STATICS = {
  "$$typeof": true,
  compare: true,
  defaultProps: true,
  displayName: true,
  propTypes: true,
  type: true
};
var TYPE_STATICS = {};
TYPE_STATICS[reactIs.ForwardRef] = FORWARD_REF_STATICS;
TYPE_STATICS[reactIs.Memo] = MEMO_STATICS;
var isBrowser$1 = true;
function getRegisteredStyles(registered, registeredStyles, classNames) {
  var rawClassName = "";
  classNames.split(" ").forEach(function(className) {
    if (registered[className] !== void 0) {
      registeredStyles.push(registered[className] + ";");
    } else if (className) {
      rawClassName += className + " ";
    }
  });
  return rawClassName;
}
var registerStyles = function registerStyles2(cache2, serialized, isStringTag) {
  var className = cache2.key + "-" + serialized.name;
  if (
    // we only need to add the styles to the registered cache if the
    // class name could be used further down
    // the tree but if it's a string tag, we know it won't
    // so we don't have to add it to registered cache.
    // this improves memory usage since we can avoid storing the whole style string
    (isStringTag === false || // we need to always store it if we're in compat mode and
    // in node since emotion-server relies on whether a style is in
    // the registered cache to know whether a style is global or not
    // also, note that this check will be dead code eliminated in the browser
    isBrowser$1 === false) && cache2.registered[className] === void 0
  ) {
    cache2.registered[className] = serialized.styles;
  }
};
var insertStyles = function insertStyles2(cache2, serialized, isStringTag) {
  registerStyles(cache2, serialized, isStringTag);
  var className = cache2.key + "-" + serialized.name;
  if (cache2.inserted[serialized.name] === void 0) {
    var current = serialized;
    do {
      cache2.insert(serialized === current ? "." + className : "", current, cache2.sheet, true);
      current = current.next;
    } while (current !== void 0);
  }
};
function murmur2(str) {
  var h = 0;
  var k, i = 0, len = str.length;
  for (; len >= 4; ++i, len -= 4) {
    k = str.charCodeAt(i) & 255 | (str.charCodeAt(++i) & 255) << 8 | (str.charCodeAt(++i) & 255) << 16 | (str.charCodeAt(++i) & 255) << 24;
    k = /* Math.imul(k, m): */
    (k & 65535) * 1540483477 + ((k >>> 16) * 59797 << 16);
    k ^= /* k >>> r: */
    k >>> 24;
    h = /* Math.imul(k, m): */
    (k & 65535) * 1540483477 + ((k >>> 16) * 59797 << 16) ^ /* Math.imul(h, m): */
    (h & 65535) * 1540483477 + ((h >>> 16) * 59797 << 16);
  }
  switch (len) {
    case 3:
      h ^= (str.charCodeAt(i + 2) & 255) << 16;
    case 2:
      h ^= (str.charCodeAt(i + 1) & 255) << 8;
    case 1:
      h ^= str.charCodeAt(i) & 255;
      h = /* Math.imul(h, m): */
      (h & 65535) * 1540483477 + ((h >>> 16) * 59797 << 16);
  }
  h ^= h >>> 13;
  h = /* Math.imul(h, m): */
  (h & 65535) * 1540483477 + ((h >>> 16) * 59797 << 16);
  return ((h ^ h >>> 15) >>> 0).toString(36);
}
var unitlessKeys = {
  animationIterationCount: 1,
  aspectRatio: 1,
  borderImageOutset: 1,
  borderImageSlice: 1,
  borderImageWidth: 1,
  boxFlex: 1,
  boxFlexGroup: 1,
  boxOrdinalGroup: 1,
  columnCount: 1,
  columns: 1,
  flex: 1,
  flexGrow: 1,
  flexPositive: 1,
  flexShrink: 1,
  flexNegative: 1,
  flexOrder: 1,
  gridRow: 1,
  gridRowEnd: 1,
  gridRowSpan: 1,
  gridRowStart: 1,
  gridColumn: 1,
  gridColumnEnd: 1,
  gridColumnSpan: 1,
  gridColumnStart: 1,
  msGridRow: 1,
  msGridRowSpan: 1,
  msGridColumn: 1,
  msGridColumnSpan: 1,
  fontWeight: 1,
  lineHeight: 1,
  opacity: 1,
  order: 1,
  orphans: 1,
  scale: 1,
  tabSize: 1,
  widows: 1,
  zIndex: 1,
  zoom: 1,
  WebkitLineClamp: 1,
  // SVG-related properties
  fillOpacity: 1,
  floodOpacity: 1,
  stopOpacity: 1,
  strokeDasharray: 1,
  strokeDashoffset: 1,
  strokeMiterlimit: 1,
  strokeOpacity: 1,
  strokeWidth: 1
};
var hyphenateRegex = /[A-Z]|^ms/g;
var animationRegex = /_EMO_([^_]+?)_([^]*?)_EMO_/g;
var isCustomProperty = function isCustomProperty2(property) {
  return property.charCodeAt(1) === 45;
};
var isProcessableValue = function isProcessableValue2(value) {
  return value != null && typeof value !== "boolean";
};
var processStyleName = /* @__PURE__ */ memoize(function(styleName) {
  return isCustomProperty(styleName) ? styleName : styleName.replace(hyphenateRegex, "-$&").toLowerCase();
});
var processStyleValue = function processStyleValue2(key, value) {
  switch (key) {
    case "animation":
    case "animationName": {
      if (typeof value === "string") {
        return value.replace(animationRegex, function(match2, p1, p2) {
          cursor$1 = {
            name: p1,
            styles: p2,
            next: cursor$1
          };
          return p1;
        });
      }
    }
  }
  if (unitlessKeys[key] !== 1 && !isCustomProperty(key) && typeof value === "number" && value !== 0) {
    return value + "px";
  }
  return value;
};
function handleInterpolation(mergedProps, registered, interpolation) {
  if (interpolation == null) {
    return "";
  }
  var componentSelector = interpolation;
  if (componentSelector.__emotion_styles !== void 0) {
    return componentSelector;
  }
  switch (typeof interpolation) {
    case "boolean": {
      return "";
    }
    case "object": {
      var keyframes2 = interpolation;
      if (keyframes2.anim === 1) {
        cursor$1 = {
          name: keyframes2.name,
          styles: keyframes2.styles,
          next: cursor$1
        };
        return keyframes2.name;
      }
      var serializedStyles = interpolation;
      if (serializedStyles.styles !== void 0) {
        var next2 = serializedStyles.next;
        if (next2 !== void 0) {
          while (next2 !== void 0) {
            cursor$1 = {
              name: next2.name,
              styles: next2.styles,
              next: cursor$1
            };
            next2 = next2.next;
          }
        }
        var styles = serializedStyles.styles + ";";
        return styles;
      }
      return createStringFromObject(mergedProps, registered, interpolation);
    }
    case "function": {
      if (mergedProps !== void 0) {
        var previousCursor = cursor$1;
        var result = interpolation(mergedProps);
        cursor$1 = previousCursor;
        return handleInterpolation(mergedProps, registered, result);
      }
      break;
    }
  }
  var asString = interpolation;
  if (registered == null) {
    return asString;
  }
  var cached = registered[asString];
  return cached !== void 0 ? cached : asString;
}
function createStringFromObject(mergedProps, registered, obj) {
  var string = "";
  if (Array.isArray(obj)) {
    for (var i = 0; i < obj.length; i++) {
      string += handleInterpolation(mergedProps, registered, obj[i]) + ";";
    }
  } else {
    for (var key in obj) {
      var value = obj[key];
      if (typeof value !== "object") {
        var asString = value;
        if (registered != null && registered[asString] !== void 0) {
          string += key + "{" + registered[asString] + "}";
        } else if (isProcessableValue(asString)) {
          string += processStyleName(key) + ":" + processStyleValue(key, asString) + ";";
        }
      } else {
        if (Array.isArray(value) && typeof value[0] === "string" && (registered == null || registered[value[0]] === void 0)) {
          for (var _i2 = 0; _i2 < value.length; _i2++) {
            if (isProcessableValue(value[_i2])) {
              string += processStyleName(key) + ":" + processStyleValue(key, value[_i2]) + ";";
            }
          }
        } else {
          var interpolated = handleInterpolation(mergedProps, registered, value);
          switch (key) {
            case "animation":
            case "animationName": {
              string += processStyleName(key) + ":" + interpolated + ";";
              break;
            }
            default: {
              string += key + "{" + interpolated + "}";
            }
          }
        }
      }
    }
  }
  return string;
}
var labelPattern = /label:\s*([^\s;{]+)\s*(;|$)/g;
var cursor$1;
function serializeStyles(args, registered, mergedProps) {
  if (args.length === 1 && typeof args[0] === "object" && args[0] !== null && args[0].styles !== void 0) {
    return args[0];
  }
  var stringMode = true;
  var styles = "";
  cursor$1 = void 0;
  var strings = args[0];
  if (strings == null || strings.raw === void 0) {
    stringMode = false;
    styles += handleInterpolation(mergedProps, registered, strings);
  } else {
    var asTemplateStringsArr = strings;
    styles += asTemplateStringsArr[0];
  }
  for (var i = 1; i < args.length; i++) {
    styles += handleInterpolation(mergedProps, registered, args[i]);
    if (stringMode) {
      var templateStringsArr = strings;
      styles += templateStringsArr[i];
    }
  }
  labelPattern.lastIndex = 0;
  var identifierName = "";
  var match2;
  while ((match2 = labelPattern.exec(styles)) !== null) {
    identifierName += "-" + match2[1];
  }
  var name = murmur2(styles) + identifierName;
  return {
    name,
    styles,
    next: cursor$1
  };
}
var syncFallback = function syncFallback2(create) {
  return create();
};
var useInsertionEffect = React["useInsertionEffect"] ? React["useInsertionEffect"] : false;
var useInsertionEffectAlwaysWithSyncFallback = useInsertionEffect || syncFallback;
var useInsertionEffectWithLayoutFallback = useInsertionEffect || React.useLayoutEffect;
var EmotionCacheContext = /* @__PURE__ */ React.createContext(
  // we're doing this to avoid preconstruct's dead code elimination in this one case
  // because this module is primarily intended for the browser and node
  // but it's also required in react native and similar environments sometimes
  // and we could have a special build just for that
  // but this is much easier and the native packages
  // might use a different theme context in the future anyway
  typeof HTMLElement !== "undefined" ? /* @__PURE__ */ createCache({
    key: "css"
  }) : null
);
EmotionCacheContext.Provider;
var withEmotionCache = function withEmotionCache2(func) {
  return /* @__PURE__ */ forwardRef(function(props, ref) {
    var cache2 = useContext(EmotionCacheContext);
    return func(props, cache2, ref);
  });
};
var ThemeContext = /* @__PURE__ */ React.createContext({});
var hasOwn = {}.hasOwnProperty;
var typePropName = "__EMOTION_TYPE_PLEASE_DO_NOT_USE__";
var createEmotionProps = function createEmotionProps2(type, props) {
  var newProps = {};
  for (var _key in props) {
    if (hasOwn.call(props, _key)) {
      newProps[_key] = props[_key];
    }
  }
  newProps[typePropName] = type;
  return newProps;
};
var Insertion$1 = function Insertion(_ref) {
  var cache2 = _ref.cache, serialized = _ref.serialized, isStringTag = _ref.isStringTag;
  registerStyles(cache2, serialized, isStringTag);
  useInsertionEffectAlwaysWithSyncFallback(function() {
    return insertStyles(cache2, serialized, isStringTag);
  });
  return null;
};
var Emotion = /* @__PURE__ */ withEmotionCache(function(props, cache2, ref) {
  var cssProp = props.css;
  if (typeof cssProp === "string" && cache2.registered[cssProp] !== void 0) {
    cssProp = cache2.registered[cssProp];
  }
  var WrappedComponent = props[typePropName];
  var registeredStyles = [cssProp];
  var className = "";
  if (typeof props.className === "string") {
    className = getRegisteredStyles(cache2.registered, registeredStyles, props.className);
  } else if (props.className != null) {
    className = props.className + " ";
  }
  var serialized = serializeStyles(registeredStyles, void 0, React.useContext(ThemeContext));
  className += cache2.key + "-" + serialized.name;
  var newProps = {};
  for (var _key2 in props) {
    if (hasOwn.call(props, _key2) && _key2 !== "css" && _key2 !== typePropName && true) {
      newProps[_key2] = props[_key2];
    }
  }
  newProps.className = className;
  if (ref) {
    newProps.ref = ref;
  }
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Insertion$1, {
    cache: cache2,
    serialized,
    isStringTag: typeof WrappedComponent === "string"
  }), /* @__PURE__ */ React.createElement(WrappedComponent, newProps));
});
var Emotion$1 = Emotion;
var jsx = function jsx2(type, props) {
  var args = arguments;
  if (props == null || !hasOwn.call(props, "css")) {
    return React.createElement.apply(void 0, args);
  }
  var argsLength = args.length;
  var createElementArgArray = new Array(argsLength);
  createElementArgArray[0] = Emotion$1;
  createElementArgArray[1] = createEmotionProps(type, props);
  for (var i = 2; i < argsLength; i++) {
    createElementArgArray[i] = args[i];
  }
  return React.createElement.apply(null, createElementArgArray);
};
(function(_jsx) {
  var JSX;
  /* @__PURE__ */ (function(_JSX) {
  })(JSX || (JSX = _jsx.JSX || (_jsx.JSX = {})));
})(jsx || (jsx = {}));
var Global = /* @__PURE__ */ withEmotionCache(function(props, cache2) {
  var styles = props.styles;
  var serialized = serializeStyles([styles], void 0, React.useContext(ThemeContext));
  var sheetRef = React.useRef();
  useInsertionEffectWithLayoutFallback(function() {
    var key = cache2.key + "-global";
    var sheet = new cache2.sheet.constructor({
      key,
      nonce: cache2.sheet.nonce,
      container: cache2.sheet.container,
      speedy: cache2.sheet.isSpeedy
    });
    var rehydrating = false;
    var node2 = document.querySelector('style[data-emotion="' + key + " " + serialized.name + '"]');
    if (cache2.sheet.tags.length) {
      sheet.before = cache2.sheet.tags[0];
    }
    if (node2 !== null) {
      rehydrating = true;
      node2.setAttribute("data-emotion", key);
      sheet.hydrate([node2]);
    }
    sheetRef.current = [sheet, rehydrating];
    return function() {
      sheet.flush();
    };
  }, [cache2]);
  useInsertionEffectWithLayoutFallback(function() {
    var sheetRefCurrent = sheetRef.current;
    var sheet = sheetRefCurrent[0], rehydrating = sheetRefCurrent[1];
    if (rehydrating) {
      sheetRefCurrent[1] = false;
      return;
    }
    if (serialized.next !== void 0) {
      insertStyles(cache2, serialized.next, true);
    }
    if (sheet.tags.length) {
      var element = sheet.tags[sheet.tags.length - 1].nextElementSibling;
      sheet.before = element;
      sheet.flush();
    }
    cache2.insert("", serialized, sheet, false);
  }, [cache2, serialized.name]);
  return null;
});
function callAll$1(...fns) {
  return function mergedFn(...args) {
    fns.forEach((fn) => fn == null ? void 0 : fn(...args));
  };
}
const clsx$1 = (...args) => args.map((str) => {
  var _a2;
  return (_a2 = str == null ? void 0 : str.trim) == null ? void 0 : _a2.call(str);
}).filter(Boolean).join(" ");
const eventRegex = /^on[A-Z]/;
function mergeProps$1(...args) {
  let result = {};
  for (let props of args) {
    for (let key in result) {
      if (eventRegex.test(key) && typeof result[key] === "function" && typeof props[key] === "function") {
        result[key] = callAll$1(result[key], props[key]);
        continue;
      }
      if (key === "className" || key === "class") {
        result[key] = clsx$1(result[key], props[key]);
        continue;
      }
      if (key === "style") {
        result[key] = Object.assign({}, result[key] ?? {}, props[key] ?? {});
        continue;
      }
      result[key] = props[key] !== void 0 ? props[key] : result[key];
    }
    for (let key in props) {
      if (result[key] === void 0) {
        result[key] = props[key];
      }
    }
  }
  return result;
}
const majorVersion = parseInt(React.version.split(".")[0], 10);
const shouldReturnCleanup = majorVersion >= 19;
function assignRef(ref, value) {
  if (ref == null) return;
  if (typeof ref === "function") {
    return ref(value);
  }
  try {
    ref.current = value;
  } catch (error) {
    throw new Error(`Cannot assign value '${value}' to ref '${ref}'`);
  }
}
function mergeRefs(...refs) {
  const availableRefs = refs.filter((ref) => ref != null);
  if (shouldReturnCleanup) {
    const cleanupMap = /* @__PURE__ */ new Map();
    return (node2) => {
      availableRefs.forEach((ref) => {
        const cleanup = assignRef(ref, node2);
        if (cleanup) {
          cleanupMap.set(ref, cleanup);
        }
      });
      return () => {
        availableRefs.forEach((ref) => {
          const cleanup = cleanupMap.get(ref);
          if (cleanup && typeof cleanup === "function") {
            cleanup();
          } else {
            assignRef(ref, null);
          }
        });
        cleanupMap.clear();
      };
    };
  } else {
    return (node2) => {
      availableRefs.forEach((ref) => {
        assignRef(ref, node2);
      });
    };
  }
}
function compact$1(object) {
  const clone2 = Object.assign({}, object);
  for (let key in clone2) {
    if (clone2[key] === void 0) delete clone2[key];
  }
  return clone2;
}
const isObject$1 = (v) => v != null && typeof v === "object" && !Array.isArray(v);
const isString$1 = (v) => typeof v === "string";
const isFunction$1 = (v) => typeof v === "function";
const cx = (...classNames) => {
  const classes = [];
  for (let i = 0; i < classNames.length; i++) {
    const className = classNames[i];
    if (!isString$1(className)) continue;
    const trimmed = className.trim();
    if (trimmed) classes.push(trimmed);
  }
  return classes.join(" ");
};
function interopDefault(mod) {
  return mod.default || mod;
}
function getElementRef(el) {
  var _a2;
  const version = React.version;
  if (!isString$1(version)) return el == null ? void 0 : el.ref;
  if (version.startsWith("18.")) return el == null ? void 0 : el.ref;
  return (_a2 = el == null ? void 0 : el.props) == null ? void 0 : _a2.ref;
}
const uniq = (...items) => {
  const set = items.reduce((acc, curr) => {
    if (curr != null) curr.forEach((item) => acc.add(item));
    return acc;
  }, /* @__PURE__ */ new Set([]));
  return Array.from(set);
};
function getErrorMessage$1(hook, provider) {
  return `${hook} returned \`undefined\`. Seems you forgot to wrap component within ${provider}`;
}
function createContext(options = {}) {
  const {
    name,
    strict = true,
    hookName = "useContext",
    providerName = "Provider",
    errorMessage,
    defaultValue
  } = options;
  const Context = createContext$2(defaultValue);
  Context.displayName = name;
  function useContext$1() {
    var _a2;
    const context = useContext(Context);
    if (!context && strict) {
      const error = new Error(
        errorMessage ?? getErrorMessage$1(hookName, providerName)
      );
      error.name = "ContextError";
      (_a2 = Error.captureStackTrace) == null ? void 0 : _a2.call(Error, error, useContext$1);
      throw error;
    }
    return context;
  }
  return [Context.Provider, useContext$1, Context];
}
const [ChakraContextProvider, useChakraContext] = createContext({
  name: "ChakraContext",
  strict: true,
  providerName: "<ChakraProvider />"
});
function ChakraProvider(props) {
  const { value: sys, children } = props;
  return /* @__PURE__ */ jsxs(ChakraContextProvider, { value: sys, children: [
    !sys._config.disableLayers && /* @__PURE__ */ jsx$1(Global, { styles: sys.layers.atRule }),
    /* @__PURE__ */ jsx$1(Global, { styles: sys._global }),
    children
  ] });
}
const splitPropFn = (props, predicate) => {
  const rest = {};
  const result = {};
  const allKeys = Object.keys(props);
  for (const key of allKeys) {
    if (predicate(key)) {
      result[key] = props[key];
    } else {
      rest[key] = props[key];
    }
  }
  return [result, rest];
};
const splitProps = (props, keys) => {
  const predicate = isFunction$1(keys) ? keys : (key) => keys.includes(key);
  return splitPropFn(props, predicate);
};
const htmlProps = /* @__PURE__ */ new Set([
  "htmlWidth",
  "htmlHeight",
  "htmlSize",
  "htmlTranslate"
]);
function isHtmlProp(prop) {
  return typeof prop === "string" && htmlProps.has(prop);
}
function useResolvedProps(inProps, cvaRecipe, shouldForwardProps) {
  const { css: css2, isValidProperty } = useChakraContext();
  const { children, ...props } = inProps;
  const result = useMemo(() => {
    const [forwardedProps, restProps_B] = splitProps(
      props,
      (key) => shouldForwardProps(key, cvaRecipe.variantKeys)
    );
    const [variantProps, restProps_C] = splitProps(
      restProps_B,
      cvaRecipe.variantKeys
    );
    const [styleProps, elementProps] = splitProps(restProps_C, isValidProperty);
    return {
      forwardedProps,
      variantProps,
      styleProps,
      elementProps
    };
  }, [cvaRecipe.variantKeys, shouldForwardProps, props, isValidProperty]);
  const { css: cssStyles, ...propStyles } = result.styleProps;
  const cvaStyles = useMemo(() => {
    const variantProps = { ...result.variantProps };
    const hasColorPalette = cvaRecipe.variantKeys.includes("colorPalette");
    const hasOrientation = cvaRecipe.variantKeys.includes("orientation");
    if (!hasColorPalette) {
      variantProps.colorPalette = props.colorPalette;
    }
    if (!hasOrientation) {
      variantProps.orientation = props.orientation;
    }
    return cvaRecipe(variantProps);
  }, [cvaRecipe, result.variantProps, props.colorPalette, props.orientation]);
  const styles = useMemo(() => {
    return css2(cvaStyles, ...toArray$1(cssStyles), propStyles);
  }, [css2, cvaStyles, cssStyles, propStyles]);
  return {
    styles,
    props: {
      ...result.forwardedProps,
      ...result.elementProps,
      children
    }
  };
}
const toArray$1 = (val) => {
  const res = Array.isArray(val) ? val : [val];
  return res.filter(Boolean).flat();
};
const isPropValid = interopDefault(isPropValid$1);
const testOmitPropsOnStringTag = isPropValid;
const testOmitPropsOnComponent = (key) => key !== "theme";
const composeShouldForwardProps = (tag, options, isReal) => {
  let shouldForwardProp;
  if (options) {
    const optionsShouldForwardProp = options.shouldForwardProp;
    shouldForwardProp = tag.__emotion_forwardProp && optionsShouldForwardProp ? (propName) => tag.__emotion_forwardProp(propName) && optionsShouldForwardProp(propName) : optionsShouldForwardProp;
  }
  if (typeof shouldForwardProp !== "function" && isReal) {
    shouldForwardProp = tag.__emotion_forwardProp;
  }
  return shouldForwardProp;
};
let isBrowser = typeof document !== "undefined";
const Insertion2 = ({ cache: cache2, serialized, isStringTag }) => {
  registerStyles(cache2, serialized, isStringTag);
  const rules = useInsertionEffectAlwaysWithSyncFallback(
    () => insertStyles(cache2, serialized, isStringTag)
  );
  if (!isBrowser && rules !== void 0) {
    let serializedNames = serialized.name;
    let next2 = serialized.next;
    while (next2 !== void 0) {
      serializedNames = cx(serializedNames, next2.name);
      next2 = next2.next;
    }
    return /* @__PURE__ */ jsx$1(
      "style",
      {
        ...{
          [`data-emotion`]: cx(cache2.key, serializedNames),
          dangerouslySetInnerHTML: { __html: rules },
          nonce: cache2.sheet.nonce
        }
      }
    );
  }
  return null;
};
const exceptionPropMap = {
  path: ["d"],
  text: ["x", "y"],
  circle: ["cx", "cy", "r"],
  rect: ["width", "height", "x", "y", "rx", "ry"],
  ellipse: ["cx", "cy", "rx", "ry"],
  g: ["transform"],
  stop: ["offset", "stopOpacity"]
};
const hasProp$1 = (obj, prop) => {
  return Object.prototype.hasOwnProperty.call(obj, prop);
};
const createStyled = (tag, configOrCva = {}, options = {}) => {
  if (process.env.NODE_ENV !== "production") {
    if (tag === void 0) {
      throw new Error(
        "You are trying to create a styled element with an undefined component.\nYou may have forgotten to import it."
      );
    }
  }
  if (hasProp$1(exceptionPropMap, tag)) {
    options.forwardProps || (options.forwardProps = []);
    const props = exceptionPropMap[tag];
    options.forwardProps = uniq([...options.forwardProps, ...props]);
  }
  const isReal = tag.__emotion_real === tag;
  const baseTag = isReal && tag.__emotion_base || tag;
  let identifierName;
  let targetClassName;
  if (options !== void 0) {
    identifierName = options.label;
    targetClassName = options.target;
  }
  let styles = [];
  const Styled = withEmotionCache((inProps, cache2, ref) => {
    var _a2;
    const { cva, isValidProperty } = useChakraContext();
    const cvaFn = configOrCva.__cva__ ? configOrCva : cva(configOrCva);
    const cvaRecipe = mergeCva$1(tag.__emotion_cva, cvaFn);
    const createShouldForwardProps = (props2) => {
      return (prop, variantKeys) => {
        if (props2.includes(prop)) return true;
        return !(variantKeys == null ? void 0 : variantKeys.includes(prop)) && !isValidProperty(prop);
      };
    };
    if (!options.shouldForwardProp && options.forwardProps) {
      options.shouldForwardProp = createShouldForwardProps(options.forwardProps);
    }
    const fallbackShouldForwardProp = (prop, variantKeys) => {
      const emotionSfp = typeof tag === "string" && tag.charCodeAt(0) > 96 ? testOmitPropsOnStringTag : testOmitPropsOnComponent;
      const chakraSfp = !(variantKeys == null ? void 0 : variantKeys.includes(prop)) && !isValidProperty(prop);
      return emotionSfp(prop) && chakraSfp;
    };
    const shouldForwardProp = composeShouldForwardProps(tag, options, isReal) || fallbackShouldForwardProp;
    const propsWithDefault = React.useMemo(
      () => Object.assign({}, options.defaultProps, compact$1(inProps)),
      [inProps]
    );
    const { props, styles: styleProps } = useResolvedProps(
      propsWithDefault,
      cvaRecipe,
      shouldForwardProp
    );
    let className = "";
    let classInterpolations = [styleProps];
    let mergedProps = props;
    if (props.theme == null) {
      mergedProps = {};
      for (let key in props) {
        mergedProps[key] = props[key];
      }
      mergedProps.theme = React.useContext(ThemeContext);
    }
    if (typeof props.className === "string") {
      className = getRegisteredStyles(
        cache2.registered,
        classInterpolations,
        props.className
      );
    } else if (props.className != null) {
      className = cx(className, props.className);
    }
    const serialized = serializeStyles(
      styles.concat(classInterpolations),
      cache2.registered,
      mergedProps
    );
    if (serialized.styles) {
      className = cx(className, `${cache2.key}-${serialized.name}`);
    }
    if (targetClassName !== void 0) {
      className = cx(className, targetClassName);
    }
    const shouldUseAs = !shouldForwardProp("as");
    let FinalTag = shouldUseAs && props.as || baseTag;
    let finalProps = {};
    for (let prop in props) {
      if (shouldUseAs && prop === "as") continue;
      if (isHtmlProp(prop)) {
        const nativeProp = prop.replace("html", "").toLowerCase();
        finalProps[nativeProp] = props[prop];
        continue;
      }
      if (shouldForwardProp(prop)) {
        finalProps[prop] = props[prop];
      }
    }
    let classNameToUse = className.trim();
    if (classNameToUse) {
      finalProps.className = classNameToUse;
    } else {
      Reflect.deleteProperty(finalProps, "className");
    }
    finalProps.ref = ref;
    const forwardAsChild = options.forwardAsChild || ((_a2 = options.forwardProps) == null ? void 0 : _a2.includes("asChild"));
    if (props.asChild && !forwardAsChild) {
      const child = React.isValidElement(props.children) ? React.Children.only(props.children) : React.Children.toArray(props.children).find(React.isValidElement);
      if (!child) {
        throw new Error("[chakra-ui > factory] No valid child found");
      }
      FinalTag = child.type;
      finalProps.children = null;
      Reflect.deleteProperty(finalProps, "asChild");
      finalProps = mergeProps$1(finalProps, child.props);
      finalProps.ref = mergeRefs(ref, getElementRef(child));
    }
    if (finalProps.as && forwardAsChild) {
      finalProps.as = void 0;
      return /* @__PURE__ */ jsxs(React.Fragment, { children: [
        /* @__PURE__ */ jsx$1(
          Insertion2,
          {
            cache: cache2,
            serialized,
            isStringTag: typeof FinalTag === "string"
          }
        ),
        /* @__PURE__ */ jsx$1(FinalTag, { asChild: true, ...finalProps, children: /* @__PURE__ */ jsx$1(props.as, { children: finalProps.children }) })
      ] });
    }
    return /* @__PURE__ */ jsxs(React.Fragment, { children: [
      /* @__PURE__ */ jsx$1(
        Insertion2,
        {
          cache: cache2,
          serialized,
          isStringTag: typeof FinalTag === "string"
        }
      ),
      /* @__PURE__ */ jsx$1(FinalTag, { ...finalProps })
    ] });
  });
  Styled.displayName = identifierName !== void 0 ? identifierName : `chakra(${typeof baseTag === "string" ? baseTag : baseTag.displayName || baseTag.name || "Component"})`;
  Styled.__emotion_real = Styled;
  Styled.__emotion_base = baseTag;
  Styled.__emotion_forwardProp = options.shouldForwardProp;
  Styled.__emotion_cva = configOrCva;
  Object.defineProperty(Styled, "toString", {
    value() {
      if (targetClassName === void 0 && process.env.NODE_ENV !== "production") {
        return "NO_COMPONENT_SELECTOR";
      }
      return `.${targetClassName}`;
    }
  });
  return Styled;
};
const styledFn = createStyled.bind();
const cache = /* @__PURE__ */ new Map();
const chakraImpl = new Proxy(styledFn, {
  apply(_, __2, args) {
    return styledFn(...args);
  },
  get(_, el) {
    if (!cache.has(el)) {
      cache.set(el, styledFn(el));
    }
    return cache.get(el);
  }
});
const chakra = chakraImpl;
const mergeCva$1 = (cvaA, cvaB) => {
  if (cvaA && !cvaB) return cvaA;
  if (!cvaA && cvaB) return cvaB;
  return cvaA.merge(cvaB);
};
const EMPTY_STYLES = Object.freeze({});
const EMPTY_SLOT_STYLES = Object.freeze(
  {}
);
function useRecipe(options) {
  const { key, recipe: recipeProp } = options;
  const sys = useChakraContext();
  return useMemo(() => {
    const recipe = recipeProp || (key != null ? sys.getRecipe(key) : {});
    return sys.cva(structuredClone(recipe));
  }, [key, recipeProp, sys]);
}
const upperFirst$1 = (str) => str.charAt(0).toUpperCase() + str.slice(1);
function createRecipeContext(options) {
  const { key: recipeKey, recipe: recipeConfig } = options;
  const contextName = upperFirst$1(
    recipeKey || recipeConfig.className || "Component"
  );
  const [PropsProvider, usePropsContext2] = createContext({
    strict: false,
    name: `${contextName}PropsContext`,
    providerName: `${contextName}PropsContext`
  });
  function useRecipeResult2(props) {
    const { unstyled, ...restProps } = props;
    const recipe = useRecipe({
      key: recipeKey,
      recipe: restProps.recipe || recipeConfig
    });
    const [variantProps, otherProps] = useMemo(
      () => recipe.splitVariantProps(restProps),
      [recipe, restProps]
    );
    const styles = unstyled ? EMPTY_STYLES : recipe(variantProps);
    return {
      styles,
      className: recipe.className,
      props: otherProps
    };
  }
  const withContext2 = (Component, options2) => {
    const SuperComponent = chakra(Component, {}, options2);
    const StyledComponent = forwardRef((inProps, ref) => {
      const propsContext = usePropsContext2();
      const props = useMemo(
        () => mergeProps$1(propsContext, inProps),
        [inProps, propsContext]
      );
      const { styles, className, props: localProps } = useRecipeResult2(props);
      return /* @__PURE__ */ jsx$1(
        SuperComponent,
        {
          ...localProps,
          ref,
          css: [styles, props.css],
          className: cx(className, props.className)
        }
      );
    });
    StyledComponent.displayName = Component.displayName || Component.name;
    return StyledComponent;
  };
  function withPropsProvider() {
    return PropsProvider;
  }
  return {
    withContext: withContext2,
    PropsProvider,
    withPropsProvider,
    usePropsContext: usePropsContext2,
    useRecipeResult: useRecipeResult2
  };
}
function toArray(v) {
  if (v == null) return [];
  return Array.isArray(v) ? v : [v];
}
var first = (v) => v[0];
var last = (v) => v[v.length - 1];
var add$1 = (v, ...items) => v.concat(items);
var remove = (v, ...items) => v.filter((t) => !items.includes(t));
var isArrayLike = (value) => (value == null ? void 0 : value.constructor.name) === "Array";
var isArrayEqual = (a, b) => {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (!isEqual$1(a[i], b[i])) return false;
  }
  return true;
};
var isEqual$1 = (a, b) => {
  if (Object.is(a, b)) return true;
  if (a == null && b != null || a != null && b == null) return false;
  if (typeof (a == null ? void 0 : a.isEqual) === "function" && typeof (b == null ? void 0 : b.isEqual) === "function") {
    return a.isEqual(b);
  }
  if (typeof a === "function" && typeof b === "function") {
    return a.toString() === b.toString();
  }
  if (isArrayLike(a) && isArrayLike(b)) {
    return isArrayEqual(Array.from(a), Array.from(b));
  }
  if (!(typeof a === "object") || !(typeof b === "object")) return false;
  const keys = Object.keys(b ?? /* @__PURE__ */ Object.create(null));
  const length2 = keys.length;
  for (let i = 0; i < length2; i++) {
    const hasKey = Reflect.has(a, keys[i]);
    if (!hasKey) return false;
  }
  for (let i = 0; i < length2; i++) {
    const key = keys[i];
    if (!isEqual$1(a[key], b[key])) return false;
  }
  return true;
};
var isObjectLike = (v) => v != null && typeof v === "object";
var isString = (v) => typeof v === "string";
var isFunction = (v) => typeof v === "function";
var hasProp = (obj, prop) => Object.prototype.hasOwnProperty.call(obj, prop);
var baseGetTag = (v) => Object.prototype.toString.call(v);
var fnToString = Function.prototype.toString;
var objectCtorString = fnToString.call(Object);
var isPlainObject = (v) => {
  if (!isObjectLike(v) || baseGetTag(v) != "[object Object]" || isFrameworkElement(v)) return false;
  const proto = Object.getPrototypeOf(v);
  if (proto === null) return true;
  const Ctor = hasProp(proto, "constructor") && proto.constructor;
  return typeof Ctor == "function" && Ctor instanceof Ctor && fnToString.call(Ctor) == objectCtorString;
};
var isReactElement = (x) => typeof x === "object" && x !== null && "$$typeof" in x && "props" in x;
var isVueElement = (x) => typeof x === "object" && x !== null && "__v_isVNode" in x;
var isFrameworkElement = (x) => isReactElement(x) || isVueElement(x);
var identity = (v) => v();
var callAll = (...fns) => (...a) => {
  fns.forEach(function(fn) {
    fn == null ? void 0 : fn(...a);
  });
};
var { floor, abs, round: round$1, min, max, pow, sign } = Math;
var isNaN$1 = (v) => Number.isNaN(v);
var nan = (v) => isNaN$1(v) ? 0 : v;
var getMinValueAtIndex = (i, v, vmin) => i === 0 ? vmin : v[i - 1];
var getMaxValueAtIndex = (i, v, vmax) => i === v.length - 1 ? vmax : v[i + 1];
var isValueWithinRange = (v, vmin, vmax) => {
  const value = nan(v);
  const minCheck = vmin == null || value >= vmin;
  const maxCheck = vmax == null || value <= vmax;
  return minCheck && maxCheck;
};
var roundValue = (v, vmin, step) => round$1((nan(v) - vmin) / step) * step + vmin;
var clampValue = (v, vmin, vmax) => min(max(nan(v), vmin), vmax);
var clampPercent = (v) => clampValue(v, 0, 1);
var getValuePercent = (v, vmin, vmax) => (nan(v) - vmin) / (vmax - vmin);
var getPercentValue = (p, vmin, vmax, step) => clampValue(roundValue(p * (vmax - vmin) + vmin, vmin, step), vmin, vmax);
var roundToStepPrecision = (v, step) => {
  let rv = v;
  let ss = step.toString();
  let pi = ss.indexOf(".");
  let p = pi >= 0 ? ss.length - pi : 0;
  if (p > 0) {
    let pw = pow(10, p);
    rv = round$1(rv * pw) / pw;
  }
  return rv;
};
var snapValueToStep = (v, vmin, vmax, step) => {
  const min2 = vmin != null ? Number(vmin) : 0;
  const max2 = Number(vmax);
  const remainder = (v - min2) % step;
  let snapped = abs(remainder) * 2 >= step ? v + sign(remainder) * (step - abs(remainder)) : v - remainder;
  snapped = roundToStepPrecision(snapped, step);
  if (!isNaN$1(min2) && snapped < min2) {
    snapped = min2;
  } else if (!isNaN$1(max2) && snapped > max2) {
    const stepsInRange = floor((max2 - min2) / step);
    const largestValidStep = min2 + stepsInRange * step;
    snapped = stepsInRange <= 0 || largestValidStep < min2 ? max2 : largestValidStep;
  }
  return roundToStepPrecision(snapped, step);
};
var setValueAtIndex = (vs, i, v) => {
  if (vs[i] === v) return vs;
  return [...vs.slice(0, i), v, ...vs.slice(i + 1)];
};
function getValueSetterAtIndex(index, ctx) {
  const minValueAtIndex = getMinValueAtIndex(index, ctx.values, ctx.min);
  const maxValueAtIndex = getMaxValueAtIndex(index, ctx.values, ctx.max);
  let nextValues = ctx.values.slice();
  return function setValue(value) {
    let nextValue = snapValueToStep(value, minValueAtIndex, maxValueAtIndex, ctx.step);
    nextValues = setValueAtIndex(nextValues, index, value);
    nextValues[index] = nextValue;
    return nextValues;
  };
}
function getNextStepValue(index, ctx) {
  const nextValue = ctx.values[index] + ctx.step;
  return getValueSetterAtIndex(index, ctx)(nextValue);
}
function getPreviousStepValue(index, ctx) {
  const nextValue = ctx.values[index] - ctx.step;
  return getValueSetterAtIndex(index, ctx)(nextValue);
}
var getValueRanges = (vs, vmin, vmax, gap) => vs.map((v, i) => ({
  min: i === 0 ? vmin : vs[i - 1] + gap,
  max: i === vs.length - 1 ? vmax : vs[i + 1] - gap,
  value: v
}));
var getValueTransformer = (va, vb) => {
  const [a, b] = va;
  const [c, d] = vb;
  return (v) => a === b || c === d ? c : c + (d - c) / (b - a) * (v - a);
};
var toPx$1 = (v) => typeof v === "number" ? `${v}px` : v;
function compact(obj) {
  if (!isPlainObject(obj) || obj === void 0) return obj;
  const keys2 = Reflect.ownKeys(obj).filter((key) => typeof key === "string");
  const filtered = {};
  for (const key of keys2) {
    const value = obj[key];
    if (value !== void 0) {
      filtered[key] = compact(value);
    }
  }
  return filtered;
}
function pick(obj, keys2) {
  const filtered = {};
  for (const key of keys2) {
    const value = obj[key];
    if (value !== void 0) {
      filtered[key] = value;
    }
  }
  return filtered;
}
function warn(...a) {
  const m = a.length === 1 ? a[0] : a[1];
  const c = a.length === 2 ? a[0] : true;
  if (c && process.env.NODE_ENV !== "production") {
    console.warn(m);
  }
}
function invariant(...a) {
  const m = a.length === 1 ? a[0] : a[1];
  const c = a.length === 2 ? a[0] : true;
  if (c && process.env.NODE_ENV !== "production") {
    throw new Error(m);
  }
}
function ensure(c, m) {
  if (c == null) throw new Error(m());
}
function getErrorMessage(hook, provider) {
  return `${hook} returned \`undefined\`. Seems you forgot to wrap component within ${provider}`;
}
function createContext$1(options = {}) {
  const { name, strict = true, hookName = "useContext", providerName = "Provider", errorMessage, defaultValue } = options;
  const Context = createContext$2(defaultValue);
  Context.displayName = name;
  function useContext$1() {
    const context = useContext(Context);
    if (!context && strict) {
      const error = new Error(errorMessage ?? getErrorMessage(hookName, providerName));
      error.name = "ContextError";
      if (hasProp(Error, "captureStackTrace") && isFunction(Error.captureStackTrace)) Error.captureStackTrace(error, useContext$1);
      throw error;
    }
    return context;
  }
  return [
    Context.Provider,
    useContext$1,
    Context
  ];
}
var [EnvironmentContextProvider, useEnvironmentContext] = createContext$1({
  name: "EnvironmentContext",
  hookName: "useEnvironmentContext",
  providerName: "<EnvironmentProvider />",
  strict: false,
  defaultValue: {
    getRootNode: () => document,
    getDocument: () => document,
    getWindow: () => window
  }
});
function composeRefs(...refs) {
  return (node2) => {
    const cleanUps = [];
    let hasCustomCleanUp = false;
    for (const ref of refs) if (typeof ref === "function") {
      const cb = ref(node2);
      if (typeof cb === "function") {
        hasCustomCleanUp = true;
        cleanUps.push(cb);
      } else cleanUps.push(() => ref(null));
    } else if (ref) {
      ref.current = node2;
      cleanUps.push(() => {
        ref.current = null;
      });
    }
    if (hasCustomCleanUp) return () => {
      for (const cleanUp of cleanUps) cleanUp();
    };
  };
}
function useComposedRefs(...refs) {
  return useCallback(composeRefs(...refs), refs);
}
var clsx = (...args) => args.map((str) => {
  var _a2;
  return (_a2 = str == null ? void 0 : str.trim) == null ? void 0 : _a2.call(str);
}).filter(Boolean).join(" ");
var ownedBy = (...args) => Array.from(
  new Set(
    clsx(...args).split(/\s+/).filter(Boolean)
  )
).join(" ");
var CSS_REGEX = /((?:--)?(?:\w+-?)+)\s*:\s*([^;]*)/g;
var serialize = (style) => {
  const res = {};
  let match2;
  while (match2 = CSS_REGEX.exec(style)) {
    res[match2[1]] = match2[2];
  }
  return res;
};
var css = (a, b) => {
  if (isString(a)) {
    if (isString(b)) return `${a};${b}`;
    a = serialize(a);
  } else if (isString(b)) {
    b = serialize(b);
  }
  return Object.assign({}, a ?? {}, b ?? {});
};
function mergeProps(...args) {
  let result = {};
  for (let props of args) {
    if (!props) continue;
    for (let key in result) {
      if (key.startsWith("on") && typeof result[key] === "function" && typeof props[key] === "function") {
        result[key] = callAll(props[key], result[key]);
        continue;
      }
      if (key === "className" || key === "class") {
        result[key] = clsx(result[key], props[key]);
        continue;
      }
      if (key === "style") {
        result[key] = css(result[key], props[key]);
        continue;
      }
      if (key === "data-ownedby") {
        result[key] = ownedBy(result[key], props[key]);
        continue;
      }
      result[key] = props[key] !== void 0 ? props[key] : result[key];
    }
    for (let key in props) {
      if (result[key] === void 0) {
        result[key] = props[key];
      }
    }
    const symbols = Object.getOwnPropertySymbols(props);
    for (let symbol of symbols) {
      result[symbol] = props[symbol];
    }
  }
  return result;
}
function memo$2(getDeps, fn, opts) {
  let deps = [];
  let result;
  return (depArgs) => {
    const newDeps = getDeps(depArgs);
    const depsChanged = newDeps.length !== deps.length || newDeps.some((dep, index) => !isEqual$1(deps[index], dep));
    if (!depsChanged) return result;
    deps = newDeps;
    result = fn(newDeps, depArgs);
    return result;
  };
}
var STATE_DELIMITER = ".";
var ABSOLUTE_PREFIX = "#";
var stateIndexCache = /* @__PURE__ */ new WeakMap();
var stateIdIndexCache = /* @__PURE__ */ new WeakMap();
function joinStatePath(parts2) {
  return parts2.join(STATE_DELIMITER);
}
function isAbsoluteStatePath(value) {
  return value.includes(STATE_DELIMITER);
}
function isExplicitAbsoluteStatePath(value) {
  return value.startsWith(ABSOLUTE_PREFIX);
}
function isChildTarget(value) {
  return value.startsWith(STATE_DELIMITER);
}
function stripAbsolutePrefix(value) {
  return isExplicitAbsoluteStatePath(value) ? value.slice(ABSOLUTE_PREFIX.length) : value;
}
function appendStatePath(base, segment) {
  return base ? `${base}${STATE_DELIMITER}${segment}` : segment;
}
function buildStateIndex(machine2) {
  const index = /* @__PURE__ */ new Map();
  const idIndex = /* @__PURE__ */ new Map();
  const visit = (basePath, state2) => {
    index.set(basePath, state2);
    const stateId = state2.id;
    if (stateId) {
      if (idIndex.has(stateId)) {
        invariant(`[zag-js] Duplicate state id: "${stateId}"`);
      }
      idIndex.set(stateId, basePath);
    }
    const childStates = state2.states;
    if (!childStates) return;
    ensure(state2.initial, () => `[zag-js] Compound state "${basePath}" has child states but no "initial" property`);
    if (!(state2.initial in childStates)) {
      invariant(
        `[zag-js] Compound state "${basePath}" has initial "${String(state2.initial)}" which is not a child state`
      );
    }
    for (const [childKey, childState] of Object.entries(childStates)) {
      if (!childState) continue;
      const childPath = appendStatePath(basePath, childKey);
      visit(childPath, childState);
    }
  };
  for (const [topKey, topState] of Object.entries(machine2.states)) {
    if (!topState) continue;
    visit(topKey, topState);
  }
  return { index, idIndex };
}
function ensureStateIndex(machine2) {
  const cached = stateIndexCache.get(machine2);
  if (cached) return cached;
  const { index, idIndex } = buildStateIndex(machine2);
  stateIndexCache.set(machine2, index);
  stateIdIndexCache.set(machine2, idIndex);
  return index;
}
function getStatePathById(machine2, stateId) {
  var _a2;
  ensureStateIndex(machine2);
  return (_a2 = stateIdIndexCache.get(machine2)) == null ? void 0 : _a2.get(stateId);
}
function toSegments(value) {
  if (!value) return [];
  return String(value).split(STATE_DELIMITER).filter(Boolean);
}
function getStateChain(machine2, state2) {
  if (!state2) return [];
  const stateIndex = ensureStateIndex(machine2);
  const segments = toSegments(state2);
  const chain = [];
  const statePath = [];
  for (const segment of segments) {
    statePath.push(segment);
    const path = joinStatePath(statePath);
    const current = stateIndex.get(path);
    if (!current) break;
    chain.push({ path, state: current });
  }
  return chain;
}
function resolveAbsoluteStateValue(machine2, value) {
  const stateIndex = ensureStateIndex(machine2);
  const segments = toSegments(value);
  if (!segments.length) return value;
  const resolved = [];
  for (const segment of segments) {
    resolved.push(segment);
    const path = joinStatePath(resolved);
    if (!stateIndex.has(path)) return value;
  }
  let resolvedPath = joinStatePath(resolved);
  let current = stateIndex.get(resolvedPath);
  while (current == null ? void 0 : current.initial) {
    const nextPath = `${resolvedPath}${STATE_DELIMITER}${current.initial}`;
    const nextState = stateIndex.get(nextPath);
    if (!nextState) break;
    resolvedPath = nextPath;
    current = nextState;
  }
  return resolvedPath;
}
function hasStatePath(machine2, value) {
  const stateIndex = ensureStateIndex(machine2);
  return stateIndex.has(value);
}
function resolveStateValue(machine2, value, source) {
  const stateValue = String(value);
  if (isExplicitAbsoluteStatePath(stateValue)) {
    const stateId = stripAbsolutePrefix(stateValue);
    const statePath = getStatePathById(machine2, stateId);
    ensure(statePath, () => `[zag-js] Unknown state id: "${stateId}"`);
    return resolveAbsoluteStateValue(machine2, statePath);
  }
  if (isChildTarget(stateValue) && source) {
    const childPath = appendStatePath(source, stateValue.slice(1));
    return resolveAbsoluteStateValue(machine2, childPath);
  }
  if (!isAbsoluteStatePath(stateValue) && source) {
    const sourceSegments = toSegments(source);
    for (let index = sourceSegments.length - 1; index >= 1; index--) {
      const base = sourceSegments.slice(0, index).join(STATE_DELIMITER);
      const candidate = appendStatePath(base, stateValue);
      if (hasStatePath(machine2, candidate)) return resolveAbsoluteStateValue(machine2, candidate);
    }
    if (hasStatePath(machine2, stateValue)) return resolveAbsoluteStateValue(machine2, stateValue);
  }
  return resolveAbsoluteStateValue(machine2, stateValue);
}
function findTransition(machine2, state2, eventType) {
  var _a2, _b2;
  const chain = getStateChain(machine2, state2);
  for (let index = chain.length - 1; index >= 0; index--) {
    const transitionMap = (_a2 = chain[index]) == null ? void 0 : _a2.state.on;
    const transition = transitionMap == null ? void 0 : transitionMap[eventType];
    if (transition) return { transitions: transition, source: (_b2 = chain[index]) == null ? void 0 : _b2.path };
  }
  const rootTransitionMap = machine2.on;
  return { transitions: rootTransitionMap == null ? void 0 : rootTransitionMap[eventType], source: void 0 };
}
function getExitEnterStates(machine2, prevState, nextState, reenter) {
  var _a2, _b2, _c2, _d2;
  const prevChain = prevState ? getStateChain(machine2, prevState) : [];
  const nextChain = getStateChain(machine2, nextState);
  let commonIndex = 0;
  while (commonIndex < prevChain.length && commonIndex < nextChain.length && ((_a2 = prevChain[commonIndex]) == null ? void 0 : _a2.path) === ((_b2 = nextChain[commonIndex]) == null ? void 0 : _b2.path)) {
    commonIndex += 1;
  }
  let exiting = prevChain.slice(commonIndex).reverse();
  let entering = nextChain.slice(commonIndex);
  const sameLeaf = ((_c2 = prevChain[prevChain.length - 1]) == null ? void 0 : _c2.path) === ((_d2 = nextChain[nextChain.length - 1]) == null ? void 0 : _d2.path);
  if (reenter && sameLeaf) {
    exiting = prevChain.slice().reverse();
    entering = nextChain;
  }
  return { exiting, entering };
}
function matchesState(current, value) {
  if (!current) return false;
  return current === value || current.startsWith(`${value}${STATE_DELIMITER}`);
}
function hasTag(machine2, state2, tag) {
  return getStateChain(machine2, state2).some((item) => {
    var _a2;
    return (_a2 = item.state.tags) == null ? void 0 : _a2.includes(tag);
  });
}
function createGuards() {
  return {
    and: (...guards) => {
      return function andGuard(params) {
        return guards.every((str) => params.guard(str));
      };
    },
    or: (...guards) => {
      return function orGuard(params) {
        return guards.some((str) => params.guard(str));
      };
    },
    not: (guard) => {
      return function notGuard(params) {
        return !params.guard(guard);
      };
    }
  };
}
function createMachine$1(config) {
  ensureStateIndex(config);
  return config;
}
function setup() {
  return {
    guards: createGuards(),
    createMachine: (config) => {
      return createMachine$1(config);
    },
    choose: (transitions) => {
      return function chooseFn({ choose }) {
        var _a2;
        return (_a2 = choose(transitions)) == null ? void 0 : _a2.actions;
      };
    }
  };
}
var MachineStatus = /* @__PURE__ */ ((MachineStatus2) => {
  MachineStatus2["NotStarted"] = "Not Started";
  MachineStatus2["Started"] = "Started";
  MachineStatus2["Stopped"] = "Stopped";
  return MachineStatus2;
})(MachineStatus || {});
var INIT_STATE = "__init__";
var __defProp$3 = Object.defineProperty;
var __defNormalProp$2 = (obj, key, value) => key in obj ? __defProp$3(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField$2 = (obj, key, value) => __defNormalProp$2(obj, typeof key !== "symbol" ? key + "" : key, value);
var noop = () => void 0;
var isObject = (v) => typeof v === "object" && v !== null;
var dataAttr$1 = (guard) => guard ? "" : void 0;
var ariaAttr = (guard) => guard ? "true" : void 0;
var BACKSLASH_RE = /\\/g;
var DOUBLE_QUOTE_RE = /"/g;
var cssesc = (value) => {
  var _a2, _b2;
  return ((_b2 = (_a2 = globalThis.CSS) == null ? void 0 : _a2.escape) == null ? void 0 : _b2.call(_a2, value)) ?? value.replace(BACKSLASH_RE, "\\\\").replace(DOUBLE_QUOTE_RE, '\\"');
};
var getByOwnerId = (id2) => `[data-ownedby~="${cssesc(String(id2))}"]`;
var ELEMENT_NODE = 1;
var DOCUMENT_NODE = 9;
var DOCUMENT_FRAGMENT_NODE = 11;
var isHTMLElement = (el) => isObject(el) && el.nodeType === ELEMENT_NODE && typeof el.nodeName === "string";
var isDocument = (el) => isObject(el) && el.nodeType === DOCUMENT_NODE;
var isWindow = (el) => isObject(el) && el === el.window;
var getNodeName = (node2) => {
  if (isHTMLElement(node2)) return node2.localName || "";
  return "#document";
};
function isRootElement(node2) {
  return ["html", "body", "#document"].includes(getNodeName(node2));
}
var isNode = (el) => isObject(el) && el.nodeType !== void 0;
var isShadowRoot = (el) => isNode(el) && el.nodeType === DOCUMENT_FRAGMENT_NODE && "host" in el;
var isInputElement = (el) => isHTMLElement(el) && el.localName === "input";
var isAnchorElement = (el) => !!(el == null ? void 0 : el.matches("a[href]"));
var isElementVisible = (el) => {
  if (!isHTMLElement(el)) return false;
  return el.offsetWidth > 0 || el.offsetHeight > 0 || el.getClientRects().length > 0;
};
function isActiveElement(element) {
  if (!element) return false;
  const rootNode = element.getRootNode();
  return getActiveElement(rootNode) === element;
}
var TEXTAREA_SELECT_REGEX = /(textarea|select)/;
function isEditableElement(el) {
  if (el == null || !isHTMLElement(el)) return false;
  try {
    return isInputElement(el) && el.selectionStart != null || TEXTAREA_SELECT_REGEX.test(el.localName) || el.isContentEditable || el.getAttribute("contenteditable") === "true" || el.getAttribute("contenteditable") === "";
  } catch {
    return false;
  }
}
function contains(parent, child) {
  var _a2;
  if (!parent || !child) return false;
  if (!isHTMLElement(parent) || !isNode(child)) return false;
  if (isHTMLElement(child) && parent === child) return true;
  if (parent.contains(child)) return true;
  const rootNode = (_a2 = child.getRootNode) == null ? void 0 : _a2.call(child);
  if (rootNode && isShadowRoot(rootNode)) {
    let next2 = child;
    while (next2) {
      if (parent === next2) return true;
      next2 = next2.parentNode || next2.host;
    }
  }
  return false;
}
function getDocument(el) {
  if (isDocument(el)) return el;
  if (isWindow(el)) return el.document;
  return (el == null ? void 0 : el.ownerDocument) ?? document;
}
function getDocumentElement(el) {
  return getDocument(el).documentElement;
}
function getWindow(el) {
  var _a2;
  if (isShadowRoot(el)) return getWindow(el.host);
  if (isDocument(el)) return el.defaultView ?? window;
  if (isHTMLElement(el)) return ((_a2 = el.ownerDocument) == null ? void 0 : _a2.defaultView) ?? window;
  return window;
}
function getActiveElement(rootNode) {
  let activeElement = rootNode.activeElement;
  while (activeElement == null ? void 0 : activeElement.shadowRoot) {
    const el = activeElement.shadowRoot.activeElement;
    if (!el || el === activeElement) break;
    else activeElement = el;
  }
  return activeElement;
}
function getParentNode$1(node2) {
  if (getNodeName(node2) === "html") return node2;
  const result = node2.assignedSlot || node2.parentNode || isShadowRoot(node2) && node2.host || getDocumentElement(node2);
  return isShadowRoot(result) ? result.host : result;
}
function getRootNode(node2) {
  let result;
  try {
    result = node2.getRootNode({ composed: true });
    if (isDocument(result) || isShadowRoot(result)) return result;
  } catch {
  }
  return node2.ownerDocument ?? document;
}
var styleCache = /* @__PURE__ */ new WeakMap();
function getComputedStyle(el) {
  if (!styleCache.has(el)) {
    styleCache.set(el, getWindow(el).getComputedStyle(el));
  }
  return styleCache.get(el);
}
var INTERACTIVE_CONTAINER_ROLE = /* @__PURE__ */ new Set(["menu", "listbox", "dialog", "grid", "tree", "region", "application"]);
var isInteractiveContainerRole = (role) => INTERACTIVE_CONTAINER_ROLE.has(role);
var getAriaControls = (element) => {
  var _a2;
  return ((_a2 = element.getAttribute("aria-controls")) == null ? void 0 : _a2.split(" ")) || [];
};
function isControlledElement(container, element) {
  const visitedIds = /* @__PURE__ */ new Set();
  const rootNode = getRootNode(container);
  const checkElement = (searchRoot) => {
    const controllingElements = searchRoot.querySelectorAll("[aria-controls]");
    for (const controller of controllingElements) {
      if (controller.getAttribute("aria-expanded") !== "true") continue;
      const controlledIds = getAriaControls(controller);
      for (const id2 of controlledIds) {
        if (!id2 || visitedIds.has(id2)) continue;
        visitedIds.add(id2);
        const controlledElement = rootNode.getElementById(id2);
        if (controlledElement) {
          const role = controlledElement.getAttribute("role");
          const modal = controlledElement.getAttribute("aria-modal") === "true";
          if (role && isInteractiveContainerRole(role) && !modal) {
            if (controlledElement === element || controlledElement.contains(element)) {
              return true;
            }
            if (checkElement(controlledElement)) {
              return true;
            }
          }
        }
      }
    }
    return false;
  };
  return checkElement(container);
}
function findControlledElements(searchRoot, callback) {
  const rootNode = getRootNode(searchRoot);
  const visitedIds = /* @__PURE__ */ new Set();
  const findRecursive = (root) => {
    const controllingElements = root.querySelectorAll("[aria-controls]");
    for (const controller of controllingElements) {
      if (controller.getAttribute("aria-expanded") !== "true") continue;
      const controlledIds = getAriaControls(controller);
      for (const id2 of controlledIds) {
        if (!id2 || visitedIds.has(id2)) continue;
        visitedIds.add(id2);
        const controlledElement = rootNode.getElementById(id2);
        if (controlledElement) {
          const role = controlledElement.getAttribute("role");
          const modal = controlledElement.getAttribute("aria-modal") === "true";
          if (role && INTERACTIVE_CONTAINER_ROLE.has(role) && !modal) {
            callback(controlledElement);
            findRecursive(controlledElement);
          }
        }
      }
    }
  };
  findRecursive(searchRoot);
}
function getControlledElements(container) {
  const controlledElements = /* @__PURE__ */ new Set();
  findControlledElements(container, (controlledElement) => {
    if (!container.contains(controlledElement)) {
      controlledElements.add(controlledElement);
    }
  });
  return Array.from(controlledElements);
}
function isInteractiveContainerElement(element) {
  const role = element.getAttribute("role");
  return Boolean(role && INTERACTIVE_CONTAINER_ROLE.has(role));
}
function isControllerElement(element) {
  return element.hasAttribute("aria-controls") && element.getAttribute("aria-expanded") === "true";
}
function hasControllerElements(element) {
  var _a2;
  if (isControllerElement(element)) return true;
  return Boolean((_a2 = element.querySelector) == null ? void 0 : _a2.call(element, '[aria-controls][aria-expanded="true"]'));
}
function isControlledByExpandedController(element) {
  if (!element.id) return false;
  const rootNode = getRootNode(element);
  const escapedId = CSS.escape(element.id);
  const selector = `[aria-controls~="${escapedId}"][aria-expanded="true"], [aria-controls="${escapedId}"][aria-expanded="true"]`;
  const controller = rootNode.querySelector(selector);
  return Boolean(controller && isInteractiveContainerElement(element));
}
var isDom = () => typeof document !== "undefined";
function getPlatform() {
  const agent = navigator.userAgentData;
  return (agent == null ? void 0 : agent.platform) ?? navigator.platform;
}
function getUserAgent() {
  const ua2 = navigator.userAgentData;
  if (ua2 && Array.isArray(ua2.brands)) {
    return ua2.brands.map(({ brand, version }) => `${brand}/${version}`).join(" ");
  }
  return navigator.userAgent;
}
var pt = (v) => isDom() && v.test(getPlatform());
var ua = (v) => isDom() && v.test(getUserAgent());
var vn = (v) => isDom() && v.test(navigator.vendor);
var IPHONE_REGEX = /^iPhone/i;
var IPAD_REGEX = /^iPad/i;
var MAC_REGEX = /^Mac/i;
var APPLE_VENDOR_REGEX = /apple/i;
var FIREFOX_REGEX = /Firefox/i;
var isTouchDevice = () => isDom() && !!navigator.maxTouchPoints;
var isIPhone = () => pt(IPHONE_REGEX);
var isIPad = () => pt(IPAD_REGEX) || isMac() && navigator.maxTouchPoints > 1;
var isIos = () => isIPhone() || isIPad();
var isApple = () => isMac() || isIos();
var isMac = () => pt(MAC_REGEX);
var isSafari = () => isApple() && vn(APPLE_VENDOR_REGEX);
var isFirefox = () => ua(FIREFOX_REGEX);
function getComposedPath(event) {
  var _a2, _b2, _c2;
  return ((_a2 = event.composedPath) == null ? void 0 : _a2.call(event)) ?? ((_c2 = (_b2 = event.nativeEvent) == null ? void 0 : _b2.composedPath) == null ? void 0 : _c2.call(_b2));
}
function getEventTarget(event) {
  const composedPath = getComposedPath(event);
  return (composedPath == null ? void 0 : composedPath[0]) ?? event.target;
}
function isOpeningInNewTab(event) {
  const element = event.currentTarget;
  if (!element) return false;
  const validElement = element.matches("a[href], button[type='submit'], input[type='submit']");
  if (!validElement) return false;
  const isMiddleClick = event.button === 1;
  const isModKeyClick = isCtrlOrMetaKey(event);
  return isMiddleClick || isModKeyClick;
}
function isComposingEvent(event) {
  return getNativeEvent(event).isComposing || event.keyCode === 229;
}
function isCtrlOrMetaKey(e) {
  if (isMac()) return e.metaKey;
  return e.ctrlKey;
}
var isLeftClick = (e) => e.button === 0;
var isContextMenuEvent = (e) => {
  return e.button === 2 || isMac() && e.ctrlKey && e.button === 0;
};
var isModifierKey = (e) => e.ctrlKey || e.altKey || e.metaKey;
var isTouchEvent = (event) => "touches" in event && event.touches.length > 0;
var keyMap = {
  Up: "ArrowUp",
  Down: "ArrowDown",
  Esc: "Escape",
  " ": "Space",
  ",": "Comma",
  Left: "ArrowLeft",
  Right: "ArrowRight"
};
var rtlKeyMap = {
  ArrowLeft: "ArrowRight",
  ArrowRight: "ArrowLeft"
};
function getEventKey(event, options = {}) {
  const { dir = "ltr", orientation = "horizontal" } = options;
  let key = event.key;
  key = keyMap[key] ?? key;
  const isRtl = dir === "rtl" && orientation === "horizontal";
  if (isRtl && key in rtlKeyMap) key = rtlKeyMap[key];
  return key;
}
function getNativeEvent(event) {
  return event.nativeEvent ?? event;
}
var pageKeys = /* @__PURE__ */ new Set(["PageUp", "PageDown"]);
var arrowKeys = /* @__PURE__ */ new Set(["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"]);
function getEventStepValue(event, options) {
  const { step, largeStep, smallStep } = options;
  const isArrowKey = arrowKeys.has(event.key);
  if (smallStep != null && event.altKey && isArrowKey) {
    return smallStep;
  }
  const isLargeStep = pageKeys.has(event.key) || event.shiftKey && isArrowKey;
  return isLargeStep ? largeStep : step;
}
function getEventPoint(event, type = "client") {
  const point = isTouchEvent(event) ? event.touches[0] || event.changedTouches[0] : event;
  return { x: point[`${type}X`], y: point[`${type}Y`] };
}
var addDomEvent = (target, eventName, handler, options) => {
  const node2 = typeof target === "function" ? target() : target;
  node2 == null ? void 0 : node2.addEventListener(eventName, handler, options);
  return () => {
    node2 == null ? void 0 : node2.removeEventListener(eventName, handler, options);
  };
};
function getDescriptor(el, options) {
  const { type = "HTMLInputElement", property = "value" } = options;
  const proto = getWindow(el)[type].prototype;
  return Object.getOwnPropertyDescriptor(proto, property) ?? {};
}
function getElementType(el) {
  if (el.localName === "input") return "HTMLInputElement";
  if (el.localName === "textarea") return "HTMLTextAreaElement";
  if (el.localName === "select") return "HTMLSelectElement";
}
function setElementValue(el, value, property = "value") {
  var _a2;
  if (!el) return;
  const type = getElementType(el);
  if (type) {
    const descriptor = getDescriptor(el, { type, property });
    (_a2 = descriptor.set) == null ? void 0 : _a2.call(el, value);
  }
  el.setAttribute(property, value);
}
function dispatchInputValueEvent(el, options) {
  const { value, bubbles = true } = options;
  if (!el) return;
  const win = getWindow(el);
  if (!(el instanceof win.HTMLInputElement)) return;
  setElementValue(el, `${value}`);
  const event = new win.Event("input", { bubbles });
  el.dispatchEvent(markAsInternalChangeEvent(event));
}
function isFormElement(el) {
  return el.matches("textarea, input, select, button");
}
function trackFormReset(el, callback) {
  if (!el) return;
  const form = isFormElement(el) ? el.form : el.closest("form");
  const onReset = (e) => {
    if (e.defaultPrevented) return;
    callback();
  };
  form == null ? void 0 : form.addEventListener("reset", onReset, { passive: true });
  return () => form == null ? void 0 : form.removeEventListener("reset", onReset);
}
function trackFieldsetDisabled(el, callback) {
  const fieldset = el == null ? void 0 : el.closest("fieldset");
  if (!fieldset) return;
  callback(fieldset.disabled);
  const win = getWindow(fieldset);
  const obs = new win.MutationObserver(() => callback(fieldset.disabled));
  obs.observe(fieldset, {
    attributes: true,
    attributeFilter: ["disabled"]
  });
  return () => obs.disconnect();
}
function trackFormControl(el, options) {
  if (!el) return;
  const { onFieldsetDisabledChange, onFormReset } = options;
  const cleanups = [trackFormReset(el, onFormReset), trackFieldsetDisabled(el, onFieldsetDisabledChange)];
  return () => cleanups.forEach((cleanup) => cleanup == null ? void 0 : cleanup());
}
var INTERNAL_CHANGE_EVENT = /* @__PURE__ */ Symbol.for("zag.changeEvent");
function isInternalChangeEvent(e) {
  return Object.prototype.hasOwnProperty.call(e, INTERNAL_CHANGE_EVENT);
}
function markAsInternalChangeEvent(event) {
  if (isInternalChangeEvent(event)) return event;
  Object.defineProperty(event, INTERNAL_CHANGE_EVENT, { value: true });
  return event;
}
var isFrame = (el) => isHTMLElement(el) && el.tagName === "IFRAME";
var NATURALLY_TABBABLE_REGEX = /^(audio|video|details)$/;
function parseTabIndex(el) {
  const attr = el.getAttribute("tabindex");
  if (!attr) return NaN;
  return parseInt(attr, 10);
}
var hasTabIndex = (el) => !Number.isNaN(parseTabIndex(el));
var hasNegativeTabIndex = (el) => parseTabIndex(el) < 0;
function isRadioInput(element) {
  return isInputElement(element) && element.type === "radio";
}
function isTabbableRadio(element) {
  if (!isRadioInput(element) || !element.name) return true;
  if (element.checked) return true;
  const selector = `input[type="radio"][name="${CSS.escape(element.name)}"]`;
  const scope = element.form ?? element.ownerDocument;
  const group = Array.from(scope.querySelectorAll(selector)).filter(
    (radio) => radio.form === element.form && isFocusable(radio)
  );
  const checked = group.find((radio) => radio.checked);
  if (checked) return checked === element;
  return group[0] === element;
}
function getShadowRootForNode(element, getShadowRoot) {
  if (!getShadowRoot) return null;
  if (getShadowRoot === true) {
    return element.shadowRoot || null;
  }
  const result = getShadowRoot(element);
  return (result === true ? element.shadowRoot : result) || null;
}
function collectElementsWithShadowDOM(elements, getShadowRoot, filterFn) {
  const allElements = [...elements];
  const toProcess = [...elements];
  const processed = /* @__PURE__ */ new Set();
  const positionMap = /* @__PURE__ */ new Map();
  elements.forEach((el, i) => positionMap.set(el, i));
  let processIndex = 0;
  while (processIndex < toProcess.length) {
    const element = toProcess[processIndex++];
    if (!element || processed.has(element)) continue;
    processed.add(element);
    const shadowRoot = getShadowRootForNode(element, getShadowRoot);
    if (shadowRoot) {
      const shadowElements = Array.from(shadowRoot.querySelectorAll(focusableSelector)).filter(filterFn);
      const hostIndex = positionMap.get(element);
      if (hostIndex !== void 0) {
        const insertPosition = hostIndex + 1;
        allElements.splice(insertPosition, 0, ...shadowElements);
        shadowElements.forEach((el, i) => {
          positionMap.set(el, insertPosition + i);
        });
        for (let i = insertPosition + shadowElements.length; i < allElements.length; i++) {
          positionMap.set(allElements[i], i);
        }
      } else {
        const insertPosition = allElements.length;
        allElements.push(...shadowElements);
        shadowElements.forEach((el, i) => {
          positionMap.set(el, insertPosition + i);
        });
      }
      toProcess.push(...shadowElements);
    }
  }
  return allElements;
}
var focusableSelector = "input:not([type='hidden']):not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], button:not([disabled]), [tabindex], iframe, object, embed, area[href], audio[controls], video[controls], [contenteditable]:not([contenteditable='false']), details > summary:first-of-type";
var getFocusables = (container, options = {}) => {
  if (!container) return [];
  const { includeContainer = false, getShadowRoot } = options;
  const elements = Array.from(container.querySelectorAll(focusableSelector));
  const include = includeContainer == true || includeContainer == "if-empty" && elements.length === 0;
  if (include && isHTMLElement(container) && isFocusable(container)) {
    elements.unshift(container);
  }
  const focusableElements = [];
  for (const element of elements) {
    if (!isFocusable(element)) continue;
    if (isFrame(element) && element.contentDocument) {
      const frameBody = element.contentDocument.body;
      focusableElements.push(...getFocusables(frameBody, { getShadowRoot }));
      continue;
    }
    focusableElements.push(element);
  }
  if (getShadowRoot) {
    return collectElementsWithShadowDOM(focusableElements, getShadowRoot, isFocusable);
  }
  return focusableElements;
};
function isFocusable(element) {
  if (!isHTMLElement(element) || element.closest("[inert]")) return false;
  return element.matches(focusableSelector) && isElementVisible(element);
}
function getTabbables(container, options = {}) {
  if (!container) return [];
  const { includeContainer, getShadowRoot } = options;
  const elements = Array.from(container.querySelectorAll(focusableSelector));
  if (includeContainer && isTabbable(container)) {
    elements.unshift(container);
  }
  const tabbableElements = [];
  for (const element of elements) {
    if (!isTabbable(element)) continue;
    if (isFrame(element) && element.contentDocument) {
      const frameBody = element.contentDocument.body;
      tabbableElements.push(...getTabbables(frameBody, { getShadowRoot }));
      continue;
    }
    tabbableElements.push(element);
  }
  if (getShadowRoot) {
    const allElements = collectElementsWithShadowDOM(tabbableElements, getShadowRoot, isTabbable);
    if (!allElements.length && includeContainer) {
      return elements;
    }
    return allElements;
  }
  if (!tabbableElements.length && includeContainer) {
    return elements;
  }
  return tabbableElements;
}
function isTabbable(el) {
  if (isHTMLElement(el) && el.tabIndex > 0) return true;
  if (!isFocusable(el) || hasNegativeTabIndex(el)) return false;
  return isTabbableRadio(el);
}
function getTabIndex(node2) {
  if (node2.tabIndex < 0) {
    if ((NATURALLY_TABBABLE_REGEX.test(node2.localName) || isEditableElement(node2)) && !hasTabIndex(node2)) {
      return 0;
    }
  }
  return node2.tabIndex;
}
function getInitialFocus(options) {
  const { root, getInitialEl, filter, enabled = true } = options;
  if (!enabled) return;
  let node2 = typeof getInitialEl === "function" ? getInitialEl() : getInitialEl;
  node2 || (node2 = root == null ? void 0 : root.querySelector("[data-autofocus],[autofocus]"));
  if (!node2) {
    const tabbables = getTabbables(root).filter((el) => filter ? filter(el) : true);
    node2 = tabbables.find((el) => !el.hasAttribute("data-no-autofocus"));
  }
  return node2 || root || void 0;
}
var AnimationFrame = class _AnimationFrame {
  constructor() {
    __publicField$2(this, "id", null);
    __publicField$2(this, "fn_cleanup");
    __publicField$2(this, "cleanup", () => {
      this.cancel();
    });
  }
  static create() {
    return new _AnimationFrame();
  }
  request(fn) {
    this.cancel();
    this.id = globalThis.requestAnimationFrame(() => {
      this.id = null;
      this.fn_cleanup = fn == null ? void 0 : fn();
    });
  }
  cancel() {
    var _a2;
    if (this.id !== null) {
      globalThis.cancelAnimationFrame(this.id);
      this.id = null;
    }
    (_a2 = this.fn_cleanup) == null ? void 0 : _a2.call(this);
    this.fn_cleanup = void 0;
  }
  isActive() {
    return this.id !== null;
  }
};
function raf$1(fn) {
  const frame = AnimationFrame.create();
  frame.request(fn);
  return frame.cleanup;
}
function nextTick(fn) {
  const set = /* @__PURE__ */ new Set();
  function raf2(fn2) {
    const id2 = globalThis.requestAnimationFrame(fn2);
    set.add(() => globalThis.cancelAnimationFrame(id2));
  }
  raf2(() => raf2(fn));
  return function cleanup() {
    set.forEach((fn2) => fn2());
  };
}
function queueBeforeEvent(el, type, cb) {
  const cancelTimer = raf$1(() => {
    el.removeEventListener(type, exec, true);
    cb();
  });
  const exec = () => {
    cancelTimer();
    cb();
  };
  el.addEventListener(type, exec, { once: true, capture: true });
  return cancelTimer;
}
function observeChildrenImpl(node2, options) {
  const { callback: fn } = options;
  if (!node2) return;
  const win = node2.ownerDocument.defaultView || window;
  const obs = new win.MutationObserver(fn);
  obs.observe(node2, { childList: true, subtree: true });
  return () => obs.disconnect();
}
function observeChildren(nodeOrFn, options) {
  const { defer } = options;
  const func = defer ? raf$1 : (v) => v();
  const cleanups = [];
  cleanups.push(
    func(() => {
      const node2 = typeof nodeOrFn === "function" ? nodeOrFn() : nodeOrFn;
      cleanups.push(observeChildrenImpl(node2, options));
    })
  );
  return () => {
    cleanups.forEach((fn) => fn == null ? void 0 : fn());
  };
}
function clickIfLink(el) {
  const click = () => {
    const win = getWindow(el);
    el.dispatchEvent(new win.MouseEvent("click"));
  };
  if (isFirefox()) {
    queueBeforeEvent(el, "keyup", click);
  } else {
    queueMicrotask(click);
  }
}
function getNearestOverflowAncestor(el) {
  const parentNode = getParentNode$1(el);
  if (isRootElement(parentNode)) return getDocument(parentNode).body;
  if (isHTMLElement(parentNode) && isOverflowElement(parentNode)) return parentNode;
  return getNearestOverflowAncestor(parentNode);
}
var OVERFLOW_RE = /auto|scroll|overlay|hidden|clip/;
var nonOverflowValues = /* @__PURE__ */ new Set(["inline", "contents"]);
function isOverflowElement(el) {
  const win = getWindow(el);
  const { overflow, overflowX, overflowY, display } = win.getComputedStyle(el);
  return OVERFLOW_RE.test(overflow + overflowY + overflowX) && !nonOverflowValues.has(display);
}
var state = "default";
var userSelect = "";
var elementMap = /* @__PURE__ */ new WeakMap();
function disableTextSelectionImpl(options = {}) {
  const { target, doc } = options;
  const docNode = doc ?? document;
  const rootEl = docNode.documentElement;
  if (isIos()) {
    if (state === "default") {
      userSelect = rootEl.style.webkitUserSelect;
      rootEl.style.webkitUserSelect = "none";
    }
    state = "disabled";
  } else if (target) {
    elementMap.set(target, target.style.userSelect);
    target.style.userSelect = "none";
  }
  return () => restoreTextSelection({ target, doc: docNode });
}
function restoreTextSelection(options = {}) {
  const { target, doc } = options;
  const docNode = doc ?? document;
  const rootEl = docNode.documentElement;
  if (isIos()) {
    if (state !== "disabled") return;
    state = "restoring";
    setTimeout(() => {
      nextTick(() => {
        if (state === "restoring") {
          if (rootEl.style.webkitUserSelect === "none") {
            rootEl.style.webkitUserSelect = userSelect || "";
          }
          userSelect = "";
          state = "default";
        }
      });
    }, 300);
  } else {
    if (target && elementMap.has(target)) {
      const prevUserSelect = elementMap.get(target);
      if (target.style.userSelect === "none") {
        target.style.userSelect = prevUserSelect ?? "";
      }
      if (target.getAttribute("style") === "") {
        target.removeAttribute("style");
      }
      elementMap.delete(target);
    }
  }
}
function disableTextSelection(options = {}) {
  const { defer, target, ...restOptions } = options;
  const func = defer ? raf$1 : (v) => v();
  const cleanups = [];
  cleanups.push(
    func(() => {
      const node2 = typeof target === "function" ? target() : target;
      cleanups.push(disableTextSelectionImpl({ ...restOptions, target: node2 }));
    })
  );
  return () => {
    cleanups.forEach((fn) => fn == null ? void 0 : fn());
  };
}
function trackPointerMove(doc, handlers) {
  const { onPointerMove, onPointerUp } = handlers;
  const handleMove = (event) => {
    const point = getEventPoint(event);
    const distance = Math.sqrt(point.x ** 2 + point.y ** 2);
    const moveBuffer = event.pointerType === "touch" ? 10 : 5;
    if (distance < moveBuffer) return;
    if (event.pointerType === "mouse" && event.buttons === 0) {
      handleUp(event);
      return;
    }
    onPointerMove({ point, event });
  };
  const handleUp = (event) => {
    const point = getEventPoint(event);
    onPointerUp({ point, event });
  };
  const cleanups = [
    addDomEvent(doc, "pointermove", handleMove, false),
    addDomEvent(doc, "pointerup", handleUp, false),
    addDomEvent(doc, "pointercancel", handleUp, false),
    addDomEvent(doc, "contextmenu", handleUp, false),
    disableTextSelection({ doc })
  ];
  return () => {
    cleanups.forEach((cleanup) => cleanup());
  };
}
function queryAll(root, selector) {
  return Array.from((root == null ? void 0 : root.querySelectorAll(selector)) ?? []);
}
var defaultItemToId = (v) => v.id;
function itemById(v, id2, itemToId = defaultItemToId) {
  return v.find((item) => itemToId(item) === id2);
}
function indexOfId(v, id2, itemToId = defaultItemToId) {
  const item = itemById(v, id2, itemToId);
  return item ? v.indexOf(item) : -1;
}
function nextById(v, id2, loop = true) {
  let idx = indexOfId(v, id2);
  idx = loop ? (idx + 1) % v.length : Math.min(idx + 1, v.length - 1);
  return v[idx];
}
function prevById(v, id2, loop = true) {
  let idx = indexOfId(v, id2);
  if (idx === -1) return loop ? v[v.length - 1] : null;
  idx = loop ? (idx - 1 + v.length) % v.length : Math.max(0, idx - 1);
  return v[idx];
}
function createSharedResizeObserver(options) {
  const listeners = /* @__PURE__ */ new WeakMap();
  let observer;
  const entries = /* @__PURE__ */ new WeakMap();
  const getObserver = (win) => {
    if (observer) return observer;
    observer = new win.ResizeObserver((observedEntries) => {
      for (const entry of observedEntries) {
        entries.set(entry.target, entry);
        const elementListeners = listeners.get(entry.target);
        if (elementListeners) {
          for (const listener of elementListeners) {
            listener(entry);
          }
        }
      }
    });
    return observer;
  };
  const observe = (element, listener) => {
    let elementListeners = listeners.get(element) || /* @__PURE__ */ new Set();
    elementListeners.add(listener);
    listeners.set(element, elementListeners);
    const win = getWindow(element);
    getObserver(win).observe(element, options);
    return () => {
      const elementListeners2 = listeners.get(element);
      if (!elementListeners2) return;
      elementListeners2.delete(listener);
      if (elementListeners2.size === 0) {
        listeners.delete(element);
        getObserver(win).unobserve(element);
      }
    };
  };
  const unobserve = (element) => {
    listeners.delete(element);
    observer == null ? void 0 : observer.unobserve(element);
  };
  return {
    observe,
    unobserve
  };
}
var resizeObserverBorderBox = /* @__PURE__ */ createSharedResizeObserver({
  box: "border-box"
});
function setAttribute(el, attr, v) {
  const prev2 = el.getAttribute(attr);
  const exists = prev2 != null;
  if (prev2 === v) return noop;
  el.setAttribute(attr, v);
  return () => {
    if (!exists) {
      el.removeAttribute(attr);
    } else {
      el.setAttribute(attr, prev2);
    }
  };
}
function setStyle(el, style) {
  if (!el) return noop;
  const prev2 = Object.keys(style).reduce((acc, key) => {
    acc[key] = el.style.getPropertyValue(key);
    return acc;
  }, {});
  if (isEqual(prev2, style)) return noop;
  Object.assign(el.style, style);
  return () => {
    Object.assign(el.style, prev2);
    if (el.style.length === 0) {
      el.removeAttribute("style");
    }
  };
}
function setStyleProperty(el, prop, value) {
  if (!el) return noop;
  const prev2 = el.style.getPropertyValue(prop);
  if (prev2 === value) return noop;
  el.style.setProperty(prop, value);
  return () => {
    el.style.setProperty(prop, prev2);
    if (el.style.length === 0) {
      el.removeAttribute("style");
    }
  };
}
function isEqual(a, b) {
  return Object.keys(a).every((key) => a[key] === b[key]);
}
function waitForPromise(promise, controller, timeout) {
  const { signal } = controller;
  const wrappedPromise = new Promise((resolve, reject) => {
    const timeoutId = setTimeout(() => {
      reject(new Error(`Timeout of ${timeout}ms exceeded`));
    }, timeout);
    signal.addEventListener("abort", () => {
      clearTimeout(timeoutId);
      reject(new DOMException("Promise aborted", "AbortError"));
    });
    promise.then((result) => {
      if (!signal.aborted) {
        clearTimeout(timeoutId);
        resolve(result);
      }
    }).catch((error) => {
      if (!signal.aborted) {
        clearTimeout(timeoutId);
        reject(error);
      }
    });
  });
  const abort = () => controller.abort();
  return [wrappedPromise, abort];
}
function waitForElement(target, options) {
  const { timeout, rootNode } = options;
  const win = getWindow(rootNode);
  const doc = getDocument(rootNode);
  const controller = new win.AbortController();
  return waitForPromise(
    new Promise((resolve) => {
      const el = target();
      if (el) {
        resolve(el);
        return;
      }
      const observer = new win.MutationObserver(() => {
        const el2 = target();
        if (el2 && el2.isConnected) {
          observer.disconnect();
          resolve(el2);
        }
      });
      observer.observe(doc.body, {
        childList: true,
        subtree: true
      });
    }),
    controller,
    timeout
  );
}
function whenNode(nodeOrFn, fn, options = {}) {
  const { defer, onMissing } = options;
  const getNode = () => typeof nodeOrFn === "function" ? nodeOrFn() : nodeOrFn;
  const cleanups = [];
  const setup2 = (node22) => {
    if (!node22) return onMissing == null ? void 0 : onMissing();
    cleanups.push(fn(node22));
  };
  const node2 = getNode();
  if (!defer || node2) {
    setup2(node2);
  } else {
    let cancelled = false;
    cleanups.push(() => {
      cancelled = true;
    });
    queueMicrotask(() => {
      if (cancelled) return;
      const committed = getNode();
      if (committed) {
        setup2(committed);
        return;
      }
      cleanups.push(
        raf$1(() => {
          if (cancelled) return;
          setup2(getNode());
        })
      );
    });
  }
  return () => {
    cleanups.forEach((fn2) => fn2 == null ? void 0 : fn2());
  };
}
function createScope(props) {
  const getRootNode2 = () => {
    var _a2;
    return ((_a2 = props.getRootNode) == null ? void 0 : _a2.call(props)) ?? document;
  };
  const getDoc = () => getDocument(getRootNode2());
  const getWin = () => getDoc().defaultView ?? window;
  const getActiveElementFn = () => getActiveElement(getRootNode2());
  const getById = (id2) => getRootNode2().getElementById(id2);
  return {
    ...props,
    getRootNode: getRootNode2,
    getDoc,
    getWin,
    getActiveElement: getActiveElementFn,
    isActiveElement,
    getById
  };
}
function getRef(element) {
  var _a2, _b2;
  let getter = (_a2 = Object.getOwnPropertyDescriptor(element.props, "ref")) == null ? void 0 : _a2.get;
  let mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
  if (mayWarn) return element.ref;
  getter = (_b2 = Object.getOwnPropertyDescriptor(element, "ref")) == null ? void 0 : _b2.get;
  mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
  if (mayWarn) return element.props.ref;
  return element.props.ref || element.ref;
}
var REACT_LAZY_TYPE = Symbol.for("react.lazy");
function isLazyElement(children) {
  return typeof children === "object" && children !== null && "$$typeof" in children && children.$$typeof === REACT_LAZY_TYPE;
}
function getAsChild(children) {
  if (isValidElement(children)) return children;
  if (isLazyElement(children)) return Children.toArray(children).find(isValidElement);
}
var withAsChild = (Component) => {
  const Comp = memo$3(forwardRef((props, ref) => {
    const { asChild, children, ...restProps } = props;
    const onlyChild = asChild ? getAsChild(children) : void 0;
    const childRef = onlyChild ? getRef(onlyChild) : void 0;
    const composedRef = useComposedRefs(ref, childRef);
    if (!asChild) return createElement(Component, {
      ...restProps,
      ref
    }, children);
    if (!onlyChild) return null;
    return cloneElement(onlyChild, {
      ...mergeProps(restProps, onlyChild.props),
      ref: ref ? composedRef : childRef
    });
  }));
  Comp.displayName = Component.displayName || Component.name;
  return Comp;
};
var jsxFactory = () => {
  const cache2 = /* @__PURE__ */ new Map();
  return new Proxy(withAsChild, {
    apply(_target, _thisArg, argArray) {
      return withAsChild(argArray[0]);
    },
    get(_, element) {
      const asElement = element;
      if (!cache2.has(asElement)) cache2.set(asElement, withAsChild(asElement));
      return cache2.get(asElement);
    }
  });
};
var ark = jsxFactory();
var [LocaleContextProvider, useLocaleContext] = createContext$1({
  name: "LocaleContext",
  hookName: "useLocaleContext",
  providerName: "<LocaleProvider />",
  strict: false,
  defaultValue: {
    dir: "ltr",
    locale: "en-US"
  }
});
var __defProp$2 = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
  let target = {};
  for (var name in all) __defProp$2(target, name, {
    get: all[name],
    enumerable: true
  });
  __defProp$2(target, Symbol.toStringTag, { value: "Module" });
  return target;
};
var createSplitProps = () => (props, keys) => keys.reduce((previousValue, currentValue) => {
  const [target, source] = previousValue;
  const key = currentValue;
  if (source[key] !== void 0) target[key] = source[key];
  delete source[key];
  return [target, source];
}, [{}, { ...props }]);
var splitPresenceProps = (props) => createSplitProps()(props, [
  "hideMode",
  "immediate",
  "lazyMount",
  "onEnterComplete",
  "onExitComplete",
  "present",
  "skipAnimationOnMount",
  "unmountOnExit"
]);
var getActivity = (react) => Reflect.get(react, "Activity");
var Activity = getActivity(React);
var supportsActivity = Activity !== void 0;
function useEvent(callback, opts = {}) {
  const { sync = false } = opts;
  const callbackRef = useLatestRef(callback);
  return useCallback((...args) => {
    var _a2;
    if (sync) return queueMicrotask(() => {
      var _a3;
      return (_a3 = callbackRef.current) == null ? void 0 : _a3.call(callbackRef, ...args);
    });
    return (_a2 = callbackRef.current) == null ? void 0 : _a2.call(callbackRef, ...args);
  }, [sync, callbackRef]);
}
function useLatestRef(value) {
  const ref = useRef(value);
  ref.current = value;
  return ref;
}
var useSafeLayoutEffect$1 = typeof globalThis.document !== "undefined" ? useLayoutEffect : useEffect;
function useBindable(props) {
  const initial = props().value ?? props().defaultValue;
  const eq = props().isEqual ?? Object.is;
  const [initialValue] = useState(initial);
  const [value, setValue] = useState(initialValue);
  const controlled = props().value !== void 0;
  const valueRef = useRef(value);
  valueRef.current = controlled ? props().value : value;
  const prevValue = useRef(valueRef.current);
  useSafeLayoutEffect$1(() => {
    prevValue.current = valueRef.current;
  }, [value, props().value]);
  const setFn = (value2) => {
    var _a2, _b2;
    const prev2 = prevValue.current;
    const next2 = isFunction(value2) ? value2(prev2) : value2;
    if (props().debug) {
      console.log(`[bindable > ${props().debug}] setValue`, { next: next2, prev: prev2 });
    }
    if (!controlled) setValue(next2);
    if (!eq(next2, prev2)) {
      (_b2 = (_a2 = props()).onChange) == null ? void 0 : _b2.call(_a2, next2, prev2);
    }
  };
  function get() {
    return controlled ? props().value : value;
  }
  return {
    initial: initialValue,
    ref: valueRef,
    get,
    set(value2) {
      const exec = props().sync ? flushSync : identity;
      exec(() => setFn(value2));
    },
    invoke(nextValue, prevValue2) {
      var _a2, _b2;
      (_b2 = (_a2 = props()).onChange) == null ? void 0 : _b2.call(_a2, nextValue, prevValue2);
    },
    hash(value2) {
      var _a2, _b2;
      return ((_b2 = (_a2 = props()).hash) == null ? void 0 : _b2.call(_a2, value2)) ?? String(value2);
    }
  };
}
useBindable.cleanup = (fn) => {
  useEffect(() => fn, []);
};
useBindable.ref = (defaultValue) => {
  const value = useRef(defaultValue);
  return {
    get: () => value.current,
    set: (next2) => {
      value.current = next2;
    }
  };
};
function useConst(factory) {
  const ref = useRef(void 0);
  if (ref.current === void 0) {
    ref.current = factory();
  }
  return ref.current;
}
function useStableFn(fn) {
  const ref = useRef(fn);
  ref.current = fn;
  return useMemo(() => {
    return (...args) => ref.current(...args);
  }, []);
}
function useRefs(refs) {
  const ref = useRef(refs);
  return useConst(() => ({
    get(key) {
      return ref.current[key];
    },
    set(key, value) {
      ref.current[key] = value;
    }
  }));
}
var useTrack = (deps, effect) => {
  const render = useRef(false);
  const called = useRef(false);
  useEffect(() => {
    const mounted = render.current;
    const run = mounted && called.current;
    if (run) return effect();
    called.current = true;
  }, [...(deps ?? []).map((d) => typeof d === "function" ? d() : d)]);
  useEffect(() => {
    render.current = true;
    return () => {
      render.current = false;
    };
  }, []);
};
function useMachine(machine2, userProps = {}) {
  var _a2, _b2, _c2, _d2;
  const scope = useMemo(() => {
    const { id: id2, ids, getRootNode: getRootNode2 } = userProps;
    return createScope({ id: id2, ids, getRootNode: getRootNode2 });
  }, [userProps]);
  const debug = (...args) => {
    if (machine2.debug) console.log(...args);
  };
  const props = ((_a2 = machine2.props) == null ? void 0 : _a2.call(machine2, { props: compact(userProps), scope })) ?? userProps;
  const prop = useProp(props);
  const context = (_b2 = machine2.context) == null ? void 0 : _b2.call(machine2, {
    prop,
    bindable: useBindable,
    scope,
    flush,
    getContext() {
      return ctx;
    },
    getComputed() {
      return computed;
    },
    getRefs() {
      return refs;
    },
    getEvent() {
      return getEvent();
    }
  });
  const contextRef = useLiveRef(context);
  const ctx = useConst(() => ({
    get(key) {
      var _a3;
      return (_a3 = contextRef.current) == null ? void 0 : _a3[key].ref.current;
    },
    set(key, value) {
      var _a3;
      (_a3 = contextRef.current) == null ? void 0 : _a3[key].set(value);
    },
    initial(key) {
      var _a3;
      return (_a3 = contextRef.current) == null ? void 0 : _a3[key].initial;
    },
    hash(key) {
      var _a3, _b3;
      const current = (_a3 = contextRef.current) == null ? void 0 : _a3[key].get();
      return (_b3 = contextRef.current) == null ? void 0 : _b3[key].hash(current);
    }
  }));
  const effects = useRef(/* @__PURE__ */ new Map());
  const transitionRef = useRef(null);
  const previousEventRef = useRef(null);
  const eventRef = useRef({ type: "" });
  const getEvent = () => ({
    ...eventRef.current,
    current() {
      return eventRef.current;
    },
    previous() {
      return previousEventRef.current;
    }
  });
  const getState = () => ({
    ...state2,
    matches(...values) {
      return values.some((value) => matchesState(state2.ref.current, value));
    },
    hasTag(tag) {
      return hasTag(machine2, state2.ref.current, tag);
    }
  });
  const refs = useRefs(((_c2 = machine2.refs) == null ? void 0 : _c2.call(machine2, { prop, context: ctx })) ?? {});
  const send = useStableFn((event) => {
    queueMicrotask(() => {
      if (statusRef.current !== MachineStatus.Started) return;
      previousEventRef.current = eventRef.current;
      eventRef.current = event;
      const currentState = getCurrentState();
      const { transitions, source } = findTransition(machine2, currentState, event.type);
      const transition = choose(transitions);
      if (!transition) return;
      transitionRef.current = transition;
      const target = resolveStateValue(machine2, transition.target ?? currentState, source);
      debug("transition", event.type, transition.target || currentState, `(${transition.actions})`);
      const changed = target !== currentState;
      if (changed) {
        flushSync(() => state2.set(target));
      } else if (transition.reenter) {
        state2.invoke(currentState, currentState);
      } else {
        action(transition.actions ?? []);
      }
    });
  });
  const computed = useStableFn((key) => {
    ensure(machine2.computed, () => `[zag-js] No computed object found on machine`);
    const fn = machine2.computed[key];
    return fn({
      context: ctx,
      event: getEvent(),
      prop,
      refs,
      scope,
      computed
    });
  });
  const getParams = () => ({
    state: getState(),
    context: ctx,
    event: getEvent(),
    prop,
    send,
    action,
    guard,
    track: useTrack,
    refs,
    computed,
    flush,
    scope,
    choose
  });
  const action = (keys) => {
    const strs = isFunction(keys) ? keys(getParams()) : keys;
    if (!strs) return;
    const fns = strs.map((s) => {
      var _a3, _b3;
      const fn = (_b3 = (_a3 = machine2.implementations) == null ? void 0 : _a3.actions) == null ? void 0 : _b3[s];
      if (!fn) warn(`[zag-js] No implementation found for action "${JSON.stringify(s)}"`);
      return fn;
    });
    for (const fn of fns) {
      fn == null ? void 0 : fn(getParams());
    }
  };
  const guard = (str) => {
    var _a3, _b3;
    if (isFunction(str)) return str(getParams());
    const fn = (_b3 = (_a3 = machine2.implementations) == null ? void 0 : _a3.guards) == null ? void 0 : _b3[str];
    if (!fn) warn(`[zag-js] No implementation found for guard "${JSON.stringify(str)}"`);
    return fn == null ? void 0 : fn(getParams());
  };
  const effect = (keys) => {
    const strs = isFunction(keys) ? keys(getParams()) : keys;
    if (!strs) return;
    const fns = strs.map((s) => {
      var _a3, _b3;
      const fn = (_b3 = (_a3 = machine2.implementations) == null ? void 0 : _a3.effects) == null ? void 0 : _b3[s];
      if (!fn) warn(`[zag-js] No implementation found for effect "${JSON.stringify(s)}"`);
      return fn;
    });
    const cleanups = [];
    for (const fn of fns) {
      const cleanup = fn == null ? void 0 : fn(getParams());
      if (cleanup) cleanups.push(cleanup);
    }
    return () => cleanups.forEach((fn) => fn == null ? void 0 : fn());
  };
  const choose = (transitions) => {
    return toArray(transitions).find((t) => {
      let result = !t.guard;
      if (isString(t.guard)) result = !!guard(t.guard);
      else if (isFunction(t.guard)) result = t.guard(getParams());
      return result;
    });
  };
  const state2 = useBindable(() => ({
    defaultValue: resolveStateValue(machine2, machine2.initialState({ prop })),
    onChange(nextState, prevState) {
      var _a3, _b3;
      const { exiting, entering } = getExitEnterStates(machine2, prevState, nextState, (_a3 = transitionRef.current) == null ? void 0 : _a3.reenter);
      exiting.forEach((item) => {
        const exitEffects = effects.current.get(item.path);
        exitEffects == null ? void 0 : exitEffects();
        effects.current.delete(item.path);
      });
      exiting.forEach((item) => {
        var _a4;
        action((_a4 = item.state) == null ? void 0 : _a4.exit);
      });
      action((_b3 = transitionRef.current) == null ? void 0 : _b3.actions);
      entering.forEach((item) => {
        var _a4;
        const cleanup = effect((_a4 = item.state) == null ? void 0 : _a4.effects);
        if (cleanup) {
          const existing = effects.current.get(item.path);
          effects.current.set(item.path, existing ? callAll(existing, cleanup) : cleanup);
        }
      });
      if (prevState === INIT_STATE) {
        action(machine2.entry);
        const cleanup = effect(machine2.effects);
        if (cleanup) {
          const existing = effects.current.get(INIT_STATE);
          effects.current.set(INIT_STATE, existing ? callAll(existing, cleanup) : cleanup);
        }
      }
      entering.forEach((item) => {
        var _a4;
        action((_a4 = item.state) == null ? void 0 : _a4.entry);
      });
    }
  }));
  const hydratedStateRef = useRef(void 0);
  const statusRef = useRef(MachineStatus.NotStarted);
  const getStatus = useStableFn(() => statusRef.current);
  useSafeLayoutEffect$1(() => {
    queueMicrotask(() => {
      const started = statusRef.current === MachineStatus.Started;
      statusRef.current = MachineStatus.Started;
      debug(started ? "rehydrating..." : "initializing...");
      const initialState = hydratedStateRef.current ?? state2.initial;
      state2.invoke(initialState, started ? state2.get() : INIT_STATE);
    });
    const fns = effects.current;
    return () => {
      const currentState = getCurrentState();
      debug("unmounting...");
      hydratedStateRef.current = currentState;
      statusRef.current = MachineStatus.Stopped;
      fns.forEach((fn) => fn == null ? void 0 : fn());
      effects.current = /* @__PURE__ */ new Map();
      transitionRef.current = null;
      queueMicrotask(() => {
        action(machine2.exit);
        statusRef.current = MachineStatus.Stopped;
      });
    };
  }, []);
  const getCurrentState = () => {
    if ("ref" in state2) return state2.ref.current;
    return state2.get();
  };
  (_d2 = machine2.watch) == null ? void 0 : _d2.call(machine2, getParams());
  return {
    state: getState(),
    send,
    context: ctx,
    prop,
    scope,
    refs,
    computed,
    event: getEvent(),
    getStatus
  };
}
function useLiveRef(value) {
  const ref = useRef(value);
  ref.current = value;
  return ref;
}
function useProp(value) {
  const ref = useLiveRef(value);
  return useStableFn(function get(key) {
    return ref.current[key];
  });
}
function flush(fn) {
  queueMicrotask(() => {
    flushSync(() => fn());
  });
}
function createNormalizer(fn) {
  return new Proxy({}, {
    get(_target, key) {
      if (key === "style")
        return (props) => {
          return fn({ style: props }).style;
        };
      return fn;
    }
  });
}
var normalizeProps = createNormalizer((v) => v);
function connect$5(service, _normalize) {
  const { state: state2, send, context } = service;
  const present = state2.matches("mounted", "unmountSuspended");
  return {
    skip: !context.get("initial"),
    present,
    setNode(node2) {
      if (!node2) return;
      send({ type: "NODE.SET", node: node2 });
    },
    unmount() {
      send({ type: "UNMOUNT" });
    }
  };
}
var machine$5 = createMachine$1({
  props({ props }) {
    return { ...props, present: !!props.present };
  },
  initialState({ prop }) {
    return prop("present") ? "mounted" : "unmounted";
  },
  refs() {
    return {
      node: null,
      styles: null
    };
  },
  context({ bindable }) {
    return {
      unmountAnimationName: bindable(() => ({ defaultValue: null })),
      prevAnimationName: bindable(() => ({ defaultValue: null })),
      present: bindable(() => ({ defaultValue: false })),
      initial: bindable(() => ({
        sync: true,
        defaultValue: false
      }))
    };
  },
  exit: ["cleanupNode"],
  watch({ track, prop, send }) {
    track([() => prop("present")], () => {
      send({ type: "PRESENCE.CHANGED" });
    });
  },
  on: {
    "NODE.SET": {
      actions: ["setupNode"]
    },
    "PRESENCE.CHANGED": {
      actions: ["setInitial", "syncPresence"]
    }
  },
  states: {
    mounted: {
      effects: ["trackEnterAnimation"],
      on: {
        UNMOUNT: {
          target: "unmounted",
          actions: ["clearPrevAnimationName", "invokeOnExitComplete"]
        },
        "UNMOUNT.SUSPEND": {
          target: "unmountSuspended"
        }
      }
    },
    unmountSuspended: {
      effects: ["trackExitAnimation"],
      on: {
        MOUNT: {
          target: "mounted",
          actions: ["setPrevAnimationName"]
        },
        UNMOUNT: {
          target: "unmounted",
          actions: ["clearPrevAnimationName", "invokeOnExitComplete"]
        }
      }
    },
    unmounted: {
      on: {
        MOUNT: {
          target: "mounted",
          actions: ["setPrevAnimationName"]
        }
      }
    }
  },
  implementations: {
    actions: {
      setInitial: ({ context }) => {
        if (context.get("initial")) return;
        queueMicrotask(() => {
          context.set("initial", true);
        });
      },
      invokeOnExitComplete: ({ prop, refs }) => {
        var _a2;
        (_a2 = prop("onExitComplete")) == null ? void 0 : _a2();
        const node2 = refs.get("node");
        if (!node2) return;
        const win = getWindow(node2);
        const event = new win.CustomEvent("exitcomplete", { bubbles: false });
        node2.dispatchEvent(event);
      },
      setupNode: ({ refs, event }) => {
        if (refs.get("node") === event.node) return;
        refs.set("node", event.node);
        refs.set("styles", getComputedStyle(event.node));
      },
      cleanupNode: ({ refs }) => {
        refs.set("node", null);
        refs.set("styles", null);
      },
      syncPresence: ({ context, refs, send, prop }) => {
        const presentProp = prop("present");
        if (presentProp) {
          return send({ type: "MOUNT", src: "presence.changed" });
        }
        const node2 = refs.get("node");
        if (!presentProp && (node2 == null ? void 0 : node2.ownerDocument.visibilityState) === "hidden") {
          return send({ type: "UNMOUNT", src: "visibilitychange" });
        }
        raf$1(() => {
          var _a2, _b2;
          if (prop("present")) return;
          const animationName = getAnimationName(refs.get("styles"));
          context.set("unmountAnimationName", animationName);
          if (animationName === "none" || animationName === context.get("prevAnimationName") || ((_a2 = refs.get("styles")) == null ? void 0 : _a2.display) === "none" || ((_b2 = refs.get("styles")) == null ? void 0 : _b2.animationDuration) === "0s") {
            send({ type: "UNMOUNT", src: "presence.changed" });
          } else {
            send({ type: "UNMOUNT.SUSPEND" });
          }
        });
      },
      setPrevAnimationName: ({ context, refs }) => {
        raf$1(() => {
          context.set("prevAnimationName", getAnimationName(refs.get("styles")));
        });
      },
      clearPrevAnimationName: ({ context }) => {
        context.set("prevAnimationName", null);
      }
    },
    effects: {
      trackEnterAnimation: ({ context, refs, prop }) => {
        if (!prop("onEnterComplete") || !context.get("initial")) return;
        let cancel;
        const track = () => {
          cancel = raf$1(() => {
            var _a2;
            const node2 = refs.get("node");
            if (!node2 || !node2.isConnected) {
              track();
              return;
            }
            const styles = getComputedStyle(node2);
            const animationName = getAnimationName(styles);
            if (animationName === "none" || styles.display === "none" || styles.animationDuration === "0s") {
              (_a2 = prop("onEnterComplete")) == null ? void 0 : _a2();
              return;
            }
            const onEnd = (event) => {
              var _a3;
              const target = getEventTarget(event);
              if (target !== node2 || !prop("present")) return;
              node2.removeEventListener("animationend", onEnd);
              (_a3 = prop("onEnterComplete")) == null ? void 0 : _a3();
            };
            node2.addEventListener("animationend", onEnd);
            return () => {
              node2.removeEventListener("animationend", onEnd);
            };
          });
        };
        track();
        return () => cancel == null ? void 0 : cancel();
      },
      trackExitAnimation: ({ context, refs, send, prop }) => {
        const node2 = refs.get("node");
        if (!node2) return;
        const onStart = (event) => {
          var _a2, _b2;
          const target = ((_b2 = (_a2 = event.composedPath) == null ? void 0 : _a2.call(event)) == null ? void 0 : _b2[0]) ?? event.target;
          if (target === node2) {
            context.set("prevAnimationName", getAnimationName(refs.get("styles")));
          }
        };
        const onEnd = (event) => {
          const animationName = getAnimationName(refs.get("styles"));
          const target = getEventTarget(event);
          if (target === node2 && animationName === context.get("unmountAnimationName") && !prop("present")) {
            send({ type: "UNMOUNT", src: "animationend" });
          }
        };
        const onCancel = (event) => {
          const target = getEventTarget(event);
          if (target === node2 && !prop("present")) {
            send({ type: "UNMOUNT", src: "animationcancel" });
          }
        };
        node2.addEventListener("animationstart", onStart);
        node2.addEventListener("animationcancel", onCancel);
        node2.addEventListener("animationend", onEnd);
        const cleanupStyles = setStyle(node2, { animationFillMode: "forwards" });
        return () => {
          node2.removeEventListener("animationstart", onStart);
          node2.removeEventListener("animationcancel", onCancel);
          node2.removeEventListener("animationend", onEnd);
          nextTick(() => cleanupStyles());
        };
      }
    }
  }
});
function getAnimationName(styles) {
  return (styles == null ? void 0 : styles.animationName) || "none";
}
var usePresence = (props = {}) => {
  const { lazyMount, unmountOnExit, hideMode = "display-none", present, skipAnimationOnMount = false, ...rest } = props;
  const wasEverPresent = useRef(false);
  const machineProps = {
    ...rest,
    present,
    onEnterComplete: useEvent(props.onEnterComplete),
    onExitComplete: useEvent(props.onExitComplete)
  };
  const service = useMachine(machine$5, machineProps);
  const api = connect$5(service);
  if (api.present) wasEverPresent.current = true;
  const unmounted = !api.present && !wasEverPresent.current && lazyMount || unmountOnExit && !api.present && wasEverPresent.current;
  const resolvedHideMode = hideMode === "activity" && supportsActivity ? "activity" : "display-none";
  const getPresenceProps = () => ({
    "data-state": api.skip && skipAnimationOnMount ? void 0 : present ? "open" : "closed",
    hidden: resolvedHideMode === "activity" ? false : !api.present
  });
  return {
    ref: api.setNode,
    getPresenceProps,
    present: api.present,
    unmounted,
    hideMode: resolvedHideMode
  };
};
var PresenceGate = (props) => {
  const { presence, children } = props;
  if (presence.unmounted) return null;
  if (presence.hideMode === "activity" && Activity) return /* @__PURE__ */ jsx$1(Activity, {
    mode: presence.present ? "visible" : "hidden",
    children
  });
  return children;
};
var [PresenceProvider, usePresenceContext] = createContext$1({
  name: "PresenceContext",
  hookName: "usePresenceContext",
  providerName: "<PresenceProvider />"
});
const Span = chakra("span");
Span.displayName = "Span";
var createAnatomy = (name, parts2 = []) => ({
  parts: (...values) => {
    if (isEmpty(parts2)) {
      return createAnatomy(name, values);
    }
    throw new Error("createAnatomy().parts(...) should only be called once. Did you mean to use .extendWith(...) ?");
  },
  extendWith: (...values) => createAnatomy(name, [...parts2, ...values]),
  omit: (...values) => createAnatomy(name, parts2.filter((part) => !values.includes(part))),
  rename: (newName) => createAnatomy(newName, parts2),
  keys: () => parts2,
  build: () => [...new Set(parts2)].reduce(
    (prev2, part) => Object.assign(prev2, {
      [part]: {
        selector: [
          `&[data-scope="${toKebabCase$1(name)}"][data-part="${toKebabCase$1(part)}"]`,
          `& [data-scope="${toKebabCase$1(name)}"][data-part="${toKebabCase$1(part)}"]`
        ].join(", "),
        attrs: { "data-scope": toKebabCase$1(name), "data-part": toKebabCase$1(part) }
      }
    }),
    {}
  )
});
var toKebabCase$1 = (value) => value.replace(/([A-Z])([A-Z])/g, "$1-$2").replace(/([a-z])([A-Z])/g, "$1-$2").replace(/[\s_]+/g, "-").toLowerCase();
var isEmpty = (v) => v.length === 0;
var anatomy$t = createAnatomy("accordion").parts("root", "item", "itemTrigger", "itemContent", "itemIndicator");
var parts$5 = anatomy$t.build();
var getRootId$3 = (ctx) => {
  var _a2;
  return ((_a2 = ctx.ids) == null ? void 0 : _a2.root) ?? `accordion:${ctx.id}`;
};
var getItemId = (ctx, value) => {
  var _a2, _b2;
  return ((_b2 = (_a2 = ctx.ids) == null ? void 0 : _a2.item) == null ? void 0 : _b2.call(_a2, value)) ?? `accordion:${ctx.id}:item:${value}`;
};
var getItemContentId = (ctx, value) => {
  var _a2, _b2;
  return ((_b2 = (_a2 = ctx.ids) == null ? void 0 : _a2.itemContent) == null ? void 0 : _b2.call(_a2, value)) ?? `accordion:${ctx.id}:content:${value}`;
};
var getItemTriggerId = (ctx, value) => {
  var _a2, _b2;
  return ((_b2 = (_a2 = ctx.ids) == null ? void 0 : _a2.itemTrigger) == null ? void 0 : _b2.call(_a2, value)) ?? `accordion:${ctx.id}:trigger:${value}`;
};
var getRootEl$1 = (ctx) => ctx.getById(getRootId$3(ctx));
var getTriggerEls$1 = (ctx) => {
  const selector = `[data-controls]${getByOwnerId(getRootId$3(ctx))}:not([disabled])`;
  return queryAll(getRootEl$1(ctx), selector);
};
var getFirstTriggerEl$1 = (ctx) => first(getTriggerEls$1(ctx));
var getLastTriggerEl$1 = (ctx) => last(getTriggerEls$1(ctx));
var getNextTriggerEl$1 = (ctx, id2) => nextById(getTriggerEls$1(ctx), getItemTriggerId(ctx, id2));
var getPrevTriggerEl$1 = (ctx, id2) => prevById(getTriggerEls$1(ctx), getItemTriggerId(ctx, id2));
function connect$4(service, normalize2) {
  const { send, context, prop, scope, computed } = service;
  const focusedValue = context.get("focusedValue");
  const value = context.get("value");
  const multiple = prop("multiple");
  function setValue(value2) {
    let nextValue = value2;
    if (!multiple && nextValue.length > 1) {
      nextValue = [nextValue[0]];
    }
    send({ type: "VALUE.SET", value: nextValue });
  }
  function getItemState(props) {
    return {
      expanded: value.includes(props.value),
      focused: focusedValue === props.value,
      disabled: Boolean(props.disabled ?? prop("disabled"))
    };
  }
  return {
    focusedValue,
    value,
    setValue,
    getItemState,
    getRootProps() {
      return normalize2.element({
        ...parts$5.root.attrs,
        dir: prop("dir"),
        id: getRootId$3(scope),
        "data-orientation": prop("orientation")
      });
    },
    getItemProps(props) {
      const itemState = getItemState(props);
      return normalize2.element({
        ...parts$5.item.attrs,
        dir: prop("dir"),
        id: getItemId(scope, props.value),
        "data-state": itemState.expanded ? "open" : "closed",
        "data-focus": dataAttr$1(itemState.focused),
        "data-disabled": dataAttr$1(itemState.disabled),
        "data-orientation": prop("orientation")
      });
    },
    getItemContentProps(props) {
      const itemState = getItemState(props);
      return normalize2.element({
        ...parts$5.itemContent.attrs,
        dir: prop("dir"),
        role: "region",
        id: getItemContentId(scope, props.value),
        "aria-labelledby": getItemTriggerId(scope, props.value),
        hidden: !itemState.expanded,
        "data-state": itemState.expanded ? "open" : "closed",
        "data-disabled": dataAttr$1(itemState.disabled),
        "data-focus": dataAttr$1(itemState.focused),
        "data-orientation": prop("orientation")
      });
    },
    getItemIndicatorProps(props) {
      const itemState = getItemState(props);
      return normalize2.element({
        ...parts$5.itemIndicator.attrs,
        dir: prop("dir"),
        "aria-hidden": true,
        "data-state": itemState.expanded ? "open" : "closed",
        "data-disabled": dataAttr$1(itemState.disabled),
        "data-focus": dataAttr$1(itemState.focused),
        "data-orientation": prop("orientation")
      });
    },
    getItemTriggerProps(props) {
      const { value: value2 } = props;
      const itemState = getItemState(props);
      return normalize2.button({
        ...parts$5.itemTrigger.attrs,
        type: "button",
        dir: prop("dir"),
        id: getItemTriggerId(scope, value2),
        "aria-controls": getItemContentId(scope, value2),
        "data-controls": getItemContentId(scope, value2),
        "aria-expanded": itemState.expanded,
        disabled: itemState.disabled,
        "data-orientation": prop("orientation"),
        "data-state": itemState.expanded ? "open" : "closed",
        "data-focus": dataAttr$1(itemState.focused),
        "data-ownedby": getRootId$3(scope),
        onFocus() {
          if (itemState.disabled) return;
          send({ type: "TRIGGER.FOCUS", value: value2 });
        },
        onBlur() {
          if (itemState.disabled) return;
          send({ type: "TRIGGER.BLUR" });
        },
        onClick(event) {
          if (itemState.disabled) return;
          if (isSafari()) {
            event.currentTarget.focus();
          }
          send({ type: "TRIGGER.CLICK", value: value2 });
        },
        onKeyDown(event) {
          if (event.defaultPrevented) return;
          if (itemState.disabled) return;
          const keyMap2 = {
            ArrowDown() {
              if (computed("isHorizontal")) return;
              send({ type: "GOTO.NEXT", value: value2 });
            },
            ArrowUp() {
              if (computed("isHorizontal")) return;
              send({ type: "GOTO.PREV", value: value2 });
            },
            ArrowRight() {
              if (!computed("isHorizontal")) return;
              send({ type: "GOTO.NEXT", value: value2 });
            },
            ArrowLeft() {
              if (!computed("isHorizontal")) return;
              send({ type: "GOTO.PREV", value: value2 });
            },
            Home() {
              send({ type: "GOTO.FIRST", value: value2 });
            },
            End() {
              send({ type: "GOTO.LAST", value: value2 });
            }
          };
          const key = getEventKey(event, {
            dir: prop("dir"),
            orientation: prop("orientation")
          });
          const exec = keyMap2[key];
          if (exec) {
            exec(event);
            event.preventDefault();
          }
        }
      });
    }
  };
}
var { and, not } = createGuards();
var machine$4 = createMachine$1({
  props({ props }) {
    return {
      collapsible: false,
      multiple: false,
      orientation: "vertical",
      defaultValue: [],
      ...props
    };
  },
  initialState() {
    return "idle";
  },
  context({ prop, bindable }) {
    return {
      focusedValue: bindable(() => ({
        defaultValue: null,
        sync: true,
        onChange(value) {
          var _a2;
          (_a2 = prop("onFocusChange")) == null ? void 0 : _a2({ value });
        }
      })),
      value: bindable(() => ({
        defaultValue: prop("defaultValue"),
        value: prop("value"),
        onChange(value) {
          var _a2;
          (_a2 = prop("onValueChange")) == null ? void 0 : _a2({ value });
        }
      }))
    };
  },
  computed: {
    isHorizontal: ({ prop }) => prop("orientation") === "horizontal"
  },
  on: {
    "VALUE.SET": {
      actions: ["setValue"]
    }
  },
  states: {
    idle: {
      on: {
        "TRIGGER.FOCUS": {
          target: "focused",
          actions: ["setFocusedValue"]
        }
      }
    },
    focused: {
      on: {
        "GOTO.NEXT": {
          actions: ["focusNextTrigger"]
        },
        "GOTO.PREV": {
          actions: ["focusPrevTrigger"]
        },
        "TRIGGER.CLICK": [
          {
            guard: and("isExpanded", "canToggle"),
            actions: ["collapse"]
          },
          {
            guard: not("isExpanded"),
            actions: ["expand"]
          }
        ],
        "GOTO.FIRST": {
          actions: ["focusFirstTrigger"]
        },
        "GOTO.LAST": {
          actions: ["focusLastTrigger"]
        },
        "TRIGGER.BLUR": {
          target: "idle",
          actions: ["clearFocusedValue"]
        }
      }
    }
  },
  implementations: {
    guards: {
      canToggle: ({ prop }) => !!prop("collapsible") || !!prop("multiple"),
      isExpanded: ({ context, event }) => context.get("value").includes(event.value)
    },
    actions: {
      collapse({ context, prop, event }) {
        const next2 = prop("multiple") ? remove(context.get("value"), event.value) : [];
        context.set("value", next2);
      },
      expand({ context, prop, event }) {
        const next2 = prop("multiple") ? add$1(context.get("value"), event.value) : [event.value];
        context.set("value", next2);
      },
      focusFirstTrigger({ scope }) {
        var _a2;
        (_a2 = getFirstTriggerEl$1(scope)) == null ? void 0 : _a2.focus();
      },
      focusLastTrigger({ scope }) {
        var _a2;
        (_a2 = getLastTriggerEl$1(scope)) == null ? void 0 : _a2.focus();
      },
      focusNextTrigger({ context, scope }) {
        const focusedValue = context.get("focusedValue");
        if (!focusedValue) return;
        const triggerEl = getNextTriggerEl$1(scope, focusedValue);
        triggerEl == null ? void 0 : triggerEl.focus();
      },
      focusPrevTrigger({ context, scope }) {
        const focusedValue = context.get("focusedValue");
        if (!focusedValue) return;
        const triggerEl = getPrevTriggerEl$1(scope, focusedValue);
        triggerEl == null ? void 0 : triggerEl.focus();
      },
      setFocusedValue({ context, event }) {
        context.set("focusedValue", event.value);
      },
      clearFocusedValue({ context }) {
        context.set("focusedValue", null);
      },
      setValue({ context, event }) {
        context.set("value", event.value);
      },
      coarseValue({ context, prop }) {
        if (!prop("multiple") && context.get("value").length > 1) {
          warn(`The value of accordion should be a single value when multiple is false.`);
          context.set("value", [context.get("value")[0]]);
        }
      }
    }
  }
});
var anatomy$s = createAnatomy("avatar").parts("root", "image", "fallback");
anatomy$s.build();
var counterMap = /* @__PURE__ */ new WeakMap();
var uncontrolledNodes = /* @__PURE__ */ new WeakMap();
var markerMap = {};
var lockCount = 0;
var unwrapHost = (node2) => node2 && (node2.host || unwrapHost(node2.parentNode));
var correctTargets = (parent, targets) => targets.map((target) => {
  if (parent.contains(target)) return target;
  const correctedTarget = unwrapHost(target);
  if (correctedTarget && parent.contains(correctedTarget)) {
    return correctedTarget;
  }
  console.error("[zag-js > ariaHidden] target", target, "in not contained inside", parent, ". Doing nothing");
  return null;
}).filter((x) => Boolean(x));
var ignoreableNodes = /* @__PURE__ */ new Set(["script", "output", "status", "next-route-announcer"]);
var isIgnoredNode = (node2) => {
  if (ignoreableNodes.has(node2.localName)) return true;
  if (node2.role === "status") return true;
  if (node2.hasAttribute("aria-live")) return true;
  return node2.matches("[data-live-announcer]");
};
var walkTreeOutside = (originalTarget, props) => {
  const { parentNode, markerName, controlAttribute, explicitBooleanValue, followControlledElements = true } = props;
  const targets = correctTargets(parentNode, Array.isArray(originalTarget) ? originalTarget : [originalTarget]);
  markerMap[markerName] || (markerMap[markerName] = /* @__PURE__ */ new WeakMap());
  const markerCounter = markerMap[markerName];
  const hiddenNodes = [];
  const elementsToKeep = /* @__PURE__ */ new Set();
  const elementsToStop = new Set(targets);
  const keep = (el) => {
    if (!el || elementsToKeep.has(el)) return;
    elementsToKeep.add(el);
    keep(el.parentNode);
  };
  targets.forEach((target) => {
    keep(target);
    if (followControlledElements && isHTMLElement(target)) {
      findControlledElements(target, (controlledElement) => {
        keep(controlledElement);
      });
    }
  });
  const deep = (parent) => {
    if (!parent || elementsToStop.has(parent)) {
      return;
    }
    Array.prototype.forEach.call(parent.children, (node2) => {
      if (elementsToKeep.has(node2)) {
        deep(node2);
      } else {
        try {
          if (isIgnoredNode(node2)) return;
          const attr = node2.getAttribute(controlAttribute);
          const alreadyHidden = explicitBooleanValue ? attr === "true" : attr !== null && attr !== "false";
          const counterValue = (counterMap.get(node2) || 0) + 1;
          const markerValue = (markerCounter.get(node2) || 0) + 1;
          counterMap.set(node2, counterValue);
          markerCounter.set(node2, markerValue);
          hiddenNodes.push(node2);
          if (counterValue === 1 && alreadyHidden) {
            uncontrolledNodes.set(node2, true);
          }
          if (markerValue === 1) {
            node2.setAttribute(markerName, "");
          }
          if (!alreadyHidden) {
            node2.setAttribute(controlAttribute, explicitBooleanValue ? "true" : "");
          }
        } catch (e) {
          console.error("[zag-js > ariaHidden] cannot operate on ", node2, e);
        }
      }
    });
  };
  deep(parentNode);
  elementsToKeep.clear();
  lockCount++;
  return () => {
    hiddenNodes.forEach((node2) => {
      const counterValue = counterMap.get(node2) - 1;
      const markerValue = markerCounter.get(node2) - 1;
      counterMap.set(node2, counterValue);
      markerCounter.set(node2, markerValue);
      if (!counterValue) {
        if (!uncontrolledNodes.has(node2)) {
          node2.removeAttribute(controlAttribute);
        }
        uncontrolledNodes.delete(node2);
      }
      if (!markerValue) {
        node2.removeAttribute(markerName);
      }
    });
    lockCount--;
    if (!lockCount) {
      counterMap = /* @__PURE__ */ new WeakMap();
      counterMap = /* @__PURE__ */ new WeakMap();
      uncontrolledNodes = /* @__PURE__ */ new WeakMap();
      markerMap = {};
    }
  };
};
var getParentNode = (originalTarget) => {
  const target = Array.isArray(originalTarget) ? originalTarget[0] : originalTarget;
  return target.ownerDocument.body;
};
var hideOthers = (originalTarget, parentNode = getParentNode(originalTarget), markerName = "data-aria-hidden", followControlledElements = true) => {
  if (!parentNode) return;
  return walkTreeOutside(originalTarget, {
    parentNode,
    markerName,
    controlAttribute: "aria-hidden",
    explicitBooleanValue: true,
    followControlledElements
  });
};
var raf = (fn) => {
  const frameId = requestAnimationFrame(() => fn());
  return () => cancelAnimationFrame(frameId);
};
function ariaHidden(targetsOrFn, options = {}) {
  const { defer = true } = options;
  const func = defer ? raf : (v) => v();
  const cleanups = [];
  cleanups.push(
    func(() => {
      const targets = typeof targetsOrFn === "function" ? targetsOrFn() : targetsOrFn;
      const elements = targets.filter(Boolean);
      if (elements.length === 0) return;
      cleanups.push(hideOthers(elements));
    })
  );
  return () => {
    cleanups.forEach((fn) => fn == null ? void 0 : fn());
  };
}
function getWindowFrames(win) {
  const frames = {
    each(cb) {
      var _a2;
      for (let i = 0; i < ((_a2 = win.frames) == null ? void 0 : _a2.length); i += 1) {
        const frame = win.frames[i];
        if (frame) cb(frame);
      }
    },
    addEventListener(event, listener, options) {
      frames.each((frame) => {
        try {
          frame.document.addEventListener(event, listener, options);
        } catch {
        }
      });
      return () => {
        try {
          frames.removeEventListener(event, listener, options);
        } catch {
        }
      };
    },
    removeEventListener(event, listener, options) {
      frames.each((frame) => {
        try {
          frame.document.removeEventListener(event, listener, options);
        } catch {
        }
      });
    }
  };
  return frames;
}
function getParentWindow(win) {
  const parent = win.frameElement != null ? win.parent : null;
  return {
    addEventListener: (event, listener, options) => {
      try {
        parent == null ? void 0 : parent.addEventListener(event, listener, options);
      } catch {
      }
      return () => {
        try {
          parent == null ? void 0 : parent.removeEventListener(event, listener, options);
        } catch {
        }
      };
    },
    removeEventListener: (event, listener, options) => {
      try {
        parent == null ? void 0 : parent.removeEventListener(event, listener, options);
      } catch {
      }
    }
  };
}
var POINTER_OUTSIDE_EVENT = "pointerdown.outside";
var FOCUS_OUTSIDE_EVENT = "focus.outside";
function isComposedPathFocusable(composedPath) {
  for (const node2 of composedPath) {
    if (isHTMLElement(node2) && isFocusable(node2)) return true;
  }
  return false;
}
var isPointerEvent = (event) => "clientY" in event;
function isEventPointWithin(node2, event) {
  if (!isPointerEvent(event) || !node2) return false;
  const rect = node2.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return false;
  return rect.top <= event.clientY && event.clientY <= rect.top + rect.height && rect.left <= event.clientX && event.clientX <= rect.left + rect.width;
}
function isPointInRect(rect, point) {
  return rect.y <= point.y && point.y <= rect.y + rect.height && rect.x <= point.x && point.x <= rect.x + rect.width;
}
function isEventWithinScrollbar(event, ancestor) {
  if (!ancestor || !isPointerEvent(event)) return false;
  const isScrollableY = ancestor.scrollHeight > ancestor.clientHeight;
  const onScrollbarY = isScrollableY && event.clientX > ancestor.offsetLeft + ancestor.clientWidth;
  const isScrollableX = ancestor.scrollWidth > ancestor.clientWidth;
  const onScrollbarX = isScrollableX && event.clientY > ancestor.offsetTop + ancestor.clientHeight;
  const rect = {
    x: ancestor.offsetLeft,
    y: ancestor.offsetTop,
    width: ancestor.clientWidth + (isScrollableY ? 16 : 0),
    height: ancestor.clientHeight + (isScrollableX ? 16 : 0)
  };
  const point = {
    x: event.clientX,
    y: event.clientY
  };
  if (!isPointInRect(rect, point)) return false;
  return onScrollbarY || onScrollbarX;
}
function trackInteractOutsideImpl(node2, options) {
  const {
    exclude,
    onFocusOutside,
    onPointerDownOutside,
    onInteractOutside,
    defer,
    followControlledElements = true
  } = options;
  if (!node2) return;
  const doc = getDocument(node2);
  const win = getWindow(node2);
  const frames = getWindowFrames(win);
  const parentWin = getParentWindow(win);
  function isEventOutside(event, target) {
    if (!isHTMLElement(target)) return false;
    if (!target.isConnected) return false;
    if (contains(node2, target)) return false;
    if (isEventPointWithin(node2, event)) return false;
    if (followControlledElements && isControlledElement(node2, target)) return false;
    const triggerEl = doc.querySelector(`[aria-controls="${node2.id}"]`);
    if (triggerEl) {
      const triggerAncestor = getNearestOverflowAncestor(triggerEl);
      if (isEventWithinScrollbar(event, triggerAncestor)) return false;
    }
    const nodeAncestor = getNearestOverflowAncestor(node2);
    if (isEventWithinScrollbar(event, nodeAncestor)) return false;
    return !(exclude == null ? void 0 : exclude(target));
  }
  const pointerdownCleanups = /* @__PURE__ */ new Set();
  const isInShadowRoot = isShadowRoot(node2 == null ? void 0 : node2.getRootNode());
  let isPointerDown = false;
  function onPointerDown(event) {
    isPointerDown = true;
    const onPointerUp = () => {
      isPointerDown = false;
    };
    doc.addEventListener("pointerup", onPointerUp, { once: true });
    win.addEventListener("pointerup", onPointerUp, { once: true });
    function handler(clickEvent) {
      var _a2;
      const func = defer && !isTouchDevice() ? raf$1 : (v) => v();
      const evt = clickEvent ?? event;
      const composedPath = ((_a2 = evt == null ? void 0 : evt.composedPath) == null ? void 0 : _a2.call(evt)) ?? [evt == null ? void 0 : evt.target];
      func(() => {
        const target = isInShadowRoot ? composedPath[0] : getEventTarget(event);
        if (!node2 || !isEventOutside(event, target)) return;
        if (onPointerDownOutside || onInteractOutside) {
          const handler2 = callAll(onPointerDownOutside, onInteractOutside);
          node2.addEventListener(POINTER_OUTSIDE_EVENT, handler2, { once: true });
        }
        fireCustomEvent$1(node2, POINTER_OUTSIDE_EVENT, {
          bubbles: false,
          cancelable: true,
          detail: {
            originalEvent: evt,
            contextmenu: isContextMenuEvent(evt),
            focusable: isComposedPathFocusable(composedPath),
            target
          }
        });
      });
    }
    if (event.pointerType === "touch") {
      pointerdownCleanups.forEach((fn) => fn());
      pointerdownCleanups.add(addDomEvent(doc, "click", handler, { once: true }));
      pointerdownCleanups.add(parentWin.addEventListener("click", handler, { once: true }));
      pointerdownCleanups.add(frames.addEventListener("click", handler, { once: true }));
    } else {
      handler();
    }
  }
  const cleanups = /* @__PURE__ */ new Set();
  const timer = setTimeout(() => {
    cleanups.add(addDomEvent(doc, "pointerdown", onPointerDown, true));
    cleanups.add(parentWin.addEventListener("pointerdown", onPointerDown, true));
    cleanups.add(frames.addEventListener("pointerdown", onPointerDown, true));
  }, 0);
  function onFocusin(event) {
    if (isPointerDown) return;
    const func = defer ? raf$1 : (v) => v();
    func(() => {
      var _a2;
      const composedPath = ((_a2 = event == null ? void 0 : event.composedPath) == null ? void 0 : _a2.call(event)) ?? [event == null ? void 0 : event.target];
      const target = isInShadowRoot ? composedPath[0] : getEventTarget(event);
      if (!node2 || !isEventOutside(event, target)) return;
      if (onFocusOutside || onInteractOutside) {
        const handler = callAll(onFocusOutside, onInteractOutside);
        node2.addEventListener(FOCUS_OUTSIDE_EVENT, handler, { once: true });
      }
      fireCustomEvent$1(node2, FOCUS_OUTSIDE_EVENT, {
        bubbles: false,
        cancelable: true,
        detail: {
          originalEvent: event,
          contextmenu: false,
          focusable: isFocusable(target),
          target
        }
      });
    });
  }
  if (!isTouchDevice()) {
    cleanups.add(addDomEvent(doc, "focusin", onFocusin, true));
    cleanups.add(parentWin.addEventListener("focusin", onFocusin, true));
    cleanups.add(frames.addEventListener("focusin", onFocusin, true));
  }
  return () => {
    clearTimeout(timer);
    pointerdownCleanups.forEach((fn) => fn());
    cleanups.forEach((fn) => fn());
  };
}
function trackInteractOutside(nodeOrFn, options) {
  const { defer } = options;
  const func = defer ? raf$1 : (v) => v();
  const cleanups = [];
  cleanups.push(
    func(() => {
      const node2 = typeof nodeOrFn === "function" ? nodeOrFn() : nodeOrFn;
      cleanups.push(trackInteractOutsideImpl(node2, options));
    })
  );
  return () => {
    cleanups.forEach((fn) => fn == null ? void 0 : fn());
  };
}
function fireCustomEvent$1(el, type, init) {
  const win = el.ownerDocument.defaultView || window;
  const event = new win.CustomEvent(type, init);
  return el.dispatchEvent(event);
}
function trackEscapeKeydown(node2, fn) {
  const handleKeyDown = (event) => {
    if (event.key !== "Escape") return;
    if (event.isComposing) return;
    fn == null ? void 0 : fn(event);
  };
  return addDomEvent(getDocument(node2), "keydown", handleKeyDown, { capture: true });
}
var LAYER_REQUEST_DISMISS_EVENT = "layer:request-dismiss";
var layerStack = {
  layers: [],
  branches: [],
  recentlyRemoved: /* @__PURE__ */ new Set(),
  count() {
    return this.layers.length;
  },
  pointerBlockingLayers() {
    return this.layers.filter((layer) => layer.pointerBlocking);
  },
  topMostPointerBlockingLayer() {
    return [...this.pointerBlockingLayers()].slice(-1)[0];
  },
  hasPointerBlockingLayer() {
    return this.pointerBlockingLayers().length > 0;
  },
  isBelowPointerBlockingLayer(node2) {
    var _a2;
    const index = this.indexOf(node2);
    const highestBlockingIndex = this.topMostPointerBlockingLayer() ? this.indexOf((_a2 = this.topMostPointerBlockingLayer()) == null ? void 0 : _a2.node) : -1;
    return index < highestBlockingIndex;
  },
  isTopMost(node2) {
    const layer = this.layers[this.count() - 1];
    return (layer == null ? void 0 : layer.node) === node2;
  },
  getNestedLayers(node2) {
    return Array.from(this.layers).slice(this.indexOf(node2) + 1);
  },
  getLayersByType(type) {
    return this.layers.filter((layer) => layer.type === type);
  },
  getNestedLayersByType(node2, type) {
    const index = this.indexOf(node2);
    if (index === -1) return [];
    return this.layers.slice(index + 1).filter((layer) => layer.type === type);
  },
  getParentLayerOfType(node2, type) {
    const index = this.indexOf(node2);
    if (index <= 0) return void 0;
    return this.layers.slice(0, index).reverse().find((layer) => layer.type === type);
  },
  countNestedLayersOfType(node2, type) {
    return this.getNestedLayersByType(node2, type).length;
  },
  isInNestedLayer(node2, target) {
    const inNested = this.getNestedLayers(node2).some((layer) => contains(layer.node, target));
    if (inNested) return true;
    if (this.recentlyRemoved.size > 0) return true;
    return false;
  },
  isInBranch(target) {
    return Array.from(this.branches).some((branch) => contains(branch, target));
  },
  add(layer) {
    const existingIndex = this.indexOf(layer.node);
    if (existingIndex !== -1) {
      this.layers.splice(existingIndex, 1);
    }
    this.layers.push(layer);
    this.syncLayers();
  },
  addBranch(node2) {
    this.branches.push(node2);
  },
  remove(node2) {
    var _a2;
    const index = this.indexOf(node2);
    if (index < 0) return;
    const layer = this.layers[index];
    (_a2 = layer.styleTargets) == null ? void 0 : _a2.forEach((getTarget) => {
      const target = getTarget();
      if (target) {
        clearLayerStyleMirror(target);
      }
    });
    this.recentlyRemoved.add(node2);
    nextTick(() => this.recentlyRemoved.delete(node2));
    if (index < this.count() - 1) {
      const _layers = this.getNestedLayers(node2);
      _layers.forEach((layer2) => layerStack.dismiss(layer2.node, node2));
    }
    this.layers.splice(index, 1);
    this.syncLayers();
  },
  removeBranch(node2) {
    const index = this.branches.indexOf(node2);
    if (index >= 0) this.branches.splice(index, 1);
  },
  syncLayers() {
    this.layers.forEach((layer, index) => {
      var _a2;
      applyLayerStackMetadata(layer, index, layer.node);
      (_a2 = layer.styleTargets) == null ? void 0 : _a2.forEach((getTarget) => {
        const target = getTarget();
        if (!target || target === layer.node) return;
        applyLayerStackMetadata(layer, index, target);
        const { zIndex } = getComputedStyle(layer.node);
        target.style.setProperty("--z-index", zIndex);
      });
    });
  },
  indexOf(node2) {
    return this.layers.findIndex((layer) => layer.node === node2);
  },
  dismiss(node2, parent) {
    const index = this.indexOf(node2);
    if (index === -1) return;
    const layer = this.layers[index];
    addListenerOnce(node2, LAYER_REQUEST_DISMISS_EVENT, (event) => {
      var _a2;
      (_a2 = layer.requestDismiss) == null ? void 0 : _a2.call(layer, event);
      if (!event.defaultPrevented) {
        layer == null ? void 0 : layer.dismiss();
      }
    });
    fireCustomEvent(node2, LAYER_REQUEST_DISMISS_EVENT, {
      originalLayer: node2,
      targetLayer: parent,
      originalIndex: index,
      targetIndex: parent ? this.indexOf(parent) : -1
    });
    this.syncLayers();
  },
  clear() {
    this.remove(this.layers[0].node);
  }
};
function applyLayerStackMetadata(layer, index, el) {
  el.style.setProperty("--layer-index", `${index}`);
  el.removeAttribute("data-nested");
  el.removeAttribute("data-has-nested");
  const parentOfSameType = layerStack.getParentLayerOfType(layer.node, layer.type);
  if (parentOfSameType) {
    el.setAttribute("data-nested", layer.type);
  }
  const nestedCount = layerStack.countNestedLayersOfType(layer.node, layer.type);
  if (nestedCount > 0) {
    el.setAttribute("data-has-nested", layer.type);
  }
  el.style.setProperty("--nested-layer-count", `${nestedCount}`);
}
function clearLayerStyleMirror(el) {
  el.style.removeProperty("--layer-index");
  el.style.removeProperty("--nested-layer-count");
  el.style.removeProperty("--z-index");
  el.removeAttribute("data-nested");
  el.removeAttribute("data-has-nested");
}
function fireCustomEvent(el, type, detail) {
  const win = el.ownerDocument.defaultView || window;
  const event = new win.CustomEvent(type, { cancelable: true, bubbles: true, detail });
  return el.dispatchEvent(event);
}
function addListenerOnce(el, type, callback) {
  el.addEventListener(type, callback, { once: true });
}
var originalBodyPointerEvents = /* @__PURE__ */ new WeakMap();
var layerObservers = /* @__PURE__ */ new WeakMap();
function getDesiredPointerEvents(node2) {
  return layerStack.isBelowPointerBlockingLayer(node2) ? "none" : "auto";
}
function applyPointerEvents(node2) {
  const desired = getDesiredPointerEvents(node2);
  if (node2.style.pointerEvents !== desired) {
    node2.style.pointerEvents = desired;
  }
}
function ensurePointerEventsObserver(node2) {
  if (layerObservers.has(node2)) return;
  const win = getWindow(node2);
  if (typeof win.MutationObserver === "undefined") return;
  const observer = new win.MutationObserver(() => {
    if (!layerObservers.has(node2)) return;
    applyPointerEvents(node2);
  });
  observer.observe(node2, { attributes: true, attributeFilter: ["style"] });
  layerObservers.set(node2, observer);
}
function assignPointerEventToLayers() {
  layerStack.layers.forEach(({ node: node2 }) => {
    applyPointerEvents(node2);
    ensurePointerEventsObserver(node2);
  });
}
function clearPointerEvent(node2) {
  const observer = layerObservers.get(node2);
  if (observer) {
    observer.disconnect();
    layerObservers.delete(node2);
  }
  node2.style.pointerEvents = "";
}
function disablePointerEventsOutside(node2, persistentElements) {
  const doc = getDocument(node2);
  const cleanups = [];
  if (layerStack.hasPointerBlockingLayer() && !doc.body.hasAttribute("data-inert")) {
    originalBodyPointerEvents.set(doc.body, doc.body.style.pointerEvents);
    queueMicrotask(() => {
      const body = doc.body;
      if (!body) return;
      body.style.pointerEvents = "none";
      body.setAttribute("data-inert", "");
    });
  }
  persistentElements == null ? void 0 : persistentElements.forEach((el) => {
    const [promise, abort] = waitForElement(
      () => {
        const node22 = el();
        return isHTMLElement(node22) ? node22 : null;
      },
      { timeout: 1e3 }
    );
    promise.then((el2) => cleanups.push(setStyle(el2, { pointerEvents: "auto" })));
    cleanups.push(abort);
  });
  return () => {
    if (layerStack.hasPointerBlockingLayer()) return;
    queueMicrotask(() => {
      const body = doc.body;
      if (!body) return;
      const original = originalBodyPointerEvents.get(body);
      if (original !== void 0) {
        body.style.pointerEvents = original;
        originalBodyPointerEvents.delete(body);
      }
      body.removeAttribute("data-inert");
      if (body.style.length === 0) body.removeAttribute("style");
    });
    cleanups.forEach((fn) => fn());
  };
}
function trackDismissableElementImpl(node2, options) {
  const {
    onDismiss,
    onRequestDismiss,
    pointerBlocking,
    exclude: excludeContainers,
    debug,
    type = "dialog",
    layerStyleTargets
  } = options;
  const layer = {
    dismiss: onDismiss,
    node: node2,
    type,
    pointerBlocking,
    requestDismiss: onRequestDismiss,
    styleTargets: layerStyleTargets
  };
  layerStack.add(layer);
  assignPointerEventToLayers();
  function onPointerDownOutside(event) {
    var _a2, _b2;
    const target = getEventTarget(event.detail.originalEvent);
    if (layerStack.isBelowPointerBlockingLayer(node2) || layerStack.isInBranch(target)) return;
    (_a2 = options.onPointerDownOutside) == null ? void 0 : _a2.call(options, event);
    (_b2 = options.onInteractOutside) == null ? void 0 : _b2.call(options, event);
    if (event.defaultPrevented) return;
    if (debug) {
      console.log("onPointerDownOutside:", event.detail.originalEvent);
    }
    onDismiss == null ? void 0 : onDismiss();
  }
  function onFocusOutside(event) {
    var _a2, _b2;
    const target = getEventTarget(event.detail.originalEvent);
    if (layerStack.isInBranch(target)) return;
    (_a2 = options.onFocusOutside) == null ? void 0 : _a2.call(options, event);
    (_b2 = options.onInteractOutside) == null ? void 0 : _b2.call(options, event);
    if (event.defaultPrevented) return;
    if (debug) {
      console.log("onFocusOutside:", event.detail.originalEvent);
    }
    onDismiss == null ? void 0 : onDismiss();
  }
  function onEscapeKeyDown(event) {
    var _a2;
    if (!layerStack.isTopMost(node2)) return;
    (_a2 = options.onEscapeKeyDown) == null ? void 0 : _a2.call(options, event);
    if (!event.defaultPrevented && onDismiss) {
      event.preventDefault();
      onDismiss();
    }
  }
  function exclude(target) {
    var _a2;
    const containers = typeof excludeContainers === "function" ? excludeContainers() : excludeContainers;
    const _containers = Array.isArray(containers) ? containers : [containers];
    const persistentElements = (_a2 = options.persistentElements) == null ? void 0 : _a2.map((fn) => fn()).filter(isHTMLElement);
    if (persistentElements) _containers.push(...persistentElements);
    return _containers.some((node22) => contains(node22, target)) || layerStack.isInNestedLayer(node2, target);
  }
  const cleanups = [
    pointerBlocking ? disablePointerEventsOutside(node2, options.persistentElements) : void 0,
    trackEscapeKeydown(node2, onEscapeKeyDown),
    trackInteractOutside(node2, { exclude, onFocusOutside, onPointerDownOutside, defer: options.defer })
  ];
  return () => {
    layerStack.remove(node2);
    assignPointerEventToLayers();
    clearPointerEvent(node2);
    cleanups.forEach((fn) => fn == null ? void 0 : fn());
  };
}
function trackDismissableElement(nodeOrFn, options) {
  const { warnOnMissingNode = true } = options;
  return whenNode(nodeOrFn, (node2) => trackDismissableElementImpl(node2, options), {
    defer: options.defer,
    onMissing: warnOnMissingNode ? () => warn("[@zag-js/dismissable] node is `null` or `undefined`") : void 0
  });
}
var __defProp$1 = Object.defineProperty;
var __defNormalProp$1 = (obj, key, value) => key in obj ? __defProp$1(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField$1 = (obj, key, value) => __defNormalProp$1(obj, typeof key !== "symbol" ? key + "" : key, value);
var activeFocusTraps = {
  activateTrap(trapStack, trap) {
    if (trapStack.length > 0) {
      const activeTrap = trapStack[trapStack.length - 1];
      if (activeTrap !== trap) {
        activeTrap.pause();
      }
    }
    const trapIndex = trapStack.indexOf(trap);
    if (trapIndex === -1) {
      trapStack.push(trap);
    } else {
      trapStack.splice(trapIndex, 1);
      trapStack.push(trap);
    }
  },
  deactivateTrap(trapStack, trap) {
    const trapIndex = trapStack.indexOf(trap);
    if (trapIndex !== -1) {
      trapStack.splice(trapIndex, 1);
    }
    if (trapStack.length > 0) {
      trapStack[trapStack.length - 1].unpause();
    }
  }
};
var sharedTrapStack = [];
var FocusTrap = class {
  constructor(elements, options) {
    __publicField$1(this, "trapStack");
    __publicField$1(this, "config");
    __publicField$1(this, "doc");
    __publicField$1(this, "state", {
      containers: [],
      containerGroups: [],
      tabbableGroups: [],
      nodeFocusedBeforeActivation: null,
      mostRecentlyFocusedNode: null,
      active: false,
      paused: false,
      delayInitialFocusTimer: void 0,
      recentNavEvent: void 0
    });
    __publicField$1(this, "lastInteractionType", "keyboard");
    __publicField$1(this, "portalContainers", /* @__PURE__ */ new Set());
    __publicField$1(this, "listenerCleanups", []);
    __publicField$1(this, "handleFocus", (event) => {
      const target = getEventTarget(event);
      const targetContained = this.findContainerIndex(target, event) >= 0;
      if (targetContained || isDocument(target)) {
        if (targetContained) {
          this.state.mostRecentlyFocusedNode = target;
        }
      } else {
        event.stopImmediatePropagation();
        let nextNode;
        let navAcrossContainers = true;
        if (this.state.mostRecentlyFocusedNode) {
          if (getTabIndex(this.state.mostRecentlyFocusedNode) > 0) {
            const mruContainerIdx = this.findContainerIndex(this.state.mostRecentlyFocusedNode);
            const { tabbableNodes } = this.state.containerGroups[mruContainerIdx];
            if (tabbableNodes.length > 0) {
              const mruTabIdx = tabbableNodes.findIndex((node2) => node2 === this.state.mostRecentlyFocusedNode);
              if (mruTabIdx >= 0) {
                if (this.config.isKeyForward(this.state.recentNavEvent)) {
                  if (mruTabIdx + 1 < tabbableNodes.length) {
                    nextNode = tabbableNodes[mruTabIdx + 1];
                    navAcrossContainers = false;
                  }
                } else {
                  if (mruTabIdx - 1 >= 0) {
                    nextNode = tabbableNodes[mruTabIdx - 1];
                    navAcrossContainers = false;
                  }
                }
              }
            }
          } else {
            if (!this.state.containerGroups.some((g) => g.tabbableNodes.some((n) => getTabIndex(n) > 0))) {
              navAcrossContainers = false;
            }
          }
        } else {
          navAcrossContainers = false;
        }
        if (navAcrossContainers) {
          nextNode = this.findNextNavNode({
            // move FROM the MRU node, not event-related node (which will be the node that is
            //  outside the trap causing the focus escape we're trying to fix)
            target: this.state.mostRecentlyFocusedNode,
            isBackward: this.config.isKeyBackward(this.state.recentNavEvent)
          });
        }
        if (nextNode) {
          this.tryFocus(nextNode);
        } else {
          this.tryFocus(this.state.mostRecentlyFocusedNode || this.getInitialFocusNode());
        }
      }
      this.state.recentNavEvent = void 0;
    });
    __publicField$1(this, "handlePointerDown", (event) => {
      this.lastInteractionType = "pointer";
      const target = getEventTarget(event);
      if (this.findContainerIndex(target, event) >= 0) {
        return;
      }
      if (valueOrHandler(this.config.clickOutsideDeactivates, event)) {
        this.deactivate({ returnFocus: this.config.returnFocusOnDeactivate });
        return;
      }
      if (valueOrHandler(this.config.allowOutsideClick, event)) {
        return;
      }
      event.preventDefault();
    });
    __publicField$1(this, "handleClick", (event) => {
      const target = getEventTarget(event);
      if (this.findContainerIndex(target, event) >= 0) {
        return;
      }
      if (valueOrHandler(this.config.clickOutsideDeactivates, event)) {
        return;
      }
      if (valueOrHandler(this.config.allowOutsideClick, event)) {
        return;
      }
      event.preventDefault();
      event.stopImmediatePropagation();
    });
    __publicField$1(this, "handleTabKey", (event) => {
      this.lastInteractionType = "keyboard";
      if (this.config.isKeyForward(event) || this.config.isKeyBackward(event)) {
        this.state.recentNavEvent = event;
        const isBackward = this.config.isKeyBackward(event);
        const destinationNode = this.findNextNavNode({ event, isBackward });
        if (!destinationNode) return;
        if (isTabEvent(event)) {
          event.preventDefault();
        }
        this.tryFocus(destinationNode);
      }
    });
    __publicField$1(this, "handleEscapeKey", (event) => {
      if (isEscapeEvent(event) && valueOrHandler(this.config.escapeDeactivates, event) !== false) {
        event.preventDefault();
        this.deactivate();
      }
    });
    __publicField$1(this, "_mutationObserver");
    __publicField$1(this, "setupMutationObserver", () => {
      const win = this.doc.defaultView || window;
      this._mutationObserver = new win.MutationObserver((mutations) => {
        const isFocusedNodeRemoved = mutations.some((mutation) => {
          const removedNodes = Array.from(mutation.removedNodes);
          return removedNodes.some((node2) => node2 === this.state.mostRecentlyFocusedNode);
        });
        if (isFocusedNodeRemoved) {
          this.tryFocus(this.getInitialFocusNode());
        }
        const hasControlledChanges = mutations.some((mutation) => {
          if (mutation.type === "attributes" && (mutation.attributeName === "aria-controls" || mutation.attributeName === "aria-expanded")) {
            return true;
          }
          if (mutation.type === "childList" && mutation.addedNodes.length > 0) {
            return Array.from(mutation.addedNodes).some((node2) => {
              if (node2.nodeType !== Node.ELEMENT_NODE) return false;
              const element = node2;
              if (hasControllerElements(element)) {
                return true;
              }
              if (element.id && !this.state.containers.some((c) => c.contains(element))) {
                return isControlledByExpandedController(element);
              }
              return false;
            });
          }
          return false;
        });
        if (hasControlledChanges && this.state.active && !this.state.paused) {
          this.updateTabbableNodes();
          this.updatePortalContainers();
        }
      });
    });
    __publicField$1(this, "updateObservedNodes", () => {
      var _a2;
      (_a2 = this._mutationObserver) == null ? void 0 : _a2.disconnect();
      if (this.state.active && !this.state.paused) {
        this.state.containers.map((container) => {
          var _a3;
          (_a3 = this._mutationObserver) == null ? void 0 : _a3.observe(container, {
            subtree: true,
            childList: true,
            attributes: true,
            attributeFilter: ["aria-controls", "aria-expanded"]
          });
        });
        this.portalContainers.forEach((portalContainer) => {
          this.observePortalContainer(portalContainer);
        });
      }
    });
    __publicField$1(this, "getInitialFocusNode", () => {
      let node2 = this.getNodeForOption("initialFocus", { hasFallback: true });
      if (node2 === false) {
        return false;
      }
      if (node2 === void 0 || node2 && !isFocusable(node2)) {
        const activeElement = getActiveElement(this.doc);
        if (activeElement && this.findContainerIndex(activeElement) >= 0) {
          node2 = activeElement;
        } else {
          const firstTabbableGroup = this.state.tabbableGroups[0];
          const firstTabbableNode = firstTabbableGroup && firstTabbableGroup.firstTabbableNode;
          node2 = firstTabbableNode || this.getNodeForOption("fallbackFocus");
        }
      } else if (node2 === null) {
        node2 = this.getNodeForOption("fallbackFocus");
      }
      if (!node2) {
        throw new Error("Your focus-trap needs to have at least one focusable element");
      }
      if (!node2.isConnected) {
        node2 = this.getNodeForOption("fallbackFocus");
      }
      if (!node2 || !node2.isConnected) {
        throw new Error("Your focus-trap needs to have at least one focusable element");
      }
      return node2;
    });
    __publicField$1(this, "tryFocus", (node2, focusOptions) => {
      if (node2 === false) return;
      if (node2 === getActiveElement(this.doc)) return;
      if (!node2 || !node2.focus) {
        this.tryFocus(this.getInitialFocusNode());
        return;
      }
      node2.focus({ preventScroll: !!this.config.preventScroll, ...focusOptions });
      this.state.mostRecentlyFocusedNode = node2;
      if (isSelectableInput(node2)) {
        node2.select();
      }
    });
    __publicField$1(this, "deactivate", (deactivateOptions) => {
      if (!this.state.active) return this;
      const options2 = {
        onDeactivate: this.config.onDeactivate,
        onPostDeactivate: this.config.onPostDeactivate,
        checkCanReturnFocus: this.config.checkCanReturnFocus,
        ...deactivateOptions
      };
      clearTimeout(this.state.delayInitialFocusTimer);
      this.state.delayInitialFocusTimer = void 0;
      this.removeListeners();
      this.state.active = false;
      this.state.paused = false;
      this.updateObservedNodes();
      activeFocusTraps.deactivateTrap(this.trapStack, this);
      this.portalContainers.clear();
      const onDeactivate = this.getOption(options2, "onDeactivate");
      const onPostDeactivate = this.getOption(options2, "onPostDeactivate");
      const checkCanReturnFocus = this.getOption(options2, "checkCanReturnFocus");
      const returnFocus = this.getOption(options2, "returnFocus", "returnFocusOnDeactivate");
      onDeactivate == null ? void 0 : onDeactivate();
      const finishDeactivation = () => {
        delay(() => {
          if (returnFocus && this.isSafeToOverrideFocus()) {
            const returnFocusNode = this.getReturnFocusNode(this.state.nodeFocusedBeforeActivation);
            const focusOptions = this.lastInteractionType === "keyboard" ? { focusVisible: true } : void 0;
            this.tryFocus(returnFocusNode, focusOptions);
          }
          onPostDeactivate == null ? void 0 : onPostDeactivate();
        });
      };
      if (returnFocus && checkCanReturnFocus) {
        const returnFocusNode = this.getReturnFocusNode(this.state.nodeFocusedBeforeActivation);
        checkCanReturnFocus(returnFocusNode).then(finishDeactivation, finishDeactivation);
        return this;
      }
      finishDeactivation();
      return this;
    });
    __publicField$1(this, "pause", (pauseOptions) => {
      if (this.state.paused || !this.state.active) {
        return this;
      }
      const onPause = this.getOption(pauseOptions, "onPause");
      const onPostPause = this.getOption(pauseOptions, "onPostPause");
      this.state.paused = true;
      onPause == null ? void 0 : onPause();
      this.removeListeners();
      this.updateObservedNodes();
      onPostPause == null ? void 0 : onPostPause();
      return this;
    });
    __publicField$1(this, "unpause", (unpauseOptions) => {
      if (!this.state.paused || !this.state.active) {
        return this;
      }
      const onUnpause = this.getOption(unpauseOptions, "onUnpause");
      const onPostUnpause = this.getOption(unpauseOptions, "onPostUnpause");
      this.state.paused = false;
      onUnpause == null ? void 0 : onUnpause();
      try {
        this.updateTabbableNodes();
      } catch {
      }
      this.attachListeners();
      try {
        this.commitInitialFocus();
      } catch {
      }
      this.updateObservedNodes();
      onPostUnpause == null ? void 0 : onPostUnpause();
      return this;
    });
    __publicField$1(this, "updateContainerElements", (containerElements) => {
      this.state.containers = Array.isArray(containerElements) ? containerElements.filter(Boolean) : [containerElements].filter(Boolean);
      if (this.state.active) {
        this.updateTabbableNodes();
      }
      this.updateObservedNodes();
      return this;
    });
    __publicField$1(this, "getReturnFocusNode", (previousActiveElement) => {
      const node2 = this.getNodeForOption("setReturnFocus", {
        params: [previousActiveElement]
      });
      return node2 ? node2 : node2 === false ? false : previousActiveElement;
    });
    __publicField$1(this, "getOption", (configOverrideOptions, optionName, configOptionName) => {
      return configOverrideOptions && configOverrideOptions[optionName] !== void 0 ? configOverrideOptions[optionName] : (
        // @ts-expect-error
        this.config[configOptionName || optionName]
      );
    });
    __publicField$1(this, "getNodeForOption", (optionName, { hasFallback = false, params = [] } = {}) => {
      let optionValue = this.config[optionName];
      if (typeof optionValue === "function") optionValue = optionValue(...params);
      if (optionValue === true) optionValue = void 0;
      if (!optionValue) {
        if (optionValue === void 0 || optionValue === false) {
          return optionValue;
        }
        throw new Error(`\`${optionName}\` was specified but was not a node, or did not return a node`);
      }
      let node2 = optionValue;
      if (typeof optionValue === "string") {
        try {
          node2 = this.doc.querySelector(optionValue);
        } catch (err) {
          throw new Error(`\`${optionName}\` appears to be an invalid selector; error="${err.message}"`);
        }
        if (!node2) {
          if (!hasFallback) {
            throw new Error(`\`${optionName}\` as selector refers to no known node`);
          }
        }
      }
      return node2;
    });
    __publicField$1(this, "findNextNavNode", (opts) => {
      const { event, isBackward = false } = opts;
      const target = opts.target || getEventTarget(event);
      this.updateTabbableNodes();
      let destinationNode = null;
      if (this.state.tabbableGroups.length > 0) {
        const containerIndex = this.findContainerIndex(target, event);
        const containerGroup = containerIndex >= 0 ? this.state.containerGroups[containerIndex] : void 0;
        if (containerIndex < 0) {
          if (isBackward) {
            destinationNode = this.state.tabbableGroups[this.state.tabbableGroups.length - 1].lastTabbableNode;
          } else {
            destinationNode = this.state.tabbableGroups[0].firstTabbableNode;
          }
        } else if (isBackward) {
          let startOfGroupIndex = this.state.tabbableGroups.findIndex(
            ({ firstTabbableNode }) => target === firstTabbableNode
          );
          if (startOfGroupIndex < 0 && ((containerGroup == null ? void 0 : containerGroup.container) === target || isFocusable(target) && !isTabbable(target) && !(containerGroup == null ? void 0 : containerGroup.nextTabbableNode(target, false)))) {
            startOfGroupIndex = containerIndex;
          }
          if (startOfGroupIndex >= 0) {
            const destinationGroupIndex = startOfGroupIndex === 0 ? this.state.tabbableGroups.length - 1 : startOfGroupIndex - 1;
            const destinationGroup = this.state.tabbableGroups[destinationGroupIndex];
            destinationNode = getTabIndex(target) >= 0 ? destinationGroup.lastTabbableNode : destinationGroup.lastDomTabbableNode;
          } else if (!isTabEvent(event)) {
            destinationNode = containerGroup == null ? void 0 : containerGroup.nextTabbableNode(target, false);
          }
        } else {
          let lastOfGroupIndex = this.state.tabbableGroups.findIndex(
            ({ lastTabbableNode }) => target === lastTabbableNode
          );
          if (lastOfGroupIndex < 0 && ((containerGroup == null ? void 0 : containerGroup.container) === target || isFocusable(target) && !isTabbable(target) && !(containerGroup == null ? void 0 : containerGroup.nextTabbableNode(target)))) {
            lastOfGroupIndex = containerIndex;
          }
          if (lastOfGroupIndex >= 0) {
            const destinationGroupIndex = lastOfGroupIndex === this.state.tabbableGroups.length - 1 ? 0 : lastOfGroupIndex + 1;
            const destinationGroup = this.state.tabbableGroups[destinationGroupIndex];
            destinationNode = getTabIndex(target) >= 0 ? destinationGroup.firstTabbableNode : destinationGroup.firstDomTabbableNode;
          } else if (!isTabEvent(event)) {
            destinationNode = containerGroup == null ? void 0 : containerGroup.nextTabbableNode(target);
          }
        }
      } else {
        destinationNode = this.getNodeForOption("fallbackFocus");
      }
      return destinationNode;
    });
    this.trapStack = options.trapStack || sharedTrapStack;
    const config = {
      returnFocusOnDeactivate: true,
      escapeDeactivates: true,
      delayInitialFocus: true,
      followControlledElements: true,
      isKeyForward,
      isKeyBackward,
      ...options
    };
    this.doc = config.document || getDocument(Array.isArray(elements) ? elements[0] : elements);
    this.config = config;
    this.updateContainerElements(elements);
    this.setupMutationObserver();
  }
  addPortalContainer(controlledElement) {
    const portalContainer = controlledElement.parentElement;
    if (portalContainer && !this.portalContainers.has(portalContainer)) {
      this.portalContainers.add(portalContainer);
      if (this.state.active && !this.state.paused) {
        this.observePortalContainer(portalContainer);
      }
    }
  }
  observePortalContainer(portalContainer) {
    var _a2;
    (_a2 = this._mutationObserver) == null ? void 0 : _a2.observe(portalContainer, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["aria-controls", "aria-expanded"]
    });
  }
  updatePortalContainers() {
    if (!this.config.followControlledElements) return;
    this.state.containers.forEach((container) => {
      const controlledElements = getControlledElements(container);
      controlledElements.forEach((controlledElement) => {
        this.addPortalContainer(controlledElement);
      });
    });
  }
  get active() {
    return this.state.active;
  }
  get paused() {
    return this.state.paused;
  }
  findContainerIndex(element, event) {
    const composedPath = typeof (event == null ? void 0 : event.composedPath) === "function" ? event.composedPath() : void 0;
    return this.state.containerGroups.findIndex(
      ({ container, tabbableNodes }) => container.contains(element) || (composedPath == null ? void 0 : composedPath.includes(container)) || tabbableNodes.find((node2) => node2 === element) || this.isControlledElement(container, element) || this.isPersistentElement(element, event)
    );
  }
  isControlledElement(container, element) {
    if (!this.config.followControlledElements) return false;
    return isControlledElement(container, element);
  }
  isPersistentElement(element, event) {
    const persistentElements = this.config.persistentElements;
    if (!persistentElements || persistentElements.length === 0) return false;
    const composedPath = typeof (event == null ? void 0 : event.composedPath) === "function" ? event.composedPath() : void 0;
    return persistentElements.some((getEl) => {
      const el = getEl();
      return contains(el, element) || el != null && (composedPath == null ? void 0 : composedPath.includes(el));
    });
  }
  updateTabbableNodes() {
    this.state.containerGroups = this.state.containers.map((container) => {
      const tabbableNodes = getTabbables(container, { getShadowRoot: this.config.getShadowRoot });
      const focusableNodes = getFocusables(container, { getShadowRoot: this.config.getShadowRoot });
      const firstTabbableNode = tabbableNodes[0];
      const lastTabbableNode = tabbableNodes[tabbableNodes.length - 1];
      const firstDomTabbableNode = firstTabbableNode;
      const lastDomTabbableNode = lastTabbableNode;
      let posTabIndexesFound = false;
      for (let i = 0; i < tabbableNodes.length; i++) {
        if (getTabIndex(tabbableNodes[i]) > 0) {
          posTabIndexesFound = true;
          break;
        }
      }
      function nextTabbableNode(node2, forward = true) {
        const nodeIdx = tabbableNodes.indexOf(node2);
        if (nodeIdx >= 0) {
          return tabbableNodes[nodeIdx + (forward ? 1 : -1)];
        }
        const focusableIdx = focusableNodes.indexOf(node2);
        if (focusableIdx < 0) return void 0;
        if (forward) {
          for (let i = focusableIdx + 1; i < focusableNodes.length; i++) {
            if (isTabbable(focusableNodes[i])) return focusableNodes[i];
          }
        } else {
          for (let i = focusableIdx - 1; i >= 0; i--) {
            if (isTabbable(focusableNodes[i])) return focusableNodes[i];
          }
        }
        return void 0;
      }
      return {
        container,
        tabbableNodes,
        focusableNodes,
        posTabIndexesFound,
        firstTabbableNode,
        lastTabbableNode,
        firstDomTabbableNode,
        lastDomTabbableNode,
        nextTabbableNode
      };
    });
    this.state.tabbableGroups = this.state.containerGroups.filter((group) => group.tabbableNodes.length > 0);
    if (this.state.tabbableGroups.length <= 0 && !this.getNodeForOption("fallbackFocus")) {
      throw new Error(
        "Your focus-trap must have at least one container with at least one tabbable node in it at all times"
      );
    }
    if (this.state.containerGroups.find((g) => g.posTabIndexesFound) && this.state.containerGroups.length > 1) {
      throw new Error(
        "At least one node with a positive tabindex was found in one of your focus-trap's multiple containers. Positive tabindexes are only supported in single-container focus-traps."
      );
    }
  }
  attachListeners() {
    if (!this.state.active) return;
    activeFocusTraps.activateTrap(this.trapStack, this);
    this.listenerCleanups.push(
      addDomEvent(this.doc, "focusin", this.handleFocus, true),
      addDomEvent(this.doc, "mousedown", this.handlePointerDown, { capture: true, passive: false }),
      addDomEvent(this.doc, "touchstart", this.handlePointerDown, { capture: true, passive: false }),
      addDomEvent(this.doc, "click", this.handleClick, { capture: true, passive: false }),
      addDomEvent(this.doc, "keydown", this.handleTabKey, { capture: true, passive: false }),
      addDomEvent(this.doc, "keydown", this.handleEscapeKey)
    );
    return this;
  }
  commitInitialFocus() {
    this.state.delayInitialFocusTimer = this.config.delayInitialFocus ? delay(() => {
      this.tryFocus(this.getInitialFocusNode());
    }) : this.tryFocus(this.getInitialFocusNode());
    return this;
  }
  addListeners() {
    if (!this.state.active) return;
    this.attachListeners();
    this.commitInitialFocus();
    return this;
  }
  removeListeners() {
    if (!this.state.active) return;
    this.listenerCleanups.forEach((cleanup) => cleanup());
    this.listenerCleanups = [];
    return this;
  }
  containsElement(element) {
    return this.state.containers.some((container) => contains(container, element));
  }
  // Don't override focus that something else (incl. another trap in the stack) already claimed since deactivation.
  isSafeToOverrideFocus() {
    const activeEl = getActiveElement(this.doc);
    if (!activeEl || activeEl === this.doc.body) return true;
    if (this.containsElement(activeEl)) return true;
    return this.trapStack.some((trap) => trap !== this && trap.containsElement(activeEl));
  }
  activate(activateOptions) {
    if (this.state.active) {
      return this;
    }
    const onActivate = this.getOption(activateOptions, "onActivate");
    const onPostActivate = this.getOption(activateOptions, "onPostActivate");
    const checkCanFocusTrap = this.getOption(activateOptions, "checkCanFocusTrap");
    if (!checkCanFocusTrap) {
      this.updateTabbableNodes();
    }
    this.state.active = true;
    this.state.paused = false;
    this.state.nodeFocusedBeforeActivation = getActiveElement(this.doc);
    onActivate == null ? void 0 : onActivate();
    const finishActivation = () => {
      if (checkCanFocusTrap) {
        this.updateTabbableNodes();
      }
      this.addListeners();
      this.updateObservedNodes();
      onPostActivate == null ? void 0 : onPostActivate();
    };
    if (checkCanFocusTrap) {
      checkCanFocusTrap(this.state.containers.concat()).then(finishActivation, finishActivation);
      return this;
    }
    finishActivation();
    return this;
  }
};
var isKeyboardEvent = (event) => (event == null ? void 0 : event.type) === "keydown";
var isTabEvent = (event) => isKeyboardEvent(event) && (event == null ? void 0 : event.key) === "Tab";
var isKeyForward = (e) => isKeyboardEvent(e) && e.key === "Tab" && !(e == null ? void 0 : e.shiftKey);
var isKeyBackward = (e) => isKeyboardEvent(e) && e.key === "Tab" && (e == null ? void 0 : e.shiftKey);
var valueOrHandler = (value, ...params) => typeof value === "function" ? value(...params) : value;
var isEscapeEvent = (event) => !event.isComposing && event.key === "Escape";
var delay = (fn) => setTimeout(fn, 0);
var isSelectableInput = (node2) => node2.localName === "input" && "select" in node2 && typeof node2.select === "function";
function trapFocus(el, options = {}) {
  let trap;
  const cleanup = raf$1(() => {
    const elements = Array.isArray(el) ? el : [el];
    const resolvedElements = elements.map((e) => typeof e === "function" ? e() : e).filter((e) => e != null);
    if (resolvedElements.length === 0) return;
    const primaryEl = resolvedElements[0];
    trap = new FocusTrap(resolvedElements, {
      escapeDeactivates: false,
      allowOutsideClick: true,
      preventScroll: true,
      returnFocusOnDeactivate: true,
      delayInitialFocus: false,
      fallbackFocus: primaryEl,
      ...options,
      document: getDocument(primaryEl)
    });
    try {
      trap.activate();
    } catch {
    }
  });
  return function destroy() {
    trap == null ? void 0 : trap.deactivate();
    cleanup();
  };
}
var LOCK_CLASSNAME = "data-scroll-lock";
var lockMap = /* @__PURE__ */ new WeakMap();
function getPaddingProperty(documentElement) {
  const documentLeft = documentElement.getBoundingClientRect().left;
  const scrollbarX = Math.round(documentLeft) + documentElement.scrollLeft;
  return scrollbarX ? "paddingLeft" : "paddingRight";
}
function hasStableScrollbarGutter(element) {
  const styles = getComputedStyle(element);
  const scrollbarGutter = styles == null ? void 0 : styles.scrollbarGutter;
  return scrollbarGutter === "stable" || (scrollbarGutter == null ? void 0 : scrollbarGutter.startsWith("stable ")) === true;
}
function getScrollContainer(doc) {
  const { documentElement, body } = doc;
  return isOverflowElement(documentElement) ? documentElement : body;
}
function applyLock(doc) {
  const win = doc.defaultView ?? window;
  const { documentElement, body } = doc;
  const scroller = getScrollContainer(doc);
  const hasStableGutter = hasStableScrollbarGutter(documentElement) || hasStableScrollbarGutter(body);
  const scrollbarWidth = win.innerWidth - documentElement.clientWidth;
  body.setAttribute(LOCK_CLASSNAME, "");
  const setScrollbarWidthProperty = () => setStyleProperty(documentElement, "--scrollbar-width", `${scrollbarWidth}px`);
  const paddingProperty = getPaddingProperty(documentElement);
  const setScrollerStyle = () => {
    const styles = {
      overflow: "hidden"
    };
    if (!hasStableGutter && scrollbarWidth > 0) {
      styles[paddingProperty] = `${scrollbarWidth}px`;
    }
    return setStyle(scroller, styles);
  };
  const setBodyStyleIOS = () => {
    const { scrollX, scrollY, visualViewport } = win;
    const offsetLeft = (visualViewport == null ? void 0 : visualViewport.offsetLeft) ?? 0;
    const offsetTop = (visualViewport == null ? void 0 : visualViewport.offsetTop) ?? 0;
    const styles = {
      position: "fixed",
      overflow: "hidden",
      top: `${-(scrollY - Math.floor(offsetTop))}px`,
      left: `${-(scrollX - Math.floor(offsetLeft))}px`,
      right: "0"
    };
    if (!hasStableGutter && scrollbarWidth > 0) {
      styles[paddingProperty] = `${scrollbarWidth}px`;
    }
    const restoreStyle = setStyle(body, styles);
    return () => {
      restoreStyle == null ? void 0 : restoreStyle();
      win.scrollTo({ left: scrollX, top: scrollY, behavior: "instant" });
    };
  };
  const cleanups = [setScrollbarWidthProperty(), isIos() ? setBodyStyleIOS() : setScrollerStyle()];
  return () => {
    cleanups.forEach((fn) => fn == null ? void 0 : fn());
    body.removeAttribute(LOCK_CLASSNAME);
  };
}
function preventBodyScroll(_document) {
  const doc = _document ?? document;
  let state2 = lockMap.get(doc);
  if (!state2) {
    state2 = { count: 0, cleanup: applyLock(doc) };
    lockMap.set(doc, state2);
  }
  state2.count++;
  const lockState = state2;
  let released = false;
  return () => {
    if (released) return;
    released = true;
    lockState.count--;
    if (lockState.count === 0) {
      lockState.cleanup();
      lockMap.delete(doc);
    }
  };
}
var anatomy$r = createAnatomy("carousel").parts(
  "root",
  "itemGroup",
  "item",
  "control",
  "nextTrigger",
  "prevTrigger",
  "indicatorGroup",
  "indicator",
  "autoplayTrigger",
  "progressText"
);
anatomy$r.build();
var carouselAnatomy = anatomy$r.extendWith("progressText", "autoplayIndicator");
var anatomy$q = createAnatomy("checkbox").parts("root", "label", "control", "indicator");
anatomy$q.build();
var checkboxAnatomy = anatomy$q.extendWith("group");
var anatomy$p = createAnatomy("clipboard").parts("root", "control", "trigger", "indicator", "input", "label");
anatomy$p.build();
var anatomy$o = createAnatomy("collapsible").parts("root", "trigger", "content", "indicator");
var parts$4 = anatomy$o.build();
var getRootId$2 = (ctx) => {
  var _a2;
  return ((_a2 = ctx.ids) == null ? void 0 : _a2.root) ?? `collapsible:${ctx.id}`;
};
var getContentId$2 = (ctx) => {
  var _a2;
  return ((_a2 = ctx.ids) == null ? void 0 : _a2.content) ?? `collapsible:${ctx.id}:content`;
};
var getTriggerId$2 = (ctx) => {
  var _a2;
  return ((_a2 = ctx.ids) == null ? void 0 : _a2.trigger) ?? `collapsible:${ctx.id}:trigger`;
};
var getContentEl$2 = (ctx) => ctx.getById(getContentId$2(ctx));
function connect$3(service, normalize2) {
  const { state: state2, send, context, scope, prop } = service;
  const visible = state2.matches("open") || state2.matches("closing");
  const open = state2.matches("open");
  const closed = state2.matches("closed");
  const { width, height } = context.get("size");
  const disabled = !!prop("disabled");
  const collapsedHeight = prop("collapsedHeight");
  const collapsedWidth = prop("collapsedWidth");
  const hasCollapsedHeight = collapsedHeight != null;
  const hasCollapsedWidth = collapsedWidth != null;
  const hasCollapsedSize = hasCollapsedHeight || hasCollapsedWidth;
  const skip = !context.get("initial") && open;
  return {
    disabled,
    visible,
    open,
    measureSize() {
      send({ type: "size.measure" });
    },
    setOpen(nextOpen) {
      const open2 = state2.matches("open");
      if (open2 === nextOpen) return;
      send({ type: nextOpen ? "open" : "close" });
    },
    getRootProps() {
      return normalize2.element({
        ...parts$4.root.attrs,
        "data-state": open ? "open" : "closed",
        dir: prop("dir"),
        id: getRootId$2(scope)
      });
    },
    getContentProps() {
      return normalize2.element({
        ...parts$4.content.attrs,
        id: getContentId$2(scope),
        "data-collapsible": "",
        "data-state": skip ? void 0 : open ? "open" : "closed",
        "data-disabled": dataAttr$1(disabled),
        "data-has-collapsed-size": dataAttr$1(hasCollapsedSize),
        hidden: !visible && !hasCollapsedSize,
        dir: prop("dir"),
        style: {
          "--height": toPx$1(height),
          "--width": toPx$1(width),
          "--collapsed-height": toPx$1(collapsedHeight),
          "--collapsed-width": toPx$1(collapsedWidth),
          ...closed && hasCollapsedHeight && {
            overflow: "hidden",
            minHeight: toPx$1(collapsedHeight),
            maxHeight: toPx$1(collapsedHeight)
          },
          ...closed && hasCollapsedWidth && {
            overflow: "hidden",
            minWidth: toPx$1(collapsedWidth),
            maxWidth: toPx$1(collapsedWidth)
          }
        }
      });
    },
    getTriggerProps() {
      return normalize2.element({
        ...parts$4.trigger.attrs,
        id: getTriggerId$2(scope),
        dir: prop("dir"),
        type: "button",
        "data-state": open ? "open" : "closed",
        "data-disabled": dataAttr$1(disabled),
        "aria-controls": getContentId$2(scope),
        "aria-expanded": visible || false,
        onClick(event) {
          if (event.defaultPrevented) return;
          if (disabled) return;
          send({ type: open ? "close" : "open" });
        }
      });
    },
    getIndicatorProps() {
      return normalize2.element({
        ...parts$4.indicator.attrs,
        dir: prop("dir"),
        "data-state": open ? "open" : "closed",
        "data-disabled": dataAttr$1(disabled)
      });
    }
  };
}
var machine$3 = createMachine$1({
  initialState({ prop }) {
    const open = prop("open") || prop("defaultOpen");
    return open ? "open" : "closed";
  },
  context({ bindable }) {
    return {
      size: bindable(() => ({
        defaultValue: { height: 0, width: 0 },
        sync: true
      })),
      initial: bindable(() => ({
        defaultValue: false
      }))
    };
  },
  refs() {
    return {
      cleanup: void 0,
      stylesRef: void 0
    };
  },
  watch({ track, prop, action }) {
    track([() => prop("open")], () => {
      action(["setInitial", "computeSize", "toggleVisibility"]);
    });
  },
  exit: ["cleanupNode"],
  states: {
    closed: {
      effects: ["trackTabbableElements"],
      on: {
        "controlled.open": {
          target: "open"
        },
        open: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnOpen"]
          },
          {
            target: "open",
            actions: ["setInitial", "computeSize", "invokeOnOpen"]
          }
        ]
      }
    },
    closing: {
      effects: ["trackExitAnimation"],
      on: {
        "controlled.close": {
          target: "closed"
        },
        "controlled.open": {
          target: "open"
        },
        open: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnOpen"]
          },
          {
            target: "open",
            actions: ["setInitial", "invokeOnOpen"]
          }
        ],
        close: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnExitComplete"]
          },
          {
            target: "closed",
            actions: ["setInitial", "computeSize", "invokeOnExitComplete"]
          }
        ],
        "animation.end": {
          target: "closed",
          actions: ["invokeOnExitComplete", "clearInitial"]
        }
      }
    },
    open: {
      effects: ["trackEnterAnimation"],
      on: {
        "controlled.close": {
          target: "closing"
        },
        close: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnClose"]
          },
          {
            target: "closing",
            actions: ["setInitial", "computeSize", "invokeOnClose"]
          }
        ],
        "size.measure": {
          actions: ["measureSize"]
        },
        "animation.end": {
          actions: ["clearInitial"]
        }
      }
    }
  },
  implementations: {
    guards: {
      isOpenControlled: ({ prop }) => prop("open") != void 0
    },
    effects: {
      trackEnterAnimation: ({ send, scope }) => {
        let cleanup;
        const rafCleanup = raf$1(() => {
          const contentEl = getContentEl$2(scope);
          if (!contentEl) return;
          const animationName = getComputedStyle(contentEl).animationName;
          const hasNoAnimation = !animationName || animationName === "none";
          if (hasNoAnimation) {
            send({ type: "animation.end" });
            return;
          }
          const onEnd = (event) => {
            const target = getEventTarget(event);
            if (target === contentEl) {
              send({ type: "animation.end" });
            }
          };
          contentEl.addEventListener("animationend", onEnd);
          cleanup = () => {
            contentEl.removeEventListener("animationend", onEnd);
          };
        });
        return () => {
          rafCleanup();
          cleanup == null ? void 0 : cleanup();
        };
      },
      trackExitAnimation: ({ send, scope }) => {
        let cleanup;
        const rafCleanup = raf$1(() => {
          const contentEl = getContentEl$2(scope);
          if (!contentEl) return;
          const animationName = getComputedStyle(contentEl).animationName;
          const hasNoAnimation = !animationName || animationName === "none";
          if (hasNoAnimation) {
            send({ type: "animation.end" });
            return;
          }
          const onEnd = (event) => {
            const target = getEventTarget(event);
            if (target === contentEl) {
              send({ type: "animation.end" });
            }
          };
          contentEl.addEventListener("animationend", onEnd);
          const restoreStyles = setStyle(contentEl, {
            animationFillMode: "forwards"
          });
          cleanup = () => {
            contentEl.removeEventListener("animationend", onEnd);
            nextTick(() => restoreStyles());
          };
        });
        return () => {
          rafCleanup();
          cleanup == null ? void 0 : cleanup();
        };
      },
      trackTabbableElements: ({ scope, prop }) => {
        if (!prop("collapsedHeight") && !prop("collapsedWidth")) return;
        const contentEl = getContentEl$2(scope);
        if (!contentEl) return;
        const applyInertToTabbables = () => {
          const tabbables = getTabbables(contentEl);
          const restoreAttrs = tabbables.map((tabbable) => setAttribute(tabbable, "inert", ""));
          return () => {
            restoreAttrs.forEach((attr) => attr());
          };
        };
        let restoreInert = applyInertToTabbables();
        const observerCleanup = observeChildren(contentEl, {
          callback() {
            restoreInert();
            restoreInert = applyInertToTabbables();
          }
        });
        return () => {
          restoreInert();
          observerCleanup();
        };
      }
    },
    actions: {
      setInitial: ({ context, flush: flush2 }) => {
        flush2(() => {
          context.set("initial", true);
        });
      },
      clearInitial: ({ context }) => {
        context.set("initial", false);
      },
      cleanupNode: ({ refs }) => {
        refs.set("stylesRef", null);
      },
      measureSize: ({ context, scope }) => {
        const contentEl = getContentEl$2(scope);
        if (!contentEl) return;
        const { height, width } = contentEl.getBoundingClientRect();
        context.set("size", { height, width });
      },
      computeSize: ({ refs, scope, context }) => {
        var _a2;
        (_a2 = refs.get("cleanup")) == null ? void 0 : _a2();
        const rafCleanup = raf$1(() => {
          const contentEl = getContentEl$2(scope);
          if (!contentEl) return;
          const hidden = contentEl.hidden;
          contentEl.style.animationName = "none";
          contentEl.style.animationDuration = "0s";
          contentEl.hidden = false;
          const rect = contentEl.getBoundingClientRect();
          context.set("size", { height: rect.height, width: rect.width });
          if (context.get("initial")) {
            contentEl.style.animationName = "";
            contentEl.style.animationDuration = "";
          }
          contentEl.hidden = hidden;
        });
        refs.set("cleanup", rafCleanup);
      },
      invokeOnOpen: ({ prop }) => {
        var _a2;
        (_a2 = prop("onOpenChange")) == null ? void 0 : _a2({ open: true });
      },
      invokeOnClose: ({ prop }) => {
        var _a2;
        (_a2 = prop("onOpenChange")) == null ? void 0 : _a2({ open: false });
      },
      invokeOnExitComplete: ({ prop }) => {
        var _a2;
        (_a2 = prop("onExitComplete")) == null ? void 0 : _a2();
      },
      toggleVisibility: ({ prop, send }) => {
        send({ type: prop("open") ? "controlled.open" : "controlled.close" });
      }
    }
  }
});
var anatomy$n = createAnatomy("color-picker", [
  "root",
  "label",
  "control",
  "trigger",
  "positioner",
  "content",
  "area",
  "areaThumb",
  "valueText",
  "areaBackground",
  "channelSlider",
  "channelSliderLabel",
  "channelSliderTrack",
  "channelSliderThumb",
  "channelSliderValueText",
  "channelInput",
  "transparencyGrid",
  "swatchGroup",
  "swatchTrigger",
  "swatchIndicator",
  "swatch",
  "eyeDropperTrigger",
  "formatTrigger",
  "formatSelect"
]);
anatomy$n.build();
var colorPickerAnatomy$1 = anatomy$n.extendWith("view");
var anatomy$m = createAnatomy("combobox").parts(
  "root",
  "clearTrigger",
  "content",
  "control",
  "input",
  "item",
  "itemGroup",
  "itemGroupLabel",
  "itemIndicator",
  "itemText",
  "label",
  "list",
  "positioner",
  "trigger"
);
anatomy$m.build();
var comboboxAnatomy$1 = anatomy$m.extendWith("empty");
var anatomy$l = createAnatomy("dialog").parts(
  "trigger",
  "backdrop",
  "positioner",
  "content",
  "title",
  "description",
  "closeTrigger"
);
var parts$3 = anatomy$l.build();
var getPositionerId = (ctx) => {
  var _a2;
  return ((_a2 = ctx.ids) == null ? void 0 : _a2.positioner) ?? `dialog:${ctx.id}:positioner`;
};
var getBackdropId = (ctx) => {
  var _a2;
  return ((_a2 = ctx.ids) == null ? void 0 : _a2.backdrop) ?? `dialog:${ctx.id}:backdrop`;
};
var getContentId$1 = (ctx) => {
  var _a2;
  return ((_a2 = ctx.ids) == null ? void 0 : _a2.content) ?? `dialog:${ctx.id}:content`;
};
var getTriggerId$1 = (ctx, value) => {
  var _a2;
  const customId = (_a2 = ctx.ids) == null ? void 0 : _a2.trigger;
  if (customId != null) return isFunction(customId) ? customId(value) : customId;
  return value ? `dialog:${ctx.id}:trigger:${value}` : `dialog:${ctx.id}:trigger`;
};
var getTitleId = (ctx) => {
  var _a2;
  return ((_a2 = ctx.ids) == null ? void 0 : _a2.title) ?? `dialog:${ctx.id}:title`;
};
var getDescriptionId = (ctx) => {
  var _a2;
  return ((_a2 = ctx.ids) == null ? void 0 : _a2.description) ?? `dialog:${ctx.id}:description`;
};
var getCloseTriggerId = (ctx) => {
  var _a2;
  return ((_a2 = ctx.ids) == null ? void 0 : _a2.closeTrigger) ?? `dialog:${ctx.id}:close`;
};
var getContentEl$1 = (ctx) => ctx.getById(getContentId$1(ctx));
var getPositionerEl = (ctx) => ctx.getById(getPositionerId(ctx));
var getBackdropEl = (ctx) => ctx.getById(getBackdropId(ctx));
var getTriggerEl$1 = (ctx) => ctx.getById(getTriggerId$1(ctx));
var getTitleEl = (ctx) => ctx.getById(getTitleId(ctx));
var getDescriptionEl = (ctx) => ctx.getById(getDescriptionId(ctx));
var getCloseTriggerEl = (ctx) => ctx.getById(getCloseTriggerId(ctx));
var getTriggerEls = (ctx) => queryAll(ctx.getRootNode(), `[data-scope="dialog"][data-part="trigger"]${getByOwnerId(ctx.id)}`);
var getActiveTriggerEl = (ctx, value) => {
  if (value == null) {
    return getTriggerEl$1(ctx) ?? getTriggerEls(ctx)[0];
  }
  return ctx.getById(getTriggerId$1(ctx, value));
};
function connect$2(service, normalize2) {
  const { state: state2, send, context, prop, scope } = service;
  const ariaLabel = prop("aria-label");
  const open = state2.matches("open");
  const triggerValue = context.get("triggerValue");
  return {
    open,
    setOpen(nextOpen) {
      const open2 = state2.matches("open");
      if (open2 === nextOpen) return;
      send({ type: nextOpen ? "OPEN" : "CLOSE" });
    },
    triggerValue,
    setTriggerValue(value) {
      send({ type: "TRIGGER_VALUE.SET", value });
    },
    getTriggerProps(props = {}) {
      const { value } = props;
      const current = value == null ? false : triggerValue === value;
      return normalize2.button({
        ...parts$3.trigger.attrs,
        dir: prop("dir"),
        id: getTriggerId$1(scope, value),
        "data-ownedby": scope.id,
        "data-value": value,
        "aria-haspopup": "dialog",
        type: "button",
        "aria-expanded": value == null ? open : open && current,
        "data-state": open ? "open" : "closed",
        "aria-controls": getContentId$1(scope),
        "data-current": dataAttr$1(current),
        onClick(event) {
          if (event.defaultPrevented) return;
          const shouldSwitch = open && value != null && !current;
          send({ type: shouldSwitch ? "TRIGGER_VALUE.SET" : "TOGGLE", value });
        }
      });
    },
    getBackdropProps() {
      return normalize2.element({
        ...parts$3.backdrop.attrs,
        dir: prop("dir"),
        hidden: !open,
        id: getBackdropId(scope),
        "data-state": open ? "open" : "closed"
      });
    },
    getPositionerProps() {
      return normalize2.element({
        ...parts$3.positioner.attrs,
        dir: prop("dir"),
        id: getPositionerId(scope),
        style: compact({
          pointerEvents: !open || !prop("modal") ? "none" : void 0
        })
      });
    },
    getContentProps() {
      const rendered = context.get("rendered");
      return normalize2.element({
        ...parts$3.content.attrs,
        dir: prop("dir"),
        role: prop("role"),
        hidden: !open,
        id: getContentId$1(scope),
        tabIndex: -1,
        "data-state": open ? "open" : "closed",
        "aria-modal": prop("modal"),
        "aria-label": ariaLabel || void 0,
        "aria-labelledby": ariaLabel || !rendered.title ? void 0 : getTitleId(scope),
        "aria-describedby": rendered.description ? getDescriptionId(scope) : void 0,
        style: compact({
          pointerEvents: prop("modal") ? void 0 : "auto"
        })
      });
    },
    getTitleProps() {
      return normalize2.element({
        ...parts$3.title.attrs,
        dir: prop("dir"),
        id: getTitleId(scope)
      });
    },
    getDescriptionProps() {
      return normalize2.element({
        ...parts$3.description.attrs,
        dir: prop("dir"),
        id: getDescriptionId(scope)
      });
    },
    getCloseTriggerProps() {
      return normalize2.button({
        ...parts$3.closeTrigger.attrs,
        dir: prop("dir"),
        id: getCloseTriggerId(scope),
        type: "button",
        onClick(event) {
          if (event.defaultPrevented) return;
          event.stopPropagation();
          send({ type: "CLOSE" });
        }
      });
    }
  };
}
var machine$2 = createMachine$1({
  props({ props, scope }) {
    const alertDialog = props.role === "alertdialog";
    const initialFocusEl = alertDialog ? () => getCloseTriggerEl(scope) : void 0;
    const modal = typeof props.modal === "boolean" ? props.modal : true;
    return {
      role: "dialog",
      modal,
      trapFocus: modal,
      preventScroll: modal,
      closeOnInteractOutside: modal && !alertDialog,
      closeOnEscape: true,
      restoreFocus: true,
      initialFocusEl,
      ...props
    };
  },
  initialState({ prop }) {
    const open = prop("open") || prop("defaultOpen");
    return open ? "open" : "closed";
  },
  context({ bindable, prop, scope }) {
    return {
      rendered: bindable(() => ({
        defaultValue: { title: true, description: true }
      })),
      triggerValue: bindable(() => ({
        defaultValue: prop("defaultTriggerValue") ?? null,
        value: prop("triggerValue"),
        onChange(value) {
          const onTriggerValueChange = prop("onTriggerValueChange");
          if (!onTriggerValueChange) return;
          const triggerElement = getActiveTriggerEl(scope, value);
          onTriggerValueChange({ value, triggerElement });
        }
      }))
    };
  },
  watch({ track, action, prop }) {
    track([() => prop("open")], () => {
      action(["toggleVisibility"]);
    });
  },
  states: {
    open: {
      entry: ["checkRenderedElements", "setInitialFocus"],
      effects: ["trackDismissableElement", "trapFocus", "preventScroll", "hideContentBelow"],
      on: {
        "CONTROLLED.CLOSE": {
          target: "closed"
        },
        CLOSE: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnClose"]
          },
          {
            target: "closed",
            actions: ["invokeOnClose"]
          }
        ],
        TOGGLE: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnClose"]
          },
          {
            target: "closed",
            actions: ["invokeOnClose"]
          }
        ],
        "TRIGGER_VALUE.SET": {
          actions: ["setTriggerValue"]
        }
      }
    },
    closed: {
      on: {
        "CONTROLLED.OPEN": {
          target: "open"
        },
        OPEN: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnOpen", "setTriggerValue"]
          },
          {
            target: "open",
            actions: ["invokeOnOpen", "setTriggerValue"]
          }
        ],
        TOGGLE: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnOpen", "setTriggerValue"]
          },
          {
            target: "open",
            actions: ["invokeOnOpen", "setTriggerValue"]
          }
        ],
        "TRIGGER_VALUE.SET": {
          actions: ["setTriggerValue"]
        }
      }
    }
  },
  implementations: {
    guards: {
      isOpenControlled: ({ prop }) => prop("open") != void 0
    },
    effects: {
      trackDismissableElement({ scope, send, prop }) {
        const getContentEl2 = () => getContentEl$1(scope);
        return trackDismissableElement(getContentEl2, {
          type: "dialog",
          defer: true,
          pointerBlocking: prop("modal"),
          layerStyleTargets: [() => getBackdropEl(scope), () => getPositionerEl(scope)],
          exclude: [getTriggerEl$1(scope), ...getTriggerEls(scope)].filter(Boolean),
          onInteractOutside(event) {
            var _a2;
            (_a2 = prop("onInteractOutside")) == null ? void 0 : _a2(event);
            if (!prop("closeOnInteractOutside")) {
              event.preventDefault();
            }
          },
          persistentElements: prop("persistentElements"),
          onFocusOutside: prop("onFocusOutside"),
          onPointerDownOutside: prop("onPointerDownOutside"),
          onRequestDismiss: prop("onRequestDismiss"),
          onEscapeKeyDown(event) {
            var _a2;
            (_a2 = prop("onEscapeKeyDown")) == null ? void 0 : _a2(event);
            if (!prop("closeOnEscape")) {
              event.preventDefault();
            }
          },
          onDismiss() {
            send({ type: "CLOSE", src: "interact-outside" });
          }
        });
      },
      preventScroll({ scope, prop }) {
        if (!prop("preventScroll")) return;
        return preventBodyScroll(scope.getDoc());
      },
      trapFocus({ scope, prop, context }) {
        if (!prop("trapFocus")) return;
        const contentEl = () => getContentEl$1(scope);
        return trapFocus(contentEl, {
          preventScroll: true,
          returnFocusOnDeactivate: !!prop("restoreFocus"),
          initialFocus: () => getInitialFocus({
            root: getContentEl$1(scope),
            getInitialEl: prop("initialFocusEl")
          }),
          setReturnFocus: (el) => {
            var _a2;
            const finalFocusEl = (_a2 = prop("finalFocusEl")) == null ? void 0 : _a2();
            if (finalFocusEl) return finalFocusEl;
            const triggerValue = context.get("triggerValue");
            if (triggerValue) {
              const activeTriggerEl = getActiveTriggerEl(scope, triggerValue);
              if (activeTriggerEl) return activeTriggerEl;
            }
            const fallbackTrigger = getTriggerEls(scope)[0];
            if (fallbackTrigger) return fallbackTrigger;
            return el;
          },
          getShadowRoot: true
        });
      },
      hideContentBelow({ scope, prop }) {
        if (!prop("modal")) return;
        const getElements2 = () => [getContentEl$1(scope)];
        return ariaHidden(getElements2, { defer: true });
      }
    },
    actions: {
      setInitialFocus({ prop, scope }) {
        if (prop("trapFocus")) return;
        raf$1(() => {
          const element = getInitialFocus({
            root: getContentEl$1(scope),
            getInitialEl: prop("initialFocusEl")
          });
          element == null ? void 0 : element.focus({ preventScroll: true });
        });
      },
      checkRenderedElements({ context, scope }) {
        raf$1(() => {
          context.set("rendered", {
            title: !!getTitleEl(scope),
            description: !!getDescriptionEl(scope)
          });
        });
      },
      invokeOnClose({ prop }) {
        var _a2;
        (_a2 = prop("onOpenChange")) == null ? void 0 : _a2({ open: false });
      },
      invokeOnOpen({ prop }) {
        var _a2;
        (_a2 = prop("onOpenChange")) == null ? void 0 : _a2({ open: true });
      },
      setTriggerValue({ context, event }) {
        if (event.value === void 0) return;
        context.set("triggerValue", event.value);
      },
      toggleVisibility({ prop, send, event }) {
        send({
          type: prop("open") ? "CONTROLLED.OPEN" : "CONTROLLED.CLOSE",
          previousEvent: event
        });
      }
    }
  }
});
var anatomy$k = createAnatomy("editable").parts(
  "root",
  "area",
  "label",
  "preview",
  "input",
  "editTrigger",
  "submitTrigger",
  "cancelTrigger",
  "control"
);
anatomy$k.build();
var fieldAnatomy$1 = createAnatomy("field").parts("root", "errorText", "helperText", "input", "label", "select", "textarea", "requiredIndicator");
var parts$2 = fieldAnatomy$1.build();
var fieldsetAnatomy$1 = createAnatomy("fieldset").parts("root", "errorText", "helperText", "legend");
fieldsetAnatomy$1.build();
var anatomy$j = createAnatomy("file-upload").parts(
  "root",
  "dropzone",
  "item",
  "itemDeleteTrigger",
  "itemGroup",
  "itemName",
  "itemPreview",
  "itemPreviewImage",
  "itemSizeText",
  "label",
  "trigger",
  "clearTrigger"
);
anatomy$j.build();
var anatomy$i = createAnatomy("hoverCard").parts("arrow", "arrowTip", "trigger", "positioner", "content");
anatomy$i.build();
var anatomy$h = createAnatomy("listbox").parts(
  "label",
  "input",
  "item",
  "itemText",
  "itemIndicator",
  "itemGroup",
  "itemGroupLabel",
  "content",
  "root",
  "valueText"
);
anatomy$h.build();
var listboxAnatomy$1 = anatomy$h.extendWith("empty");
var anatomy$g = createAnatomy("menu").parts(
  "arrow",
  "arrowTip",
  "content",
  "contextTrigger",
  "indicator",
  "item",
  "itemGroup",
  "itemGroupLabel",
  "itemIndicator",
  "itemText",
  "positioner",
  "separator",
  "trigger",
  "triggerItem"
);
anatomy$g.build();
var anatomy$f = createAnatomy("numberInput").parts(
  "root",
  "label",
  "input",
  "control",
  "valueText",
  "incrementTrigger",
  "decrementTrigger",
  "scrubber"
);
anatomy$f.build();
var anatomy$e = createAnatomy("pinInput").parts("root", "label", "input", "control");
anatomy$e.build();
var anatomy$d = createAnatomy("popover").parts(
  "arrow",
  "arrowTip",
  "anchor",
  "trigger",
  "indicator",
  "positioner",
  "content",
  "title",
  "description",
  "closeTrigger"
);
anatomy$d.build();
var anatomy$c = createAnatomy("progress").parts(
  "root",
  "label",
  "track",
  "range",
  "valueText",
  "view",
  "circle",
  "circleTrack",
  "circleRange"
);
anatomy$c.build();
var anatomy$b = createAnatomy("qr-code").parts("root", "frame", "pattern", "overlay", "downloadTrigger");
anatomy$b.build();
var anatomy$a = createAnatomy("radio-group").parts(
  "root",
  "label",
  "item",
  "itemText",
  "itemControl",
  "indicator"
);
anatomy$a.build();
var anatomy$9 = createAnatomy("rating-group").parts("root", "label", "item", "control");
anatomy$9.build();
var anatomy$8 = createAnatomy("scroll-area").parts("root", "viewport", "content", "scrollbar", "thumb", "corner");
anatomy$8.build();
var segmentGroupAnatomy = anatomy$a.rename("segment-group");
segmentGroupAnatomy.build();
var anatomy$7 = createAnatomy("select").parts(
  "label",
  "positioner",
  "trigger",
  "indicator",
  "clearTrigger",
  "item",
  "itemText",
  "itemIndicator",
  "itemGroup",
  "itemGroupLabel",
  "list",
  "content",
  "root",
  "control",
  "valueText"
);
anatomy$7.build();
var anatomy$6 = createAnatomy("slider").parts(
  "root",
  "label",
  "thumb",
  "valueText",
  "track",
  "range",
  "control",
  "markerGroup",
  "marker",
  "draggingIndicator"
);
var parts$1 = anatomy$6.build();
var getRootId$1 = (ctx) => {
  var _a2;
  return ((_a2 = ctx.ids) == null ? void 0 : _a2.root) ?? `slider:${ctx.id}`;
};
var getThumbId = (ctx, index) => {
  var _a2, _b2;
  return ((_b2 = (_a2 = ctx.ids) == null ? void 0 : _a2.thumb) == null ? void 0 : _b2.call(_a2, index)) ?? `slider:${ctx.id}:thumb:${index}`;
};
var getHiddenInputId = (ctx, index) => {
  var _a2, _b2;
  return ((_b2 = (_a2 = ctx.ids) == null ? void 0 : _a2.hiddenInput) == null ? void 0 : _b2.call(_a2, index)) ?? `slider:${ctx.id}:input:${index}`;
};
var getControlId = (ctx) => {
  var _a2;
  return ((_a2 = ctx.ids) == null ? void 0 : _a2.control) ?? `slider:${ctx.id}:control`;
};
var getTrackId = (ctx) => {
  var _a2;
  return ((_a2 = ctx.ids) == null ? void 0 : _a2.track) ?? `slider:${ctx.id}:track`;
};
var getRangeId = (ctx) => {
  var _a2;
  return ((_a2 = ctx.ids) == null ? void 0 : _a2.range) ?? `slider:${ctx.id}:range`;
};
var getLabelId = (ctx) => {
  var _a2;
  return ((_a2 = ctx.ids) == null ? void 0 : _a2.label) ?? `slider:${ctx.id}:label`;
};
var getValueTextId = (ctx) => {
  var _a2;
  return ((_a2 = ctx.ids) == null ? void 0 : _a2.valueText) ?? `slider:${ctx.id}:value-text`;
};
var getMarkerId = (ctx, value) => {
  var _a2, _b2;
  return ((_b2 = (_a2 = ctx.ids) == null ? void 0 : _a2.marker) == null ? void 0 : _b2.call(_a2, value)) ?? `slider:${ctx.id}:marker:${value}`;
};
var getRootEl = (ctx) => ctx.getById(getRootId$1(ctx));
var getThumbEl = (ctx, index) => ctx.getById(getThumbId(ctx, index));
var getThumbEls = (ctx) => queryAll(getControlEl(ctx), "[role=slider]");
var getFirstThumbEl = (ctx) => getThumbEls(ctx)[0];
var getHiddenInputEl = (ctx, index) => ctx.getById(getHiddenInputId(ctx, index));
var getControlEl = (ctx) => ctx.getById(getControlId(ctx));
var getThumbInset = (thumbSize, thumbAlignment, orientation) => {
  const isContain = thumbAlignment === "contain";
  const isVertical = orientation === "vertical";
  return isContain ? (isVertical ? (thumbSize == null ? void 0 : thumbSize.height) ?? 0 : (thumbSize == null ? void 0 : thumbSize.width) ?? 0) / 2 : 0;
};
var getPointValue = (params, point) => {
  const { context, prop, scope, refs } = params;
  const controlEl = getControlEl(scope);
  if (!controlEl) return;
  const offset = refs.get("thumbDragOffset");
  const adjustedPoint = {
    x: point.x - ((offset == null ? void 0 : offset.x) ?? 0),
    y: point.y - ((offset == null ? void 0 : offset.y) ?? 0)
  };
  const thumbInset = getThumbInset(context.get("thumbSize"), prop("thumbAlignment"), prop("orientation"));
  const relativePoint = getRelativePointWithInset(adjustedPoint, controlEl, thumbInset);
  const percent = relativePoint.getPercentValue({
    orientation: prop("orientation"),
    dir: prop("dir"),
    inverted: { y: true }
  });
  return getPercentValue(percent, prop("min"), prop("max"), prop("step"));
};
function getRelativePointWithInset(point, element, inset) {
  const { left, top, width, height } = element.getBoundingClientRect();
  const effectiveWidth = width - inset * 2;
  const effectiveHeight = height - inset * 2;
  const effectiveLeft = left + inset;
  const effectiveTop = top + inset;
  const offset = {
    x: point.x - effectiveLeft,
    y: point.y - effectiveTop
  };
  const percent = {
    x: effectiveWidth > 0 ? clampPercent(offset.x / effectiveWidth) : 0,
    y: effectiveHeight > 0 ? clampPercent(offset.y / effectiveHeight) : 0
  };
  function getPercentValue2(options = {}) {
    const { dir = "ltr", orientation = "horizontal", inverted } = options;
    const invertX = typeof inverted === "object" ? inverted.x : inverted;
    const invertY = typeof inverted === "object" ? inverted.y : inverted;
    if (orientation === "horizontal") {
      return dir === "rtl" || invertX ? 1 - percent.x : percent.x;
    }
    return invertY ? 1 - percent.y : percent.y;
  }
  return { offset, percent, getPercentValue: getPercentValue2 };
}
var dispatchChangeEvent = (ctx, value) => {
  value.forEach((value2, index) => {
    const inputEl = getHiddenInputEl(ctx, index);
    if (!inputEl) return;
    dispatchInputValueEvent(inputEl, { value: value2 });
  });
};
var getOffsetRect$1 = (el) => ({
  left: (el == null ? void 0 : el.offsetLeft) ?? 0,
  top: (el == null ? void 0 : el.offsetTop) ?? 0,
  width: (el == null ? void 0 : el.offsetWidth) ?? 0,
  height: (el == null ? void 0 : el.offsetHeight) ?? 0
});
function getBounds(value) {
  const firstValue = value[0];
  const lastThumb = value[value.length - 1];
  return [firstValue, lastThumb];
}
function getRangeOffsets(params) {
  const { prop, computed } = params;
  const valuePercent = computed("valuePercent");
  const [firstPercent, lastPercent] = getBounds(valuePercent);
  if (valuePercent.length === 1) {
    if (prop("origin") === "center") {
      const isNegative = valuePercent[0] < 50;
      const start = isNegative ? `${valuePercent[0]}%` : "50%";
      const end = isNegative ? "50%" : `${100 - valuePercent[0]}%`;
      return { start, end };
    }
    if (prop("origin") === "end") {
      return { start: `${lastPercent}%`, end: "0%" };
    }
    return { start: "0%", end: `${100 - lastPercent}%` };
  }
  return { start: `${firstPercent}%`, end: `${100 - lastPercent}%` };
}
function getRangeStyle(params) {
  const { computed } = params;
  const isVertical = computed("isVertical");
  const isRtl = computed("isRtl");
  if (isVertical) {
    return {
      position: "absolute",
      bottom: "var(--slider-range-start)",
      top: "var(--slider-range-end)"
    };
  }
  return {
    position: "absolute",
    [isRtl ? "right" : "left"]: "var(--slider-range-start)",
    [isRtl ? "left" : "right"]: "var(--slider-range-end)"
  };
}
function getVerticalThumbOffset(params, value) {
  const { context, prop } = params;
  const { height = 0 } = context.get("thumbSize") ?? {};
  const getValue = getValueTransformer([prop("min"), prop("max")], [-height / 2, height / 2]);
  return parseFloat(getValue(value).toFixed(2));
}
function getHorizontalThumbOffset(params, value) {
  const { computed, context, prop } = params;
  const { width = 0 } = context.get("thumbSize") ?? {};
  const isRtl = computed("isRtl");
  if (isRtl) {
    const getValue2 = getValueTransformer([prop("max"), prop("min")], [-width / 2, width / 2]);
    return -1 * parseFloat(getValue2(value).toFixed(2));
  }
  const getValue = getValueTransformer([prop("min"), prop("max")], [-width / 2, width / 2]);
  return parseFloat(getValue(value).toFixed(2));
}
function getOffset(params, percent, value) {
  const { computed, prop } = params;
  if (prop("thumbAlignment") === "center") return `${percent}%`;
  const offset = computed("isVertical") ? getVerticalThumbOffset(params, value) : getHorizontalThumbOffset(params, value);
  return `calc(${percent}% - ${offset}px)`;
}
function getThumbOffset(params, value) {
  const { prop } = params;
  const percent = getValuePercent(value, prop("min"), prop("max")) * 100;
  return getOffset(params, percent, value);
}
function getVisibility(params) {
  const { computed, prop } = params;
  let visibility = "visible";
  if (prop("thumbAlignment") === "contain" && !computed("hasMeasuredThumbSize")) {
    visibility = "hidden";
  }
  return visibility;
}
function getThumbStyle(params, index) {
  const { computed, context } = params;
  const placementProp = computed("isVertical") ? "bottom" : "insetInlineStart";
  const focusedIndex = context.get("focusedIndex");
  return {
    visibility: getVisibility(params),
    position: "absolute",
    transform: "var(--slider-thumb-transform)",
    [placementProp]: `var(--slider-thumb-offset-${index})`,
    zIndex: focusedIndex === index ? 1 : void 0
  };
}
function getControlStyle() {
  return {
    touchAction: "none",
    userSelect: "none",
    WebkitUserSelect: "none",
    position: "relative"
  };
}
function getRootStyle(params) {
  const { context, computed } = params;
  const isVertical = computed("isVertical");
  const isRtl = computed("isRtl");
  const range = getRangeOffsets(params);
  const thumbSize = context.get("thumbSize");
  const offsetStyles = context.get("value").reduce((styles, value, index) => {
    const offset = getThumbOffset(params, value);
    return { ...styles, [`--slider-thumb-offset-${index}`]: offset };
  }, {});
  return {
    ...offsetStyles,
    "--slider-thumb-width": toPx$1(thumbSize == null ? void 0 : thumbSize.width),
    "--slider-thumb-height": toPx$1(thumbSize == null ? void 0 : thumbSize.height),
    "--slider-thumb-transform": isVertical ? "translateY(50%)" : isRtl ? "translateX(50%)" : "translateX(-50%)",
    "--slider-range-start": range.start,
    "--slider-range-end": range.end
  };
}
function getMarkerStyle(params, value) {
  const { computed } = params;
  const isHorizontal = computed("isHorizontal");
  const isRtl = computed("isRtl");
  return {
    visibility: getVisibility(params),
    position: "absolute",
    pointerEvents: "none",
    [isHorizontal ? "insetInlineStart" : "bottom"]: getThumbOffset(params, value),
    translate: "var(--translate-x) var(--translate-y)",
    "--translate-x": isHorizontal ? isRtl ? "50%" : "-50%" : "0%",
    "--translate-y": !isHorizontal ? "50%" : "0%"
  };
}
function getMarkerGroupStyle() {
  return {
    userSelect: "none",
    WebkitUserSelect: "none",
    pointerEvents: "none",
    position: "relative"
  };
}
function getThumbBounds(ctx) {
  const { index, values, min: min2, max: max2, gap } = ctx;
  const prevThumb = values[index - 1];
  const nextThumb = values[index + 1];
  return {
    min: prevThumb != null ? prevThumb + gap : min2,
    max: nextThumb != null ? nextThumb - gap : max2
  };
}
function round(value) {
  return Math.round(value * 1e10) / 1e10;
}
function handleNone(ctx) {
  const { index, value, values } = ctx;
  const bounds = getThumbBounds(ctx);
  const nextValues = values.slice();
  nextValues[index] = round(clampValue(value, bounds.min, bounds.max));
  return { values: nextValues, index, swapped: false };
}
function handlePush(ctx) {
  const { index, value, values, min: min2, max: max2, gap } = ctx;
  const nextValues = values.slice();
  const absoluteMin = min2 + index * gap;
  const absoluteMax = max2 - (values.length - 1 - index) * gap;
  nextValues[index] = round(clampValue(value, absoluteMin, absoluteMax));
  for (let i = index + 1; i < values.length; i++) {
    const minAllowed = nextValues[i - 1] + gap;
    if (nextValues[i] < minAllowed) {
      nextValues[i] = round(minAllowed);
    }
  }
  for (let i = index - 1; i >= 0; i--) {
    const maxAllowed = nextValues[i + 1] - gap;
    if (nextValues[i] > maxAllowed) {
      nextValues[i] = round(maxAllowed);
    }
  }
  return { values: nextValues, index, swapped: false };
}
function handleSwap(ctx, startValue) {
  const { index, value, values, gap } = ctx;
  const prevThumb = values[index - 1];
  const nextThumb = values[index + 1];
  const crossingNext = nextThumb != null && value >= nextThumb && value > startValue;
  const crossingPrev = prevThumb != null && value <= prevThumb && value < startValue;
  if (!crossingNext && !crossingPrev) {
    return handleNone(ctx);
  }
  const swapIndex = crossingNext ? index + 1 : index - 1;
  const nextValues = values.slice();
  const newCtx = { ...ctx, index: swapIndex };
  const bounds = getThumbBounds(newCtx);
  nextValues[swapIndex] = round(clampValue(value, bounds.min, bounds.max));
  nextValues[index] = values[swapIndex];
  if (crossingNext && nextValues[index] > nextValues[swapIndex] - gap) {
    nextValues[index] = round(nextValues[swapIndex] - gap);
  } else if (crossingPrev && nextValues[index] < nextValues[swapIndex] + gap) {
    nextValues[index] = round(nextValues[swapIndex] + gap);
  }
  return { values: nextValues, index: swapIndex, swapped: true };
}
function resolveThumbCollision(behavior, index, value, values, min2, max2, step, minStepsBetweenThumbs, startValue) {
  if (values.length === 1) {
    return { values: [round(clampValue(value, min2, max2))], index: 0, swapped: false };
  }
  const gap = step * minStepsBetweenThumbs;
  const ctx = { behavior, index, value, values, min: min2, max: max2, gap };
  switch (behavior) {
    case "push":
      return handlePush(ctx);
    case "swap":
      return handleSwap(ctx, startValue ?? values[index]);
    case "none":
    default:
      return handleNone(ctx);
  }
}
function normalizeValues(params, nextValues) {
  return nextValues.map((value, index) => {
    return constrainValue(params, value, index);
  });
}
function getRangeAtIndex(params, index) {
  const { context, prop } = params;
  const step = prop("step") * prop("minStepsBetweenThumbs");
  return getValueRanges(context.get("value"), prop("min"), prop("max"), step)[index];
}
function constrainValue(params, value, index) {
  const { prop } = params;
  const range = getRangeAtIndex(params, index);
  const snapValue = snapValueToStep(value, prop("min"), prop("max"), prop("step"));
  return clampValue(snapValue, range.min, range.max);
}
function decrement(params, index, step) {
  const { context, prop } = params;
  const idx = index ?? context.get("focusedIndex");
  const range = getRangeAtIndex(params, idx);
  const nextValues = getPreviousStepValue(idx, {
    ...range,
    step: step ?? prop("step"),
    values: context.get("value")
  });
  nextValues[idx] = clampValue(nextValues[idx], range.min, range.max);
  return nextValues;
}
function increment(params, index, step) {
  const { context, prop } = params;
  const idx = index ?? context.get("focusedIndex");
  const range = getRangeAtIndex(params, idx);
  const nextValues = getNextStepValue(idx, {
    ...range,
    step: step ?? prop("step"),
    values: context.get("value")
  });
  nextValues[idx] = clampValue(nextValues[idx], range.min, range.max);
  return nextValues;
}
function getClosestIndex(params, pointValue) {
  const { context } = params;
  const values = context.get("value");
  let closestIndex = 0;
  let minDistance = Math.abs(values[0] - pointValue);
  for (let i = 1; i < values.length; i++) {
    const distance = Math.abs(values[i] - pointValue);
    if (distance <= minDistance) {
      closestIndex = i;
      minDistance = distance;
    }
  }
  return selectMovableThumb(params, closestIndex);
}
function selectMovableThumb(params, index) {
  const { context, prop } = params;
  const values = context.get("value");
  const max2 = prop("max");
  const thumbValue = values[index];
  if (thumbValue === max2) {
    let movableIndex = index;
    while (movableIndex > 0 && values[movableIndex - 1] === max2) {
      movableIndex -= 1;
    }
    return movableIndex;
  }
  return index;
}
function connect$1(service, normalize2) {
  const { state: state2, send, context, prop, computed, scope } = service;
  const ariaLabel = prop("aria-label");
  const ariaLabelledBy = prop("aria-labelledby");
  const sliderValue = context.get("value");
  const focusedIndex = context.get("focusedIndex");
  const focused = state2.matches("focus");
  const dragging = state2.matches("dragging");
  const disabled = computed("isDisabled");
  const invalid = prop("invalid");
  const interactive = computed("isInteractive");
  const isHorizontal = prop("orientation") === "horizontal";
  const isVertical = prop("orientation") === "vertical";
  function getValuePercentFn(value) {
    return getValuePercent(value, prop("min"), prop("max"));
  }
  function getPercentValueFn(percent) {
    return getPercentValue(percent, prop("min"), prop("max"), prop("step"));
  }
  return {
    value: sliderValue,
    dragging,
    focused,
    setValue(value) {
      send({ type: "SET_VALUE", value });
    },
    getThumbValue(index) {
      return sliderValue[index];
    },
    setThumbValue(index, value) {
      send({ type: "SET_VALUE", index, value });
    },
    getValuePercent: getValuePercentFn,
    getPercentValue: getPercentValueFn,
    getThumbPercent(index) {
      return getValuePercentFn(sliderValue[index]);
    },
    setThumbPercent(index, percent) {
      const value = getPercentValueFn(percent);
      send({ type: "SET_VALUE", index, value });
    },
    getThumbMin(index) {
      return getRangeAtIndex(service, index).min;
    },
    getThumbMax(index) {
      return getRangeAtIndex(service, index).max;
    },
    increment(index) {
      send({ type: "INCREMENT", index });
    },
    decrement(index) {
      send({ type: "DECREMENT", index });
    },
    focus() {
      if (!interactive) return;
      send({ type: "FOCUS", index: 0 });
    },
    getLabelProps() {
      return normalize2.label({
        ...parts$1.label.attrs,
        dir: prop("dir"),
        "data-disabled": dataAttr$1(disabled),
        "data-orientation": prop("orientation"),
        "data-invalid": dataAttr$1(invalid),
        "data-dragging": dataAttr$1(dragging),
        "data-focus": dataAttr$1(focused),
        id: getLabelId(scope),
        htmlFor: getHiddenInputId(scope, 0),
        onClick(event) {
          var _a2;
          if (!interactive) return;
          event.preventDefault();
          (_a2 = getFirstThumbEl(scope)) == null ? void 0 : _a2.focus();
        },
        style: {
          userSelect: "none",
          WebkitUserSelect: "none"
        }
      });
    },
    getRootProps() {
      return normalize2.element({
        ...parts$1.root.attrs,
        "data-disabled": dataAttr$1(disabled),
        "data-orientation": prop("orientation"),
        "data-dragging": dataAttr$1(dragging),
        "data-invalid": dataAttr$1(invalid),
        "data-focus": dataAttr$1(focused),
        id: getRootId$1(scope),
        dir: prop("dir"),
        style: getRootStyle(service)
      });
    },
    getValueTextProps() {
      return normalize2.element({
        ...parts$1.valueText.attrs,
        dir: prop("dir"),
        "data-disabled": dataAttr$1(disabled),
        "data-orientation": prop("orientation"),
        "data-invalid": dataAttr$1(invalid),
        "data-focus": dataAttr$1(focused),
        id: getValueTextId(scope)
      });
    },
    getTrackProps() {
      return normalize2.element({
        ...parts$1.track.attrs,
        dir: prop("dir"),
        id: getTrackId(scope),
        "data-disabled": dataAttr$1(disabled),
        "data-invalid": dataAttr$1(invalid),
        "data-dragging": dataAttr$1(dragging),
        "data-orientation": prop("orientation"),
        "data-focus": dataAttr$1(focused),
        style: { position: "relative" }
      });
    },
    getThumbProps(props) {
      var _a2;
      const { index = 0, name } = props;
      const value = sliderValue[index];
      const range = getRangeAtIndex(service, index);
      const valueText = (_a2 = prop("getAriaValueText")) == null ? void 0 : _a2({ value, index });
      const _ariaLabel = Array.isArray(ariaLabel) ? ariaLabel[index] : ariaLabel;
      const _ariaLabelledBy = Array.isArray(ariaLabelledBy) ? ariaLabelledBy[index] : ariaLabelledBy;
      return normalize2.element({
        ...parts$1.thumb.attrs,
        dir: prop("dir"),
        "data-index": index,
        "data-name": name,
        id: getThumbId(scope, index),
        "data-disabled": dataAttr$1(disabled),
        "data-orientation": prop("orientation"),
        "data-focus": dataAttr$1(focused && focusedIndex === index),
        "data-dragging": dataAttr$1(dragging && focusedIndex === index),
        draggable: false,
        "aria-disabled": ariaAttr(disabled),
        "aria-label": _ariaLabel,
        "aria-labelledby": _ariaLabelledBy ?? getLabelId(scope),
        "aria-orientation": prop("orientation"),
        "aria-valuemax": range.max,
        "aria-valuemin": range.min,
        "aria-valuenow": sliderValue[index],
        "aria-valuetext": valueText,
        role: "slider",
        tabIndex: disabled ? void 0 : 0,
        style: getThumbStyle(service, index),
        onPointerDown(event) {
          if (!interactive) return;
          if (!isLeftClick(event)) return;
          const thumbEl = event.currentTarget;
          const rect = thumbEl.getBoundingClientRect();
          const midpoint = {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2
          };
          const offset = {
            x: event.clientX - midpoint.x,
            y: event.clientY - midpoint.y
          };
          send({ type: "THUMB_POINTER_DOWN", index, offset });
          event.stopPropagation();
        },
        onBlur() {
          if (!interactive) return;
          send({ type: "BLUR" });
        },
        onFocus() {
          if (!interactive) return;
          send({ type: "FOCUS", index });
        },
        onKeyDown(event) {
          if (event.defaultPrevented) return;
          if (!interactive) return;
          const step = getEventStepValue(event, { step: prop("step"), largeStep: prop("largeStep") });
          const keyMap2 = {
            ArrowUp() {
              if (isHorizontal) return;
              send({ type: "ARROW_INC", step, src: "ArrowUp" });
            },
            ArrowDown() {
              if (isHorizontal) return;
              send({ type: "ARROW_DEC", step, src: "ArrowDown" });
            },
            ArrowLeft() {
              if (isVertical) return;
              send({ type: "ARROW_DEC", step, src: "ArrowLeft" });
            },
            ArrowRight() {
              if (isVertical) return;
              send({ type: "ARROW_INC", step, src: "ArrowRight" });
            },
            PageUp() {
              send({ type: "ARROW_INC", step, src: "PageUp" });
            },
            PageDown() {
              send({ type: "ARROW_DEC", step, src: "PageDown" });
            },
            Home() {
              send({ type: "HOME" });
            },
            End() {
              send({ type: "END" });
            }
          };
          const key = getEventKey(event, {
            dir: prop("dir"),
            orientation: prop("orientation")
          });
          const exec = keyMap2[key];
          if (exec) {
            exec(event);
            event.preventDefault();
            event.stopPropagation();
          }
        }
      });
    },
    getHiddenInputProps(props) {
      const { index = 0, name } = props;
      return normalize2.input({
        name: name ?? (prop("name") ? prop("name") + (sliderValue.length > 1 ? "[]" : "") : void 0),
        form: prop("form"),
        type: "text",
        hidden: true,
        defaultValue: sliderValue[index],
        id: getHiddenInputId(scope, index)
      });
    },
    getRangeProps() {
      return normalize2.element({
        id: getRangeId(scope),
        ...parts$1.range.attrs,
        dir: prop("dir"),
        "data-dragging": dataAttr$1(dragging),
        "data-focus": dataAttr$1(focused),
        "data-invalid": dataAttr$1(invalid),
        "data-disabled": dataAttr$1(disabled),
        "data-orientation": prop("orientation"),
        style: getRangeStyle(service)
      });
    },
    getControlProps() {
      return normalize2.element({
        ...parts$1.control.attrs,
        dir: prop("dir"),
        id: getControlId(scope),
        "data-dragging": dataAttr$1(dragging),
        "data-disabled": dataAttr$1(disabled),
        "data-orientation": prop("orientation"),
        "data-invalid": dataAttr$1(invalid),
        "data-focus": dataAttr$1(focused),
        style: getControlStyle(),
        onPointerDown(event) {
          if (!interactive) return;
          if (!isLeftClick(event)) return;
          if (isModifierKey(event)) return;
          const point = getEventPoint(event);
          send({ type: "POINTER_DOWN", point });
          event.preventDefault();
          event.stopPropagation();
        }
      });
    },
    getMarkerGroupProps() {
      return normalize2.element({
        ...parts$1.markerGroup.attrs,
        role: "presentation",
        dir: prop("dir"),
        "aria-hidden": true,
        "data-orientation": prop("orientation"),
        style: getMarkerGroupStyle()
      });
    },
    getMarkerProps(props) {
      const style = getMarkerStyle(service, props.value);
      let markerState;
      if (props.value < first(sliderValue)) {
        markerState = "under-value";
      } else if (props.value > last(sliderValue)) {
        markerState = "over-value";
      } else {
        markerState = "at-value";
      }
      return normalize2.element({
        ...parts$1.marker.attrs,
        id: getMarkerId(scope, props.value),
        role: "presentation",
        dir: prop("dir"),
        "data-orientation": prop("orientation"),
        "data-value": props.value,
        "data-disabled": dataAttr$1(disabled),
        "data-state": markerState,
        style
      });
    },
    getDraggingIndicatorProps(props) {
      const { index = 0 } = props;
      const isDragging = index === focusedIndex && dragging;
      return normalize2.element({
        ...parts$1.draggingIndicator.attrs,
        role: "presentation",
        dir: prop("dir"),
        hidden: !isDragging,
        "data-orientation": prop("orientation"),
        "data-state": isDragging ? "open" : "closed",
        style: getThumbStyle(service, index)
      });
    }
  };
}
var isEqualSize = (a, b) => {
  return (a == null ? void 0 : a.width) === (b == null ? void 0 : b.width) && (a == null ? void 0 : a.height) === (b == null ? void 0 : b.height);
};
var normalize$1 = (value, min2, max2, step, minStepsBetweenThumbs) => {
  const ranges = getValueRanges(value, min2, max2, minStepsBetweenThumbs * step);
  return ranges.map((range) => {
    const snapValue = snapValueToStep(range.value, range.min, range.max, step);
    const rangeValue = clampValue(snapValue, range.min, range.max);
    if (!isValueWithinRange(rangeValue, min2, max2)) {
      throw new Error(
        "[zag-js/slider] The configured `min`, `max`, `step` or `minStepsBetweenThumbs` values are invalid"
      );
    }
    return rangeValue;
  });
};
var machine$1 = createMachine$1({
  props({ props }) {
    const min2 = props.min ?? 0;
    const max2 = props.max ?? 100;
    const step = props.step ?? 1;
    const defaultValue = props.defaultValue ?? [min2];
    const minStepsBetweenThumbs = props.minStepsBetweenThumbs ?? 0;
    return {
      dir: "ltr",
      thumbAlignment: "contain",
      origin: "start",
      orientation: "horizontal",
      thumbCollisionBehavior: "none",
      minStepsBetweenThumbs,
      ...props,
      largeStep: props.largeStep ?? 10 * step,
      defaultValue: normalize$1(defaultValue, min2, max2, step, minStepsBetweenThumbs),
      value: props.value ? normalize$1(props.value, min2, max2, step, minStepsBetweenThumbs) : void 0,
      max: max2,
      step,
      min: min2
    };
  },
  initialState() {
    return "idle";
  },
  context({ prop, bindable, getContext }) {
    return {
      thumbSize: bindable(() => ({
        defaultValue: prop("thumbSize") || null
      })),
      value: bindable(() => ({
        defaultValue: prop("defaultValue"),
        value: prop("value"),
        isEqual: isEqual$1,
        hash(a) {
          return a.join(",");
        },
        onChange(value) {
          var _a2;
          (_a2 = prop("onValueChange")) == null ? void 0 : _a2({ value });
        }
      })),
      focusedIndex: bindable(() => ({
        defaultValue: -1,
        onChange(value) {
          var _a2;
          const ctx = getContext();
          (_a2 = prop("onFocusChange")) == null ? void 0 : _a2({ focusedIndex: value, value: ctx.get("value") });
        }
      })),
      fieldsetDisabled: bindable(() => ({
        defaultValue: false
      }))
    };
  },
  refs() {
    return {
      thumbDragOffset: null,
      thumbDragStartValue: null
    };
  },
  computed: {
    isHorizontal: ({ prop }) => prop("orientation") === "horizontal",
    isVertical: ({ prop }) => prop("orientation") === "vertical",
    isRtl: ({ prop }) => prop("orientation") === "horizontal" && prop("dir") === "rtl",
    isDisabled: ({ context, prop }) => !!prop("disabled") || context.get("fieldsetDisabled"),
    isInteractive: ({ prop, computed }) => !(prop("readOnly") || computed("isDisabled")),
    hasMeasuredThumbSize: ({ context }) => context.get("thumbSize") != null,
    valuePercent: memo$2(
      ({ context, prop }) => [context.get("value"), prop("min"), prop("max")],
      ([value, min2, max2]) => value.map((value2) => 100 * getValuePercent(value2, min2, max2))
    )
  },
  watch({ track, action, context, computed, send }) {
    track([() => context.hash("value")], () => {
      action(["syncInputElements", "dispatchChangeEvent"]);
    });
    track([() => computed("isDisabled")], () => {
      if (computed("isDisabled")) {
        send({ type: "POINTER_CANCEL" });
      }
    });
  },
  effects: ["trackFormControlState", "trackThumbSize"],
  on: {
    SET_VALUE: [
      {
        guard: "hasIndex",
        actions: ["setValueAtIndex", "invokeOnChangeEnd"]
      },
      {
        actions: ["setValue", "invokeOnChangeEnd"]
      }
    ],
    INCREMENT: {
      actions: ["incrementThumbAtIndex", "invokeOnChangeEnd"]
    },
    DECREMENT: {
      actions: ["decrementThumbAtIndex", "invokeOnChangeEnd"]
    }
  },
  states: {
    idle: {
      on: {
        POINTER_DOWN: {
          target: "dragging",
          actions: ["setClosestThumbIndex", "setThumbDragStartValue", "setPointerValue", "focusActiveThumb"]
        },
        FOCUS: {
          target: "focus",
          actions: ["setFocusedIndex"]
        },
        THUMB_POINTER_DOWN: {
          target: "dragging",
          actions: ["setFocusedIndex", "setThumbDragOffset", "setThumbDragStartValue", "focusActiveThumb"]
        }
      }
    },
    focus: {
      entry: ["focusActiveThumb"],
      on: {
        POINTER_DOWN: {
          target: "dragging",
          actions: ["setClosestThumbIndex", "setThumbDragStartValue", "setPointerValue", "focusActiveThumb"]
        },
        THUMB_POINTER_DOWN: {
          target: "dragging",
          actions: ["setFocusedIndex", "setThumbDragOffset", "setThumbDragStartValue", "focusActiveThumb"]
        },
        ARROW_DEC: {
          actions: ["decrementThumbAtIndex", "invokeOnChangeEnd"]
        },
        ARROW_INC: {
          actions: ["incrementThumbAtIndex", "invokeOnChangeEnd"]
        },
        HOME: {
          actions: ["setFocusedThumbToMin", "invokeOnChangeEnd"]
        },
        END: {
          actions: ["setFocusedThumbToMax", "invokeOnChangeEnd"]
        },
        BLUR: {
          target: "idle",
          actions: ["clearFocusedIndex"]
        }
      }
    },
    dragging: {
      entry: ["focusActiveThumb"],
      effects: ["trackPointerMove"],
      on: {
        POINTER_UP: {
          target: "focus",
          actions: ["invokeOnChangeEnd", "clearThumbDragOffset", "clearThumbDragStartValue"]
        },
        POINTER_MOVE: {
          actions: ["setPointerValue"]
        },
        POINTER_CANCEL: {
          target: "idle",
          actions: ["clearFocusedIndex", "clearThumbDragOffset", "clearThumbDragStartValue"]
        }
      }
    }
  },
  implementations: {
    guards: {
      hasIndex: ({ event }) => event.index != null
    },
    effects: {
      trackFormControlState({ context, scope }) {
        return trackFormControl(getRootEl(scope), {
          onFieldsetDisabledChange(disabled) {
            context.set("fieldsetDisabled", disabled);
          },
          onFormReset() {
            context.set("value", context.initial("value"));
          }
        });
      },
      trackPointerMove({ scope, send }) {
        return trackPointerMove(scope.getDoc(), {
          onPointerMove(info) {
            send({ type: "POINTER_MOVE", point: info.point });
          },
          onPointerUp() {
            send({ type: "POINTER_UP" });
          }
        });
      },
      trackThumbSize({ context, scope, prop }) {
        if (prop("thumbAlignment") !== "contain" || prop("thumbSize")) return;
        const exec = (el) => {
          const rect = getOffsetRect$1(el);
          const size = pick(rect, ["width", "height"]);
          if (isEqualSize(context.get("thumbSize"), size)) return;
          context.set("thumbSize", size);
        };
        const thumbEls = getThumbEls(scope);
        thumbEls.forEach(exec);
        const cleanups = thumbEls.map((el) => resizeObserverBorderBox.observe(el, () => exec(el)));
        return callAll(...cleanups);
      }
    },
    actions: {
      dispatchChangeEvent({ context, scope }) {
        dispatchChangeEvent(scope, context.get("value"));
      },
      syncInputElements({ context, scope }) {
        context.get("value").forEach((value, index) => {
          const inputEl = getHiddenInputEl(scope, index);
          setElementValue(inputEl, value.toString());
        });
      },
      invokeOnChangeEnd({ prop, context }) {
        queueMicrotask(() => {
          var _a2;
          (_a2 = prop("onValueChangeEnd")) == null ? void 0 : _a2({ value: context.get("value") });
        });
      },
      setClosestThumbIndex(params) {
        const { context, event } = params;
        const pointValue = getPointValue(params, event.point);
        if (pointValue == null) return;
        const focusedIndex = getClosestIndex(params, pointValue);
        context.set("focusedIndex", focusedIndex);
      },
      setFocusedIndex(params) {
        const { context, event } = params;
        const movableIndex = selectMovableThumb(params, event.index);
        context.set("focusedIndex", movableIndex);
      },
      clearFocusedIndex({ context }) {
        context.set("focusedIndex", -1);
      },
      setThumbDragOffset(params) {
        const { refs, event } = params;
        refs.set("thumbDragOffset", event.offset ?? null);
      },
      clearThumbDragOffset({ refs }) {
        refs.set("thumbDragOffset", null);
      },
      setThumbDragStartValue({ refs, context }) {
        refs.set("thumbDragStartValue", context.get("value").slice());
      },
      clearThumbDragStartValue({ refs }) {
        refs.set("thumbDragStartValue", null);
      },
      setPointerValue(params) {
        queueMicrotask(() => {
          const { context, event, prop, refs } = params;
          const pointValue = getPointValue(params, event.point);
          if (pointValue == null) return;
          const focusedIndex = context.get("focusedIndex");
          const startValues = refs.get("thumbDragStartValue");
          const result = resolveThumbCollision(
            prop("thumbCollisionBehavior"),
            focusedIndex,
            pointValue,
            context.get("value"),
            prop("min"),
            prop("max"),
            prop("step"),
            prop("minStepsBetweenThumbs"),
            startValues == null ? void 0 : startValues[focusedIndex]
          );
          if (result.swapped) {
            context.set("focusedIndex", result.index);
          }
          context.set("value", result.values);
        });
      },
      focusActiveThumb({ scope, context }) {
        raf$1(() => {
          const thumbEl = getThumbEl(scope, context.get("focusedIndex"));
          thumbEl == null ? void 0 : thumbEl.focus({ preventScroll: true });
        });
      },
      decrementThumbAtIndex(params) {
        const { context, event } = params;
        const value = decrement(params, event.index, event.step);
        context.set("value", value);
      },
      incrementThumbAtIndex(params) {
        const { context, event } = params;
        const value = increment(params, event.index, event.step);
        context.set("value", value);
      },
      setFocusedThumbToMin(params) {
        const { context } = params;
        const index = context.get("focusedIndex");
        const { min: min2 } = getRangeAtIndex(params, index);
        context.set("value", (prev2) => setValueAtIndex(prev2, index, min2));
      },
      setFocusedThumbToMax(params) {
        const { context } = params;
        const index = context.get("focusedIndex");
        const { max: max2 } = getRangeAtIndex(params, index);
        context.set("value", (prev2) => setValueAtIndex(prev2, index, max2));
      },
      setValueAtIndex(params) {
        const { context, event } = params;
        const value = constrainValue(params, event.value, event.index);
        context.set("value", (prev2) => setValueAtIndex(prev2, event.index, value));
      },
      setValue(params) {
        const { context, event } = params;
        const value = normalizeValues(params, event.value);
        context.set("value", value);
      }
    }
  }
});
var anatomy$5 = createAnatomy("splitter").parts("root", "panel", "resizeTrigger", "resizeTriggerIndicator");
anatomy$5.build();
var anatomy$4 = createAnatomy("switch").parts("root", "label", "control", "thumb");
anatomy$4.build();
var anatomy$3 = createAnatomy("tabs").parts("root", "list", "trigger", "content", "indicator");
var parts = anatomy$3.build();
var getRootId = (ctx) => {
  var _a2;
  return ((_a2 = ctx.ids) == null ? void 0 : _a2.root) ?? `tabs:${ctx.id}`;
};
var getListId = (ctx) => {
  var _a2;
  return ((_a2 = ctx.ids) == null ? void 0 : _a2.list) ?? `tabs:${ctx.id}:list`;
};
var getContentId = (ctx, value) => {
  var _a2, _b2;
  return ((_b2 = (_a2 = ctx.ids) == null ? void 0 : _a2.content) == null ? void 0 : _b2.call(_a2, value)) ?? `tabs:${ctx.id}:content-${value}`;
};
var getTriggerId = (ctx, value) => {
  var _a2, _b2;
  return ((_b2 = (_a2 = ctx.ids) == null ? void 0 : _a2.trigger) == null ? void 0 : _b2.call(_a2, value)) ?? `tabs:${ctx.id}:trigger-${value}`;
};
var getIndicatorId = (ctx) => {
  var _a2;
  return ((_a2 = ctx.ids) == null ? void 0 : _a2.indicator) ?? `tabs:${ctx.id}:indicator`;
};
var getListEl = (ctx) => ctx.getById(getListId(ctx));
var getContentEl = (ctx, value) => ctx.getById(getContentId(ctx, value));
var getTriggerEl = (ctx, value) => value != null ? ctx.getById(getTriggerId(ctx, value)) : null;
var getIndicatorEl = (ctx) => ctx.getById(getIndicatorId(ctx));
var getElements = (ctx) => {
  const selector = `[role=tab]${getByOwnerId(getListId(ctx))}:not([disabled])`;
  return queryAll(getListEl(ctx), selector);
};
var getFirstTriggerEl = (ctx) => first(getElements(ctx));
var getLastTriggerEl = (ctx) => last(getElements(ctx));
var getNextTriggerEl = (ctx, opts) => nextById(getElements(ctx), getTriggerId(ctx, opts.value), opts.loopFocus);
var getPrevTriggerEl = (ctx, opts) => prevById(getElements(ctx), getTriggerId(ctx, opts.value), opts.loopFocus);
var getOffsetRect = (el) => ({
  x: (el == null ? void 0 : el.offsetLeft) ?? 0,
  y: (el == null ? void 0 : el.offsetTop) ?? 0,
  width: (el == null ? void 0 : el.offsetWidth) ?? 0,
  height: (el == null ? void 0 : el.offsetHeight) ?? 0
});
var getRectByValue = (ctx, value) => {
  const tab = itemById(getElements(ctx), getTriggerId(ctx, value));
  return getOffsetRect(tab);
};
function connect(service, normalize2) {
  const { state: state2, send, context, prop, scope } = service;
  const translations = prop("translations");
  const focused = state2.matches("focused");
  const isVertical = prop("orientation") === "vertical";
  const isHorizontal = prop("orientation") === "horizontal";
  const composite = prop("composite");
  function getTriggerState(props) {
    return {
      selected: context.get("value") === props.value,
      focused: context.get("focusedValue") === props.value,
      disabled: !!props.disabled
    };
  }
  return {
    value: context.get("value"),
    focusedValue: context.get("focusedValue"),
    setValue(value) {
      send({ type: "SET_VALUE", value });
    },
    clearValue() {
      send({ type: "CLEAR_VALUE" });
    },
    setIndicatorRect(value) {
      const id2 = getTriggerId(scope, value);
      send({ type: "SET_INDICATOR_RECT", id: id2 });
    },
    syncTabIndex() {
      send({ type: "SYNC_TAB_INDEX" });
    },
    selectNext(fromValue) {
      send({ type: "TAB_FOCUS", value: fromValue, src: "selectNext" });
      send({ type: "ARROW_NEXT", src: "selectNext" });
    },
    selectPrev(fromValue) {
      send({ type: "TAB_FOCUS", value: fromValue, src: "selectPrev" });
      send({ type: "ARROW_PREV", src: "selectPrev" });
    },
    focus() {
      var _a2;
      const value = context.get("value");
      if (!value) return;
      (_a2 = getTriggerEl(scope, value)) == null ? void 0 : _a2.focus();
    },
    getRootProps() {
      return normalize2.element({
        ...parts.root.attrs,
        id: getRootId(scope),
        "data-orientation": prop("orientation"),
        "data-focus": dataAttr$1(focused),
        dir: prop("dir")
      });
    },
    getListProps() {
      return normalize2.element({
        ...parts.list.attrs,
        id: getListId(scope),
        role: "tablist",
        dir: prop("dir"),
        "data-focus": dataAttr$1(focused),
        "aria-orientation": prop("orientation"),
        "data-orientation": prop("orientation"),
        "aria-label": translations == null ? void 0 : translations.listLabel,
        onKeyDown(event) {
          if (event.defaultPrevented) return;
          if (isComposingEvent(event)) return;
          if (!contains(event.currentTarget, getEventTarget(event))) return;
          const keyMap2 = {
            ArrowDown() {
              if (isHorizontal) return;
              send({ type: "ARROW_NEXT", key: "ArrowDown" });
            },
            ArrowUp() {
              if (isHorizontal) return;
              send({ type: "ARROW_PREV", key: "ArrowUp" });
            },
            ArrowLeft() {
              if (isVertical) return;
              send({ type: "ARROW_PREV", key: "ArrowLeft" });
            },
            ArrowRight() {
              if (isVertical) return;
              send({ type: "ARROW_NEXT", key: "ArrowRight" });
            },
            Home() {
              send({ type: "HOME" });
            },
            End() {
              send({ type: "END" });
            }
          };
          let key = getEventKey(event, {
            dir: prop("dir"),
            orientation: prop("orientation")
          });
          const exec = keyMap2[key];
          if (exec) {
            event.preventDefault();
            exec(event);
            return;
          }
        }
      });
    },
    getTriggerState,
    getTriggerProps(props) {
      const { value, disabled } = props;
      const triggerState = getTriggerState(props);
      return normalize2.button({
        ...parts.trigger.attrs,
        role: "tab",
        type: "button",
        disabled,
        dir: prop("dir"),
        "data-orientation": prop("orientation"),
        "data-disabled": dataAttr$1(disabled),
        "aria-disabled": disabled,
        "data-value": value,
        "aria-selected": triggerState.selected,
        "data-selected": dataAttr$1(triggerState.selected),
        "data-focus": dataAttr$1(triggerState.focused),
        "aria-controls": triggerState.selected ? getContentId(scope, value) : void 0,
        "data-ownedby": getListId(scope),
        "data-ssr": dataAttr$1(context.get("ssr")),
        id: getTriggerId(scope, value),
        tabIndex: triggerState.selected && composite ? 0 : -1,
        onFocus() {
          send({ type: "TAB_FOCUS", value });
        },
        onBlur(event) {
          const target = event.relatedTarget;
          if ((target == null ? void 0 : target.getAttribute("role")) !== "tab") {
            send({ type: "TAB_BLUR" });
          }
        },
        onClick(event) {
          if (event.defaultPrevented) return;
          if (isOpeningInNewTab(event)) return;
          if (disabled) return;
          if (isSafari()) {
            event.currentTarget.focus();
          }
          send({ type: "TAB_CLICK", value });
        }
      });
    },
    getContentProps(props) {
      const { value } = props;
      const selected = context.get("value") === value;
      return normalize2.element({
        ...parts.content.attrs,
        dir: prop("dir"),
        id: getContentId(scope, value),
        tabIndex: composite ? 0 : -1,
        "aria-labelledby": getTriggerId(scope, value),
        role: "tabpanel",
        "data-ownedby": getListId(scope),
        "data-selected": dataAttr$1(selected),
        "data-orientation": prop("orientation"),
        hidden: !selected
      });
    },
    getIndicatorProps() {
      const rect = context.get("indicatorRect");
      const animateIndicator = context.get("animateIndicator");
      return normalize2.element({
        id: getIndicatorId(scope),
        ...parts.indicator.attrs,
        dir: prop("dir"),
        "data-orientation": prop("orientation"),
        hidden: isRectEmpty(rect),
        onTransitionEnd(event) {
          if (getEventTarget(event) !== event.currentTarget) return;
          send({ type: "INDICATOR_TRANSITION_END" });
        },
        style: {
          "--transition-property": "left, right, top, bottom, width, height",
          "--left": toPx$1(rect == null ? void 0 : rect.x),
          "--top": toPx$1(rect == null ? void 0 : rect.y),
          "--width": toPx$1(rect == null ? void 0 : rect.width),
          "--height": toPx$1(rect == null ? void 0 : rect.height),
          position: "absolute",
          willChange: animateIndicator ? "var(--transition-property)" : "auto",
          transitionProperty: animateIndicator ? "var(--transition-property)" : "none",
          transitionDuration: animateIndicator ? "var(--transition-duration, 150ms)" : "0ms",
          transitionTimingFunction: "var(--transition-timing-function)",
          [isHorizontal ? "left" : "top"]: isHorizontal ? "var(--left)" : "var(--top)"
        }
      });
    }
  };
}
var isRectEmpty = (rect) => rect == null || rect.width === 0 && rect.height === 0 && rect.x === 0 && rect.y === 0;
var { createMachine } = setup();
var machine = createMachine({
  props({ props }) {
    return {
      dir: "ltr",
      orientation: "horizontal",
      activationMode: "automatic",
      loopFocus: true,
      composite: true,
      navigate(details) {
        clickIfLink(details.node);
      },
      defaultValue: null,
      ...props
    };
  },
  initialState() {
    return "idle";
  },
  context({ prop, bindable }) {
    return {
      value: bindable(() => ({
        defaultValue: prop("defaultValue"),
        value: prop("value"),
        onChange(value) {
          var _a2;
          (_a2 = prop("onValueChange")) == null ? void 0 : _a2({ value });
        }
      })),
      focusedValue: bindable(() => ({
        defaultValue: prop("value") || prop("defaultValue"),
        sync: true,
        onChange(value) {
          var _a2;
          (_a2 = prop("onFocusChange")) == null ? void 0 : _a2({ focusedValue: value });
        }
      })),
      ssr: bindable(() => ({ defaultValue: true })),
      indicatorRect: bindable(() => ({
        defaultValue: null
      })),
      animateIndicator: bindable(() => ({
        defaultValue: false
      }))
    };
  },
  refs() {
    return {
      indicatorCleanup: null,
      prevValue: null
    };
  },
  watch({ context, prop, track, action }) {
    track([() => context.get("value")], () => {
      action(["syncIndicatorAnimation", "syncIndicatorRect", "syncTabIndex", "navigateIfNeeded"]);
    });
    track([() => prop("dir"), () => prop("orientation")], () => {
      action(["syncIndicatorRect"]);
    });
  },
  on: {
    SET_VALUE: {
      actions: ["setValue"]
    },
    CLEAR_VALUE: {
      actions: ["clearValue"]
    },
    SET_INDICATOR_RECT: {
      actions: ["setIndicatorRect"]
    },
    SYNC_TAB_INDEX: {
      actions: ["syncTabIndex"]
    },
    INDICATOR_TRANSITION_END: {
      actions: ["clearIndicatorAnimation"]
    }
  },
  entry: ["syncPrevValue", "syncIndicatorRect", "syncTabIndex", "syncSsr"],
  exit: ["cleanupObserver"],
  states: {
    idle: {
      on: {
        TAB_FOCUS: {
          target: "focused",
          actions: ["setFocusedValue"]
        },
        TAB_CLICK: {
          target: "focused",
          actions: ["setFocusedValue", "setValue"]
        }
      }
    },
    focused: {
      on: {
        TAB_CLICK: {
          actions: ["setFocusedValue", "setValue"]
        },
        ARROW_PREV: [
          {
            guard: "selectOnFocus",
            actions: ["focusPrevTab", "selectFocusedTab"]
          },
          {
            actions: ["focusPrevTab"]
          }
        ],
        ARROW_NEXT: [
          {
            guard: "selectOnFocus",
            actions: ["focusNextTab", "selectFocusedTab"]
          },
          {
            actions: ["focusNextTab"]
          }
        ],
        HOME: [
          {
            guard: "selectOnFocus",
            actions: ["focusFirstTab", "selectFocusedTab"]
          },
          {
            actions: ["focusFirstTab"]
          }
        ],
        END: [
          {
            guard: "selectOnFocus",
            actions: ["focusLastTab", "selectFocusedTab"]
          },
          {
            actions: ["focusLastTab"]
          }
        ],
        TAB_FOCUS: {
          actions: ["setFocusedValue"]
        },
        TAB_BLUR: {
          target: "idle",
          actions: ["clearFocusedValue"]
        }
      }
    }
  },
  implementations: {
    guards: {
      selectOnFocus: ({ prop }) => prop("activationMode") === "automatic"
    },
    actions: {
      selectFocusedTab({ context, prop }) {
        raf$1(() => {
          const focusedValue = context.get("focusedValue");
          if (!focusedValue) return;
          const nullable = prop("deselectable") && context.get("value") === focusedValue;
          const value = nullable ? null : focusedValue;
          context.set("value", value);
        });
      },
      setFocusedValue({ context, event, flush: flush2 }) {
        if (event.value == null) return;
        flush2(() => {
          context.set("focusedValue", event.value);
        });
      },
      clearFocusedValue({ context }) {
        context.set("focusedValue", null);
      },
      setValue({ context, event, prop }) {
        const nullable = prop("deselectable") && context.get("value") === context.get("focusedValue");
        context.set("value", nullable ? null : event.value);
      },
      clearValue({ context }) {
        context.set("value", null);
      },
      focusFirstTab({ scope }) {
        raf$1(() => {
          var _a2;
          (_a2 = getFirstTriggerEl(scope)) == null ? void 0 : _a2.focus();
        });
      },
      focusLastTab({ scope }) {
        raf$1(() => {
          var _a2;
          (_a2 = getLastTriggerEl(scope)) == null ? void 0 : _a2.focus();
        });
      },
      focusNextTab({ context, prop, scope, event }) {
        const focusedValue = event.value ?? context.get("focusedValue");
        if (!focusedValue) return;
        const triggerEl = getNextTriggerEl(scope, {
          value: focusedValue,
          loopFocus: prop("loopFocus")
        });
        raf$1(() => {
          if (prop("composite")) {
            triggerEl == null ? void 0 : triggerEl.focus();
          } else if ((triggerEl == null ? void 0 : triggerEl.dataset.value) != null) {
            context.set("focusedValue", triggerEl.dataset.value);
          }
        });
      },
      focusPrevTab({ context, prop, scope, event }) {
        const focusedValue = event.value ?? context.get("focusedValue");
        if (!focusedValue) return;
        const triggerEl = getPrevTriggerEl(scope, {
          value: focusedValue,
          loopFocus: prop("loopFocus")
        });
        raf$1(() => {
          if (prop("composite")) {
            triggerEl == null ? void 0 : triggerEl.focus();
          } else if ((triggerEl == null ? void 0 : triggerEl.dataset.value) != null) {
            context.set("focusedValue", triggerEl.dataset.value);
          }
        });
      },
      syncTabIndex({ context, scope }) {
        raf$1(() => {
          const value = context.get("value");
          if (!value) return;
          const contentEl = getContentEl(scope, value);
          if (!contentEl) return;
          const focusables = getFocusables(contentEl);
          if (focusables.length > 0) {
            contentEl.removeAttribute("tabindex");
          } else {
            contentEl.setAttribute("tabindex", "0");
          }
        });
      },
      cleanupObserver({ refs }) {
        const cleanup = refs.get("indicatorCleanup");
        if (cleanup) cleanup();
      },
      setIndicatorRect({ context, event, scope }) {
        const value = event.id ?? context.get("value");
        const indicatorEl = getIndicatorEl(scope);
        if (!indicatorEl) return;
        if (!value) return;
        const triggerEl = getTriggerEl(scope, value);
        if (!triggerEl) return;
        context.set("indicatorRect", getRectByValue(scope, value));
      },
      syncSsr({ context }) {
        context.set("ssr", false);
      },
      syncPrevValue({ context, refs }) {
        refs.set("prevValue", context.get("value"));
      },
      syncIndicatorAnimation({ context, refs }) {
        const prevValue = refs.get("prevValue");
        const nextValue = context.get("value");
        const animate = prevValue != null && nextValue != null && prevValue !== nextValue;
        context.set("animateIndicator", animate);
        refs.set("prevValue", nextValue);
      },
      clearIndicatorAnimation({ context }) {
        context.set("animateIndicator", false);
      },
      syncIndicatorRect({ context, refs, scope }) {
        const cleanup = refs.get("indicatorCleanup");
        if (cleanup) cleanup();
        const indicatorEl = getIndicatorEl(scope);
        if (!indicatorEl) return;
        const exec = () => {
          const triggerEl = getTriggerEl(scope, context.get("value"));
          if (!triggerEl) return;
          const rect = getOffsetRect(triggerEl);
          context.set("indicatorRect", (prev2) => isEqual$1(prev2, rect) ? prev2 : rect);
        };
        exec();
        const triggerEls = getElements(scope);
        const listEl = getListEl(scope);
        const indicatorCleanup = callAll(
          ...triggerEls.map((el) => resizeObserverBorderBox.observe(el, exec)),
          ...listEl ? [resizeObserverBorderBox.observe(listEl, exec)] : []
        );
        refs.set("indicatorCleanup", indicatorCleanup);
      },
      navigateIfNeeded({ context, prop, scope }) {
        var _a2;
        const value = context.get("value");
        if (!value) return;
        const triggerEl = getTriggerEl(scope, value);
        if (isAnchorElement(triggerEl)) {
          (_a2 = prop("navigate")) == null ? void 0 : _a2({ value, node: triggerEl, href: triggerEl.href });
        }
      }
    }
  }
});
var anatomy$2 = createAnatomy("tagsInput").parts(
  "root",
  "label",
  "control",
  "input",
  "clearTrigger",
  "item",
  "itemPreview",
  "itemInput",
  "itemText",
  "itemDeleteTrigger"
);
anatomy$2.build();
var autoresizeTextarea = (el) => {
  var _a2, _b2;
  if (!el) return;
  const style = getComputedStyle(el);
  const win = getWindow(el);
  const doc = getDocument(el);
  const resize = () => {
    requestAnimationFrame(() => {
      el.style.height = "auto";
      let newHeight;
      if (style.boxSizing === "content-box") {
        newHeight = el.scrollHeight - (parseFloat(style.paddingTop) + parseFloat(style.paddingBottom));
      } else {
        newHeight = el.scrollHeight + parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth);
      }
      if (style.maxHeight !== "none" && newHeight > parseFloat(style.maxHeight)) {
        if (style.overflowY === "hidden") {
          el.style.overflowY = "scroll";
        }
        newHeight = parseFloat(style.maxHeight);
      } else if (style.overflowY !== "hidden") {
        el.style.overflowY = "hidden";
      }
      el.style.height = `${newHeight}px`;
    });
  };
  el.addEventListener("input", resize);
  (_a2 = el.form) == null ? void 0 : _a2.addEventListener("reset", resize);
  const ownDescriptor = Object.getOwnPropertyDescriptor(el, "value");
  const descriptor = (ownDescriptor == null ? void 0 : ownDescriptor.set) ? ownDescriptor : Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), "value");
  if (descriptor == null ? void 0 : descriptor.set) {
    Object.defineProperty(el, "value", {
      ...descriptor,
      set(newValue) {
        var _a3;
        (_a3 = descriptor.set) == null ? void 0 : _a3.call(this, newValue);
        resize();
      }
    });
  }
  const resizeObserver = new win.ResizeObserver(() => {
    requestAnimationFrame(() => resize());
  });
  resizeObserver.observe(el);
  const attrObserver = new win.MutationObserver(() => resize());
  attrObserver.observe(el, { attributes: true, attributeFilter: ["rows", "placeholder"] });
  (_b2 = doc.fonts) == null ? void 0 : _b2.addEventListener("loadingdone", resize);
  return () => {
    var _a3, _b3;
    el.removeEventListener("input", resize);
    (_a3 = el.form) == null ? void 0 : _a3.removeEventListener("reset", resize);
    (_b3 = doc.fonts) == null ? void 0 : _b3.removeEventListener("loadingdone", resize);
    resizeObserver.disconnect();
    attrObserver.disconnect();
  };
};
var anatomy$1 = createAnatomy("tooltip").parts("trigger", "arrow", "arrowTip", "positioner", "content");
anatomy$1.build();
var anatomy = createAnatomy("tree-view").parts(
  "branch",
  "branchContent",
  "branchControl",
  "branchIndentGuide",
  "branchIndicator",
  "branchText",
  "branchTrigger",
  "item",
  "itemIndicator",
  "itemText",
  "label",
  "nodeCheckbox",
  "nodeRenameInput",
  "root",
  "tree"
);
anatomy.build();
var [AccordionProvider, useAccordionContext] = createContext$1({
  name: "AccordionContext",
  hookName: "useAccordionContext",
  providerName: "<AccordionProvider />"
});
var AccordionContext = (props) => props.children(useAccordionContext());
var [AccordionItemProvider, useAccordionItemContext] = createContext$1({
  name: "AccordionItemContext",
  hookName: "useAccordionItemContext",
  providerName: "<AccordionItemProvider />"
});
var [RenderStrategyPropsProvider, useRenderStrategyPropsContext] = createContext$1({
  name: "RenderStrategyContext",
  hookName: "useRenderStrategyContext",
  providerName: "<RenderStrategyPropsProvider />"
});
var splitRenderStrategyProps = (props) => createSplitProps()(props, [
  "lazyMount",
  "unmountOnExit",
  "hideMode"
]);
var [AccordionItemPropsProvider, useAccordionItemPropsContext] = createContext$1({
  name: "AccordionItemPropsContext",
  hookName: "useAccordionItemPropsContext",
  providerName: "<AccordionItemPropsProvider />"
});
var [CollapsibleProvider, useCollapsibleContext] = createContext$1({
  name: "CollapsibleContext",
  hookName: "useCollapsibleContext",
  providerName: "<CollapsibleProvider />"
});
var splitCollapsibleProps = (props) => createSplitProps()(props, [
  "collapsedHeight",
  "collapsedWidth",
  "defaultOpen",
  "disabled",
  "hideMode",
  "id",
  "ids",
  "lazyMount",
  "onExitComplete",
  "onOpenChange",
  "open",
  "unmountOnExit"
]);
var useCollapsible = (props = {}) => {
  const { lazyMount, unmountOnExit, hideMode = "display-none", ...collapsibleProps } = props;
  const id2 = useId();
  const wasVisible = useRef(false);
  const { dir } = useLocaleContext();
  const { getRootNode: getRootNode2 } = useEnvironmentContext();
  const machineProps = {
    id: id2,
    dir,
    getRootNode: getRootNode2,
    ...collapsibleProps
  };
  const service = useMachine(machine$3, machineProps);
  const api = connect$3(service, normalizeProps);
  if (api.visible) wasVisible.current = true;
  const isUnmounted = !api.visible && !wasVisible.current && lazyMount || unmountOnExit && !api.visible && wasVisible.current;
  const resolvedHideMode = hideMode === "activity" && supportsActivity ? "activity" : "display-none";
  return {
    ...api,
    isUnmounted,
    hideMode: resolvedHideMode
  };
};
var CollapsibleRoot = forwardRef((props, ref) => {
  const [useCollapsibleProps, localProps] = splitCollapsibleProps(props);
  const collapsible = useCollapsible(useCollapsibleProps);
  const mergedProps = mergeProps(collapsible.getRootProps(), localProps);
  return /* @__PURE__ */ jsx$1(CollapsibleProvider, {
    value: collapsible,
    children: /* @__PURE__ */ jsx$1(ark.div, {
      ...mergedProps,
      ref
    })
  });
});
CollapsibleRoot.displayName = "CollapsibleRoot";
var splitItemProps = createSplitProps();
var AccordionItem$1 = forwardRef((props, ref) => {
  const [itemProps, localProps] = splitItemProps(props, ["value", "disabled"]);
  const accordion = useAccordionContext();
  const renderStrategy = useRenderStrategyPropsContext();
  const mergedProps = mergeProps(accordion.getItemProps(itemProps), localProps);
  const item = accordion.getItemState(itemProps);
  const itemContentProps = accordion.getItemContentProps(itemProps);
  return /* @__PURE__ */ jsx$1(AccordionItemPropsProvider, {
    value: itemProps,
    children: /* @__PURE__ */ jsx$1(AccordionItemProvider, {
      value: item,
      children: /* @__PURE__ */ jsx$1(CollapsibleRoot, {
        ref,
        open: item.expanded,
        ids: { content: itemContentProps.id },
        ...renderStrategy,
        ...mergedProps
      })
    })
  });
});
AccordionItem$1.displayName = "AccordionItem";
var CollapsibleGate = (props) => {
  const { collapsible, children } = props;
  if (collapsible.isUnmounted) return null;
  if (collapsible.hideMode === "activity" && Activity) return /* @__PURE__ */ jsx$1(Activity, {
    mode: collapsible.visible ? "visible" : "hidden",
    children
  });
  return children;
};
var CollapsibleContent = forwardRef((props, ref) => {
  const collapsible = useCollapsibleContext();
  const mergedProps = mergeProps(collapsible.getContentProps(), collapsible.hideMode === "activity" ? { hidden: false } : {}, props);
  return /* @__PURE__ */ jsx$1(CollapsibleGate, {
    collapsible,
    children: /* @__PURE__ */ jsx$1(ark.div, {
      ...mergedProps,
      ref
    })
  });
});
CollapsibleContent.displayName = "CollapsibleContent";
var useSafeLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
var splitVisibilityProps = createSplitProps();
var AccordionItemContent$1 = forwardRef((props, ref) => {
  const accordion = useAccordionContext();
  const itemProps = useAccordionItemPropsContext();
  const [, itemContentProps] = splitVisibilityProps(accordion.getItemContentProps(itemProps), ["hidden", "data-state"]);
  const mergedProps = mergeProps(itemContentProps, props);
  return /* @__PURE__ */ jsx$1(CollapsibleContent, {
    ref,
    ...mergedProps
  });
});
AccordionItemContent$1.displayName = "AccordionItemContent";
var AccordionItemContext = (props) => props.children(useAccordionItemContext());
var AccordionItemIndicator$1 = forwardRef((props, ref) => {
  const accordion = useAccordionContext();
  const itemProps = useAccordionItemPropsContext();
  const mergedProps = mergeProps(accordion.getItemIndicatorProps(itemProps), props);
  return /* @__PURE__ */ jsx$1(ark.div, {
    ...mergedProps,
    ref
  });
});
AccordionItemIndicator$1.displayName = "AccordionItemIndicator";
var AccordionItemTrigger$1 = forwardRef((props, ref) => {
  const accordion = useAccordionContext();
  const itemProps = useAccordionItemPropsContext();
  const collapsible = useCollapsibleContext();
  const triggerProps = accordion.getItemTriggerProps(itemProps);
  const mergedProps = mergeProps({
    ...triggerProps,
    "aria-controls": collapsible.isUnmounted ? void 0 : triggerProps["aria-controls"]
  }, props);
  return /* @__PURE__ */ jsx$1(ark.button, {
    ...mergedProps,
    ref
  });
});
AccordionItemTrigger$1.displayName = "AccordionItemTrigger";
var useAccordion = (props) => {
  const id2 = useId();
  const { getRootNode: getRootNode2 } = useEnvironmentContext();
  const { dir } = useLocaleContext();
  const machineProps = {
    id: id2,
    dir,
    getRootNode: getRootNode2,
    ...props
  };
  const service = useMachine(machine$4, machineProps);
  return connect$4(service, normalizeProps);
};
var splitRootProps$3 = createSplitProps();
var AccordionRoot$1 = forwardRef((props, ref) => {
  const [renderStrategyProps, accordionProps] = splitRenderStrategyProps(props);
  const [useAccordionProps, localProps] = splitRootProps$3(accordionProps, [
    "collapsible",
    "defaultValue",
    "disabled",
    "id",
    "ids",
    "multiple",
    "onFocusChange",
    "onValueChange",
    "orientation",
    "value"
  ]);
  const accordion = useAccordion(useAccordionProps);
  const mergedProps = mergeProps(accordion.getRootProps(), localProps);
  return /* @__PURE__ */ jsx$1(AccordionProvider, {
    value: accordion,
    children: /* @__PURE__ */ jsx$1(RenderStrategyPropsProvider, {
      value: renderStrategyProps,
      children: /* @__PURE__ */ jsx$1(ark.div, {
        ...mergedProps,
        ref
      })
    })
  });
});
AccordionRoot$1.displayName = "AccordionRoot";
var splitRootProviderProps$3 = createSplitProps();
var AccordionRootProvider = forwardRef((props, ref) => {
  const [renderStrategyProps, accordionProps] = splitRenderStrategyProps(props);
  const [{ value: accordion }, localProps] = splitRootProviderProps$3(accordionProps, ["value"]);
  const mergedProps = mergeProps(accordion.getRootProps(), localProps);
  return /* @__PURE__ */ jsx$1(AccordionProvider, {
    value: accordion,
    children: /* @__PURE__ */ jsx$1(RenderStrategyPropsProvider, {
      value: renderStrategyProps,
      children: /* @__PURE__ */ jsx$1(ark.div, {
        ...mergedProps,
        ref
      })
    })
  });
});
AccordionRootProvider.displayName = "AccordionRootProvider";
var accordion_exports = /* @__PURE__ */ __exportAll({
  Context: () => AccordionContext,
  Item: () => AccordionItem$1,
  ItemContent: () => AccordionItemContent$1,
  ItemContext: () => AccordionItemContext,
  ItemIndicator: () => AccordionItemIndicator$1,
  ItemTrigger: () => AccordionItemTrigger$1,
  Root: () => AccordionRoot$1,
  RootProvider: () => AccordionRootProvider
});
var [FieldsetProvider, useFieldsetContext] = createContext$1({
  name: "FieldsetContext",
  hookName: "useFieldsetContext",
  providerName: "<FieldsetProvider />",
  strict: false
});
var [FieldProvider, useFieldContext] = createContext$1({
  name: "FieldContext",
  hookName: "useFieldContext",
  providerName: "<FieldProvider />",
  strict: false
});
var FieldContext = (props) => props.children(useFieldContext());
var FieldErrorText = forwardRef((props, ref) => {
  const field = useFieldContext();
  const mergedProps = mergeProps(field.getErrorTextProps(), props);
  if (field == null ? void 0 : field.invalid) return /* @__PURE__ */ jsx$1(ark.span, {
    ...mergedProps,
    ref
  });
  return null;
});
FieldErrorText.displayName = "FieldErrorText";
var FieldHelperText = forwardRef((props, ref) => {
  const field = useFieldContext();
  const mergedProps = mergeProps(field == null ? void 0 : field.getHelperTextProps(), props);
  return /* @__PURE__ */ jsx$1(ark.span, {
    ...mergedProps,
    ref
  });
});
FieldHelperText.displayName = "FieldHelperText";
var FieldInput = forwardRef((props, ref) => {
  const field = useFieldContext();
  const mergedProps = mergeProps(field == null ? void 0 : field.getInputProps(), props);
  return /* @__PURE__ */ jsx$1(ark.input, {
    ...mergedProps,
    ref
  });
});
FieldInput.displayName = "FieldInput";
var FieldItem = (props) => {
  const { value, children } = props;
  const parentField = useFieldContext();
  const itemField = useMemo(() => {
    if (!parentField) throw new Error("Field.Item must be used within Field.Root");
    const controlId = `field::${parentField.ids.control}::item::${value}`;
    const labelId = `${controlId}::label`;
    const getControlProps = () => ({
      ...parentField.getInputProps(),
      id: controlId
    });
    return {
      ...parentField,
      ids: {
        ...parentField.ids,
        control: controlId,
        label: labelId
      },
      getLabelProps: () => ({
        ...parentField.getLabelProps(),
        id: labelId,
        htmlFor: controlId
      }),
      getInputProps: () => ({
        ...getControlProps(),
        ...parts$2.input.attrs
      }),
      getSelectProps: () => ({
        ...getControlProps(),
        ...parts$2.select.attrs
      }),
      getTextareaProps: () => ({
        ...getControlProps(),
        ...parts$2.textarea.attrs
      })
    };
  }, [parentField, value]);
  return /* @__PURE__ */ jsx$1(FieldProvider, {
    value: itemField,
    children
  });
};
FieldItem.displayName = "FieldItem";
var FieldLabel = forwardRef((props, ref) => {
  const field = useFieldContext();
  const mergedProps = mergeProps(field == null ? void 0 : field.getLabelProps(), props);
  return /* @__PURE__ */ jsx$1(ark.label, {
    ...mergedProps,
    ref
  });
});
FieldLabel.displayName = "FieldLabel";
var FieldRequiredIndicator = forwardRef(({ fallback: fallback2, ...props }, ref) => {
  const field = useFieldContext();
  if (!field.required) return fallback2;
  const mergedProps = mergeProps(field.getRequiredIndicatorProps(), props);
  return /* @__PURE__ */ jsx$1(ark.span, {
    ...mergedProps,
    ref,
    children: props.children ?? "*"
  });
});
FieldRequiredIndicator.displayName = "FieldRequiredIndicator";
var useField = (props = {}) => {
  const fieldset = useFieldsetContext();
  const env = useEnvironmentContext();
  const { ids, target, disabled = Boolean(fieldset == null ? void 0 : fieldset.disabled), invalid = false, readOnly = false, required = false } = props;
  const [hasErrorText, setHasErrorText] = useState(false);
  const [hasHelperText, setHasHelperText] = useState(false);
  const uid = useId();
  const id2 = props.id ?? uid;
  const rootRef = useRef(null);
  const rootId = (ids == null ? void 0 : ids.control) ?? `field::${id2}`;
  const errorTextId = (ids == null ? void 0 : ids.errorText) ?? `field::${id2}::error-text`;
  const helperTextId = (ids == null ? void 0 : ids.helperText) ?? `field::${id2}::helper-text`;
  const labelId = (ids == null ? void 0 : ids.label) ?? `field::${id2}::label`;
  useSafeLayoutEffect(() => {
    const rootNode = rootRef.current;
    if (!rootNode) return;
    const checkTextElements = () => {
      const docOrShadowRoot = env.getRootNode();
      setHasErrorText(!!docOrShadowRoot.getElementById(errorTextId));
      setHasHelperText(!!docOrShadowRoot.getElementById(helperTextId));
    };
    checkTextElements();
    const observer = new (env.getWindow()).MutationObserver(checkTextElements);
    observer.observe(rootNode, {
      childList: true,
      subtree: true
    });
    return () => observer.disconnect();
  }, [
    env,
    errorTextId,
    helperTextId
  ]);
  const getRootProps = useMemo(() => () => ({
    ...parts$2.root.attrs,
    id: rootId,
    ref: rootRef,
    role: "group",
    "data-disabled": dataAttr$1(disabled),
    "data-invalid": dataAttr$1(invalid),
    "data-readonly": dataAttr$1(readOnly)
  }), [
    disabled,
    invalid,
    readOnly,
    rootId
  ]);
  const targetControlId = target ? `field::${id2}::item::${target}` : void 0;
  const getLabelProps = useMemo(() => () => ({
    ...parts$2.label.attrs,
    id: labelId,
    "data-disabled": dataAttr$1(disabled),
    "data-invalid": dataAttr$1(invalid),
    "data-readonly": dataAttr$1(readOnly),
    "data-required": dataAttr$1(required),
    htmlFor: targetControlId ?? id2
  }), [
    disabled,
    invalid,
    readOnly,
    required,
    id2,
    labelId,
    targetControlId
  ]);
  const errorMessageId = hasErrorText && invalid ? errorTextId : void 0;
  const getControlProps = useMemo(() => () => ({
    "aria-describedby": hasHelperText ? helperTextId : void 0,
    "aria-errormessage": errorMessageId,
    "aria-invalid": ariaAttr(invalid),
    "data-invalid": dataAttr$1(invalid),
    "data-required": dataAttr$1(required),
    "data-readonly": dataAttr$1(readOnly),
    id: id2,
    required,
    disabled,
    readOnly
  }), [
    hasHelperText,
    helperTextId,
    invalid,
    required,
    readOnly,
    id2,
    errorMessageId,
    disabled
  ]);
  const getInputProps = useMemo(() => () => ({
    ...getControlProps(),
    ...parts$2.input.attrs
  }), [getControlProps]);
  const getTextareaProps = useMemo(() => () => ({
    ...getControlProps(),
    ...parts$2.textarea.attrs
  }), [getControlProps]);
  const getSelectProps = useMemo(() => () => ({
    ...getControlProps(),
    ...parts$2.select.attrs
  }), [getControlProps]);
  const getHelperTextProps = useMemo(() => () => ({
    id: helperTextId,
    ...parts$2.helperText.attrs,
    "data-disabled": dataAttr$1(disabled)
  }), [disabled, helperTextId]);
  const getErrorTextProps = useMemo(() => () => ({
    id: errorTextId,
    ...parts$2.errorText.attrs,
    "aria-live": "polite"
  }), [errorTextId]);
  const getRequiredIndicatorProps = useMemo(() => () => ({
    "aria-hidden": true,
    ...parts$2.requiredIndicator.attrs
  }), []);
  return {
    ariaDescribedby: hasHelperText ? helperTextId : void 0,
    ids: {
      root: rootId,
      control: id2,
      label: labelId,
      errorText: errorTextId,
      helperText: helperTextId
    },
    refs: { rootRef },
    disabled,
    invalid,
    readOnly,
    required,
    getLabelProps,
    getRootProps,
    getInputProps,
    getTextareaProps,
    getSelectProps,
    getHelperTextProps,
    getErrorTextProps,
    getRequiredIndicatorProps
  };
};
var splitRootProps$2 = createSplitProps();
var FieldRoot = forwardRef((props, ref) => {
  const [useFieldProps, localProps] = splitRootProps$2(props, [
    "id",
    "ids",
    "disabled",
    "invalid",
    "readOnly",
    "required",
    "target"
  ]);
  const field = useField(useFieldProps);
  const mergedProps = mergeProps(field.getRootProps(), localProps);
  const composedRefs = useComposedRefs(ref, field.refs.rootRef);
  return /* @__PURE__ */ jsx$1(FieldProvider, {
    value: field,
    children: /* @__PURE__ */ jsx$1(ark.div, {
      ...mergedProps,
      ref: composedRefs
    })
  });
});
FieldRoot.displayName = "FieldRoot";
var splitRootProviderProps$2 = createSplitProps();
var FieldRootProvider = forwardRef((props, ref) => {
  const [{ value: field }, localProps] = splitRootProviderProps$2(props, ["value"]);
  const mergedProps = mergeProps(field.getRootProps(), localProps);
  return /* @__PURE__ */ jsx$1(FieldProvider, {
    value: field,
    children: /* @__PURE__ */ jsx$1(ark.div, {
      ...mergedProps,
      ref
    })
  });
});
FieldRootProvider.displayName = "FieldRootProvider";
var FieldSelect = forwardRef((props, ref) => {
  const field = useFieldContext();
  const mergedProps = mergeProps(field == null ? void 0 : field.getSelectProps(), props);
  return /* @__PURE__ */ jsx$1(ark.select, {
    ...mergedProps,
    ref
  });
});
FieldSelect.displayName = "FieldSelect";
var FieldTextarea = forwardRef((props, ref) => {
  const { autoresize, ...textareaProps } = props;
  const textareaRef = useRef(null);
  const field = useFieldContext();
  const mergedProps = mergeProps(field == null ? void 0 : field.getTextareaProps(), { style: { resize: autoresize ? "none" : void 0 } }, textareaProps);
  const composedRefs = useComposedRefs(ref, textareaRef);
  useEffect(() => {
    if (!autoresize) return;
    return autoresizeTextarea(textareaRef.current);
  }, [autoresize]);
  return /* @__PURE__ */ jsx$1(ark.textarea, {
    ...mergedProps,
    ref: composedRefs
  });
});
FieldTextarea.displayName = "FieldTextarea";
var field_exports = /* @__PURE__ */ __exportAll({
  Context: () => FieldContext,
  ErrorText: () => FieldErrorText,
  HelperText: () => FieldHelperText,
  Input: () => FieldInput,
  Item: () => FieldItem,
  Label: () => FieldLabel,
  RequiredIndicator: () => FieldRequiredIndicator,
  Root: () => FieldRoot,
  RootProvider: () => FieldRootProvider,
  Select: () => FieldSelect,
  Textarea: () => FieldTextarea
});
var [DialogProvider, useDialogContext] = createContext$1({
  name: "DialogContext",
  hookName: "useDialogContext",
  providerName: "<DialogProvider />"
});
var DialogBackdrop$1 = forwardRef((props, ref) => {
  const dialog = useDialogContext();
  const renderStrategyProps = useRenderStrategyPropsContext();
  const presence = usePresence({
    ...renderStrategyProps,
    present: dialog.open
  });
  const mergedProps = mergeProps(dialog.getBackdropProps(), presence.getPresenceProps(), props);
  const composedRefs = useComposedRefs(presence.ref, ref);
  return /* @__PURE__ */ jsx$1(PresenceGate, {
    presence,
    children: /* @__PURE__ */ jsx$1(ark.div, {
      ...mergedProps,
      ref: composedRefs
    })
  });
});
DialogBackdrop$1.displayName = "DialogBackdrop";
var DialogCloseTrigger = forwardRef((props, ref) => {
  const dialog = useDialogContext();
  const mergedProps = mergeProps(dialog.getCloseTriggerProps(), props);
  return /* @__PURE__ */ jsx$1(ark.button, {
    ...mergedProps,
    ref
  });
});
DialogCloseTrigger.displayName = "DialogCloseTrigger";
var DialogContent$1 = forwardRef((props, ref) => {
  const dialog = useDialogContext();
  const presence = usePresenceContext();
  const mergedProps = mergeProps(dialog.getContentProps(), presence.getPresenceProps(), props);
  const composedRefs = useComposedRefs(presence.ref, ref);
  return /* @__PURE__ */ jsx$1(PresenceGate, {
    presence,
    children: /* @__PURE__ */ jsx$1(ark.div, {
      ...mergedProps,
      ref: composedRefs
    })
  });
});
DialogContent$1.displayName = "DialogContent";
var DialogContext = (props) => props.children(useDialogContext());
var DialogDescription$1 = forwardRef((props, ref) => {
  const dialog = useDialogContext();
  const mergedProps = mergeProps(dialog.getDescriptionProps(), props);
  return /* @__PURE__ */ jsx$1(ark.div, {
    ...mergedProps,
    ref
  });
});
DialogDescription$1.displayName = "DialogDescription";
var DialogPositioner$1 = forwardRef((props, ref) => {
  const dialog = useDialogContext();
  const mergedProps = mergeProps(dialog.getPositionerProps(), props);
  if (usePresenceContext().unmounted) return null;
  return /* @__PURE__ */ jsx$1(ark.div, {
    ...mergedProps,
    ref
  });
});
DialogPositioner$1.displayName = "DialogPositioner";
var useDialog = (props) => {
  const id2 = useId();
  const { getRootNode: getRootNode2 } = useEnvironmentContext();
  const { dir } = useLocaleContext();
  const machineProps = {
    id: id2,
    getRootNode: getRootNode2,
    dir,
    ...props
  };
  const service = useMachine(machine$2, machineProps);
  return connect$2(service, normalizeProps);
};
var DialogRoot$1 = (props) => {
  const [presenceProps, { children, ...localProps }] = splitPresenceProps(props);
  const [renderStrategyProps] = splitRenderStrategyProps(presenceProps);
  const dialog = useDialog(localProps);
  const presence = usePresence(mergeProps({ present: dialog.open }, presenceProps));
  return /* @__PURE__ */ jsx$1(DialogProvider, {
    value: dialog,
    children: /* @__PURE__ */ jsx$1(RenderStrategyPropsProvider, {
      value: renderStrategyProps,
      children: /* @__PURE__ */ jsx$1(PresenceProvider, {
        value: presence,
        children
      })
    })
  });
};
var DialogRootProvider = (props) => {
  const [presenceProps, { value: dialog, children }] = splitPresenceProps(props);
  const [renderStrategyProps] = splitRenderStrategyProps(presenceProps);
  const presence = usePresence(mergeProps({ present: dialog.open }, presenceProps));
  return /* @__PURE__ */ jsx$1(DialogProvider, {
    value: dialog,
    children: /* @__PURE__ */ jsx$1(RenderStrategyPropsProvider, {
      value: renderStrategyProps,
      children: /* @__PURE__ */ jsx$1(PresenceProvider, {
        value: presence,
        children
      })
    })
  });
};
var DialogTitle$1 = forwardRef((props, ref) => {
  const dialog = useDialogContext();
  const mergedProps = mergeProps(dialog.getTitleProps(), props);
  return /* @__PURE__ */ jsx$1(ark.h2, {
    ...mergedProps,
    ref
  });
});
DialogTitle$1.displayName = "DialogTitle";
var splitTriggerProps$1 = createSplitProps();
var DialogTrigger = forwardRef((props, ref) => {
  const [triggerProps, localProps] = splitTriggerProps$1(props, ["value"]);
  const dialog = useDialogContext();
  const presence = usePresenceContext();
  const triggerPropsRaw = dialog.getTriggerProps(triggerProps);
  const mergedProps = mergeProps({
    ...triggerPropsRaw,
    "aria-controls": presence.unmounted ? void 0 : triggerPropsRaw["aria-controls"]
  }, localProps);
  return /* @__PURE__ */ jsx$1(ark.button, {
    ...mergedProps,
    ref
  });
});
DialogTrigger.displayName = "DialogTrigger";
var dialog_exports = /* @__PURE__ */ __exportAll({
  Backdrop: () => DialogBackdrop$1,
  CloseTrigger: () => DialogCloseTrigger,
  Content: () => DialogContent$1,
  Context: () => DialogContext,
  Description: () => DialogDescription$1,
  Positioner: () => DialogPositioner$1,
  Root: () => DialogRoot$1,
  RootProvider: () => DialogRootProvider,
  Title: () => DialogTitle$1,
  Trigger: () => DialogTrigger
});
var [SliderProvider, useSliderContext] = createContext$1({
  name: "SliderContext",
  hookName: "useSliderContext",
  providerName: "<SliderProvider />"
});
var SliderContext = (props) => props.children(useSliderContext());
var SliderControl$1 = forwardRef((props, ref) => {
  const slider = useSliderContext();
  const mergedProps = mergeProps(slider.getControlProps(), props);
  return /* @__PURE__ */ jsx$1(ark.div, {
    ...mergedProps,
    ref
  });
});
SliderControl$1.displayName = "SliderControl";
var [SliderThumbPropsProvider, useSliderThumbPropsContext] = createContext$1({
  name: "SliderThumbPropsContext",
  hookName: "useSliderThumbPropsContext",
  providerName: "<SliderThumbPropsProvider />"
});
var SliderDraggingIndicator = forwardRef((props, ref) => {
  const slider = useSliderContext();
  const { index } = useSliderThumbPropsContext();
  const mergedProps = mergeProps(slider.getDraggingIndicatorProps({ index }), props);
  return /* @__PURE__ */ jsx$1(ark.span, {
    ...mergedProps,
    ref,
    children: props.children || slider.getThumbValue(index)
  });
});
SliderDraggingIndicator.displayName = "SliderDraggingIndicator";
var SliderHiddenInput$1 = forwardRef((props, ref) => {
  const slider = useSliderContext();
  const thumbProps = useSliderThumbPropsContext();
  const mergedProps = mergeProps(slider.getHiddenInputProps(thumbProps), props);
  return /* @__PURE__ */ jsx$1(ark.input, {
    ...mergedProps,
    ref
  });
});
SliderHiddenInput$1.displayName = "SliderHiddenInput";
var SliderLabel = forwardRef((props, ref) => {
  const slider = useSliderContext();
  const mergedProps = mergeProps(slider.getLabelProps(), props);
  return /* @__PURE__ */ jsx$1(ark.label, {
    ...mergedProps,
    ref
  });
});
SliderLabel.displayName = "SliderLabel";
var splitMarkerProps = createSplitProps();
var SliderMarker$1 = forwardRef((props, ref) => {
  const [markerProps, localProps] = splitMarkerProps(props, ["value"]);
  const slider = useSliderContext();
  const mergedProps = mergeProps(slider.getMarkerProps(markerProps), localProps);
  return /* @__PURE__ */ jsx$1(ark.span, {
    ...mergedProps,
    ref
  });
});
SliderMarker$1.displayName = "SliderMarker";
var SliderMarkerGroup$1 = forwardRef((props, ref) => {
  const slider = useSliderContext();
  const mergedProps = mergeProps(slider.getMarkerGroupProps(), props);
  return /* @__PURE__ */ jsx$1(ark.div, {
    ...mergedProps,
    ref
  });
});
SliderMarkerGroup$1.displayName = "SliderMarkerGroup";
var SliderRange$1 = forwardRef((props, ref) => {
  const slider = useSliderContext();
  const mergedProps = mergeProps(slider.getRangeProps(), props);
  return /* @__PURE__ */ jsx$1(ark.div, {
    ...mergedProps,
    ref
  });
});
SliderRange$1.displayName = "SliderRange";
var useSlider = (props) => {
  const id2 = useId();
  const { getRootNode: getRootNode2 } = useEnvironmentContext();
  const { dir } = useLocaleContext();
  const machineProps = {
    id: id2,
    dir,
    getRootNode: getRootNode2,
    ...props
  };
  const service = useMachine(machine$1, machineProps);
  return connect$1(service, normalizeProps);
};
var splitRootProps$1 = createSplitProps();
var SliderRoot$1 = forwardRef((props, ref) => {
  const [useSliderProps, localProps] = splitRootProps$1(props, [
    "aria-label",
    "aria-labelledby",
    "defaultValue",
    "disabled",
    "form",
    "getAriaValueText",
    "id",
    "ids",
    "invalid",
    "largeStep",
    "max",
    "min",
    "minStepsBetweenThumbs",
    "name",
    "onFocusChange",
    "onValueChange",
    "onValueChangeEnd",
    "orientation",
    "origin",
    "readOnly",
    "step",
    "thumbAlignment",
    "thumbCollisionBehavior",
    "thumbSize",
    "value"
  ]);
  const slider = useSlider(useSliderProps);
  const mergedProps = mergeProps(slider.getRootProps(), localProps);
  return /* @__PURE__ */ jsx$1(SliderProvider, {
    value: slider,
    children: /* @__PURE__ */ jsx$1(ark.div, {
      ...mergedProps,
      ref
    })
  });
});
SliderRoot$1.displayName = "SliderRoot";
var splitRootProviderProps$1 = createSplitProps();
var SliderRootProvider = forwardRef((props, ref) => {
  const [{ value: slider }, localProps] = splitRootProviderProps$1(props, ["value"]);
  const mergedProps = mergeProps(slider.getRootProps(), localProps);
  return /* @__PURE__ */ jsx$1(SliderProvider, {
    value: slider,
    children: /* @__PURE__ */ jsx$1(ark.div, {
      ...mergedProps,
      ref
    })
  });
});
SliderRootProvider.displayName = "SliderRootProvider";
var splitThumbProps = createSplitProps();
var SliderThumb$1 = forwardRef((props, ref) => {
  const [thumbProps, localProps] = splitThumbProps(props, ["index", "name"]);
  const slider = useSliderContext();
  const mergedProps = mergeProps(slider.getThumbProps(thumbProps), localProps);
  return /* @__PURE__ */ jsx$1(SliderThumbPropsProvider, {
    value: thumbProps,
    children: /* @__PURE__ */ jsx$1(ark.div, {
      ...mergedProps,
      ref
    })
  });
});
SliderThumb$1.displayName = "SliderThumb";
var SliderTrack$2 = forwardRef((props, ref) => {
  const slider = useSliderContext();
  const mergedProps = mergeProps(slider.getTrackProps(), props);
  return /* @__PURE__ */ jsx$1(ark.div, {
    ...mergedProps,
    ref
  });
});
SliderTrack$2.displayName = "SliderTrack";
var SliderValueText = forwardRef((props, ref) => {
  const { children, ...rest } = props;
  const slider = useSliderContext();
  const mergedProps = mergeProps(slider.getValueTextProps(), rest);
  return /* @__PURE__ */ jsx$1(ark.span, {
    ...mergedProps,
    ref,
    children: children || slider.value.join(", ")
  });
});
SliderValueText.displayName = "SliderValueText";
var slider_exports = /* @__PURE__ */ __exportAll({
  Context: () => SliderContext,
  Control: () => SliderControl$1,
  DraggingIndicator: () => SliderDraggingIndicator,
  HiddenInput: () => SliderHiddenInput$1,
  Label: () => SliderLabel,
  Marker: () => SliderMarker$1,
  MarkerGroup: () => SliderMarkerGroup$1,
  Range: () => SliderRange$1,
  Root: () => SliderRoot$1,
  RootProvider: () => SliderRootProvider,
  Thumb: () => SliderThumb$1,
  Track: () => SliderTrack$2,
  ValueText: () => SliderValueText
});
var [TabsProvider, useTabsContext] = createContext$1({
  name: "TabsContext",
  hookName: "useTabsContext",
  providerName: "<TabsProvider />"
});
var splitContentProps = createSplitProps();
var TabContent = forwardRef((props, ref) => {
  const [contentProps, localProps] = splitContentProps(props, ["value"]);
  const tabs = useTabsContext();
  const renderStrategyProps = useRenderStrategyPropsContext();
  const presence = usePresence({
    ...renderStrategyProps,
    present: tabs.value === props.value,
    immediate: true
  });
  const mergedProps = mergeProps(tabs.getContentProps(contentProps), presence.getPresenceProps(), localProps);
  const composedRefs = useComposedRefs(presence.ref, ref);
  return /* @__PURE__ */ jsx$1(PresenceProvider, {
    value: presence,
    children: /* @__PURE__ */ jsx$1(PresenceGate, {
      presence,
      children: /* @__PURE__ */ jsx$1(ark.div, {
        ...mergedProps,
        ref: composedRefs
      })
    })
  });
});
TabContent.displayName = "TabContent";
var TabIndicator = forwardRef((props, ref) => {
  const tabs = useTabsContext();
  const mergedProps = mergeProps(tabs.getIndicatorProps(), props);
  return /* @__PURE__ */ jsx$1(ark.div, {
    ...mergedProps,
    ref
  });
});
TabIndicator.displayName = "TabIndicator";
var TabList = forwardRef((props, ref) => {
  const tabs = useTabsContext();
  const mergedProps = mergeProps(tabs.getListProps(), props);
  return /* @__PURE__ */ jsx$1(ark.div, {
    ...mergedProps,
    ref
  });
});
TabList.displayName = "TabList";
var splitTriggerProps = createSplitProps();
var TabTrigger = forwardRef((props, ref) => {
  const [tabProps, localProps] = splitTriggerProps(props, ["disabled", "value"]);
  const tabs = useTabsContext();
  const mergedProps = mergeProps(tabs.getTriggerProps(tabProps), localProps);
  return /* @__PURE__ */ jsx$1(ark.button, {
    ...mergedProps,
    ref
  });
});
TabTrigger.displayName = "TabTrigger";
var TabsContext = (props) => props.children(useTabsContext());
var useTabs = (props) => {
  const id2 = useId();
  const { getRootNode: getRootNode2 } = useEnvironmentContext();
  const { dir } = useLocaleContext();
  const machineProps = {
    id: id2,
    dir,
    getRootNode: getRootNode2,
    ...props
  };
  const service = useMachine(machine, machineProps);
  return connect(service, normalizeProps);
};
var splitRootProps = createSplitProps();
var TabsRoot$1 = forwardRef((props, ref) => {
  const [renderStrategyProps, tabsProps] = splitRenderStrategyProps(props);
  const [useTabsProps, localProps] = splitRootProps(tabsProps, [
    "activationMode",
    "composite",
    "defaultValue",
    "deselectable",
    "id",
    "ids",
    "loopFocus",
    "navigate",
    "onFocusChange",
    "onValueChange",
    "orientation",
    "translations",
    "value"
  ]);
  const tabs = useTabs(useTabsProps);
  const mergedProps = mergeProps(tabs.getRootProps(), localProps);
  return /* @__PURE__ */ jsx$1(TabsProvider, {
    value: tabs,
    children: /* @__PURE__ */ jsx$1(RenderStrategyPropsProvider, {
      value: renderStrategyProps,
      children: /* @__PURE__ */ jsx$1(ark.div, {
        ...mergedProps,
        ref
      })
    })
  });
});
TabsRoot$1.displayName = "TabsRoot";
var splitRootProviderProps = createSplitProps();
var TabsRootProvider = forwardRef((props, ref) => {
  const [renderStrategyProps, tabsProps] = splitRenderStrategyProps(props);
  const [{ value: tabs }, localProps] = splitRootProviderProps(tabsProps, ["value"]);
  const mergedProps = mergeProps(tabs.getRootProps(), localProps);
  return /* @__PURE__ */ jsx$1(TabsProvider, {
    value: tabs,
    children: /* @__PURE__ */ jsx$1(RenderStrategyPropsProvider, {
      value: renderStrategyProps,
      children: /* @__PURE__ */ jsx$1(ark.div, {
        ...mergedProps,
        ref
      })
    })
  });
});
TabsRootProvider.displayName = "TabsRootProvider";
var tabs_exports = /* @__PURE__ */ __exportAll({
  Content: () => TabContent,
  Context: () => TabsContext,
  Indicator: () => TabIndicator,
  List: () => TabList,
  Root: () => TabsRoot$1,
  RootProvider: () => TabsRootProvider,
  Trigger: () => TabTrigger
});
function omit(object, keysToOmit = []) {
  const clone2 = Object.assign({}, object);
  for (const key of keysToOmit) {
    if (key in clone2) {
      delete clone2[key];
    }
  }
  return clone2;
}
const colorMix = (value, token2) => {
  var _a2;
  if (!value || typeof value !== "string") {
    return { invalid: true, value };
  }
  const [rawColor, rawOpacity] = value.split("/");
  if (!rawColor || !rawOpacity || rawColor === "currentBg") {
    return { invalid: true, value: rawColor };
  }
  const colorToken = token2(`colors.${rawColor}`);
  const opacityToken = (_a2 = token2.raw(`opacity.${rawOpacity}`)) == null ? void 0 : _a2.value;
  if (!opacityToken && isNaN(Number(rawOpacity))) {
    return { invalid: true, value: rawColor };
  }
  const percent = opacityToken ? Number(opacityToken) * 100 + "%" : `${rawOpacity}%`;
  const color = colorToken ?? rawColor;
  return {
    invalid: false,
    color,
    value: `color-mix(in srgb, ${color} ${percent}, transparent)`
  };
};
const createColorMixTransform = (prop) => (value, args) => {
  const mix = args.utils.colorMix(value);
  if (mix.invalid) return { [prop]: value };
  const cssVar2 = "--mix-" + prop;
  return {
    [cssVar2]: mix.value,
    [prop]: `var(${cssVar2}, ${mix.color})`
  };
};
function clone(obj) {
  if (obj === null || typeof obj !== "object") return obj;
  if (Array.isArray(obj)) return obj.map((prop) => clone(prop));
  const _clone = Object.create(Object.getPrototypeOf(obj));
  for (const key of Object.keys(obj)) {
    _clone[key] = clone(obj[key]);
  }
  return _clone;
}
function merge(target, source) {
  if (source == null) return target;
  for (const key of Object.keys(source)) {
    if (source[key] === void 0 || key === "__proto__") continue;
    if (!isObject$1(target[key]) && isObject$1(source[key])) {
      Object.assign(target, { [key]: source[key] });
    } else if (target[key] && isObject$1(source[key])) {
      merge(target[key], source[key]);
    } else if (Array.isArray(source[key]) && Array.isArray(target[key])) {
      let i = 0;
      for (; i < source[key].length; i++) {
        if (isObject$1(target[key][i]) && isObject$1(source[key][i])) {
          merge(target[key][i], source[key][i]);
        } else {
          target[key][i] = source[key][i];
        }
      }
    } else {
      Object.assign(target, { [key]: source[key] });
    }
  }
  return target;
}
function mergeWith(target, ...sources) {
  for (const source of sources) {
    merge(target, source);
  }
  return target;
}
const isNotNullish = (element) => element != null;
function walkObject(target, predicate, options = {}) {
  const { stop: stop2, getKey } = options;
  function inner(value, path = []) {
    if (isObject$1(value) || Array.isArray(value)) {
      const result = {};
      for (const [prop, child] of Object.entries(value)) {
        const key = (getKey == null ? void 0 : getKey(prop, child)) ?? prop;
        const childPath = [...path, key];
        if (stop2 == null ? void 0 : stop2(value, childPath)) {
          return predicate(value, path);
        }
        const next2 = inner(child, childPath);
        if (isNotNullish(next2)) {
          result[key] = next2;
        }
      }
      return result;
    }
    return predicate(value, path);
  }
  return inner(target);
}
function mapObject(obj, fn) {
  if (Array.isArray(obj))
    return obj.map((value) => {
      return isNotNullish(value) ? fn(value) : value;
    });
  if (!isObject$1(obj)) {
    return isNotNullish(obj) ? fn(obj) : obj;
  }
  return walkObject(obj, (value) => fn(value));
}
const tokenKeys = ["value", "type", "description"];
const isValidToken = (token2) => {
  return token2 && typeof token2 === "object" && !Array.isArray(token2);
};
const mergeConfigs = (...configs) => {
  var _a2;
  const merged = mergeWith({}, ...configs.map(clone));
  if ((_a2 = merged.theme) == null ? void 0 : _a2.tokens) {
    walkObject(
      merged.theme.tokens,
      (value) => {
        const keys = Object.keys(value);
        const nestedKeys = keys.filter((k) => !tokenKeys.includes(k));
        const hasNested = nestedKeys.length > 0;
        const hasTokenProps = tokenKeys.some((k) => value[k] != null);
        if (hasNested && hasTokenProps) {
          value.DEFAULT || (value.DEFAULT = {});
          tokenKeys.forEach((key) => {
            var _a3;
            if (value[key] == null) return;
            (_a3 = value.DEFAULT)[key] || (_a3[key] = value[key]);
            delete value[key];
          });
        }
        return value;
      },
      {
        stop(value) {
          return isValidToken(value) && Object.keys(value).some(
            (k) => tokenKeys.includes(k) || k !== k.toLowerCase() && k !== k.toUpperCase()
          );
        }
      }
    );
  }
  return merged;
};
const defineConditions = (v) => v;
const defineRecipe = (v) => v;
const defineSlotRecipe = (v) => v;
const defineKeyframes = (v) => v;
const defineGlobalStyles = (v) => v;
const defineStyle = (v) => v;
const defineTextStyles = (v) => v;
const defineAnimationStyles = (v) => v;
const defineLayerStyles = (v) => v;
function createProxy() {
  const identity2 = (v) => v;
  return new Proxy(identity2, {
    get() {
      return identity2;
    }
  });
}
const defineTokens = /* @__PURE__ */ createProxy();
const defineSemanticTokens = /* @__PURE__ */ createProxy();
const defineConfig = (v) => v;
const escRegex = /[^a-zA-Z0-9_\u0081-\uffff-]/g;
function esc$1(string) {
  return `${string}`.replace(escRegex, (s) => `\\${s}`);
}
const dashCaseRegex = /[A-Z]/g;
function dashCase(string) {
  return string.replace(dashCaseRegex, (match2) => `-${match2.toLowerCase()}`);
}
function cssVar(name, options = {}) {
  const { fallback: fallback2 = "", prefix: prefix2 = "" } = options;
  const variable = dashCase(["-", prefix2, esc$1(name)].filter(Boolean).join("-"));
  return {
    var: variable,
    ref: `var(${variable}${fallback2 ? `, ${fallback2}` : ""})`
  };
}
const isCssVar = (v) => /^var\(--.+\)$/.test(v);
const wrap = (str, v) => v != null ? `${str}(${v})` : v;
const deg = (v) => {
  if (isCssVar(v) || v == null) return v;
  const unitless = typeof v === "string" && !v.endsWith("deg");
  return typeof v === "number" || unitless ? `${v}deg` : v;
};
const createFocusRing = (selector) => {
  return {
    values: ["outside", "inside", "mixed", "none"],
    transform(value, { token: token2 }) {
      const focusRingColor = token2("colors.colorPalette.focusRing");
      const styles = {
        inside: {
          "--focus-ring-color": focusRingColor,
          [selector]: {
            outlineOffset: "0px",
            outlineWidth: "var(--focus-ring-width, 1px)",
            outlineColor: "var(--focus-ring-color)",
            outlineStyle: "var(--focus-ring-style, solid)",
            borderColor: "var(--focus-ring-color)"
          }
        },
        outside: {
          "--focus-ring-color": focusRingColor,
          [selector]: {
            outlineWidth: "var(--focus-ring-width, 2px)",
            outlineOffset: "var(--focus-ring-offset, 2px)",
            outlineStyle: "var(--focus-ring-style, solid)",
            outlineColor: "var(--focus-ring-color)"
          }
        },
        mixed: {
          "--focus-ring-color": focusRingColor,
          [selector]: {
            outlineWidth: "var(--focus-ring-width, 3px)",
            outlineStyle: "var(--focus-ring-style, solid)",
            outlineColor: "color-mix(in srgb, var(--focus-ring-color), transparent 60%)",
            borderColor: "var(--focus-ring-color)"
          }
        },
        none: {
          "--focus-ring-color": focusRingColor,
          [selector]: {
            outline: "none"
          }
        }
      };
      return styles[value] ?? {};
    }
  };
};
const divideColor = createColorMixTransform("borderColor");
const createTransition = (value) => {
  return {
    transition: value,
    transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
    transitionDuration: "150ms"
  };
};
const defaultConditions = defineConditions({
  hover: [
    "@media (hover: hover)",
    "&:is(:hover, [data-hover]):not(:disabled, [data-disabled])"
  ],
  active: "&:is(:active, [data-active]):not(:disabled, [data-disabled], [data-state=open])",
  focus: "&:is(:focus, [data-focus])",
  focusWithin: "&:is(:focus-within, [data-focus-within])",
  focusVisible: "&:is(:focus-visible, [data-focus-visible])",
  disabled: "&:is(:disabled, [disabled], [data-disabled], [aria-disabled=true])",
  visited: "&:visited",
  target: "&:target",
  readOnly: "&:is([data-readonly], [aria-readonly=true], [readonly])",
  readWrite: "&:read-write",
  empty: "&:is(:empty, [data-empty])",
  checked: "&:is(:checked, [data-checked], [aria-checked=true], [data-state=checked])",
  enabled: "&:enabled",
  expanded: "&:is([aria-expanded=true], [data-expanded], [data-state=expanded])",
  highlighted: "&[data-highlighted]",
  complete: "&[data-complete]",
  incomplete: "&[data-incomplete]",
  dragging: "&[data-dragging]",
  before: "&::before",
  after: "&::after",
  firstLetter: "&::first-letter",
  firstLine: "&::first-line",
  marker: "&::marker",
  selection: "&::selection",
  file: "&::file-selector-button",
  backdrop: "&::backdrop",
  first: "&:first-of-type",
  last: "&:last-of-type",
  notFirst: "&:not(:first-of-type)",
  notLast: "&:not(:last-of-type)",
  only: "&:only-child",
  even: "&:nth-of-type(even)",
  odd: "&:nth-of-type(odd)",
  peerFocus: ".peer:is(:focus, [data-focus]) ~ &",
  peerHover: ".peer:is(:hover, [data-hover]):not(:disabled, [data-disabled]) ~ &",
  peerActive: ".peer:is(:active, [data-active]):not(:disabled, [data-disabled]) ~ &",
  peerFocusWithin: ".peer:focus-within ~ &",
  peerFocusVisible: ".peer:is(:focus-visible, [data-focus-visible]) ~ &",
  peerDisabled: ".peer:is(:disabled, [disabled], [data-disabled]) ~ &",
  peerChecked: ".peer:is(:checked, [data-checked], [aria-checked=true], [data-state=checked]) ~ &",
  peerInvalid: ".peer:is(:invalid, [data-invalid], [aria-invalid=true]) ~ &",
  peerExpanded: ".peer:is([aria-expanded=true], [data-expanded], [data-state=expanded]) ~ &",
  peerPlaceholderShown: ".peer:placeholder-shown ~ &",
  groupFocus: ".group:is(:focus, [data-focus]) &",
  groupHover: ".group:is(:hover, [data-hover]):not(:disabled, [data-disabled]) &",
  groupActive: ".group:is(:active, [data-active]):not(:disabled, [data-disabled]) &",
  groupFocusWithin: ".group:focus-within &",
  groupFocusVisible: ".group:is(:focus-visible, [data-focus-visible]) &",
  groupDisabled: ".group:is(:disabled, [disabled], [data-disabled]) &",
  groupChecked: ".group:is(:checked, [data-checked], [aria-checked=true], [data-state=checked]) &",
  groupExpanded: ".group:is([aria-expanded=true], [data-expanded], [data-state=expanded]) &",
  groupInvalid: ".group:invalid &",
  indeterminate: "&:is(:indeterminate, [data-indeterminate], [aria-checked=mixed], [data-state=indeterminate])",
  required: "&:is([data-required], [aria-required=true])",
  valid: "&:is([data-valid], [data-state=valid])",
  invalid: "&:is([data-invalid], [aria-invalid=true], [data-state=invalid])",
  autofill: "&:autofill",
  inRange: "&:is(:in-range, [data-in-range])",
  outOfRange: "&:is(:out-of-range, [data-outside-range])",
  placeholder: "&::placeholder, &[data-placeholder]",
  placeholderShown: "&:is(:placeholder-shown, [data-placeholder-shown])",
  pressed: "&:is([aria-pressed=true], [data-pressed])",
  selected: "&:is([aria-selected=true], [data-selected])",
  grabbed: "&:is([aria-grabbed=true], [data-grabbed])",
  underValue: "&[data-state=under-value]",
  overValue: "&[data-state=over-value]",
  atValue: "&[data-state=at-value]",
  default: "&:default",
  optional: "&:optional",
  open: "&:is([open], [data-open], [data-state=open])",
  closed: "&:is([closed], [data-closed], [data-state=closed])",
  fullscreen: "&:is(:fullscreen, [data-fullscreen])",
  loading: "&:is([data-loading], [aria-busy=true])",
  hidden: "&:is([hidden], [data-hidden])",
  current: "&[data-current]",
  currentPage: "&[aria-current=page]",
  currentStep: "&[aria-current=step]",
  today: "&[data-today]",
  unavailable: "&[data-unavailable]",
  rangeStart: "&[data-range-start]",
  rangeEnd: "&[data-range-end]",
  now: "&[data-now]",
  topmost: "&[data-topmost]",
  motionReduce: "@media (prefers-reduced-motion: reduce)",
  motionSafe: "@media (prefers-reduced-motion: no-preference)",
  print: "@media print",
  landscape: "@media (orientation: landscape)",
  portrait: "@media (orientation: portrait)",
  dark: ".dark &, .dark .chakra-theme:not(.light) &",
  light: ":root &, .light &",
  osDark: "@media (prefers-color-scheme: dark)",
  osLight: "@media (prefers-color-scheme: light)",
  highContrast: "@media (forced-colors: active)",
  lessContrast: "@media (prefers-contrast: less)",
  moreContrast: "@media (prefers-contrast: more)",
  ltr: "[dir=ltr] &",
  rtl: "[dir=rtl] &",
  scrollbar: "&::-webkit-scrollbar",
  scrollbarThumb: "&::-webkit-scrollbar-thumb",
  scrollbarTrack: "&::-webkit-scrollbar-track",
  horizontal: "&[data-orientation=horizontal]",
  vertical: "&[data-orientation=vertical]",
  icon: "& :where(svg)",
  starting: "@starting-style"
});
const currentBgVar = cssVar("bg-currentcolor");
const isCurrentBgVar = (value) => value === currentBgVar.ref || value === "currentBg";
const colorValues = (theme) => ({
  ...theme("colors"),
  currentBg: currentBgVar
});
const defaultBaseConfig = defineConfig({
  conditions: defaultConditions,
  utilities: {
    // background
    background: {
      values: colorValues,
      shorthand: ["bg"],
      transform(value, args) {
        if (isCurrentBgVar(args.raw)) return { background: currentBgVar.ref };
        const styleObj = createColorMixTransform("background")(value, args);
        return { ...styleObj, [currentBgVar.var]: styleObj == null ? void 0 : styleObj.background };
      }
    },
    backgroundColor: {
      values: colorValues,
      shorthand: ["bgColor"],
      transform(value, args) {
        if (isCurrentBgVar(args.raw))
          return { backgroundColor: currentBgVar.ref };
        const styleObj = createColorMixTransform("backgroundColor")(value, args);
        return {
          ...styleObj,
          [currentBgVar.var]: styleObj == null ? void 0 : styleObj.backgroundColor
        };
      }
    },
    backgroundSize: { shorthand: ["bgSize"] },
    backgroundPosition: { shorthand: ["bgPos"] },
    backgroundRepeat: { shorthand: ["bgRepeat"] },
    backgroundAttachment: { shorthand: ["bgAttachment"] },
    backgroundClip: {
      shorthand: ["bgClip"],
      values: ["text"],
      transform(value) {
        return value === "text" ? { color: "transparent", backgroundClip: "text" } : { backgroundClip: value };
      }
    },
    backgroundGradient: {
      shorthand: ["bgGradient"],
      values(theme) {
        return {
          ...theme("gradients"),
          "to-t": "linear-gradient(to top, var(--gradient))",
          "to-tr": "linear-gradient(to top right, var(--gradient))",
          "to-r": "linear-gradient(to right, var(--gradient))",
          "to-br": "linear-gradient(to bottom right, var(--gradient))",
          "to-b": "linear-gradient(to bottom, var(--gradient))",
          "to-bl": "linear-gradient(to bottom left, var(--gradient))",
          "to-l": "linear-gradient(to left, var(--gradient))",
          "to-tl": "linear-gradient(to top left, var(--gradient))"
        };
      },
      transform(value) {
        return {
          "--gradient-stops": "var(--gradient-from), var(--gradient-to)",
          "--gradient": "var(--gradient-via-stops, var(--gradient-stops))",
          backgroundImage: value
        };
      }
    },
    gradientFrom: {
      values: colorValues,
      transform: createColorMixTransform("--gradient-from")
    },
    gradientTo: {
      values: colorValues,
      transform: createColorMixTransform("--gradient-to")
    },
    gradientVia: {
      values: colorValues,
      transform(value, args) {
        const styles = createColorMixTransform("--gradient-via")(value, args);
        return {
          ...styles,
          "--gradient-via-stops": "var(--gradient-from), var(--gradient-via), var(--gradient-to)"
        };
      }
    },
    backgroundImage: {
      values(theme) {
        return { ...theme("gradients"), ...theme("assets") };
      },
      shorthand: ["bgImg", "bgImage"]
    },
    // border
    border: { values: "borders" },
    borderTop: { values: "borders" },
    borderLeft: { values: "borders" },
    borderBlockStart: { values: "borders" },
    borderRight: { values: "borders" },
    borderBottom: { values: "borders" },
    borderBlockEnd: { values: "borders" },
    borderInlineStart: { values: "borders", shorthand: ["borderStart"] },
    borderInlineEnd: { values: "borders", shorthand: ["borderEnd"] },
    borderInline: { values: "borders", shorthand: ["borderX"] },
    borderBlock: { values: "borders", shorthand: ["borderY"] },
    // border colors
    borderColor: {
      values: colorValues,
      transform: createColorMixTransform("borderColor")
    },
    borderTopColor: {
      values: colorValues,
      transform: createColorMixTransform("borderTopColor")
    },
    borderBlockStartColor: {
      values: colorValues,
      transform: createColorMixTransform("borderBlockStartColor")
    },
    borderBottomColor: {
      values: colorValues,
      transform: createColorMixTransform("borderBottomColor")
    },
    borderBlockEndColor: {
      values: colorValues,
      transform: createColorMixTransform("borderBlockEndColor")
    },
    borderLeftColor: {
      values: colorValues,
      transform: createColorMixTransform("borderLeftColor")
    },
    borderInlineStartColor: {
      values: colorValues,
      shorthand: ["borderStartColor"],
      transform: createColorMixTransform("borderInlineStartColor")
    },
    borderRightColor: {
      values: colorValues,
      transform: createColorMixTransform("borderRightColor")
    },
    borderInlineEndColor: {
      values: colorValues,
      shorthand: ["borderEndColor"],
      transform: createColorMixTransform("borderInlineEndColor")
    },
    // border styles
    borderStyle: { values: "borderStyles" },
    borderTopStyle: { values: "borderStyles" },
    borderBlockStartStyle: { values: "borderStyles" },
    borderBottomStyle: { values: "borderStyles" },
    borderBlockEndStyle: {
      values: "borderStyles"
    },
    borderInlineStartStyle: {
      values: "borderStyles",
      shorthand: ["borderStartStyle"]
    },
    borderInlineEndStyle: {
      values: "borderStyles",
      shorthand: ["borderEndStyle"]
    },
    borderLeftStyle: { values: "borderStyles" },
    borderRightStyle: { values: "borderStyles" },
    // border radius
    borderRadius: { values: "radii", shorthand: ["rounded"] },
    borderTopLeftRadius: { values: "radii", shorthand: ["roundedTopLeft"] },
    borderStartStartRadius: {
      values: "radii",
      shorthand: ["roundedStartStart", "borderTopStartRadius"]
    },
    borderEndStartRadius: {
      values: "radii",
      shorthand: ["roundedEndStart", "borderBottomStartRadius"]
    },
    borderTopRightRadius: {
      values: "radii",
      shorthand: ["roundedTopRight"]
    },
    borderStartEndRadius: {
      values: "radii",
      shorthand: ["roundedStartEnd", "borderTopEndRadius"]
    },
    borderEndEndRadius: {
      values: "radii",
      shorthand: ["roundedEndEnd", "borderBottomEndRadius"]
    },
    borderBottomLeftRadius: {
      values: "radii",
      shorthand: ["roundedBottomLeft"]
    },
    borderBottomRightRadius: {
      values: "radii",
      shorthand: ["roundedBottomRight"]
    },
    borderInlineStartRadius: {
      values: "radii",
      property: "borderRadius",
      shorthand: ["roundedStart", "borderStartRadius"],
      transform: (value) => ({
        borderStartStartRadius: value,
        borderEndStartRadius: value
      })
    },
    borderInlineEndRadius: {
      values: "radii",
      property: "borderRadius",
      shorthand: ["roundedEnd", "borderEndRadius"],
      transform: (value) => ({
        borderStartEndRadius: value,
        borderEndEndRadius: value
      })
    },
    borderTopRadius: {
      values: "radii",
      property: "borderRadius",
      shorthand: ["roundedTop"],
      transform: (value) => ({
        borderTopLeftRadius: value,
        borderTopRightRadius: value
      })
    },
    borderBottomRadius: {
      values: "radii",
      property: "borderRadius",
      shorthand: ["roundedBottom"],
      transform: (value) => ({
        borderBottomLeftRadius: value,
        borderBottomRightRadius: value
      })
    },
    borderLeftRadius: {
      values: "radii",
      property: "borderRadius",
      shorthand: ["roundedLeft"],
      transform: (value) => ({
        borderTopLeftRadius: value,
        borderBottomLeftRadius: value
      })
    },
    borderRightRadius: {
      values: "radii",
      property: "borderRadius",
      shorthand: ["roundedRight"],
      transform: (value) => ({
        borderTopRightRadius: value,
        borderBottomRightRadius: value
      })
    },
    borderWidth: { values: "borderWidths" },
    borderBlockStartWidth: { values: "borderWidths" },
    borderTopWidth: { values: "borderWidths" },
    borderBottomWidth: { values: "borderWidths" },
    borderBlockEndWidth: { values: "borderWidths" },
    borderRightWidth: { values: "borderWidths" },
    borderInlineWidth: {
      values: "borderWidths",
      shorthand: ["borderXWidth"]
    },
    borderInlineStartWidth: {
      values: "borderWidths",
      shorthand: ["borderStartWidth"]
    },
    borderInlineEndWidth: {
      values: "borderWidths",
      shorthand: ["borderEndWidth"]
    },
    borderLeftWidth: { values: "borderWidths" },
    borderBlockWidth: {
      values: "borderWidths",
      shorthand: ["borderYWidth"]
    },
    // colors
    color: {
      values: colorValues,
      transform: createColorMixTransform("color")
    },
    fill: {
      values: colorValues,
      transform: createColorMixTransform("fill")
    },
    stroke: {
      values: colorValues,
      transform: createColorMixTransform("stroke")
    },
    accentColor: {
      values: colorValues,
      transform: createColorMixTransform("accentColor")
    },
    // divide
    divideX: {
      values: { type: "string" },
      transform(value) {
        return {
          "& > :not(style, [hidden]) ~ :not(style, [hidden])": {
            borderInlineStartWidth: value,
            borderInlineEndWidth: "0px"
          }
        };
      }
    },
    divideY: {
      values: { type: "string" },
      transform(value) {
        return {
          "& > :not(style, [hidden]) ~ :not(style, [hidden])": {
            borderTopWidth: value,
            borderBottomWidth: "0px"
          }
        };
      }
    },
    divideColor: {
      values: colorValues,
      transform(value, args) {
        return {
          "& > :not(style, [hidden]) ~ :not(style, [hidden])": divideColor(
            value,
            args
          )
        };
      }
    },
    divideStyle: {
      property: "borderStyle",
      transform(value) {
        return {
          "& > :not(style, [hidden]) ~ :not(style, [hidden])": {
            borderStyle: value
          }
        };
      }
    },
    // effects
    boxShadow: { values: "shadows", shorthand: ["shadow"] },
    boxShadowColor: {
      values: colorValues,
      transform: createColorMixTransform("--shadow-color"),
      shorthand: ["shadowColor"]
    },
    mixBlendMode: { shorthand: ["blendMode"] },
    backgroundBlendMode: { shorthand: ["bgBlendMode"] },
    opacity: { values: "opacity" },
    // filters
    filter: {
      transform(v) {
        if (v !== "auto") {
          return { filter: v };
        }
        return {
          filter: `var(--blur) var(--brightness) var(--contrast) var(--grayscale) var(--hue-rotate) var(--invert) var(--saturate) var(--sepia) var(--drop-shadow)`
        };
      }
    },
    blur: {
      values: "blurs",
      transform: (v) => ({ "--blur": wrap("blur", v) })
    },
    brightness: {
      transform: (v) => ({ "--brightness": wrap("brightness", v) })
    },
    contrast: {
      transform: (v) => ({ "--contrast": wrap("contrast", v) })
    },
    grayscale: {
      transform: (v) => ({ "--grayscale": wrap("grayscale", v) })
    },
    hueRotate: {
      transform: (v) => ({ "--hue-rotate": wrap("hue-rotate", deg(v)) })
    },
    invert: { transform: (v) => ({ "--invert": wrap("invert", v) }) },
    saturate: {
      transform: (v) => ({ "--saturate": wrap("saturate", v) })
    },
    sepia: { transform: (v) => ({ "--sepia": wrap("sepia", v) }) },
    dropShadow: {
      transform: (v) => ({ "--drop-shadow": wrap("drop-shadow", v) })
    },
    // backdrop filters
    backdropFilter: {
      transform(v) {
        if (v !== "auto") {
          return { backdropFilter: v };
        }
        return {
          backdropFilter: `var(--backdrop-blur) var(--backdrop-brightness) var(--backdrop-contrast) var(--backdrop-grayscale) var(--backdrop-hue-rotate) var(--backdrop-invert) var(--backdrop-opacity) var(--backdrop-saturate) var(--backdrop-sepia)`
        };
      }
    },
    backdropBlur: {
      values: "blurs",
      transform: (v) => ({ "--backdrop-blur": wrap("blur", v) })
    },
    backdropBrightness: {
      transform: (v) => ({
        "--backdrop-brightness": wrap("brightness", v)
      })
    },
    backdropContrast: {
      transform: (v) => ({ "--backdrop-contrast": wrap("contrast", v) })
    },
    backdropGrayscale: {
      transform: (v) => ({
        "--backdrop-grayscale": wrap("grayscale", v)
      })
    },
    backdropHueRotate: {
      transform: (v) => ({
        "--backdrop-hue-rotate": wrap("hue-rotate", deg(v))
      })
    },
    backdropInvert: {
      transform: (v) => ({ "--backdrop-invert": wrap("invert", v) })
    },
    backdropOpacity: {
      transform: (v) => ({ "--backdrop-opacity": wrap("opacity", v) })
    },
    backdropSaturate: {
      transform: (v) => ({ "--backdrop-saturate": wrap("saturate", v) })
    },
    backdropSepia: {
      transform: (v) => ({ "--backdrop-sepia": wrap("sepia", v) })
    },
    // flexbox
    flexBasis: { values: "sizes" },
    gap: { values: "spacing" },
    rowGap: { values: "spacing", shorthand: ["gapY"] },
    columnGap: { values: "spacing", shorthand: ["gapX"] },
    flexDirection: { shorthand: ["flexDir"] },
    // grid
    gridGap: { values: "spacing" },
    gridColumnGap: { values: "spacing" },
    gridRowGap: { values: "spacing" },
    // interactivity
    outlineColor: {
      values: colorValues,
      transform: createColorMixTransform("outlineColor")
    },
    focusRing: createFocusRing("&:is(:focus, [data-focus])"),
    focusVisibleRing: createFocusRing(
      "&:is(:focus-visible, [data-focus-visible])"
    ),
    focusRingColor: {
      values: colorValues,
      transform: createColorMixTransform("--focus-ring-color")
    },
    focusRingOffset: {
      values: "spacing",
      transform: (v) => ({ "--focus-ring-offset": v })
    },
    focusRingWidth: {
      values: "borderWidths",
      property: "outlineWidth",
      transform: (v) => ({ "--focus-ring-width": v })
    },
    focusRingStyle: {
      values: "borderStyles",
      property: "outlineStyle",
      transform: (v) => ({ "--focus-ring-style": v })
    },
    // layout
    aspectRatio: { values: "aspectRatios" },
    width: { values: "sizes", shorthand: ["w"] },
    inlineSize: { values: "sizes" },
    height: { values: "sizes", shorthand: ["h"] },
    blockSize: { values: "sizes" },
    boxSize: {
      values: "sizes",
      property: "width",
      transform: (v) => ({ width: v, height: v })
    },
    minWidth: { values: "sizes", shorthand: ["minW"] },
    minInlineSize: { values: "sizes" },
    minHeight: { values: "sizes", shorthand: ["minH"] },
    minBlockSize: { values: "sizes" },
    maxWidth: { values: "sizes", shorthand: ["maxW"] },
    maxInlineSize: { values: "sizes" },
    maxHeight: { values: "sizes", shorthand: ["maxH"] },
    maxBlockSize: { values: "sizes" },
    hideFrom: {
      values: "breakpoints",
      //@ts-ignore
      transform: (value, { raw, token: token2 }) => {
        const bp = token2.raw(`breakpoints.${raw}`);
        const media = bp ? `@breakpoint ${raw}` : `@media screen and (min-width: ${value})`;
        return {
          [media]: { display: "none" }
        };
      }
    },
    hideBelow: {
      values: "breakpoints",
      //@ts-ignore
      transform(value, { raw, token: token2 }) {
        const bp = token2.raw(`breakpoints.${raw}`);
        const media = bp ? `@breakpoint ${raw}Down` : `@media screen and (max-width: ${value})`;
        return {
          [media]: {
            display: "none"
          }
        };
      }
    },
    // scroll
    overscrollBehavior: { shorthand: ["overscroll"] },
    overscrollBehaviorX: { shorthand: ["overscrollX"] },
    overscrollBehaviorY: { shorthand: ["overscrollY"] },
    scrollbar: {
      values: ["visible", "hidden"],
      transform(v) {
        switch (v) {
          case "visible":
            return {
              msOverflowStyle: "auto",
              scrollbarWidth: "auto",
              "&::-webkit-scrollbar": { display: "block" }
            };
          case "hidden":
            return {
              msOverflowStyle: "none",
              scrollbarWidth: "none",
              "&::-webkit-scrollbar": { display: "none" }
            };
          default:
            return {};
        }
      }
    },
    scrollbarColor: {
      values: colorValues,
      transform: createColorMixTransform("scrollbarColor")
    },
    scrollbarGutter: { values: "spacing" },
    scrollbarWidth: { values: "sizes" },
    // scroll margin
    scrollMargin: { values: "spacing" },
    scrollMarginTop: { values: "spacing" },
    scrollMarginBottom: { values: "spacing" },
    scrollMarginLeft: { values: "spacing" },
    scrollMarginRight: { values: "spacing" },
    scrollMarginX: {
      values: "spacing",
      transform: (v) => ({ scrollMarginLeft: v, scrollMarginRight: v })
    },
    scrollMarginY: {
      values: "spacing",
      transform: (v) => ({ scrollMarginTop: v, scrollMarginBottom: v })
    },
    // scroll padding
    scrollPadding: { values: "spacing" },
    scrollPaddingTop: { values: "spacing" },
    scrollPaddingBottom: { values: "spacing" },
    scrollPaddingLeft: { values: "spacing" },
    scrollPaddingRight: { values: "spacing" },
    scrollPaddingInline: { values: "spacing", shorthand: ["scrollPaddingX"] },
    scrollPaddingBlock: { values: "spacing", shorthand: ["scrollPaddingY"] },
    // scroll snap
    scrollSnapType: {
      values: {
        none: "none",
        x: "x var(--scroll-snap-strictness)",
        y: "y var(--scroll-snap-strictness)",
        both: "both var(--scroll-snap-strictness)"
      }
    },
    scrollSnapStrictness: {
      values: ["mandatory", "proximity"],
      transform: (v) => ({ "--scroll-snap-strictness": v })
    },
    scrollSnapMargin: { values: "spacing" },
    scrollSnapMarginTop: { values: "spacing" },
    scrollSnapMarginBottom: { values: "spacing" },
    scrollSnapMarginLeft: { values: "spacing" },
    scrollSnapMarginRight: { values: "spacing" },
    // list
    listStylePosition: { shorthand: ["listStylePos"] },
    listStyleImage: { values: "assets", shorthand: ["listStyleImg"] },
    // position
    position: { shorthand: ["pos"] },
    zIndex: { values: "zIndex" },
    inset: { values: "spacing" },
    insetInline: { values: "spacing", shorthand: ["insetX"] },
    insetBlock: { values: "spacing", shorthand: ["insetY"] },
    top: { values: "spacing" },
    insetBlockStart: { values: "spacing" },
    bottom: { values: "spacing" },
    insetBlockEnd: { values: "spacing" },
    left: { values: "spacing" },
    right: { values: "spacing" },
    insetInlineStart: {
      values: "spacing",
      shorthand: ["insetStart"]
    },
    insetInlineEnd: {
      values: "spacing",
      shorthand: ["insetEnd"]
    },
    // shadow / ring
    ring: {
      transform(value) {
        return {
          "--ring-offset-shadow": `var(--ring-inset) 0 0 0 var(--ring-offset-width) var(--ring-offset-color)`,
          "--ring-shadow": `var(--ring-inset) 0 0 0 calc(var(--ring-width) + var(--ring-offset-width)) var(--ring-color)`,
          "--ring-width": value,
          boxShadow: "var(--ring-offset-shadow), var(--ring-shadow), var(--shadow, 0 0 #0000)"
        };
      }
    },
    ringColor: {
      values: colorValues,
      transform: createColorMixTransform("--ring-color")
    },
    ringOffset: {
      transform: (value) => ({ "--ring-offset-width": value })
    },
    ringOffsetColor: {
      values: colorValues,
      transform: createColorMixTransform("--ring-offset-color")
    },
    ringInset: {
      transform: (v) => ({ "--ring-inset": v })
    },
    // margin
    margin: { values: "spacing", shorthand: ["m"] },
    marginTop: { values: "spacing", shorthand: ["mt"] },
    marginBlockStart: { values: "spacing" },
    marginRight: { values: "spacing", shorthand: ["mr"] },
    marginBottom: { values: "spacing", shorthand: ["mb"] },
    marginBlockEnd: { values: "spacing" },
    marginLeft: { values: "spacing", shorthand: ["ml"] },
    marginInlineStart: { values: "spacing", shorthand: ["ms", "marginStart"] },
    marginInlineEnd: { values: "spacing", shorthand: ["me", "marginEnd"] },
    marginInline: { values: "spacing", shorthand: ["mx", "marginX"] },
    marginBlock: { values: "spacing", shorthand: ["my", "marginY"] },
    // padding
    padding: { values: "spacing", shorthand: ["p"] },
    paddingTop: { values: "spacing", shorthand: ["pt"] },
    paddingRight: { values: "spacing", shorthand: ["pr"] },
    paddingBottom: { values: "spacing", shorthand: ["pb"] },
    paddingBlockStart: { values: "spacing" },
    paddingBlockEnd: { values: "spacing" },
    paddingLeft: { values: "spacing", shorthand: ["pl"] },
    paddingInlineStart: {
      values: "spacing",
      shorthand: ["ps", "paddingStart"]
    },
    paddingInlineEnd: { values: "spacing", shorthand: ["pe", "paddingEnd"] },
    paddingInline: { values: "spacing", shorthand: ["px", "paddingX"] },
    paddingBlock: { values: "spacing", shorthand: ["py", "paddingY"] },
    // text decoration
    textDecoration: { shorthand: ["textDecor"] },
    textDecorationColor: {
      values: colorValues,
      transform: createColorMixTransform("textDecorationColor")
    },
    textShadow: { values: "shadows" },
    // transform
    transform: {
      transform: (value) => {
        let v = value;
        if (value === "auto") {
          v = `translateX(var(--translate-x, 0)) translateY(var(--translate-y, 0)) rotate(var(--rotate, 0)) scaleX(var(--scale-x, 1)) scaleY(var(--scale-y, 1)) skewX(var(--skew-x, 0)) skewY(var(--skew-y, 0))`;
        }
        if (value === "auto-gpu") {
          v = `translate3d(var(--translate-x, 0), var(--translate-y, 0), 0) rotate(var(--rotate, 0)) scaleX(var(--scale-x, 1)) scaleY(var(--scale-y, 1)) skewX(var(--skew-x, 0)) skewY(var(--skew-y, 0))`;
        }
        return { transform: v };
      }
    },
    skewX: { transform: (v) => ({ "--skew-x": deg(v) }) },
    skewY: { transform: (v) => ({ "--skew-y": deg(v) }) },
    scaleX: { transform: (v) => ({ "--scale-x": v }) },
    scaleY: { transform: (v) => ({ "--scale-y": v }) },
    scale: {
      transform(value) {
        if (value !== "auto") return { scale: value };
        return {
          scale: `var(--scale-x, 1) var(--scale-y, 1)`
        };
      }
    },
    spaceXReverse: {
      values: { type: "boolean" },
      transform(value) {
        return {
          "& > :not(style, [hidden]) ~ :not(style, [hidden])": {
            "--space-x-reverse": value ? "1" : void 0
          }
        };
      }
    },
    spaceX: {
      property: "marginInlineStart",
      values: "spacing",
      transform: (v) => ({
        "& > :not(style, [hidden]) ~ :not(style, [hidden])": {
          "--space-x-reverse": "0",
          marginInlineStart: `calc(${v} * calc(1 - var(--space-x-reverse)))`,
          marginInlineEnd: `calc(${v} * var(--space-x-reverse))`
        }
      })
    },
    spaceYReverse: {
      values: { type: "boolean" },
      transform(value) {
        return {
          "& > :not(style, [hidden]) ~ :not(style, [hidden])": {
            "--space-y-reverse": value ? "1" : void 0
          }
        };
      }
    },
    spaceY: {
      property: "marginTop",
      values: "spacing",
      transform: (v) => ({
        "& > :not(style, [hidden]) ~ :not(style, [hidden])": {
          "--space-y-reverse": "0",
          marginTop: `calc(${v} * calc(1 - var(--space-y-reverse)))`,
          marginBottom: `calc(${v} * var(--space-y-reverse))`
        }
      })
    },
    rotate: {
      transform(value) {
        if (value !== "auto") return { rotate: deg(value) };
        return {
          rotate: `var(--rotate-x, 0) var(--rotate-y, 0) var(--rotate-z, 0)`
        };
      }
    },
    rotateX: {
      transform(value) {
        return { "--rotate-x": deg(value) };
      }
    },
    rotateY: {
      transform(value) {
        return { "--rotate-y": deg(value) };
      }
    },
    // transform / translate
    translate: {
      transform(value) {
        if (value !== "auto") return { translate: value };
        return {
          translate: `var(--translate-x) var(--translate-y)`
        };
      }
    },
    translateX: {
      values: "spacing",
      transform: (v) => ({ "--translate-x": v })
    },
    translateY: {
      values: "spacing",
      transform: (v) => ({ "--translate-y": v })
    },
    // transition
    transition: {
      values: [
        "all",
        "common",
        "colors",
        "opacity",
        "position",
        "backgrounds",
        "size",
        "shadow",
        "transform"
      ],
      transform(value) {
        switch (value) {
          case "all":
            return createTransition("all");
          case "position":
            return createTransition(
              "left, right, top, bottom, inset-inline, inset-block"
            );
          case "colors":
            return createTransition(
              "color, background-color, border-color, text-decoration-color, fill, stroke"
            );
          case "opacity":
            return createTransition("opacity");
          case "shadow":
            return createTransition("box-shadow");
          case "transform":
            return createTransition("transform");
          case "size":
            return createTransition("width, height");
          case "backgrounds":
            return createTransition(
              "background, background-color, background-image, background-position"
            );
          case "common":
            return createTransition(
              "color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter"
            );
          default:
            return { transition: value };
        }
      }
    },
    transitionDuration: { values: "durations" },
    transitionProperty: {
      values: {
        common: "background-color, border-color, color, fill, stroke, opacity, box-shadow, translate, transform",
        colors: "background-color, border-color, color, fill, stroke",
        size: "width, height",
        position: "left, right, top, bottom, inset-inline, inset-block",
        background: "background, background-color, background-image, background-position"
      }
    },
    transitionTimingFunction: { values: "easings" },
    // animation
    animation: { values: "animations" },
    animationDuration: { values: "durations" },
    animationDelay: { values: "durations" },
    animationTimingFunction: { values: "easings" },
    // typography
    fontFamily: { values: "fonts" },
    fontSize: { values: "fontSizes" },
    fontWeight: { values: "fontWeights" },
    lineHeight: { values: "lineHeights" },
    letterSpacing: { values: "letterSpacings" },
    textIndent: { values: "spacing" },
    truncate: {
      values: { type: "boolean" },
      transform(value) {
        if (value === true) {
          return {
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap"
          };
        }
        return {};
      }
    },
    lineClamp: {
      transform(value) {
        if (value === "none") {
          return {
            WebkitLineClamp: "unset"
          };
        }
        return {
          overflow: "hidden",
          display: "-webkit-box",
          WebkitLineClamp: value,
          WebkitBoxOrient: "vertical",
          textWrap: "wrap"
        };
      }
    },
    // table
    borderSpacing: {
      values: (token2) => ({
        ...token2("spacing"),
        auto: "var(--border-spacing-x, 0) var(--border-spacing-y, 0)"
      })
    },
    borderSpacingX: {
      values: "spacing",
      transform(value) {
        return {
          "--border-spacing-x": value
        };
      }
    },
    borderSpacingY: {
      values: "spacing",
      transform(value) {
        return {
          "--border-spacing-y": value
        };
      }
    },
    // helpers
    srOnly: {
      values: { type: "boolean" },
      transform(value) {
        return srMapping[value] || {};
      }
    },
    debug: {
      values: { type: "boolean" },
      transform(value) {
        if (!value) return {};
        return {
          outline: "1px solid blue !important",
          "& > *": {
            outline: "1px solid red !important"
          }
        };
      }
    },
    caretColor: {
      values: colorValues,
      transform: createColorMixTransform("caretColor")
    },
    cursor: { values: "cursor" }
  }
});
const srMapping = {
  true: {
    position: "absolute",
    width: "1px",
    height: "1px",
    padding: "0",
    margin: "-1px",
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "nowrap",
    borderWidth: "0"
  },
  false: {
    position: "static",
    width: "auto",
    height: "auto",
    padding: "0",
    margin: "0",
    overflow: "visible",
    clip: "auto",
    whiteSpace: "normal"
  }
};
var userGeneratedStr = "";
var userGenerated = userGeneratedStr.split(",");
var cssPropertiesStr = "WebkitAppearance,WebkitBorderBefore,WebkitBorderBeforeColor,WebkitBorderBeforeStyle,WebkitBorderBeforeWidth,WebkitBoxReflect,WebkitLineClamp,WebkitMask,WebkitMaskAttachment,WebkitMaskClip,WebkitMaskComposite,WebkitMaskImage,WebkitMaskOrigin,WebkitMaskPosition,WebkitMaskPositionX,WebkitMaskPositionY,WebkitMaskRepeat,WebkitMaskRepeatX,WebkitMaskRepeatY,WebkitMaskSize,WebkitOverflowScrolling,WebkitTapHighlightColor,WebkitTextFillColor,WebkitTextStroke,WebkitTextStrokeColor,WebkitTextStrokeWidth,WebkitTouchCallout,WebkitUserModify,WebkitUserSelect,accentColor,alignContent,alignItems,alignSelf,alignTracks,all,anchorName,anchorScope,animation,animationComposition,animationDelay,animationDirection,animationDuration,animationFillMode,animationIterationCount,animationName,animationPlayState,animationRange,animationRangeEnd,animationRangeStart,animationTimeline,animationTimingFunction,appearance,aspectRatio,backdropFilter,backfaceVisibility,background,backgroundAttachment,backgroundBlendMode,backgroundClip,backgroundColor,backgroundImage,backgroundOrigin,backgroundPosition,backgroundPositionX,backgroundPositionY,backgroundRepeat,backgroundSize,blockSize,border,borderBlock,borderBlockColor,borderBlockEnd,borderBlockEndColor,borderBlockEndStyle,borderBlockEndWidth,borderBlockStart,borderBlockStartColor,borderBlockStartStyle,borderBlockStartWidth,borderBlockStyle,borderBlockWidth,borderBottom,borderBottomColor,borderBottomLeftRadius,borderBottomRightRadius,borderBottomStyle,borderBottomWidth,borderCollapse,borderColor,borderEndEndRadius,borderEndStartRadius,borderImage,borderImageOutset,borderImageRepeat,borderImageSlice,borderImageSource,borderImageWidth,borderInline,borderInlineColor,borderInlineEnd,borderInlineEndColor,borderInlineEndStyle,borderInlineEndWidth,borderInlineStart,borderInlineStartColor,borderInlineStartStyle,borderInlineStartWidth,borderInlineStyle,borderInlineWidth,borderLeft,borderLeftColor,borderLeftStyle,borderLeftWidth,borderRadius,borderRight,borderRightColor,borderRightStyle,borderRightWidth,borderSpacing,borderStartEndRadius,borderStartStartRadius,borderStyle,borderTop,borderTopColor,borderTopLeftRadius,borderTopRightRadius,borderTopStyle,borderTopWidth,borderWidth,bottom,boxAlign,boxDecorationBreak,boxDirection,boxFlex,boxFlexGroup,boxLines,boxOrdinalGroup,boxOrient,boxPack,boxShadow,boxSizing,breakAfter,breakBefore,breakInside,captionSide,caret,caretColor,caretShape,clear,clip,clipPath,clipRule,color,colorInterpolationFilters,colorScheme,columnCount,columnFill,columnGap,columnRule,columnRuleColor,columnRuleStyle,columnRuleWidth,columnSpan,columnWidth,columns,contain,containIntrinsicBlockSize,containIntrinsicHeight,containIntrinsicInlineSize,containIntrinsicSize,containIntrinsicWidth,container,containerName,containerType,content,contentVisibility,cornerShape,counterIncrement,counterReset,counterSet,cursor,cx,cy,d,direction,display,dominantBaseline,emptyCells,fieldSizing,fill,fillOpacity,fillRule,filter,flex,flexBasis,flexDirection,flexFlow,flexGrow,flexShrink,flexWrap,float,floodColor,floodOpacity,font,fontFamily,fontFeatureSettings,fontKerning,fontLanguageOverride,fontOpticalSizing,fontPalette,fontSize,fontSizeAdjust,fontSmooth,fontStretch,fontStyle,fontSynthesis,fontSynthesisPosition,fontSynthesisSmallCaps,fontSynthesisStyle,fontSynthesisWeight,fontVariant,fontVariantAlternates,fontVariantCaps,fontVariantEastAsian,fontVariantEmoji,fontVariantLigatures,fontVariantNumeric,fontVariantPosition,fontVariationSettings,fontWeight,forcedColorAdjust,gap,grid,gridArea,gridAutoColumns,gridAutoFlow,gridAutoRows,gridColumn,gridColumnEnd,gridColumnGap,gridColumnStart,gridGap,gridRow,gridRowEnd,gridRowGap,gridRowStart,gridTemplate,gridTemplateAreas,gridTemplateColumns,gridTemplateRows,hangingPunctuation,height,hyphenateCharacter,hyphenateLimitChars,hyphens,imageOrientation,imageRendering,imageResolution,imeMode,initialLetter,initialLetterAlign,inlineSize,inset,insetBlock,insetBlockEnd,insetBlockStart,insetInline,insetInlineEnd,insetInlineStart,interpolateSize,isolation,justifyContent,justifyItems,justifySelf,justifyTracks,left,letterSpacing,lightingColor,lineBreak,lineClamp,lineHeight,lineHeightStep,listStyle,listStyleImage,listStylePosition,listStyleType,margin,marginBlock,marginBlockEnd,marginBlockStart,marginBottom,marginInline,marginInlineEnd,marginInlineStart,marginLeft,marginRight,marginTop,marginTrim,marker,markerEnd,markerMid,markerStart,mask,maskBorder,maskBorderMode,maskBorderOutset,maskBorderRepeat,maskBorderSlice,maskBorderSource,maskBorderWidth,maskClip,maskComposite,maskImage,maskMode,maskOrigin,maskPosition,maskRepeat,maskSize,maskType,masonryAutoFlow,mathDepth,mathShift,mathStyle,maxBlockSize,maxHeight,maxInlineSize,maxLines,maxWidth,minBlockSize,minHeight,minInlineSize,minWidth,mixBlendMode,objectFit,objectPosition,offset,offsetAnchor,offsetDistance,offsetPath,offsetPosition,offsetRotate,opacity,order,orphans,outline,outlineColor,outlineOffset,outlineStyle,outlineWidth,overflow,overflowAnchor,overflowBlock,overflowClipBox,overflowClipMargin,overflowInline,overflowWrap,overflowX,overflowY,overlay,overscrollBehavior,overscrollBehaviorBlock,overscrollBehaviorInline,overscrollBehaviorX,overscrollBehaviorY,padding,paddingBlock,paddingBlockEnd,paddingBlockStart,paddingBottom,paddingInline,paddingInlineEnd,paddingInlineStart,paddingLeft,paddingRight,paddingTop,page,pageBreakAfter,pageBreakBefore,pageBreakInside,paintOrder,perspective,perspectiveOrigin,placeContent,placeItems,placeSelf,pointerEvents,position,positionAnchor,positionArea,positionTry,positionTryFallbacks,positionTryOrder,positionVisibility,printColorAdjust,quotes,r,resize,right,rotate,rowGap,rubyAlign,rubyMerge,rubyPosition,rx,ry,scale,scrollBehavior,scrollMargin,scrollMarginBlock,scrollMarginBlockEnd,scrollMarginBlockStart,scrollMarginBottom,scrollMarginInline,scrollMarginInlineEnd,scrollMarginInlineStart,scrollMarginLeft,scrollMarginRight,scrollMarginTop,scrollPadding,scrollPaddingBlock,scrollPaddingBlockEnd,scrollPaddingBlockStart,scrollPaddingBottom,scrollPaddingInline,scrollPaddingInlineEnd,scrollPaddingInlineStart,scrollPaddingLeft,scrollPaddingRight,scrollPaddingTop,scrollSnapAlign,scrollSnapCoordinate,scrollSnapDestination,scrollSnapPointsX,scrollSnapPointsY,scrollSnapStop,scrollSnapType,scrollSnapTypeX,scrollSnapTypeY,scrollTimeline,scrollTimelineAxis,scrollTimelineName,scrollbarColor,scrollbarGutter,scrollbarWidth,shapeImageThreshold,shapeMargin,shapeOutside,shapeRendering,stopColor,stopOpacity,stroke,strokeDasharray,strokeDashoffset,strokeLinecap,strokeLinejoin,strokeMiterlimit,strokeOpacity,strokeWidth,tabSize,tableLayout,textAlign,textAlignLast,textAnchor,textBox,textBoxEdge,textBoxTrim,textCombineUpright,textDecoration,textDecorationColor,textDecorationLine,textDecorationSkip,textDecorationSkipInk,textDecorationStyle,textDecorationThickness,textEmphasis,textEmphasisColor,textEmphasisPosition,textEmphasisStyle,textIndent,textJustify,textOrientation,textOverflow,textRendering,textShadow,textSizeAdjust,textSpacingTrim,textTransform,textUnderlineOffset,textUnderlinePosition,textWrap,textWrapMode,textWrapStyle,timelineScope,top,touchAction,transform,transformBox,transformOrigin,transformStyle,transition,transitionBehavior,transitionDelay,transitionDuration,transitionProperty,transitionTimingFunction,translate,unicodeBidi,userSelect,vectorEffect,verticalAlign,viewTimeline,viewTimelineAxis,viewTimelineInset,viewTimelineName,viewTransitionName,visibility,whiteSpace,whiteSpaceCollapse,widows,width,willChange,wordBreak,wordSpacing,wordWrap,writingMode,x,y,zIndex,zoom,alignmentBaseline,baselineShift,colorInterpolation,colorRendering,glyphOrientationVertical";
var allCssProperties = cssPropertiesStr.split(",").concat(userGenerated);
var properties = new Map(allCssProperties.map((prop) => [prop, true]));
function memo$1(fn) {
  const cache2 = /* @__PURE__ */ Object.create(null);
  return (arg) => {
    if (cache2[arg] === void 0) cache2[arg] = fn(arg);
    return cache2[arg];
  };
}
var cssPropertySelectorRegex = /&|@/;
var isCssProperty = /* @__PURE__ */ memo$1((prop) => {
  return properties.has(prop) || prop.startsWith("--") || cssPropertySelectorRegex.test(prop);
});
function mapEntries(obj, f) {
  const result = {};
  for (const key in obj) {
    const kv = f(key, obj[key]);
    result[kv[0]] = kv[1];
  }
  return result;
}
function flatten(values, stop2) {
  const result = {};
  walkObject(
    values,
    (token2, paths) => {
      if (token2) {
        result[paths.join(".")] = token2.value;
      }
    },
    { stop: stop2 }
  );
  return result;
}
var __defProp2 = Object.defineProperty;
var __defNormalProp2 = (obj, key, value) => key in obj ? __defProp2(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp2(obj, typeof key !== "symbol" ? key + "" : key, value);
function simpleHash(value) {
  if (value === null) return "null";
  if (value === void 0) return "undefined";
  const type = typeof value;
  if (type === "string") return `s:${value}`;
  if (type === "number") return `n:${value}`;
  if (type === "boolean") return `b:${value}`;
  if (type === "function") return `f:${value.name || "anonymous"}`;
  if (Array.isArray(value)) {
    return `a:[${value.map(simpleHash).join(",")}]`;
  }
  if (type === "object") {
    const keys = Object.keys(value).sort();
    return `o:{${keys.map((k) => `${k}:${simpleHash(value[k])}`).join(",")}}`;
  }
  return String(value);
}
class LRUCache {
  constructor(maxSize = 500) {
    __publicField(this, "cache", /* @__PURE__ */ new Map());
    __publicField(this, "maxSize");
    this.maxSize = maxSize;
  }
  get(key) {
    const value = this.cache.get(key);
    if (value !== void 0) {
      this.cache.delete(key);
      this.cache.set(key, value);
    }
    return value;
  }
  set(key, value) {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    } else if (this.cache.size >= this.maxSize) {
      const firstKey = this.cache.keys().next().value;
      if (firstKey !== void 0) {
        this.cache.delete(firstKey);
      }
    }
    this.cache.set(key, value);
  }
  clear() {
    this.cache.clear();
  }
}
const memo = (fn) => {
  const cache2 = new LRUCache();
  function get(...args) {
    const key = args.length === 1 ? simpleHash(args[0]) : args.map(simpleHash).join("|");
    let result = cache2.get(key);
    if (result === void 0) {
      result = fn.apply(this, args);
      cache2.set(key, result);
    }
    return result;
  }
  return get;
};
const BASE_FONT_SIZE = 16;
const UNIT_PX = "px";
const UNIT_EM = "em";
const UNIT_REM = "rem";
function getUnit(value = "") {
  const DIGIT_REGEX = new RegExp(String.raw`-?\d+(?:\.\d+|\d*)`);
  const UNIT_REGEX = new RegExp(`${UNIT_PX}|${UNIT_EM}|${UNIT_REM}`);
  const unit = value.match(
    new RegExp(`${DIGIT_REGEX.source}(${UNIT_REGEX.source})`)
  );
  return unit == null ? void 0 : unit[1];
}
function toPx(value = "") {
  if (typeof value === "number") {
    return `${value}px`;
  }
  const unit = getUnit(value);
  if (!unit) return value;
  if (unit === UNIT_PX) {
    return value;
  }
  if (unit === UNIT_EM || unit === UNIT_REM) {
    return `${parseFloat(value) * BASE_FONT_SIZE}${UNIT_PX}`;
  }
}
function toRem(value = "") {
  const unit = getUnit(value);
  if (!unit) return value;
  if (unit === UNIT_REM) {
    return value;
  }
  if (unit === UNIT_EM) {
    return `${parseFloat(value)}${UNIT_REM}`;
  }
  if (unit === UNIT_PX) {
    return `${parseFloat(value) / BASE_FONT_SIZE}${UNIT_REM}`;
  }
}
const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);
function createBreakpoints(breakpoints2) {
  const sorted = sort(breakpoints2);
  const values = Object.fromEntries(sorted);
  function get(name) {
    return values[name];
  }
  function only(name) {
    return build(get(name));
  }
  function getRanges() {
    const breakpoints22 = Object.keys(values);
    const permuations = getPermutations(breakpoints22);
    const results = breakpoints22.flatMap((name) => {
      const value = get(name);
      const down2 = [
        `${name}Down`,
        build({ max: adjust(value.min) })
      ];
      const up2 = [name, build({ min: value.min })];
      const _only = [`${name}Only`, only(name)];
      return [up2, _only, down2];
    }).filter(([, value]) => value !== "").concat(
      permuations.map(([min2, max2]) => {
        const minValue = get(min2);
        const maxValue2 = get(max2);
        return [
          `${min2}To${capitalize(max2)}`,
          build({ min: minValue.min, max: adjust(maxValue2.min) })
        ];
      })
    );
    return Object.fromEntries(results);
  }
  function toConditions() {
    const ranges = getRanges();
    return Object.fromEntries(Object.entries(ranges));
  }
  const conditions = toConditions();
  const getCondition = (key) => {
    return conditions[key];
  };
  function keys() {
    return uniq(["base", ...Object.keys(values)]);
  }
  function up(name) {
    return build({ min: get(name).min });
  }
  function down(name) {
    return build({ max: adjust(get(name).min) });
  }
  return {
    values: Object.values(values),
    only,
    keys,
    conditions,
    getCondition,
    up,
    down
  };
}
function adjust(value) {
  const computedMax = parseFloat(toPx(value) ?? "") - 0.04;
  return toRem(`${computedMax}px`);
}
function sort(breakpoints2) {
  const entries = Object.entries(breakpoints2).sort(([, minA], [, minB]) => {
    return parseInt(minA, 10) < parseInt(minB, 10) ? -1 : 1;
  });
  return entries.map(([name, min2], index, entries2) => {
    var _a2;
    let max2 = null;
    if (index <= entries2.length - 1) {
      max2 = (_a2 = entries2[index + 1]) == null ? void 0 : _a2[1];
    }
    if (max2 != null) {
      max2 = adjust(max2);
    }
    return [name, { name, min: toRem(min2), max: max2 }];
  });
}
function getPermutations(values) {
  const result = [];
  values.forEach((current, index) => {
    let idx = index;
    idx++;
    let next2 = values[idx];
    while (next2) {
      result.push([current, next2]);
      idx++;
      next2 = values[idx];
    }
  });
  return result;
}
function build({
  min: min2,
  max: max2
}) {
  if (min2 == null && max2 == null) return "";
  return [
    "@media screen",
    min2 && `(min-width: ${min2})`,
    max2 && `(max-width: ${max2})`
  ].filter(Boolean).join(" and ");
}
const SPECIAL_KEY_REGEX = /^@|&|&$/;
const createConditions = (options) => {
  const { breakpoints: breakpoints2, conditions: conds = {} } = options;
  const conditions = mapEntries(conds, (key, value) => [`_${key}`, value]);
  const values = Object.assign({}, conditions, breakpoints2.conditions);
  function keys() {
    return Object.keys(values);
  }
  function has(key) {
    return keys().includes(key) || SPECIAL_KEY_REGEX.test(key) || key.startsWith("_");
  }
  const sort2 = memo((paths) => {
    return paths.filter((v) => v !== "base").sort((a, b) => {
      const aa = has(a);
      const bb = has(b);
      if (aa && !bb) return 1;
      if (!aa && bb) return -1;
      return 0;
    });
  });
  function expandAtRule(key) {
    if (!key.startsWith("@breakpoint")) return key;
    return breakpoints2.getCondition(key.replace("@breakpoint ", ""));
  }
  function resolve(key) {
    return Reflect.get(values, key) || key;
  }
  return {
    keys,
    sort: sort2,
    has,
    resolve,
    breakpoints: breakpoints2.keys(),
    expandAtRule
  };
};
const EMPTY_OBJECT = Object.freeze(/* @__PURE__ */ Object.create(null));
const EMPTY_ARRAY = Object.freeze([]);
function createEmptyObject() {
  return /* @__PURE__ */ Object.create(null);
}
const createMediaQueryRegex = (dimension) => ({
  minMax: new RegExp(
    `(!?\\(\\s*min(-device-)?-${dimension})(.|
)+\\(\\s*max(-device)?-${dimension}`,
    "i"
  ),
  min: new RegExp(`\\(\\s*min(-device)?-${dimension}`, "i"),
  maxMin: new RegExp(
    `(!?\\(\\s*max(-device)?-${dimension})(.|
)+\\(\\s*min(-device)?-${dimension}`,
    "i"
  ),
  max: new RegExp(`\\(\\s*max(-device)?-${dimension}`, "i")
});
const widthRegex = createMediaQueryRegex("width");
const heightRegex = createMediaQueryRegex("height");
const createQueryTester = (regexSet) => ({
  isMin: _testQuery(regexSet.minMax, regexSet.maxMin, regexSet.min),
  isMax: _testQuery(regexSet.maxMin, regexSet.minMax, regexSet.max)
});
const { isMin: isMinWidth, isMax: isMaxWidth } = createQueryTester(widthRegex);
const { isMin: isMinHeight, isMax: isMaxHeight } = createQueryTester(heightRegex);
const isPrint = /print/i;
const isPrintOnly = /^print$/i;
const isLength = /(-?\d*\.?\d+)(ch|em|ex|px|rem)/;
const lengthExec = /(\d)/;
const maxValue = Number.MAX_VALUE;
const multipliers = { ch: 8.8984375, em: 16, rem: 16, ex: 8.296875, px: 1 };
function getQueryLength(query) {
  const length2 = isLength.exec(query) || (isMinWidth(query) || isMinHeight(query) ? lengthExec.exec(query) : null);
  if (!length2) return maxValue;
  if (length2[0] === "0") return 0;
  const number = parseFloat(length2[1]);
  const unit = length2[2];
  return number * (multipliers[unit] || 1);
}
function _testQuery(doubleTestTrue, doubleTestFalse, singleTest) {
  return (query) => doubleTestTrue.test(query) || !doubleTestFalse.test(query) && singleTest.test(query);
}
function _testIsPrint(a, b) {
  const isPrintA = isPrint.test(a), isPrintOnlyA = isPrintOnly.test(a);
  const isPrintB = isPrint.test(b), isPrintOnlyB = isPrintOnly.test(b);
  if (isPrintA && isPrintB) {
    if (!isPrintOnlyA && isPrintOnlyB) return 1;
    if (isPrintOnlyA && !isPrintOnlyB) return -1;
    return a.localeCompare(b);
  }
  return isPrintA ? 1 : isPrintB ? -1 : null;
}
const sortAtParams = memo((a, b) => {
  const testIsPrint = _testIsPrint(a, b);
  if (testIsPrint !== null) return testIsPrint;
  const minA = isMinWidth(a) || isMinHeight(a), maxA = isMaxWidth(a) || isMaxHeight(a);
  const minB = isMinWidth(b) || isMinHeight(b), maxB = isMaxWidth(b) || isMaxHeight(b);
  if (minA && maxB) return -1;
  if (maxA && minB) return 1;
  const lengthA = getQueryLength(a), lengthB = getQueryLength(b);
  if (lengthA === maxValue && lengthB === maxValue) return a.localeCompare(b);
  if (lengthA === maxValue) return 1;
  if (lengthB === maxValue) return -1;
  if (lengthA !== lengthB) {
    return lengthA > lengthB ? maxA ? -1 : 1 : maxA ? 1 : -1;
  }
  return a.localeCompare(b);
});
function sortQueries(queries) {
  return queries.sort(([a], [b]) => sortAtParams(a, b));
}
function sortAtRules(obj) {
  const mediaQueries = [];
  const containerQueries = [];
  const rest = {};
  for (const [key, value] of Object.entries(obj)) {
    if (key.startsWith("@media")) {
      mediaQueries.push([key, value]);
    } else if (key.startsWith("@container")) {
      containerQueries.push([key, value]);
    } else if (isObject$1(value)) {
      rest[key] = sortAtRules(value);
    } else {
      rest[key] = value;
    }
  }
  const sortedMediaQueries = sortQueries(mediaQueries);
  const sortedContainerQueries = sortQueries(containerQueries);
  return {
    ...rest,
    ...Object.fromEntries(sortedMediaQueries),
    ...Object.fromEntries(sortedContainerQueries)
  };
}
const importantRegex = /\s*!(important)?/i;
const isImportant = memo(
  (v) => isString$1(v) ? importantRegex.test(v) : false
);
const withoutImportant = memo(
  (v) => isString$1(v) ? v.replace(importantRegex, "").trim() : v
);
function createCssFn(context) {
  const { transform, conditions, normalize: normalize2 } = context;
  const mergeFn = mergeCss(context);
  return memo(function cssFn(...styleArgs) {
    const styles = mergeFn(...styleArgs);
    const normalized = normalize2(styles);
    const result = createEmptyObject();
    walkObject(normalized, (value, paths) => {
      if (value == null) return;
      const [prop, ...selectors] = conditions.sort(paths).map(conditions.resolve);
      const important = isImportant(value);
      if (important) {
        value = withoutImportant(value);
      }
      let transformed = transform(prop, value) ?? EMPTY_OBJECT;
      transformed = walkObject(
        transformed,
        (v) => isString$1(v) && important ? `${v} !important` : v,
        { getKey: (prop2) => conditions.expandAtRule(prop2) }
      );
      mergeByPath(result, selectors.flat(), transformed);
    });
    return sortAtRules(result);
  });
}
function mergeByPath(target, paths, value) {
  let acc = target;
  for (const path of paths) {
    if (!path) continue;
    if (!acc[path]) acc[path] = createEmptyObject();
    acc = acc[path];
  }
  mergeWith(acc, value);
}
function compactFn(...styles) {
  return styles.filter((style) => {
    if (!isObject$1(style)) return false;
    const compacted = compact$1(style);
    const keys = Object.keys(compacted);
    return keys.length > 0;
  });
}
function mergeCss(ctx) {
  function resolve(styles) {
    const comp = compactFn(...styles);
    if (comp.length === 1) return comp;
    return comp.map((style) => ctx.normalize(style));
  }
  return memo(function mergeFn(...styles) {
    return mergeWith({}, ...resolve(styles));
  });
}
const defaults = (conf) => ({
  base: EMPTY_OBJECT,
  variants: EMPTY_OBJECT,
  defaultVariants: EMPTY_OBJECT,
  compoundVariants: [],
  ...conf
});
function createRecipeFn(options) {
  const { css: css2, conditions, normalize: normalize2, layers } = options;
  function cva(config = {}) {
    const defaultsConfig = defaults(config);
    const { base, defaultVariants: defaultVariants2, compoundVariants } = defaultsConfig;
    const variants2 = mapEntries(defaultsConfig.variants, (key, obj) => [
      key,
      mapEntries(obj, (optionKey, styles) => [optionKey, normalize2(styles)])
    ]);
    const getVariantCss = createCssFn({
      conditions,
      normalize: normalize2,
      transform(prop, value) {
        var _a2;
        return (_a2 = variants2[prop]) == null ? void 0 : _a2[value];
      }
    });
    const resolve = (props = {}) => {
      const variantSelections = normalize2({
        ...defaultVariants2,
        ...compact$1(props)
      });
      let variantCss = { ...normalize2(base) };
      mergeWith(variantCss, getVariantCss(variantSelections));
      const compoundVariantCss = getCompoundVariantCss(
        compoundVariants,
        variantSelections
      );
      return layers.wrap("recipes", css2(variantCss, compoundVariantCss));
    };
    const variantKeys = Object.keys(variants2);
    const splitVariantProps = (props) => {
      const restProps = omit(props, ["recipe"]);
      const [recipeProps, localProps] = splitProps(restProps, variantKeys);
      const hasColorPalette = variantKeys.includes("colorPalette");
      const hasOrientation = variantKeys.includes("orientation");
      if (!hasColorPalette) {
        recipeProps.colorPalette = props.colorPalette || defaultVariants2.colorPalette;
      }
      if (hasOrientation) {
        localProps.orientation = props.orientation;
      }
      return [recipeProps, localProps];
    };
    const variantMap = mapEntries(variants2, (key, value) => [
      key,
      Object.keys(value)
    ]);
    const cvaFn = (props) => css2(resolve(props));
    return Object.assign(cvaFn, {
      className: config.className,
      __cva__: true,
      variantMap,
      variantKeys,
      raw: resolve,
      config,
      splitVariantProps,
      merge(other) {
        return cva(mergeCva(options)(this, other));
      }
    });
  }
  function getCompoundVariantCss(cvs, vm) {
    let result = EMPTY_OBJECT;
    cvs.forEach((cv) => {
      const isMatching = Object.entries(cv).every(([key, value]) => {
        if (key === "css") return true;
        const values = Array.isArray(value) ? value : [value];
        return values.some((value2) => vm[key] === value2);
      });
      if (isMatching) {
        result = css2(result, cv.css);
      }
    });
    return result;
  }
  return cva;
}
function mergeCva(opts) {
  const { css: css2 } = opts;
  return function mergeCva2(cvaA, cvaB) {
    const override = defaults(cvaB.config);
    const variantKeys = uniq(cvaA.variantKeys, Object.keys(cvaB.variants));
    const base = css2(cvaA.base, override.base);
    const variants2 = Object.fromEntries(
      variantKeys.map((key) => [
        key,
        css2(cvaA.config.variants[key], override.variants[key])
      ])
    );
    const defaultVariants2 = mergeWith(
      cvaA.config.defaultVariants,
      override.defaultVariants
    );
    const compoundVariants = [
      ...cvaA.compoundVariants,
      ...override.compoundVariants
    ];
    const className = cx(cvaA.className, cvaB.className);
    return {
      className,
      base,
      variants: variants2,
      defaultVariants: defaultVariants2,
      compoundVariants
    };
  };
}
const defaultLayers = {
  reset: "reset",
  base: "base",
  tokens: "tokens",
  recipes: "recipes"
};
const layerOrder = {
  reset: 0,
  base: 1,
  tokens: 2,
  recipes: 3
};
function createLayers(config) {
  const layers = config.layers ?? defaultLayers;
  const values = Object.values(layers);
  const names = values.sort((a, b) => layerOrder[a] - layerOrder[b]);
  return {
    names,
    atRule: `@layer ${names.join(", ")};`,
    wrap(layer, styles) {
      if (config.disableLayers) return styles;
      const params = layers[layer];
      return { [`@layer ${params}`]: styles };
    }
  };
}
function createNormalizeFn(context) {
  const { utility, normalize: normalize2 } = context;
  const { hasShorthand, resolveShorthand } = utility;
  return function(styles) {
    return walkObject(styles, normalize2, {
      stop: (value) => Array.isArray(value),
      getKey: hasShorthand ? resolveShorthand : void 0
    });
  };
}
function createPreflight(options) {
  const { preflight } = options;
  if (!preflight) return {};
  const { scope = "", level = "parent" } = isObject$1(preflight) ? preflight : {};
  let selector = "";
  if (scope && level === "parent") {
    selector = `${scope} `;
  } else if (scope && level === "element") {
    selector = `&${scope}`;
  }
  const scoped = {
    "*": {
      margin: "0px",
      padding: "0px",
      font: "inherit",
      wordWrap: "break-word",
      WebkitTapHighlightColor: "transparent"
    },
    "*, *::before, *::after, *::backdrop": {
      boxSizing: "border-box",
      borderWidth: "0px",
      borderStyle: "solid",
      borderColor: "var(--global-color-border, currentColor)"
    },
    hr: {
      height: "0px",
      color: "inherit",
      borderTopWidth: "1px"
    },
    body: {
      minHeight: "100dvh",
      position: "relative"
    },
    img: {
      borderStyle: "none"
    },
    "img, svg, video, canvas, audio, iframe, embed, object": {
      display: "block",
      verticalAlign: "middle"
    },
    iframe: { border: "none" },
    "img, video": { maxWidth: "100%", height: "auto" },
    "p, h1, h2, h3, h4, h5, h6": { overflowWrap: "break-word" },
    "ol, ul": { listStyle: "none" },
    "code, kbd, pre, samp": { fontSize: "1em" },
    "button, [type='button'], [type='reset'], [type='submit']": {
      WebkitAppearance: "button",
      backgroundColor: "transparent",
      backgroundImage: "none"
    },
    "button, input, optgroup, select, textarea": { color: "inherit" },
    "button, select": { textTransform: "none" },
    table: {
      textIndent: "0px",
      borderColor: "inherit",
      borderCollapse: "collapse"
    },
    "*::placeholder": {
      opacity: "unset",
      color: "#9ca3af",
      userSelect: "none"
    },
    textarea: {
      resize: "vertical"
    },
    summary: {
      display: "list-item"
    },
    small: {
      fontSize: "80%"
    },
    "sub, sup": {
      fontSize: "75%",
      lineHeight: 0,
      position: "relative",
      verticalAlign: "baseline"
    },
    sub: {
      bottom: "-0.25em"
    },
    sup: {
      top: "-0.5em"
    },
    dialog: {
      padding: "0px"
    },
    a: {
      color: "inherit",
      textDecoration: "inherit"
    },
    "abbr:where([title])": {
      textDecoration: "underline dotted"
    },
    "b, strong": {
      fontWeight: "bolder"
    },
    "code, kbd, samp, pre": {
      fontSize: "1em",
      "--font-mono-fallback": "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New'",
      fontFamily: "var(--global-font-mono, var(--font-mono-fallback))"
    },
    'input[type="text"], input[type="email"], input[type="search"], input[type="password"]': {
      WebkitAppearance: "none",
      MozAppearance: "none"
    },
    "input[type='search']": {
      WebkitAppearance: "textfield",
      outlineOffset: "-2px"
    },
    "::-webkit-search-decoration, ::-webkit-search-cancel-button": {
      WebkitAppearance: "none"
    },
    "::-webkit-file-upload-button": {
      WebkitAppearance: "button",
      font: "inherit"
    },
    'input[type="number"]::-webkit-inner-spin-button, input[type="number"]::-webkit-outer-spin-button': {
      height: "auto"
    },
    "input[type='number']": {
      MozAppearance: "textfield"
    },
    ":-moz-ui-invalid": {
      boxShadow: "none"
    },
    ":-moz-focusring": {
      outline: "auto"
    },
    "[hidden]:where(:not([hidden='until-found']))": {
      display: "none !important"
    }
  };
  const preflightCss = {
    [scope || "html"]: {
      lineHeight: 1.5,
      "--font-fallback": "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji'",
      WebkitTextSizeAdjust: "100%",
      WebkitFontSmoothing: "antialiased",
      MozOsxFontSmoothing: "grayscale",
      textRendering: "optimizeLegibility",
      touchAction: "manipulation",
      MozTabSize: "4",
      tabSize: "4",
      fontFamily: "var(--global-font-body, var(--font-fallback))"
    }
  };
  if (level === "element") {
    const modified = Object.entries(scoped).reduce((acc, [k, v]) => {
      acc[k] = { [selector]: v };
      return acc;
    }, {});
    Object.assign(preflightCss, modified);
  } else if (selector) {
    preflightCss[selector] = scoped;
  } else {
    Object.assign(preflightCss, scoped);
  }
  return preflightCss;
}
function createSerializeFn(options) {
  const { conditions, isValidProperty } = options;
  return function serialize2(styles) {
    return walkObject(styles, (value) => value, {
      getKey: (prop, value) => {
        if (!isObject$1(value)) return prop;
        if (!conditions.has(prop) && !isValidProperty(prop)) {
          return parseSelectors(prop).map((s) => {
            const selector = s.startsWith("&") ? s.slice(1) : s;
            return isTopLevelSelector(selector) ? `${selector} &` : `&${selector}`;
          }).join(", ");
        }
        return prop;
      }
    });
  };
}
function isTopLevelSelector(s) {
  const lower = s.toLowerCase();
  return lower.startsWith(":host-context") || lower.startsWith(":host") || lower.startsWith("::slotted");
}
function parseSelectors(selector) {
  const result = [];
  let parenCount = 0;
  let currentSelector = "";
  let inEscape = false;
  for (let i = 0; i < selector.length; i++) {
    const char2 = selector[i];
    if (char2 === "\\" && !inEscape) {
      inEscape = true;
      currentSelector += char2;
      continue;
    }
    if (inEscape) {
      inEscape = false;
      currentSelector += char2;
      continue;
    }
    if (char2 === "(") {
      parenCount++;
    } else if (char2 === ")") {
      parenCount--;
    }
    if (char2 === "," && parenCount === 0) {
      result.push(currentSelector.trim());
      currentSelector = "";
    } else {
      currentSelector += char2;
    }
  }
  if (currentSelector) {
    result.push(currentSelector.trim());
  }
  return result;
}
const getSlotRecipes = (config = EMPTY_OBJECT) => {
  const init = (slot) => {
    var _a2;
    return {
      base: ((_a2 = config.base) == null ? void 0 : _a2[slot]) ?? EMPTY_OBJECT,
      variants: createEmptyObject(),
      defaultVariants: config.defaultVariants ?? EMPTY_OBJECT,
      compoundVariants: config.compoundVariants ? getSlotCompoundVariant(config.compoundVariants, slot) : EMPTY_ARRAY
    };
  };
  const slots = config.slots ?? [];
  const entries = slots.map((slot) => [slot, init(slot)]);
  for (const [variantsKey, variantsSpec] of Object.entries(
    config.variants ?? {}
  )) {
    for (const [variantKey, variantSpec] of Object.entries(
      variantsSpec
    )) {
      entries.forEach(([slot, slotRecipe]) => {
        var _a2;
        (_a2 = slotRecipe.variants)[variantsKey] ?? (_a2[variantsKey] = {});
        slotRecipe.variants[variantsKey][variantKey] = variantSpec[slot] ?? EMPTY_OBJECT;
      });
    }
  }
  return Object.fromEntries(entries);
};
const getSlotCompoundVariant = (compoundVariants, slotName) => compoundVariants.filter((compoundVariant) => compoundVariant.css[slotName]).map((compoundVariant) => ({
  ...compoundVariant,
  css: compoundVariant.css[slotName]
}));
function createSlotRecipeFn(options) {
  const { cva } = options;
  return function sva(config = EMPTY_OBJECT) {
    const slots = Object.entries(getSlotRecipes(config)).map(
      ([slot, slotCva]) => [slot, cva(slotCva)]
    );
    function svaFn(props) {
      const result = slots.map(([slot, cvaFn]) => [slot, cvaFn(props)]);
      return Object.fromEntries(result);
    }
    const variants2 = config.variants ?? EMPTY_OBJECT;
    const variantKeys = Object.keys(variants2);
    function splitVariantProps(props) {
      var _a2;
      const restProps = omit(props, ["recipe"]);
      const [recipeProps, localProps] = splitProps(restProps, variantKeys);
      const hasColorPalette = variantKeys.includes("colorPalette");
      const hasOrientation = variantKeys.includes("orientation");
      if (!hasColorPalette) {
        recipeProps.colorPalette = props.colorPalette || ((_a2 = config.defaultVariants) == null ? void 0 : _a2.colorPalette);
      }
      if (hasOrientation) {
        localProps.orientation = props.orientation;
      }
      return [recipeProps, localProps];
    }
    const variantMap = mapEntries(variants2, (key, value) => [
      key,
      Object.keys(value)
    ]);
    let classNameMap = {};
    if (config.className) {
      classNameMap = Object.fromEntries(
        config.slots.map((slot) => [
          slot,
          `${config.className}__${slot}`
        ])
      );
    }
    return Object.assign(svaFn, {
      variantMap,
      variantKeys,
      splitVariantProps,
      classNameMap
    });
  };
}
const createProps = () => (props) => Array.from(new Set(props));
const rcssescape = /([\0-\x1f\x7f]|^-?\d)|^-$|^-|[^\x80-\uFFFF\w-]/g;
const fcssescape = function(ch, asCodePoint) {
  if (!asCodePoint) return "\\" + ch;
  if (ch === "\0") return "�";
  if (ch === "-" && ch.length === 1) return "\\-";
  return ch.slice(0, -1) + "\\" + ch.charCodeAt(ch.length - 1).toString(16);
};
const esc = (sel) => {
  return (sel + "").replace(rcssescape, fcssescape);
};
const expandTokenReferences = (str, resolve) => {
  let expanded = "";
  let index = 0;
  let state2 = "char";
  let tokenPath = "";
  let fallback2 = "";
  const currentStates = [];
  while (index < str.length) {
    const char2 = str[index];
    if (char2 === "{") {
      const endIndex = str.indexOf("}", index);
      if (endIndex === -1) {
        break;
      }
      const path = str.slice(index + 1, endIndex);
      const resolved = resolve(path);
      expanded += resolved ?? path;
      index = endIndex + 1;
      continue;
    }
    if (state2 === "token") {
      if (char2 === ",") {
        if (str[index] === "") {
          index++;
        }
        state2 = "fallback";
        currentStates.push(state2);
        const resolved = resolve(tokenPath);
        if (resolved == null ? void 0 : resolved.endsWith(")")) {
          expanded += resolved.slice(0, -1);
        }
        tokenPath = "";
        fallback2 = "";
        continue;
      }
    }
    if (state2 === "fallback") {
      const nextFallback = fallback2 + char2;
      if (nextFallback === ", var(") {
        const innerEndIndex = cssVarParser(str.slice(index + 1));
        const endIndex = innerEndIndex + index + 1;
        const cssVar2 = str.slice(index + 1, endIndex);
        if (endIndex === -1) {
          break;
        }
        expanded += ", var(" + cssVar2 + ")";
        index = endIndex + 1;
        state2 = currentStates.pop() ?? state2;
        fallback2 = "";
        continue;
      }
    }
    if (state2 === "token" || state2 === "fallback") {
      index++;
      if (char2 === ")") {
        state2 = currentStates.pop() ?? state2 ?? "char";
        fallback2 += char2;
        const resolved = tokenPath ? resolve(tokenPath) ?? esc(tokenPath) : tokenPath;
        if (fallback2) {
          fallback2 = fallback2.slice(1).trim();
          if (!fallback2.startsWith("token(") && fallback2.endsWith(")")) {
            fallback2 = fallback2.slice(0, -1);
          }
          if (fallback2.includes("token(")) {
            const parsed = expandTokenReferences(fallback2, resolve);
            if (parsed) {
              fallback2 = parsed.slice(0, -1);
            }
          } else if (fallback2) {
            const resolvedFallback = resolve(fallback2);
            if (resolvedFallback) {
              fallback2 = resolvedFallback;
            }
          }
        }
        const lastChar = expanded.at(-1);
        if (fallback2) {
          if (lastChar == null ? void 0 : lastChar.trim()) {
            expanded += resolved.slice(0, -1) + (", " + fallback2 + ")");
          } else {
            expanded += fallback2;
          }
        } else {
          expanded += resolved || ")";
        }
        tokenPath = "";
        fallback2 = "";
        state2 = "char";
        continue;
      }
      if (state2 === "token") {
        tokenPath += char2;
      }
      if (state2 === "fallback") {
        fallback2 += char2;
      }
      continue;
    }
    const tokenIndex = str.indexOf("token(", index);
    if (tokenIndex !== -1) {
      const innerTokenIndex = tokenIndex + "token(".length;
      expanded += str.slice(index, tokenIndex);
      index = innerTokenIndex;
      state2 = "token";
      currentStates.push(state2);
      continue;
    }
    expanded += char2;
    index++;
  }
  return expanded;
};
const cssVarParser = (str) => {
  let index = 0;
  const openedParenthesises = ["("];
  while (index < str.length) {
    const char2 = str[index];
    if (char2 === "(") {
      openedParenthesises.push(char2);
    } else if (char2 === ")") {
      openedParenthesises.pop();
      if (openedParenthesises.length === 0) {
        return index;
      }
    }
    index++;
  }
  return index;
};
function mapToJson(map) {
  const obj = {};
  map.forEach((value, key) => {
    if (value instanceof Map) {
      obj[key] = Object.fromEntries(value);
    } else {
      obj[key] = value;
    }
  });
  return obj;
}
const REFERENCE_REGEX = /({([^}]*)})/g;
const CURLY_REGEX = /[{}]/g;
const TOKEN_PATH_REGEX = /\w+\.\w+/;
const getReferences = (value) => {
  if (!isString$1(value)) return [];
  const matches = value.match(REFERENCE_REGEX);
  if (!matches) return [];
  return matches.map((match2) => match2.replace(CURLY_REGEX, "").trim());
};
const hasReference = (value) => REFERENCE_REGEX.test(value);
function expandReferences(token2) {
  var _a2, _b2, _c2;
  if (!((_a2 = token2.extensions) == null ? void 0 : _a2.references)) {
    return ((_c2 = (_b2 = token2.extensions) == null ? void 0 : _b2.cssVar) == null ? void 0 : _c2.ref) ?? token2.value;
  }
  const references = token2.extensions.references ?? {};
  let valueStr = token2.value;
  const keys = Object.keys(references);
  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];
    const referenceToken = references[key];
    if (referenceToken.extensions.conditions) {
      continue;
    }
    const value = expandReferences(referenceToken);
    valueStr = valueStr.replace(`{${key}}`, value);
  }
  token2.value = valueStr;
  delete token2.extensions.references;
  return token2.value;
}
const CALC_REGEX = /calc/g;
function resolveReference(operand) {
  if (isObject$1(operand) && operand.reference) {
    return operand.reference;
  }
  return String(operand);
}
const toExpression = (operator, ...operands) => operands.map(resolveReference).join(` ${operator} `).replace(CALC_REGEX, "");
const add = (...operands) => `calc(${toExpression("+", ...operands)})`;
const subtract = (...operands) => `calc(${toExpression("-", ...operands)})`;
const multiply = (...operands) => `calc(${toExpression("*", ...operands)})`;
const divide = (...operands) => `calc(${toExpression("/", ...operands)})`;
const negate = (x) => {
  const value = resolveReference(x);
  if (value != null && !Number.isNaN(parseFloat(value))) {
    return String(value).startsWith("-") ? String(value).slice(1) : `-${value}`;
  }
  return multiply(value, -1);
};
const calc = Object.assign(
  (x) => ({
    add: (...operands) => calc(add(x, ...operands)),
    subtract: (...operands) => calc(subtract(x, ...operands)),
    multiply: (...operands) => calc(multiply(x, ...operands)),
    divide: (...operands) => calc(divide(x, ...operands)),
    negate: () => calc(negate(x)),
    toString: () => x.toString()
  }),
  {
    add,
    subtract,
    multiply,
    divide,
    negate
  }
);
const addNegativeTokens = {
  enforce: "pre",
  transform(dictionary) {
    const { prefix: prefix2, allTokens, formatCssVar, formatTokenName, registerToken } = dictionary;
    const tokens2 = allTokens.filter(
      ({ extensions }) => extensions.category === "spacing"
    );
    tokens2.forEach((token2) => {
      const originalPath = token2.path.slice();
      const originalVar = formatCssVar(originalPath, prefix2);
      if (isString$1(token2.value) && token2.value === "0rem") {
        return;
      }
      const newPath = [...token2.path];
      const lastPath = newPath[newPath.length - 1];
      if (lastPath != null) {
        newPath[newPath.length - 1] = `-${lastPath}`;
      }
      const nextToken = {
        ...token2,
        value: calc.negate(originalVar.ref),
        name: formatTokenName(newPath),
        path: newPath,
        extensions: {
          ...token2.extensions,
          negative: true,
          prop: `-${token2.extensions.prop}`,
          originalPath
        }
      };
      registerToken(nextToken);
    });
  }
};
const units = /* @__PURE__ */ new Set([
  "spacing",
  "sizes",
  "borderWidths",
  "fontSizes",
  "radii"
]);
const addPixelUnit = {
  enforce: "post",
  transform(dictionary) {
    const tokens2 = dictionary.allTokens.filter((token2) => {
      return units.has(token2.extensions.category) && !token2.extensions.negative;
    });
    tokens2.forEach((token2) => {
      Object.assign(token2.extensions, {
        pixelValue: toPx(token2.value)
      });
    });
  }
};
const addVirtualPalette = {
  enforce: "post",
  transform(dictionary) {
    const { allTokens, registerToken, formatTokenName } = dictionary;
    const tokens2 = allTokens.filter(
      ({ extensions }) => extensions.category === "colors"
    );
    const keys = /* @__PURE__ */ new Map();
    const colorPalettes = /* @__PURE__ */ new Map();
    tokens2.forEach((token2) => {
      const { colorPalette } = token2.extensions;
      if (!colorPalette) return;
      colorPalette.keys.forEach((keyPath) => {
        keys.set(formatTokenName(keyPath), keyPath);
      });
      colorPalette.roots.forEach((colorPaletteRoot) => {
        var _a2;
        const name = formatTokenName(colorPaletteRoot);
        const colorPaletteList = colorPalettes.get(name) || [];
        colorPaletteList.push(token2);
        colorPalettes.set(name, colorPaletteList);
        if (token2.extensions.default && colorPaletteRoot.length === 1) {
          const keyPath = (_a2 = colorPalette.keys[0]) == null ? void 0 : _a2.filter(Boolean);
          if (!keyPath.length) return;
          const path = colorPaletteRoot.concat(keyPath);
          keys.set(formatTokenName(path), []);
        }
      });
    });
    keys.forEach((segments) => {
      const path = ["colors", "colorPalette", ...segments].filter(Boolean);
      const name = formatTokenName(path);
      const prop = formatTokenName(path.slice(1));
      const token2 = {
        name,
        value: name,
        originalValue: name,
        path,
        extensions: {
          condition: "base",
          originalPath: path,
          category: "colors",
          prop,
          virtual: true
        }
      };
      registerToken(token2, "pre");
    });
  }
};
const removeEmptyTokens = {
  enforce: "post",
  transform(dictionary) {
    dictionary.allTokens = dictionary.allTokens.filter(
      (token2) => token2.value !== ""
    );
  }
};
const tokenMiddlewares = [
  addNegativeTokens,
  addVirtualPalette,
  addPixelUnit,
  removeEmptyTokens
];
const addCssVariables = {
  type: "extensions",
  enforce: "pre",
  name: "tokens/css-var",
  transform(token2, dictionary) {
    const { prefix: prefix2, formatCssVar } = dictionary;
    const { negative, originalPath } = token2.extensions;
    const path = negative ? originalPath : token2.path;
    return {
      cssVar: formatCssVar(path.filter(Boolean), prefix2)
    };
  }
};
const addConditionalCssVariables = {
  enforce: "post",
  type: "value",
  name: "tokens/conditionals",
  transform(token2, dictionary) {
    const { prefix: prefix2, formatCssVar } = dictionary;
    const refs = getReferences(token2.value);
    if (!refs.length) return token2.value;
    refs.forEach((ref) => {
      const variable = formatCssVar(ref.split("."), prefix2);
      token2.value = token2.value.replace(`{${variable.ref}}`, variable);
    });
    return token2.value;
  }
};
const addColorPalette = {
  type: "extensions",
  enforce: "pre",
  name: "tokens/colors/colorPalette",
  match(token2) {
    return token2.extensions.category === "colors" && !token2.extensions.virtual;
  },
  transform(token2, dict) {
    let path = token2.path.slice();
    path.pop();
    path.shift();
    if (path.length === 0) {
      const newPath = [...token2.path];
      newPath.shift();
      path = newPath;
    }
    if (path.length === 0) {
      return {};
    }
    const roots = path.reduce((acc, _, i, arr) => {
      const next2 = arr.slice(0, i + 1);
      acc.push(next2);
      return acc;
    }, []);
    const root = path[0];
    const value = dict.formatTokenName(path);
    const keys = token2.path.slice(token2.path.indexOf(root) + 1).reduce((acc, _, i, arr) => {
      acc.push(arr.slice(i));
      return acc;
    }, []);
    if (keys.length === 0) {
      keys.push([""]);
    }
    return {
      colorPalette: { value, roots, keys }
    };
  }
};
const tokenTransforms = [
  addCssVariables,
  addConditionalCssVariables,
  addColorPalette
];
const isToken = (value) => {
  return isObject$1(value) && Object.prototype.hasOwnProperty.call(value, "value");
};
function expandBreakpoints(breakpoints2) {
  if (!breakpoints2) return { breakpoints: {}, sizes: {} };
  return {
    breakpoints: mapObject(breakpoints2, (value) => ({ value })),
    sizes: mapEntries(breakpoints2, (key, value) => [
      `breakpoint-${key}`,
      { value }
    ])
  };
}
function createTokenDictionary(options) {
  const {
    prefix: prefix2 = "",
    tokens: tokens2 = {},
    semanticTokens: semanticTokens2 = {},
    breakpoints: breakpoints2 = {}
  } = options;
  const formatTokenName = (path) => path.join(".");
  const formatCssVar = (path, prefix22) => cssVar(path.join("-"), { prefix: prefix22 });
  const allTokens = [];
  const tokenNameMap = /* @__PURE__ */ new Map();
  const conditionMap = /* @__PURE__ */ new Map();
  const cssVarMap = /* @__PURE__ */ new Map();
  const colorPaletteMap = /* @__PURE__ */ new Map();
  const flatMap = /* @__PURE__ */ new Map();
  const byCategory = /* @__PURE__ */ new Map();
  const categoryMap = /* @__PURE__ */ new Map();
  const transforms = /* @__PURE__ */ new Map();
  const middlewares = [];
  function registerToken(token2, phase) {
    allTokens.push(token2);
    tokenNameMap.set(token2.name, token2);
    if (phase) {
      transforms.forEach((fn) => {
        if (fn.enforce === phase) transformToken(fn, token2);
      });
    }
  }
  const breakpointTokens = expandBreakpoints(breakpoints2);
  const computedTokens = compact$1({
    ...tokens2,
    breakpoints: breakpointTokens.breakpoints,
    sizes: {
      ...tokens2.sizes,
      ...breakpointTokens.sizes
    }
  });
  function registerTokens() {
    walkObject(
      computedTokens,
      (entry, path) => {
        const isDefault = path.includes("DEFAULT");
        path = filterDefault(path);
        const category = path[0];
        const name = formatTokenName(path);
        const t = isString$1(entry) ? { value: entry } : entry;
        const token2 = {
          value: t.value,
          originalValue: t.value,
          name,
          path,
          extensions: {
            condition: "base",
            originalPath: path,
            category,
            prop: formatTokenName(path.slice(1))
          }
        };
        if (isDefault) {
          token2.extensions.default = true;
        }
        registerToken(token2);
      },
      { stop: isToken }
    );
    walkObject(
      semanticTokens2,
      (entry, path) => {
        const isDefault = path.includes("DEFAULT");
        path = filterBaseCondition(filterDefault(path));
        const category = path[0];
        const name = formatTokenName(path);
        const t = isString$1(entry.value) ? { value: { base: entry.value } } : entry;
        const token2 = {
          value: t.value.base || "",
          originalValue: t.value.base || "",
          name,
          path,
          extensions: {
            originalPath: path,
            category,
            conditions: t.value,
            condition: "base",
            prop: formatTokenName(path.slice(1))
          }
        };
        if (isDefault) {
          token2.extensions.default = true;
        }
        registerToken(token2);
      },
      { stop: isToken }
    );
  }
  function getByName(name) {
    return tokenNameMap.get(name);
  }
  function buildConditionMap(token2) {
    const { condition } = token2.extensions;
    if (!condition) return;
    if (!conditionMap.has(condition)) {
      conditionMap.set(condition, /* @__PURE__ */ new Set());
    }
    conditionMap.get(condition).add(token2);
  }
  function buildCategoryMap(token2) {
    const { category, prop } = token2.extensions;
    if (!category) return;
    if (!categoryMap.has(category)) {
      categoryMap.set(category, /* @__PURE__ */ new Map());
    }
    categoryMap.get(category).set(prop, token2);
  }
  function buildCssVars(token2) {
    const { condition, negative, virtual, cssVar: cssVar2 } = token2.extensions;
    if (negative || virtual || !condition || !cssVar2) return;
    if (!cssVarMap.has(condition)) {
      cssVarMap.set(condition, /* @__PURE__ */ new Map());
    }
    cssVarMap.get(condition).set(cssVar2.var, token2.value);
  }
  function buildFlatMap(token2) {
    const { category, prop, cssVar: cssVar2, negative } = token2.extensions;
    if (!category) return;
    if (!byCategory.has(category)) {
      byCategory.set(category, /* @__PURE__ */ new Map());
    }
    const value = negative ? token2.extensions.conditions ? token2.originalValue : token2.value : cssVar2.ref;
    byCategory.get(category).set(prop, value);
    flatMap.set([category, prop].join("."), value);
  }
  function buildColorPalette(token2) {
    const { colorPalette, virtual, default: isDefault } = token2.extensions;
    if (!colorPalette || virtual) return;
    colorPalette.roots.forEach((root) => {
      var _a2;
      const name = formatTokenName(root);
      if (!colorPaletteMap.has(name)) {
        colorPaletteMap.set(name, /* @__PURE__ */ new Map());
      }
      const virtualPath = replaceRootWithColorPalette(
        [...token2.path],
        [...root]
      );
      const virtualName = formatTokenName(virtualPath);
      const virtualToken = getByName(virtualName);
      if (!virtualToken || !virtualToken.extensions.cssVar) return;
      const { var: virtualVar } = virtualToken.extensions.cssVar;
      colorPaletteMap.get(name).set(virtualVar, token2.extensions.cssVar.ref);
      if (isDefault && root.length === 1) {
        const colorPaletteName = formatTokenName(["colors", "colorPalette"]);
        const colorPaletteToken = getByName(colorPaletteName);
        if (!colorPaletteToken) return;
        const name2 = formatTokenName(token2.path);
        const virtualToken2 = getByName(name2);
        if (!virtualToken2) return;
        const keyPath = (_a2 = colorPalette.keys[0]) == null ? void 0 : _a2.filter(Boolean);
        if (!keyPath.length) return;
        const computedName = formatTokenName(root.concat(keyPath));
        if (!colorPaletteMap.has(computedName)) {
          colorPaletteMap.set(computedName, /* @__PURE__ */ new Map());
        }
        colorPaletteMap.get(computedName).set(
          colorPaletteToken.extensions.cssVar.var,
          virtualToken2.extensions.cssVar.ref
        );
      }
    });
  }
  let byCategoryJson = {};
  function setupViews() {
    allTokens.forEach((token2) => {
      buildConditionMap(token2);
      buildCategoryMap(token2);
      buildCssVars(token2);
      buildFlatMap(token2);
      buildColorPalette(token2);
    });
    byCategoryJson = mapToJson(byCategory);
  }
  const colorMix2 = (value, tokenFn) => {
    var _a2;
    if (!value || typeof value !== "string") return { invalid: true, value };
    const [colorPath, rawOpacity] = value.split("/");
    if (!colorPath || !rawOpacity) {
      return { invalid: true, value: colorPath };
    }
    const colorToken = tokenFn(colorPath);
    const opacityToken = (_a2 = getByName(`opacity.${rawOpacity}`)) == null ? void 0 : _a2.value;
    if (!opacityToken && isNaN(Number(rawOpacity))) {
      return { invalid: true, value: colorPath };
    }
    const percent = opacityToken ? Number(opacityToken) * 100 + "%" : `${rawOpacity}%`;
    const color = colorToken ?? colorPath;
    return {
      invalid: false,
      color,
      value: `color-mix(in srgb, ${color} ${percent}, transparent)`
    };
  };
  const getVar = memo((value, fallback2) => {
    return flatMap.get(value) ?? fallback2;
  });
  const getCategoryValues = memo((category) => {
    return byCategoryJson[category] || null;
  });
  const expandReferenceInValue = memo((value) => {
    return expandTokenReferences(value, (path) => {
      if (!path) return;
      if (path.includes("/")) {
        const mix = colorMix2(path, (v) => getVar(v));
        if (mix.invalid) {
          throw new Error("Invalid color mix at " + path + ": " + mix.value);
        }
        return mix.value;
      }
      const resolved = getVar(path);
      if (resolved) return resolved;
      return TOKEN_PATH_REGEX.test(path) ? esc(path) : path;
    });
  });
  const dictionary = {
    prefix: prefix2,
    allTokens,
    tokenMap: tokenNameMap,
    registerToken,
    getByName,
    formatTokenName,
    formatCssVar,
    flatMap,
    cssVarMap,
    categoryMap,
    colorPaletteMap,
    getVar,
    getCategoryValues,
    expandReferenceInValue
  };
  function registerTransform(...fns) {
    fns.forEach((fn) => {
      transforms.set(fn.name, fn);
    });
  }
  function registerMiddleware(...fns) {
    middlewares.push(...fns);
  }
  function transformToken(transform, token2) {
    if (token2.extensions.references) return;
    if (isFunction$1(transform.match) && !transform.match(token2)) return;
    const fn = (v) => transform.transform(v, dictionary);
    const transformed = fn(token2);
    switch (true) {
      case transform.type === "extensions":
        Object.assign(token2.extensions, transformed);
        break;
      case transform.type === "value":
        token2.value = transformed;
        break;
      default:
        token2[transform.type] = transformed;
        break;
    }
  }
  function applyMiddlewares(enforce) {
    middlewares.forEach((middleware2) => {
      if (middleware2.enforce === enforce) {
        middleware2.transform(dictionary);
      }
    });
  }
  function applyTransforms(enforce) {
    transforms.forEach((transform) => {
      if (transform.enforce === enforce) {
        allTokens.forEach((token2) => {
          transformToken(transform, token2);
        });
      }
    });
  }
  function addConditionalTokens() {
    allTokens.forEach((token2) => {
      const tokens22 = getConditionalTokens(token2);
      if (!tokens22 || tokens22.length === 0) return;
      tokens22.forEach((token22) => {
        registerToken(token22);
      });
    });
  }
  function getTokenReferences(value) {
    const refs = getReferences(value);
    const result = [];
    for (let i = 0; i < refs.length; i++) {
      const token2 = getByName(refs[i]);
      if (token2) {
        result.push(token2);
      }
    }
    return result;
  }
  function addReferences() {
    allTokens.forEach((token2) => {
      if (!hasReference(token2.value)) return;
      const references = getTokenReferences(token2.value);
      token2.extensions.references = references.reduce((acc, ref) => {
        acc[ref.name] = ref;
        return acc;
      }, {});
    });
  }
  function expandTokenReferences$1() {
    allTokens.forEach((token2) => {
      expandReferences(token2);
    });
  }
  function build2() {
    applyMiddlewares("pre");
    applyTransforms("pre");
    addConditionalTokens();
    addReferences();
    expandTokenReferences$1();
    applyMiddlewares("post");
    applyTransforms("post");
    setupViews();
  }
  registerTokens();
  registerTransform(...tokenTransforms);
  registerMiddleware(...tokenMiddlewares);
  build2();
  return dictionary;
}
function filterDefault(path) {
  if (path[0] === "DEFAULT") return path;
  return path.filter((item) => item !== "DEFAULT");
}
function filterBaseCondition(path) {
  return path.filter((item) => item !== "base");
}
function getConditionalTokens(token2) {
  if (!token2.extensions.conditions) return;
  const { conditions } = token2.extensions;
  const tokens2 = [];
  walkObject(conditions, (value, path) => {
    const nextPath = filterBaseCondition(path);
    if (!nextPath.length) return;
    const nextToken = {
      ...token2,
      value,
      extensions: {
        ...token2.extensions,
        condition: nextPath.join(":")
      }
    };
    tokens2.push(nextToken);
  });
  return tokens2;
}
function replaceRootWithColorPalette(path, roots) {
  const startIndex = path.findIndex(
    (_, index) => roots.every(
      (rootElement, rootIndex) => path[index + rootIndex] === rootElement
    )
  );
  if (startIndex === -1) {
    return path;
  }
  path.splice(startIndex, roots.length);
  path.splice(startIndex, 0, "colorPalette");
  return path;
}
createProps()([
  "aspectRatios",
  "zIndex",
  "opacity",
  "colors",
  "fonts",
  "fontSizes",
  "fontWeights",
  "lineHeights",
  "letterSpacings",
  "sizes",
  "shadows",
  "spacing",
  "radii",
  "cursor",
  "borders",
  "borderWidths",
  "borderStyles",
  "durations",
  "easings",
  "animations",
  "blurs",
  "gradients",
  "breakpoints",
  "assets"
]);
function normalize(config) {
  return config;
}
function normalizeConfig$1(config) {
  return mapEntries(config, (property, propertyConfig) => [
    property,
    normalize(propertyConfig)
  ]);
}
function createUtility(options) {
  const configs = normalizeConfig$1(options.config);
  const tokens2 = options.tokens;
  const shorthands = /* @__PURE__ */ new Map();
  const propValues = /* @__PURE__ */ new Map();
  function register(property, config) {
    configs[property] = normalize(config);
    assignProperty(property, config);
  }
  const assignProperty = (property, config) => {
    const values = getPropertyValues(config);
    if (!values) return;
    propValues.set(property, values);
    assignPropertyType(property, config);
  };
  const assignProperties = () => {
    for (const [prop, config] of Object.entries(configs)) {
      if (!config) continue;
      assignProperty(prop, config);
    }
  };
  const assignShorthands = () => {
    for (const [property, config] of Object.entries(configs)) {
      const { shorthand } = config ?? {};
      if (!shorthand) continue;
      const values = Array.isArray(shorthand) ? shorthand : [shorthand];
      values.forEach((name) => shorthands.set(name, property));
    }
  };
  const assignColorPaletteProperty = () => {
    const values = mapToJson(tokens2.colorPaletteMap);
    register("colorPalette", {
      values: Object.keys(values),
      transform: memo((value) => values[value])
    });
  };
  const propTypes = /* @__PURE__ */ new Map();
  const assignPropertyType = (property, config) => {
    if (!config) return;
    const values = getPropertyValues(config, (key) => `type:Tokens["${key}"]`);
    if (typeof values === "object" && values.type) {
      propTypes.set(property, /* @__PURE__ */ new Set([`type:${values.type}`]));
      return;
    }
    if (values) {
      const keys2 = new Set(Object.keys(values));
      propTypes.set(property, keys2);
    }
    const set = propTypes.get(property) ?? /* @__PURE__ */ new Set();
    if (config.property) {
      propTypes.set(property, set.add(`CssProperties["${config.property}"]`));
    }
  };
  const assignPropertyTypes = () => {
    for (const [property, propertyConfig] of Object.entries(configs)) {
      if (!propertyConfig) continue;
      assignPropertyType(property, propertyConfig);
    }
  };
  const addPropertyType = (property, type) => {
    const set = propTypes.get(property) ?? /* @__PURE__ */ new Set();
    propTypes.set(property, /* @__PURE__ */ new Set([...set, ...type]));
  };
  const getTypes = () => {
    const map = /* @__PURE__ */ new Map();
    for (const [prop, values] of propTypes.entries()) {
      if (values.size === 0) {
        map.set(prop, ["string"]);
        continue;
      }
      const typeValues = Array.from(values).map((key) => {
        if (key.startsWith("CssProperties")) return key;
        if (key.startsWith("type:")) return key.replace("type:", "");
        return JSON.stringify(key);
      });
      map.set(prop, typeValues);
    }
    return map;
  };
  const getPropertyValues = (config, resolveFn) => {
    const { values } = config;
    const fn = (key) => {
      const value = resolveFn == null ? void 0 : resolveFn(key);
      return value ? { [value]: value } : void 0;
    };
    if (isString$1(values)) {
      return (fn == null ? void 0 : fn(values)) ?? tokens2.getCategoryValues(values) ?? EMPTY_OBJECT;
    }
    if (Array.isArray(values)) {
      const result = {};
      for (let i = 0; i < values.length; i++) {
        result[values[i]] = values[i];
      }
      return result;
    }
    if (isFunction$1(values)) {
      return values(resolveFn ? fn : tokens2.getCategoryValues);
    }
    return values;
  };
  const defaultTransform = memo((prop, value) => {
    return {
      [prop]: prop.startsWith("--") ? tokens2.getVar(value, value) : value
    };
  });
  const tokenFn = Object.assign(tokens2.getVar, {
    raw: (path) => tokens2.getByName(path)
  });
  const transform = memo((prop, raw) => {
    var _a2;
    const key = resolveShorthand(prop);
    if (isString$1(raw) && !raw.includes("_EMO_")) {
      raw = tokens2.expandReferenceInValue(raw);
    }
    const config = configs[key];
    if (!config) {
      return defaultTransform(key, raw);
    }
    const value = (_a2 = propValues.get(key)) == null ? void 0 : _a2[raw];
    if (!config.transform) {
      return defaultTransform(prop, value ?? raw);
    }
    const _colorMix = (value2) => colorMix(value2, tokenFn);
    return config.transform(value ?? raw, {
      raw,
      token: tokenFn,
      utils: { colorMix: _colorMix }
    });
  });
  function build2() {
    assignShorthands();
    assignColorPaletteProperty();
    assignProperties();
    assignPropertyTypes();
  }
  build2();
  const hasShorthand = shorthands.size > 0;
  const resolveShorthand = memo((prop) => {
    return shorthands.get(prop) ?? prop;
  });
  const keys = () => {
    return [...Array.from(shorthands.keys()), ...Object.keys(configs)];
  };
  const instance = {
    keys,
    hasShorthand,
    transform,
    shorthands,
    resolveShorthand,
    register,
    getTypes,
    addPropertyType
  };
  return instance;
}
function createSystem(...configs) {
  const config = mergeConfigs(...configs);
  const {
    theme = {},
    utilities = {},
    globalCss: globalCss2 = {},
    cssVarsRoot: cssVarsRoot2 = ":where(:root, :host)",
    cssVarsPrefix: cssVarsPrefix2 = "chakra",
    preflight
  } = config;
  const layers = createLayers(config);
  const tokens2 = createTokenDictionary({
    breakpoints: theme.breakpoints,
    tokens: theme.tokens,
    semanticTokens: theme.semanticTokens,
    prefix: cssVarsPrefix2
  });
  const breakpoints2 = createBreakpoints(theme.breakpoints ?? EMPTY_OBJECT);
  const conditions = createConditions({
    conditions: config.conditions ?? EMPTY_OBJECT,
    breakpoints: breakpoints2
  });
  const utility = createUtility({
    config: utilities,
    tokens: tokens2
  });
  function assignComposition() {
    const { textStyles: textStyles2, layerStyles: layerStyles2, animationStyles: animationStyles2 } = theme;
    const compositions = compact$1({
      textStyle: textStyles2,
      layerStyle: layerStyles2,
      animationStyle: animationStyles2
    });
    for (const [key, values] of Object.entries(compositions)) {
      const flatValues = flatten(values ?? EMPTY_OBJECT, stop);
      utility.register(key, {
        values: Object.keys(flatValues),
        transform(value) {
          return css2(flatValues[value]);
        }
      });
    }
  }
  assignComposition();
  utility.addPropertyType(
    "animationName",
    Object.keys(theme.keyframes ?? EMPTY_OBJECT)
  );
  const properties2 = /* @__PURE__ */ new Set(["css", ...utility.keys(), ...conditions.keys()]);
  const isValidProperty = memo(
    (prop) => properties2.has(prop) || isCssProperty(prop)
  );
  const normalizeValue = (value) => {
    if (Array.isArray(value)) {
      const result = createEmptyObject();
      for (let index = 0; index < value.length; index++) {
        const current = value[index];
        if (current != null) {
          const key = conditions.breakpoints[index];
          result[key] = current;
        }
      }
      return result;
    }
    return value;
  };
  const normalizeFn = createNormalizeFn({
    utility,
    normalize: normalizeValue
  });
  const serialize2 = createSerializeFn({
    conditions,
    isValidProperty
  });
  const css2 = createCssFn({
    transform: utility.transform,
    conditions,
    normalize: normalizeFn
  });
  const cva = createRecipeFn({
    css: css2,
    conditions,
    normalize: normalizeFn,
    layers
  });
  const sva = createSlotRecipeFn({ cva });
  function getTokenCss() {
    const result = {};
    for (const [key, values] of tokens2.cssVarMap.entries()) {
      const varsObj = Object.fromEntries(values);
      if (Object.keys(varsObj).length === 0) continue;
      const selector = key === "base" ? cssVarsRoot2 : conditions.resolve(key);
      const isAtRule = selector.startsWith("@");
      const cssObject = css2(
        serialize2({
          [selector]: isAtRule ? { [cssVarsRoot2]: varsObj } : varsObj
        })
      );
      mergeWith(result, cssObject);
    }
    return layers.wrap("tokens", result);
  }
  function getGlobalCss() {
    const keyframes2 = mapEntries(
      theme.keyframes ?? EMPTY_OBJECT,
      (key, value) => [`@keyframes ${key}`, value]
    );
    const result = Object.assign({}, keyframes2, css2(serialize2(globalCss2)));
    return layers.wrap("base", result);
  }
  function splitCssProps(props) {
    return splitProps(props, isValidProperty);
  }
  function getPreflightCss() {
    const result = createPreflight({ preflight });
    return layers.wrap("reset", result);
  }
  const tokenMap = getTokenMap(tokens2);
  const tokenFn = (path, fallback2) => {
    var _a2;
    return ((_a2 = tokenMap.get(path)) == null ? void 0 : _a2.value) || fallback2;
  };
  tokenFn.var = (path, fallback2) => {
    var _a2;
    return ((_a2 = tokenMap.get(path)) == null ? void 0 : _a2.variable) || fallback2;
  };
  function getRecipe(key, fallback2) {
    var _a2;
    return ((_a2 = theme.recipes) == null ? void 0 : _a2[key]) ?? fallback2;
  }
  function getSlotRecipe(key, fallback2) {
    var _a2;
    return ((_a2 = theme.slotRecipes) == null ? void 0 : _a2[key]) ?? fallback2;
  }
  function isRecipe(key) {
    return Object.hasOwnProperty.call(theme.recipes ?? EMPTY_OBJECT, key);
  }
  function isSlotRecipe(key) {
    return Object.hasOwnProperty.call(theme.slotRecipes ?? EMPTY_OBJECT, key);
  }
  function hasRecipe(key) {
    return isRecipe(key) || isSlotRecipe(key);
  }
  const _global = [getPreflightCss(), getGlobalCss(), getTokenCss()];
  const query = {
    layerStyles: compositionQuery(theme.layerStyles ?? EMPTY_OBJECT),
    textStyles: compositionQuery(theme.textStyles ?? EMPTY_OBJECT),
    animationStyles: compositionQuery(theme.animationStyles ?? EMPTY_OBJECT),
    tokens: semanticTokenQuery(
      tokens2,
      Object.keys(theme.tokens ?? EMPTY_OBJECT),
      (value, key) => !value.extensions.conditions && !key.includes("colorPalette")
    ),
    semanticTokens: semanticTokenQuery(
      tokens2,
      Object.keys(theme.semanticTokens ?? EMPTY_OBJECT),
      (value) => !!value.extensions.conditions
    ),
    keyframes: basicQuery(theme.keyframes ?? EMPTY_OBJECT),
    breakpoints: basicQuery(theme.breakpoints ?? EMPTY_OBJECT)
  };
  return {
    $$chakra: true,
    _config: config,
    _global,
    breakpoints: breakpoints2,
    tokens: tokens2,
    conditions,
    utility,
    token: tokenFn,
    properties: properties2,
    layers,
    isValidProperty,
    splitCssProps,
    normalizeValue,
    getTokenCss,
    getGlobalCss,
    getPreflightCss,
    css: css2,
    cva,
    sva,
    getRecipe,
    getSlotRecipe,
    hasRecipe,
    isRecipe,
    isSlotRecipe,
    query
  };
}
function getTokenMap(tokens2) {
  const map = /* @__PURE__ */ new Map();
  tokens2.allTokens.forEach((token2) => {
    const { cssVar: cssVar2, virtual, conditions } = token2.extensions;
    const value = !!conditions || virtual ? cssVar2.ref : token2.value;
    map.set(token2.name, { value, variable: cssVar2.ref });
  });
  return map;
}
const stop = (v) => isObject$1(v) && "value" in v;
const compositionQuery = (dict) => ({
  list() {
    return Object.keys(flatten(dict, stop));
  },
  search(query) {
    return this.list().filter((style) => style.includes(query));
  }
});
const semanticTokenQuery = (tokens2, categoryKeys, predicate) => ({
  categoryKeys,
  list(category) {
    const map = tokens2.categoryMap.get(category);
    const entries = map ? [...map.entries()] : [];
    const result = [];
    for (let i = 0; i < entries.length; i++) {
      const [key, value] = entries[i];
      if (predicate(value, key)) {
        result.push(key);
      }
    }
    return result;
  },
  search(category, query) {
    return this.list(category).filter((style) => style.includes(query));
  }
});
const basicQuery = (dict) => ({
  list() {
    return Object.keys(dict);
  },
  search(query) {
    return this.list().filter((style) => style.includes(query));
  }
});
const breakpoints = {
  sm: "480px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px"
};
const empty = "var(--chakra-empty,/*!*/ /*!*/)";
const globalCss = defineGlobalStyles({
  "*": {
    fontFeatureSettings: '"cv11"',
    "--ring-inset": empty,
    "--ring-offset-width": "0px",
    "--ring-offset-color": "#fff",
    "--ring-color": "rgba(66, 153, 225, 0.6)",
    "--ring-offset-shadow": "0 0 #0000",
    "--ring-shadow": "0 0 #0000",
    ...Object.fromEntries(
      [
        "brightness",
        "contrast",
        "grayscale",
        "hue-rotate",
        "invert",
        "saturate",
        "sepia",
        "drop-shadow"
      ].map((prop) => [`--${prop}`, empty])
    ),
    ...Object.fromEntries(
      [
        "blur",
        "brightness",
        "contrast",
        "grayscale",
        "hue-rotate",
        "invert",
        "opacity",
        "saturate",
        "sepia"
      ].map((prop) => [`--backdrop-${prop}`, empty])
    ),
    "--global-font-mono": "fonts.mono",
    "--global-font-body": "fonts.body",
    "--global-color-border": "colors.border"
  },
  html: {
    color: "fg",
    bg: "bg",
    lineHeight: "1.5",
    colorPalette: "gray"
  },
  "*::placeholder, *[data-placeholder]": {
    color: "fg.muted/80"
  },
  "*::selection": {
    bg: "colorPalette.emphasized/80"
  }
});
const layerStyles = defineLayerStyles({
  // fill: some background color + color combination
  "fill.muted": {
    value: {
      background: "colorPalette.muted",
      color: "colorPalette.fg"
    }
  },
  "fill.subtle": {
    value: {
      background: "colorPalette.subtle",
      color: "colorPalette.fg"
    }
  },
  "fill.surface": {
    value: {
      background: "colorPalette.subtle",
      color: "colorPalette.fg",
      boxShadow: "0 0 0px 1px var(--shadow-color)",
      boxShadowColor: "colorPalette.muted"
    }
  },
  "fill.solid": {
    value: {
      background: "colorPalette.solid",
      color: "colorPalette.contrast"
    }
  },
  // outline: some border color + color combination
  "outline.subtle": {
    value: {
      color: "colorPalette.fg",
      boxShadow: "inset 0 0 0px 1px var(--shadow-color)",
      boxShadowColor: "colorPalette.subtle"
    }
  },
  "outline.solid": {
    value: {
      borderWidth: "1px",
      borderColor: "colorPalette.solid",
      color: "colorPalette.fg"
    }
  },
  // indicator: floating border color or left/bottom border
  "indicator.bottom": {
    value: {
      position: "relative",
      "--indicator-color-fallback": "colors.colorPalette.solid",
      _before: {
        content: `""`,
        position: "absolute",
        bottom: "var(--indicator-offset-y, 0)",
        insetInline: "var(--indicator-offset-x, 0)",
        height: "var(--indicator-thickness, 2px)",
        background: "var(--indicator-color, var(--indicator-color-fallback))"
      }
    }
  },
  "indicator.top": {
    value: {
      position: "relative",
      "--indicator-color-fallback": "colors.colorPalette.solid",
      _before: {
        content: `""`,
        position: "absolute",
        top: "var(--indicator-offset-y, 0)",
        insetInline: "var(--indicator-offset-x, 0)",
        height: "var(--indicator-thickness, 2px)",
        background: "var(--indicator-color, var(--indicator-color-fallback))"
      }
    }
  },
  "indicator.start": {
    value: {
      position: "relative",
      "--indicator-color-fallback": "colors.colorPalette.solid",
      _before: {
        content: `""`,
        position: "absolute",
        insetInlineStart: "var(--indicator-offset-x, 0)",
        insetBlock: "var(--indicator-offset-y, 0)",
        width: "var(--indicator-thickness, 2px)",
        background: "var(--indicator-color, var(--indicator-color-fallback))"
      }
    }
  },
  "indicator.end": {
    value: {
      position: "relative",
      "--indicator-color-fallback": "colors.colorPalette.solid",
      _before: {
        content: `""`,
        position: "absolute",
        insetInlineEnd: "var(--indicator-offset-x, 0)",
        insetBlock: "var(--indicator-offset-y, 0)",
        width: "var(--indicator-thickness, 2px)",
        background: "var(--indicator-color, var(--indicator-color-fallback))"
      }
    }
  },
  disabled: {
    value: {
      opacity: "0.5",
      cursor: "not-allowed"
    }
  },
  none: {
    value: {}
  }
});
const animationStyles = defineAnimationStyles({
  "slide-fade-in": {
    value: {
      transformOrigin: "var(--transform-origin)",
      "&[data-placement^=top]": {
        animationName: "slide-from-bottom, fade-in"
      },
      "&[data-placement^=bottom]": {
        animationName: "slide-from-top, fade-in"
      },
      "&[data-placement^=left]": {
        animationName: "slide-from-right, fade-in"
      },
      "&[data-placement^=right]": {
        animationName: "slide-from-left, fade-in"
      }
    }
  },
  "slide-fade-out": {
    value: {
      transformOrigin: "var(--transform-origin)",
      "&[data-placement^=top]": {
        animationName: "slide-to-bottom, fade-out"
      },
      "&[data-placement^=bottom]": {
        animationName: "slide-to-top, fade-out"
      },
      "&[data-placement^=left]": {
        animationName: "slide-to-right, fade-out"
      },
      "&[data-placement^=right]": {
        animationName: "slide-to-left, fade-out"
      }
    }
  },
  "scale-fade-in": {
    value: {
      transformOrigin: "var(--transform-origin)",
      animationName: "scale-in, fade-in"
    }
  },
  "scale-fade-out": {
    value: {
      transformOrigin: "var(--transform-origin)",
      animationName: "scale-out, fade-out"
    }
  }
});
const badgeRecipe = defineRecipe({
  className: "chakra-badge",
  base: {
    display: "inline-flex",
    alignItems: "center",
    borderRadius: "l2",
    gap: "1",
    fontWeight: "medium",
    fontVariantNumeric: "tabular-nums",
    whiteSpace: "nowrap",
    userSelect: "none"
  },
  variants: {
    variant: {
      solid: {
        bg: "colorPalette.solid",
        color: "colorPalette.contrast"
      },
      subtle: {
        bg: "colorPalette.subtle",
        color: "colorPalette.fg"
      },
      outline: {
        color: "colorPalette.fg",
        "--outline-shadow-legacy": "colors.colorPalette.muted",
        "--outline-shadow": "colors.colorPalette.border",
        shadow: "inset 0 0 0px 1px var(--shadow-color)",
        shadowColor: "var(--outline-shadow, var(--outline-shadow-legacy))"
      },
      surface: {
        bg: "colorPalette.subtle",
        color: "colorPalette.fg",
        shadow: "inset 0 0 0px 1px var(--shadow-color)",
        shadowColor: "colorPalette.muted"
      },
      plain: {
        color: "colorPalette.fg"
      }
    },
    size: {
      xs: {
        textStyle: "2xs",
        px: "1",
        minH: "4"
      },
      sm: {
        textStyle: "xs",
        px: "1.5",
        minH: "5"
      },
      md: {
        textStyle: "sm",
        px: "2",
        minH: "6"
      },
      lg: {
        textStyle: "sm",
        px: "2.5",
        minH: "7"
      }
    }
  },
  defaultVariants: {
    variant: "subtle",
    size: "sm"
  }
});
const buttonRecipe = defineRecipe({
  className: "chakra-button",
  base: {
    display: "inline-flex",
    appearance: "none",
    alignItems: "center",
    justifyContent: "center",
    userSelect: "none",
    position: "relative",
    borderRadius: "l2",
    whiteSpace: "nowrap",
    verticalAlign: "middle",
    borderWidth: "1px",
    borderColor: "transparent",
    cursor: "button",
    flexShrink: "0",
    outline: "0",
    lineHeight: "1.2",
    isolation: "isolate",
    fontWeight: "medium",
    transitionProperty: "common",
    transitionDuration: "moderate",
    focusVisibleRing: "outside",
    _disabled: {
      layerStyle: "disabled"
    },
    _icon: {
      flexShrink: "0"
    }
  },
  variants: {
    size: {
      "2xs": {
        h: "6",
        minW: "6",
        textStyle: "xs",
        px: "2",
        gap: "1",
        _icon: {
          width: "3.5",
          height: "3.5"
        }
      },
      xs: {
        h: "8",
        minW: "8",
        textStyle: "xs",
        px: "2.5",
        gap: "1",
        _icon: {
          width: "4",
          height: "4"
        }
      },
      sm: {
        h: "9",
        minW: "9",
        px: "3.5",
        textStyle: "sm",
        gap: "2",
        _icon: {
          width: "4",
          height: "4"
        }
      },
      md: {
        h: "10",
        minW: "10",
        textStyle: "sm",
        px: "4",
        gap: "2",
        _icon: {
          width: "5",
          height: "5"
        }
      },
      lg: {
        h: "11",
        minW: "11",
        textStyle: "md",
        px: "5",
        gap: "3",
        _icon: {
          width: "5",
          height: "5"
        }
      },
      xl: {
        h: "12",
        minW: "12",
        textStyle: "md",
        px: "5",
        gap: "2.5",
        _icon: {
          width: "5",
          height: "5"
        }
      },
      "2xl": {
        h: "16",
        minW: "16",
        textStyle: "lg",
        px: "7",
        gap: "3",
        _icon: {
          width: "6",
          height: "6"
        }
      }
    },
    variant: {
      solid: {
        bg: "colorPalette.solid",
        color: "colorPalette.contrast",
        borderColor: "transparent",
        _hover: {
          bg: "colorPalette.solid/90"
        },
        _expanded: {
          bg: "colorPalette.solid/90"
        }
      },
      subtle: {
        bg: "colorPalette.subtle",
        color: "colorPalette.fg",
        borderColor: "transparent",
        _hover: {
          bg: "colorPalette.muted"
        },
        _expanded: {
          bg: "colorPalette.muted"
        }
      },
      surface: {
        bg: "colorPalette.subtle",
        color: "colorPalette.fg",
        shadow: "0 0 0px 1px var(--shadow-color)",
        shadowColor: "colorPalette.muted",
        _hover: {
          bg: "colorPalette.muted"
        },
        _expanded: {
          bg: "colorPalette.muted"
        }
      },
      outline: {
        borderWidth: "1px",
        "--outline-color-legacy": "colors.colorPalette.muted",
        "--outline-color": "colors.colorPalette.border",
        borderColor: "var(--outline-color, var(--outline-color-legacy))",
        color: "colorPalette.fg",
        _hover: {
          bg: "colorPalette.subtle"
        },
        _expanded: {
          bg: "colorPalette.subtle"
        }
      },
      ghost: {
        bg: "transparent",
        color: "colorPalette.fg",
        _hover: {
          bg: "colorPalette.subtle"
        },
        _expanded: {
          bg: "colorPalette.subtle"
        }
      },
      plain: {
        color: "colorPalette.fg"
      }
    }
  },
  defaultVariants: {
    size: "md",
    variant: "solid"
  }
});
const checkmarkRecipe = defineRecipe({
  className: "chakra-checkmark",
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: "0",
    color: "white",
    borderWidth: "1px",
    borderColor: "transparent",
    borderRadius: "l1",
    cursor: "checkbox",
    focusVisibleRing: "outside",
    _icon: {
      boxSize: "full"
    },
    _invalid: {
      colorPalette: "red",
      borderColor: "border.error"
    },
    _disabled: {
      opacity: "0.5",
      cursor: "disabled"
    }
  },
  variants: {
    size: {
      xs: {
        boxSize: "3"
      },
      sm: {
        boxSize: "4"
      },
      md: {
        boxSize: "5",
        p: "0.5"
      },
      lg: {
        boxSize: "6",
        p: "0.5"
      }
    },
    variant: {
      solid: {
        borderColor: "border.emphasized",
        "&:is([data-state=checked], [data-state=indeterminate])": {
          bg: "colorPalette.solid",
          color: "colorPalette.contrast",
          borderColor: "colorPalette.solid"
        }
      },
      outline: {
        borderColor: "border",
        "&:is([data-state=checked], [data-state=indeterminate])": {
          color: "colorPalette.fg",
          borderColor: "colorPalette.solid"
        }
      },
      subtle: {
        bg: "colorPalette.muted",
        borderColor: "colorPalette.muted",
        "&:is([data-state=checked], [data-state=indeterminate])": {
          color: "colorPalette.fg"
        }
      },
      plain: {
        "&:is([data-state=checked], [data-state=indeterminate])": {
          color: "colorPalette.fg"
        }
      },
      inverted: {
        borderColor: "border",
        color: "colorPalette.fg",
        "&:is([data-state=checked], [data-state=indeterminate])": {
          borderColor: "colorPalette.solid"
        }
      }
    },
    filled: {
      true: {
        bg: "bg"
      }
    }
  },
  defaultVariants: {
    variant: "solid",
    size: "md"
  }
});
const { variants: variants$1, defaultVariants: defaultVariants$1 } = badgeRecipe;
const codeRecipe = defineRecipe({
  className: "chakra-code",
  base: {
    fontFamily: "mono",
    alignItems: "center",
    display: "inline-flex",
    borderRadius: "l2"
  },
  variants: variants$1,
  defaultVariants: defaultVariants$1
});
const colorSwatchRecipe = defineRecipe({
  className: "color-swatch",
  base: {
    boxSize: "var(--swatch-size)",
    shadow: "inset 0 0 0 1px rgba(0, 0, 0, 0.1)",
    "--checker-size": "8px",
    "--checker-bg": "colors.bg",
    "--checker-fg": "colors.bg.emphasized",
    background: "linear-gradient(var(--color), var(--color)), repeating-conic-gradient(var(--checker-fg) 0%, var(--checker-fg) 25%, var(--checker-bg) 0%, var(--checker-bg) 50%) 0% 50% / var(--checker-size) var(--checker-size) !important",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: "0"
  },
  variants: {
    size: {
      "2xs": { "--swatch-size": "sizes.3.5" },
      xs: { "--swatch-size": "sizes.4" },
      sm: { "--swatch-size": "sizes.4.5" },
      md: { "--swatch-size": "sizes.5" },
      lg: { "--swatch-size": "sizes.6" },
      xl: { "--swatch-size": "sizes.7" },
      "2xl": { "--swatch-size": "sizes.8" },
      inherit: { "--swatch-size": "inherit" },
      full: { "--swatch-size": "100%" }
    },
    shape: {
      square: { borderRadius: "none" },
      circle: { borderRadius: "full" },
      rounded: { borderRadius: "l1" }
    }
  },
  defaultVariants: {
    size: "md",
    shape: "rounded"
  }
});
const containerRecipe = defineRecipe({
  className: "chakra-container",
  base: {
    position: "relative",
    maxWidth: "8xl",
    w: "100%",
    mx: "auto",
    px: { base: "4", md: "6", lg: "8" }
  },
  variants: {
    centerContent: {
      true: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center"
      }
    },
    fluid: {
      true: {
        maxWidth: "full"
      }
    }
  }
});
const headingRecipe = defineRecipe({
  className: "chakra-heading",
  base: {
    fontFamily: "heading",
    fontWeight: "semibold"
  },
  variants: {
    size: {
      xs: { textStyle: "xs" },
      sm: { textStyle: "sm" },
      md: { textStyle: "md" },
      lg: { textStyle: "lg" },
      xl: { textStyle: "xl" },
      "2xl": { textStyle: "2xl" },
      "3xl": { textStyle: "3xl" },
      "4xl": { textStyle: "4xl" },
      "5xl": { textStyle: "5xl" },
      "6xl": { textStyle: "6xl" },
      "7xl": { textStyle: "7xl" }
    }
  },
  defaultVariants: {
    size: "xl"
  }
});
const iconRecipe = defineRecipe({
  className: "chakra-icon",
  base: {
    display: "inline-block",
    lineHeight: "1em",
    flexShrink: "0",
    color: "currentcolor",
    verticalAlign: "middle"
  },
  variants: {
    size: {
      inherit: {},
      xs: { boxSize: "3" },
      sm: { boxSize: "4" },
      md: { boxSize: "5" },
      lg: { boxSize: "6" },
      xl: { boxSize: "7" },
      "2xl": { boxSize: "8" }
    }
  },
  defaultVariants: {
    size: "inherit"
  }
});
const inputRecipe = defineRecipe({
  className: "chakra-input",
  base: {
    width: "100%",
    minWidth: "0",
    outline: "0",
    position: "relative",
    appearance: "none",
    textAlign: "start",
    borderRadius: "l2",
    _disabled: {
      layerStyle: "disabled"
    },
    height: "var(--input-height)",
    minW: "var(--input-height)",
    "--focus-color": "colors.colorPalette.focusRing",
    "--error-color": "colors.border.error",
    _invalid: {
      focusRingColor: "var(--error-color)",
      borderColor: "var(--error-color)"
    }
  },
  variants: {
    size: {
      "2xs": {
        textStyle: "xs",
        px: "2",
        "--input-height": "sizes.7"
      },
      xs: {
        textStyle: "xs",
        px: "2",
        "--input-height": "sizes.8"
      },
      sm: {
        textStyle: "sm",
        px: "2.5",
        "--input-height": "sizes.9"
      },
      md: {
        textStyle: "sm",
        px: "3",
        "--input-height": "sizes.10"
      },
      lg: {
        textStyle: "md",
        px: "4",
        "--input-height": "sizes.11"
      },
      xl: {
        textStyle: "md",
        px: "4.5",
        "--input-height": "sizes.12"
      },
      "2xl": {
        textStyle: "lg",
        px: "5",
        "--input-height": "sizes.16"
      }
    },
    variant: {
      outline: {
        bg: "transparent",
        borderWidth: "1px",
        borderColor: "border",
        focusVisibleRing: "inside",
        focusRingColor: "var(--focus-color)"
      },
      subtle: {
        borderWidth: "1px",
        borderColor: "transparent",
        bg: "bg.muted",
        focusVisibleRing: "inside",
        focusRingColor: "var(--focus-color)"
      },
      flushed: {
        bg: "transparent",
        borderBottomWidth: "1px",
        borderBottomColor: "border",
        borderRadius: "0",
        px: "0",
        _focusVisible: {
          borderColor: "var(--focus-color)",
          boxShadow: "0px 1px 0px 0px var(--focus-color)",
          _invalid: {
            borderColor: "var(--error-color)",
            boxShadow: "0px 1px 0px 0px var(--error-color)"
          }
        }
      }
    }
  },
  defaultVariants: {
    size: "md",
    variant: "outline"
  }
});
const inputAddonRecipe = defineRecipe({
  className: "chakra-input-addon",
  base: {
    flex: "0 0 auto",
    width: "auto",
    display: "flex",
    alignItems: "center",
    whiteSpace: "nowrap",
    alignSelf: "stretch",
    borderRadius: "l2"
  },
  variants: {
    size: inputRecipe.variants.size,
    variant: {
      outline: {
        borderWidth: "1px",
        borderColor: "border",
        bg: "bg.muted"
      },
      subtle: {
        borderWidth: "1px",
        borderColor: "transparent",
        bg: "bg.emphasized"
      },
      flushed: {
        borderBottom: "1px solid",
        borderColor: "inherit",
        borderRadius: "0",
        px: "0",
        bg: "transparent"
      }
    }
  },
  defaultVariants: {
    size: "md",
    variant: "outline"
  }
});
const kbdRecipe = defineRecipe({
  className: "chakra-kbd",
  base: {
    display: "inline-flex",
    alignItems: "center",
    fontWeight: "medium",
    fontFamily: "mono",
    flexShrink: "0",
    whiteSpace: "nowrap",
    wordSpacing: "-0.5em",
    userSelect: "none",
    px: "1",
    borderRadius: "l2"
  },
  variants: {
    variant: {
      raised: {
        bg: "colorPalette.subtle",
        color: "colorPalette.fg",
        borderWidth: "1px",
        borderBottomWidth: "2px",
        borderColor: "colorPalette.muted"
      },
      outline: {
        borderWidth: "1px",
        color: "colorPalette.fg"
      },
      subtle: {
        bg: "colorPalette.muted",
        color: "colorPalette.fg"
      },
      plain: {
        color: "colorPalette.fg"
      }
    },
    size: {
      sm: {
        textStyle: "xs",
        height: "4.5"
      },
      md: {
        textStyle: "sm",
        height: "5"
      },
      lg: {
        textStyle: "md",
        height: "6"
      }
    }
  },
  defaultVariants: {
    size: "md",
    variant: "raised"
  }
});
const linkRecipe = defineRecipe({
  className: "chakra-link",
  base: {
    display: "inline-flex",
    alignItems: "center",
    outline: "none",
    gap: "1.5",
    cursor: "pointer",
    borderRadius: "l1",
    focusRing: "outside"
  },
  variants: {
    variant: {
      underline: {
        color: "colorPalette.fg",
        textDecoration: "underline",
        textUnderlineOffset: "3px",
        textDecorationColor: "currentColor/20"
      },
      plain: {
        color: "colorPalette.fg",
        _hover: {
          textDecoration: "underline",
          textUnderlineOffset: "3px",
          textDecorationColor: "currentColor/20"
        }
      }
    }
  },
  defaultVariants: {
    variant: "plain"
  }
});
const markRecipe = defineRecipe({
  className: "chakra-mark",
  base: {
    bg: "transparent",
    color: "inherit",
    whiteSpace: "nowrap"
  },
  variants: {
    variant: {
      subtle: {
        bg: "colorPalette.subtle",
        color: "inherit"
      },
      solid: {
        bg: "colorPalette.solid",
        color: "colorPalette.contrast"
      },
      text: {
        fontWeight: "medium"
      },
      plain: {}
    }
  }
});
const radiomarkRecipe = defineRecipe({
  className: "chakra-radiomark",
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    verticalAlign: "top",
    color: "white",
    borderWidth: "1px",
    borderColor: "transparent",
    borderRadius: "full",
    cursor: "radio",
    _focusVisible: {
      outline: "2px solid",
      outlineColor: "colorPalette.focusRing",
      outlineOffset: "2px"
    },
    _invalid: {
      colorPalette: "red",
      borderColor: "red.500"
    },
    _disabled: {
      opacity: "0.5",
      cursor: "disabled"
    },
    "& .dot": {
      height: "100%",
      width: "100%",
      borderRadius: "full",
      bg: "currentColor",
      scale: "0.4"
    }
  },
  variants: {
    variant: {
      solid: {
        borderWidth: "1px",
        borderColor: "border.emphasized",
        _checked: {
          bg: "colorPalette.solid",
          color: "colorPalette.contrast",
          borderColor: "colorPalette.solid"
        }
      },
      subtle: {
        borderWidth: "1px",
        bg: "colorPalette.muted",
        borderColor: "colorPalette.muted",
        color: "transparent",
        _checked: {
          color: "colorPalette.fg"
        }
      },
      outline: {
        borderWidth: "1px",
        borderColor: "inherit",
        _checked: {
          color: "colorPalette.fg",
          borderColor: "colorPalette.solid"
        },
        "& .dot": {
          scale: "0.6"
        }
      },
      inverted: {
        bg: "bg",
        borderWidth: "1px",
        borderColor: "inherit",
        _checked: {
          color: "colorPalette.solid",
          borderColor: "currentcolor"
        }
      }
    },
    size: {
      xs: {
        boxSize: "3"
      },
      sm: {
        boxSize: "4"
      },
      md: {
        boxSize: "5"
      },
      lg: {
        boxSize: "6"
      }
    },
    filled: {
      true: {
        bg: "bg"
      }
    }
  },
  defaultVariants: {
    variant: "solid",
    size: "md"
  }
});
const separatorRecipe = defineRecipe({
  className: "chakra-separator",
  base: {
    display: "block",
    borderColor: "border"
  },
  variants: {
    variant: {
      solid: {
        borderStyle: "solid"
      },
      dashed: {
        borderStyle: "dashed"
      },
      dotted: {
        borderStyle: "dotted"
      }
    },
    orientation: {
      vertical: {
        borderInlineStartWidth: "var(--separator-thickness)"
      },
      horizontal: {
        borderTopWidth: "var(--separator-thickness)"
      }
    },
    size: {
      xs: {
        "--separator-thickness": "0.5px"
      },
      sm: {
        "--separator-thickness": "1px"
      },
      md: {
        "--separator-thickness": "2px"
      },
      lg: {
        "--separator-thickness": "3px"
      }
    }
  },
  defaultVariants: {
    size: "sm",
    variant: "solid",
    orientation: "horizontal"
  }
});
const skeletonRecipe = defineRecipe({
  className: "chakra-skeleton",
  base: {},
  variants: {
    loading: {
      true: {
        borderRadius: "l2",
        boxShadow: "none",
        backgroundClip: "padding-box",
        cursor: "default",
        color: "transparent",
        pointerEvents: "none",
        userSelect: "none",
        flexShrink: "0",
        "&::before, &::after, *": {
          visibility: "hidden"
        }
      },
      false: {
        background: "unset",
        animation: "fade-in var(--fade-duration, 0.1s) ease-out !important"
      }
    },
    variant: {
      pulse: {
        background: "bg.emphasized",
        animation: "pulse",
        animationDuration: "var(--duration, 1.2s)"
      },
      shine: {
        "--animate-from": "200%",
        "--animate-to": "-200%",
        "--start-color": "colors.bg.muted",
        "--end-color": "colors.bg.emphasized",
        backgroundImage: "linear-gradient(270deg,var(--start-color),var(--end-color),var(--end-color),var(--start-color))",
        backgroundSize: "400% 100%",
        animation: "bg-position var(--duration, 5s) ease-in-out infinite"
      },
      none: {
        animation: "none"
      }
    }
  },
  defaultVariants: {
    variant: "pulse",
    loading: true
  }
});
const skipNavLinkRecipe = defineRecipe({
  className: "chakra-skip-nav",
  base: {
    display: "inline-flex",
    bg: "bg.panel",
    padding: "2.5",
    borderRadius: "l2",
    fontWeight: "semibold",
    focusVisibleRing: "outside",
    textStyle: "sm",
    // visually hidden
    userSelect: "none",
    border: "0",
    height: "1px",
    width: "1px",
    margin: "-1px",
    outline: "0",
    overflow: "hidden",
    position: "absolute",
    clip: "rect(0 0 0 0)",
    _focusVisible: {
      clip: "auto",
      width: "auto",
      height: "auto",
      position: "fixed",
      top: "6",
      insetStart: "6"
    }
  }
});
const spinnerRecipe = defineRecipe({
  className: "chakra-spinner",
  base: {
    display: "inline-block",
    borderColor: "currentColor",
    borderStyle: "solid",
    borderWidth: "2px",
    borderRadius: "full",
    width: "var(--spinner-size)",
    height: "var(--spinner-size)",
    animation: "spin",
    animationDuration: "slowest",
    "--spinner-track-color": "transparent",
    borderBottomColor: "var(--spinner-track-color)",
    borderInlineStartColor: "var(--spinner-track-color)"
  },
  variants: {
    size: {
      inherit: { "--spinner-size": "1em" },
      xs: { "--spinner-size": "sizes.3" },
      sm: { "--spinner-size": "sizes.4" },
      md: { "--spinner-size": "sizes.5" },
      lg: { "--spinner-size": "sizes.8" },
      xl: { "--spinner-size": "sizes.10" }
    }
  },
  defaultVariants: {
    size: "md"
  }
});
const textareaRecipe = defineRecipe({
  className: "chakra-textarea",
  base: {
    width: "100%",
    minWidth: "0",
    outline: "0",
    position: "relative",
    appearance: "none",
    textAlign: "start",
    borderRadius: "l2",
    _disabled: {
      layerStyle: "disabled"
    },
    "--focus-color": "colors.colorPalette.focusRing",
    "--error-color": "colors.border.error",
    _invalid: {
      focusRingColor: "var(--error-color)",
      borderColor: "var(--error-color)"
    }
  },
  variants: {
    size: {
      xs: {
        textStyle: "xs",
        px: "2",
        py: "1.5",
        scrollPaddingBottom: "1.5"
      },
      sm: {
        textStyle: "sm",
        px: "2.5",
        py: "2",
        scrollPaddingBottom: "2"
      },
      md: {
        textStyle: "sm",
        px: "3",
        py: "2",
        scrollPaddingBottom: "2"
      },
      lg: {
        textStyle: "md",
        px: "4",
        py: "3",
        scrollPaddingBottom: "3"
      },
      xl: {
        textStyle: "md",
        px: "4.5",
        py: "3.5",
        scrollPaddingBottom: "3.5"
      }
    },
    variant: {
      outline: {
        bg: "transparent",
        borderWidth: "1px",
        borderColor: "border",
        focusVisibleRing: "inside"
      },
      subtle: {
        borderWidth: "1px",
        borderColor: "transparent",
        bg: "bg.muted",
        focusVisibleRing: "inside"
      },
      flushed: {
        bg: "transparent",
        borderBottomWidth: "1px",
        borderBottomColor: "border",
        borderRadius: "0",
        px: "0",
        _focusVisible: {
          borderColor: "var(--focus-color)",
          boxShadow: "0px 1px 0px 0px var(--focus-color)"
        }
      }
    }
  },
  defaultVariants: {
    size: "md",
    variant: "outline"
  }
});
const recipes = {
  badge: badgeRecipe,
  button: buttonRecipe,
  code: codeRecipe,
  container: containerRecipe,
  heading: headingRecipe,
  input: inputRecipe,
  inputAddon: inputAddonRecipe,
  kbd: kbdRecipe,
  link: linkRecipe,
  mark: markRecipe,
  separator: separatorRecipe,
  skeleton: skeletonRecipe,
  skipNavLink: skipNavLinkRecipe,
  spinner: spinnerRecipe,
  textarea: textareaRecipe,
  icon: iconRecipe,
  checkmark: checkmarkRecipe,
  radiomark: radiomarkRecipe,
  colorSwatch: colorSwatchRecipe
};
const semanticColors = defineSemanticTokens.colors({
  bg: {
    DEFAULT: {
      value: { _light: "{colors.white}", _dark: "{colors.black}" }
    },
    subtle: {
      value: { _light: "{colors.gray.50}", _dark: "{colors.gray.950}" }
    },
    muted: {
      value: { _light: "{colors.gray.100}", _dark: "{colors.gray.900}" }
    },
    emphasized: {
      value: { _light: "{colors.gray.200}", _dark: "{colors.gray.800}" }
    },
    inverted: {
      value: { _light: "{colors.black}", _dark: "{colors.white}" }
    },
    panel: {
      value: { _light: "{colors.white}", _dark: "{colors.gray.950}" }
    },
    error: {
      value: { _light: "{colors.red.50}", _dark: "{colors.red.950}" }
    },
    warning: {
      value: { _light: "{colors.orange.50}", _dark: "{colors.orange.950}" }
    },
    success: {
      value: { _light: "{colors.green.50}", _dark: "{colors.green.950}" }
    },
    info: {
      value: { _light: "{colors.blue.50}", _dark: "{colors.blue.950}" }
    }
  },
  fg: {
    DEFAULT: {
      value: { _light: "{colors.black}", _dark: "{colors.gray.50}" }
    },
    muted: {
      value: { _light: "{colors.gray.600}", _dark: "{colors.gray.400}" }
    },
    subtle: {
      value: { _light: "{colors.gray.400}", _dark: "{colors.gray.500}" }
    },
    inverted: {
      value: { _light: "{colors.gray.50}", _dark: "{colors.black}" }
    },
    error: {
      value: { _light: "{colors.red.500}", _dark: "{colors.red.400}" }
    },
    warning: {
      value: { _light: "{colors.orange.600}", _dark: "{colors.orange.300}" }
    },
    success: {
      value: { _light: "{colors.green.600}", _dark: "{colors.green.300}" }
    },
    info: {
      value: { _light: "{colors.blue.600}", _dark: "{colors.blue.300}" }
    }
  },
  border: {
    DEFAULT: {
      value: { _light: "{colors.gray.200}", _dark: "{colors.gray.800}" }
    },
    muted: {
      value: { _light: "{colors.gray.100}", _dark: "{colors.gray.900}" }
    },
    subtle: {
      value: { _light: "{colors.gray.50}", _dark: "{colors.gray.950}" }
    },
    emphasized: {
      value: { _light: "{colors.gray.300}", _dark: "{colors.gray.700}" }
    },
    inverted: {
      value: { _light: "{colors.gray.800}", _dark: "{colors.gray.200}" }
    },
    error: {
      value: { _light: "{colors.red.500}", _dark: "{colors.red.400}" }
    },
    warning: {
      value: { _light: "{colors.orange.500}", _dark: "{colors.orange.400}" }
    },
    success: {
      value: { _light: "{colors.green.500}", _dark: "{colors.green.400}" }
    },
    info: {
      value: { _light: "{colors.blue.500}", _dark: "{colors.blue.400}" }
    }
  },
  gray: {
    contrast: {
      value: { _light: "{colors.white}", _dark: "{colors.black}" }
    },
    fg: {
      value: { _light: "{colors.gray.800}", _dark: "{colors.gray.200}" }
    },
    subtle: {
      value: { _light: "{colors.gray.100}", _dark: "{colors.gray.900}" }
    },
    muted: {
      value: { _light: "{colors.gray.200}", _dark: "{colors.gray.800}" }
    },
    emphasized: {
      value: { _light: "{colors.gray.300}", _dark: "{colors.gray.700}" }
    },
    solid: {
      value: { _light: "{colors.gray.900}", _dark: "{colors.white}" }
    },
    focusRing: {
      value: { _light: "{colors.gray.400}", _dark: "{colors.gray.400}" }
    },
    border: {
      value: { _light: "{colors.gray.200}", _dark: "{colors.gray.800}" }
    }
  },
  red: {
    contrast: {
      value: { _light: "white", _dark: "white" }
    },
    fg: {
      value: { _light: "{colors.red.700}", _dark: "{colors.red.300}" }
    },
    subtle: {
      value: { _light: "{colors.red.100}", _dark: "{colors.red.900}" }
    },
    muted: {
      value: { _light: "{colors.red.200}", _dark: "{colors.red.800}" }
    },
    emphasized: {
      value: { _light: "{colors.red.300}", _dark: "{colors.red.700}" }
    },
    solid: {
      value: { _light: "{colors.red.600}", _dark: "{colors.red.600}" }
    },
    focusRing: {
      value: { _light: "{colors.red.500}", _dark: "{colors.red.500}" }
    },
    border: {
      value: { _light: "{colors.red.500}", _dark: "{colors.red.400}" }
    }
  },
  orange: {
    contrast: {
      value: { _light: "white", _dark: "black" }
    },
    fg: {
      value: { _light: "{colors.orange.700}", _dark: "{colors.orange.300}" }
    },
    subtle: {
      value: { _light: "{colors.orange.100}", _dark: "{colors.orange.900}" }
    },
    muted: {
      value: { _light: "{colors.orange.200}", _dark: "{colors.orange.800}" }
    },
    emphasized: {
      value: { _light: "{colors.orange.300}", _dark: "{colors.orange.700}" }
    },
    solid: {
      value: { _light: "{colors.orange.600}", _dark: "{colors.orange.500}" }
    },
    focusRing: {
      value: { _light: "{colors.orange.500}", _dark: "{colors.orange.500}" }
    },
    border: {
      value: { _light: "{colors.orange.500}", _dark: "{colors.orange.400}" }
    }
  },
  green: {
    contrast: {
      value: { _light: "white", _dark: "white" }
    },
    fg: {
      value: { _light: "{colors.green.700}", _dark: "{colors.green.300}" }
    },
    subtle: {
      value: { _light: "{colors.green.100}", _dark: "{colors.green.900}" }
    },
    muted: {
      value: { _light: "{colors.green.200}", _dark: "{colors.green.800}" }
    },
    emphasized: {
      value: { _light: "{colors.green.300}", _dark: "{colors.green.700}" }
    },
    solid: {
      value: { _light: "{colors.green.600}", _dark: "{colors.green.600}" }
    },
    focusRing: {
      value: { _light: "{colors.green.500}", _dark: "{colors.green.500}" }
    },
    border: {
      value: { _light: "{colors.green.500}", _dark: "{colors.green.400}" }
    }
  },
  blue: {
    contrast: {
      value: { _light: "white", _dark: "white" }
    },
    fg: {
      value: { _light: "{colors.blue.700}", _dark: "{colors.blue.300}" }
    },
    subtle: {
      value: { _light: "{colors.blue.100}", _dark: "{colors.blue.900}" }
    },
    muted: {
      value: { _light: "{colors.blue.200}", _dark: "{colors.blue.800}" }
    },
    emphasized: {
      value: { _light: "{colors.blue.300}", _dark: "{colors.blue.700}" }
    },
    solid: {
      value: { _light: "{colors.blue.600}", _dark: "{colors.blue.600}" }
    },
    focusRing: {
      value: { _light: "{colors.blue.500}", _dark: "{colors.blue.500}" }
    },
    border: {
      value: { _light: "{colors.blue.500}", _dark: "{colors.blue.400}" }
    }
  },
  yellow: {
    contrast: {
      value: { _light: "black", _dark: "black" }
    },
    fg: {
      value: { _light: "{colors.yellow.800}", _dark: "{colors.yellow.300}" }
    },
    subtle: {
      value: { _light: "{colors.yellow.100}", _dark: "{colors.yellow.900}" }
    },
    muted: {
      value: { _light: "{colors.yellow.200}", _dark: "{colors.yellow.800}" }
    },
    emphasized: {
      value: { _light: "{colors.yellow.300}", _dark: "{colors.yellow.700}" }
    },
    solid: {
      value: { _light: "{colors.yellow.300}", _dark: "{colors.yellow.300}" }
    },
    focusRing: {
      value: { _light: "{colors.yellow.500}", _dark: "{colors.yellow.500}" }
    },
    border: {
      value: { _light: "{colors.yellow.500}", _dark: "{colors.yellow.500}" }
    }
  },
  teal: {
    contrast: {
      value: { _light: "white", _dark: "white" }
    },
    fg: {
      value: { _light: "{colors.teal.700}", _dark: "{colors.teal.300}" }
    },
    subtle: {
      value: { _light: "{colors.teal.100}", _dark: "{colors.teal.900}" }
    },
    muted: {
      value: { _light: "{colors.teal.200}", _dark: "{colors.teal.800}" }
    },
    emphasized: {
      value: { _light: "{colors.teal.300}", _dark: "{colors.teal.700}" }
    },
    solid: {
      value: { _light: "{colors.teal.600}", _dark: "{colors.teal.600}" }
    },
    focusRing: {
      value: { _light: "{colors.teal.500}", _dark: "{colors.teal.500}" }
    },
    border: {
      value: { _light: "{colors.teal.500}", _dark: "{colors.teal.400}" }
    }
  },
  purple: {
    contrast: {
      value: { _light: "white", _dark: "white" }
    },
    fg: {
      value: { _light: "{colors.purple.700}", _dark: "{colors.purple.300}" }
    },
    subtle: {
      value: { _light: "{colors.purple.100}", _dark: "{colors.purple.900}" }
    },
    muted: {
      value: { _light: "{colors.purple.200}", _dark: "{colors.purple.800}" }
    },
    emphasized: {
      value: { _light: "{colors.purple.300}", _dark: "{colors.purple.700}" }
    },
    solid: {
      value: { _light: "{colors.purple.600}", _dark: "{colors.purple.600}" }
    },
    focusRing: {
      value: { _light: "{colors.purple.500}", _dark: "{colors.purple.500}" }
    },
    border: {
      value: { _light: "{colors.purple.500}", _dark: "{colors.purple.400}" }
    }
  },
  pink: {
    contrast: {
      value: { _light: "white", _dark: "white" }
    },
    fg: {
      value: { _light: "{colors.pink.700}", _dark: "{colors.pink.300}" }
    },
    subtle: {
      value: { _light: "{colors.pink.100}", _dark: "{colors.pink.900}" }
    },
    muted: {
      value: { _light: "{colors.pink.200}", _dark: "{colors.pink.800}" }
    },
    emphasized: {
      value: { _light: "{colors.pink.300}", _dark: "{colors.pink.700}" }
    },
    solid: {
      value: { _light: "{colors.pink.600}", _dark: "{colors.pink.600}" }
    },
    focusRing: {
      value: { _light: "{colors.pink.500}", _dark: "{colors.pink.500}" }
    },
    border: {
      value: { _light: "{colors.pink.500}", _dark: "{colors.pink.400}" }
    }
  },
  cyan: {
    contrast: {
      value: { _light: "white", _dark: "white" }
    },
    fg: {
      value: { _light: "{colors.cyan.700}", _dark: "{colors.cyan.300}" }
    },
    subtle: {
      value: { _light: "{colors.cyan.100}", _dark: "{colors.cyan.900}" }
    },
    muted: {
      value: { _light: "{colors.cyan.200}", _dark: "{colors.cyan.800}" }
    },
    emphasized: {
      value: { _light: "{colors.cyan.300}", _dark: "{colors.cyan.700}" }
    },
    solid: {
      value: { _light: "{colors.cyan.600}", _dark: "{colors.cyan.600}" }
    },
    focusRing: {
      value: { _light: "{colors.cyan.500}", _dark: "{colors.cyan.500}" }
    },
    border: {
      value: { _light: "{colors.cyan.500}", _dark: "{colors.cyan.400}" }
    }
  }
});
const semanticRadii = defineSemanticTokens.radii({
  l1: { value: "{radii.xs}" },
  l2: { value: "{radii.sm}" },
  l3: { value: "{radii.md}" }
});
const semanticShadows = defineSemanticTokens.shadows({
  xs: {
    value: {
      _light: "0px 1px 2px {colors.gray.900/10}, 0px 0px 1px {colors.gray.900/20}",
      _dark: "0px 1px 1px {black/64}, 0px 0px 1px inset {colors.gray.300/20}"
    }
  },
  sm: {
    value: {
      _light: "0px 2px 4px {colors.gray.900/10}, 0px 0px 1px {colors.gray.900/30}",
      _dark: "0px 2px 4px {black/64}, 0px 0px 1px inset {colors.gray.300/30}"
    }
  },
  md: {
    value: {
      _light: "0px 4px 8px {colors.gray.900/10}, 0px 0px 1px {colors.gray.900/30}",
      _dark: "0px 4px 8px {black/64}, 0px 0px 1px inset {colors.gray.300/30}"
    }
  },
  lg: {
    value: {
      _light: "0px 8px 16px {colors.gray.900/10}, 0px 0px 1px {colors.gray.900/30}",
      _dark: "0px 8px 16px {black/64}, 0px 0px 1px inset {colors.gray.300/30}"
    }
  },
  xl: {
    value: {
      _light: "0px 16px 24px {colors.gray.900/10}, 0px 0px 1px {colors.gray.900/30}",
      _dark: "0px 16px 24px {black/64}, 0px 0px 1px inset {colors.gray.300/30}"
    }
  },
  "2xl": {
    value: {
      _light: "0px 24px 40px {colors.gray.900/16}, 0px 0px 1px {colors.gray.900/30}",
      _dark: "0px 24px 40px {black/64}, 0px 0px 1px inset {colors.gray.300/30}"
    }
  },
  inner: {
    value: {
      _light: "inset 0 2px 4px 0 {black/5}",
      _dark: "inset 0 2px 4px 0 black"
    }
  },
  inset: {
    value: {
      _light: "inset 0 0 0 1px {black/5}",
      _dark: "inset 0 0 0 1px {colors.gray.300/5}"
    }
  }
});
const accordionAnatomy = anatomy$t.extendWith("itemBody");
const actionBarAnatomy = createAnatomy("action-bar").parts(
  "positioner",
  "content",
  "separator",
  "selectionTrigger",
  "closeTrigger"
);
const alertAnatomy = createAnatomy("alert").parts(
  "title",
  "description",
  "root",
  "indicator",
  "content"
);
const breadcrumbAnatomy = createAnatomy("breadcrumb").parts(
  "link",
  "currentLink",
  "item",
  "list",
  "root",
  "ellipsis",
  "separator"
);
const blockquoteAnatomy = createAnatomy("blockquote").parts(
  "root",
  "icon",
  "content",
  "caption"
);
const cardAnatomy = createAnatomy("card").parts(
  "root",
  "header",
  "body",
  "footer",
  "title",
  "description"
);
const checkboxCardAnatomy = createAnatomy("checkbox-card", [
  "root",
  "control",
  "label",
  "description",
  "addon",
  "indicator",
  "content"
]);
const dataListAnatomy = createAnatomy("data-list").parts(
  "root",
  "item",
  "itemLabel",
  "itemValue"
);
const dialogAnatomy = anatomy$l.extendWith(
  "header",
  "body",
  "footer",
  "backdrop"
);
const drawerAnatomy = anatomy$l.extendWith(
  "header",
  "body",
  "footer",
  "backdrop"
);
const editableAnatomy = anatomy$k.extendWith("textarea");
const emptyStateAnatomy = createAnatomy("empty-state", [
  "root",
  "content",
  "indicator",
  "title",
  "description"
]);
const fieldAnatomy = fieldAnatomy$1.extendWith("requiredIndicator");
const fieldsetAnatomy = fieldsetAnatomy$1.extendWith("content");
const fileUploadAnatomy = anatomy$j.extendWith(
  "itemContent",
  "dropzoneContent",
  "fileText"
);
const listAnatomy = createAnatomy("list").parts(
  "root",
  "item",
  "indicator"
);
const menuAnatomy = anatomy$g.extendWith("itemCommand");
const nativeSelectAnatomy = createAnatomy("select").parts(
  "root",
  "field",
  "indicator"
);
const popoverAnatomy = anatomy$d.extendWith(
  "header",
  "body",
  "footer"
);
const radioGroupAnatomy = anatomy$a.extendWith(
  "itemAddon",
  "itemIndicator"
);
const radioCardAnatomy = radioGroupAnatomy.extendWith(
  "itemContent",
  "itemDescription"
);
const ratingGroupAnatomy = anatomy$9.extendWith("itemIndicator");
const selectAnatomy = anatomy$7.extendWith("indicatorGroup");
const comboboxAnatomy = comboboxAnatomy$1.extendWith(
  "indicatorGroup",
  "empty"
);
const sliderAnatomy = anatomy$6.extendWith(
  "markerIndicator",
  "markerLabel"
);
const statAnatomy = createAnatomy("stat").parts(
  "root",
  "label",
  "helpText",
  "valueText",
  "valueUnit",
  "indicator"
);
const statusAnatomy = createAnatomy("status").parts("root", "indicator");
const stepsAnatomy = createAnatomy("steps", [
  "root",
  "list",
  "item",
  "trigger",
  "indicator",
  "separator",
  "content",
  "title",
  "description",
  "nextTrigger",
  "prevTrigger",
  "progress"
]);
const switchAnatomy = anatomy$4.extendWith("indicator");
const tableAnatomy = createAnatomy("table").parts(
  "root",
  "header",
  "body",
  "row",
  "columnHeader",
  "cell",
  "footer",
  "caption"
);
const toastAnatomy = createAnatomy("toast").parts(
  "root",
  "title",
  "description",
  "indicator",
  "closeTrigger",
  "actionTrigger"
);
const tabsAnatomy = createAnatomy("tabs").parts(
  "root",
  "trigger",
  "list",
  "content",
  "contentGroup",
  "indicator"
);
const tagAnatomy = createAnatomy("tag").parts(
  "root",
  "label",
  "closeTrigger",
  "startElement",
  "endElement"
);
const timelineAnatomy = createAnatomy("timeline").parts(
  "root",
  "item",
  "content",
  "separator",
  "indicator",
  "connector",
  "title",
  "description"
);
const colorPickerAnatomy = colorPickerAnatomy$1.extendWith("channelText");
const codeBlockAnatomy = createAnatomy("code-block", [
  "root",
  "content",
  "title",
  "header",
  "footer",
  "control",
  "overlay",
  "code",
  "codeText",
  "copyTrigger",
  "copyIndicator",
  "collapseTrigger",
  "collapseIndicator",
  "collapseText"
]);
const splitterAnatomy = anatomy$5.extendWith(
  "resizeTriggerSeparator",
  "resizeTriggerIndicator"
);
anatomy$p.extendWith("valueText");
const listboxAnatomy = listboxAnatomy$1;
const accordionSlotRecipe = defineSlotRecipe({
  className: "chakra-accordion",
  slots: accordionAnatomy.keys(),
  base: {
    root: {
      width: "full",
      "--accordion-radius": "radii.l2"
    },
    item: {
      overflowAnchor: "none"
    },
    itemTrigger: {
      display: "flex",
      alignItems: "center",
      textAlign: "start",
      width: "full",
      outline: "0",
      gap: "3",
      fontWeight: "medium",
      borderRadius: "var(--accordion-radius)",
      _focusVisible: {
        outline: "2px solid",
        outlineColor: "colorPalette.focusRing"
      },
      _disabled: {
        layerStyle: "disabled"
      }
    },
    itemBody: {
      pt: "var(--accordion-padding-y)",
      pb: "calc(var(--accordion-padding-y) * 2)"
    },
    itemContent: {
      overflow: "hidden",
      borderRadius: "var(--accordion-radius)",
      _open: {
        animationName: "expand-height, fade-in",
        animationDuration: "moderate"
      },
      _closed: {
        animationName: "collapse-height, fade-out",
        animationDuration: "moderate"
      }
    },
    itemIndicator: {
      transition: "rotate 0.2s",
      transformOrigin: "center",
      color: "fg.subtle",
      _open: {
        rotate: "180deg"
      },
      _icon: {
        width: "1.2em",
        height: "1.2em"
      }
    }
  },
  variants: {
    variant: {
      outline: {
        item: {
          borderBottomWidth: "1px"
        }
      },
      subtle: {
        itemTrigger: {
          px: "var(--accordion-padding-x)"
        },
        itemContent: {
          px: "var(--accordion-padding-x)"
        },
        item: {
          borderRadius: "var(--accordion-radius)",
          _open: {
            bg: "colorPalette.subtle"
          }
        }
      },
      enclosed: {
        root: {
          borderWidth: "1px",
          borderRadius: "var(--accordion-radius)",
          divideY: "1px",
          overflow: "hidden"
        },
        itemTrigger: {
          px: "var(--accordion-padding-x)"
        },
        itemContent: {
          px: "var(--accordion-padding-x)"
        },
        item: {
          _open: {
            bg: "bg.subtle"
          }
        }
      },
      plain: {}
    },
    size: {
      sm: {
        root: {
          "--accordion-padding-x": "spacing.3",
          "--accordion-padding-y": "spacing.2"
        },
        itemTrigger: {
          textStyle: "sm",
          py: "var(--accordion-padding-y)"
        }
      },
      md: {
        root: {
          "--accordion-padding-x": "spacing.4",
          "--accordion-padding-y": "spacing.2"
        },
        itemTrigger: {
          textStyle: "md",
          py: "var(--accordion-padding-y)"
        }
      },
      lg: {
        root: {
          "--accordion-padding-x": "spacing.4.5",
          "--accordion-padding-y": "spacing.2.5"
        },
        itemTrigger: {
          textStyle: "lg",
          py: "var(--accordion-padding-y)"
        }
      }
    }
  },
  defaultVariants: {
    size: "md",
    variant: "outline"
  }
});
const actionBarSlotRecipe = defineSlotRecipe({
  className: "chakra-action-bar",
  slots: actionBarAnatomy.keys(),
  base: {
    positioner: {
      position: "fixed",
      display: "flex",
      pointerEvents: "none",
      insetInline: "0",
      "--action-bar-offset": "spacing.4"
    },
    content: {
      bg: "bg.panel",
      shadow: "md",
      display: "flex",
      alignItems: "center",
      gap: "3",
      borderRadius: "l3",
      py: "2.5",
      px: "3",
      pointerEvents: "auto",
      // Stabilize the position of the action bar when the scrollbar is hidden
      // by using the scrollbar width to offset the position.
      translate: "calc(-1 * var(--scrollbar-width) / 2) 0px",
      _open: {
        animationName: "slide-from-bottom, fade-in",
        animationDuration: "moderate"
      },
      _closed: {
        animationName: "slide-to-bottom, fade-out",
        animationDuration: "faster"
      }
    },
    separator: {
      width: "1px",
      height: "5",
      bg: "border"
    },
    selectionTrigger: {
      display: "inline-flex",
      alignItems: "center",
      gap: "2",
      alignSelf: "stretch",
      textStyle: "sm",
      px: "4",
      py: "1",
      borderRadius: "l2",
      borderWidth: "1px",
      borderStyle: "dashed"
    }
  },
  variants: {
    placement: {
      bottom: {
        positioner: {
          bottom: "calc(env(safe-area-inset-bottom) + var(--action-bar-offset))",
          justifyContent: "center"
        }
      },
      "bottom-start": {
        positioner: {
          bottom: "calc(env(safe-area-inset-bottom) + var(--action-bar-offset))",
          justifyContent: "flex-start",
          ps: "var(--action-bar-offset)"
        }
      },
      "bottom-end": {
        positioner: {
          bottom: "calc(env(safe-area-inset-bottom) + var(--action-bar-offset))",
          justifyContent: "flex-end",
          pe: "var(--action-bar-offset)"
        }
      }
    }
  },
  defaultVariants: {
    placement: "bottom"
  }
});
const alertSlotRecipe = defineSlotRecipe({
  slots: alertAnatomy.keys(),
  className: "chakra-alert",
  base: {
    root: {
      width: "full",
      display: "flex",
      alignItems: "flex-start",
      position: "relative",
      borderRadius: "l3"
    },
    title: {
      fontWeight: "medium"
    },
    description: {
      display: "inline"
    },
    indicator: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: "0",
      width: "1em",
      height: "1em",
      _icon: { boxSize: "full" }
    },
    content: {
      display: "flex",
      flex: "1",
      gap: "1"
    }
  },
  variants: {
    status: {
      info: {
        root: { colorPalette: "blue" }
      },
      warning: {
        root: { colorPalette: "orange" }
      },
      success: {
        root: { colorPalette: "green" }
      },
      error: {
        root: { colorPalette: "red" }
      },
      neutral: {
        root: { colorPalette: "gray" }
      }
    },
    inline: {
      true: {
        content: {
          display: "inline-flex",
          flexDirection: "row",
          alignItems: "center"
        }
      },
      false: {
        content: {
          display: "flex",
          flexDirection: "column"
        }
      }
    },
    variant: {
      subtle: {
        root: {
          bg: "colorPalette.subtle",
          color: "colorPalette.fg"
        }
      },
      surface: {
        root: {
          bg: "colorPalette.subtle",
          color: "colorPalette.fg",
          shadow: "inset 0 0 0px 1px var(--shadow-color)",
          shadowColor: "colorPalette.muted"
        },
        indicator: {
          color: "colorPalette.fg"
        }
      },
      outline: {
        root: {
          color: "colorPalette.fg",
          shadow: "inset 0 0 0px 1px var(--shadow-color)",
          "--outline-shadow-legacy": "colors.colorPalette.muted",
          "--outline-shadow": "colors.colorPalette.border",
          shadowColor: "var(--outline-shadow, var(--outline-shadow-legacy))"
        },
        indicator: {
          color: "colorPalette.fg"
        }
      },
      solid: {
        root: {
          bg: "colorPalette.solid",
          color: "colorPalette.contrast"
        },
        indicator: {
          color: "colorPalette.contrast"
        }
      }
    },
    size: {
      sm: {
        root: {
          gap: "2",
          px: "3",
          py: "3",
          textStyle: "xs"
        },
        indicator: {
          textStyle: "lg"
        }
      },
      md: {
        root: {
          gap: "3",
          px: "4",
          py: "4",
          textStyle: "sm"
        },
        indicator: {
          textStyle: "xl"
        }
      },
      lg: {
        root: {
          gap: "3",
          px: "4",
          py: "4",
          textStyle: "md"
        },
        indicator: {
          textStyle: "2xl"
        }
      }
    }
  },
  defaultVariants: {
    status: "info",
    variant: "subtle",
    size: "md",
    inline: false
  }
});
const avatarSlotRecipe = defineSlotRecipe({
  slots: anatomy$s.keys(),
  className: "chakra-avatar",
  base: {
    root: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      fontWeight: "medium",
      position: "relative",
      verticalAlign: "top",
      flexShrink: "0",
      userSelect: "none",
      width: "var(--avatar-size)",
      height: "var(--avatar-size)",
      fontSize: "var(--avatar-font-size)",
      borderRadius: "var(--avatar-radius)",
      "&[data-group-item]": {
        borderWidth: "2px",
        borderColor: "bg"
      }
    },
    image: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      borderRadius: "var(--avatar-radius)"
    },
    fallback: {
      lineHeight: "1",
      textTransform: "uppercase",
      fontWeight: "medium",
      fontSize: "var(--avatar-font-size)",
      borderRadius: "var(--avatar-radius)"
    }
  },
  variants: {
    size: {
      full: {
        root: {
          "--avatar-size": "100%",
          "--avatar-font-size": "100%"
        }
      },
      "2xs": {
        root: {
          "--avatar-font-size": "fontSizes.2xs",
          "--avatar-size": "sizes.6"
        }
      },
      xs: {
        root: {
          "--avatar-font-size": "fontSizes.xs",
          "--avatar-size": "sizes.8"
        }
      },
      sm: {
        root: {
          "--avatar-font-size": "fontSizes.sm",
          "--avatar-size": "sizes.9"
        }
      },
      md: {
        root: {
          "--avatar-font-size": "fontSizes.md",
          "--avatar-size": "sizes.10"
        }
      },
      lg: {
        root: {
          "--avatar-font-size": "fontSizes.md",
          "--avatar-size": "sizes.11"
        }
      },
      xl: {
        root: {
          "--avatar-font-size": "fontSizes.lg",
          "--avatar-size": "sizes.12"
        }
      },
      "2xl": {
        root: {
          "--avatar-font-size": "fontSizes.xl",
          "--avatar-size": "sizes.16"
        }
      }
    },
    variant: {
      solid: {
        root: {
          bg: "colorPalette.solid",
          color: "colorPalette.contrast"
        }
      },
      subtle: {
        root: {
          bg: "colorPalette.muted",
          color: "colorPalette.fg"
        }
      },
      outline: {
        root: {
          color: "colorPalette.fg",
          borderWidth: "1px",
          "--outline-shadow-legacy": "colors.colorPalette.muted",
          "--outline-shadow": "colors.colorPalette.border",
          borderColor: "var(--outline-shadow, var(--outline-shadow-legacy))"
        }
      }
    },
    shape: {
      square: {},
      rounded: {
        root: { "--avatar-radius": "radii.l3" }
      },
      full: {
        root: { "--avatar-radius": "radii.full" }
      }
    },
    borderless: {
      true: {
        root: {
          "&[data-group-item]": {
            borderWidth: "0px"
          }
        }
      }
    }
  },
  defaultVariants: {
    size: "md",
    shape: "full",
    variant: "subtle"
  }
});
const blockquoteSlotRecipe = defineSlotRecipe({
  className: "chakra-blockquote",
  slots: blockquoteAnatomy.keys(),
  base: {
    root: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: "2"
    },
    caption: {
      textStyle: "sm",
      color: "fg.muted"
    },
    icon: {
      boxSize: "5"
    }
  },
  variants: {
    justify: {
      start: {
        root: {
          alignItems: "flex-start",
          textAlign: "start"
        }
      },
      center: {
        root: {
          alignItems: "center",
          textAlign: "center"
        }
      },
      end: {
        root: {
          alignItems: "flex-end",
          textAlign: "end"
        }
      }
    },
    variant: {
      subtle: {
        root: {
          paddingX: "5",
          borderStartWidth: "4px",
          borderStartColor: "colorPalette.muted"
        },
        icon: {
          color: "colorPalette.fg"
        }
      },
      solid: {
        root: {
          paddingX: "5",
          borderStartWidth: "4px",
          borderStartColor: "colorPalette.solid"
        },
        icon: {
          color: "colorPalette.solid"
        }
      },
      plain: {
        root: {
          paddingX: "5"
        },
        icon: {
          color: "colorPalette.solid"
        }
      }
    }
  },
  defaultVariants: {
    variant: "subtle",
    justify: "start"
  }
});
const breadcrumbSlotRecipe = defineSlotRecipe({
  className: "chakra-breadcrumb",
  slots: breadcrumbAnatomy.keys(),
  base: {
    list: {
      display: "flex",
      alignItems: "center",
      wordBreak: "break-word",
      color: "fg.muted",
      listStyle: "none"
    },
    link: {
      outline: "0",
      textDecoration: "none",
      borderRadius: "l1",
      focusRing: "outside",
      display: "inline-flex",
      alignItems: "center",
      gap: "2"
    },
    item: {
      display: "inline-flex",
      alignItems: "center"
    },
    separator: {
      color: "fg.muted",
      opacity: "0.8",
      _icon: {
        boxSize: "1em"
      },
      _rtl: {
        rotate: "180deg"
      }
    },
    ellipsis: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      _icon: {
        boxSize: "1em"
      }
    }
  },
  variants: {
    variant: {
      underline: {
        link: {
          color: "colorPalette.fg",
          textDecoration: "underline",
          textUnderlineOffset: "0.2em",
          textDecorationColor: "colorPalette.muted"
        },
        currentLink: {
          color: "colorPalette.fg"
        }
      },
      plain: {
        link: {
          color: "fg.muted",
          _hover: { color: "fg" }
        },
        currentLink: {
          color: "fg"
        }
      }
    },
    size: {
      sm: {
        list: {
          gap: "1",
          textStyle: "xs"
        }
      },
      md: {
        list: {
          gap: "1.5",
          textStyle: "sm"
        }
      },
      lg: {
        list: {
          gap: "2",
          textStyle: "md"
        }
      }
    }
  },
  defaultVariants: {
    variant: "plain",
    size: "md"
  }
});
const cardSlotRecipe = defineSlotRecipe({
  className: "chakra-card",
  slots: cardAnatomy.keys(),
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      position: "relative",
      minWidth: "0",
      wordWrap: "break-word",
      borderRadius: "l3",
      color: "fg",
      textAlign: "start"
    },
    title: {
      fontWeight: "semibold"
    },
    description: {
      color: "fg.muted",
      fontSize: "sm"
    },
    header: {
      paddingInline: "var(--card-padding)",
      paddingTop: "var(--card-padding)",
      display: "flex",
      flexDirection: "column",
      gap: "1.5"
    },
    body: {
      padding: "var(--card-padding)",
      flex: "1",
      display: "flex",
      flexDirection: "column"
    },
    footer: {
      display: "flex",
      alignItems: "center",
      gap: "2",
      paddingInline: "var(--card-padding)",
      paddingBottom: "var(--card-padding)"
    }
  },
  variants: {
    size: {
      sm: {
        root: {
          "--card-padding": "spacing.4"
        },
        title: {
          textStyle: "md"
        }
      },
      md: {
        root: {
          "--card-padding": "spacing.6"
        },
        title: {
          textStyle: "lg"
        }
      },
      lg: {
        root: {
          "--card-padding": "spacing.7"
        },
        title: {
          textStyle: "xl"
        }
      }
    },
    variant: {
      elevated: {
        root: {
          bg: "bg.panel",
          boxShadow: "md"
        }
      },
      outline: {
        root: {
          bg: "bg.panel",
          borderWidth: "1px",
          borderColor: "border"
        }
      },
      subtle: {
        root: {
          bg: "bg.muted"
        }
      }
    }
  },
  defaultVariants: {
    variant: "outline",
    size: "md"
  }
});
const carouselSlotRecipe = defineSlotRecipe({
  className: "carousel",
  slots: carouselAnatomy.keys(),
  base: {
    root: {
      position: "relative",
      display: "flex",
      gap: "2",
      _horizontal: {
        flexDirection: "column"
      },
      _vertical: {
        flexDirection: "row"
      }
    },
    item: {
      _horizontal: {
        width: "100%"
      },
      _vertical: {
        height: "100%"
      }
    },
    control: {
      display: "flex",
      alignItems: "center",
      _horizontal: {
        flexDirection: "row",
        width: "100%"
      },
      _vertical: {
        flexDirection: "column",
        height: "100%"
      }
    },
    indicatorGroup: {
      display: "flex",
      justifyContent: "center",
      gap: "3",
      _horizontal: {
        flexDirection: "row"
      },
      _vertical: {
        flexDirection: "column"
      }
    },
    indicator: {
      width: "2.5",
      height: "2.5",
      borderRadius: "full",
      bg: "colorPalette.subtle",
      cursor: "button",
      _current: {
        bg: "colorPalette.solid"
      }
    }
  },
  defaultVariants: {}
});
const checkboxSlotRecipe = defineSlotRecipe({
  slots: checkboxAnatomy.keys(),
  className: "chakra-checkbox",
  base: {
    root: {
      display: "inline-flex",
      gap: "2",
      alignItems: "center",
      verticalAlign: "top",
      position: "relative"
    },
    control: checkmarkRecipe.base,
    label: {
      fontWeight: "medium",
      userSelect: "none",
      _disabled: {
        opacity: "0.5"
      }
    }
  },
  variants: {
    size: {
      xs: {
        root: { gap: "1.5" },
        label: { textStyle: "xs" },
        control: (_b = (_a = checkmarkRecipe.variants) == null ? void 0 : _a.size) == null ? void 0 : _b.xs
      },
      sm: {
        root: { gap: "2" },
        label: { textStyle: "sm" },
        control: (_d = (_c = checkmarkRecipe.variants) == null ? void 0 : _c.size) == null ? void 0 : _d.sm
      },
      md: {
        root: { gap: "2.5" },
        label: { textStyle: "sm" },
        control: (_f = (_e = checkmarkRecipe.variants) == null ? void 0 : _e.size) == null ? void 0 : _f.md
      },
      lg: {
        root: { gap: "3" },
        label: { textStyle: "md" },
        control: (_h = (_g = checkmarkRecipe.variants) == null ? void 0 : _g.size) == null ? void 0 : _h.lg
      }
    },
    variant: {
      outline: {
        control: (_j = (_i = checkmarkRecipe.variants) == null ? void 0 : _i.variant) == null ? void 0 : _j.outline
      },
      solid: {
        control: (_l = (_k = checkmarkRecipe.variants) == null ? void 0 : _k.variant) == null ? void 0 : _l.solid
      },
      subtle: {
        control: (_n = (_m = checkmarkRecipe.variants) == null ? void 0 : _m.variant) == null ? void 0 : _n.subtle
      }
    }
  },
  defaultVariants: {
    variant: "solid",
    size: "md"
  }
});
const checkboxCardSlotRecipe = defineSlotRecipe({
  slots: checkboxCardAnatomy.keys(),
  className: "chakra-checkbox-card",
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      userSelect: "none",
      position: "relative",
      borderRadius: "l2",
      flex: "1",
      focusVisibleRing: "outside",
      _disabled: {
        opacity: "0.8"
      },
      _invalid: {
        outline: "2px solid",
        outlineColor: "border.error"
      }
    },
    control: {
      display: "inline-flex",
      flex: "1",
      position: "relative",
      borderRadius: "inherit",
      justifyContent: "var(--checkbox-card-justify)",
      alignItems: "var(--checkbox-card-align)"
    },
    label: {
      fontWeight: "medium",
      display: "flex",
      alignItems: "center",
      gap: "2",
      flex: "1",
      _disabled: {
        opacity: "0.5"
      }
    },
    description: {
      opacity: "0.64",
      textStyle: "sm",
      _disabled: {
        opacity: "0.5"
      }
    },
    addon: {
      _disabled: {
        opacity: "0.5"
      }
    },
    indicator: checkmarkRecipe.base,
    content: {
      display: "flex",
      flexDirection: "column",
      flex: "1",
      gap: "1",
      justifyContent: "var(--checkbox-card-justify)",
      alignItems: "var(--checkbox-card-align)"
    }
  },
  variants: {
    size: {
      sm: {
        root: {
          textStyle: "sm"
        },
        control: {
          padding: "3",
          gap: "1.5"
        },
        addon: {
          px: "3",
          py: "1.5",
          borderTopWidth: "1px"
        },
        indicator: (_o = checkmarkRecipe.variants) == null ? void 0 : _o.size.sm
      },
      md: {
        root: {
          textStyle: "sm"
        },
        control: {
          padding: "4",
          gap: "2.5"
        },
        addon: {
          px: "4",
          py: "2",
          borderTopWidth: "1px"
        },
        indicator: (_p = checkmarkRecipe.variants) == null ? void 0 : _p.size.md
      },
      lg: {
        root: {
          textStyle: "md"
        },
        control: {
          padding: "4",
          gap: "3.5"
        },
        addon: {
          px: "4",
          py: "2",
          borderTopWidth: "1px"
        },
        indicator: (_q = checkmarkRecipe.variants) == null ? void 0 : _q.size.lg
      }
    },
    variant: {
      surface: {
        root: {
          borderWidth: "1px",
          borderColor: "border",
          _checked: {
            bg: "colorPalette.subtle",
            color: "colorPalette.fg",
            borderColor: "colorPalette.muted"
          },
          _disabled: {
            bg: "bg.muted"
          }
        },
        indicator: (_r = checkmarkRecipe.variants) == null ? void 0 : _r.variant.solid
      },
      subtle: {
        root: {
          bg: "bg.muted"
        },
        control: {
          _checked: {
            bg: "colorPalette.muted",
            color: "colorPalette.fg"
          }
        },
        indicator: (_s = checkmarkRecipe.variants) == null ? void 0 : _s.variant.plain
      },
      outline: {
        root: {
          borderWidth: "1px",
          borderColor: "border",
          _checked: {
            boxShadow: "0 0 0 1px var(--shadow-color)",
            boxShadowColor: "colorPalette.solid",
            borderColor: "colorPalette.solid"
          }
        },
        indicator: (_t = checkmarkRecipe.variants) == null ? void 0 : _t.variant.solid
      },
      solid: {
        root: {
          borderWidth: "1px",
          _checked: {
            bg: "colorPalette.solid",
            color: "colorPalette.contrast",
            borderColor: "colorPalette.solid"
          }
        },
        indicator: (_u = checkmarkRecipe.variants) == null ? void 0 : _u.variant.inverted
      }
    },
    justify: {
      start: {
        root: { "--checkbox-card-justify": "flex-start" }
      },
      end: {
        root: { "--checkbox-card-justify": "flex-end" }
      },
      center: {
        root: { "--checkbox-card-justify": "center" }
      }
    },
    align: {
      start: {
        root: { "--checkbox-card-align": "flex-start" },
        content: { textAlign: "start" }
      },
      end: {
        root: { "--checkbox-card-align": "flex-end" },
        content: { textAlign: "end" }
      },
      center: {
        root: { "--checkbox-card-align": "center" },
        content: { textAlign: "center" }
      }
    },
    orientation: {
      vertical: {
        control: { flexDirection: "column" }
      },
      horizontal: {
        control: { flexDirection: "row" }
      }
    }
  },
  defaultVariants: {
    size: "md",
    variant: "outline",
    align: "start",
    orientation: "horizontal"
  }
});
const codeBlockSlotRecipe = defineSlotRecipe({
  slots: codeBlockAnatomy.keys(),
  className: "code-block",
  base: {
    root: {
      colorPalette: "gray",
      rounded: "var(--code-block-radius)",
      overflow: "hidden",
      bg: "bg",
      color: "fg",
      borderWidth: "1px",
      "--code-block-max-height": "320px",
      "--code-block-bg": "colors.bg",
      "--code-block-fg": "colors.fg",
      "--code-block-obscured-opacity": "0.5",
      "--code-block-obscured-blur": "1px",
      "--code-block-line-number-width": "sizes.3",
      "--code-block-line-number-margin": "spacing.4",
      "--code-block-highlight-bg": "{colors.teal.focusRing/20}",
      "--code-block-highlight-border": "colors.teal.focusRing",
      "--code-block-highlight-added-bg": "{colors.green.focusRing/20}",
      "--code-block-highlight-added-border": "colors.green.focusRing",
      "--code-block-highlight-removed-bg": "{colors.red.focusRing/20}",
      "--code-block-highlight-removed-border": "colors.red.focusRing"
    },
    header: {
      display: "flex",
      alignItems: "center",
      gap: "2",
      position: "relative",
      px: "var(--code-block-padding)",
      minH: "var(--code-block-header-height)",
      mb: "calc(var(--code-block-padding) / 2 * -1)"
    },
    title: {
      display: "inline-flex",
      alignItems: "center",
      gap: "1.5",
      flex: "1",
      color: "fg.muted"
    },
    control: {
      gap: "1.5",
      display: "inline-flex",
      alignItems: "center"
    },
    footer: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "2",
      px: "var(--code-block-padding)",
      minH: "var(--code-block-header-height)"
    },
    content: {
      position: "relative",
      colorScheme: "dark",
      overflowX: "auto",
      overflowY: "hidden",
      borderBottomRadius: "var(--code-block-radius)",
      maxHeight: "var(--code-block-max-height)",
      "& ::selection": {
        bg: "blue.500/40"
      },
      _expanded: {
        maxHeight: "unset"
      }
    },
    overlay: {
      "--bg": "{colors.black/50}",
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "center",
      padding: "4",
      bgImage: "linear-gradient(0deg,var(--bg) 25%,transparent 100%)",
      color: "white",
      minH: "5rem",
      pos: "absolute",
      bottom: "0",
      insetInline: "0",
      zIndex: "1",
      fontWeight: "medium",
      _expanded: {
        display: "none"
      }
    },
    code: {
      fontFamily: "mono",
      lineHeight: "tall",
      whiteSpace: "pre",
      counterReset: "line 0"
    },
    codeText: {
      px: "var(--code-block-padding)",
      py: "var(--code-block-padding)",
      position: "relative",
      display: "block",
      width: "100%",
      "&[data-has-focused]": {
        "& [data-line]:not([data-focused])": {
          transitionProperty: "opacity, filter",
          transitionDuration: "moderate",
          transitionTimingFunction: "ease-in-out",
          opacity: "var(--code-block-obscured-opacity)",
          filter: "blur(var(--code-block-obscured-blur))"
        },
        "&:hover": {
          "--code-block-obscured-opacity": "1",
          "--code-block-obscured-blur": "0px"
        }
      },
      "&[data-has-line-numbers][data-plaintext]": {
        paddingInlineStart: "calc(var(--code-block-line-number-width) + var(--code-block-line-number-margin) + var(--code-block-padding))"
      },
      "& [data-line]": {
        position: "relative",
        paddingInlineEnd: "var(--code-block-padding)",
        "--highlight-bg": "var(--code-block-highlight-bg)",
        "--highlight-border": "var(--code-block-highlight-border)",
        "&[data-highlight], &[data-diff]": {
          display: "inline-block",
          width: "full",
          "&:after": {
            content: `''`,
            display: "block",
            position: "absolute",
            top: "0",
            insetStart: "calc(var(--code-block-padding) * -1)",
            insetEnd: "0px",
            width: "calc(100% + var(--code-block-padding) * 2)",
            height: "100%",
            bg: "var(--highlight-bg)",
            borderStartWidth: "2px",
            borderStartColor: "var(--highlight-border)"
          }
        },
        "&[data-diff='added']": {
          "--highlight-bg": "var(--code-block-highlight-added-bg)",
          "--highlight-border": "var(--code-block-highlight-added-border)"
        },
        "&[data-diff='removed']": {
          "--highlight-bg": "var(--code-block-highlight-removed-bg)",
          "--highlight-border": "var(--code-block-highlight-removed-border)"
        }
      },
      "&[data-word-wrap]": {
        "&[data-plaintext], & [data-line]": {
          whiteSpace: "pre-wrap",
          wordBreak: "break-all"
        }
      },
      "&[data-has-line-numbers]": {
        "--content": "counter(line)",
        "& [data-line]:before": {
          content: "var(--content)",
          counterIncrement: "line",
          width: "var(--code-block-line-number-width)",
          marginRight: "var(--code-block-line-number-margin)",
          display: "inline-block",
          textAlign: "end",
          userSelect: "none",
          whiteSpace: "nowrap",
          opacity: 0.4
        },
        "& [data-diff='added']:before": {
          content: "'+'"
        },
        "& [data-diff='removed']:before": {
          content: "'-'"
        }
      }
    }
  },
  variants: {
    size: {
      sm: {
        root: {
          "--code-block-padding": "spacing.4",
          "--code-block-radius": "radii.md",
          "--code-block-header-height": "sizes.8"
        },
        title: {
          textStyle: "xs"
        },
        code: {
          fontSize: "xs"
        }
      },
      md: {
        root: {
          "--code-block-padding": "spacing.4",
          "--code-block-radius": "radii.lg",
          "--code-block-header-height": "sizes.10"
        },
        title: {
          textStyle: "xs"
        },
        code: {
          fontSize: "sm"
        }
      },
      lg: {
        root: {
          "--code-block-padding": "spacing.5",
          "--code-block-radius": "radii.xl",
          "--code-block-header-height": "sizes.12"
        },
        title: {
          textStyle: "sm"
        },
        code: {
          fontSize: "sm"
        }
      }
    }
  },
  defaultVariants: {
    size: "md"
  }
});
const collapsibleSlotRecipe = defineSlotRecipe({
  slots: anatomy$o.keys(),
  className: "chakra-collapsible",
  base: {
    content: {
      overflow: "hidden",
      _open: {
        animationName: "expand-height, fade-in",
        animationDuration: "moderate",
        "&[data-has-collapsed-size]": {
          animationName: "expand-height"
        }
      },
      _closed: {
        animationName: "collapse-height, fade-out",
        animationDuration: "moderate",
        "&[data-has-collapsed-size]": {
          animationName: "collapse-height"
        }
      }
    }
  }
});
const colorPickerSlotRecipe = defineSlotRecipe({
  className: "colorPicker",
  slots: colorPickerAnatomy.keys(),
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      gap: "1.5"
    },
    label: {
      color: "fg",
      fontWeight: "medium",
      textStyle: "sm",
      _disabled: {
        opacity: "0.5"
      }
    },
    valueText: {
      textAlign: "start"
    },
    control: {
      display: "flex",
      alignItems: "center",
      flexDirection: "row",
      gap: "2",
      position: "relative"
    },
    swatchTrigger: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    },
    trigger: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "row",
      flexShrink: "0",
      gap: "2",
      textStyle: "sm",
      minH: "var(--input-height)",
      minW: "var(--input-height)",
      px: "1",
      rounded: "l2",
      _disabled: { opacity: "0.5" },
      "--focus-color": "colors.colorPalette.focusRing",
      "&:focus-visible": {
        borderColor: "var(--focus-color)",
        outline: "1px solid var(--focus-color)"
      },
      "&[data-fit-content]": {
        "--input-height": "unset",
        px: "0",
        border: "0"
      }
    },
    content: {
      display: "flex",
      flexDirection: "column",
      bg: "bg.panel",
      borderRadius: "l3",
      boxShadow: "lg",
      width: "64",
      p: "4",
      gap: "3",
      "--color-picker-z-index": "zIndex.popover",
      zIndex: "calc(var(--color-picker-z-index) + var(--layer-index, 0))",
      _open: {
        animationStyle: "slide-fade-in",
        animationDuration: "fast"
      },
      _closed: {
        animationStyle: "slide-fade-out",
        animationDuration: "faster"
      }
    },
    area: {
      height: "180px",
      borderRadius: "l2",
      overflow: "hidden"
    },
    areaThumb: {
      borderRadius: "full",
      height: "var(--thumb-size)",
      width: "var(--thumb-size)",
      borderWidth: "2px",
      borderColor: "white",
      shadow: "sm",
      focusVisibleRing: "mixed",
      focusRingColor: "white"
    },
    areaBackground: {
      height: "full"
    },
    channelSlider: {
      borderRadius: "l2",
      flex: "1"
    },
    channelSliderTrack: {
      height: "var(--slider-height)",
      borderRadius: "inherit",
      boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.1)"
    },
    channelText: {
      textStyle: "xs",
      color: "fg.muted",
      fontWeight: "medium",
      textTransform: "capitalize"
    },
    swatchGroup: {
      display: "flex",
      flexDirection: "row",
      flexWrap: "wrap",
      gap: "2"
    },
    swatch: {
      ...colorSwatchRecipe.base,
      borderRadius: "l1"
    },
    swatchIndicator: {
      color: "white",
      rounded: "full"
    },
    channelSliderThumb: {
      borderRadius: "full",
      height: "var(--thumb-size)",
      width: "var(--thumb-size)",
      borderWidth: "2px",
      borderColor: "white",
      shadow: "sm",
      transform: "translate(-50%, -50%)",
      focusVisibleRing: "outside",
      focusRingOffset: "1px"
    },
    channelInput: {
      ...inputRecipe.base,
      "&::-webkit-inner-spin-button, &::-webkit-outer-spin-button": {
        WebkitAppearance: "none",
        margin: 0
      }
    },
    formatSelect: {
      textStyle: "xs",
      textTransform: "uppercase",
      borderWidth: "1px",
      minH: "6",
      focusRing: "inside",
      rounded: "l2"
    },
    transparencyGrid: {
      borderRadius: "l2"
    },
    view: {
      display: "flex",
      flexDirection: "column",
      gap: "2"
    }
  },
  variants: {
    size: {
      "2xs": {
        channelInput: (_w = (_v = inputRecipe.variants) == null ? void 0 : _v.size) == null ? void 0 : _w["2xs"],
        swatch: { "--swatch-size": "sizes.4.5" },
        trigger: { "--input-height": "sizes.7" },
        area: { "--thumb-size": "sizes.3" },
        channelSlider: {
          "--slider-height": "sizes.3",
          "--thumb-size": "sizes.3"
        }
      },
      xs: {
        channelInput: (_y = (_x = inputRecipe.variants) == null ? void 0 : _x.size) == null ? void 0 : _y.xs,
        swatch: { "--swatch-size": "sizes.5" },
        trigger: { "--input-height": "sizes.8" },
        area: { "--thumb-size": "sizes.3.5" },
        channelSlider: {
          "--slider-height": "sizes.3.5",
          "--thumb-size": "sizes.3.5"
        }
      },
      sm: {
        channelInput: (_A = (_z = inputRecipe.variants) == null ? void 0 : _z.size) == null ? void 0 : _A.sm,
        swatch: { "--swatch-size": "sizes.6" },
        trigger: { "--input-height": "sizes.9" },
        area: { "--thumb-size": "sizes.3.5" },
        channelSlider: {
          "--slider-height": "sizes.3.5",
          "--thumb-size": "sizes.3.5"
        }
      },
      md: {
        channelInput: (_C = (_B = inputRecipe.variants) == null ? void 0 : _B.size) == null ? void 0 : _C.md,
        swatch: { "--swatch-size": "sizes.7" },
        trigger: { "--input-height": "sizes.10" },
        area: { "--thumb-size": "sizes.3.5" },
        channelSlider: {
          "--slider-height": "sizes.3.5",
          "--thumb-size": "sizes.3.5"
        }
      },
      lg: {
        channelInput: (_E = (_D = inputRecipe.variants) == null ? void 0 : _D.size) == null ? void 0 : _E.lg,
        swatch: { "--swatch-size": "sizes.7" },
        trigger: { "--input-height": "sizes.11" },
        area: { "--thumb-size": "sizes.3.5" },
        channelSlider: {
          "--slider-height": "sizes.3.5",
          "--thumb-size": "sizes.3.5"
        }
      },
      xl: {
        channelInput: (_G = (_F = inputRecipe.variants) == null ? void 0 : _F.size) == null ? void 0 : _G.xl,
        swatch: { "--swatch-size": "sizes.8" },
        trigger: { "--input-height": "sizes.12" },
        area: { "--thumb-size": "sizes.3.5" },
        channelSlider: {
          "--slider-height": "sizes.3.5",
          "--thumb-size": "sizes.3.5"
        }
      },
      "2xl": {
        channelInput: (_I = (_H = inputRecipe.variants) == null ? void 0 : _H.size) == null ? void 0 : _I["2xl"],
        swatch: { "--swatch-size": "sizes.10" },
        trigger: { "--input-height": "sizes.16" },
        area: { "--thumb-size": "sizes.3.5" },
        channelSlider: {
          "--slider-height": "sizes.3.5",
          "--thumb-size": "sizes.3.5"
        }
      }
    },
    variant: {
      outline: {
        channelInput: (_K = (_J = inputRecipe.variants) == null ? void 0 : _J.variant) == null ? void 0 : _K.outline,
        trigger: {
          borderWidth: "1px"
        }
      },
      subtle: {
        channelInput: (_M = (_L = inputRecipe.variants) == null ? void 0 : _L.variant) == null ? void 0 : _M.subtle,
        trigger: {
          borderWidth: "1px",
          borderColor: "transparent",
          bg: "bg.muted"
        }
      }
    }
  },
  defaultVariants: {
    size: "md",
    variant: "outline"
  }
});
const comboboxSlotRecipe = defineSlotRecipe({
  className: "chakra-combobox",
  slots: comboboxAnatomy.keys(),
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      gap: "1.5",
      width: "full"
    },
    label: {
      fontWeight: "medium",
      userSelect: "none",
      textStyle: "sm",
      _disabled: {
        layerStyle: "disabled"
      }
    },
    control: {
      pos: "relative",
      "--padding-factor": "1",
      "--combobox-input-padding-end": "var(--combobox-input-padding-x)",
      "&:has([data-part=trigger]), &:has([data-part=clear-trigger])": {
        "--combobox-input-padding-end": "calc(var(--combobox-input-height) * var(--padding-factor))"
      },
      "&:has([data-part=trigger]):has([data-part=clear-trigger]:not([hidden]))": {
        "--padding-factor": "1.5"
      }
    },
    input: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      background: "bg.panel",
      width: "full",
      minH: "var(--combobox-input-height)",
      ps: "var(--combobox-input-padding-x)",
      pe: "var(--combobox-input-padding-end)",
      "--input-height": "var(--combobox-input-height)",
      borderRadius: "l2",
      outline: 0,
      userSelect: "none",
      textAlign: "start",
      _placeholderShown: {
        color: "fg.muted"
      },
      _disabled: {
        layerStyle: "disabled"
      },
      "--focus-color": "colors.colorPalette.focusRing",
      "--error-color": "colors.border.error",
      _invalid: {
        focusRingColor: "var(--error-color)",
        borderColor: "var(--error-color)"
      }
    },
    trigger: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      "--input-height": "var(--combobox-input-height)"
    },
    clearTrigger: {
      color: "fg.muted",
      pointerEvents: "auto",
      focusVisibleRing: "inside",
      focusRingWidth: "2px",
      rounded: "l1"
    },
    indicatorGroup: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "1",
      pos: "absolute",
      insetEnd: "0",
      top: "0",
      bottom: "0",
      px: "var(--combobox-input-padding-x)",
      _icon: {
        boxSize: "var(--combobox-indicator-size)"
      },
      "[data-disabled] &": {
        opacity: 0.5
      }
    },
    content: {
      background: "bg.panel",
      display: "flex",
      flexDirection: "column",
      "--combobox-z-index": "zIndex.popover",
      zIndex: "calc(var(--combobox-z-index) + var(--layer-index, 0))",
      borderRadius: "l2",
      outline: 0,
      maxH: "96",
      overflowY: "auto",
      boxShadow: "md",
      _open: {
        animationStyle: "slide-fade-in",
        animationDuration: "fast"
      },
      _closed: {
        animationStyle: "slide-fade-out",
        animationDuration: "0s"
      },
      "&[data-empty]:not(:has([data-scope=combobox][data-part=empty]))": {
        opacity: 0
      }
    },
    item: {
      position: "relative",
      userSelect: "none",
      display: "flex",
      alignItems: "center",
      gap: "2",
      py: "var(--combobox-item-padding-y)",
      px: "var(--combobox-item-padding-x)",
      cursor: "option",
      justifyContent: "space-between",
      flex: "1",
      textAlign: "start",
      borderRadius: "l1",
      _highlighted: {
        bg: "bg.emphasized/60"
      },
      _disabled: {
        pointerEvents: "none",
        opacity: "0.5"
      },
      _icon: {
        boxSize: "var(--combobox-indicator-size)"
      }
    },
    empty: {
      py: "var(--combobox-item-padding-y)",
      px: "var(--combobox-item-padding-x)"
    },
    itemText: {
      flex: "1"
    },
    itemGroup: {
      pb: "var(--combobox-item-padding-y)",
      _last: {
        pb: "0"
      }
    },
    itemGroupLabel: {
      fontWeight: "medium",
      py: "var(--combobox-item-padding-y)",
      px: "var(--combobox-item-padding-x)"
    }
  },
  variants: {
    variant: {
      outline: {
        input: {
          bg: "transparent",
          borderWidth: "1px",
          borderColor: "border",
          focusVisibleRing: "inside"
        }
      },
      subtle: {
        input: {
          borderWidth: "1px",
          borderColor: "transparent",
          bg: "bg.muted",
          focusVisibleRing: "inside"
        }
      },
      flushed: {
        input: {
          bg: "transparent",
          borderBottomWidth: "1px",
          borderBottomColor: "border",
          borderRadius: "0",
          px: "0",
          _focusVisible: {
            borderColor: "var(--focus-color)",
            boxShadow: "0px 1px 0px 0px var(--focus-color)"
          }
        },
        indicatorGroup: {
          px: "0"
        }
      }
    },
    size: {
      xs: {
        root: {
          "--combobox-input-height": "sizes.8",
          "--combobox-input-padding-x": "spacing.2",
          "--combobox-indicator-size": "sizes.3.5"
        },
        input: {
          textStyle: "xs"
        },
        content: {
          "--combobox-item-padding-x": "spacing.1.5",
          "--combobox-item-padding-y": "spacing.1",
          "--combobox-indicator-size": "sizes.3.5",
          p: "1",
          textStyle: "xs"
        },
        trigger: {
          textStyle: "xs",
          gap: "1"
        }
      },
      sm: {
        root: {
          "--combobox-input-height": "sizes.9",
          "--combobox-input-padding-x": "spacing.2.5",
          "--combobox-indicator-size": "sizes.4"
        },
        input: {
          textStyle: "sm"
        },
        content: {
          "--combobox-item-padding-x": "spacing.2",
          "--combobox-item-padding-y": "spacing.1.5",
          "--combobox-indicator-size": "sizes.4",
          p: "1",
          textStyle: "sm"
        },
        trigger: {
          textStyle: "sm",
          gap: "1"
        }
      },
      md: {
        root: {
          "--combobox-input-height": "sizes.10",
          "--combobox-input-padding-x": "spacing.3",
          "--combobox-indicator-size": "sizes.4"
        },
        input: {
          textStyle: "sm"
        },
        content: {
          "--combobox-item-padding-x": "spacing.2",
          "--combobox-item-padding-y": "spacing.1.5",
          "--combobox-indicator-size": "sizes.4",
          p: "1",
          textStyle: "sm"
        },
        itemIndicator: {
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        },
        trigger: {
          textStyle: "sm",
          gap: "2"
        }
      },
      lg: {
        root: {
          "--combobox-input-height": "sizes.12",
          "--combobox-input-padding-x": "spacing.4",
          "--combobox-indicator-size": "sizes.5"
        },
        input: {
          textStyle: "md"
        },
        content: {
          "--combobox-item-padding-y": "spacing.2",
          "--combobox-item-padding-x": "spacing.3",
          "--combobox-indicator-size": "sizes.5",
          p: "1.5",
          textStyle: "md"
        },
        trigger: {
          textStyle: "md",
          py: "3",
          gap: "2"
        }
      }
    }
  },
  defaultVariants: {
    size: "md",
    variant: "outline"
  }
});
const dataListSlotRecipe = defineSlotRecipe({
  slots: dataListAnatomy.keys(),
  className: "chakra-data-list",
  base: {
    itemLabel: {
      display: "flex",
      alignItems: "center",
      gap: "1"
    },
    itemValue: {
      display: "flex",
      minWidth: "0",
      flex: "1"
    }
  },
  variants: {
    orientation: {
      horizontal: {
        root: {
          display: "flex",
          flexDirection: "column"
        },
        item: {
          display: "inline-flex",
          alignItems: "center",
          gap: "4"
        },
        itemLabel: {
          minWidth: "120px"
        }
      },
      vertical: {
        root: {
          display: "flex",
          flexDirection: "column"
        },
        item: {
          display: "flex",
          flexDirection: "column",
          gap: "1"
        }
      }
    },
    size: {
      sm: {
        root: {
          gap: "3"
        },
        item: {
          textStyle: "xs"
        }
      },
      md: {
        root: {
          gap: "4"
        },
        item: {
          textStyle: "sm"
        }
      },
      lg: {
        root: {
          gap: "5"
        },
        item: {
          textStyle: "md"
        }
      }
    },
    variant: {
      subtle: {
        itemLabel: {
          color: "fg.muted"
        }
      },
      bold: {
        itemLabel: {
          fontWeight: "medium"
        },
        itemValue: {
          color: "fg.muted"
        }
      }
    }
  },
  defaultVariants: {
    size: "md",
    orientation: "vertical",
    variant: "subtle"
  }
});
const dialogSlotRecipe = defineSlotRecipe({
  slots: dialogAnatomy.keys(),
  className: "chakra-dialog",
  base: {
    backdrop: {
      bg: "blackAlpha.500",
      pos: "fixed",
      left: 0,
      top: 0,
      w: "100dvw",
      h: "100dvh",
      zIndex: "var(--z-index)",
      _open: {
        animationName: "fade-in",
        animationDuration: "slow"
      },
      _closed: {
        animationName: "fade-out",
        animationDuration: "moderate"
      }
    },
    positioner: {
      display: "flex",
      width: "100dvw",
      height: "100dvh",
      position: "fixed",
      left: 0,
      top: 0,
      "--dialog-z-index": "zIndex.modal",
      zIndex: "calc(var(--dialog-z-index) + var(--layer-index, 0))",
      justifyContent: "center",
      overscrollBehaviorY: "none"
    },
    content: {
      display: "flex",
      flexDirection: "column",
      position: "relative",
      width: "100%",
      outline: 0,
      borderRadius: "l3",
      textStyle: "sm",
      my: "var(--dialog-margin, var(--dialog-base-margin))",
      "--dialog-z-index": "zIndex.modal",
      zIndex: "calc(var(--dialog-z-index) + var(--layer-index, 0))",
      bg: "bg.panel",
      boxShadow: "lg",
      _open: {
        animationDuration: "moderate"
      },
      _closed: {
        animationDuration: "faster"
      }
    },
    header: {
      display: "flex",
      gap: "2",
      flex: 0,
      px: "6",
      pt: "6",
      pb: "4"
    },
    body: {
      flex: "1",
      px: "6",
      pt: "2",
      pb: "6"
    },
    footer: {
      display: "flex",
      alignItems: "center",
      justifyContent: "flex-end",
      gap: "3",
      px: "6",
      pt: "2",
      pb: "4"
    },
    title: {
      textStyle: "lg",
      fontWeight: "semibold"
    },
    description: {
      color: "fg.muted"
    },
    closeTrigger: {
      pos: "absolute",
      top: "2",
      insetEnd: "2"
    }
  },
  variants: {
    placement: {
      center: {
        positioner: {
          alignItems: "center"
        },
        content: {
          "--dialog-base-margin": "auto",
          mx: "auto"
        }
      },
      top: {
        positioner: {
          alignItems: "flex-start"
        },
        content: {
          "--dialog-base-margin": "spacing.16",
          mx: "auto"
        }
      },
      bottom: {
        positioner: {
          alignItems: "flex-end"
        },
        content: {
          "--dialog-base-margin": "spacing.16",
          mx: "auto"
        }
      }
    },
    scrollBehavior: {
      inside: {
        positioner: {
          overflow: "hidden"
        },
        content: {
          maxH: "calc(100% - 7.5rem)"
        },
        body: {
          overflow: "auto"
        }
      },
      outside: {
        positioner: {
          overflow: "auto",
          pointerEvents: "auto"
        }
      }
    },
    size: {
      xs: {
        content: {
          maxW: "sm"
        }
      },
      sm: {
        content: {
          maxW: "md"
        }
      },
      md: {
        content: {
          maxW: "lg"
        }
      },
      lg: {
        content: {
          maxW: "2xl"
        }
      },
      xl: {
        content: {
          maxW: "4xl"
        }
      },
      cover: {
        positioner: {
          padding: "10"
        },
        content: {
          width: "100%",
          height: "100%",
          "--dialog-margin": "0"
        }
      },
      full: {
        content: {
          maxW: "100dvw",
          minH: "100dvh",
          "--dialog-margin": "0",
          borderRadius: "0"
        }
      }
    },
    motionPreset: {
      scale: {
        content: {
          _open: { animationName: "scale-in, fade-in" },
          _closed: { animationName: "scale-out, fade-out" }
        }
      },
      "slide-in-bottom": {
        content: {
          _open: { animationName: "slide-from-bottom, fade-in" },
          _closed: { animationName: "slide-to-bottom, fade-out" }
        }
      },
      "slide-in-top": {
        content: {
          _open: { animationName: "slide-from-top, fade-in" },
          _closed: { animationName: "slide-to-top, fade-out" }
        }
      },
      "slide-in-left": {
        content: {
          _open: { animationName: "slide-from-left, fade-in" },
          _closed: { animationName: "slide-to-left, fade-out" }
        }
      },
      "slide-in-right": {
        content: {
          _open: { animationName: "slide-from-right, fade-in" },
          _closed: { animationName: "slide-to-right, fade-out" }
        }
      },
      none: {}
    }
  },
  defaultVariants: {
    size: "md",
    scrollBehavior: "outside",
    placement: "top",
    motionPreset: "scale"
  }
});
const drawerSlotRecipe = defineSlotRecipe({
  slots: drawerAnatomy.keys(),
  className: "chakra-drawer",
  base: {
    backdrop: {
      bg: "blackAlpha.500",
      pos: "fixed",
      insetInlineStart: 0,
      top: 0,
      w: "100vw",
      h: "100dvh",
      zIndex: "overlay",
      _open: {
        animationName: "fade-in",
        animationDuration: "slow"
      },
      _closed: {
        animationName: "fade-out",
        animationDuration: "moderate"
      }
    },
    positioner: {
      display: "flex",
      width: "100vw",
      height: "100dvh",
      position: "fixed",
      insetInlineStart: 0,
      top: 0,
      zIndex: "modal",
      overscrollBehaviorY: "none"
    },
    content: {
      display: "flex",
      flexDirection: "column",
      position: "relative",
      width: "100%",
      outline: 0,
      zIndex: "modal",
      textStyle: "sm",
      maxH: "100dvh",
      color: "inherit",
      bg: "bg.panel",
      boxShadow: "lg",
      _open: {
        animationDuration: "slowest",
        animationTimingFunction: "ease-in-smooth"
      },
      _closed: {
        animationDuration: "slower",
        animationTimingFunction: "ease-in-smooth"
      }
    },
    header: {
      display: "flex",
      alignItems: "center",
      gap: "2",
      flex: 0,
      px: "6",
      pt: "6",
      pb: "4"
    },
    body: {
      px: "6",
      py: "2",
      flex: "1",
      overflow: "auto"
    },
    footer: {
      display: "flex",
      alignItems: "center",
      justifyContent: "flex-end",
      gap: "3",
      px: "6",
      pt: "2",
      pb: "4"
    },
    title: {
      flex: "1",
      textStyle: "lg",
      fontWeight: "semibold"
    },
    description: {
      color: "fg.muted"
    },
    closeTrigger: {
      pos: "absolute",
      top: "3",
      insetEnd: "2"
    }
  },
  variants: {
    size: {
      xs: {
        content: {
          maxW: "xs"
        }
      },
      sm: {
        content: {
          maxW: "md"
        }
      },
      md: {
        content: {
          maxW: "lg"
        }
      },
      lg: {
        content: {
          maxW: "2xl"
        }
      },
      xl: {
        content: {
          maxW: "4xl"
        }
      },
      full: {
        content: {
          maxW: "100vw",
          h: "100dvh"
        }
      }
    },
    placement: {
      start: {
        positioner: {
          justifyContent: "flex-start",
          alignItems: "stretch"
        },
        content: {
          _open: {
            animationName: {
              base: "slide-from-left-full, fade-in",
              _rtl: "slide-from-right-full, fade-in"
            }
          },
          _closed: {
            animationName: {
              base: "slide-to-left-full, fade-out",
              _rtl: "slide-to-right-full, fade-out"
            }
          }
        }
      },
      end: {
        positioner: {
          justifyContent: "flex-end",
          alignItems: "stretch"
        },
        content: {
          _open: {
            animationName: {
              base: "slide-from-right-full, fade-in",
              _rtl: "slide-from-left-full, fade-in"
            }
          },
          _closed: {
            animationName: {
              base: "slide-to-right-full, fade-out",
              _rtl: "slide-to-left-full, fade-out"
            }
          }
        }
      },
      top: {
        positioner: {
          justifyContent: "stretch",
          alignItems: "flex-start"
        },
        content: {
          maxW: "100%",
          _open: { animationName: "slide-from-top-full, fade-in" },
          _closed: { animationName: "slide-to-top-full, fade-out" }
        }
      },
      bottom: {
        positioner: {
          justifyContent: "stretch",
          alignItems: "flex-end"
        },
        content: {
          maxW: "100%",
          _open: { animationName: "slide-from-bottom-full, fade-in" },
          _closed: { animationName: "slide-to-bottom-full, fade-out" }
        }
      }
    },
    contained: {
      true: {
        positioner: {
          padding: "4"
        },
        content: {
          borderRadius: "l3"
        }
      }
    }
  },
  defaultVariants: {
    size: "xs",
    placement: "end"
  }
});
const sharedStyles = defineStyle({
  fontSize: "inherit",
  fontWeight: "inherit",
  textAlign: "inherit",
  bg: "transparent",
  borderRadius: "l2"
});
const editableSlotRecipe = defineSlotRecipe({
  slots: editableAnatomy.keys(),
  className: "chakra-editable",
  base: {
    root: {
      display: "inline-flex",
      alignItems: "center",
      position: "relative",
      gap: "1.5",
      width: "full"
    },
    preview: {
      ...sharedStyles,
      py: "1",
      px: "1",
      display: "inline-flex",
      alignItems: "center",
      transitionProperty: "common",
      transitionDuration: "moderate",
      cursor: "text",
      _hover: {
        bg: "bg.muted"
      },
      _disabled: {
        userSelect: "none"
      }
    },
    input: {
      ...sharedStyles,
      outline: "0",
      py: "1",
      px: "1",
      transitionProperty: "common",
      transitionDuration: "normal",
      width: "full",
      focusVisibleRing: "inside",
      focusRingWidth: "2px",
      _placeholder: { opacity: 0.6 }
    },
    control: {
      display: "inline-flex",
      alignItems: "center",
      gap: "1.5"
    }
  },
  variants: {
    size: {
      sm: {
        root: {
          textStyle: "sm"
        },
        preview: { minH: "8" },
        input: { minH: "8" }
      },
      md: {
        root: {
          textStyle: "sm"
        },
        preview: { minH: "9" },
        input: { minH: "9" }
      },
      lg: {
        root: {
          textStyle: "md"
        },
        preview: { minH: "10" },
        input: { minH: "10" }
      }
    }
  },
  defaultVariants: {
    size: "md"
  }
});
const emptyStateSlotRecipe = defineSlotRecipe({
  slots: emptyStateAnatomy.keys(),
  className: "chakra-empty-state",
  base: {
    root: {
      width: "full"
    },
    content: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center"
    },
    indicator: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "fg.subtle",
      _icon: {
        boxSize: "1em"
      }
    },
    title: {
      fontWeight: "semibold"
    },
    description: {
      textStyle: "sm",
      color: "fg.muted"
    }
  },
  variants: {
    size: {
      sm: {
        root: {
          px: "4",
          py: "6"
        },
        title: {
          textStyle: "md"
        },
        content: {
          gap: "4"
        },
        indicator: {
          textStyle: "2xl"
        }
      },
      md: {
        root: {
          px: "8",
          py: "12"
        },
        title: {
          textStyle: "lg"
        },
        content: {
          gap: "6"
        },
        indicator: {
          textStyle: "4xl"
        }
      },
      lg: {
        root: {
          px: "12",
          py: "16"
        },
        title: {
          textStyle: "xl"
        },
        content: {
          gap: "8"
        },
        indicator: {
          textStyle: "6xl"
        }
      }
    }
  },
  defaultVariants: {
    size: "md"
  }
});
const fieldSlotRecipe = defineSlotRecipe({
  className: "chakra-field",
  slots: fieldAnatomy.keys(),
  base: {
    requiredIndicator: {
      color: "fg.error",
      lineHeight: "1"
    },
    root: {
      display: "flex",
      width: "100%",
      position: "relative",
      gap: "1.5"
    },
    label: {
      display: "flex",
      alignItems: "center",
      textAlign: "start",
      textStyle: "sm",
      fontWeight: "medium",
      gap: "1",
      userSelect: "none",
      _disabled: {
        opacity: "0.5"
      }
    },
    errorText: {
      display: "inline-flex",
      alignItems: "center",
      fontWeight: "medium",
      gap: "1",
      color: "fg.error",
      textStyle: "xs"
    },
    helperText: {
      color: "fg.muted",
      textStyle: "xs"
    }
  },
  variants: {
    orientation: {
      vertical: {
        root: {
          flexDirection: "column",
          alignItems: "flex-start"
        }
      },
      horizontal: {
        root: {
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between"
        },
        label: {
          flex: "0 0 var(--field-label-width, 80px)"
        }
      }
    }
  },
  defaultVariants: {
    orientation: "vertical"
  }
});
const fieldsetSlotRecipe = defineSlotRecipe({
  className: "fieldset",
  slots: fieldsetAnatomy.keys(),
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      width: "full"
    },
    content: {
      display: "flex",
      flexDirection: "column",
      width: "full"
    },
    legend: {
      color: "fg",
      fontWeight: "medium",
      _disabled: {
        opacity: "0.5"
      }
    },
    helperText: {
      color: "fg.muted",
      textStyle: "sm"
    },
    errorText: {
      display: "inline-flex",
      alignItems: "center",
      color: "fg.error",
      gap: "2",
      fontWeight: "medium",
      textStyle: "sm"
    }
  },
  variants: {
    size: {
      sm: {
        root: { spaceY: "2" },
        content: { gap: "1.5" },
        legend: { textStyle: "sm" }
      },
      md: {
        root: { spaceY: "4" },
        content: { gap: "4" },
        legend: { textStyle: "sm" }
      },
      lg: {
        root: { spaceY: "6" },
        content: { gap: "4" },
        legend: { textStyle: "md" }
      }
    }
  },
  defaultVariants: {
    size: "md"
  }
});
const fileUploadSlotRecipe = defineSlotRecipe({
  className: "chakra-file-upload",
  slots: fileUploadAnatomy.keys(),
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      gap: "4",
      width: "100%",
      alignItems: "flex-start"
    },
    label: {
      fontWeight: "medium",
      textStyle: "sm"
    },
    dropzone: {
      background: "bg",
      borderRadius: "l3",
      borderWidth: "2px",
      borderStyle: "dashed",
      display: "flex",
      alignItems: "center",
      flexDirection: "column",
      gap: "4",
      justifyContent: "center",
      minHeight: "2xs",
      px: "3",
      py: "2",
      transition: "backgrounds",
      focusVisibleRing: "outside",
      _hover: {
        bg: "bg.subtle"
      },
      _dragging: {
        bg: "colorPalette.subtle",
        borderStyle: "solid",
        borderColor: "colorPalette.solid"
      }
    },
    dropzoneContent: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
      gap: "1",
      textStyle: "sm"
    },
    item: {
      pos: "relative",
      textStyle: "sm",
      animationName: "fade-in",
      animationDuration: "moderate",
      background: "bg",
      borderRadius: "l2",
      borderWidth: "1px",
      width: "100%",
      display: "flex",
      alignItems: "center",
      gap: "3",
      p: "4"
    },
    itemGroup: {
      width: "100%",
      display: "flex",
      flexDirection: "column",
      gap: "3",
      _empty: {
        display: "none"
      }
    },
    itemName: {
      color: "fg",
      fontWeight: "medium",
      lineClamp: "1"
    },
    itemContent: {
      display: "flex",
      flexDirection: "column",
      gap: "0.5",
      flex: "1"
    },
    itemSizeText: {
      color: "fg.muted",
      textStyle: "xs"
    },
    itemDeleteTrigger: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      alignSelf: "flex-start",
      boxSize: "5",
      p: "2px",
      color: "fg.muted",
      cursor: "button"
    },
    itemPreview: {
      color: "fg.muted",
      _icon: {
        boxSize: "4.5"
      }
    }
  },
  defaultVariants: {}
});
const hoverCardSlotRecipe = defineSlotRecipe({
  className: "chakra-hover-card",
  slots: anatomy$i.keys(),
  base: {
    content: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      textStyle: "sm",
      "--hovercard-bg": "colors.bg.panel",
      bg: "var(--hovercard-bg)",
      boxShadow: "lg",
      maxWidth: "80",
      borderRadius: "l3",
      zIndex: "popover",
      transformOrigin: "var(--transform-origin)",
      outline: "0",
      _open: {
        animationStyle: "slide-fade-in",
        animationDuration: "fast"
      },
      _closed: {
        animationStyle: "slide-fade-out",
        animationDuration: "faster"
      }
    },
    arrow: {
      "--arrow-size": "sizes.3",
      "--arrow-background": "var(--hovercard-bg)"
    },
    arrowTip: {
      borderTopWidth: "0.5px",
      borderLeftWidth: "0.5px"
    }
  },
  variants: {
    size: {
      xs: {
        content: {
          padding: "3"
        }
      },
      sm: {
        content: {
          padding: "4"
        }
      },
      md: {
        content: {
          padding: "5"
        }
      },
      lg: {
        content: {
          padding: "6"
        }
      }
    }
  },
  defaultVariants: {
    size: "md"
  }
});
const listSlotRecipe = defineSlotRecipe({
  className: "chakra-list",
  slots: listAnatomy.keys(),
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--list-gap)",
      "& :where(ul, ol)": {
        marginTop: "var(--list-gap)"
      }
    },
    item: {
      whiteSpace: "normal",
      display: "list-item"
    },
    indicator: {
      marginEnd: "2",
      minHeight: "1lh",
      flexShrink: 0,
      display: "inline-block",
      verticalAlign: "middle"
    }
  },
  variants: {
    variant: {
      marker: {
        root: {
          listStyle: "revert"
        },
        item: {
          _marker: {
            color: "fg.subtle"
          }
        }
      },
      plain: {
        item: {
          alignItems: "flex-start",
          display: "inline-flex"
        }
      }
    },
    align: {
      center: {
        item: { alignItems: "center" }
      },
      start: {
        item: { alignItems: "flex-start" }
      },
      end: {
        item: { alignItems: "flex-end" }
      }
    }
  },
  defaultVariants: {
    variant: "marker"
  }
});
const listboxSlotRecipe = defineSlotRecipe({
  className: "chakra-listbox",
  slots: listboxAnatomy.keys(),
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      gap: "1.5",
      width: "full"
    },
    content: {
      display: "flex",
      maxH: "96",
      p: "1",
      gap: "1",
      textStyle: "sm",
      outline: "none",
      scrollPadding: "1",
      _horizontal: {
        flexDirection: "row",
        overflowX: "auto"
      },
      _vertical: {
        flexDirection: "column",
        overflowY: "auto"
      },
      "--listbox-item-padding-x": "spacing.2",
      "--listbox-item-padding-y": "spacing.1.5"
    },
    item: {
      position: "relative",
      userSelect: "none",
      display: "flex",
      alignItems: "center",
      gap: "2",
      cursor: "pointer",
      justifyContent: "space-between",
      flex: "1",
      textAlign: "start",
      borderRadius: "l1",
      py: "var(--listbox-item-padding-y)",
      px: "var(--listbox-item-padding-x)",
      _highlighted: {
        outline: "2px solid",
        outlineColor: "border.emphasized"
      },
      _disabled: {
        pointerEvents: "none",
        opacity: "0.5"
      }
    },
    empty: {
      py: "var(--listbox-item-padding-y)",
      px: "var(--listbox-item-padding-x)"
    },
    itemText: {
      flex: "1"
    },
    itemGroup: {
      mt: "1.5",
      _first: { mt: "0" }
    },
    itemGroupLabel: {
      py: "1.5",
      px: "2",
      fontWeight: "medium"
    },
    label: {
      fontWeight: "medium",
      userSelect: "none",
      textStyle: "sm",
      _disabled: {
        layerStyle: "disabled"
      }
    },
    valueText: {
      lineClamp: "1",
      maxW: "80%"
    },
    itemIndicator: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      _icon: {
        boxSize: "4"
      }
    }
  },
  variants: {
    variant: {
      subtle: {
        content: {
          bg: "bg.panel",
          borderWidth: "1px",
          borderRadius: "l2"
        },
        item: {
          _hover: {
            bg: "bg.emphasized/60"
          },
          _selected: {
            bg: "bg.muted"
          }
        }
      },
      solid: {
        content: {
          bg: "bg.panel",
          borderWidth: "1px",
          borderRadius: "l2"
        },
        item: {
          _selected: {
            bg: "colorPalette.solid",
            color: "colorPalette.contrast"
          }
        }
      },
      plain: {}
    }
  },
  defaultVariants: {
    variant: "subtle"
  }
});
const menuSlotRecipe = defineSlotRecipe({
  className: "chakra-menu",
  slots: menuAnatomy.keys(),
  base: {
    content: {
      outline: 0,
      "--menu-bg": "colors.bg.panel",
      bg: "var(--menu-bg)",
      boxShadow: "lg",
      color: "fg",
      maxHeight: "var(--available-height)",
      "--menu-z-index": "zIndex.dropdown",
      zIndex: "calc(var(--menu-z-index) + var(--layer-index, 0))",
      borderRadius: "l2",
      overflow: "hidden",
      overflowY: "auto",
      _open: {
        animationStyle: "slide-fade-in",
        animationDuration: "fast"
      },
      _closed: {
        animationStyle: "slide-fade-out",
        animationDuration: "faster"
      }
    },
    item: {
      textDecoration: "none",
      color: "fg",
      userSelect: "none",
      borderRadius: "l1",
      width: "100%",
      display: "flex",
      cursor: "menuitem",
      alignItems: "center",
      textAlign: "start",
      position: "relative",
      flex: "0 0 auto",
      outline: 0,
      _disabled: {
        layerStyle: "disabled"
      },
      "&[data-type]": {
        ps: "8"
      }
    },
    itemText: {
      flex: "1"
    },
    itemIndicator: {
      position: "absolute",
      insetStart: "2",
      transform: "translateY(-50%)",
      top: "50%"
    },
    itemGroupLabel: {
      px: "2",
      py: "1.5",
      fontWeight: "semibold",
      textStyle: "sm"
    },
    indicator: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: "0"
    },
    itemCommand: {
      opacity: "0.6",
      textStyle: "xs",
      ms: "auto",
      ps: "4",
      letterSpacing: "widest",
      fontFamily: "inherit"
    },
    separator: {
      height: "1px",
      bg: "bg.muted",
      my: "1",
      mx: "-1"
    },
    arrow: {
      "--arrow-size": "sizes.3",
      "--arrow-background": "var(--menu-bg)"
    },
    arrowTip: {
      borderTopWidth: "1px",
      borderLeftWidth: "1px"
    }
  },
  variants: {
    variant: {
      subtle: {
        item: {
          _highlighted: {
            bg: "bg.emphasized/60"
          }
        }
      },
      solid: {
        item: {
          _highlighted: {
            bg: "colorPalette.solid",
            color: "colorPalette.contrast"
          }
        }
      }
    },
    size: {
      sm: {
        content: {
          minW: "8rem",
          padding: "1",
          scrollPadding: "1"
        },
        item: {
          gap: "1",
          textStyle: "xs",
          py: "1",
          px: "1.5"
        }
      },
      md: {
        content: {
          minW: "8rem",
          padding: "1.5",
          scrollPadding: "1.5"
        },
        item: {
          gap: "2",
          textStyle: "sm",
          py: "1.5",
          px: "2"
        }
      }
    }
  },
  defaultVariants: {
    size: "md",
    variant: "subtle"
  }
});
const selectSlotRecipe = defineSlotRecipe({
  className: "chakra-select",
  slots: selectAnatomy.keys(),
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      gap: "1.5",
      width: "full"
    },
    trigger: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      width: "full",
      minH: "var(--select-trigger-height)",
      "--input-height": "var(--select-trigger-height)",
      px: "var(--select-trigger-padding-x)",
      borderRadius: "l2",
      userSelect: "none",
      textAlign: "start",
      focusVisibleRing: "inside",
      _placeholderShown: {
        color: "fg.muted/80"
      },
      _disabled: {
        layerStyle: "disabled"
      },
      _invalid: {
        borderColor: "border.error"
      }
    },
    indicatorGroup: {
      display: "flex",
      alignItems: "center",
      gap: "1",
      pos: "absolute",
      insetEnd: "0",
      top: "0",
      bottom: "0",
      px: "var(--select-trigger-padding-x)",
      pointerEvents: "none"
    },
    indicator: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: { base: "fg.muted", _disabled: "fg.subtle", _invalid: "fg.error" }
    },
    content: {
      background: "bg.panel",
      display: "flex",
      flexDirection: "column",
      "--select-z-index": "zIndex.popover",
      zIndex: "calc(var(--select-z-index) + var(--layer-index, 0))",
      borderRadius: "l2",
      outline: 0,
      maxH: "96",
      overflowY: "auto",
      boxShadow: "md",
      _open: {
        animationStyle: "slide-fade-in",
        animationDuration: "fast"
      },
      _closed: {
        animationStyle: "slide-fade-out",
        animationDuration: "fastest"
      }
    },
    item: {
      position: "relative",
      userSelect: "none",
      display: "flex",
      alignItems: "center",
      gap: "2",
      cursor: "option",
      justifyContent: "space-between",
      flex: "1",
      textAlign: "start",
      borderRadius: "l1",
      _highlighted: {
        bg: "bg.emphasized/60"
      },
      _disabled: {
        pointerEvents: "none",
        opacity: "0.5"
      },
      _icon: {
        width: "4",
        height: "4"
      }
    },
    control: {
      pos: "relative"
    },
    itemText: {
      flex: "1"
    },
    itemGroup: {
      _first: { mt: "0" }
    },
    itemGroupLabel: {
      py: "1",
      fontWeight: "medium"
    },
    label: {
      fontWeight: "medium",
      userSelect: "none",
      textStyle: "sm",
      _disabled: {
        layerStyle: "disabled"
      }
    },
    valueText: {
      lineClamp: "1",
      maxW: "80%"
    },
    clearTrigger: {
      color: "fg.muted",
      pointerEvents: "auto",
      focusVisibleRing: "inside",
      focusRingWidth: "2px",
      rounded: "l1"
    }
  },
  variants: {
    variant: {
      outline: {
        trigger: {
          bg: "transparent",
          borderWidth: "1px",
          borderColor: "border",
          _expanded: {
            borderColor: "border.emphasized"
          }
        }
      },
      subtle: {
        trigger: {
          borderWidth: "1px",
          borderColor: "transparent",
          bg: "bg.muted"
        }
      },
      ghost: {
        trigger: {
          bg: "transparent",
          _expanded: {
            bg: "bg.muted"
          }
        }
      }
    },
    size: {
      xs: {
        root: {
          "--select-trigger-height": "sizes.8",
          "--select-trigger-padding-x": "spacing.2"
        },
        content: {
          p: "1",
          gap: "1",
          textStyle: "xs"
        },
        trigger: {
          textStyle: "xs",
          gap: "1"
        },
        item: {
          py: "1",
          px: "2"
        },
        itemGroupLabel: {
          py: "1",
          px: "2"
        },
        indicator: {
          _icon: {
            width: "3.5",
            height: "3.5"
          }
        }
      },
      sm: {
        root: {
          "--select-trigger-height": "sizes.9",
          "--select-trigger-padding-x": "spacing.2.5"
        },
        content: {
          p: "1",
          textStyle: "sm"
        },
        trigger: {
          textStyle: "sm",
          gap: "1"
        },
        indicator: {
          _icon: {
            width: "4",
            height: "4"
          }
        },
        item: {
          py: "1",
          px: "1.5"
        },
        itemGroup: {
          mt: "1"
        },
        itemGroupLabel: {
          py: "1",
          px: "1.5"
        }
      },
      md: {
        root: {
          "--select-trigger-height": "sizes.10",
          "--select-trigger-padding-x": "spacing.3"
        },
        content: {
          p: "1",
          textStyle: "sm"
        },
        itemGroup: {
          mt: "1.5"
        },
        item: {
          py: "1.5",
          px: "2"
        },
        itemIndicator: {
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        },
        itemGroupLabel: {
          py: "1.5",
          px: "2"
        },
        trigger: {
          textStyle: "sm",
          gap: "2"
        },
        indicator: {
          _icon: {
            width: "4",
            height: "4"
          }
        }
      },
      lg: {
        root: {
          "--select-trigger-height": "sizes.12",
          "--select-trigger-padding-x": "spacing.4"
        },
        content: {
          p: "1.5",
          textStyle: "md"
        },
        itemGroup: {
          mt: "2"
        },
        item: {
          py: "2",
          px: "3"
        },
        itemGroupLabel: {
          py: "2",
          px: "3"
        },
        trigger: {
          textStyle: "md",
          py: "3",
          gap: "2"
        },
        indicator: {
          _icon: {
            width: "5",
            height: "5"
          }
        }
      }
    }
  },
  defaultVariants: {
    size: "md",
    variant: "outline"
  }
});
const nativeSelectSlotRecipe = defineSlotRecipe({
  className: "chakra-native-select",
  slots: nativeSelectAnatomy.keys(),
  base: {
    root: {
      height: "fit-content",
      display: "flex",
      width: "100%",
      position: "relative"
    },
    field: {
      width: "100%",
      minWidth: "0",
      outline: "0",
      appearance: "none",
      borderRadius: "l2",
      "--error-color": "colors.border.error",
      "--input-height": "var(--select-field-height)",
      height: "var(--select-field-height)",
      _disabled: {
        layerStyle: "disabled"
      },
      _invalid: {
        focusRingColor: "var(--error-color)",
        borderColor: "var(--error-color)"
      },
      focusVisibleRing: "inside",
      lineHeight: "normal",
      "& > option, & > optgroup": {
        bg: "bg"
      }
    },
    indicator: {
      position: "absolute",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      pointerEvents: "none",
      top: "50%",
      transform: "translateY(-50%)",
      height: "100%",
      color: "fg.muted",
      _disabled: {
        opacity: "0.5"
      },
      _invalid: {
        color: "fg.error"
      },
      _icon: {
        width: "1em",
        height: "1em"
      }
    }
  },
  variants: {
    variant: {
      outline: {
        field: (_N = selectSlotRecipe.variants) == null ? void 0 : _N.variant.outline.trigger
      },
      subtle: {
        field: (_O = selectSlotRecipe.variants) == null ? void 0 : _O.variant.subtle.trigger
      },
      plain: {
        field: {
          bg: "transparent",
          color: "fg",
          focusRingWidth: "2px"
        }
      },
      ghost: {
        field: (_P = selectSlotRecipe.variants) == null ? void 0 : _P.variant.ghost.trigger
      }
    },
    size: {
      xs: {
        root: {
          "--select-field-height": "sizes.8"
        },
        field: {
          textStyle: "xs",
          ps: "2",
          pe: "6"
        },
        indicator: {
          textStyle: "sm",
          insetEnd: "1.5"
        }
      },
      sm: {
        root: {
          "--select-field-height": "sizes.9"
        },
        field: {
          textStyle: "sm",
          ps: "2.5",
          pe: "8"
        },
        indicator: {
          textStyle: "md",
          insetEnd: "2"
        }
      },
      md: {
        root: {
          "--select-field-height": "sizes.10"
        },
        field: {
          textStyle: "sm",
          ps: "3",
          pe: "8"
        },
        indicator: {
          textStyle: "lg",
          insetEnd: "2"
        }
      },
      lg: {
        root: {
          "--select-field-height": "sizes.11"
        },
        field: {
          textStyle: "md",
          ps: "4",
          pe: "8"
        },
        indicator: {
          textStyle: "xl",
          insetEnd: "3"
        }
      },
      xl: {
        root: {
          "--select-field-height": "sizes.12"
        },
        field: {
          textStyle: "md",
          ps: "4.5",
          pe: "10"
        },
        indicator: {
          textStyle: "xl",
          insetEnd: "3"
        }
      }
    }
  },
  defaultVariants: selectSlotRecipe.defaultVariants
});
const triggerStyle = defineStyle({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flex: "1",
  userSelect: "none",
  cursor: "button",
  lineHeight: "1",
  color: "fg.muted",
  "--stepper-base-radius": "radii.l1",
  "--stepper-radius": "calc(var(--stepper-base-radius) + 1px)",
  _icon: {
    boxSize: "1em"
  },
  _disabled: {
    opacity: "0.5"
  },
  _hover: {
    bg: "bg.muted"
  },
  _active: {
    bg: "bg.emphasized"
  }
});
const numberInputSlotRecipe = defineSlotRecipe({
  className: "chakra-number-input",
  slots: anatomy$f.keys(),
  base: {
    root: {
      position: "relative",
      zIndex: "0",
      isolation: "isolate"
    },
    input: {
      ...inputRecipe.base,
      verticalAlign: "top",
      pe: "calc(var(--stepper-width) + 0.5rem)"
    },
    control: {
      display: "flex",
      flexDirection: "column",
      position: "absolute",
      top: "0",
      insetEnd: "0px",
      margin: "1px",
      width: "var(--stepper-width)",
      height: "calc(100% - 2px)",
      zIndex: "1",
      borderStartWidth: "1px",
      divideY: "1px"
    },
    incrementTrigger: {
      ...triggerStyle,
      borderTopEndRadius: "var(--stepper-radius)"
    },
    decrementTrigger: {
      ...triggerStyle,
      borderBottomEndRadius: "var(--stepper-radius)"
    },
    valueText: {
      fontWeight: "medium",
      fontFeatureSettings: "pnum",
      fontVariantNumeric: "proportional-nums"
    }
  },
  variants: {
    size: {
      xs: {
        input: inputRecipe.variants.size.xs,
        control: {
          fontSize: "2xs",
          "--stepper-width": "sizes.4"
        }
      },
      sm: {
        input: inputRecipe.variants.size.sm,
        control: {
          fontSize: "xs",
          "--stepper-width": "sizes.5"
        }
      },
      md: {
        input: inputRecipe.variants.size.md,
        control: {
          fontSize: "sm",
          "--stepper-width": "sizes.6"
        }
      },
      lg: {
        input: inputRecipe.variants.size.lg,
        control: {
          fontSize: "sm",
          "--stepper-width": "sizes.6"
        }
      }
    },
    variant: mapEntries(inputRecipe.variants.variant, (key, variantStyles) => [
      key,
      { input: variantStyles }
    ])
  },
  defaultVariants: {
    size: "md",
    variant: "outline"
  }
});
const { variants, defaultVariants } = inputRecipe;
const pinInputSlotRecipe = defineSlotRecipe({
  className: "chakra-pin-input",
  slots: anatomy$e.keys(),
  base: {
    input: {
      ...inputRecipe.base,
      textAlign: "center",
      width: "var(--input-height)"
    },
    control: {
      display: "inline-flex",
      gap: "2",
      isolation: "isolate"
    }
  },
  variants: {
    size: mapEntries(variants.size, (key, value) => [
      key,
      { input: { ...value, px: "1" } }
    ]),
    variant: mapEntries(variants.variant, (key, value) => [
      key,
      { input: value }
    ]),
    attached: {
      true: {
        control: {
          gap: "0",
          spaceX: "-1px"
        },
        input: {
          _notFirst: { borderStartRadius: "0" },
          _notLast: { borderEndRadius: "0" },
          _focusVisible: { zIndex: "1" }
        }
      }
    }
  },
  defaultVariants
});
const popoverSlotRecipe = defineSlotRecipe({
  className: "chakra-popover",
  slots: popoverAnatomy.keys(),
  base: {
    content: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      textStyle: "sm",
      "--popover-bg": "colors.bg.panel",
      bg: "var(--popover-bg)",
      boxShadow: "lg",
      "--popover-size": "sizes.xs",
      "--popover-mobile-size": "calc(100dvw - 1rem)",
      width: {
        base: "min(var(--popover-mobile-size), var(--popover-size))",
        sm: "var(--popover-size)"
      },
      borderRadius: "l3",
      "--popover-z-index": "zIndex.popover",
      zIndex: "calc(var(--popover-z-index) + var(--layer-index, 0))",
      outline: "0",
      transformOrigin: "var(--transform-origin)",
      maxHeight: "var(--available-height)",
      _open: {
        animationStyle: "scale-fade-in",
        animationDuration: "fast"
      },
      _closed: {
        animationStyle: "scale-fade-out",
        animationDuration: "faster"
      }
    },
    header: {
      paddingInline: "var(--popover-padding)",
      paddingTop: "var(--popover-padding)"
    },
    body: {
      padding: "var(--popover-padding)",
      flex: "1"
    },
    footer: {
      display: "flex",
      alignItems: "center",
      paddingInline: "var(--popover-padding)",
      paddingBottom: "var(--popover-padding)"
    },
    arrow: {
      "--arrow-size": "sizes.3",
      "--arrow-background": "var(--popover-bg)"
    },
    arrowTip: {
      borderTopWidth: "1px",
      borderLeftWidth: "1px"
    }
  },
  variants: {
    size: {
      xs: {
        content: {
          "--popover-padding": "spacing.3"
        }
      },
      sm: {
        content: {
          "--popover-padding": "spacing.4"
        }
      },
      md: {
        content: {
          "--popover-padding": "spacing.5"
        }
      },
      lg: {
        content: {
          "--popover-padding": "spacing.6"
        }
      }
    }
  },
  defaultVariants: {
    size: "md"
  }
});
const progressSlotRecipe = defineSlotRecipe({
  slots: anatomy$c.keys(),
  className: "chakra-progress",
  base: {
    root: {
      textStyle: "sm",
      position: "relative"
    },
    track: {
      overflow: "hidden",
      position: "relative"
    },
    range: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      transitionProperty: "width, height",
      transitionDuration: "slow",
      height: "100%",
      bgColor: "var(--track-color)",
      _indeterminate: {
        "--animate-from-x": "-40%",
        "--animate-to-x": "100%",
        position: "absolute",
        willChange: "left",
        minWidth: "50%",
        animation: "position 1s ease infinite normal none running",
        backgroundImage: `linear-gradient(to right, transparent 0%, var(--track-color) 50%, transparent 100%)`
      }
    },
    label: {
      display: "inline-flex",
      fontWeight: "medium",
      alignItems: "center",
      gap: "1"
    },
    valueText: {
      textStyle: "xs",
      lineHeight: "1",
      fontWeight: "medium"
    }
  },
  variants: {
    variant: {
      outline: {
        track: {
          shadow: "inset",
          bgColor: "bg.muted"
        },
        range: {
          bgColor: "colorPalette.solid"
        }
      },
      subtle: {
        track: {
          bgColor: "colorPalette.muted"
        },
        range: {
          bgColor: "colorPalette.solid/72"
        }
      }
    },
    shape: {
      square: {},
      rounded: {
        track: {
          borderRadius: "l1"
        }
      },
      full: {
        track: {
          borderRadius: "full"
        }
      }
    },
    striped: {
      true: {
        range: {
          backgroundImage: `linear-gradient(45deg, var(--stripe-color) 25%, transparent 25%, transparent 50%, var(--stripe-color) 50%, var(--stripe-color) 75%, transparent 75%, transparent)`,
          backgroundSize: `var(--stripe-size) var(--stripe-size)`,
          "--stripe-size": "1rem",
          "--stripe-color": {
            _light: "rgba(255, 255, 255, 0.3)",
            _dark: "rgba(0, 0, 0, 0.3)"
          }
        }
      }
    },
    animated: {
      true: {
        range: {
          "--animate-from": "var(--stripe-size)",
          animation: "bg-position 1s linear infinite"
        }
      }
    },
    size: {
      xs: {
        track: { h: "1.5" }
      },
      sm: {
        track: { h: "2" }
      },
      md: {
        track: { h: "2.5" }
      },
      lg: {
        track: { h: "3" }
      },
      xl: {
        track: { h: "4" }
      }
    }
  },
  defaultVariants: {
    variant: "outline",
    size: "md",
    shape: "rounded"
  }
});
const progressCircleSlotRecipe = defineSlotRecipe({
  className: "chakra-progress-circle",
  slots: anatomy$c.keys(),
  base: {
    root: {
      display: "inline-flex",
      textStyle: "sm",
      position: "relative"
    },
    circle: {
      _indeterminate: {
        animation: "spin 2s linear infinite"
      }
    },
    circleTrack: {
      "--track-color": "colors.colorPalette.muted",
      stroke: "var(--track-color)"
    },
    circleRange: {
      stroke: "colorPalette.solid",
      transitionProperty: "stroke-dashoffset, stroke-dasharray",
      transitionDuration: "0.6s",
      _indeterminate: {
        animation: "circular-progress 1.5s linear infinite"
      }
    },
    label: {
      display: "inline-flex"
    },
    valueText: {
      lineHeight: "1",
      fontWeight: "medium",
      letterSpacing: "tight",
      fontVariantNumeric: "tabular-nums"
    }
  },
  variants: {
    size: {
      xs: {
        circle: {
          "--size": "24px",
          "--thickness": "4px"
        },
        valueText: {
          textStyle: "2xs"
        }
      },
      sm: {
        circle: {
          "--size": "32px",
          "--thickness": "5px"
        },
        valueText: {
          textStyle: "2xs"
        }
      },
      md: {
        circle: {
          "--size": "40px",
          "--thickness": "6px"
        },
        valueText: {
          textStyle: "xs"
        }
      },
      lg: {
        circle: {
          "--size": "48px",
          "--thickness": "7px"
        },
        valueText: {
          textStyle: "sm"
        }
      },
      xl: {
        circle: {
          "--size": "64px",
          "--thickness": "8px"
        },
        valueText: {
          textStyle: "sm"
        }
      }
    }
  },
  defaultVariants: {
    size: "md"
  }
});
const qrCodeSlotRecipe = defineSlotRecipe({
  slots: anatomy$b.keys(),
  className: "chakra-qr-code",
  base: {
    root: {
      position: "relative",
      width: "fit-content",
      "--qr-code-overlay-size": "calc(var(--qr-code-size) / 3)"
    },
    frame: {
      width: "var(--qr-code-size)",
      height: "var(--qr-code-size)",
      fill: "currentColor"
    },
    overlay: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "var(--qr-code-overlay-size)",
      height: "var(--qr-code-overlay-size)",
      padding: "1",
      bg: "bg",
      rounded: "l1"
    }
  },
  variants: {
    size: {
      "2xs": {
        root: { "--qr-code-size": "40px" }
      },
      xs: {
        root: { "--qr-code-size": "64px" }
      },
      sm: {
        root: { "--qr-code-size": "80px" }
      },
      md: {
        root: { "--qr-code-size": "120px" }
      },
      lg: {
        root: { "--qr-code-size": "160px" }
      },
      xl: {
        root: { "--qr-code-size": "200px" }
      },
      "2xl": {
        root: { "--qr-code-size": "240px" }
      },
      full: {
        root: { "--qr-code-size": "100%" }
      }
    }
  },
  defaultVariants: {
    size: "md"
  }
});
const radioCardSlotRecipe = defineSlotRecipe({
  className: "chakra-radio-card",
  slots: radioCardAnatomy.keys(),
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      gap: "1.5",
      isolation: "isolate"
    },
    item: {
      flex: "1",
      display: "flex",
      flexDirection: "column",
      userSelect: "none",
      position: "relative",
      borderRadius: "l2",
      _focus: {
        bg: "colorPalette.muted/20"
      },
      _disabled: {
        opacity: "0.8",
        borderColor: "border.disabled"
      },
      _checked: {
        zIndex: "1"
      }
    },
    label: {
      display: "inline-flex",
      fontWeight: "medium",
      textStyle: "sm",
      _disabled: {
        opacity: "0.5"
      }
    },
    itemText: {
      fontWeight: "medium",
      flex: "1"
    },
    itemDescription: {
      opacity: "0.64",
      textStyle: "sm"
    },
    itemControl: {
      display: "inline-flex",
      flex: "1",
      pos: "relative",
      rounded: "inherit",
      justifyContent: "var(--radio-card-justify)",
      alignItems: "var(--radio-card-align)",
      _disabled: {
        bg: "bg.muted"
      }
    },
    itemIndicator: radiomarkRecipe.base,
    itemAddon: {
      roundedBottom: "inherit",
      _disabled: {
        color: "fg.muted"
      }
    },
    itemContent: {
      display: "flex",
      flexDirection: "column",
      flex: "1",
      gap: "1",
      justifyContent: "var(--radio-card-justify)",
      alignItems: "var(--radio-card-align)"
    }
  },
  variants: {
    size: {
      sm: {
        item: {
          textStyle: "sm"
        },
        itemControl: {
          padding: "3",
          gap: "1.5"
        },
        itemAddon: {
          px: "3",
          py: "1.5",
          borderTopWidth: "1px"
        },
        itemIndicator: (_Q = radiomarkRecipe.variants) == null ? void 0 : _Q.size.sm
      },
      md: {
        item: {
          textStyle: "sm"
        },
        itemControl: {
          padding: "4",
          gap: "2.5"
        },
        itemAddon: {
          px: "4",
          py: "2",
          borderTopWidth: "1px"
        },
        itemIndicator: (_R = radiomarkRecipe.variants) == null ? void 0 : _R.size.md
      },
      lg: {
        item: {
          textStyle: "md"
        },
        itemControl: {
          padding: "4",
          gap: "3.5"
        },
        itemAddon: {
          px: "4",
          py: "2",
          borderTopWidth: "1px"
        },
        itemIndicator: (_S = radiomarkRecipe.variants) == null ? void 0 : _S.size.lg
      }
    },
    variant: {
      surface: {
        item: {
          borderWidth: "1px",
          _checked: {
            bg: "colorPalette.subtle",
            color: "colorPalette.fg",
            borderColor: "colorPalette.muted"
          }
        },
        itemIndicator: (_T = radiomarkRecipe.variants) == null ? void 0 : _T.variant.solid
      },
      subtle: {
        item: {
          bg: "bg.muted"
        },
        itemControl: {
          _checked: {
            bg: "colorPalette.muted",
            color: "colorPalette.fg"
          }
        },
        itemIndicator: (_U = radiomarkRecipe.variants) == null ? void 0 : _U.variant.outline
      },
      outline: {
        item: {
          borderWidth: "1px",
          _checked: {
            boxShadow: "0 0 0 1px var(--shadow-color)",
            boxShadowColor: "colorPalette.solid",
            borderColor: "colorPalette.solid"
          }
        },
        itemIndicator: (_V = radiomarkRecipe.variants) == null ? void 0 : _V.variant.solid
      },
      solid: {
        item: {
          borderWidth: "1px",
          _checked: {
            bg: "colorPalette.solid",
            color: "colorPalette.contrast",
            borderColor: "colorPalette.solid"
          }
        },
        itemIndicator: (_W = radiomarkRecipe.variants) == null ? void 0 : _W.variant.inverted
      }
    },
    justify: {
      start: {
        item: { "--radio-card-justify": "flex-start" }
      },
      end: {
        item: { "--radio-card-justify": "flex-end" }
      },
      center: {
        item: { "--radio-card-justify": "center" }
      }
    },
    align: {
      start: {
        item: { "--radio-card-align": "flex-start" },
        itemControl: { textAlign: "start" }
      },
      end: {
        item: { "--radio-card-align": "flex-end" },
        itemControl: { textAlign: "end" }
      },
      center: {
        item: { "--radio-card-align": "center" },
        itemControl: { textAlign: "center" }
      }
    },
    orientation: {
      vertical: {
        itemControl: { flexDirection: "column" }
      },
      horizontal: {
        itemControl: { flexDirection: "row" }
      }
    }
  },
  defaultVariants: {
    size: "md",
    variant: "outline",
    align: "start",
    orientation: "horizontal"
  }
});
const radioGroupSlotRecipe = defineSlotRecipe({
  className: "chakra-radio-group",
  slots: radioGroupAnatomy.keys(),
  base: {
    item: {
      display: "inline-flex",
      alignItems: "center",
      position: "relative",
      fontWeight: "medium",
      _disabled: {
        cursor: "disabled"
      }
    },
    itemControl: radiomarkRecipe.base,
    label: {
      userSelect: "none",
      textStyle: "sm",
      _disabled: {
        opacity: "0.5"
      }
    }
  },
  variants: {
    variant: {
      outline: {
        itemControl: (_Y = (_X = radiomarkRecipe.variants) == null ? void 0 : _X.variant) == null ? void 0 : _Y.outline
      },
      subtle: {
        itemControl: (__ = (_Z = radiomarkRecipe.variants) == null ? void 0 : _Z.variant) == null ? void 0 : __.subtle
      },
      solid: {
        itemControl: (_aa = (_$ = radiomarkRecipe.variants) == null ? void 0 : _$.variant) == null ? void 0 : _aa.solid
      }
    },
    size: {
      xs: {
        item: { textStyle: "xs", gap: "1.5" },
        itemControl: (_ca = (_ba = radiomarkRecipe.variants) == null ? void 0 : _ba.size) == null ? void 0 : _ca.xs
      },
      sm: {
        item: { textStyle: "sm", gap: "2" },
        itemControl: (_ea = (_da = radiomarkRecipe.variants) == null ? void 0 : _da.size) == null ? void 0 : _ea.sm
      },
      md: {
        item: { textStyle: "sm", gap: "2.5" },
        itemControl: (_ga = (_fa = radiomarkRecipe.variants) == null ? void 0 : _fa.size) == null ? void 0 : _ga.md
      },
      lg: {
        item: { textStyle: "md", gap: "3" },
        itemControl: (_ia = (_ha = radiomarkRecipe.variants) == null ? void 0 : _ha.size) == null ? void 0 : _ia.lg
      }
    }
  },
  defaultVariants: {
    size: "md",
    variant: "solid"
  }
});
const ratingGroupSlotRecipe = defineSlotRecipe({
  className: "chakra-rating-group",
  slots: ratingGroupAnatomy.keys(),
  base: {
    root: {
      display: "inline-flex"
    },
    control: {
      display: "inline-flex",
      alignItems: "center"
    },
    item: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      userSelect: "none"
    },
    itemIndicator: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: "1em",
      height: "1em",
      position: "relative",
      "--clip-path": { base: "inset(0 50% 0 0)", _rtl: "inset(0 0 0 50%)" },
      _icon: {
        stroke: "currentColor",
        width: "100%",
        height: "100%",
        display: "inline-block",
        flexShrink: 0,
        position: "absolute",
        left: 0,
        top: 0
      },
      "& [data-bg]": {
        color: "bg.emphasized"
      },
      "& [data-fg]": {
        color: "transparent"
      },
      "&[data-highlighted]:not([data-half])": {
        "& [data-fg]": {
          color: "colorPalette.solid"
        }
      },
      "&[data-half]": {
        "& [data-fg]": {
          color: "colorPalette.solid",
          clipPath: "var(--clip-path)"
        }
      }
    }
  },
  variants: {
    size: {
      xs: {
        item: {
          textStyle: "sm"
        }
      },
      sm: {
        item: {
          textStyle: "md"
        }
      },
      md: {
        item: {
          textStyle: "xl"
        }
      },
      lg: {
        item: {
          textStyle: "2xl"
        }
      }
    }
  },
  defaultVariants: {
    size: "md"
  }
});
const scrollAreaSlotRecipe = defineSlotRecipe({
  className: "chakra-scroll-area",
  slots: anatomy$8.keys(),
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      width: "100%",
      height: "100%",
      position: "relative",
      overflow: "hidden",
      "--scrollbar-margin": "2px",
      "--scrollbar-click-area": "calc(var(--scrollbar-size) + calc(var(--scrollbar-margin) * 2))"
    },
    viewport: {
      display: "flex",
      flexDirection: "column",
      height: "100%",
      width: "100%",
      borderRadius: "inherit",
      WebkitOverflowScrolling: "touch",
      scrollbarWidth: "none",
      "&::-webkit-scrollbar": {
        display: "none"
      }
    },
    content: {
      minWidth: "100%"
    },
    scrollbar: {
      display: "flex",
      userSelect: "none",
      touchAction: "none",
      borderRadius: "full",
      colorPalette: "gray",
      transition: "opacity 150ms 300ms",
      position: "relative",
      margin: "var(--scrollbar-margin)",
      "&:not([data-overflow-x], [data-overflow-y])": {
        display: "none"
      },
      bg: "{colors.colorPalette.solid/10}",
      "--thumb-bg": "{colors.colorPalette.solid/25}",
      "&:is(:hover, :active)": {
        "--thumb-bg": "{colors.colorPalette.solid/50}"
      },
      _before: {
        content: '""',
        position: "absolute"
      },
      _vertical: {
        width: "var(--scrollbar-size)",
        flexDirection: "column",
        "&::before": {
          width: "var(--scrollbar-click-area)",
          height: "100%",
          insetInlineStart: "calc(var(--scrollbar-margin) * -1)"
        }
      },
      _horizontal: {
        height: "var(--scrollbar-size)",
        flexDirection: "row",
        "&::before": {
          height: "var(--scrollbar-click-area)",
          width: "100%",
          top: "calc(var(--scrollbar-margin) * -1)"
        }
      }
    },
    thumb: {
      borderRadius: "inherit",
      bg: "var(--thumb-bg)",
      transition: "backgrounds",
      _vertical: { width: "full" },
      _horizontal: { height: "full" }
    },
    corner: {
      bg: "bg.muted",
      margin: "var(--scrollbar-margin)",
      opacity: 0,
      transition: "opacity 150ms 300ms",
      "&[data-hover]": {
        transitionDelay: "0ms",
        opacity: 1
      }
    }
  },
  variants: {
    variant: {
      hover: {
        scrollbar: {
          opacity: "0",
          "&[data-hover], &[data-scrolling]": {
            opacity: "1",
            transitionDuration: "faster",
            transitionDelay: "0ms"
          }
        }
      },
      always: {
        scrollbar: {
          opacity: "1"
        }
      }
    },
    size: {
      xs: {
        root: {
          "--scrollbar-size": "sizes.1"
        }
      },
      sm: {
        root: {
          "--scrollbar-size": "sizes.1.5"
        }
      },
      md: {
        root: {
          "--scrollbar-size": "sizes.2"
        }
      },
      lg: {
        root: {
          "--scrollbar-size": "sizes.3"
        }
      }
    }
  },
  defaultVariants: {
    size: "md",
    variant: "hover"
  }
});
const segmentGroupSlotRecipe = defineSlotRecipe({
  className: "chakra-segment-group",
  slots: segmentGroupAnatomy.keys(),
  base: {
    root: {
      "--segment-radius": "radii.l2",
      "--segment-indicator-bg": {
        _light: "colors.bg",
        _dark: "colors.bg.emphasized"
      },
      "--segment-indicator-shadow": "shadows.sm",
      borderRadius: "var(--segment-radius)",
      display: "inline-flex",
      boxShadow: "inset",
      minW: "max-content",
      textAlign: "center",
      position: "relative",
      isolation: "isolate",
      bg: "bg.muted",
      _vertical: {
        flexDirection: "column"
      }
    },
    item: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      userSelect: "none",
      fontSize: "sm",
      position: "relative",
      color: "fg",
      borderRadius: "var(--segment-radius)",
      _disabled: {
        opacity: "0.5"
      },
      "&:has(input:focus-visible)": {
        focusRing: "outside"
      },
      _before: {
        content: '""',
        position: "absolute",
        bg: "border",
        transition: "opacity 0.2s"
      },
      _horizontal: {
        _before: {
          insetInlineStart: 0,
          insetBlock: "1.5",
          width: "1px"
        }
      },
      _vertical: {
        _before: {
          insetBlockStart: 0,
          insetInline: "1.5",
          height: "1px"
        }
      },
      "& + &[data-state=checked], &[data-state=checked] + &, &:first-of-type": {
        _before: {
          opacity: "0"
        }
      },
      "&[data-state=checked][data-ssr]": {
        shadow: "sm",
        bg: "bg",
        borderRadius: "var(--segment-radius)"
      }
    },
    indicator: {
      shadow: "var(--segment-indicator-shadow)",
      pos: "absolute",
      bg: "var(--segment-indicator-bg)",
      width: "var(--width)",
      height: "var(--height)",
      top: "var(--top)",
      left: "var(--left)",
      zIndex: -1,
      borderRadius: "var(--segment-radius)"
    }
  },
  variants: {
    size: {
      xs: {
        item: {
          textStyle: "xs",
          px: "3",
          gap: "1",
          height: "6"
        }
      },
      sm: {
        item: {
          textStyle: "sm",
          px: "4",
          gap: "2",
          height: "8"
        }
      },
      md: {
        item: {
          textStyle: "sm",
          px: "4",
          gap: "2",
          height: "10"
        }
      },
      lg: {
        item: {
          textStyle: "md",
          px: "4.5",
          gap: "3",
          height: "11"
        }
      }
    }
  },
  defaultVariants: {
    size: "md"
  }
});
const sliderSlotRecipe = defineSlotRecipe({
  className: "chakra-slider",
  slots: sliderAnatomy.keys(),
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      gap: "1",
      textStyle: "sm",
      position: "relative",
      isolation: "isolate",
      touchAction: "none"
    },
    label: {
      fontWeight: "medium",
      textStyle: "sm"
    },
    control: {
      display: "inline-flex",
      alignItems: "center",
      position: "relative"
    },
    track: {
      overflow: "hidden",
      borderRadius: "full",
      flex: "1"
    },
    range: {
      width: "inherit",
      height: "inherit",
      _disabled: { bg: "border.emphasized!" }
    },
    markerGroup: {
      position: "absolute!",
      zIndex: "1"
    },
    marker: {
      "--marker-bg": { base: "white", _underValue: "colors.bg" },
      display: "flex",
      alignItems: "center",
      gap: "calc(var(--slider-thumb-size) / 2)",
      color: "fg.muted",
      textStyle: "xs"
    },
    markerIndicator: {
      width: "var(--slider-marker-size)",
      height: "var(--slider-marker-size)",
      borderRadius: "full",
      bg: "var(--marker-bg)"
    },
    thumb: {
      width: "var(--slider-thumb-size)",
      height: "var(--slider-thumb-size)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      outline: 0,
      zIndex: "2",
      borderRadius: "full",
      transition: "shadow",
      _focusVisible: {
        ring: "3px",
        ringColor: "colorPalette.focusRing/50"
      }
    }
  },
  variants: {
    size: {
      sm: {
        root: {
          "--slider-thumb-size": "sizes.4",
          "--slider-track-size": "sizes.1.5",
          "--slider-marker-center": "6px",
          "--slider-marker-size": "sizes.1",
          "--slider-marker-inset": "3px"
        }
      },
      md: {
        root: {
          "--slider-thumb-size": "sizes.5",
          "--slider-track-size": "sizes.2",
          "--slider-marker-center": "8px",
          "--slider-marker-size": "sizes.1",
          "--slider-marker-inset": "4px"
        }
      },
      lg: {
        root: {
          "--slider-thumb-size": "sizes.6",
          "--slider-track-size": "sizes.2.5",
          "--slider-marker-center": "9px",
          "--slider-marker-size": "sizes.1.5",
          "--slider-marker-inset": "5px"
        }
      }
    },
    variant: {
      outline: {
        track: {
          shadow: "inset",
          bg: "bg.emphasized/72"
        },
        range: {
          bg: "colorPalette.solid"
        },
        thumb: {
          borderWidth: "2px",
          borderColor: "colorPalette.solid",
          bg: "bg",
          _disabled: {
            bg: "border.emphasized",
            borderColor: "border.emphasized"
          }
        }
      },
      solid: {
        track: {
          bg: "colorPalette.subtle",
          _disabled: {
            bg: "bg.muted"
          }
        },
        range: {
          bg: "colorPalette.solid"
        },
        thumb: {
          bg: "colorPalette.solid",
          _disabled: {
            bg: "border.emphasized"
          }
        }
      }
    },
    orientation: {
      vertical: {
        root: {
          display: "inline-flex"
        },
        control: {
          flexDirection: "column",
          height: "100%",
          minWidth: "var(--slider-thumb-size)",
          "&:has(.chakra-slider__markerLabel)": {
            marginEnd: "4"
          }
        },
        track: {
          width: "var(--slider-track-size)"
        },
        thumb: {
          left: "50%",
          translate: "-50% 0"
        },
        markerGroup: {
          insetStart: "var(--slider-marker-center)",
          insetBlock: "var(--slider-marker-inset)"
        },
        marker: {
          flexDirection: "row"
        }
      },
      horizontal: {
        control: {
          flexDirection: "row",
          width: "100%",
          minHeight: "var(--slider-thumb-size)",
          "&:has(.chakra-slider__markerLabel)": {
            marginBottom: "4"
          }
        },
        track: {
          height: "var(--slider-track-size)"
        },
        thumb: {
          top: "50%",
          translate: "0 -50%"
        },
        markerGroup: {
          top: "var(--slider-marker-center)",
          insetInline: "var(--slider-marker-inset)"
        },
        marker: {
          flexDirection: "column"
        }
      }
    }
  },
  defaultVariants: {
    size: "md",
    variant: "outline",
    orientation: "horizontal"
  }
});
const splitterSlotRecipe = defineSlotRecipe({
  slots: splitterAnatomy.keys(),
  className: "splitter",
  base: {
    resizeTrigger: {
      "--splitter-border-color": "colors.border",
      "--splitter-thumb-color": "colors.bg",
      "--splitter-thumb-size": "sizes.2",
      "--splitter-thumb-inset": "calc(var(--splitter-thumb-size) * -0.5)",
      "--splitter-border-size": "1px",
      "--splitter-handle-size": "sizes.6",
      outline: "0",
      display: "grid",
      placeItems: "center",
      position: "relative",
      _focus: {
        "--splitter-border-color": "colors.border.emphasized",
        "--splitter-thumb-color": "colors.colorPalette.subtle"
      },
      _dragging: {
        "--splitter-thumb-color": "colors.colorPalette.focusRing"
      },
      _horizontal: {
        minWidth: "var(--splitter-thumb-size)",
        marginInline: "var(--splitter-thumb-inset)"
      },
      _vertical: {
        minHeight: "var(--splitter-thumb-size)",
        marginBlock: "var(--splitter-thumb-inset)"
      }
    },
    resizeTriggerSeparator: {
      position: "absolute",
      bg: "var(--splitter-border-color)",
      "[data-part='resize-trigger'][data-orientation=horizontal] &": {
        insetInlineEnd: "calc(var(--splitter-thumb-size) * 0.5)",
        insetBlock: "0",
        insetInlineStart: "auto",
        w: "var(--splitter-border-size)"
      },
      "[data-part='resize-trigger'][data-orientation=vertical] &": {
        insetBlockEnd: "calc(var(--splitter-thumb-size) * 0.5)",
        insetInline: "0",
        insetBlockStart: "auto",
        h: "var(--splitter-border-size)"
      }
    },
    resizeTriggerIndicator: {
      position: "relative",
      rounded: "full",
      bg: "var(--splitter-thumb-color)",
      shadow: "xs",
      borderWidth: "1px",
      zIndex: "1",
      "[data-part='resize-trigger'][data-orientation=horizontal] &": {
        w: "full",
        h: "var(--splitter-handle-size)"
      },
      "[data-part='resize-trigger'][data-orientation=vertical] &": {
        w: "var(--splitter-handle-size)",
        h: "full"
      },
      "[data-part='resize-trigger'][data-focus]:focus-visible &": {
        outlineWidth: "2px",
        outlineColor: "colorPalette.focusRing",
        outlineStyle: "solid"
      },
      "[data-part='resize-trigger'][data-disabled] &": {
        visibility: "hidden"
      }
    }
  }
});
const statSlotRecipe = defineSlotRecipe({
  className: "chakra-stat",
  slots: statAnatomy.keys(),
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      gap: "1",
      position: "relative",
      flex: "1"
    },
    label: {
      display: "inline-flex",
      gap: "1.5",
      alignItems: "center",
      color: "fg.muted",
      textStyle: "sm"
    },
    helpText: {
      color: "fg.muted",
      textStyle: "xs"
    },
    valueUnit: {
      color: "fg.muted",
      textStyle: "xs",
      fontWeight: "initial",
      letterSpacing: "initial"
    },
    valueText: {
      verticalAlign: "baseline",
      fontWeight: "semibold",
      letterSpacing: "tight",
      fontFeatureSettings: "pnum",
      fontVariantNumeric: "proportional-nums",
      display: "inline-flex",
      gap: "1"
    },
    indicator: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      marginEnd: 1,
      "& :where(svg)": {
        w: "1em",
        h: "1em"
      },
      "&[data-type=up]": {
        color: "fg.success"
      },
      "&[data-type=down]": {
        color: "fg.error"
      }
    }
  },
  variants: {
    size: {
      sm: {
        valueText: {
          textStyle: "xl"
        }
      },
      md: {
        valueText: {
          textStyle: "2xl"
        }
      },
      lg: {
        valueText: {
          textStyle: "3xl"
        }
      }
    }
  },
  defaultVariants: {
    size: "md"
  }
});
const statusSlotRecipe = defineSlotRecipe({
  className: "chakra-status",
  slots: statusAnatomy.keys(),
  base: {
    root: {
      display: "inline-flex",
      alignItems: "center",
      gap: "2"
    },
    indicator: {
      width: "0.64em",
      height: "0.64em",
      flexShrink: 0,
      borderRadius: "full",
      forcedColorAdjust: "none",
      bg: "colorPalette.solid"
    }
  },
  variants: {
    size: {
      sm: {
        root: {
          textStyle: "xs"
        }
      },
      md: {
        root: {
          textStyle: "sm"
        }
      },
      lg: {
        root: {
          textStyle: "md"
        }
      }
    }
  },
  defaultVariants: {
    size: "md"
  }
});
const stepsSlotRecipe = defineSlotRecipe({
  className: "chakra-steps",
  slots: stepsAnatomy.keys(),
  base: {
    root: {
      display: "flex",
      width: "full"
    },
    list: {
      display: "flex",
      justifyContent: "space-between",
      "--steps-gutter": "spacing.3",
      "--steps-thickness": "2px"
    },
    title: {
      fontWeight: "medium",
      color: "fg"
    },
    description: {
      color: "fg.muted"
    },
    separator: {
      bg: "border",
      flex: "1"
    },
    indicator: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      flexShrink: "0",
      borderRadius: "full",
      fontWeight: "medium",
      width: "var(--steps-size)",
      height: "var(--steps-size)",
      _icon: {
        flexShrink: "0",
        width: "var(--steps-icon-size)",
        height: "var(--steps-icon-size)"
      }
    },
    item: {
      position: "relative",
      display: "flex",
      gap: "3",
      flex: "1 0 0",
      "&:last-of-type": {
        flex: "initial",
        "& [data-part=separator]": {
          display: "none"
        }
      }
    },
    trigger: {
      display: "flex",
      alignItems: "center",
      gap: "3",
      textAlign: "start",
      focusVisibleRing: "outside",
      borderRadius: "l2"
    },
    content: {
      focusVisibleRing: "outside"
    }
  },
  variants: {
    orientation: {
      vertical: {
        root: {
          flexDirection: "row",
          height: "100%"
        },
        list: {
          flexDirection: "column",
          alignItems: "flex-start"
        },
        separator: {
          position: "absolute",
          width: "var(--steps-thickness)",
          height: "100%",
          maxHeight: "calc(100% - var(--steps-size) - var(--steps-gutter) * 2)",
          top: "calc(var(--steps-size) + var(--steps-gutter))",
          insetStart: "calc(var(--steps-size) / 2 - 1px)"
        },
        item: {
          alignItems: "flex-start"
        }
      },
      horizontal: {
        root: {
          flexDirection: "column",
          width: "100%"
        },
        list: {
          flexDirection: "row",
          alignItems: "center"
        },
        separator: {
          width: "100%",
          height: "var(--steps-thickness)",
          marginX: "var(--steps-gutter)"
        },
        item: {
          alignItems: "center"
        }
      }
    },
    variant: {
      solid: {
        indicator: {
          _incomplete: {
            borderWidth: "var(--steps-thickness)"
          },
          _current: {
            bg: "colorPalette.muted",
            borderWidth: "var(--steps-thickness)",
            borderColor: "colorPalette.solid",
            color: "colorPalette.fg"
          },
          _complete: {
            bg: "colorPalette.solid",
            borderColor: "colorPalette.solid",
            color: "colorPalette.contrast"
          }
        },
        separator: {
          _complete: {
            bg: "colorPalette.solid"
          }
        }
      },
      subtle: {
        indicator: {
          _incomplete: {
            bg: "bg.muted"
          },
          _current: {
            bg: "colorPalette.muted",
            color: "colorPalette.fg"
          },
          _complete: {
            bg: "colorPalette.emphasized",
            color: "colorPalette.fg"
          }
        },
        separator: {
          _complete: {
            bg: "colorPalette.emphasized"
          }
        }
      }
    },
    size: {
      xs: {
        root: {
          gap: "2.5"
        },
        list: {
          "--steps-size": "sizes.6",
          "--steps-icon-size": "sizes.3.5",
          textStyle: "xs"
        },
        title: {
          textStyle: "sm"
        }
      },
      sm: {
        root: {
          gap: "3"
        },
        list: {
          "--steps-size": "sizes.8",
          "--steps-icon-size": "sizes.4",
          textStyle: "xs"
        },
        title: {
          textStyle: "sm"
        }
      },
      md: {
        root: {
          gap: "4"
        },
        list: {
          "--steps-size": "sizes.10",
          "--steps-icon-size": "sizes.4",
          textStyle: "sm"
        },
        title: {
          textStyle: "sm"
        }
      },
      lg: {
        root: {
          gap: "6"
        },
        list: {
          "--steps-size": "sizes.11",
          "--steps-icon-size": "sizes.5",
          textStyle: "md"
        },
        title: {
          textStyle: "md"
        }
      }
    }
  },
  defaultVariants: {
    size: "md",
    variant: "solid",
    orientation: "horizontal"
  }
});
const switchSlotRecipe = defineSlotRecipe({
  slots: switchAnatomy.keys(),
  className: "chakra-switch",
  base: {
    root: {
      display: "inline-flex",
      gap: "2.5",
      alignItems: "center",
      position: "relative",
      verticalAlign: "middle",
      "--switch-diff": "calc(var(--switch-width) - var(--switch-height))",
      "--switch-x": {
        base: "var(--switch-diff)",
        _rtl: "calc(var(--switch-diff) * -1)"
      }
    },
    label: {
      lineHeight: "1",
      userSelect: "none",
      fontSize: "sm",
      fontWeight: "medium",
      _disabled: {
        opacity: "0.5"
      }
    },
    indicator: {
      position: "absolute",
      height: "var(--switch-height)",
      width: "var(--switch-height)",
      fontSize: "var(--switch-indicator-font-size)",
      fontWeight: "medium",
      flexShrink: 0,
      userSelect: "none",
      display: "grid",
      placeContent: "center",
      transition: "inset-inline-start 0.12s ease",
      insetInlineStart: "calc(var(--switch-x) - 2px)",
      _checked: {
        insetInlineStart: "2px"
      }
    },
    control: {
      display: "inline-flex",
      gap: "0.5rem",
      flexShrink: 0,
      justifyContent: "flex-start",
      cursor: "switch",
      borderRadius: "full",
      position: "relative",
      width: "var(--switch-width)",
      height: "var(--switch-height)",
      transition: "backgrounds",
      _disabled: {
        opacity: "0.5",
        cursor: "not-allowed"
      },
      _invalid: {
        outline: "2px solid",
        outlineColor: "border.error",
        outlineOffset: "2px"
      }
    },
    thumb: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      transitionProperty: "translate",
      transitionDuration: "fast",
      borderRadius: "inherit",
      _checked: {
        translate: "var(--switch-x) 0"
      }
    }
  },
  variants: {
    variant: {
      solid: {
        control: {
          borderRadius: "full",
          bg: "bg.emphasized",
          focusVisibleRing: "outside",
          _checked: {
            bg: "colorPalette.solid"
          }
        },
        thumb: {
          bg: "white",
          width: "var(--switch-height)",
          height: "var(--switch-height)",
          scale: "0.8",
          boxShadow: "sm",
          _checked: {
            bg: "colorPalette.contrast"
          }
        }
      },
      raised: {
        control: {
          borderRadius: "full",
          height: "calc(var(--switch-height) / 2)",
          bg: "bg.muted",
          boxShadow: "inset",
          _checked: {
            bg: "colorPalette.solid/60"
          }
        },
        thumb: {
          width: "var(--switch-height)",
          height: "var(--switch-height)",
          position: "relative",
          top: "calc(var(--switch-height) * -0.25)",
          bg: "white",
          boxShadow: "xs",
          focusVisibleRing: "outside",
          _checked: {
            bg: "colorPalette.solid"
          }
        }
      }
    },
    size: {
      xs: {
        root: {
          "--switch-width": "sizes.6",
          "--switch-height": "sizes.3",
          "--switch-indicator-font-size": "fontSizes.xs"
        }
      },
      sm: {
        root: {
          "--switch-width": "sizes.8",
          "--switch-height": "sizes.4",
          "--switch-indicator-font-size": "fontSizes.xs"
        }
      },
      md: {
        root: {
          "--switch-width": "sizes.10",
          "--switch-height": "sizes.5",
          "--switch-indicator-font-size": "fontSizes.sm"
        }
      },
      lg: {
        root: {
          "--switch-width": "sizes.12",
          "--switch-height": "sizes.6",
          "--switch-indicator-font-size": "fontSizes.md"
        }
      }
    }
  },
  defaultVariants: {
    variant: "solid",
    size: "md"
  }
});
const tableSlotRecipe = defineSlotRecipe({
  className: "chakra-table",
  slots: tableAnatomy.keys(),
  base: {
    root: {
      fontVariantNumeric: "lining-nums tabular-nums",
      borderCollapse: "collapse",
      width: "full",
      textAlign: "start",
      verticalAlign: "top"
    },
    row: {
      _selected: {
        bg: "colorPalette.subtle"
      }
    },
    cell: {
      textAlign: "start",
      alignItems: "center"
    },
    columnHeader: {
      fontWeight: "medium",
      textAlign: "start",
      color: "fg"
    },
    caption: {
      fontWeight: "medium",
      textStyle: "xs"
    },
    footer: {
      fontWeight: "medium"
    }
  },
  variants: {
    interactive: {
      true: {
        body: {
          "& tr": {
            _hover: {
              bg: "colorPalette.subtle"
            }
          }
        }
      }
    },
    stickyHeader: {
      true: {
        header: {
          "& :where(tr)": {
            top: "var(--table-sticky-offset, 0)",
            position: "sticky",
            zIndex: 1
          }
        }
      }
    },
    striped: {
      true: {
        row: {
          "&:nth-of-type(odd) td": {
            bg: "bg.muted"
          }
        }
      }
    },
    showColumnBorder: {
      true: {
        columnHeader: {
          "&:not(:last-of-type)": {
            borderInlineEndWidth: "1px"
          }
        },
        cell: {
          "&:not(:last-of-type)": {
            borderInlineEndWidth: "1px"
          }
        }
      }
    },
    variant: {
      line: {
        columnHeader: {
          borderBottomWidth: "1px"
        },
        cell: {
          borderBottomWidth: "1px"
        },
        row: {
          bg: "bg"
        }
      },
      outline: {
        root: {
          boxShadow: "0 0 0 1px {colors.border}"
        },
        columnHeader: {
          borderBottomWidth: "1px"
        },
        header: {
          bg: "bg.muted"
        },
        row: {
          "&:not(:last-of-type)": {
            borderBottomWidth: "1px"
          }
        },
        footer: {
          borderTopWidth: "1px"
        }
      }
    },
    size: {
      sm: {
        root: {
          textStyle: "sm"
        },
        columnHeader: {
          px: "2",
          py: "2"
        },
        cell: {
          px: "2",
          py: "2"
        }
      },
      md: {
        root: {
          textStyle: "sm"
        },
        columnHeader: {
          px: "3",
          py: "3"
        },
        cell: {
          px: "3",
          py: "3"
        }
      },
      lg: {
        root: {
          textStyle: "md"
        },
        columnHeader: {
          px: "4",
          py: "3"
        },
        cell: {
          px: "4",
          py: "3"
        }
      }
    }
  },
  defaultVariants: {
    variant: "line",
    size: "md"
  }
});
const tabsSlotRecipe = defineSlotRecipe({
  slots: tabsAnatomy.keys(),
  className: "chakra-tabs",
  base: {
    root: {
      "--tabs-trigger-radius": "radii.l2",
      "--tabs-indicator-shadow": "shadows.xs",
      "--tabs-indicator-bg": "colors.bg",
      position: "relative",
      _horizontal: {
        display: "block"
      },
      _vertical: {
        display: "flex"
      }
    },
    list: {
      display: "inline-flex",
      position: "relative",
      isolation: "isolate",
      minH: "var(--tabs-height)",
      _horizontal: {
        flexDirection: "row"
      },
      _vertical: {
        flexDirection: "column"
      }
    },
    trigger: {
      outline: "0",
      minW: "var(--tabs-height)",
      height: "var(--tabs-height)",
      display: "flex",
      alignItems: "center",
      fontWeight: "medium",
      position: "relative",
      cursor: "button",
      gap: "2",
      _focusVisible: {
        zIndex: 1,
        outline: "2px solid",
        outlineColor: "colorPalette.focusRing"
      },
      _disabled: {
        cursor: "not-allowed",
        opacity: 0.5
      }
    },
    content: {
      focusVisibleRing: "inside",
      _horizontal: {
        width: "100%",
        pt: "var(--tabs-content-padding)"
      },
      _vertical: {
        height: "100%",
        ps: "var(--tabs-content-padding)"
      }
    },
    indicator: {
      width: "var(--width)",
      height: "var(--height)",
      borderRadius: "var(--tabs-trigger-radius)",
      bg: "var(--tabs-indicator-bg)",
      shadow: "var(--tabs-indicator-shadow)",
      zIndex: -1
    }
  },
  variants: {
    fitted: {
      true: {
        list: {
          display: "flex"
        },
        trigger: {
          flex: 1,
          textAlign: "center",
          justifyContent: "center"
        }
      }
    },
    justify: {
      start: {
        list: {
          justifyContent: "flex-start"
        }
      },
      center: {
        list: {
          justifyContent: "center"
        }
      },
      end: {
        list: {
          justifyContent: "flex-end"
        }
      }
    },
    size: {
      sm: {
        root: {
          "--tabs-height": "sizes.9",
          "--tabs-content-padding": "spacing.3"
        },
        trigger: {
          py: "1",
          px: "3",
          textStyle: "sm"
        }
      },
      md: {
        root: {
          "--tabs-height": "sizes.10",
          "--tabs-content-padding": "spacing.4"
        },
        trigger: {
          py: "2",
          px: "4",
          textStyle: "sm"
        }
      },
      lg: {
        root: {
          "--tabs-height": "sizes.11",
          "--tabs-content-padding": "spacing.4.5"
        },
        trigger: {
          py: "2",
          px: "4.5",
          textStyle: "md"
        }
      }
    },
    variant: {
      line: {
        list: {
          display: "flex",
          borderColor: "border",
          _horizontal: {
            borderBottomWidth: "1px"
          },
          _vertical: {
            borderEndWidth: "1px"
          }
        },
        trigger: {
          color: "fg.muted",
          _disabled: {
            _active: { bg: "initial" }
          },
          _selected: {
            color: "fg",
            _horizontal: {
              layerStyle: "indicator.bottom",
              "--indicator-offset-y": "-1px",
              "--indicator-color": "colors.colorPalette.solid"
            },
            _vertical: {
              layerStyle: "indicator.end",
              "--indicator-offset-x": "-1px"
            }
          }
        }
      },
      subtle: {
        trigger: {
          borderRadius: "var(--tabs-trigger-radius)",
          color: "fg.muted",
          _selected: {
            bg: "colorPalette.subtle",
            color: "colorPalette.fg"
          }
        }
      },
      enclosed: {
        list: {
          bg: "bg.muted",
          padding: "1",
          borderRadius: "l3",
          minH: "calc(var(--tabs-height) - 4px)"
        },
        trigger: {
          justifyContent: "center",
          color: "fg.muted",
          borderRadius: "var(--tabs-trigger-radius)",
          _selected: {
            bg: "bg",
            color: "colorPalette.fg",
            shadow: "xs"
          }
        }
      },
      outline: {
        list: {
          "--line-thickness": "1px",
          "--line-offset": "calc(var(--line-thickness) * -1)",
          borderColor: "border",
          display: "flex",
          _horizontal: {
            _before: {
              content: '""',
              position: "absolute",
              bottom: "0px",
              width: "100%",
              borderBottomWidth: "var(--line-thickness)",
              borderBottomColor: "border"
            }
          },
          _vertical: {
            _before: {
              content: '""',
              position: "absolute",
              insetInline: "var(--line-offset)",
              height: "calc(100% - calc(var(--line-thickness) * 2))",
              borderEndWidth: "var(--line-thickness)",
              borderEndColor: "border"
            }
          }
        },
        trigger: {
          color: "fg.muted",
          borderWidth: "1px",
          borderColor: "transparent",
          _selected: {
            bg: "currentBg",
            color: "colorPalette.fg"
          },
          _horizontal: {
            borderTopRadius: "var(--tabs-trigger-radius)",
            marginBottom: "var(--line-offset)",
            marginEnd: { _notLast: "var(--line-offset)" },
            _selected: {
              borderColor: "border",
              borderBottomColor: "transparent"
            }
          },
          _vertical: {
            borderStartRadius: "var(--tabs-trigger-radius)",
            marginEnd: "var(--line-offset)",
            marginBottom: { _notLast: "var(--line-offset)" },
            _selected: {
              borderColor: "border",
              borderEndColor: "transparent"
            }
          }
        }
      },
      plain: {
        trigger: {
          color: "fg.muted",
          _selected: {
            color: "colorPalette.fg"
          },
          borderRadius: "var(--tabs-trigger-radius)",
          "&[data-selected][data-ssr]": {
            bg: "var(--tabs-indicator-bg)",
            shadow: "var(--tabs-indicator-shadow)",
            borderRadius: "var(--tabs-trigger-radius)"
          }
        }
      }
    }
  },
  defaultVariants: {
    size: "md",
    variant: "line"
  }
});
const badgeVariant = (_ja = badgeRecipe.variants) == null ? void 0 : _ja.variant;
const tagSlotRecipe = defineSlotRecipe({
  slots: tagAnatomy.keys(),
  className: "chakra-tag",
  base: {
    root: {
      display: "inline-flex",
      alignItems: "center",
      verticalAlign: "top",
      maxWidth: "100%",
      userSelect: "none",
      borderRadius: "l2",
      focusVisibleRing: "outside"
    },
    label: {
      lineClamp: "1"
    },
    closeTrigger: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      outline: "0",
      borderRadius: "l1",
      color: "currentColor",
      focusVisibleRing: "inside",
      focusRingWidth: "2px"
    },
    startElement: {
      flexShrink: 0,
      boxSize: "var(--tag-element-size)",
      ms: "var(--tag-element-offset)",
      "&:has([data-scope=avatar])": {
        boxSize: "var(--tag-avatar-size)",
        ms: "calc(var(--tag-element-offset) * 1.5)"
      },
      _icon: { boxSize: "100%" }
    },
    endElement: {
      flexShrink: 0,
      boxSize: "var(--tag-element-size)",
      me: "var(--tag-element-offset)",
      _icon: { boxSize: "100%" },
      "&:has(button)": {
        ms: "calc(var(--tag-element-offset) * -1)"
      }
    }
  },
  variants: {
    size: {
      sm: {
        root: {
          px: "1.5",
          minH: "4.5",
          gap: "1",
          "--tag-avatar-size": "spacing.3",
          "--tag-element-size": "spacing.3",
          "--tag-element-offset": "-2px"
        },
        label: {
          textStyle: "xs"
        }
      },
      md: {
        root: {
          px: "1.5",
          minH: "5",
          gap: "1",
          "--tag-avatar-size": "spacing.3.5",
          "--tag-element-size": "spacing.3.5",
          "--tag-element-offset": "-2px"
        },
        label: {
          textStyle: "xs"
        }
      },
      lg: {
        root: {
          px: "2",
          minH: "6",
          gap: "1.5",
          "--tag-avatar-size": "spacing.4.5",
          "--tag-element-size": "spacing.4",
          "--tag-element-offset": "-3px"
        },
        label: {
          textStyle: "sm"
        }
      },
      xl: {
        root: {
          px: "2.5",
          minH: "8",
          gap: "1.5",
          "--tag-avatar-size": "spacing.6",
          "--tag-element-size": "spacing.4.5",
          "--tag-element-offset": "-4px"
        },
        label: {
          textStyle: "sm"
        }
      }
    },
    variant: {
      subtle: {
        root: badgeVariant == null ? void 0 : badgeVariant.subtle
      },
      solid: {
        root: badgeVariant == null ? void 0 : badgeVariant.solid
      },
      outline: {
        root: badgeVariant == null ? void 0 : badgeVariant.outline
      },
      surface: {
        root: badgeVariant == null ? void 0 : badgeVariant.surface
      }
    }
  },
  defaultVariants: {
    size: "md",
    variant: "surface"
  }
});
const tagsInputSlotRecipe = defineSlotRecipe({
  slots: anatomy$2.keys(),
  className: "tags-input",
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      gap: "1.5",
      width: "full"
    },
    label: {
      fontWeight: "medium",
      textStyle: "sm",
      _disabled: {
        opacity: "0.5"
      }
    },
    control: {
      "--focus-color": "colors.colorPalette.focusRing",
      "--error-color": "colors.border.error",
      minH: "var(--tags-input-height)",
      "--input-height": "var(--tags-input-height)",
      px: "var(--tags-input-px)",
      py: "var(--tags-input-py)",
      gap: "var(--tags-input-gap)",
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      borderRadius: "l2",
      pos: "relative",
      transitionProperty: "border-color, box-shadow",
      transitionDuration: "normal",
      _disabled: {
        opacity: "0.5"
      },
      _invalid: {
        borderColor: "var(--error-color)"
      }
    },
    input: {
      flex: "1",
      minWidth: "20",
      outline: "none",
      bg: "transparent",
      color: "fg",
      px: "calc(var(--tags-input-item-px) / 1.25)",
      height: "var(--tags-input-item-height)",
      _readOnly: {
        display: "none"
      }
    },
    item: {
      maxWidth: "100%",
      minWidth: "0"
    },
    itemText: {
      lineClamp: "1",
      minWidth: "0"
    },
    itemInput: {
      outline: "none",
      bg: "transparent",
      minWidth: "2ch",
      color: "inherit",
      px: "var(--tags-input-item-px)",
      height: "var(--tags-input-item-height)"
    },
    itemPreview: {
      height: "var(--tags-input-item-height)",
      userSelect: "none",
      display: "inline-flex",
      alignItems: "center",
      gap: "1",
      rounded: "l1",
      px: "var(--tags-input-item-px)",
      maxWidth: "100%"
    },
    itemDeleteTrigger: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: "0",
      boxSize: "calc(var(--tags-input-item-height) / 1.5)",
      cursor: { base: "button", _disabled: "initial" },
      me: "-1",
      opacity: "0.4",
      _hover: {
        opacity: "1"
      },
      "[data-highlighted] &": {
        opacity: "1"
      },
      _icon: {
        boxSize: "80%"
      }
    },
    clearTrigger: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxSize: "calc(var(--tags-input-item-height) / 1.5)",
      cursor: { base: "button", _disabled: "initial" },
      color: "fg.muted",
      focusVisibleRing: "inside",
      focusRingWidth: "2px",
      rounded: "l1",
      _icon: {
        boxSize: "5"
      }
    }
  },
  variants: {
    size: {
      xs: {
        root: {
          "--tags-input-height": "sizes.8",
          "--tags-input-px": "spacing.1.5",
          "--tags-input-py": "spacing.1",
          "--tags-input-gap": "spacing.1",
          "--tags-input-item-height": "sizes.6",
          "--tags-input-item-px": "spacing.2",
          textStyle: "xs"
        }
      },
      sm: {
        root: {
          "--tags-input-height": "sizes.9",
          "--tags-input-px": "spacing.1.5",
          "--tags-input-py": "spacing.1",
          "--tags-input-gap": "spacing.1",
          "--tags-input-item-height": "sizes.6",
          "--tags-input-item-px": "spacing.2",
          textStyle: "sm"
        }
      },
      md: {
        root: {
          "--tags-input-height": "sizes.10",
          "--tags-input-px": "spacing.1.5",
          "--tags-input-py": "spacing.1",
          "--tags-input-gap": "spacing.1",
          "--tags-input-item-height": "sizes.7",
          "--tags-input-item-px": "spacing.2",
          textStyle: "sm"
        }
      },
      lg: {
        root: {
          "--tags-input-height": "sizes.11",
          "--tags-input-px": "spacing.1.5",
          "--tags-input-py": "spacing.1",
          "--tags-input-gap": "spacing.1",
          "--tags-input-item-height": "sizes.8",
          "--tags-input-item-px": "spacing.2",
          textStyle: "md"
        }
      }
    },
    variant: {
      outline: {
        control: {
          borderWidth: "1px",
          bg: "bg",
          _focus: {
            outlineWidth: "1px",
            outlineStyle: "solid",
            outlineColor: "var(--focus-color)",
            borderColor: "var(--focus-color)",
            _invalid: {
              outlineColor: "var(--error-color)",
              borderColor: "var(--error-color)"
            }
          }
        },
        itemPreview: {
          bg: "colorPalette.subtle",
          _highlighted: {
            bg: "colorPalette.muted"
          }
        }
      },
      subtle: {
        control: {
          bg: "bg.muted",
          borderWidth: "1px",
          borderColor: "transparent",
          _focus: {
            outlineWidth: "1px",
            outlineStyle: "solid",
            outlineColor: "var(--focus-color)",
            borderColor: "var(--focus-color)",
            _invalid: {
              outlineColor: "var(--error-color)",
              borderColor: "var(--error-color)"
            }
          }
        },
        itemPreview: {
          bg: "bg",
          borderWidth: "1px",
          _highlighted: {
            bg: "colorPalette.subtle",
            borderColor: "colorPalette.emphasized"
          }
        }
      },
      flushed: {
        control: {
          borderRadius: "0",
          px: "0",
          bg: "transparent",
          borderBottomWidth: "1px",
          borderBottomColor: "border",
          _focus: {
            borderColor: "var(--focus-color)",
            boxShadow: "0px 1px 0px 0px var(--focus-color)"
          }
        },
        itemPreview: {
          bg: "colorPalette.subtle",
          _highlighted: {
            bg: "colorPalette.muted"
          }
        }
      }
    }
  },
  defaultVariants: {
    size: "md",
    variant: "outline"
  }
});
const timelineSlotRecipe = defineSlotRecipe({
  slots: timelineAnatomy.keys(),
  className: "chakra-timeline",
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      width: "full",
      "--timeline-thickness": "1px",
      "--timeline-gutter": "4px"
    },
    item: {
      "--timeline-content-gap": "spacing.6",
      display: "flex",
      position: "relative",
      alignItems: "flex-start",
      flexShrink: 0,
      gap: "4",
      _last: {
        "--timeline-content-gap": "0"
      }
    },
    separator: {
      display: "var(--timeline-separator-display)",
      position: "absolute",
      borderStartWidth: "var(--timeline-thickness)",
      ms: "calc(-1 * var(--timeline-thickness) / 2)",
      insetInlineStart: "calc(var(--timeline-indicator-size) / 2)",
      insetBlock: "0",
      borderColor: "border"
    },
    indicator: {
      outline: "2px solid {colors.bg}",
      position: "relative",
      flexShrink: "0",
      boxSize: "var(--timeline-indicator-size)",
      fontSize: "var(--timeline-font-size)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: "full",
      fontWeight: "medium"
    },
    connector: {
      alignSelf: "stretch",
      position: "relative"
    },
    content: {
      pb: "var(--timeline-content-gap)",
      display: "flex",
      flexDirection: "column",
      width: "full",
      gap: "2"
    },
    title: {
      display: "flex",
      fontWeight: "medium",
      flexWrap: "wrap",
      gap: "1.5",
      alignItems: "center",
      mt: "var(--timeline-margin)"
    },
    description: {
      color: "fg.muted",
      textStyle: "xs"
    }
  },
  variants: {
    variant: {
      subtle: {
        indicator: {
          bg: "colorPalette.muted"
        }
      },
      solid: {
        indicator: {
          bg: "colorPalette.solid",
          color: "colorPalette.contrast"
        }
      },
      outline: {
        indicator: {
          bg: "currentBg",
          borderWidth: "1px",
          borderColor: "colorPalette.muted"
        }
      },
      plain: {}
    },
    showLastSeparator: {
      true: {
        item: {
          _last: {
            "--timeline-separator-display": "initial"
          }
        }
      },
      false: {
        item: {
          _last: {
            "--timeline-separator-display": "none"
          }
        }
      }
    },
    size: {
      sm: {
        root: {
          "--timeline-indicator-size": "sizes.4",
          "--timeline-font-size": "fontSizes.2xs"
        },
        title: {
          textStyle: "xs"
        }
      },
      md: {
        root: {
          "--timeline-indicator-size": "sizes.5",
          "--timeline-font-size": "fontSizes.xs"
        },
        title: {
          textStyle: "sm"
        }
      },
      lg: {
        root: {
          "--timeline-indicator-size": "sizes.6",
          "--timeline-font-size": "fontSizes.xs"
        },
        title: {
          mt: "0.5",
          textStyle: "sm"
        }
      },
      xl: {
        root: {
          "--timeline-indicator-size": "sizes.8",
          "--timeline-font-size": "fontSizes.sm"
        },
        title: {
          mt: "1.5",
          textStyle: "sm"
        }
      }
    }
  },
  defaultVariants: {
    size: "md",
    variant: "solid",
    showLastSeparator: false
  }
});
const toastSlotRecipe = defineSlotRecipe({
  slots: toastAnatomy.keys(),
  className: "chakra-toast",
  base: {
    root: {
      width: "full",
      display: "flex",
      alignItems: "flex-start",
      position: "relative",
      gap: "3",
      py: "4",
      ps: "4",
      pe: "6",
      borderRadius: "l2",
      translate: "var(--x) var(--y)",
      scale: "var(--scale)",
      zIndex: "var(--z-index)",
      height: "var(--height)",
      opacity: "var(--opacity)",
      willChange: "translate, opacity, scale",
      transition: "translate 400ms, scale 400ms, opacity 400ms, height 400ms, box-shadow 200ms",
      transitionTimingFunction: "cubic-bezier(0.21, 1.02, 0.73, 1)",
      _closed: {
        transition: "translate 400ms, scale 400ms, opacity 200ms",
        transitionTimingFunction: "cubic-bezier(0.06, 0.71, 0.55, 1)"
      },
      bg: "bg.panel",
      color: "fg",
      boxShadow: "xl",
      "--toast-trigger-bg": "colors.bg.muted",
      "&[data-type=warning]": {
        bg: "orange.solid",
        color: "orange.contrast",
        "--toast-trigger-bg": "{white/10}",
        "--toast-border-color": "{white/40}"
      },
      "&[data-type=success]": {
        bg: "green.solid",
        color: "green.contrast",
        "--toast-trigger-bg": "{white/10}",
        "--toast-border-color": "{white/40}"
      },
      "&[data-type=error]": {
        bg: "red.solid",
        color: "red.contrast",
        "--toast-trigger-bg": "{white/10}",
        "--toast-border-color": "{white/40}"
      }
    },
    title: {
      fontWeight: "medium",
      textStyle: "sm",
      marginEnd: "2"
    },
    description: {
      display: "inline",
      textStyle: "sm",
      opacity: "0.8"
    },
    indicator: {
      flexShrink: "0",
      boxSize: "5"
    },
    actionTrigger: {
      textStyle: "sm",
      fontWeight: "medium",
      height: "8",
      px: "3",
      borderRadius: "l2",
      alignSelf: "center",
      borderWidth: "1px",
      borderColor: "var(--toast-border-color, inherit)",
      transition: "background 200ms",
      _hover: {
        bg: "var(--toast-trigger-bg)"
      }
    },
    closeTrigger: {
      position: "absolute",
      top: "1",
      insetEnd: "1",
      padding: "1",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      color: "{currentColor/60}",
      borderRadius: "l2",
      textStyle: "md",
      transition: "background 200ms",
      _icon: {
        boxSize: "1em"
      }
    }
  }
});
const tooltipSlotRecipe = defineSlotRecipe({
  slots: anatomy$1.keys(),
  className: "chakra-tooltip",
  base: {
    content: {
      "--tooltip-bg": "colors.bg.inverted",
      bg: "var(--tooltip-bg)",
      color: "fg.inverted",
      px: "2.5",
      py: "1",
      borderRadius: "l2",
      fontWeight: "medium",
      textStyle: "xs",
      boxShadow: "md",
      maxW: "xs",
      zIndex: "tooltip",
      transformOrigin: "var(--transform-origin)",
      _open: {
        animationStyle: "scale-fade-in",
        animationDuration: "fast"
      },
      _closed: {
        animationStyle: "scale-fade-out",
        animationDuration: "fast"
      }
    },
    arrow: {
      "--arrow-size": "sizes.2",
      "--arrow-background": "var(--tooltip-bg)"
    },
    arrowTip: {
      borderTopWidth: "1px",
      borderLeftWidth: "1px",
      borderColor: "var(--tooltip-bg)"
    }
  }
});
const baseItemStyle = defineStyle({
  display: "flex",
  alignItems: "center",
  gap: "var(--tree-item-gap)",
  rounded: "l2",
  userSelect: "none",
  position: "relative",
  "--tree-depth": "calc(var(--depth) - 1)",
  "--tree-indentation-offset": "calc(var(--tree-indentation) * var(--tree-depth))",
  "--tree-icon-offset": "calc(var(--tree-icon-size) * var(--tree-depth) * 0.5)",
  "--tree-offset": "calc(var(--tree-padding-inline) + var(--tree-indentation-offset) + var(--tree-icon-offset))",
  ps: "var(--tree-offset)",
  pe: "var(--tree-padding-inline)",
  py: "var(--tree-padding-block)",
  focusVisibleRing: "inside",
  focusRingColor: "border.emphasized",
  focusRingWidth: "2px",
  "&:hover, &:focus-visible": {
    bg: "bg.muted"
  },
  _disabled: {
    layerStyle: "disabled"
  }
});
const baseTextStyle = defineStyle({
  flex: "1"
});
const subtleVariantStyle = defineStyle({
  _selected: {
    bg: "colorPalette.subtle",
    color: "colorPalette.fg"
  }
});
const solidVariantStyle = defineStyle({
  _selected: {
    layerStyle: "fill.solid"
  }
});
const treeViewSlotRecipe = defineSlotRecipe({
  slots: anatomy.keys(),
  className: "chakra-tree-view",
  base: {
    root: {
      width: "full",
      display: "flex",
      flexDirection: "column",
      gap: "2"
    },
    tree: {
      display: "flex",
      flexDirection: "column",
      "--tree-item-gap": "spacing.2",
      _icon: {
        boxSize: "var(--tree-icon-size)"
      }
    },
    label: {
      fontWeight: "medium",
      textStyle: "sm"
    },
    branch: {
      position: "relative"
    },
    branchContent: {
      position: "relative"
    },
    branchIndentGuide: {
      height: "100%",
      width: "1px",
      bg: "border",
      position: "absolute",
      "--tree-depth": "calc(var(--depth) - 1)",
      "--tree-indentation-offset": "calc(var(--tree-indentation) * var(--tree-depth))",
      "--tree-offset": "calc(var(--tree-padding-inline) + var(--tree-indentation-offset))",
      "--tree-icon-offset": "calc(var(--tree-icon-size) * 0.5 * var(--depth))",
      insetInlineStart: "calc(var(--tree-offset) + var(--tree-icon-offset))",
      zIndex: "1"
    },
    branchIndicator: {
      color: "fg.muted",
      transformOrigin: "center",
      transitionDuration: "normal",
      transitionProperty: "transform",
      transitionTimingFunction: "default",
      _open: {
        transform: "rotate(90deg)"
      }
    },
    branchTrigger: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center"
    },
    branchControl: baseItemStyle,
    item: baseItemStyle,
    itemText: baseTextStyle,
    branchText: baseTextStyle,
    nodeCheckbox: {
      display: "inline-flex"
    }
  },
  variants: {
    size: {
      md: {
        tree: {
          textStyle: "sm",
          "--tree-indentation": "spacing.4",
          "--tree-padding-inline": "spacing.3",
          "--tree-padding-block": "spacing.1.5",
          "--tree-icon-size": "spacing.4"
        }
      },
      sm: {
        tree: {
          textStyle: "sm",
          "--tree-indentation": "spacing.4",
          "--tree-padding-inline": "spacing.3",
          "--tree-padding-block": "spacing.1",
          "--tree-icon-size": "spacing.3"
        }
      },
      xs: {
        tree: {
          textStyle: "xs",
          "--tree-indentation": "spacing.4",
          "--tree-padding-inline": "spacing.2",
          "--tree-padding-block": "spacing.1",
          "--tree-icon-size": "spacing.3"
        }
      }
    },
    variant: {
      subtle: {
        branchControl: subtleVariantStyle,
        item: subtleVariantStyle
      },
      solid: {
        branchControl: solidVariantStyle,
        item: solidVariantStyle
      }
    },
    animateContent: {
      true: {
        branchContent: {
          _open: {
            animationName: "expand-height, fade-in",
            animationDuration: "moderate"
          },
          _closed: {
            animationName: "collapse-height, fade-out",
            animationDuration: "moderate"
          }
        }
      }
    }
  },
  defaultVariants: {
    size: "md",
    variant: "subtle"
  }
});
const slotRecipes = {
  accordion: accordionSlotRecipe,
  actionBar: actionBarSlotRecipe,
  alert: alertSlotRecipe,
  avatar: avatarSlotRecipe,
  blockquote: blockquoteSlotRecipe,
  breadcrumb: breadcrumbSlotRecipe,
  card: cardSlotRecipe,
  carousel: carouselSlotRecipe,
  checkbox: checkboxSlotRecipe,
  checkboxCard: checkboxCardSlotRecipe,
  codeBlock: codeBlockSlotRecipe,
  collapsible: collapsibleSlotRecipe,
  dataList: dataListSlotRecipe,
  dialog: dialogSlotRecipe,
  drawer: drawerSlotRecipe,
  editable: editableSlotRecipe,
  emptyState: emptyStateSlotRecipe,
  field: fieldSlotRecipe,
  fieldset: fieldsetSlotRecipe,
  fileUpload: fileUploadSlotRecipe,
  hoverCard: hoverCardSlotRecipe,
  list: listSlotRecipe,
  listbox: listboxSlotRecipe,
  menu: menuSlotRecipe,
  nativeSelect: nativeSelectSlotRecipe,
  numberInput: numberInputSlotRecipe,
  pinInput: pinInputSlotRecipe,
  popover: popoverSlotRecipe,
  progress: progressSlotRecipe,
  progressCircle: progressCircleSlotRecipe,
  radioCard: radioCardSlotRecipe,
  radioGroup: radioGroupSlotRecipe,
  ratingGroup: ratingGroupSlotRecipe,
  scrollArea: scrollAreaSlotRecipe,
  segmentGroup: segmentGroupSlotRecipe,
  select: selectSlotRecipe,
  combobox: comboboxSlotRecipe,
  slider: sliderSlotRecipe,
  splitter: splitterSlotRecipe,
  stat: statSlotRecipe,
  steps: stepsSlotRecipe,
  switch: switchSlotRecipe,
  table: tableSlotRecipe,
  tabs: tabsSlotRecipe,
  tag: tagSlotRecipe,
  tagsInput: tagsInputSlotRecipe,
  toast: toastSlotRecipe,
  tooltip: tooltipSlotRecipe,
  status: statusSlotRecipe,
  timeline: timelineSlotRecipe,
  colorPicker: colorPickerSlotRecipe,
  qrCode: qrCodeSlotRecipe,
  treeView: treeViewSlotRecipe
};
const textStyles = defineTextStyles({
  "2xs": { value: { fontSize: "2xs", lineHeight: "0.75rem" } },
  xs: { value: { fontSize: "xs", lineHeight: "1rem" } },
  sm: { value: { fontSize: "sm", lineHeight: "1.25rem" } },
  md: { value: { fontSize: "md", lineHeight: "1.5rem" } },
  lg: { value: { fontSize: "lg", lineHeight: "1.75rem" } },
  xl: { value: { fontSize: "xl", lineHeight: "1.875rem" } },
  "2xl": { value: { fontSize: "2xl", lineHeight: "2rem" } },
  "3xl": { value: { fontSize: "3xl", lineHeight: "2.375rem" } },
  "4xl": {
    value: {
      fontSize: "4xl",
      lineHeight: "2.75rem",
      letterSpacing: "-0.025em"
    }
  },
  "5xl": {
    value: {
      fontSize: "5xl",
      lineHeight: "3.75rem",
      letterSpacing: "-0.025em"
    }
  },
  "6xl": {
    value: { fontSize: "6xl", lineHeight: "4.5rem", letterSpacing: "-0.025em" }
  },
  "7xl": {
    value: {
      fontSize: "7xl",
      lineHeight: "5.75rem",
      letterSpacing: "-0.025em"
    }
  },
  none: {
    value: {}
  },
  label: {
    value: {
      fontSize: "sm",
      lineHeight: "1.25rem",
      fontWeight: "medium"
    }
  }
});
const animations = defineTokens.animations({
  spin: { value: "spin 1s linear infinite" },
  ping: { value: "ping 1s cubic-bezier(0, 0, 0.2, 1) infinite" },
  pulse: { value: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite" },
  bounce: { value: "bounce 1s infinite" }
});
const aspectRatios = defineTokens.aspectRatios({
  square: { value: "1 / 1" },
  landscape: { value: "4 / 3" },
  portrait: { value: "3 / 4" },
  wide: { value: "16 / 9" },
  ultrawide: { value: "18 / 5" },
  golden: { value: "1.618 / 1" }
});
const blurs = defineTokens.blurs({
  none: { value: " " },
  sm: { value: "4px" },
  md: { value: "8px" },
  lg: { value: "12px" },
  xl: { value: "16px" },
  "2xl": { value: "24px" },
  "3xl": { value: "40px" },
  "4xl": { value: "64px" }
});
const borders = defineTokens.borders({
  xs: { value: "0.5px solid" },
  sm: { value: "1px solid" },
  md: { value: "2px solid" },
  lg: { value: "4px solid" },
  xl: { value: "8px solid" }
});
const colors = defineTokens.colors({
  transparent: { value: "transparent" },
  current: { value: "currentColor" },
  black: { value: "#09090B" },
  white: { value: "#FFFFFF" },
  whiteAlpha: {
    50: { value: "rgba(255, 255, 255, 0.04)" },
    100: { value: "rgba(255, 255, 255, 0.06)" },
    200: { value: "rgba(255, 255, 255, 0.08)" },
    300: { value: "rgba(255, 255, 255, 0.16)" },
    400: { value: "rgba(255, 255, 255, 0.24)" },
    500: { value: "rgba(255, 255, 255, 0.36)" },
    600: { value: "rgba(255, 255, 255, 0.48)" },
    700: { value: "rgba(255, 255, 255, 0.64)" },
    800: { value: "rgba(255, 255, 255, 0.80)" },
    900: { value: "rgba(255, 255, 255, 0.92)" },
    950: { value: "rgba(255, 255, 255, 0.95)" }
  },
  blackAlpha: {
    50: { value: "rgba(0, 0, 0, 0.04)" },
    100: { value: "rgba(0, 0, 0, 0.06)" },
    200: { value: "rgba(0, 0, 0, 0.08)" },
    300: { value: "rgba(0, 0, 0, 0.16)" },
    400: { value: "rgba(0, 0, 0, 0.24)" },
    500: { value: "rgba(0, 0, 0, 0.36)" },
    600: { value: "rgba(0, 0, 0, 0.48)" },
    700: { value: "rgba(0, 0, 0, 0.64)" },
    800: { value: "rgba(0, 0, 0, 0.80)" },
    900: { value: "rgba(0, 0, 0, 0.92)" },
    950: { value: "rgba(0, 0, 0, 0.95)" }
  },
  gray: {
    50: { value: "#fafafa" },
    100: { value: "#f4f4f5" },
    200: { value: "#e4e4e7" },
    300: { value: "#d4d4d8" },
    400: { value: "#a1a1aa" },
    500: { value: "#71717a" },
    600: { value: "#52525b" },
    700: { value: "#3f3f46" },
    800: { value: "#27272a" },
    900: { value: "#18181b" },
    950: { value: "#111111" }
  },
  red: {
    50: { value: "#fef2f2" },
    100: { value: "#fee2e2" },
    200: { value: "#fecaca" },
    300: { value: "#fca5a5" },
    400: { value: "#f87171" },
    500: { value: "#ef4444" },
    600: { value: "#dc2626" },
    700: { value: "#991919" },
    800: { value: "#511111" },
    900: { value: "#300c0c" },
    950: { value: "#1f0808" }
  },
  orange: {
    50: { value: "#fff7ed" },
    100: { value: "#ffedd5" },
    200: { value: "#fed7aa" },
    300: { value: "#fdba74" },
    400: { value: "#fb923c" },
    500: { value: "#f97316" },
    600: { value: "#ea580c" },
    700: { value: "#92310a" },
    800: { value: "#6c2710" },
    900: { value: "#3b1106" },
    950: { value: "#220a04" }
  },
  yellow: {
    50: { value: "#fefce8" },
    100: { value: "#fef9c3" },
    200: { value: "#fef08a" },
    300: { value: "#fde047" },
    400: { value: "#facc15" },
    500: { value: "#eab308" },
    600: { value: "#ca8a04" },
    700: { value: "#845209" },
    800: { value: "#713f12" },
    900: { value: "#422006" },
    950: { value: "#281304" }
  },
  green: {
    50: { value: "#f0fdf4" },
    100: { value: "#dcfce7" },
    200: { value: "#bbf7d0" },
    300: { value: "#86efac" },
    400: { value: "#4ade80" },
    500: { value: "#22c55e" },
    600: { value: "#16a34a" },
    700: { value: "#116932" },
    800: { value: "#124a28" },
    900: { value: "#042713" },
    950: { value: "#03190c" }
  },
  teal: {
    50: { value: "#f0fdfa" },
    100: { value: "#ccfbf1" },
    200: { value: "#99f6e4" },
    300: { value: "#5eead4" },
    400: { value: "#2dd4bf" },
    500: { value: "#14b8a6" },
    600: { value: "#0d9488" },
    700: { value: "#0c5d56" },
    800: { value: "#114240" },
    900: { value: "#032726" },
    950: { value: "#021716" }
  },
  blue: {
    50: { value: "#eff6ff" },
    100: { value: "#dbeafe" },
    200: { value: "#bfdbfe" },
    300: { value: "#a3cfff" },
    400: { value: "#60a5fa" },
    500: { value: "#3b82f6" },
    600: { value: "#2563eb" },
    700: { value: "#173da6" },
    800: { value: "#1a3478" },
    900: { value: "#14204a" },
    950: { value: "#0c142e" }
  },
  cyan: {
    50: { value: "#ecfeff" },
    100: { value: "#cffafe" },
    200: { value: "#a5f3fc" },
    300: { value: "#67e8f9" },
    400: { value: "#22d3ee" },
    500: { value: "#06b6d4" },
    600: { value: "#0891b2" },
    700: { value: "#0c5c72" },
    800: { value: "#134152" },
    900: { value: "#072a38" },
    950: { value: "#051b24" }
  },
  purple: {
    50: { value: "#faf5ff" },
    100: { value: "#f3e8ff" },
    200: { value: "#e9d5ff" },
    300: { value: "#d8b4fe" },
    400: { value: "#c084fc" },
    500: { value: "#a855f7" },
    600: { value: "#9333ea" },
    700: { value: "#641ba3" },
    800: { value: "#4a1772" },
    900: { value: "#2f0553" },
    950: { value: "#1a032e" }
  },
  pink: {
    50: { value: "#fdf2f8" },
    100: { value: "#fce7f3" },
    200: { value: "#fbcfe8" },
    300: { value: "#f9a8d4" },
    400: { value: "#f472b6" },
    500: { value: "#ec4899" },
    600: { value: "#db2777" },
    700: { value: "#a41752" },
    800: { value: "#6d0e34" },
    900: { value: "#45061f" },
    950: { value: "#2c0514" }
  }
});
const cursor = defineTokens.cursor({
  button: { value: "pointer" },
  checkbox: { value: "default" },
  disabled: { value: "not-allowed" },
  menuitem: { value: "default" },
  option: { value: "default" },
  radio: { value: "default" },
  slider: { value: "default" },
  switch: { value: "pointer" }
});
const durations = defineTokens.durations({
  fastest: { value: "50ms" },
  faster: { value: "100ms" },
  fast: { value: "150ms" },
  moderate: { value: "200ms" },
  slow: { value: "300ms" },
  slower: { value: "400ms" },
  slowest: { value: "500ms" }
});
const easings = defineTokens.easings({
  "ease-in": { value: "cubic-bezier(0.42, 0, 1, 1)" },
  "ease-out": { value: "cubic-bezier(0, 0, 0.58, 1)" },
  "ease-in-out": { value: "cubic-bezier(0.42, 0, 0.58, 1)" },
  "ease-in-smooth": { value: "cubic-bezier(0.32, 0.72, 0, 1)" }
});
const fontSizes = defineTokens.fontSizes({
  "2xs": { value: "0.625rem" },
  xs: { value: "0.75rem" },
  sm: { value: "0.875rem" },
  md: { value: "1rem" },
  lg: { value: "1.125rem" },
  xl: { value: "1.25rem" },
  "2xl": { value: "1.5rem" },
  "3xl": { value: "1.875rem" },
  "4xl": { value: "2.25rem" },
  "5xl": { value: "3rem" },
  "6xl": { value: "3.75rem" },
  "7xl": { value: "4.5rem" },
  "8xl": { value: "6rem" },
  "9xl": { value: "8rem" }
});
const fontWeights = defineTokens.fontWeights({
  thin: { value: "100" },
  extralight: { value: "200" },
  light: { value: "300" },
  normal: { value: "400" },
  medium: { value: "500" },
  semibold: { value: "600" },
  bold: { value: "700" },
  extrabold: { value: "800" },
  black: { value: "900" }
});
const fallback = `-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"`;
const fonts = defineTokens.fonts({
  heading: {
    value: `Inter, ${fallback}`
  },
  body: {
    value: `Inter, ${fallback}`
  },
  mono: {
    value: `SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace`
  }
});
const keyframes = defineKeyframes({
  spin: {
    "0%": { transform: "rotate(0deg)" },
    "100%": { transform: "rotate(360deg)" }
  },
  pulse: {
    "50%": { opacity: "0.5" }
  },
  ping: {
    "75%, 100%": {
      transform: "scale(2)",
      opacity: "0"
    }
  },
  bounce: {
    "0%, 100%": {
      transform: "translateY(-25%)",
      animationTimingFunction: "cubic-bezier(0.8,0,1,1)"
    },
    "50%": {
      transform: "none",
      animationTimingFunction: "cubic-bezier(0,0,0.2,1)"
    }
  },
  "bg-position": {
    from: { backgroundPosition: "var(--animate-from, 1rem) 0" },
    to: { backgroundPosition: "var(--animate-to, 0) 0" }
  },
  position: {
    from: {
      insetInlineStart: "var(--animate-from-x)",
      insetBlockStart: "var(--animate-from-y)"
    },
    to: {
      insetInlineStart: "var(--animate-to-x)",
      insetBlockStart: "var(--animate-to-y)"
    }
  },
  "circular-progress": {
    "0%": {
      strokeDasharray: "1, 400",
      strokeDashoffset: "0"
    },
    "50%": {
      strokeDasharray: "400, 400",
      strokeDashoffset: "-100%"
    },
    "100%": {
      strokeDasharray: "400, 400",
      strokeDashoffset: "-260%"
    }
  },
  // collapse
  "expand-height": {
    from: { height: "var(--collapsed-height, 0)" },
    to: { height: "var(--height)" }
  },
  "collapse-height": {
    from: { height: "var(--height)" },
    to: { height: "var(--collapsed-height, 0)" }
  },
  "expand-width": {
    from: { width: "var(--collapsed-width, 0)" },
    to: { width: "var(--width)" }
  },
  "collapse-width": {
    from: { height: "var(--width)" },
    to: { height: "var(--collapsed-width, 0)" }
  },
  // fade
  "fade-in": {
    from: { opacity: 0 },
    to: { opacity: 1 }
  },
  "fade-out": {
    from: { opacity: 1 },
    to: { opacity: 0 }
  },
  // slide from (full)
  "slide-from-left-full": {
    from: { translate: "-100% 0" },
    to: { translate: "0 0" }
  },
  "slide-from-right-full": {
    from: { translate: "100% 0" },
    to: { translate: "0 0" }
  },
  "slide-from-top-full": {
    from: { translate: "0 -100%" },
    to: { translate: "0 0" }
  },
  "slide-from-bottom-full": {
    from: { translate: "0 100%" },
    to: { translate: "0 0" }
  },
  // slide to (full)
  "slide-to-left-full": {
    from: { translate: "0 0" },
    to: { translate: "-100% 0" }
  },
  "slide-to-right-full": {
    from: { translate: "0 0" },
    to: { translate: "100% 0" }
  },
  "slide-to-top-full": {
    from: { translate: "0 0" },
    to: { translate: "0 -100%" }
  },
  "slide-to-bottom-full": {
    from: { translate: "0 0" },
    to: { translate: "0 100%" }
  },
  // slide from
  "slide-from-top": {
    "0%": { translate: "0 -0.5rem" },
    to: { translate: "0" }
  },
  "slide-from-bottom": {
    "0%": { translate: "0 0.5rem" },
    to: { translate: "0" }
  },
  "slide-from-left": {
    "0%": { translate: "-0.5rem 0" },
    to: { translate: "0" }
  },
  "slide-from-right": {
    "0%": { translate: "0.5rem 0" },
    to: { translate: "0" }
  },
  // slide to
  "slide-to-top": {
    "0%": { translate: "0" },
    to: { translate: "0 -0.5rem" }
  },
  "slide-to-bottom": {
    "0%": { translate: "0" },
    to: { translate: "0 0.5rem" }
  },
  "slide-to-left": {
    "0%": { translate: "0" },
    to: { translate: "-0.5rem 0" }
  },
  "slide-to-right": {
    "0%": { translate: "0" },
    to: { translate: "0.5rem 0" }
  },
  // scale
  "scale-in": {
    from: { scale: "0.95" },
    to: { scale: "1" }
  },
  "scale-out": {
    from: { scale: "1" },
    to: { scale: "0.95" }
  }
});
const letterSpacings = defineTokens.letterSpacings({
  tighter: { value: "-0.05em" },
  tight: { value: "-0.025em" },
  wide: { value: "0.025em" },
  wider: { value: "0.05em" },
  widest: { value: "0.1em" }
});
const lineHeights = defineTokens.lineHeights({
  shorter: { value: 1.25 },
  short: { value: 1.375 },
  moderate: { value: 1.5 },
  tall: { value: 1.625 },
  taller: { value: 2 }
});
const radii = defineTokens.radii({
  none: { value: "0" },
  "2xs": { value: "0.0625rem" },
  xs: { value: "0.125rem" },
  sm: { value: "0.25rem" },
  md: { value: "0.375rem" },
  lg: { value: "0.5rem" },
  xl: { value: "0.75rem" },
  "2xl": { value: "1rem" },
  "3xl": { value: "1.5rem" },
  "4xl": { value: "2rem" },
  full: { value: "9999px" }
});
const spacing = defineTokens.spacing({
  0.5: { value: "0.125rem" },
  1: { value: "0.25rem" },
  1.5: { value: "0.375rem" },
  2: { value: "0.5rem" },
  2.5: { value: "0.625rem" },
  3: { value: "0.75rem" },
  3.5: { value: "0.875rem" },
  4: { value: "1rem" },
  4.5: { value: "1.125rem" },
  5: { value: "1.25rem" },
  6: { value: "1.5rem" },
  7: { value: "1.75rem" },
  8: { value: "2rem" },
  9: { value: "2.25rem" },
  10: { value: "2.5rem" },
  11: { value: "2.75rem" },
  12: { value: "3rem" },
  14: { value: "3.5rem" },
  16: { value: "4rem" },
  20: { value: "5rem" },
  24: { value: "6rem" },
  28: { value: "7rem" },
  32: { value: "8rem" },
  36: { value: "9rem" },
  40: { value: "10rem" },
  44: { value: "11rem" },
  48: { value: "12rem" },
  52: { value: "13rem" },
  56: { value: "14rem" },
  60: { value: "15rem" },
  64: { value: "16rem" },
  72: { value: "18rem" },
  80: { value: "20rem" },
  96: { value: "24rem" }
});
const largeSizes = defineTokens.sizes({
  "3xs": { value: "14rem" },
  "2xs": { value: "16rem" },
  xs: { value: "20rem" },
  sm: { value: "24rem" },
  md: { value: "28rem" },
  lg: { value: "32rem" },
  xl: { value: "36rem" },
  "2xl": { value: "42rem" },
  "3xl": { value: "48rem" },
  "4xl": { value: "56rem" },
  "5xl": { value: "64rem" },
  "6xl": { value: "72rem" },
  "7xl": { value: "80rem" },
  "8xl": { value: "90rem" }
});
const namedSizes = defineTokens.sizes({
  max: { value: "max-content" },
  min: { value: "min-content" },
  fit: { value: "fit-content" },
  prose: { value: "60ch" },
  full: { value: "100%" },
  dvh: { value: "100dvh" },
  svh: { value: "100svh" },
  lvh: { value: "100lvh" },
  dvw: { value: "100dvw" },
  svw: { value: "100svw" },
  lvw: { value: "100lvw" },
  vw: { value: "100vw" },
  vh: { value: "100vh" }
});
const fractionalSizes = defineTokens.sizes({
  "1/2": { value: "50%" },
  "1/3": { value: "33.333333%" },
  "2/3": { value: "66.666667%" },
  "1/4": { value: "25%" },
  "3/4": { value: "75%" },
  "1/5": { value: "20%" },
  "2/5": { value: "40%" },
  "3/5": { value: "60%" },
  "4/5": { value: "80%" },
  "1/6": { value: "16.666667%" },
  "2/6": { value: "33.333333%" },
  "3/6": { value: "50%" },
  "4/6": { value: "66.666667%" },
  "5/6": { value: "83.333333%" },
  "1/12": { value: "8.333333%" },
  "2/12": { value: "16.666667%" },
  "3/12": { value: "25%" },
  "4/12": { value: "33.333333%" },
  "5/12": { value: "41.666667%" },
  "6/12": { value: "50%" },
  "7/12": { value: "58.333333%" },
  "8/12": { value: "66.666667%" },
  "9/12": { value: "75%" },
  "10/12": { value: "83.333333%" },
  "11/12": { value: "91.666667%" }
});
const sizes = defineTokens.sizes({
  ...largeSizes,
  ...spacing,
  ...fractionalSizes,
  ...namedSizes
});
const zIndices = defineTokens.zIndex({
  hide: { value: -1 },
  base: { value: 0 },
  docked: { value: 10 },
  dropdown: { value: 1e3 },
  sticky: { value: 1100 },
  banner: { value: 1200 },
  overlay: { value: 1300 },
  modal: { value: 1400 },
  popover: { value: 1500 },
  skipNav: { value: 1600 },
  toast: { value: 1700 },
  tooltip: { value: 1800 },
  max: { value: 2147483647 }
});
const tokens = {
  aspectRatios,
  animations,
  blurs,
  borders,
  colors,
  durations,
  easings,
  fonts,
  fontSizes,
  fontWeights,
  letterSpacings,
  lineHeights,
  radii,
  spacing,
  sizes,
  zIndex: zIndices,
  cursor
};
const semanticTokens = {
  colors: semanticColors,
  shadows: semanticShadows,
  radii: semanticRadii
};
const cssVarsPrefix = "chakra";
const cssVarsRoot = ":where(html, .chakra-theme)";
const defaultThemeConfig = defineConfig({
  preflight: true,
  cssVarsPrefix,
  cssVarsRoot,
  globalCss,
  theme: {
    breakpoints,
    keyframes,
    tokens,
    semanticTokens,
    recipes,
    slotRecipes,
    textStyles,
    layerStyles,
    animationStyles
  }
});
const defaultConfig = mergeConfigs(defaultBaseConfig, defaultThemeConfig);
createSystem(defaultConfig);
function useSlotRecipe(options) {
  const { key, recipe: recipeProp } = options;
  const sys = useChakraContext();
  return useMemo(() => {
    const recipe = recipeProp || (key != null ? sys.getSlotRecipe(key) : {});
    return sys.sva(structuredClone(recipe));
  }, [key, recipeProp, sys]);
}
const upperFirst = (str) => str.charAt(0).toUpperCase() + str.slice(1);
const createSlotRecipeContext = (options) => {
  const { key: recipeKey, recipe: recipeConfig } = options;
  const contextName = upperFirst(
    recipeKey || recipeConfig.className || "Component"
  );
  const [StylesProvider, useStyles] = createContext({
    name: `${contextName}StylesContext`,
    errorMessage: `use${contextName}Styles returned is 'undefined'. Seems you forgot to wrap the components in "<${contextName}.Root />" `
  });
  const [ClassNamesProvider, useClassNames2] = createContext({
    name: `${contextName}ClassNameContext`,
    errorMessage: `use${contextName}ClassNames returned is 'undefined'. Seems you forgot to wrap the components in "<${contextName}.Root />" `,
    strict: false
  });
  const [PropsProvider, usePropsContext2] = createContext({
    strict: false,
    name: `${contextName}PropsContext`,
    providerName: `${contextName}PropsContext`,
    defaultValue: {}
  });
  function useRecipeResult2(props) {
    const { unstyled, ...restProps } = props;
    const slotRecipe = useSlotRecipe({
      key: recipeKey,
      recipe: restProps.recipe || recipeConfig
    });
    const [variantProps, otherProps] = useMemo(
      () => slotRecipe.splitVariantProps(restProps),
      [restProps, slotRecipe]
    );
    const styles = useMemo(
      () => unstyled ? EMPTY_SLOT_STYLES : slotRecipe(variantProps),
      [unstyled, variantProps, slotRecipe]
    );
    return {
      styles,
      classNames: slotRecipe.classNameMap,
      props: otherProps
    };
  }
  function withRootProvider2(Component, options2 = {}) {
    const { defaultProps } = options2;
    const StyledComponent = (inProps) => {
      const propsContext = usePropsContext2();
      const props = useMemo(
        () => mergeProps$1(defaultProps, propsContext, inProps),
        [propsContext, inProps]
      );
      const { styles, classNames, props: rootProps } = useRecipeResult2(props);
      return /* @__PURE__ */ jsx$1(StylesProvider, { value: styles, children: /* @__PURE__ */ jsx$1(ClassNamesProvider, { value: classNames, children: /* @__PURE__ */ jsx$1(Component, { ...rootProps }) }) });
    };
    StyledComponent.displayName = Component.displayName || Component.name;
    return StyledComponent;
  }
  const withProvider2 = (Component, slot, options2) => {
    const { defaultProps, ...restOptions } = options2 ?? {};
    const SuperComponent = chakra(Component, {}, restOptions);
    const StyledComponent = forwardRef((inProps, ref) => {
      var _a2;
      const propsContext = usePropsContext2();
      const props = useMemo(
        () => mergeProps$1(defaultProps ?? {}, propsContext, inProps),
        [propsContext, inProps]
      );
      const { styles, props: rootProps, classNames } = useRecipeResult2(props);
      const className = classNames[slot];
      const element = /* @__PURE__ */ jsx$1(StylesProvider, { value: styles, children: /* @__PURE__ */ jsx$1(ClassNamesProvider, { value: classNames, children: /* @__PURE__ */ jsx$1(
        SuperComponent,
        {
          ref,
          ...rootProps,
          css: [styles[slot], props.css],
          className: cx(props.className, className)
        }
      ) }) });
      return ((_a2 = options2 == null ? void 0 : options2.wrapElement) == null ? void 0 : _a2.call(options2, element, props)) ?? element;
    });
    StyledComponent.displayName = Component.displayName || Component.name;
    return StyledComponent;
  };
  const withContext2 = (Component, slot, options2) => {
    const SuperComponent = chakra(Component, {}, options2);
    const StyledComponent = forwardRef((props, ref) => {
      const { unstyled, ...restProps } = props;
      const styles = useStyles();
      const classNames = useClassNames2();
      const className = classNames == null ? void 0 : classNames[slot];
      return /* @__PURE__ */ jsx$1(
        SuperComponent,
        {
          ...restProps,
          css: [!unstyled && slot ? styles[slot] : void 0, props.css],
          ref,
          className: cx(props.className, className)
        }
      );
    });
    StyledComponent.displayName = Component.displayName || Component.name;
    return StyledComponent;
  };
  return {
    StylesProvider,
    ClassNamesProvider,
    PropsProvider,
    usePropsContext: usePropsContext2,
    useRecipeResult: useRecipeResult2,
    withProvider: withProvider2,
    withContext: withContext2,
    withRootProvider: withRootProvider2,
    useStyles,
    useClassNames: useClassNames2
  };
};
const AbsoluteCenter = chakra("div", {
  base: {
    position: "absolute",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  variants: {
    axis: {
      horizontal: {
        insetStart: "50%",
        translate: "-50%",
        _rtl: {
          translate: "50%"
        }
      },
      vertical: {
        top: "50%",
        translate: "0 -50%"
      },
      both: {
        insetStart: "50%",
        top: "50%",
        translate: "-50% -50%",
        _rtl: {
          translate: "50% -50%"
        }
      }
    }
  },
  defaultVariants: {
    axis: "both"
  }
});
AbsoluteCenter.displayName = "AbsoluteCenter";
const ChevronDownIcon = (props) => {
  return /* @__PURE__ */ jsx$1(
    chakra.svg,
    {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      ...props,
      children: /* @__PURE__ */ jsx$1("path", { d: "m6 9 6 6 6-6" })
    }
  );
};
const {
  withProvider: withProvider$3,
  withContext: withContext$6
} = createSlotRecipeContext({ key: "accordion" });
withProvider$3(accordion_exports.RootProvider, "root", { forwardAsChild: true });
const AccordionRoot = withProvider$3(
  accordion_exports.Root,
  "root",
  { forwardAsChild: true }
);
const AccordionItem = withContext$6(
  accordion_exports.Item,
  "item",
  { forwardAsChild: true }
);
const AccordionItemContent = withContext$6(accordion_exports.ItemContent, "itemContent", { forwardAsChild: true });
const AccordionItemBody = withContext$6("div", "itemBody");
const AccordionItemTrigger = withContext$6(accordion_exports.ItemTrigger, "itemTrigger", { forwardAsChild: true });
const AccordionItemIndicator = withContext$6(accordion_exports.ItemIndicator, "itemIndicator", {
  forwardAsChild: true,
  defaultProps: {
    children: /* @__PURE__ */ jsx$1(ChevronDownIcon, {})
  }
});
accordion_exports.Context;
accordion_exports.ItemContext;
const dataAttr = (condition) => condition ? "" : void 0;
const { withContext: withContext$5 } = createRecipeContext({
  key: "spinner"
});
const Spinner = withContext$5("span");
Spinner.displayName = "Spinner";
const Loader = React.forwardRef(
  function Loader2(props, ref) {
    const {
      spinner = /* @__PURE__ */ jsx$1(Spinner, { size: "inherit", borderWidth: "0.125em", color: "inherit" }),
      spinnerPlacement = "start",
      children,
      text,
      visible = true,
      ...rest
    } = props;
    if (!visible) return children;
    if (text) {
      return /* @__PURE__ */ jsxs(Span, { ref, display: "contents", ...rest, children: [
        spinnerPlacement === "start" && spinner,
        text,
        spinnerPlacement === "end" && spinner
      ] });
    }
    if (spinner) {
      return /* @__PURE__ */ jsxs(Span, { ref, display: "contents", ...rest, children: [
        /* @__PURE__ */ jsx$1(AbsoluteCenter, { display: "inline-flex", children: spinner }),
        /* @__PURE__ */ jsx$1(Span, { visibility: "hidden", display: "contents", children })
      ] });
    }
    return /* @__PURE__ */ jsx$1(Span, { ref, display: "contents", ...rest, children });
  }
);
Loader.displayName = "Loader";
const { useRecipeResult, usePropsContext } = createRecipeContext(
  { key: "button" }
);
const Button = forwardRef(
  function Button2(inProps, ref) {
    const propsContext = usePropsContext();
    const props = useMemo(
      () => mergeProps$1(propsContext, inProps),
      [propsContext, inProps]
    );
    const result = useRecipeResult(props);
    const {
      loading,
      loadingText,
      children,
      spinner,
      spinnerPlacement,
      ...rest
    } = result.props;
    return /* @__PURE__ */ jsx$1(
      chakra.button,
      {
        type: "button",
        ref,
        ...rest,
        "data-loading": dataAttr(loading),
        disabled: loading || rest.disabled,
        className: cx(result.className, props.className),
        css: [result.styles, props.css],
        children: !props.asChild && loading ? /* @__PURE__ */ jsx$1(
          Loader,
          {
            spinner,
            text: loadingText,
            spinnerPlacement,
            children
          }
        ) : children
      }
    );
  }
);
Button.displayName = "Button";
const {
  withRootProvider,
  withContext: withContext$4
} = createSlotRecipeContext({ key: "dialog" });
withRootProvider(
  dialog_exports.RootProvider,
  {
    defaultProps: { unmountOnExit: true, lazyMount: true }
  }
);
const DialogRoot = withRootProvider(dialog_exports.Root, {
  defaultProps: { unmountOnExit: true, lazyMount: true }
});
withContext$4(
  dialog_exports.Trigger,
  "trigger",
  { forwardAsChild: true }
);
const DialogPositioner = withContext$4(dialog_exports.Positioner, "positioner", { forwardAsChild: true });
const DialogContent = withContext$4(
  dialog_exports.Content,
  "content",
  { forwardAsChild: true }
);
const DialogDescription = withContext$4(dialog_exports.Description, "description", { forwardAsChild: true });
const DialogTitle = withContext$4(
  dialog_exports.Title,
  "title",
  { forwardAsChild: true }
);
withContext$4(dialog_exports.CloseTrigger, "closeTrigger", { forwardAsChild: true });
forwardRef(function DialogActionTrigger2(props, ref) {
  const dialog = useDialogContext();
  return /* @__PURE__ */ jsx$1(chakra.button, { ...props, ref, onClick: () => dialog.setOpen(false) });
});
const DialogBackdrop = withContext$4(
  dialog_exports.Backdrop,
  "backdrop",
  { forwardAsChild: true }
);
withContext$4(
  "div",
  "body"
);
withContext$4(
  "div",
  "footer"
);
withContext$4(
  "div",
  "header"
);
dialog_exports.Context;
const { withContext: withContext$3 } = createRecipeContext({
  key: "input"
});
const Input = withContext$3(field_exports.Input);
const [NativeSelectBasePropsProvider, useNativeSelectBaseProps] = createContext({
  name: "NativeSelectBasePropsContext",
  hookName: "useNativeSelectBaseProps",
  providerName: "<NativeSelectRoot />",
  strict: false
});
const {
  withProvider: withProvider$2,
  useClassNames,
  useStyles: useNativeSelectStyles
} = createSlotRecipeContext({ key: "nativeSelect" });
const NativeSelectRoot = withProvider$2("div", "root", {
  wrapElement(element, props) {
    const field = useFieldContext();
    const disabled = Boolean((field == null ? void 0 : field.disabled) ?? props.disabled);
    const invalid = Boolean((field == null ? void 0 : field.invalid) ?? props.invalid);
    return /* @__PURE__ */ jsx$1(NativeSelectBasePropsProvider, { value: { disabled, invalid }, children: element });
  }
});
const StyledSelect = chakra(field_exports.Select, {}, { forwardAsChild: true });
const NativeSelectField = forwardRef(function NativeSelectField2(props, ref) {
  const { children, placeholder, unstyled, ...restProps } = props;
  const { disabled, invalid } = useNativeSelectBaseProps();
  const styles = useNativeSelectStyles();
  const classNames = useClassNames();
  return /* @__PURE__ */ jsxs(
    StyledSelect,
    {
      disabled,
      "data-invalid": dataAttr(invalid),
      ...restProps,
      ref,
      className: cx(classNames.field, props.className),
      css: [!unstyled ? styles.field : void 0, props.css],
      children: [
        placeholder && /* @__PURE__ */ jsx$1("option", { value: "", children: placeholder }),
        children
      ]
    }
  );
});
function NativeSelectIndicator(props) {
  const { unstyled, ...restProps } = props;
  const styles = useNativeSelectStyles();
  const { disabled, invalid } = useNativeSelectBaseProps();
  const classNames = useClassNames();
  return /* @__PURE__ */ jsx$1(
    chakra.div,
    {
      ...restProps,
      "data-disabled": dataAttr(disabled),
      "data-invalid": dataAttr(invalid),
      className: cx(classNames.indicator, props.className),
      css: [!unstyled ? styles.indicator : void 0, props.css],
      children: props.children ?? /* @__PURE__ */ jsx$1(ChevronDownIcon, {})
    }
  );
}
const {
  withProvider: withProvider$1,
  withContext: withContext$2
} = createSlotRecipeContext({ key: "slider" });
withProvider$1(slider_exports.RootProvider, "root", { forwardAsChild: true });
const SliderRoot = withProvider$1(
  slider_exports.Root,
  "root",
  { forwardAsChild: true }
);
const SliderTrack$1 = withContext$2(
  slider_exports.Track,
  "track",
  { forwardAsChild: true }
);
const SliderRange = withContext$2(
  slider_exports.Range,
  "range",
  { forwardAsChild: true }
);
const SliderThumb = withContext$2(
  slider_exports.Thumb,
  "thumb",
  { forwardAsChild: true }
);
withContext$2(slider_exports.ValueText, "valueText", { forwardAsChild: true });
withContext$2(
  slider_exports.Label,
  "label",
  { forwardAsChild: true }
);
const SliderMarkerGroup = withContext$2(slider_exports.MarkerGroup, "markerGroup", { forwardAsChild: true });
const SliderMarker = withContext$2(
  slider_exports.Marker,
  "marker",
  { forwardAsChild: true }
);
const SliderMarkerIndicator = withContext$2("div", "markerIndicator");
const SliderMarkerLabel = withContext$2("span", "markerLabel");
withContext$2(slider_exports.DraggingIndicator, "draggingIndicator", { forwardAsChild: true });
forwardRef(
  function SliderMarks2(props, ref) {
    const { marks, ...rest } = props;
    if (!(marks == null ? void 0 : marks.length)) return null;
    return /* @__PURE__ */ jsx$1(SliderMarkerGroup, { ref, ...rest, children: marks.map((mark, index) => {
      const value = typeof mark === "number" ? mark : mark.value;
      const label = typeof mark === "number" ? void 0 : mark.label;
      return /* @__PURE__ */ jsxs(SliderMarker, { value, children: [
        /* @__PURE__ */ jsx$1(SliderMarkerIndicator, {}),
        label != null && /* @__PURE__ */ jsx$1(SliderMarkerLabel, { children: label })
      ] }, index);
    }) });
  }
);
const SliderControl = withContext$2(
  slider_exports.Control,
  "control",
  { forwardAsChild: true }
);
slider_exports.Context;
const SliderHiddenInput = slider_exports.HiddenInput;
const {
  withProvider,
  withContext: withContext$1
} = createSlotRecipeContext({ key: "tabs" });
withProvider(tabs_exports.RootProvider, "root", { forwardAsChild: true });
const TabsRoot = withProvider(
  tabs_exports.Root,
  "root",
  { forwardAsChild: true }
);
const TabsTrigger = withContext$1(
  tabs_exports.Trigger,
  "trigger",
  { forwardAsChild: true }
);
const TabsContent = withContext$1(
  tabs_exports.Content,
  "content",
  { forwardAsChild: true }
);
withContext$1("div", "contentGroup");
const TabsList = withContext$1(
  tabs_exports.List,
  "list",
  { forwardAsChild: true }
);
withContext$1(
  tabs_exports.Indicator,
  "indicator",
  { forwardAsChild: true }
);
const { withContext } = createRecipeContext({
  key: "textarea"
});
const Textarea = withContext(
  field_exports.Textarea
);
Textarea.displayName = "Textarea";
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mergeClasses = (...classes) => classes.filter((className, index, array) => {
  return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const toCamelCase = (string) => string.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (match2, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase()
);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const toPascalCase = (string) => {
  const camelCase = toCamelCase(string);
  return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hasA11yProp = (props) => {
  for (const prop in props) {
    if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
      return true;
    }
  }
  return false;
};
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Icon = forwardRef(
  ({
    color = "currentColor",
    size = 24,
    strokeWidth = 2,
    absoluteStrokeWidth,
    className = "",
    children,
    iconNode,
    ...rest
  }, ref) => createElement(
    "svg",
    {
      ref,
      ...defaultAttributes,
      width: size,
      height: size,
      stroke: color,
      strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
      className: mergeClasses("lucide", className),
      ...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
      ...rest
    },
    [
      ...iconNode.map(([tag, attrs]) => createElement(tag, attrs)),
      ...Array.isArray(children) ? children : [children]
    ]
  )
);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const createLucideIcon = (iconName, iconNode) => {
  const Component = forwardRef(
    ({ className, ...props }, ref) => createElement(Icon, {
      ref,
      iconNode,
      className: mergeClasses(
        `lucide-${toKebabCase(toPascalCase(iconName))}`,
        `lucide-${iconName}`,
        className
      ),
      ...props
    })
  );
  Component.displayName = toPascalCase(iconName);
  return Component;
};
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$v = [
  ["path", { d: "M12 17V3", key: "1cwfxf" }],
  ["path", { d: "m6 11 6 6 6-6", key: "12ii2o" }],
  ["path", { d: "M19 21H5", key: "150jfl" }]
];
const ArrowDownToLine = createLucideIcon("arrow-down-to-line", __iconNode$v);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$u = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
const Check = createLucideIcon("check", __iconNode$u);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$t = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]];
const ChevronDown = createLucideIcon("chevron-down", __iconNode$t);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$s = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }]
];
const CircleDot = createLucideIcon("circle-dot", __iconNode$s);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$r = [
  ["path", { d: "M12 6v6h4", key: "135r8i" }],
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
];
const Clock3 = createLucideIcon("clock-3", __iconNode$r);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$q = [
  ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
  ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
  ["path", { d: "m14.5 4-5 16", key: "e7oirm" }]
];
const CodeXml = createLucideIcon("code-xml", __iconNode$q);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$p = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
];
const Copy = createLucideIcon("copy", __iconNode$p);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$o = [
  ["path", { d: "m15 10 5 5-5 5", key: "qqa56n" }],
  ["path", { d: "M4 4v7a4 4 0 0 0 4 4h12", key: "z08zvw" }]
];
const CornerDownRight = createLucideIcon("corner-down-right", __iconNode$o);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$n = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "22", x2: "18", y1: "12", y2: "12", key: "l9bcsi" }],
  ["line", { x1: "6", x2: "2", y1: "12", y2: "12", key: "13hhkx" }],
  ["line", { x1: "12", x2: "12", y1: "6", y2: "2", key: "10w3f3" }],
  ["line", { x1: "12", x2: "12", y1: "22", y2: "18", key: "15g9kq" }]
];
const Crosshair = createLucideIcon("crosshair", __iconNode$n);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$m = [
  [
    "path",
    {
      d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
      key: "ct8e1f"
    }
  ],
  ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
  [
    "path",
    {
      d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
      key: "13bj9a"
    }
  ],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
];
const EyeOff = createLucideIcon("eye-off", __iconNode$m);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$l = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Eye = createLucideIcon("eye", __iconNode$l);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$k = [
  ["path", { d: "M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8", key: "14sh0y" }],
  [
    "path",
    {
      d: "M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z",
      key: "1970lx"
    }
  ],
  ["path", { d: "M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1", key: "l4dndm" }]
];
const Files = createLucideIcon("files", __iconNode$k);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$j = [
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
  ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
  ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
  ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
  ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }]
];
const Focus = createLucideIcon("focus", __iconNode$j);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$i = [
  ["path", { d: "M12 3v18", key: "108xh3" }],
  ["path", { d: "M3 12h18", key: "1i2n21" }],
  ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }]
];
const Grid2x2 = createLucideIcon("grid-2x2", __iconNode$i);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$h = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
];
const Info = createLucideIcon("info", __iconNode$h);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$g = [
  [
    "path",
    {
      d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      key: "zw3jo"
    }
  ],
  [
    "path",
    {
      d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
      key: "1wduqc"
    }
  ],
  [
    "path",
    {
      d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
      key: "kqbvx6"
    }
  ]
];
const Layers = createLucideIcon("layers", __iconNode$g);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$f = [
  ["path", { d: "M13 5H19V11", key: "1n1gyv" }],
  ["path", { d: "M19 5L5 19", key: "72u4yj" }]
];
const MoveUpRight = createLucideIcon("move-up-right", __iconNode$f);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$e = [
  [
    "path",
    {
      d: "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",
      key: "e79jfc"
    }
  ],
  ["circle", { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor", key: "1okk4w" }],
  ["circle", { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor", key: "f64h9f" }],
  ["circle", { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor", key: "qy21gx" }],
  ["circle", { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor", key: "fotxhn" }]
];
const Palette = createLucideIcon("palette", __iconNode$e);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$d = [
  ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" }],
  ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" }]
];
const Pause = createLucideIcon("pause", __iconNode$d);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$c = [
  [
    "path",
    {
      d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
      key: "10ikf1"
    }
  ]
];
const Play = createLucideIcon("play", __iconNode$c);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$b = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", __iconNode$b);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$a = [
  ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
  ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
];
const Redo2 = createLucideIcon("redo-2", __iconNode$a);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$9 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
];
const RotateCcw = createLucideIcon("rotate-ccw", __iconNode$9);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$8 = [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
];
const Save = createLucideIcon("save", __iconNode$8);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$7 = [
  ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
  ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
  ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
  ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }],
  ["path", { d: "M7 8h8", key: "1jbsf9" }],
  ["path", { d: "M7 12h10", key: "b7w52i" }],
  ["path", { d: "M7 16h6", key: "1vyc9m" }]
];
const ScanText = createLucideIcon("scan-text", __iconNode$7);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$6 = [
  ["path", { d: "M10 5H3", key: "1qgfaw" }],
  ["path", { d: "M12 19H3", key: "yhmn1j" }],
  ["path", { d: "M14 3v4", key: "1sua03" }],
  ["path", { d: "M16 17v4", key: "1q0r14" }],
  ["path", { d: "M21 12h-9", key: "1o4lsq" }],
  ["path", { d: "M21 19h-5", key: "1rlt1p" }],
  ["path", { d: "M21 5h-7", key: "1oszz2" }],
  ["path", { d: "M8 10v4", key: "tgpxqk" }],
  ["path", { d: "M8 12H3", key: "a7s4jb" }]
];
const SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode$6);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  [
    "path",
    {
      d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
      key: "1s2grr"
    }
  ],
  ["path", { d: "M20 2v4", key: "1rf3ol" }],
  ["path", { d: "M22 4h-4", key: "gwowj6" }],
  ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }]
];
const Sparkles = createLucideIcon("sparkles", __iconNode$5);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M10 11v6", key: "nco0om" }],
  ["path", { d: "M14 11v6", key: "outv1u" }],
  ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]
];
const Trash2 = createLucideIcon("trash-2", __iconNode$4);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
  ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
];
const Undo2 = createLucideIcon("undo-2", __iconNode$3);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
];
const Upload = createLucideIcon("upload", __iconNode$2);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12.8 19.6A2 2 0 1 0 14 16H2", key: "148xed" }],
  ["path", { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2", key: "1u4tom" }],
  ["path", { d: "M9.8 4.4A2 2 0 1 1 11 8H2", key: "75valh" }]
];
const Wind = createLucideIcon("wind", __iconNode$1);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
];
const X = createLucideIcon("x", __iconNode);
const DESIGN_WIDTH = 1920;
const DESIGN_HEIGHT = 1080;
const PRESET_IDS = ["sakura", "snow", "rain", "fireflies", "embers", "flame", "stardust", "vortex", "fireworks", "confetti", "mist", "magic", "meteor-shower", "morning-dust", "kongming"];
const SHAPES = ["glow", "circle", "petal", "snowflake", "streak", "star", "smoke", "confetti", "ring", "image"];
const EMITTERS = ["screen", "point", "box", "line", "ring"];
const DEFAULT_QUALITY = { maxParticles: 5e3, pixelRatio: 1.5, timeScale: 1 };
const BASE_CONFIG = {
  preset: "stardust",
  motion: "flow",
  shape: "glow",
  emitter: "screen",
  x: 50,
  y: 50,
  width: 100,
  height: 100,
  radius: 20,
  rate: 55,
  burst: 0,
  maxParticles: 700,
  duration: 0,
  lifeMin: 4,
  lifeMax: 8,
  speedMin: 10,
  speedMax: 40,
  angle: -90,
  spread: 100,
  gravityX: 0,
  gravityY: 0,
  wind: 0,
  drag: 0.15,
  turbulence: 18,
  turbulenceScale: 3e-3,
  attraction: 0,
  vortex: 0,
  sizeMin: 3,
  sizeMax: 9,
  endScale: 0.3,
  opacity: 0.85,
  fadeIn: 0.12,
  fadeOut: 0.35,
  colorStart: "#a6e9ff",
  colorEnd: "#7c79ff",
  spin: 0,
  spinVariation: 45,
  twinkle: 1,
  depth: 0.5,
  blend: "lighter",
  trail: 0,
  texture: "",
  seed: 42,
  prewarm: 3,
  driftDepthMin: 7,
  driftDepthMax: 56,
  driftScaleMin: 45,
  driftScaleMax: 60,
  driftOrientation: -95,
  driftVelocityX: 28.5,
  driftVelocityY: 10.8,
  driftMass: 1,
  driftMassMin: 0.5,
  driftMassMax: 1.5,
  driftMassChance: 0.6,
  driftWindMin: 0.1,
  driftWindMax: 0.6,
  driftWindInterval: 23 / 60,
  driftWindDuration: 272 / 60,
  driftWindSmoothing: 0.83,
  driftWalkChance: 0.1,
  driftWalkX: 0.2,
  driftWalkY: 0.6,
  driftOpacityMin: 0.5,
  driftFadeIn: 0.5
};
const NUMERIC_LIMITS = {
  x: [-100, 200],
  y: [-100, 200],
  width: [0, 300],
  height: [0, 300],
  radius: [0, 150],
  rate: [0, 3e3],
  burst: [0, 5e3],
  maxParticles: [1, 5e3],
  duration: [0, 600],
  lifeMin: [0.05, 30],
  lifeMax: [0.05, 30],
  speedMin: [0, 2500],
  speedMax: [0, 2500],
  angle: [-360, 360],
  spread: [0, 360],
  gravityX: [-2e3, 2e3],
  gravityY: [-2e3, 2e3],
  wind: [-1500, 1500],
  drag: [0, 10],
  turbulence: [0, 1500],
  turbulenceScale: [1e-4, 0.1],
  attraction: [-3e3, 3e3],
  vortex: [-3e3, 3e3],
  sizeMin: [0.5, 200],
  sizeMax: [0.5, 200],
  endScale: [0, 8],
  opacity: [0, 1],
  fadeIn: [0, 0.5],
  fadeOut: [0, 1],
  spin: [-720, 720],
  spinVariation: [0, 720],
  twinkle: [0, 10],
  depth: [0, 0.95],
  trail: [0, 1],
  seed: [0, 2147483647],
  prewarm: [0, 10],
  driftDepthMin: [0.5, 100],
  driftDepthMax: [0.5, 100],
  driftScaleMin: [10, 500],
  driftScaleMax: [10, 500],
  driftOrientation: [-360, 360],
  driftVelocityX: [0, 100],
  driftVelocityY: [0, 100],
  driftMass: [0.1, 10],
  driftMassMin: [0.1, 10],
  driftMassMax: [0.1, 10],
  driftMassChance: [0, 1],
  driftWindMin: [-10, 10],
  driftWindMax: [-10, 10],
  driftWindInterval: [0, 60],
  driftWindDuration: [0, 60],
  driftWindSmoothing: [0, 1],
  driftWalkChance: [0, 1],
  driftWalkX: [0, 10],
  driftWalkY: [0, 10],
  driftOpacityMin: [0, 1],
  driftFadeIn: [0, 30]
};
function finite(value, fallback2, min2, max2) {
  return typeof value === "number" && Number.isFinite(value) ? Math.min(max2, Math.max(min2, value)) : fallback2;
}
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function normalizeConfig(value, base = BASE_CONFIG) {
  const out = { ...base };
  if (!isRecord(value)) return out;
  for (const key of Object.keys(NUMERIC_LIMITS)) {
    const [min2, max2] = NUMERIC_LIMITS[key];
    out[key] = finite(value[key], base[key], min2, max2);
  }
  if (PRESET_IDS.includes(value.preset)) out.preset = value.preset;
  if (value.motion === "flow" || value.motion === "depth-drift") out.motion = value.motion;
  if (SHAPES.includes(value.shape)) out.shape = value.shape;
  if (EMITTERS.includes(value.emitter)) out.emitter = value.emitter;
  if (value.blend === "source-over" || value.blend === "lighter" || value.blend === "screen") out.blend = value.blend;
  for (const key of ["colorStart", "colorEnd"]) {
    if (typeof value[key] === "string" && /^#[0-9a-f]{6}$/i.test(value[key])) out[key] = value[key];
  }
  if (typeof value.texture === "string") out.texture = value.texture.trim().slice(0, 2048);
  out.lifeMax = Math.max(out.lifeMin, out.lifeMax);
  out.speedMax = Math.max(out.speedMin, out.speedMax);
  out.sizeMax = Math.max(out.sizeMin, out.sizeMax);
  out.driftDepthMax = Math.max(out.driftDepthMin, out.driftDepthMax);
  out.driftScaleMax = Math.max(out.driftScaleMin, out.driftScaleMax);
  out.driftMassMax = Math.max(out.driftMassMin, out.driftMassMax);
  out.driftWindMax = Math.max(out.driftWindMin, out.driftWindMax);
  out.driftOpacityMin = Math.min(out.opacity, out.driftOpacityMin);
  out.maxParticles = Math.round(out.maxParticles);
  out.burst = Math.round(out.burst);
  out.seed = Math.round(out.seed);
  return out;
}
function parseConfigJSON(text, base = BASE_CONFIG) {
  if (text.length > 32e3) throw new Error("配置过长，最多 32 KB。");
  let input;
  try {
    input = JSON.parse(text);
  } catch {
    throw new Error("配置不是有效的 JSON，请检查逗号和引号。");
  }
  if (!isRecord(input)) throw new Error("配置必须是 JSON 对象。");
  if (isRecord(input.config)) input = input.config;
  if (!isRecord(input)) throw new Error("缺少粒子配置。");
  for (const [key, value] of Object.entries(input)) {
    if (!Object.prototype.hasOwnProperty.call(BASE_CONFIG, key)) throw new Error(`未知参数：${key}`);
    if (typeof value !== typeof BASE_CONFIG[key]) throw new Error(`参数 ${key} 类型错误。`);
    if (key in NUMERIC_LIMITS && (typeof value !== "number" || !Number.isFinite(value))) throw new Error(`参数 ${key} 必须是有限数值。`);
  }
  if ("preset" in input && !PRESET_IDS.includes(input.preset)) throw new Error("未知预设。");
  if ("motion" in input && !["flow", "depth-drift"].includes(String(input.motion))) throw new Error("未知运动模型。");
  if ("shape" in input && !SHAPES.includes(input.shape)) throw new Error("未知粒子形状。");
  if ("emitter" in input && !EMITTERS.includes(input.emitter)) throw new Error("未知发射器形状。");
  if ("blend" in input && !["source-over", "lighter", "screen"].includes(String(input.blend))) throw new Error("未知混合模式。");
  for (const key of ["colorStart", "colorEnd"]) if (key in input && !/^#[0-9a-f]{6}$/i.test(String(input[key]))) throw new Error(`${key} 请使用 #RRGGBB 颜色。`);
  return normalizeConfig(input, base);
}
function preset(id2, label, description, category, values) {
  return { id: id2, label, description, category, config: normalizeConfig({ ...BASE_CONFIG, ...values, preset: id2 }) };
}
const PRESETS = [
  preset("sakura", "樱落春庭", "轻盈花瓣随暖风飘落，远近层次与翻转构成柔和的前景。", "自然气候", {
    shape: "petal",
    emitter: "box",
    x: 46,
    y: -8,
    width: 115,
    height: 12,
    rate: 32,
    maxParticles: 380,
    lifeMin: 9,
    lifeMax: 15,
    speedMin: 45,
    speedMax: 100,
    angle: 75,
    spread: 45,
    gravityY: 8,
    wind: 28,
    drag: 0.18,
    turbulence: 32,
    turbulenceScale: 4e-3,
    sizeMin: 8,
    sizeMax: 20,
    endScale: 0.85,
    opacity: 0.88,
    fadeIn: 0.04,
    fadeOut: 0.16,
    colorStart: "#ffe4ed",
    colorEnd: "#e981ad",
    spin: 22,
    spinVariation: 120,
    twinkle: 0,
    depth: 0.8,
    blend: "source-over",
    prewarm: 10
  }),
  preset("snow", "静夜初雪", "缓慢下落的六角雪晶，细微横风营造安静、清澈的冬夜。", "自然气候", {
    shape: "snowflake",
    emitter: "box",
    x: 50,
    y: -5,
    width: 115,
    height: 12,
    rate: 72,
    maxParticles: 950,
    lifeMin: 12,
    lifeMax: 20,
    speedMin: 35,
    speedMax: 88,
    angle: 90,
    spread: 35,
    gravityY: 2,
    wind: 4,
    drag: 0.06,
    turbulence: 13,
    turbulenceScale: 5e-3,
    sizeMin: 2.5,
    sizeMax: 10,
    endScale: 0.9,
    opacity: 0.85,
    fadeIn: 0.03,
    fadeOut: 0.12,
    colorStart: "#ffffff",
    colorEnd: "#c5e5ff",
    spin: 8,
    spinVariation: 32,
    twinkle: 0.15,
    depth: 0.85,
    blend: "source-over",
    prewarm: 10
  }),
  preset("rain", "霓虹骤雨", "斜向疾落的冷色雨线与长曝光拖尾，适合雨夜或速度感演出。", "自然气候", {
    shape: "streak",
    emitter: "box",
    x: 42,
    y: -10,
    width: 140,
    height: 14,
    rate: 470,
    maxParticles: 900,
    lifeMin: 1,
    lifeMax: 1.65,
    speedMin: 950,
    speedMax: 1500,
    angle: 77,
    spread: 5,
    gravityY: 320,
    wind: 85,
    drag: 0,
    turbulence: 0,
    sizeMin: 0.7,
    sizeMax: 1.8,
    endScale: 1,
    opacity: 0.55,
    fadeIn: 0.015,
    fadeOut: 0.15,
    colorStart: "#d3edff",
    colorEnd: "#6b9fc5",
    spinVariation: 0,
    twinkle: 0,
    depth: 0.7,
    blend: "screen",
    trail: 0.28,
    prewarm: 1.5
  }),
  preset("fireflies", "夏夜萤海", "暖金萤火在草地上方缓缓游移，每只萤火拥有独立的明灭节奏。", "氛围光影", {
    shape: "glow",
    emitter: "box",
    x: 50,
    y: 70,
    width: 100,
    height: 52,
    rate: 13,
    maxParticles: 180,
    lifeMin: 8,
    lifeMax: 15,
    speedMin: 6,
    speedMax: 30,
    angle: -90,
    spread: 300,
    gravityY: -1,
    wind: 1,
    drag: 0.55,
    turbulence: 30,
    turbulenceScale: 6e-3,
    sizeMin: 3,
    sizeMax: 8,
    endScale: 0.75,
    opacity: 0.95,
    fadeIn: 0.2,
    fadeOut: 0.3,
    colorStart: "#edff97",
    colorEnd: "#ffc65c",
    spinVariation: 0,
    twinkle: 1.7,
    depth: 0.65,
    blend: "lighter",
    prewarm: 6
  }),
  preset("embers", "余烬流金", "火星由画面底部升起，在紊流中拉出细小金色轨迹，逐渐变暗。", "能量演出", {
    shape: "glow",
    emitter: "box",
    x: 50,
    y: 106,
    width: 110,
    height: 8,
    rate: 100,
    maxParticles: 550,
    lifeMin: 3,
    lifeMax: 6.5,
    speedMin: 100,
    speedMax: 260,
    angle: -90,
    spread: 50,
    gravityY: -18,
    wind: 18,
    drag: 0.23,
    turbulence: 75,
    turbulenceScale: 4e-3,
    sizeMin: 1.5,
    sizeMax: 6,
    endScale: 0.12,
    opacity: 1,
    fadeIn: 0.025,
    fadeOut: 0.6,
    colorStart: "#ffde88",
    colorEnd: "#de3b1c",
    spinVariation: 60,
    twinkle: 2.4,
    depth: 0.6,
    blend: "lighter",
    trail: 0.35,
    prewarm: 4
  }),
  preset("flame", "赤焰呼吸", "集中的火焰喷流，明亮焰芯沿上升气流扩散为深红焰尾。", "能量演出", {
    shape: "smoke",
    emitter: "box",
    x: 50,
    y: 90,
    width: 11,
    height: 4,
    rate: 170,
    maxParticles: 600,
    lifeMin: 1.1,
    lifeMax: 2.5,
    speedMin: 135,
    speedMax: 310,
    angle: -90,
    spread: 30,
    gravityY: -110,
    wind: 0,
    drag: 0.24,
    turbulence: 105,
    turbulenceScale: 0.01,
    sizeMin: 18,
    sizeMax: 44,
    endScale: 1.8,
    opacity: 0.56,
    fadeIn: 0.03,
    fadeOut: 0.75,
    colorStart: "#ffdf87",
    colorEnd: "#ce2013",
    spin: -10,
    spinVariation: 140,
    twinkle: 0.3,
    depth: 0.35,
    blend: "lighter",
    prewarm: 2
  }),
  preset("stardust", "星尘漫游", "蓝紫色星光铺满舞台，轻微游移、呼吸与景深形成梦境氛围。", "氛围光影", {
    shape: "star",
    emitter: "screen",
    rate: 42,
    maxParticles: 480,
    lifeMin: 6,
    lifeMax: 11,
    speedMin: 8,
    speedMax: 28,
    turbulence: 12,
    sizeMin: 2,
    sizeMax: 7,
    endScale: 0.35,
    colorStart: "#c8f5ff",
    colorEnd: "#aa82ff",
    spin: 9,
    spinVariation: 20,
    twinkle: 1.2,
    depth: 0.8,
    prewarm: 7
  }),
  preset("vortex", "星环涡流", "青蓝粒子从环形边界进入，以切向力与中心引力勾勒旋转星环。", "魔法奇观", {
    shape: "glow",
    emitter: "ring",
    x: 50,
    y: 50,
    radius: 32,
    rate: 170,
    maxParticles: 1e3,
    lifeMin: 4,
    lifeMax: 7,
    speedMin: 20,
    speedMax: 65,
    angle: 0,
    spread: 360,
    drag: 0.35,
    turbulence: 12,
    attraction: 200,
    vortex: 310,
    sizeMin: 2,
    sizeMax: 5.5,
    endScale: 0.05,
    opacity: 0.95,
    fadeIn: 0.08,
    fadeOut: 0.3,
    colorStart: "#78f9ff",
    colorEnd: "#8a5fff",
    spinVariation: 0,
    twinkle: 0.3,
    depth: 0.2,
    blend: "lighter",
    trail: 0.72,
    prewarm: 5
  }),
  preset("fireworks", "流光礼花", "一次性的高密度放射礼花，彩色火花带拖尾下坠并自然消散。", "庆典瞬发", {
    shape: "glow",
    emitter: "point",
    x: 50,
    y: 36,
    rate: 0,
    burst: 380,
    maxParticles: 650,
    duration: 0.1,
    lifeMin: 1.8,
    lifeMax: 3.7,
    speedMin: 120,
    speedMax: 600,
    angle: -90,
    spread: 360,
    gravityY: 145,
    drag: 0.45,
    turbulence: 10,
    sizeMin: 2,
    sizeMax: 5,
    endScale: 0.08,
    opacity: 1,
    fadeIn: 0,
    fadeOut: 0.7,
    colorStart: "#fff5c2",
    colorEnd: "#ed67a0",
    spinVariation: 0,
    twinkle: 2,
    depth: 0.2,
    blend: "lighter",
    trail: 0.92,
    prewarm: 0
  }),
  preset("confetti", "缤纷庆典", "彩纸从顶部瞬间洒落，翻转与旋转构成轻快的庆祝演出。", "庆典瞬发", {
    shape: "confetti",
    emitter: "box",
    x: 50,
    y: -5,
    width: 94,
    height: 10,
    rate: 0,
    burst: 260,
    maxParticles: 450,
    duration: 0.1,
    lifeMin: 5,
    lifeMax: 9,
    speedMin: 100,
    speedMax: 260,
    angle: 90,
    spread: 110,
    gravityY: 130,
    wind: 12,
    drag: 0.55,
    turbulence: 55,
    turbulenceScale: 7e-3,
    sizeMin: 6,
    sizeMax: 15,
    endScale: 0.95,
    opacity: 0.98,
    fadeIn: 0,
    fadeOut: 0.15,
    colorStart: "#ffe291",
    colorEnd: "#ff69b5",
    spin: 40,
    spinVariation: 420,
    twinkle: 0,
    depth: 0.75,
    blend: "source-over",
    prewarm: 0
  }),
  preset("mist", "月下薄雾", "大尺寸柔雾横向舒展，低透明度叠加营造地表薄雾与月色层次。", "氛围光影", {
    shape: "smoke",
    emitter: "box",
    x: 50,
    y: 79,
    width: 130,
    height: 36,
    rate: 10,
    maxParticles: 180,
    lifeMin: 11,
    lifeMax: 18,
    speedMin: 10,
    speedMax: 25,
    angle: -8,
    spread: 35,
    wind: 3,
    drag: 0.08,
    turbulence: 5,
    turbulenceScale: 2e-3,
    sizeMin: 95,
    sizeMax: 195,
    endScale: 2,
    opacity: 0.15,
    fadeIn: 0.3,
    fadeOut: 0.5,
    colorStart: "#c0d4e1",
    colorEnd: "#8796be",
    spin: 2,
    spinVariation: 8,
    twinkle: 0,
    depth: 0.35,
    blend: "source-over",
    prewarm: 10
  }),
  preset("magic", "秘法共鸣", "金色符环与紫色能量轨迹环绕中心，在吸引与旋转中交织成法阵。", "魔法奇观", {
    shape: "ring",
    emitter: "ring",
    x: 50,
    y: 53,
    radius: 24,
    rate: 65,
    maxParticles: 420,
    lifeMin: 3,
    lifeMax: 6,
    speedMin: 25,
    speedMax: 70,
    angle: -90,
    spread: 360,
    drag: 0.65,
    turbulence: 20,
    attraction: 115,
    vortex: -210,
    sizeMin: 4,
    sizeMax: 14,
    endScale: 0.15,
    opacity: 0.85,
    fadeIn: 0.1,
    fadeOut: 0.4,
    colorStart: "#ffe4a3",
    colorEnd: "#b276ff",
    spin: 65,
    spinVariation: 90,
    twinkle: 0.65,
    depth: 0.3,
    blend: "lighter",
    trail: 0.45,
    prewarm: 4
  }),
  preset("meteor-shower", "流星赴约", "蓝白流星从夜空上方错峰划过，大小与速度各异，细长尾迹逐渐淡去。", "自然气候", {
    shape: "glow",
    emitter: "box",
    x: 70,
    y: -6,
    width: 130,
    height: 18,
    rate: 3,
    maxParticles: 32,
    lifeMin: 1.5,
    lifeMax: 3,
    speedMin: 780,
    speedMax: 1300,
    angle: 140,
    spread: 12,
    gravityX: 0,
    gravityY: 0,
    wind: 0,
    drag: 0,
    turbulence: 0,
    sizeMin: 3,
    sizeMax: 6,
    endScale: 0.55,
    opacity: 0.98,
    fadeIn: 0.04,
    fadeOut: 0.45,
    colorStart: "#edfaff",
    colorEnd: "#72a5ec",
    spinVariation: 0,
    twinkle: 0,
    depth: 0.65,
    blend: "lighter",
    trail: 1,
    prewarm: 2.2
  }),
  preset("morning-dust", "晨窗浮尘", "暖色微尘在晨光中缓缓游移，远处细点与近处柔光轻轻明灭，适合日常场景。", "氛围光影", {
    shape: "glow",
    emitter: "box",
    x: 50,
    y: 48,
    width: 108,
    height: 90,
    rate: 12,
    maxParticles: 260,
    lifeMin: 10,
    lifeMax: 18,
    speedMin: 3,
    speedMax: 12,
    angle: -65,
    spread: 145,
    gravityX: 0,
    gravityY: -0.3,
    wind: 0.6,
    drag: 0.35,
    turbulence: 4,
    turbulenceScale: 4e-3,
    sizeMin: 0.8,
    sizeMax: 3.5,
    endScale: 0.7,
    opacity: 0.5,
    fadeIn: 0.2,
    fadeOut: 0.35,
    colorStart: "#fff0c5",
    colorEnd: "#d9b382",
    spinVariation: 0,
    twinkle: 0.25,
    depth: 0.9,
    blend: "screen",
    trail: 0,
    prewarm: 10
  }),
  preset("kongming", "万灯寄愿", "孔明灯载着心愿缓缓升空，远近灯火随风漂游，汇成温暖的夜色。", "氛围光影", {
    motion: "depth-drift",
    shape: "image",
    texture: "builtin:kongming-lantern",
    emitter: "box",
    x: 50,
    y: 35,
    width: 140,
    height: 170,
    rate: 0,
    burst: 130,
    maxParticles: 500,
    duration: 0,
    lifeMin: 20,
    lifeMax: 30,
    gravityX: 0,
    gravityY: -1,
    wind: 0,
    drag: 0.48,
    opacity: 0.7,
    fadeOut: 0.2,
    colorStart: "#ffe8a3",
    colorEnd: "#ffad32",
    blend: "source-over",
    trail: 0,
    prewarm: 0,
    driftDepthMin: 7,
    driftDepthMax: 56,
    driftScaleMin: 45,
    driftScaleMax: 60,
    driftOrientation: -95,
    driftVelocityX: 28.5,
    driftVelocityY: 10.8,
    driftMass: 1,
    driftMassMin: 0.5,
    driftMassMax: 1.5,
    driftMassChance: 0.6,
    driftWindMin: 0.1,
    driftWindMax: 0.6,
    driftWindInterval: 23 / 60,
    driftWindDuration: 272 / 60,
    driftWindSmoothing: 0.83,
    driftWalkChance: 0.1,
    driftWalkX: 0.2,
    driftWalkY: 0.6,
    driftOpacityMin: 0.5,
    driftFadeIn: 500 / 60
  })
];
function getPreset(id2) {
  return { ...(PRESETS.find((item) => item.id === id2) ?? PRESETS.find((item) => item.id === "stardust")).config };
}
const MAX_TRACKS = 16;
const MAX_PLAYS = 64;
const MAX_ACTIVE_SHOTS = 64;
function createProgram(config) {
  const clean = normalizeConfig(config);
  return {
    version: 1,
    tracks: [{ id: "track-1", name: "轨道 1", enabled: true, delay: 0, plays: 1, interval: 1, config: clean }],
    loop: "count",
    rounds: 1,
    period: 3,
    seed: clean.seed,
    maxParticles: clean.maxParticles
  };
}
function normalizeProgram(value) {
  if (!isRecord(value) || value.version !== 1 || !Array.isArray(value.tracks) || value.tracks.length < 1 || value.tracks.length > MAX_TRACKS) throw new Error(`演出预设需要 1～${MAX_TRACKS} 条轨道。`);
  if (value.loop !== "count" && value.loop !== "forever") throw new Error("请选择有限轮次或持续循环。");
  const seen = /* @__PURE__ */ new Set();
  const tracks = value.tracks.map((raw, index) => {
    if (!isRecord(raw) || typeof raw.id !== "string" || !/^[a-zA-Z0-9_-]{1,100}$/.test(raw.id) || seen.has(raw.id) || !isRecord(raw.config)) throw new Error("轨道 ID、粒子配置无效或 ID 重复。");
    seen.add(raw.id);
    return {
      id: raw.id,
      name: typeof raw.name === "string" ? raw.name.trim().slice(0, 64) || `轨道 ${index + 1}` : `轨道 ${index + 1}`,
      enabled: raw.enabled !== false,
      delay: finite(raw.delay, 0, 0, 600),
      plays: Math.round(finite(raw.plays, 1, 1, MAX_PLAYS)),
      interval: finite(raw.interval, 1, 0.05, 60),
      config: normalizeConfig(raw.config)
    };
  });
  return {
    version: 1,
    tracks,
    loop: value.loop,
    rounds: Math.round(finite(value.rounds, 1, 1, 1e3)),
    period: finite(value.period, 3, 0.05, 600),
    seed: Math.round(finite(value.seed, 42, 0, 2147483647)),
    maxParticles: Math.round(finite(value.maxParticles, 5e3, 1, 5e3))
  };
}
function validateProgram(program) {
  const errors = [];
  const repeating = program.loop === "forever" || program.rounds > 1;
  const enabled = program.tracks.filter((track) => track.enabled);
  if (!enabled.length) errors.push("请至少启用一条发射轨道。");
  for (const track of enabled) {
    const end = track.delay + (track.plays - 1) * track.interval;
    if (end > 600) errors.push(`「${track.name}」一轮的发射时间超过 600 秒。`);
    if (repeating && end + 0.05 > program.period + 1e-9) errors.push(`「${track.name}」最后一发位于 ${end.toFixed(2)} 秒，请将每轮周期设为至少 ${(end + 0.05).toFixed(2)} 秒。`);
    if ((repeating || track.plays > 1) && (track.config.rate > 0 || track.config.motion === "depth-drift") && track.config.duration === 0) {
      errors.push(`「${track.name}」是持续效果；重复播放前请设置大于 0 的单次发射时长。`);
    }
  }
  return errors;
}
function programTimelineKey(program) {
  return JSON.stringify([
    program.loop,
    program.rounds,
    program.period,
    program.seed,
    program.tracks.map((track) => [track.id, track.enabled, track.delay, track.plays, track.interval, track.config.motion, track.config.seed])
  ]);
}
function parseProgramJSON(text) {
  if (text.length > 4e5) throw new Error("演出配置过长，最多 400 KB。");
  let raw;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new Error("演出配置不是有效的 JSON。");
  }
  if (!isRecord(raw)) throw new Error("演出配置必须是 JSON 对象。");
  const fields = ["version", "tracks", "loop", "rounds", "period", "seed", "maxParticles"];
  for (const key of Object.keys(raw)) if (!fields.includes(key)) throw new Error(`未知演出参数：${key}`);
  for (const key of ["rounds", "period", "seed", "maxParticles"]) {
    if (typeof raw[key] !== "number" || !Number.isFinite(raw[key])) throw new Error(`演出参数 ${key} 必须是有限数值。`);
  }
  if (Array.isArray(raw.tracks)) for (const track of raw.tracks) {
    if (!isRecord(track)) throw new Error("轨道配置无效。");
    for (const key of Object.keys(track)) if (!["id", "name", "enabled", "delay", "plays", "interval", "config"].includes(key)) throw new Error(`未知轨道参数：${key}`);
    if (typeof track.name !== "string" || typeof track.enabled !== "boolean") throw new Error("轨道名称或启用状态类型错误。");
    for (const key of ["delay", "plays", "interval"]) if (typeof track[key] !== "number" || !Number.isFinite(track[key])) throw new Error(`轨道参数 ${key} 必须是有限数值。`);
    track.config = parseConfigJSON(JSON.stringify(track.config));
  }
  const program = normalizeProgram(raw);
  const errors = validateProgram(program);
  if (errors.length) throw new Error(errors.join("\n"));
  return program;
}
const STEP$2 = 1 / 60;
const TAU = Math.PI * 2;
const PALETTE_STEPS = 32;
function snapshotNumber(value, min2 = 0, max2 = 1e12) {
  return typeof value === "number" && Number.isFinite(value) && value >= min2 && value <= max2;
}
function cloneParticle(p) {
  return { ...p, trail: p.trail.map((point) => ({ ...point })) };
}
function readParticleSnapshot(value) {
  if (!isRecord(value)) return void 0;
  const signed = ["x", "y", "previousX", "previousY", "vx", "vy", "rotation", "spin", "phase"];
  const positive = ["age", "size", "startSize", "trailClock"];
  if (signed.some((key) => !snapshotNumber(value[key], -1e12)) || positive.some((key) => !snapshotNumber(value[key]))) return void 0;
  if (!snapshotNumber(value.life, 0.05, 30) || !snapshotNumber(value.depth, 0.01, 100) || !snapshotNumber(value.opacity, 0, 1) || typeof value.color !== "string" || !/^rgb\(\d{1,3},\d{1,3},\d{1,3}\)$/.test(value.color) || !Array.isArray(value.trail) || value.trail.length > 18) return void 0;
  const trail = [];
  for (const point of value.trail) {
    if (!isRecord(point) || !snapshotNumber(point.x, -1e12) || !snapshotNumber(point.y, -1e12)) return void 0;
    trail.push({ x: point.x, y: point.y });
  }
  if (value.imageScale !== void 0 && !snapshotNumber(value.imageScale, 0, 100)) return void 0;
  return {
    x: value.x,
    y: value.y,
    previousX: value.previousX,
    previousY: value.previousY,
    vx: value.vx,
    vy: value.vy,
    age: value.age,
    life: value.life,
    size: value.size,
    startSize: value.startSize,
    opacity: value.opacity,
    rotation: value.rotation,
    spin: value.spin,
    depth: value.depth,
    phase: value.phase,
    color: value.color,
    trail,
    trailClock: value.trailClock,
    ...value.imageScale === void 0 ? {} : { imageScale: value.imageScale }
  };
}
function validateFlowSnapshot(value) {
  if (!isRecord(value) || value.version !== 1 || value.kind !== "flow" || !snapshotNumber(value.randomState, 0, 4294967295) || !Number.isInteger(value.randomState) || !snapshotNumber(value.elapsed) || !snapshotNumber(value.flowTime) || !snapshotNumber(value.accumulator, 0, 1 / 60) || !snapshotNumber(value.emissionRemainder, 0, 1) || typeof value.stopped !== "boolean" || typeof value.hitBudget !== "boolean" || !snapshotNumber(value.stopTime) || !snapshotNumber(value.stopDuration, 0, 600) || !Array.isArray(value.particles) || value.particles.length > 5e3) return void 0;
  const particles = [];
  for (const item of value.particles) {
    const p = readParticleSnapshot(item);
    if (!p) return void 0;
    particles.push(p);
  }
  return {
    version: 1,
    kind: "flow",
    randomState: value.randomState,
    elapsed: value.elapsed,
    flowTime: value.flowTime,
    accumulator: value.accumulator,
    emissionRemainder: value.emissionRemainder,
    stopped: value.stopped,
    stopTime: value.stopTime,
    stopDuration: value.stopDuration,
    hitBudget: value.hitBudget,
    particles
  };
}
function palette(start, end) {
  const a = Number.parseInt(start.slice(1), 16);
  const b = Number.parseInt(end.slice(1), 16);
  return Array.from({ length: PALETTE_STEPS + 1 }, (_, index) => {
    const t = index / PALETTE_STEPS;
    const channel = (shift) => Math.round((a >> shift & 255) * (1 - t) + (b >> shift & 255) * t);
    return `rgb(${channel(16)},${channel(8)},${channel(0)})`;
  });
}
class ParticleSimulation {
  constructor(config, budget = 5e3, checkpoint) {
    this.items = [];
    this.elapsed = 0;
    this.flowTime = 0;
    this.accumulator = 0;
    this.emissionRemainder = 0;
    this.stopped = false;
    this.stopTime = 0;
    this.stopDuration = 0;
    this.disposed = false;
    this.hitBudget = false;
    this.settings = normalizeConfig(config);
    this.randomState = this.settings.seed >>> 0;
    this.colors = palette(this.settings.colorStart, this.settings.colorEnd);
    this.externalBudget = Math.floor(finite(budget, 5e3, 0, 5e3));
    if (checkpoint) {
      const saved = validateFlowSnapshot(checkpoint);
      if (!saved) throw new Error("Invalid flow particle checkpoint");
      this.randomState = saved.randomState;
      this.elapsed = saved.elapsed;
      this.flowTime = saved.flowTime;
      this.accumulator = saved.accumulator;
      this.emissionRemainder = saved.emissionRemainder;
      this.stopped = saved.stopped;
      this.stopTime = saved.stopTime;
      this.stopDuration = saved.stopDuration;
      this.hitBudget = saved.hitBudget;
      this.items = saved.particles;
      this.trim();
      return;
    }
    if (this.settings.rate > 0 && this.settings.prewarm > 0) {
      const ticks = Math.floor(this.settings.prewarm / STEP$2);
      for (let i = 0; i < ticks; i++) this.advance(STEP$2, true);
      this.elapsed = 0;
      this.emissionRemainder = 0;
    }
    this.emit(this.settings.burst);
  }
  get config() {
    return this.settings;
  }
  static restore(config, checkpoint, budget = 5e3) {
    const saved = validateFlowSnapshot(checkpoint);
    if (!saved) throw new Error("Invalid flow particle checkpoint");
    return new ParticleSimulation(config, budget, saved);
  }
  snapshot() {
    return {
      version: 1,
      kind: "flow",
      randomState: this.randomState,
      elapsed: this.elapsed,
      flowTime: this.flowTime,
      accumulator: this.accumulator,
      emissionRemainder: this.emissionRemainder,
      stopped: this.stopped || this.disposed,
      stopTime: this.stopTime,
      stopDuration: this.stopDuration,
      hitBudget: this.hitBudget,
      particles: this.items.map(cloneParticle)
    };
  }
  get particles() {
    return this.items;
  }
  get capped() {
    return this.hitBudget && this.items.length >= this.capacity;
  }
  get finished() {
    if (this.disposed) return true;
    const emissionEnded = this.stopped || this.settings.rate === 0 || this.settings.duration > 0 && this.elapsed + 1e-9 >= this.settings.duration;
    return emissionEnded && this.items.length === 0;
  }
  get capacity() {
    return Math.min(this.externalBudget, this.settings.maxParticles);
  }
  updateConfig(config) {
    if (this.disposed) return;
    const next2 = normalizeConfig(config);
    if (next2.colorStart !== this.settings.colorStart || next2.colorEnd !== this.settings.colorEnd) {
      this.colors = palette(next2.colorStart, next2.colorEnd);
    }
    this.settings = next2;
    this.trim();
    for (const p of this.items) this.appearance(p);
  }
  setBudget(budget) {
    if (this.disposed) return;
    this.externalBudget = Math.floor(finite(budget, this.externalBudget, 0, 5e3));
    this.trim();
  }
  trim() {
    if (this.items.length > this.capacity) {
      this.items.length = this.capacity;
      this.hitBudget = true;
    }
  }
  /** Zero stops emission and lets particles finish naturally. Positive values fade in seconds. */
  stop(fadeOut) {
    if (this.disposed || this.stopped) return;
    this.stopped = true;
    this.stopTime = 0;
    this.stopDuration = finite(fadeOut, 0, 0, 600);
    this.emissionRemainder = 0;
  }
  step(dt) {
    if (this.disposed || !Number.isFinite(dt) || dt <= 0 || this.finished) return;
    this.accumulator += Math.min(dt, 10);
    while (this.accumulator + 1e-10 >= STEP$2) {
      this.advance(STEP$2, false);
      this.accumulator -= STEP$2;
      if (this.finished) {
        this.accumulator = 0;
        break;
      }
    }
    this.accumulator = Math.max(0, this.accumulator);
  }
  destroy() {
    this.disposed = true;
    this.items.length = 0;
    this.accumulator = 0;
  }
  random() {
    let value = this.randomState += 1831565813;
    this.randomState >>>= 0;
    value = Math.imul(value ^ value >>> 15, value | 1);
    value ^= value + Math.imul(value ^ value >>> 7, value | 61);
    return ((value ^ value >>> 14) >>> 0) / 4294967296;
  }
  range(min2, max2) {
    return min2 + (max2 - min2) * this.random();
  }
  emit(requested) {
    const count = Math.min(Math.max(0, Math.floor(requested)), this.capacity - this.items.length);
    if (requested > count) this.hitBudget = true;
    const c = this.settings;
    for (let index = 0; index < count; index++) {
      let x = c.x * DESIGN_WIDTH / 100;
      let y = c.y * DESIGN_HEIGHT / 100;
      if (c.emitter === "screen") {
        x = this.random() * DESIGN_WIDTH;
        y = this.random() * DESIGN_HEIGHT;
      } else if (c.emitter === "box") {
        x += this.range(-0.5, 0.5) * c.width * DESIGN_WIDTH / 100;
        y += this.range(-0.5, 0.5) * c.height * DESIGN_HEIGHT / 100;
      } else if (c.emitter === "line") {
        const position2 = this.range(-0.5, 0.5);
        x += position2 * c.width * DESIGN_WIDTH / 100;
        y += position2 * c.height * DESIGN_HEIGHT / 100;
      } else if (c.emitter === "ring") {
        const angle2 = this.random() * TAU;
        const radius = c.radius * DESIGN_HEIGHT / 100;
        x += Math.cos(angle2) * radius;
        y += Math.sin(angle2) * radius;
      }
      const depth = 1 + this.range(-0.7, 0.4) * c.depth;
      const angle = (c.angle + this.range(-c.spread / 2, c.spread / 2)) * Math.PI / 180;
      const speed = this.range(c.speedMin, c.speedMax) * depth;
      const startSize = this.range(c.sizeMin, c.sizeMax) * depth;
      const particle = {
        x,
        y,
        previousX: x,
        previousY: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        age: 0,
        life: this.range(c.lifeMin, c.lifeMax),
        startSize,
        size: startSize,
        opacity: 0,
        rotation: this.random() * TAU,
        spin: (c.spin + this.range(-c.spinVariation, c.spinVariation)) * Math.PI / 180,
        depth,
        phase: this.random() * TAU,
        color: this.colors[0],
        trail: [],
        trailClock: 0
      };
      this.appearance(particle);
      this.items.push(particle);
    }
  }
  appearance(p) {
    const c = this.settings;
    const t = Math.min(1, Math.max(0, p.age / p.life));
    const fadeIn = c.fadeIn > 0 ? Math.min(1, t / c.fadeIn) : 1;
    const fadeOut = c.fadeOut > 0 ? Math.min(1, (1 - t) / c.fadeOut) : 1;
    const stopAlpha = this.stopped && this.stopDuration > 0 ? Math.max(0, 1 - this.stopTime / this.stopDuration) : 1;
    const shimmer = c.twinkle > 0 ? 0.57 + 0.43 * Math.sin(p.age * c.twinkle * TAU + p.phase) ** 2 : 1;
    p.opacity = Math.min(1, Math.max(0, c.opacity * fadeIn * fadeOut * shimmer * stopAlpha * Math.min(1, p.depth + 0.18)));
    p.size = Math.max(0, p.startSize * (1 + (c.endScale - 1) * t));
    p.color = this.colors[Math.min(PALETTE_STEPS, Math.floor(t * PALETTE_STEPS))];
  }
  advance(dt, warming) {
    const c = this.settings;
    this.flowTime += dt;
    if (this.stopped) {
      this.stopTime += dt;
      if (this.stopDuration > 0 && this.stopTime + 1e-9 >= this.stopDuration) {
        this.items.length = 0;
        return;
      }
    } else {
      const emittingTime = warming || c.duration === 0 ? dt : Math.max(0, Math.min(dt, c.duration - this.elapsed));
      this.emissionRemainder += c.rate * emittingTime;
      const count = Math.floor(this.emissionRemainder + 1e-9);
      this.emissionRemainder = Math.max(0, this.emissionRemainder - count);
      if (count > 0) this.emit(count);
    }
    this.elapsed += dt;
    const damping = Math.exp(-c.drag * dt);
    const centerX = c.x * DESIGN_WIDTH / 100;
    const centerY = c.y * DESIGN_HEIGHT / 100;
    const trailLength = c.trail > 0 ? Math.ceil(3 + c.trail * 15) : 0;
    let write = 0;
    for (const p of this.items) {
      p.age += dt;
      if (p.age + 1e-9 >= p.life) continue;
      p.previousX = p.x;
      p.previousY = p.y;
      let ax = c.gravityX + c.wind;
      let ay = c.gravityY;
      if (c.turbulence > 0) {
        const spatialX = p.x * c.turbulenceScale;
        const spatialY = p.y * c.turbulenceScale;
        const clock = this.flowTime * 0.55;
        ax += Math.sin(spatialY + clock + p.phase) * Math.cos(spatialX * 0.63 - clock) * c.turbulence;
        ay += Math.cos(spatialX - clock + p.phase) * Math.sin(spatialY * 0.73 + clock) * c.turbulence;
      }
      if (c.attraction !== 0 || c.vortex !== 0) {
        const dx = centerX - p.x;
        const dy = centerY - p.y;
        const distance = Math.hypot(dx, dy);
        if (distance > 1e-3) {
          const falloff = 1 / (1 + distance / 650);
          ax += (dx * c.attraction - dy * c.vortex) / distance * falloff;
          ay += (dy * c.attraction + dx * c.vortex) / distance * falloff;
        }
      }
      p.vx = (p.vx + ax * dt * p.depth) * damping;
      p.vy = (p.vy + ay * dt * p.depth) * damping;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rotation += p.spin * dt;
      if (!Number.isFinite(p.x + p.y + p.vx + p.vy) || Math.abs(p.x) > 1e7 || Math.abs(p.y) > 1e7) continue;
      if (trailLength > 0) {
        p.trailClock += dt;
        if (p.trailClock + 1e-9 >= 1 / 30) {
          p.trailClock %= 1 / 30;
          p.trail.push({ x: p.previousX, y: p.previousY });
        }
        if (p.trail.length > trailLength) p.trail.splice(0, p.trail.length - trailLength);
      } else if (p.trail.length > 0) {
        p.trail.length = 0;
      }
      this.appearance(p);
      this.items[write++] = p;
    }
    this.items.length = write;
  }
}
const STEP$1 = 1 / 60;
function validateDepthDriftSnapshot(value) {
  if (!isRecord(value) || value.version !== 1 || value.kind !== "depth-drift" || !snapshotNumber(value.randomState, 0, 4294967295) || !Number.isInteger(value.randomState) || !snapshotNumber(value.elapsed) || !snapshotNumber(value.accumulator, 0, 1 / 60) || typeof value.windActive !== "boolean" || !snapshotNumber(value.gust, -10, 10) || typeof value.stopped !== "boolean" || typeof value.settledEntry !== "boolean" || typeof value.naturalAtStop !== "boolean" || !snapshotNumber(value.stopTime) || !snapshotNumber(value.stopDuration, 0, 600) || !snapshotNumber(value.retirementAtStop) || !snapshotNumber(value.entryAtStop, 0, 1) || !Array.isArray(value.particles) || value.particles.length > 5e3) return void 0;
  const particles = [];
  for (const item of value.particles) {
    const p = readParticleSnapshot(item);
    if (!p || !isRecord(item) || !snapshotNumber(item.mass, 0.1, 10) || !snapshotNumber(item.targetOpacity, 0, 1) || !snapshotNumber(item.imageScale, 0, 100)) return void 0;
    particles.push({ ...p, mass: item.mass, targetOpacity: item.targetOpacity, imageScale: item.imageScale });
  }
  return {
    version: 1,
    kind: "depth-drift",
    randomState: value.randomState,
    elapsed: value.elapsed,
    accumulator: value.accumulator,
    windActive: value.windActive,
    gust: value.gust,
    stopped: value.stopped,
    stopTime: value.stopTime,
    stopDuration: value.stopDuration,
    entryAtStop: value.entryAtStop,
    retirementAtStop: value.retirementAtStop,
    naturalAtStop: value.naturalAtStop,
    settledEntry: value.settledEntry,
    particles
  };
}
class DepthDriftSimulation {
  constructor(config, budget = 5e3, settledEntry = false, checkpoint) {
    this.settledEntry = settledEntry;
    this.items = [];
    this.elapsed = 0;
    this.accumulator = 0;
    this.windActive = false;
    this.gust = 0;
    this.stopped = false;
    this.stopTime = 0;
    this.stopDuration = 0;
    this.entryAtStop = 1;
    this.retirementAtStop = 0;
    this.naturalAtStop = false;
    this.disposed = false;
    this.settings = normalizeConfig(config);
    this.randomState = this.settings.seed >>> 0;
    this.budget = Math.floor(finite(budget, 5e3, 0, 5e3));
    if (checkpoint) {
      const saved = validateDepthDriftSnapshot(checkpoint);
      if (!saved) throw new Error("Invalid depth particle checkpoint");
      this.randomState = saved.randomState;
      this.elapsed = saved.elapsed;
      this.accumulator = saved.accumulator;
      this.windActive = saved.windActive;
      this.gust = saved.gust;
      this.stopped = saved.stopped;
      this.stopTime = saved.stopTime;
      this.stopDuration = saved.stopDuration;
      this.entryAtStop = saved.entryAtStop;
      this.retirementAtStop = saved.retirementAtStop;
      this.naturalAtStop = saved.naturalAtStop;
      this.items = saved.particles.slice(0, this.target);
      return;
    }
    this.populate();
  }
  get config() {
    return this.settings;
  }
  static restore(config, checkpoint, budget = 5e3) {
    const saved = validateDepthDriftSnapshot(checkpoint);
    if (!saved) throw new Error("Invalid depth particle checkpoint");
    return new DepthDriftSimulation(config, budget, saved.settledEntry, saved);
  }
  snapshot() {
    return {
      version: 1,
      kind: "depth-drift",
      randomState: this.randomState,
      elapsed: this.elapsed,
      accumulator: this.accumulator,
      windActive: this.windActive,
      gust: this.gust,
      stopped: this.stopped || this.disposed,
      stopTime: this.stopTime,
      stopDuration: this.stopDuration,
      entryAtStop: this.entryAtStop,
      retirementAtStop: this.retirementAtStop,
      naturalAtStop: this.naturalAtStop,
      settledEntry: this.settledEntry,
      particles: this.items.map((p) => ({
        ...cloneParticle(p),
        mass: p.mass,
        targetOpacity: p.targetOpacity,
        imageScale: p.imageScale
      }))
    };
  }
  get particles() {
    return this.items;
  }
  get target() {
    return Math.min(this.settings.burst, this.settings.maxParticles, this.budget);
  }
  get emitting() {
    return !this.stopped && (this.settings.duration === 0 || this.elapsed + 1e-9 < this.settings.duration);
  }
  get capped() {
    return this.settings.burst > this.target && this.items.length >= this.target;
  }
  get finished() {
    return this.disposed || this.items.length === 0 && (!this.emitting || this.settings.burst === 0);
  }
  random() {
    let value = this.randomState += 1831565813;
    this.randomState >>>= 0;
    value = Math.imul(value ^ value >>> 15, value | 1);
    value ^= value + Math.imul(value ^ value >>> 7, value | 61);
    return ((value ^ value >>> 14) >>> 0) / 4294967296;
  }
  range(min2, max2) {
    return min2 + (max2 - min2) * this.random();
  }
  bounds() {
    const c = this.settings;
    const width = Math.max(1, c.width * DESIGN_WIDTH / 100);
    const height = Math.max(1, c.height * DESIGN_HEIGHT / 100);
    const x = c.x * DESIGN_WIDTH / 100;
    const y = c.y * DESIGN_HEIGHT / 100;
    return { left: x - width / 2, right: x + width / 2, top: y - height / 2, bottom: y + height / 2 };
  }
  sampleDepthAndMass(p) {
    const c = this.settings;
    p.depth = this.range(c.driftDepthMin, c.driftDepthMax);
    p.mass = this.random() < c.driftMassChance ? this.range(c.driftMassMin, c.driftMassMax) : c.driftMass;
    p.imageScale = this.range(c.driftScaleMin, c.driftScaleMax) / (100 * Math.sqrt(p.depth));
    p.startSize = p.size = p.imageScale * 75;
  }
  populate() {
    if (!this.emitting || this.disposed) return;
    const c = this.settings;
    const bounds = this.bounds();
    while (this.items.length < this.target) {
      const x = c.emitter === "point" ? c.x * DESIGN_WIDTH / 100 : this.range(bounds.left, bounds.right);
      const y = c.emitter === "point" ? c.y * DESIGN_HEIGHT / 100 : this.range(bounds.top, bounds.bottom);
      const p = {
        x,
        y,
        previousX: x,
        previousY: y,
        vx: this.range(-0.5, 0.5) * c.driftVelocityX,
        vy: this.range(-0.5, 0.5) * c.driftVelocityY,
        age: 0,
        life: this.range(c.lifeMin, c.lifeMax),
        size: 1,
        startSize: 1,
        opacity: 0,
        rotation: c.driftOrientation * Math.PI / 180,
        spin: 0,
        depth: 1,
        phase: 0,
        color: "rgb(255,200,100)",
        trail: [],
        trailClock: 0,
        mass: 1,
        targetOpacity: this.range(c.driftOpacityMin, c.opacity),
        imageScale: 1
      };
      this.sampleDepthAndMass(p);
      this.appearance(p);
      this.items.push(p);
    }
  }
  appearance(p) {
    const c = this.settings;
    const entry = this.stopped ? this.entryAtStop : this.settledEntry ? 1 : c.driftFadeIn > 0 ? Math.min(1, this.elapsed / c.driftFadeIn) : 1;
    const exit = this.stopped && this.stopDuration > 0 ? Math.max(0, 1 - this.stopTime / this.stopDuration) : 1;
    const natural = this.emitting ? 1 : this.naturalOpacity(p, this.retiring);
    if (this.stopped && this.stopDuration > 0) {
      const initial = this.naturalAtStop ? this.naturalOpacity(p, this.retirementAtStop) : 1;
      p.opacity = p.targetOpacity * entry * initial * exit;
      if (this.naturalAtStop) p.opacity = Math.min(p.opacity, p.targetOpacity * entry * natural);
    } else p.opacity = p.targetOpacity * entry * natural;
    p.rotation = c.driftOrientation * Math.PI / 180;
  }
  get retiring() {
    return this.stopped ? this.retirementAtStop + this.stopTime : this.settings.duration > 0 ? Math.max(0, this.elapsed - this.settings.duration) : 0;
  }
  naturalOpacity(p, retiring) {
    return this.settings.fadeOut > 0 ? Math.min(1, Math.max(0, (p.life - retiring) / (p.life * this.settings.fadeOut))) : 1;
  }
  updateConfig(config) {
    if (this.disposed) return;
    const next2 = normalizeConfig(config);
    const previous = this.settings;
    this.settings = next2;
    this.items.length = Math.min(this.items.length, this.target);
    for (const p of this.items) {
      if (next2.opacity !== previous.opacity || next2.driftOpacityMin !== previous.driftOpacityMin) {
        const opacityT = previous.opacity > previous.driftOpacityMin ? (p.targetOpacity - previous.driftOpacityMin) / (previous.opacity - previous.driftOpacityMin) : 0.5;
        p.targetOpacity = next2.driftOpacityMin + opacityT * (next2.opacity - next2.driftOpacityMin);
      }
      if (next2.driftDepthMin !== previous.driftDepthMin || next2.driftDepthMax !== previous.driftDepthMax || next2.driftScaleMin !== previous.driftScaleMin || next2.driftScaleMax !== previous.driftScaleMax) {
        const oldScale = p.imageScale * Math.sqrt(p.depth) * 100;
        const scaleT = previous.driftScaleMax > previous.driftScaleMin ? (oldScale - previous.driftScaleMin) / (previous.driftScaleMax - previous.driftScaleMin) : 0.5;
        const depthT = previous.driftDepthMax > previous.driftDepthMin ? (p.depth - previous.driftDepthMin) / (previous.driftDepthMax - previous.driftDepthMin) : 0.5;
        p.depth = next2.driftDepthMin + depthT * (next2.driftDepthMax - next2.driftDepthMin);
        p.imageScale = (next2.driftScaleMin + scaleT * (next2.driftScaleMax - next2.driftScaleMin)) / (100 * Math.sqrt(p.depth));
        p.startSize = p.size = p.imageScale * 75;
      }
      this.appearance(p);
    }
    this.populate();
  }
  setBudget(budget) {
    if (this.disposed) return;
    this.budget = Math.floor(finite(budget, this.budget, 0, 5e3));
    this.items.length = Math.min(this.items.length, this.target);
    this.populate();
  }
  stop(fadeOut) {
    if (this.disposed || this.stopped) return;
    this.naturalAtStop = !this.emitting;
    this.retirementAtStop = this.retiring;
    this.stopped = true;
    this.entryAtStop = this.settledEntry ? 1 : this.settings.driftFadeIn > 0 ? Math.min(1, this.elapsed / this.settings.driftFadeIn) : 1;
    this.stopTime = 0;
    this.stopDuration = finite(fadeOut, 0, 0, 600);
  }
  step(dt) {
    if (this.disposed || this.finished || !Number.isFinite(dt) || dt <= 0) return;
    this.accumulator += Math.min(dt, 10);
    while (this.accumulator + 1e-10 >= STEP$1) {
      this.advance();
      this.accumulator -= STEP$1;
      if (this.finished) {
        this.accumulator = 0;
        break;
      }
    }
    this.accumulator = Math.max(0, this.accumulator);
  }
  wind() {
    const c = this.settings;
    const total = c.driftWindInterval + c.driftWindDuration;
    if (total === 0 || c.driftWindDuration === 0) {
      this.windActive = false;
      return 0;
    }
    const phase = this.elapsed % total;
    if (phase <= c.driftWindInterval) {
      this.windActive = false;
      return 0;
    }
    if (!this.windActive) {
      this.windActive = true;
      this.gust = this.range(c.driftWindMin, c.driftWindMax);
      return this.gust;
    }
    const time = phase - c.driftWindInterval;
    const ramp = c.driftWindDuration / 2 * c.driftWindSmoothing;
    if (ramp > 0 && time < ramp) return this.gust * time / ramp;
    if (ramp > 0 && time > total - ramp) return this.gust * (total - time) / ramp;
    return this.gust;
  }
  advance() {
    const c = this.settings;
    this.elapsed += STEP$1;
    if (this.stopped) this.stopTime += STEP$1;
    if (this.stopped && this.stopDuration > 0 && this.stopTime + 1e-9 >= this.stopDuration) {
      this.items.length = 0;
      return;
    }
    const gust = this.wind();
    const bounds = this.bounds();
    const retiring = this.retiring;
    let write = 0;
    for (const p of this.items) {
      if (!this.emitting && (this.stopDuration === 0 || this.naturalAtStop) && retiring + 1e-9 >= p.life) continue;
      p.age += STEP$1;
      p.previousX = p.x;
      p.previousY = p.y;
      const resistance = (v) => Math.sign(v) * Math.min(Math.abs(v), v * v * c.drag * 0.01 / p.mass);
      p.vx += (c.wind + gust) / p.mass + c.gravityX - resistance(p.vx);
      p.vy += c.gravityY - resistance(p.vy);
      if (this.random() <= c.driftWalkChance) {
        p.vx += Math.sign(this.random() - 0.5) * this.random() * c.driftWalkX;
        p.vy += Math.sign(this.random() - 0.5) * this.random() * c.driftWalkY;
      }
      p.x += p.vx / p.depth;
      p.y += p.vy / p.depth;
      const outsideX = p.x < bounds.left || p.x > bounds.right;
      const outsideY = p.y < bounds.top || p.y > bounds.bottom;
      if (outsideX || outsideY) {
        if (!this.emitting) continue;
        if (outsideX) p.x = p.x < bounds.left ? bounds.right : bounds.left;
        if (outsideY) p.y = p.y < bounds.top ? bounds.bottom : bounds.top;
        this.sampleDepthAndMass(p);
      }
      this.appearance(p);
      this.items[write++] = p;
    }
    this.items.length = write;
    this.populate();
  }
  destroy() {
    this.disposed = true;
    this.items.length = 0;
    this.accumulator = 0;
  }
}
const STEP = 1 / 60;
function programFingerprint(program) {
  return JSON.stringify(normalizeProgram(program));
}
function childId(trackId, round2, shot) {
  return `${trackId}:${round2}:${shot}`;
}
function shotSeed(seed, trackSeed, trackId, round2, shot) {
  let hash2 = (2166136261 ^ seed) >>> 0;
  hash2 = Math.imul(hash2 ^ trackSeed, 16777619) >>> 0;
  for (const character2 of `${trackId}:${round2}:${shot}`) hash2 = Math.imul(hash2 ^ character2.charCodeAt(0), 16777619) >>> 0;
  return hash2 & 2147483647;
}
function emissionTime(program, index, event) {
  const track = program.tracks[index];
  return Math.floor(event / track.plays) * program.period + track.delay + event % track.plays * track.interval;
}
function allocations(demands, ceiling) {
  const total = demands.reduce((sum, value) => sum + value, 0);
  if (total <= ceiling) return [...demands];
  const result = demands.map((value) => Math.floor(value / total * ceiling));
  let spare = ceiling - result.reduce((sum, value) => sum + value, 0);
  for (let i = 0; spare > 0 && i < result.length; i++) if (result[i] < demands[i]) {
    result[i]++;
    spare--;
  }
  return result;
}
function validateProgramCheckpoint(value, program) {
  if (!isRecord(value) || value.version !== 1 || value.fingerprint !== programFingerprint(program) || !snapshotNumber(value.elapsed) || !snapshotNumber(value.accumulator, 0, STEP) || !snapshotNumber(value.budget, 0, 5e3) || !Number.isInteger(value.budget) || typeof value.stopped !== "boolean" || typeof value.capped !== "boolean" || !Array.isArray(value.nextEvents) || value.nextEvents.length !== program.tracks.length || !Array.isArray(value.children) || value.children.length > MAX_ACTIVE_SHOTS) return void 0;
  const nextEvents = [];
  for (let index = 0; index < program.tracks.length; index++) {
    const next2 = value.nextEvents[index];
    const track = program.tracks[index];
    const maximum = program.loop === "count" ? track.plays * program.rounds : Number.MAX_SAFE_INTEGER;
    if (!snapshotNumber(next2, 0, maximum) || !Number.isInteger(next2) || !track.enabled && next2 !== 0) return void 0;
    if (track.enabled && next2 > 0 && emissionTime(program, index, next2 - 1) > value.elapsed + 1e-9) return void 0;
    if (!value.stopped && track.enabled && next2 < maximum && emissionTime(program, index, next2) <= value.elapsed + 1e-9) return void 0;
    nextEvents.push(next2);
  }
  const children = [];
  const seen = /* @__PURE__ */ new Set();
  let particleCount = 0;
  for (const raw of value.children) {
    if (!isRecord(raw) || typeof raw.trackId !== "string" || typeof raw.id !== "string" || !snapshotNumber(raw.round, 0, Number.MAX_SAFE_INTEGER) || !Number.isInteger(raw.round) || !snapshotNumber(raw.shot, 0, 63) || !Number.isInteger(raw.shot) || !isRecord(raw.config)) return void 0;
    const index = program.tracks.findIndex((track2) => track2.id === raw.trackId);
    const track = program.tracks[index];
    if (!(track == null ? void 0 : track.enabled) || raw.shot >= track.plays || raw.round * track.plays + raw.shot >= nextEvents[index] || raw.id !== childId(raw.trackId, raw.round, raw.shot) || seen.has(raw.id)) return void 0;
    const config = normalizeConfig(raw.config);
    const expected = normalizeConfig({ ...track.config, seed: shotSeed(program.seed, track.config.seed, track.id, raw.round, raw.shot) });
    if (JSON.stringify(config) !== JSON.stringify(expected)) return void 0;
    const snapshot = config.motion === "depth-drift" ? validateDepthDriftSnapshot(raw.snapshot) : validateFlowSnapshot(raw.snapshot);
    if (!snapshot || value.stopped && !snapshot.stopped) return void 0;
    particleCount += snapshot.particles.length;
    if (particleCount > program.maxParticles || particleCount > value.budget) return void 0;
    seen.add(raw.id);
    children.push({ id: raw.id, trackId: raw.trackId, round: raw.round, shot: raw.shot, config, snapshot });
  }
  return {
    version: 1,
    fingerprint: value.fingerprint,
    elapsed: value.elapsed,
    accumulator: value.accumulator,
    budget: value.budget,
    nextEvents,
    stopped: value.stopped,
    capped: value.capped,
    children
  };
}
class ParticleProgramSimulation {
  constructor(program, budget = 5e3, checkpoint) {
    this.active = [];
    this.time = 0;
    this.accumulator = 0;
    this.stopped = false;
    this.hitCap = false;
    this.disposed = false;
    this.settings = normalizeProgram(program);
    const errors = validateProgram(this.settings);
    if (errors.length) throw new Error(errors.join("\n"));
    this.budget = Math.floor(finite(budget, 5e3, 0, 5e3));
    this.nextEvents = this.settings.tracks.map(() => 0);
    if (checkpoint) {
      const saved = validateProgramCheckpoint(checkpoint, this.settings);
      if (!saved) throw new Error("Invalid particle program checkpoint");
      this.time = saved.elapsed;
      this.accumulator = saved.accumulator;
      this.nextEvents = saved.nextEvents;
      this.stopped = saved.stopped;
      this.hitCap = saved.capped;
      const budgets = allocations(saved.children.map((child) => child.snapshot.particles.length), this.capacity);
      this.active = saved.children.map((child, index) => ({
        id: child.id,
        trackId: child.trackId,
        round: child.round,
        shot: child.shot,
        config: child.config,
        simulation: child.config.motion === "depth-drift" ? DepthDriftSimulation.restore(child.config, child.snapshot, budgets[index]) : ParticleSimulation.restore(child.config, child.snapshot, budgets[index])
      }));
    } else this.dispatchDue();
  }
  get program() {
    return this.settings;
  }
  get children() {
    return this.active;
  }
  get elapsed() {
    return this.time;
  }
  get capacity() {
    return Math.min(this.budget, this.settings.maxParticles);
  }
  get capped() {
    return this.hitCap || this.active.some((child) => child.simulation.capped);
  }
  get finished() {
    return this.disposed || !this.hasFuture() && this.active.length === 0;
  }
  hasFuture() {
    return !this.stopped && this.settings.tracks.some((track, index) => track.enabled && (this.settings.loop === "forever" || this.nextEvents[index] < track.plays * this.settings.rounds));
  }
  particleCount() {
    return this.active.reduce((sum, child) => sum + child.simulation.particles.length, 0);
  }
  trimToCapacity(configs = this.active.map((child) => child.config)) {
    const demands = this.active.map((child, index) => Math.min(
      child.simulation.particles.length,
      configs[index].maxParticles,
      configs[index].motion === "depth-drift" ? configs[index].burst : Infinity
    ));
    const budgets = allocations(demands, this.capacity);
    if (demands.reduce((sum, value) => sum + value, 0) > this.capacity) this.hitCap = true;
    this.active.forEach((child, index) => child.simulation.setBudget(budgets[index]));
  }
  refreshBudgets() {
    let used = this.particleCount();
    for (const child of this.active) {
      const before = child.simulation.particles.length;
      child.simulation.setBudget(this.capacity - used + before);
      used += child.simulation.particles.length - before;
    }
  }
  dispatchDue() {
    if (this.stopped || this.disposed) return;
    while (true) {
      let selected = -1;
      let earliest = Infinity;
      for (let index = 0; index < this.settings.tracks.length; index++) {
        const track2 = this.settings.tracks[index];
        if (!track2.enabled || this.settings.loop === "count" && this.nextEvents[index] >= track2.plays * this.settings.rounds) continue;
        const when = emissionTime(this.settings, index, this.nextEvents[index]);
        if (when <= this.time + 1e-9 && when < earliest) {
          selected = index;
          earliest = when;
        }
      }
      if (selected < 0) break;
      const track = this.settings.tracks[selected];
      const event = this.nextEvents[selected]++;
      const round2 = Math.floor(event / track.plays);
      const shot = event % track.plays;
      if (this.active.length >= MAX_ACTIVE_SHOTS || this.capacity === 0) {
        this.hitCap = true;
        continue;
      }
      const config = normalizeConfig({ ...track.config, seed: shotSeed(this.settings.seed, track.config.seed, track.id, round2, shot) });
      const allocation = Math.max(0, this.capacity - this.particleCount());
      const simulation = config.motion === "depth-drift" ? new DepthDriftSimulation(config, allocation) : new ParticleSimulation(config, allocation);
      this.active.push({ id: childId(track.id, round2, shot), trackId: track.id, round: round2, shot, config, simulation });
    }
    this.retireFinished();
    this.refreshBudgets();
  }
  retireFinished() {
    this.active = this.active.filter((child) => {
      if (!child.simulation.finished) return true;
      child.simulation.destroy();
      return false;
    });
  }
  updateProgram(program, budget) {
    if (this.disposed) return;
    const next2 = normalizeProgram(program);
    const errors = validateProgram(next2);
    if (errors.length) throw new Error(errors.join("\n"));
    if (programTimelineKey(next2) !== programTimelineKey(this.settings)) throw new Error("Timeline changes require a new particle program instance");
    const configs = this.active.map((child) => {
      const track = next2.tracks.find((item) => item.id === child.trackId);
      return normalizeConfig({ ...track.config, seed: child.config.seed });
    });
    this.settings = next2;
    if (budget !== void 0) this.budget = Math.floor(finite(budget, this.budget, 0, 5e3));
    this.trimToCapacity(configs);
    this.active.forEach((child, index) => {
      child.config = configs[index];
      child.simulation.updateConfig(child.config);
    });
    this.refreshBudgets();
    this.retireFinished();
  }
  setBudget(budget) {
    if (this.disposed) return;
    this.budget = Math.floor(finite(budget, this.budget, 0, 5e3));
    this.trimToCapacity();
    this.refreshBudgets();
    this.retireFinished();
  }
  stop(fade) {
    if (this.disposed || this.stopped) return;
    this.stopped = true;
    for (const child of this.active) child.simulation.stop(fade);
    this.retireFinished();
  }
  step(dt) {
    if (this.disposed || this.finished || !Number.isFinite(dt) || dt <= 0) return;
    this.accumulator += Math.min(dt, 10);
    while (this.accumulator + 1e-10 >= STEP) {
      let used = this.particleCount();
      for (const child of this.active) {
        const before = child.simulation.particles.length;
        child.simulation.setBudget(this.capacity - used + before);
        child.simulation.step(STEP);
        used += child.simulation.particles.length - before;
      }
      this.time += STEP;
      this.retireFinished();
      this.dispatchDue();
      this.accumulator -= STEP;
      if (this.finished) {
        this.accumulator = 0;
        break;
      }
    }
    this.accumulator = Math.max(0, this.accumulator);
  }
  snapshot() {
    return {
      version: 1,
      fingerprint: programFingerprint(this.settings),
      elapsed: this.time,
      accumulator: this.accumulator,
      budget: this.budget,
      nextEvents: [...this.nextEvents],
      stopped: this.stopped || this.disposed,
      capped: this.hitCap,
      children: this.active.map((child) => ({
        id: child.id,
        trackId: child.trackId,
        round: child.round,
        shot: child.shot,
        config: { ...child.config },
        snapshot: child.simulation.snapshot()
      }))
    };
  }
  destroy() {
    this.disposed = true;
    for (const child of this.active) child.simulation.destroy();
    this.active = [];
    this.accumulator = 0;
  }
}
const SPRITE_SIZE = 96;
const MAX_SPRITES = 512;
function allocateParticleBudgets(demands, ceiling) {
  const caps = demands.map((value) => Math.floor(finite(value, 0, 0, 5e3)));
  const total = caps.reduce((sum, value) => sum + value, 0);
  const maximum = Math.floor(finite(ceiling, 5e3, 0, 5e3));
  if (total <= maximum) return caps;
  const budgets = caps.map((value) => Math.floor(value / total * maximum));
  let spare = maximum - budgets.reduce((sum, value) => sum + value, 0);
  for (let i = 0; spare > 0 && i < budgets.length; i++) {
    if (budgets[i] < caps[i]) {
      budgets[i]++;
      spare--;
    }
  }
  return budgets;
}
class ParticleRenderer {
  constructor(canvas) {
    this.effects = /* @__PURE__ */ new Map();
    this.ordered = [];
    this.quality = { ...DEFAULT_QUALITY };
    this.sprites = /* @__PURE__ */ new Map();
    this.textures = /* @__PURE__ */ new Map();
    this.textureResolver = (uri) => uri;
    this.raf = 0;
    this.running = false;
    this.disposed = false;
    this.previousTime = 0;
    this.lastStatsTime = 0;
    this.measuredFps = 60;
    this.scaleX = 1;
    this.scaleY = 1;
    this.visibilityChanged = () => {
      this.previousTime = 0;
      if (this.ownerDocument.hidden && this.raf) {
        this.ownerWindow.cancelAnimationFrame(this.raf);
        this.raf = 0;
      } else this.schedule();
    };
    this.resize = () => {
      if (this.disposed) return;
      const rect = (this.canvas.parentElement ?? this.canvas).getBoundingClientRect();
      const ratio = Math.min(this.ownerWindow.devicePixelRatio || 1, this.quality.pixelRatio);
      let width = Math.min(8192, Math.max(1, Math.round(rect.width * ratio)));
      let height = Math.min(8192, Math.max(1, Math.round(rect.height * ratio)));
      const areaScale = Math.min(1, Math.sqrt(16777216 / (width * height)));
      width = Math.max(1, Math.floor(width * areaScale));
      height = Math.max(1, Math.floor(height * areaScale));
      if (this.canvas.width !== width || this.canvas.height !== height) {
        this.canvas.width = width;
        this.canvas.height = height;
      }
      this.scaleX = width / DESIGN_WIDTH;
      this.scaleY = height / DESIGN_HEIGHT;
      this.schedule();
    };
    this.tick = (timestamp) => {
      var _a2;
      this.raf = 0;
      if (!this.running || this.disposed || this.ownerDocument.hidden) return;
      const delta = this.previousTime > 0 ? Math.max(0, Math.min(0.1, (timestamp - this.previousTime) / 1e3)) : 0;
      if (delta > 0) this.measuredFps = this.measuredFps * 0.9 + Math.min(240, 1 / delta) * 0.1;
      this.previousTime = timestamp;
      const completed = [];
      this.clear();
      this.context.setTransform(this.scaleX, 0, 0, this.scaleY, 0, 0);
      for (const effect of this.ordered) {
        const descriptor = effect.descriptor;
        if (!descriptor.paused || descriptor.stopping) effect.simulation.step(delta * this.quality.timeScale);
        for (const child of effect.simulation.children) this.drawParticles(child.config, child.simulation.particles);
        if (effect.simulation.finished && !effect.completed) {
          effect.completed = true;
          completed.push({ id: descriptor.id, revision: descriptor.revision });
        }
      }
      this.context.globalAlpha = 1;
      this.context.globalCompositeOperation = "source-over";
      if (timestamp - this.lastStatsTime >= 100 || completed.length > 0) {
        this.lastStatsTime = timestamp;
        this.reportStats();
      }
      for (const completion of completed) {
        if (this.disposed) break;
        const current = this.effects.get(completion.id);
        if ((current == null ? void 0 : current.descriptor.revision) === completion.revision && current.completed) (_a2 = this.onComplete) == null ? void 0 : _a2.call(this, completion.id, completion.revision);
      }
      if (this.ordered.some((effect) => !effect.completed && (!effect.descriptor.paused || effect.descriptor.stopping))) this.schedule();
      else this.previousTime = 0;
    };
    this.canvas = canvas;
    const context = canvas.getContext("2d", { alpha: true });
    if (!context) throw new Error("当前环境无法创建 Canvas 2D 粒子画布。");
    this.context = context;
    this.ownerDocument = canvas.ownerDocument;
    this.ownerWindow = this.ownerDocument.defaultView ?? window;
    canvas.style.pointerEvents = "none";
    canvas.style.display = "block";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.setAttribute("aria-hidden", "true");
    if (typeof ResizeObserver !== "undefined") {
      this.observer = new ResizeObserver(this.resize);
      this.observer.observe(canvas.parentElement ?? canvas);
    }
    this.ownerWindow.addEventListener("resize", this.resize);
    this.ownerDocument.addEventListener("visibilitychange", this.visibilityChanged);
    this.resize();
  }
  setEffects(effects, quality) {
    if (this.disposed) return;
    if (quality) this.applyQuality(quality);
    const unique = /* @__PURE__ */ new Map();
    for (const effect of effects) {
      if (!effect.id) continue;
      unique.set(effect.id, { ...effect, program: normalizeProgram(effect.program) });
    }
    for (const [id2, current] of this.effects) {
      const next2 = unique.get(id2);
      if (!next2 || next2.revision !== current.descriptor.revision || programTimelineKey(next2.program) !== programTimelineKey(current.descriptor.program)) {
        current.simulation.destroy();
        this.effects.delete(id2);
      }
    }
    const descriptors = [...unique.values()];
    const budgets = allocateParticleBudgets(descriptors.map((effect) => effect.program.maxParticles), this.quality.maxParticles);
    descriptors.forEach((effect, index) => {
      var _a2;
      return (_a2 = this.effects.get(effect.id)) == null ? void 0 : _a2.simulation.updateProgram(effect.program, budgets[index]);
    });
    descriptors.forEach((descriptor, index) => {
      let current = this.effects.get(descriptor.id);
      if (!current) {
        const simulation = new ParticleProgramSimulation(descriptor.program, budgets[index], descriptor.progress);
        current = { descriptor, simulation, completed: false };
        this.effects.set(descriptor.id, current);
      } else {
        current.descriptor = descriptor;
        if (!current.simulation.finished) current.completed = false;
      }
      if (descriptor.stopping) current.simulation.stop(descriptor.fadeOut);
      for (const { config } of descriptor.program.tracks) if (config.shape === "image" && config.texture) this.ensureTexture(config.texture);
      for (const { config } of current.simulation.children) if (config.shape === "image" && config.texture) this.ensureTexture(config.texture);
    });
    this.ordered = [...this.effects.values()].sort((a, b) => a.descriptor.zIndex - b.descriptor.zIndex || a.descriptor.id.localeCompare(b.descriptor.id));
    this.pruneTextures();
    if (this.ordered.length === 0) {
      this.previousTime = 0;
      this.clear();
      if (this.raf) this.ownerWindow.cancelAnimationFrame(this.raf);
      this.raf = 0;
      this.reportStats();
    } else {
      this.schedule();
      this.reportStats();
    }
  }
  setQuality(options) {
    if (this.disposed) return;
    this.applyQuality(options);
    const budgets = allocateParticleBudgets(this.ordered.map((effect) => effect.descriptor.program.maxParticles), this.quality.maxParticles);
    this.ordered.forEach((effect, index) => effect.simulation.setBudget(budgets[index]));
    this.schedule();
    this.reportStats();
  }
  applyQuality(options) {
    this.quality = {
      maxParticles: Math.floor(finite(options.maxParticles, DEFAULT_QUALITY.maxParticles, 0, 5e3)),
      pixelRatio: finite(options.pixelRatio, DEFAULT_QUALITY.pixelRatio, 0.5, 3),
      timeScale: finite(options.timeScale, DEFAULT_QUALITY.timeScale, 0, 4)
    };
    this.resize();
  }
  setTextureResolver(resolver) {
    if (this.disposed || this.textureResolver === resolver) return;
    this.textureResolver = resolver;
    for (const entry of this.textures.values()) this.releaseTexture(entry);
    this.textures.clear();
    for (const effect of this.ordered) {
      for (const { config: c } of [...effect.descriptor.program.tracks, ...effect.simulation.children]) {
        if (c.shape === "image" && c.texture) this.ensureTexture(c.texture);
      }
    }
    this.schedule();
  }
  start() {
    if (this.disposed || this.running) return;
    this.running = true;
    this.previousTime = 0;
    this.schedule();
  }
  /** Save-time pull only: no particle snapshots or variable writes on animation frames. */
  getCheckpoints() {
    if (this.disposed) return [];
    return this.ordered.map((effect) => ({ id: effect.descriptor.id, revision: effect.descriptor.revision, progress: effect.simulation.snapshot() }));
  }
  /** Explicit archive restore, including loading the same revision twice. */
  reset() {
    if (this.disposed) return;
    for (const effect of this.effects.values()) effect.simulation.destroy();
    this.effects.clear();
    this.ordered = [];
    if (this.raf) this.ownerWindow.cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.previousTime = 0;
    this.clear();
    this.reportStats();
  }
  destroy() {
    var _a2;
    if (this.disposed) return;
    this.disposed = true;
    this.running = false;
    if (this.raf) this.ownerWindow.cancelAnimationFrame(this.raf);
    this.raf = 0;
    (_a2 = this.observer) == null ? void 0 : _a2.disconnect();
    this.ownerWindow.removeEventListener("resize", this.resize);
    this.ownerDocument.removeEventListener("visibilitychange", this.visibilityChanged);
    for (const effect of this.effects.values()) effect.simulation.destroy();
    this.effects.clear();
    this.ordered = [];
    for (const texture of this.textures.values()) this.releaseTexture(texture);
    this.textures.clear();
    for (const sprite of this.sprites.values()) {
      sprite.width = 0;
      sprite.height = 0;
    }
    this.sprites.clear();
    this.clear();
    this.onStats = void 0;
    this.onComplete = void 0;
  }
  schedule() {
    if (this.running && !this.disposed && !this.raf && !this.ownerDocument.hidden && this.ordered.length > 0) {
      this.raf = this.ownerWindow.requestAnimationFrame(this.tick);
    }
  }
  clear() {
    this.context.setTransform(1, 0, 0, 1, 0, 0);
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }
  reportStats() {
    if (this.disposed || !this.onStats) return;
    this.onStats({
      particles: this.ordered.reduce((sum, effect) => sum + effect.simulation.children.reduce((count, child) => count + child.simulation.particles.length, 0), 0),
      emitters: this.ordered.reduce((sum, effect) => sum + effect.simulation.children.length, 0),
      fps: Math.round(this.measuredFps),
      capped: this.ordered.some((effect) => effect.simulation.capped),
      playback: this.ordered.map((effect) => {
        const { program } = effect.descriptor;
        const elapsed = effect.simulation.elapsed;
        const rounds = program.loop === "forever" ? null : program.rounds;
        const round2 = Math.min(rounds ?? Infinity, Math.floor((elapsed + 1e-9) / program.period) + 1);
        return {
          id: effect.descriptor.id,
          revision: effect.descriptor.revision,
          elapsed,
          round: round2,
          rounds,
          period: program.period,
          roundTime: Math.max(0, elapsed - (round2 - 1) * program.period),
          paused: effect.descriptor.paused,
          stopping: effect.descriptor.stopping,
          finished: effect.simulation.finished
        };
      })
    });
  }
  drawParticles(c, particles) {
    const ctx = this.context;
    ctx.globalCompositeOperation = c.blend;
    const texture = c.shape === "image" && c.texture ? this.textures.get(c.texture) : void 0;
    for (const p of particles) {
      if (p.opacity <= 2e-3 || p.size < 0.05) continue;
      const padding = Math.max(p.size * 3, 160, (texture == null ? void 0 : texture.state) === "ready" && p.imageScale !== void 0 ? Math.max(texture.image.naturalWidth, texture.image.naturalHeight) * p.imageScale / 2 : 0);
      if (p.x < -padding || p.x > DESIGN_WIDTH + padding || p.y < -padding || p.y > DESIGN_HEIGHT + padding) continue;
      if (c.trail > 0 && p.trail.length > 1) this.drawTrail(p, c.trail);
      ctx.globalAlpha = p.opacity;
      if (c.shape === "streak") {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = Math.max(0.5, p.size);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(p.x - p.vx * 0.023, p.y - p.vy * 0.023);
        ctx.lineTo(p.x + p.vx * 3e-3, p.y + p.vy * 3e-3);
        ctx.stroke();
        continue;
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      if (c.shape === "petal" || c.shape === "confetti") {
        ctx.scale(1, 0.2 + 0.8 * Math.abs(Math.sin(p.phase + p.age * (c.shape === "petal" ? 1.6 : 3.5))));
      }
      const extent = p.size * (c.shape === "glow" || c.shape === "image" ? 3.3 : c.shape === "smoke" ? 2.7 : 2.3);
      if ((texture == null ? void 0 : texture.state) === "ready") {
        const image = texture.image;
        const aspect = image.naturalWidth / image.naturalHeight;
        const w = p.imageScale !== void 0 ? image.naturalWidth * p.imageScale : aspect >= 1 ? extent : extent * aspect;
        const h = p.imageScale !== void 0 ? image.naturalHeight * p.imageScale : aspect >= 1 ? extent / aspect : extent;
        ctx.drawImage(image, -w / 2, -h / 2, w, h);
      } else {
        const sprite = this.sprite(c.shape === "image" ? "glow" : c.shape, p.color);
        ctx.drawImage(sprite, -extent / 2, -extent / 2, extent, extent);
      }
      ctx.restore();
    }
  }
  drawTrail(p, strength) {
    const ctx = this.context;
    ctx.strokeStyle = p.color;
    ctx.lineCap = "round";
    const points = p.trail;
    for (let section = 0; section < 3; section++) {
      const start = Math.floor(points.length * section / 3);
      const end = Math.min(points.length - 1, Math.floor(points.length * (section + 1) / 3));
      ctx.globalAlpha = p.opacity * strength * (0.1 + section * 0.13);
      ctx.lineWidth = Math.max(0.4, p.size * (0.12 + section * 0.14));
      ctx.beginPath();
      ctx.moveTo(points[start].x, points[start].y);
      for (let index = start + 1; index <= end; index++) ctx.lineTo(points[index].x, points[index].y);
      if (section === 2) ctx.lineTo(p.x, p.y);
      ctx.stroke();
    }
  }
  ensureTexture(uri) {
    if (this.textures.has(uri)) return;
    const image = this.ownerDocument.createElement("img");
    const entry = { image, state: "loading" };
    this.textures.set(uri, entry);
    image.decoding = "async";
    image.onload = () => {
      if (this.disposed || this.textures.get(uri) !== entry) return;
      entry.state = image.naturalWidth > 0 && image.naturalHeight > 0 ? "ready" : "failed";
      image.onload = null;
      image.onerror = null;
      this.schedule();
    };
    image.onerror = () => {
      if (this.disposed || this.textures.get(uri) !== entry) return;
      entry.state = "failed";
      image.onload = null;
      image.onerror = null;
    };
    try {
      const url = this.textureResolver(uri);
      if (typeof url !== "string" || !url.trim()) throw new Error("Empty texture URL");
      image.src = url;
    } catch {
      entry.state = "failed";
      image.onload = null;
      image.onerror = null;
    }
  }
  releaseTexture(entry) {
    entry.image.onload = null;
    entry.image.onerror = null;
    entry.image.removeAttribute("src");
  }
  pruneTextures() {
    const used = new Set(this.ordered.flatMap((effect) => [...effect.descriptor.program.tracks, ...effect.simulation.children]).filter((item) => item.config.shape === "image").map((item) => item.config.texture));
    for (const [uri, entry] of this.textures) {
      if (!used.has(uri)) {
        this.releaseTexture(entry);
        this.textures.delete(uri);
      }
    }
  }
  sprite(shape, color) {
    const key = `${shape}:${color}`;
    const cached = this.sprites.get(key);
    if (cached) return cached;
    const canvas = this.ownerDocument.createElement("canvas");
    canvas.width = SPRITE_SIZE;
    canvas.height = SPRITE_SIZE;
    const ctx = canvas.getContext("2d");
    const center = SPRITE_SIZE / 2;
    const rgba = (alpha) => color.replace("rgb(", "rgba(").replace(")", `,${alpha})`);
    ctx.translate(center, center);
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    if (shape === "glow" || shape === "smoke") {
      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, center);
      gradient.addColorStop(0, rgba(shape === "glow" ? 1 : 0.6));
      gradient.addColorStop(0.16, rgba(shape === "glow" ? 0.95 : 0.48));
      gradient.addColorStop(0.42, rgba(shape === "glow" ? 0.3 : 0.24));
      gradient.addColorStop(0.78, rgba(0.055));
      gradient.addColorStop(1, rgba(0));
      ctx.fillStyle = gradient;
      ctx.fillRect(-center, -center, SPRITE_SIZE, SPRITE_SIZE);
    } else if (shape === "petal") {
      const gradient = ctx.createLinearGradient(-20, -30, 20, 35);
      gradient.addColorStop(0, "#fff4f8");
      gradient.addColorStop(0.45, color);
      gradient.addColorStop(1, rgba(0.7));
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.moveTo(0, -36);
      ctx.bezierCurveTo(40, -20, 33, 25, 0, 38);
      ctx.bezierCurveTo(-34, 20, -29, -17, -6, -28);
      ctx.lineTo(0, -21);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.4)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, 30);
      ctx.quadraticCurveTo(10, 3, 0, -21);
      ctx.stroke();
    } else if (shape === "snowflake") {
      ctx.lineWidth = 2.5;
      ctx.lineCap = "round";
      for (let arm = 0; arm < 6; arm++) {
        ctx.save();
        ctx.rotate(arm * Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -38);
        for (const y of [-15, -27]) {
          ctx.moveTo(-8, y - 7);
          ctx.lineTo(0, y);
          ctx.lineTo(8, y - 7);
        }
        ctx.stroke();
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(0, 0, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (shape === "star") {
      ctx.beginPath();
      for (let vertex = 0; vertex < 8; vertex++) {
        const angle = vertex * Math.PI / 4 - Math.PI / 2;
        const radius = vertex % 2 === 0 ? 42 : 8;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        if (vertex === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.9)";
      ctx.beginPath();
      ctx.arc(0, 0, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (shape === "confetti") {
      ctx.fillRect(-22, -36, 44, 72);
      ctx.fillStyle = "rgba(255,255,255,0.45)";
      ctx.fillRect(-22, -36, 9, 72);
      ctx.fillStyle = "rgba(255,255,255,0.2)";
      ctx.fillRect(-22, -36, 44, 7);
    } else if (shape === "ring") {
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(0, 0, 30, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, 39, -0.4, 2.1);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 39, 2.7, 4.5);
      ctx.stroke();
      ctx.globalAlpha = 1;
      for (let i = 0; i < 4; i++) {
        ctx.save();
        ctx.rotate(i * Math.PI / 2);
        ctx.fillRect(-2, -36, 4, 12);
        ctx.restore();
      }
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, 35, 0, Math.PI * 2);
      ctx.fill();
    }
    if (this.sprites.size >= MAX_SPRITES) {
      const oldest = this.sprites.keys().next().value;
      if (oldest !== void 0) {
        const retired = this.sprites.get(oldest);
        retired.width = 0;
        retired.height = 0;
        this.sprites.delete(oldest);
      }
    }
    this.sprites.set(key, canvas);
    return canvas;
  }
}
const BUILTIN_TEXTURES = /* @__PURE__ */ new Map([
  ["kongming-lantern", "assets/particles/kongming-lantern.png"]
]);
function resolveParticleTexture(ctx, uri) {
  if (!uri.startsWith("builtin:")) return ctx.asset.resolve(uri).url;
  const path = BUILTIN_TEXTURES.get(uri.slice("builtin:".length));
  if (!path) throw new Error(`未知的内置粒子贴图：${uri}。`);
  return ctx.extensionResource.url(path);
}
const PARTICLE_LAB_STYLES = `
/* Studio semantic tokens are inherited; the game and host theme are never changed. */

.particle-lab-scope {
  --pl-bg: var(--surface-app,#fbfbfc);
  --pl-canvas: var(--surface-canvas,#ffffff);
  --pl-panel: var(--surface-subtle,#f6f6f8);
  --pl-hover: var(--surface-muted,#f0f0f3);
  --pl-sunken: var(--surface-sunken,#ebebef);
  --pl-overlay: var(--surface-overlay,rgba(255,255,255,.98));
  --pl-text: var(--text-primary,#09090b);
  --pl-secondary: var(--text-secondary,#3f3f46);
  --pl-muted: var(--text-tertiary,#71717a);
  --pl-line: var(--border-default,rgba(0,0,0,.09));
  --pl-line-strong: var(--border-strong,rgba(0,0,0,.14));
  --pl-accent: var(--accent,#f43f5e);
  --pl-accent-soft: var(--accent-soft,#fff1f3);
  --pl-accent-fg: var(--accent-fg,#ffffff);
  --pl-danger: var(--error,var(--state-error,#dc2626));
  --pl-danger-soft: var(--error-soft,var(--state-error-soft,#fff1f2));
  --pl-warning: var(--warn,var(--state-warning,#b45309));
  --pl-shadow: var(--elev-2,0 8px 24px rgba(0,0,0,.12));
  --pl-shadow-dialog: var(--elev-3,0 18px 56px rgba(0,0,0,.24));
  --pl-scrollbar-ink: var(--fg-muted,var(--text-muted,#a1a1aa));
  font-family: var(--pl-font-ui);
  color: var(--pl-text);
  text-align: left;
}

.particle-lab-scope .particle-lab {
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-height: 360px;
  display: flex;
  flex-direction: column;
  background: var(--pl-bg);
  color: var(--pl-text);
  font: 13px/1.5 var(--pl-font-ui);
  overflow: hidden;
  container-type: inline-size;
  position: relative;
  text-align: left;
  outline: none;
}

.particle-lab-scope .particle-lab * {
  box-sizing: border-box;
}

/* Match Studio index.css for every scroll surface, including the workspace and
   JSON editor. Non-auto standard properties override WebKit's scrollbar parts
   in Chromium, so enable only one styling mechanism in each browser. */
.particle-lab-scope .particle-lab,
.particle-lab-scope .particle-lab * {
  scrollbar-width: thin;
  scrollbar-color: color-mix(in srgb,var(--pl-scrollbar-ink) 32%,transparent) transparent;
}

@supports selector(::-webkit-scrollbar) {
  .particle-lab-scope .particle-lab,
  .particle-lab-scope .particle-lab * {
    scrollbar-width: auto;
    scrollbar-color: auto;
  }

  .particle-lab-scope .particle-lab::-webkit-scrollbar,
  .particle-lab-scope .particle-lab *::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  .particle-lab-scope .particle-lab::-webkit-scrollbar-track,
  .particle-lab-scope .particle-lab *::-webkit-scrollbar-track,
  .particle-lab-scope .particle-lab::-webkit-scrollbar-corner,
  .particle-lab-scope .particle-lab *::-webkit-scrollbar-corner {
    background: transparent;
  }

  .particle-lab-scope .particle-lab::-webkit-scrollbar-thumb,
  .particle-lab-scope .particle-lab *::-webkit-scrollbar-thumb {
    background: color-mix(in srgb,var(--pl-scrollbar-ink) 32%,transparent);
    border-radius: 6px;
    border: 2px solid transparent;
    background-clip: padding-box;
  }

  .particle-lab-scope .particle-lab::-webkit-scrollbar-thumb:hover,
  .particle-lab-scope .particle-lab *::-webkit-scrollbar-thumb:hover {
    background: color-mix(in srgb,var(--pl-scrollbar-ink) 48%,transparent);
    background-clip: padding-box;
  }

  .particle-lab-scope .particle-lab::-webkit-scrollbar-button,
  .particle-lab-scope .particle-lab *::-webkit-scrollbar-button {
    display: none;
    width: 0;
    height: 0;
  }
}

.particle-lab-scope .particle-lab button,
.particle-lab-scope .particle-lab input,
.particle-lab-scope .particle-lab select,
.particle-lab-scope .particle-lab textarea {
  font: inherit;
}

.particle-lab-scope .particle-lab button {
  cursor: pointer;
}

.particle-lab-scope .particle-lab button:disabled {
  cursor: default;
  opacity: .45;
}

.particle-lab-scope .particle-lab button:focus-visible,
.particle-lab-scope .particle-lab input:focus-visible,
.particle-lab-scope .particle-lab select:focus-visible,
.particle-lab-scope .particle-lab textarea:focus-visible,
.particle-lab-scope .pl-stage:focus-visible {
  outline: 2px solid var(--pl-accent);
  outline-offset: 3px;
}

.particle-lab-scope .particle-lab button {
  border: 1px solid var(--pl-line);
  background: var(--pl-canvas);
  color: var(--pl-text);
  border-radius: 7px;
  padding: 7px 12px;
  line-height: 1.3;
  transition: background .15s,border-color .15s;
}

.particle-lab-scope .particle-lab button:hover {
  background: var(--pl-hover);
  border-color: var(--pl-line-strong);
}

.particle-lab-scope .particle-lab button.pl-primary {
  background: var(--pl-accent);
  border-color: var(--pl-accent);
  color: var(--pl-accent-fg);
  font-weight: 700;
}

.particle-lab-scope .particle-lab button.pl-primary:hover {
  background: color-mix(in srgb, var(--pl-accent) 88%, var(--pl-text));
}

.particle-lab-scope .particle-lab button.pl-quiet {
  background: transparent;
}

.particle-lab-scope .particle-lab button[aria-pressed=true] {
  border-color: var(--pl-accent);
  color: var(--pl-accent);
}

.particle-lab-scope .pl-header {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 17px 22px;
  border-bottom: 1px solid var(--pl-line);
  flex-shrink: 0;
}

.particle-lab-scope .pl-logo {
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border: 1px solid color-mix(in srgb, var(--pl-accent) 24%, var(--pl-line));
  background: var(--pl-accent-soft);
  border-radius: 10px;
  color: var(--pl-accent);
  font-size: 28px;
  line-height: 1;
}

.particle-lab-scope .pl-heading {
  min-width: 0;
}

.particle-lab-scope .pl-heading h1 {
  font-size: 19px;
  line-height: 1.2;
  font-weight: 650;
  letter-spacing: .03em;
  margin: 0;
}

.particle-lab-scope .pl-heading p {
  font-size: 10px;
  letter-spacing: .19em;
  color: var(--pl-muted);
  margin: 4px 0 0;
}

.particle-lab-scope .pl-header-actions {
  display: flex;
  gap: 8px;
  align-items: center;
  margin-left: auto;
  flex-wrap: wrap;
  justify-content: flex-end;
}

.particle-lab-scope .pl-local-tag {
  font-size: 11px;
  color: var(--pl-muted);
  background: var(--pl-panel);
  border: 1px solid var(--pl-line);
  border-radius: 30px;
  padding: 4px 9px;
  white-space: nowrap;
}

.particle-lab-scope .pl-body {
  display: grid;
  grid-template-columns: 210px minmax(280px,1fr) 292px;
  min-height: 0;
  flex: 1;
  overflow: hidden;
}

.particle-lab-scope .pl-presets {
  min-height: 0;
  overflow: auto;
  padding: 18px 14px;
  border-right: 1px solid var(--pl-line);
  background: var(--pl-panel);
}

.particle-lab-scope .pl-section-heading {
  font-size: 10px;
  font-weight: 650;
  letter-spacing: .15em;
  color: var(--pl-muted);
  margin: 0 0 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.particle-lab-scope .pl-count {
  color: var(--pl-secondary);
  background: var(--pl-hover);
  border-radius: 4px;
  padding: 1px 5px;
  letter-spacing: 0;
}

.particle-lab-scope .pl-filter {
  width: 100%;
  margin: 0 0 12px;
}

.particle-lab-scope .particle-lab select,
.particle-lab-scope .particle-lab input[type=text],
.particle-lab-scope .particle-lab input[type=number] {
  background: var(--pl-sunken);
  color: var(--pl-text);
  border: 1px solid var(--pl-line-strong);
  border-radius: 5px;
  min-height: 30px;
  padding: 4px 7px;
  max-width: 100%;
}

.particle-lab-scope .pl-preset-list {
  display: grid;
  gap: 8px;
}

.particle-lab-scope .particle-lab button.pl-preset {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  text-align: left;
  background: var(--pl-canvas);
  min-width: 0;
  position: relative;
  min-height: 69px;
}

.particle-lab-scope .particle-lab button.pl-preset[aria-pressed=true] {
  background: var(--pl-accent-soft);
  border-color: color-mix(in srgb, var(--pl-accent) 56%, var(--pl-line));
  box-shadow: inset 3px 0 var(--pl-accent);
}

.particle-lab-scope .pl-preset-copy {
  min-width: 0;
  display: block;
}

.particle-lab-scope .pl-preset-copy strong {
  font-weight: 600;
  font-size: 12px;
  display: block;
  color: var(--pl-text);
  margin-bottom: 4px;
}

.particle-lab-scope .pl-preset-copy small {
  font-size: 10px;
  color: var(--pl-muted);
  display: block;
  line-height: 1.4;
}

/* Particle swatches are artwork; their colors come from the selected effect. */
.particle-lab-scope .pl-preset-art {
  width: 40px;
  height: 44px;
  flex: 0 0 40px;
  border-radius: 6px;
  position: relative;
  overflow: hidden;
  background: radial-gradient(ellipse at 60% 50%,var(--swatch-glow),#0a101c 75%);
}

.particle-lab-scope .pl-preset-art i {
  position: absolute;
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: var(--swatch);
  box-shadow: 0 0 6px var(--swatch);
  top: 18%;
  left: 21%;
  transform: rotate(-25deg);
}

.particle-lab-scope .pl-preset-art i:nth-child(2) {
  left: 64%;
  top: 29%;
  width: 5px;
  height: 5px;
}

.particle-lab-scope .pl-preset-art i:nth-child(3) {
  left: 40%;
  top: 61%;
  width: 4px;
  height: 4px;
}

.particle-lab-scope .pl-preset-art i:nth-child(4) {
  left: 80%;
  top: 76%;
  width: 2px;
  height: 2px;
}

.particle-lab-scope .pl-preset-art i:nth-child(5) {
  left: 16%;
  top: 81%;
  width: 2px;
  height: 2px;
}

.particle-lab-scope .pl-preset-art[data-preset=rain] i {
  height: 15px;
  width: 1px;
  box-shadow: none;
}

.particle-lab-scope .pl-preset-art[data-preset=sakura] i {
  height: 7px;
  border-radius: 70% 0 60% 20%;
}

.particle-lab-scope .pl-preset-art[data-preset=meteor-shower] i {
  width: 2px;
  height: 17px;
  border-radius: 50%;
  background: linear-gradient(to bottom, transparent, var(--swatch));
  transform: rotate(48deg);
  box-shadow: none;
}

.particle-lab-scope .pl-preset-art[data-preset=morning-dust] i {
  opacity: .65;
  box-shadow: 0 0 5px 1px var(--swatch-glow);
}

.particle-lab-scope .pl-preset-art[data-preset=vortex]:after,
.particle-lab-scope .pl-preset-art[data-preset=magic]:after {
  content: "";
  position: absolute;
  inset: 9px 5px;
  border: 1px solid var(--swatch);
  border-radius: 50%;
  transform: rotate(-25deg) scaleY(.5);
  box-shadow: 0 0 10px var(--swatch-glow);
}

.particle-lab-scope .pl-workspace {
  display: flex;
  min-width: 0;
  min-height: 0;
  flex-direction: column;
  padding: 19px 22px 14px;
  overflow: auto;
  background: var(--pl-canvas);
}

.particle-lab-scope .pl-workspace-top {
  display: flex;
  flex-shrink: 0;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 17px;
}

.particle-lab-scope .pl-workspace-title {
  min-width: 0;
}

.particle-lab-scope .pl-eyebrow {
  color: var(--pl-accent);
  font-size: 10px;
  letter-spacing: .15em;
  margin: 0 0 6px;
}

.particle-lab-scope .pl-workspace-title h2 {
  font-size: 25px;
  font-weight: 550;
  letter-spacing: .03em;
  line-height: 1.2;
  margin: 0 0 7px;
}

.particle-lab-scope .pl-workspace-title p {
  margin: 0;
  font-size: 11px;
  color: var(--pl-muted);
}

.particle-lab-scope .pl-live {
  margin-left: auto;
  white-space: nowrap;
  color: var(--pl-secondary);
  font: 10px/1.5 var(--pl-font-mono);
  display: flex;
  gap: 6px;
  align-items: center;
  padding-top: 5px;
}

.particle-lab-scope .pl-live:before {
  content: "";
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--pl-accent);
  box-shadow: 0 0 8px color-mix(in srgb, var(--pl-accent) 25%, transparent);
}

.particle-lab-scope .pl-live[data-paused=true]:before {
  background: var(--pl-muted);
  box-shadow: none;
}

.particle-lab-scope .pl-preview-wrap {
  display: flex;
  flex-direction: column;
  min-height: auto;
  flex: 0 0 auto;
}

.particle-lab-scope .pl-stage-frame {
  position: relative;
  width: 100%;
  border: 1px solid var(--pl-line-strong);
  border-radius: 10px;
  overflow: hidden;
  flex-shrink: 0;
  box-shadow: var(--pl-shadow);
  background: var(--surface-preview, #0a0a0c);
}

/* These stage backgrounds intentionally stay independent of the host UI theme. */
.particle-lab-scope .pl-stage {
  width: 100%;
  aspect-ratio: 16/9;
  position: relative;
  cursor: crosshair;
  outline-offset: -3px !important;
  background: radial-gradient(ellipse at 50% 100%,#112639 0%,#080e1b 52%,#02050b 100%);
}

.particle-lab-scope .pl-stage[data-background=light] {
  background: #c1c7d1;
}

.particle-lab-scope .pl-stage[data-background=black] {
  background: #000;
}

.particle-lab-scope .pl-stage[data-background=checker] {
  background-color: #242a35;
  background-image: linear-gradient(45deg,#303744 25%,transparent 25%),linear-gradient(-45deg,#303744 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#303744 75%),linear-gradient(-45deg,transparent 75%,#303744 75%);
  background-size: 24px 24px;
  background-position: 0 0,0 12px,12px -12px,-12px 0;
}

.particle-lab-scope .pl-grid {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: linear-gradient(rgba(245,245,245,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(245,245,245,.05) 1px,transparent 1px);
  background-size: 6.25% 11.111%;
  z-index: 0;
}

.particle-lab-scope .pl-stage canvas {
  display: block;
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
}

.particle-lab-scope .pl-emitter {
  width: 22px;
  height: 22px;
  border: 1px solid rgba(245,245,245,.8);
  border-radius: 50%;
  position: absolute;
  z-index: 2;
  transform: translate(-50%,-50%);
  pointer-events: none;
  filter: drop-shadow(0 1px 2px #000);
}

.particle-lab-scope .pl-emitter:before,
.particle-lab-scope .pl-emitter:after {
  content: "";
  position: absolute;
  background: rgba(245,245,245,.8);
}

.particle-lab-scope .pl-emitter:before {
  height: 1px;
  width: 30px;
  left: -5px;
  top: 10px;
}

.particle-lab-scope .pl-emitter:after {
  width: 1px;
  height: 30px;
  left: 10px;
  top: -5px;
}

.particle-lab-scope .pl-stage-badge {
  position: absolute;
  z-index: 3;
  top: 11px;
  left: 13px;
  font: 9px var(--pl-font-mono);
  letter-spacing: .1em;
  color: #e4e4e7;
  background: rgba(10,10,12,.72);
  padding: 4px 6px;
  border-radius: 4px;
  pointer-events: none;
}

.particle-lab-scope .pl-stage-tip {
  position: absolute;
  z-index: 3;
  bottom: 11px;
  right: 13px;
  color: #d4d4d8;
  background: rgba(10,10,12,.65);
  border-radius: 4px;
  padding: 3px 6px;
  font-size: 9px;
  pointer-events: none;
}

.particle-lab-scope .pl-toolbar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 11px;
  background: var(--pl-panel);
  flex-wrap: wrap;
  border-top: 1px solid var(--pl-line);
}

.particle-lab-scope .particle-lab .pl-toolbar button {
  padding: 6px 10px;
  font-size: 11px;
}

.particle-lab-scope .pl-toolbar-right {
  margin-left: auto;
  display: flex;
  gap: 6px;
  align-items: center;
  flex-wrap: wrap;
}

.particle-lab-scope .pl-toolbar select {
  font-size: 10px;
  min-height: 27px;
  padding: 3px 5px;
}

.particle-lab-scope .pl-statbar {
  display: grid;
  grid-template-columns: repeat(4,1fr);
  border: 1px solid var(--pl-line);
  border-radius: 7px;
  margin-top: 12px;
  background: var(--pl-panel);
  flex-shrink: 0;
}

.particle-lab-scope .pl-stat {
  padding: 11px 12px;
  border-right: 1px solid var(--pl-line);
  min-width: 0;
}

.particle-lab-scope .pl-stat:last-child {
  border: 0;
}

.particle-lab-scope .pl-stat span {
  font-size: 9px;
  letter-spacing: .03em;
  color: var(--pl-muted);
  display: block;
  margin-bottom: 3px;
  white-space: nowrap;
}

.particle-lab-scope .pl-stat strong {
  font: 18px/1.2 var(--pl-font-mono);
  font-weight: 500;
  color: var(--pl-text);
}

.particle-lab-scope .pl-stat small {
  font-size: 9px;
  color: var(--pl-muted);
  margin-left: 4px;
}

.particle-lab-scope .pl-stat[data-warning=true] strong {
  color: var(--pl-warning);
}

.particle-lab-scope .pl-guide {
  padding: 16px 0 0;
  display: flex;
  gap: 9px;
  color: var(--pl-muted);
  font-size: 11px;
  flex-shrink: 0;
}

.particle-lab-scope .pl-guide-mark {
  color: var(--pl-accent);
  font: 16px var(--pl-font-mono);
}

.particle-lab-scope .pl-guide p {
  margin: 0;
}

.particle-lab-scope .pl-guide strong {
  color: var(--pl-secondary);
  font-weight: 500;
}

.particle-lab-scope .pl-quick-colors {
  display: flex;
  gap: 5px;
  margin-top: 10px;
  align-items: center;
}

.particle-lab-scope .pl-quick-colors i {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 1px solid var(--pl-line-strong);
}

.particle-lab-scope .pl-quick-colors span {
  font: 9px var(--pl-font-mono);
  color: var(--pl-muted);
  margin-left: 5px;
}

.particle-lab-scope .pl-control-note {
  font-size: 10px;
  line-height: 1.55;
  color: var(--pl-muted);
  margin: 5px 0 0;
}
.particle-lab-scope .pl-footer {
  min-height: 32px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 7px 17px;
  border-top: 1px solid var(--pl-line);
  background: var(--pl-panel);
  flex-shrink: 0;
  font-size: 10px;
  color: var(--pl-muted);
}

.particle-lab-scope .pl-footer-status {
  min-width: 0;
  overflow-wrap: anywhere;
}

.particle-lab-scope .pl-footer-status[data-error=true] {
  color: var(--pl-danger);
}

.particle-lab-scope .pl-footer-meta {
  margin-left: auto;
  white-space: nowrap;
  font: 9px var(--pl-font-mono);
  color: var(--pl-muted);
}

.particle-lab-scope .pl-json-backdrop {
  position: absolute;
  inset: 0;
  z-index: 10;
  background: color-mix(in srgb, var(--pl-sunken) 74%, transparent);
  display: flex;
  justify-content: flex-end;
}

.particle-lab-scope .pl-json {
  width: min(610px,100%);
  height: 100%;
  overflow: auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 25px;
  background: var(--pl-overlay);
  border-left: 1px solid var(--pl-line-strong);
  box-shadow: var(--pl-shadow-dialog);
}

.particle-lab-scope .pl-json-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 15px;
}

.particle-lab-scope .pl-json h2 {
  font-size: 19px;
  margin: 0 0 5px;
  font-weight: 600;
}

.particle-lab-scope .pl-json p {
  font-size: 11px;
  color: var(--pl-secondary);
  margin: 0;
  line-height: 1.7;
}

.particle-lab-scope .pl-json textarea {
  resize: none;
  flex: 1;
  min-height: 120px;
  background: var(--pl-sunken);
  color: var(--pl-text);
  border: 1px solid var(--pl-line-strong);
  border-radius: 8px;
  padding: 14px;
  font: 12px/1.7 var(--pl-font-mono);
  tab-size: 2;
  white-space: pre;
  overflow: auto;
}

.particle-lab-scope .pl-json-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.particle-lab-scope .pl-json-feedback {
  font-size: 11px;
  color: var(--pl-accent);
  min-height: 18px;
}

.particle-lab-scope .pl-json-feedback[data-error=true] {
  color: var(--pl-danger);
}

.particle-lab-scope .pl-json-helper {
  border-top: 1px solid var(--pl-line);
  padding-top: 12px;
}

.particle-lab-scope .pl-render-error {
  position: absolute;
  inset: 0;
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: var(--pl-danger);
  padding: 25px;
  background: var(--pl-overlay);
  font-size: 12px;
}

@container (max-width:1080px) {
  .particle-lab-scope .pl-body {
    grid-template-columns: 160px minmax(240px,1fr) 250px;
  }

  .particle-lab-scope .pl-presets {
    padding: 15px 10px;
  }

  .particle-lab-scope .pl-preset-art {
    width: 28px;
    flex-basis: 28px;
  }

  .particle-lab-scope .particle-lab button.pl-preset {
    gap: 7px;
    padding: 8px;
  }

  .particle-lab-scope .pl-preset-copy small {
    font-size: 9px;
  }

  .particle-lab-scope .pl-workspace {
    padding: 17px 14px;
  }

  .particle-lab-scope .pl-header {
    padding: 13px 15px;
  }

  .particle-lab-scope .pl-local-tag {
    display: none;
  }

  .particle-lab-scope .pl-header-actions button {
    font-size: 11px;
    padding: 7px 9px;
  }

  .particle-lab-scope .pl-stat {
    padding: 10px 8px;
  }

  .particle-lab-scope .pl-stat strong {
    font-size: 16px;
  }

  .particle-lab-scope .pl-stage-tip {
    display: none;
  }

}

@container (max-width:820px) {
  .particle-lab-scope .pl-body {
    grid-template-columns: minmax(260px,1fr) 235px;
    grid-template-rows: auto minmax(0,1fr);
  }

  .particle-lab-scope .pl-presets {
    grid-column: 1/-1;
    border-right: 0;
    border-bottom: 1px solid var(--pl-line);
    padding: 9px 13px;
    display: flex;
    gap: 10px;
    align-items: center;
    overflow: auto;
    max-height: 80px;
  }

  .particle-lab-scope .pl-presets>.pl-section-heading {
    display: none;
  }

  .particle-lab-scope .pl-presets>.pl-filter {
    display: block;
    width: 86px;
    min-width: 86px;
    margin: 0;
    flex: 0 0 86px;
    font-size: 10px;
  }

  .particle-lab-scope .pl-preset-list {
    display: flex;
    gap: 6px;
  }

  .particle-lab-scope .particle-lab button.pl-preset {
    min-height: 45px;
    min-width: 99px;
    padding: 6px 8px;
  }

  .particle-lab-scope .pl-preset-copy small {
    display: none;
  }

  .particle-lab-scope .pl-preset-copy strong {
    margin: 0;
    white-space: nowrap;
    font-size: 11px;
  }

  .particle-lab-scope .pl-preset-art {
    height: 30px;
    width: 25px;
    flex-basis: 25px;
  }

  .particle-lab-scope .pl-workspace-title h2 {
    font-size: 22px;
  }

  .particle-lab-scope .pl-workspace-title p {
    font-size: 10px;
  }

  .particle-lab-scope .pl-statbar {
    grid-template-columns: 1fr 1fr;
  }

  .particle-lab-scope .pl-stat:nth-child(2) {
    border-right: 0;
  }

  .particle-lab-scope .pl-stat:nth-child(-n+2) {
    border-bottom: 1px solid var(--pl-line);
  }

  .particle-lab-scope .pl-header {
    gap: 10px;
  }

  .particle-lab-scope .pl-heading h1 {
    font-size: 16px;
  }

  .particle-lab-scope .pl-heading p {
    font-size: 8px;
  }

  .particle-lab-scope .pl-logo {
    width: 31px;
    height: 31px;
    font-size: 24px;
  }

  .particle-lab-scope .pl-footer-meta {
    display: none;
  }

  .particle-lab-scope .pl-header-actions {
    gap: 5px;
  }

  .particle-lab-scope .pl-guide {
    font-size: 10px;
  }
}

@container (max-width:580px) {
  .particle-lab-scope .pl-header {
    padding: 10px;
    flex-wrap: wrap;
  }

  .particle-lab-scope .pl-header-actions {
    gap: 5px;
    flex: 1;
    min-width: 100%;
  }

  .particle-lab-scope .pl-header-actions button {
    flex: 1;
    font-size: 10px;
    padding: 6px;
  }

  .particle-lab-scope .pl-body {
    display: flex;
    flex-direction: column;
    overflow: auto;
  }

  .particle-lab-scope .pl-presets {
    flex-shrink: 0;
    overflow: auto;
    min-height: 61px;
  }

  .particle-lab-scope .pl-workspace {
    overflow: visible;
    min-height: auto;
    flex-shrink: 0;
    padding: 13px;
  }

  .particle-lab-scope .pl-workspace-top {
    margin-bottom: 12px;
  }

  .particle-lab-scope .pl-preview-wrap {
    flex: none;
    min-height: auto;
  }

  .particle-lab-scope .pl-statbar {
    grid-template-columns: repeat(4,1fr);
  }

  .particle-lab-scope .pl-stat:nth-child(-n+2) {
    border-bottom: 0;
  }

  .particle-lab-scope .pl-stat:nth-child(2) {
    border-right: 1px solid var(--pl-line);
  }

  .particle-lab-scope .pl-stat strong {
    font-size: 14px;
  }

  .particle-lab-scope .pl-stat {
    padding: 8px 5px;
  }

  .particle-lab-scope .pl-stat span {
    font-size: 8px;
  }

  .particle-lab-scope .pl-guide {
    padding-top: 10px;
  }




  .particle-lab-scope .pl-json {
    padding: 17px;
  }

  .particle-lab-scope .pl-footer {
    font-size: 9px;
    padding: 6px 10px;
  }

  .particle-lab-scope .pl-control-note {
    font-size: 9px;
  }
}

.particle-lab-scope .pl-library-tabs {
  display: flex;
  gap: 4px;
  margin-bottom: 12px;
}

.particle-lab-scope .particle-lab .pl-library-tabs button {
  flex: 1;
  padding: 7px 4px;
  font-size: 10px;
  white-space: nowrap;
}

.particle-lab-scope .pl-library-tabs span {
  font: 9px var(--pl-font-mono);
  margin-left: 3px;
  opacity: .7;
}

.particle-lab-scope .pl-library-empty,
.particle-lab-scope .pl-library-error {
  font-size: 11px;
  line-height: 1.65;
  margin: 4px 0;
  color: var(--pl-muted);
}

.particle-lab-scope .pl-library-error {
  color: var(--pl-danger);
  overflow-wrap: anywhere;
}

.particle-lab-scope .pl-custom-swatch {
  width: 10px;
  height: 31px;
  border-radius: 4px;
  flex: 0 0 10px;
  opacity: .85;
}

.particle-lab-scope .particle-lab button.pl-custom-preset {
  min-height: 58px;
}

.particle-lab-scope .pl-custom-preset .pl-preset-copy strong {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.particle-lab-scope .pl-workspace-title h2 {
  overflow-wrap: anywhere;
}

.particle-lab-scope .pl-preset-editor {
  border: 1px solid var(--pl-line);
  background: var(--pl-panel);
  border-radius: 8px;
  padding: 11px 12px;
  margin: 0 0 14px;
  flex-shrink: 0;
}

.particle-lab-scope .pl-preset-name-row {
  display: flex;
  gap: 8px;
  align-items: center;
}

.particle-lab-scope .pl-preset-name-row label,
.particle-lab-scope .pl-preset-id label {
  font-size: 10px;
  white-space: nowrap;
  color: var(--pl-secondary);
}

.particle-lab-scope .particle-lab .pl-preset-name-row input {
  flex: 1;
  min-width: 0;
  width: 0;
  font-size: 12px;
  min-height: 28px;
}

.particle-lab-scope .pl-preset-state {
  font-size: 9px;
  color: var(--pl-accent);
  white-space: nowrap;
}

.particle-lab-scope .pl-preset-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 8px;
}

.particle-lab-scope .pl-preset-actions>span {
  margin-right: auto;
  font-size: 9px;
  color: var(--pl-muted);
}

.particle-lab-scope .particle-lab .pl-preset-actions button,
.particle-lab-scope .particle-lab .pl-preset-id button {
  padding: 5px 7px;
  font-size: 10px;
}

.particle-lab-scope .particle-lab button.pl-delete {
  color: var(--pl-danger);
}

.particle-lab-scope .particle-lab button.pl-delete[data-confirm=true] {
  background: var(--pl-danger-soft);
  border-color: color-mix(in srgb, var(--pl-danger) 48%, var(--pl-line));
  color: var(--pl-danger);
}

.particle-lab-scope .pl-preset-id {
  display: flex;
  gap: 7px;
  align-items: center;
  margin-top: 8px;
}

.particle-lab-scope .particle-lab .pl-preset-id input {
  min-width: 0;
  flex: 1;
  width: 0;
  font: 10px var(--pl-font-mono);
  color: var(--pl-secondary);
  min-height: 25px;
}

.particle-lab-scope .pl-preset-hint {
  font-size: 9px;
  color: var(--pl-muted);
  margin: 7px 0 0;
  line-height: 1.6;
}

@container (max-width:820px) {
  .particle-lab-scope .pl-library-tabs {
    margin: 0;
    flex: 0 0 170px;
  }

  .particle-lab-scope .pl-library-empty,
  .particle-lab-scope .pl-presets .pl-library-error {
    width: 280px;
    flex: 0 0 280px;
    font-size: 10px;
    margin: 0;
  }

  .particle-lab-scope .particle-lab button.pl-custom-preset {
    min-height: 45px;
    max-width: 180px;
  }

  .particle-lab-scope .pl-preset-editor {
    padding: 9px 10px;
  }

  .particle-lab-scope .pl-preset-actions>span {
    flex-basis: 100%;
    margin-bottom: 2px;
  }

  .particle-lab-scope .pl-preset-name-row {
    gap: 5px;
  }

  .particle-lab-scope .pl-preset-name-row label {
    font-size: 9px;
  }

  .particle-lab-scope .pl-preset-state {
    font-size: 8px;
  }

  .particle-lab-scope .pl-custom-swatch {
    height: 25px;
    width: 7px;
    flex-basis: 7px;
  }
}

@container (max-width:580px) {
  .particle-lab-scope .pl-preset-actions>span {
    flex-basis: auto;
    margin-bottom: 0;
  }

  .particle-lab-scope .pl-preset-editor {
    margin-bottom: 12px;
  }

  .particle-lab-scope .pl-preset-hint {
    font-size: 9px;
  }
}

/* Chakra parts stay inside the laboratory, including the portalless JSON dialog. */

.particle-lab-scope .particle-lab button {
  min-width: 0;
  min-height: 28px;
  height: auto;
  border-radius: 4px;
  background: var(--pl-canvas);
  color: var(--pl-secondary);
  font-weight: 600;
  cursor: default;
}

.particle-lab-scope .particle-lab button:disabled,
.particle-lab-scope .particle-lab button[data-disabled] {
  opacity: .46;
  cursor: not-allowed;
}

.particle-lab-scope .particle-lab button.pl-primary {
  background: var(--pl-accent);
  color: var(--pl-accent-fg);
  border-color: var(--pl-accent);
}

.particle-lab-scope .particle-lab button.pl-primary:hover:not(:disabled) {
  background: color-mix(in srgb,var(--pl-accent) 88%,var(--pl-text));
  color: var(--pl-accent-fg);
}

.particle-lab-scope .particle-lab button.pl-quiet {
  border-color: transparent;
  background: transparent;
  color: var(--pl-muted);
}

.particle-lab-scope .particle-lab button.pl-quiet:hover:not(:disabled) {
  background: var(--pl-hover);
  color: var(--pl-text);
}

.particle-lab-scope .particle-lab button.pl-icon-button {
  flex: 0 0 28px;
  width: 28px;
  min-width: 28px;
  min-height: 28px;
  padding: 5px;
}

.particle-lab-scope .particle-lab button.pl-preset {
  justify-content: flex-start;
}

.particle-lab-scope .particle-lab button.pl-preset[aria-pressed=true] {
  background: var(--pl-accent-soft);
  border-color: color-mix(in srgb,var(--pl-accent) 56%,var(--pl-line));
  box-shadow: inset 2px 0 var(--pl-accent);
}

.particle-lab-scope .particle-lab button.pl-delete {
  color: var(--pl-danger);
}

.particle-lab-scope .particle-lab button.pl-delete[data-confirm=true] {
  border-color: color-mix(in srgb,var(--pl-danger) 48%,var(--pl-line));
  background: var(--pl-danger-soft);
  color: var(--pl-danger);
}

.particle-lab-scope :where(code,pre) {
  font-family: var(--pl-font-mono);
}

.particle-lab-scope :where(input,textarea)::placeholder {
  color: var(--pl-muted);
  opacity: 1;
}

.particle-lab-scope .pl-native-select {
  position: relative;
  width: 100%;
  min-width: 0;
}

.particle-lab-scope .particle-lab .pl-native-select-field,
.particle-lab-scope .particle-lab .pl-toolbar .pl-native-select-field {
  width: 100%;
  height: auto;
  padding-right: 26px;
  background: var(--pl-sunken);
  color: var(--pl-text);
}

.particle-lab-scope .pl-native-select-field option {
  background: var(--pl-overlay);
  color: var(--pl-text);
}

.particle-lab-scope .pl-select-indicator {
  right: 7px;
  color: var(--pl-muted);
  pointer-events: none;
}

.particle-lab-scope .pl-toolbar .pl-native-select {
  width: auto;
}

.particle-lab-scope .pl-native-select.pl-filter {
  margin-bottom: 12px;
}

.particle-lab-scope .pl-slider-control {
  display: flex;
  align-items: center;
  min-height: 18px;
  cursor: pointer;
}

.particle-lab-scope .pl-slider-track {
  width: 100%;
  height: 3px;
  overflow: hidden;
  border-radius: 4px;
  background: var(--pl-sunken);
}

.particle-lab-scope .pl-slider-range {
  width: auto;
  height: 100%;
  background: var(--pl-accent);
}

.particle-lab-scope .pl-slider-thumb {
  width: 11px;
  height: 11px;
  border: 2px solid var(--pl-accent);
  border-radius: 50%;
  background: var(--pl-canvas);
  box-shadow: 0 1px 3px color-mix(in srgb,var(--pl-text) 14%,transparent);
}

.particle-lab-scope .pl-slider-thumb:focus-visible {
  outline: 2px solid var(--pl-accent);
  outline-offset: 2px;
}

.particle-lab-scope .pl-slider-thumb[data-dragging] {
  background: var(--pl-accent);
}

.particle-lab-scope .pl-json-backdrop {
  position: absolute;
  z-index: 10;
  inset: 0;
  background: color-mix(in srgb,var(--pl-sunken) 74%,transparent);
  backdrop-filter: blur(3px);
}

.particle-lab-scope .pl-json-positioner {
  position: absolute;
  z-index: 11;
  inset: 0;
  display: flex;
  align-items: stretch;
  justify-content: flex-end;
  padding: 0;
  overflow: hidden;
}

.particle-lab-scope .pl-json {
  position: relative;
  width: min(610px,100%);
  max-width: none;
  min-height: 0;
  height: 100%;
  max-height: 100%;
  margin: 0;
  border-radius: 0;
}

@container (max-width:820px) {
  .particle-lab-scope .pl-presets>.pl-native-select.pl-filter {
    flex: 0 0 86px;
    width: 86px;
    min-width: 86px;
    margin: 0;
  }
}

@media (prefers-reduced-motion:reduce) {
  .particle-lab-scope .particle-lab button,
  .particle-lab-scope .pl-inspector [data-part=item-content],
  .particle-lab-scope .pl-inspector [data-part=item-indicator],
  .particle-lab-scope .pl-json,
  .particle-lab-scope .pl-json-backdrop {
    animation-duration: .01ms !important;
    transition-duration: .01ms !important;
  }
}
`;
const { globalCss: _documentStyles, ...componentConfig } = defaultConfig;
const labSystem = createSystem(componentConfig, defineConfig({
  preflight: false,
  disableLayers: true,
  cssVarsRoot: ".particle-lab-scope",
  cssVarsPrefix: "particle-lab",
  theme: {
    tokens: {
      fonts: {
        body: { value: "var(--pl-font-ui)" },
        heading: { value: "var(--pl-font-ui)" },
        mono: { value: "var(--pl-font-mono)" }
      },
      fontSizes: {
        md: { value: "13px" }
      }
    },
    semanticTokens: {
      colors: {
        bg: {
          DEFAULT: { value: "var(--surface-canvas, #ffffff)" },
          subtle: { value: "var(--surface-subtle, #f6f6f8)" },
          muted: { value: "var(--surface-muted, #f0f0f3)" },
          emphasized: { value: "var(--surface-sunken, #ebebef)" },
          panel: { value: "var(--surface-canvas, #ffffff)" }
        },
        fg: {
          DEFAULT: { value: "var(--text-primary, #09090b)" },
          muted: { value: "var(--text-secondary, #3f3f46)" },
          subtle: { value: "var(--text-tertiary, #71717a)" }
        },
        border: { DEFAULT: { value: "var(--border-default, rgba(0,0,0,.09))" } }
      }
    }
  }
}));
function ParticleLabProvider({ children }) {
  return /* @__PURE__ */ jsx$1(ChakraProvider, { value: labSystem, children: /* @__PURE__ */ jsxs("div", { className: "particle-lab-scope", style: { width: "100%", height: "100%", minWidth: 0, minHeight: 0 }, children: [
    /* @__PURE__ */ jsx$1("style", { children: `
        .particle-lab-scope {
          /* Studio supplies the font faces; this extension only selects them. */
          --pl-font-ui: 'MiSans', 'PingFang SC', 'Microsoft YaHei UI', sans-serif;
          --pl-font-mono: 'Geist Mono', 'JetBrains Mono', 'SF Mono', 'Fira Code', monospace;
          font-family: var(--pl-font-ui);
          font-size: 13px;
        }
      ` }),
    children
  ] }) });
}
const firework = getPreset("fireworks");
const single = createProgram(firework);
const willow = normalizeConfig({
  ...firework,
  x: 50,
  y: 24,
  burst: 460,
  maxParticles: 500,
  lifeMin: 5.6,
  lifeMax: 7.8,
  speedMin: 170,
  speedMax: 370,
  gravityY: 62,
  drag: 0.34,
  turbulence: 5,
  sizeMin: 1.8,
  sizeMax: 3.8,
  endScale: 0.18,
  fadeOut: 0.55,
  colorStart: "#fff2b0",
  colorEnd: "#b97922",
  twinkle: 0.6,
  depth: 0.12,
  trail: 1
});
const returningStars = normalizeConfig({
  ...getPreset("vortex"),
  shape: "star",
  x: 50,
  y: 48,
  radius: 46,
  rate: 50,
  burst: 400,
  maxParticles: 500,
  duration: 1.4,
  lifeMin: 3.2,
  lifeMax: 4,
  speedMin: 0,
  speedMax: 16,
  drag: 1.2,
  turbulence: 6,
  attraction: 750,
  vortex: 130,
  sizeMin: 1.8,
  sizeMax: 4.2,
  endScale: 0.05,
  fadeIn: 0.12,
  fadeOut: 0.35,
  colorStart: "#b0fbff",
  colorEnd: "#7480ed",
  spin: 28,
  spinVariation: 35,
  twinkle: 0.8,
  depth: 0.1,
  trail: 0.65,
  prewarm: 0
});
const SHOW_PRESETS = [
  {
    id: "starry-celebration",
    label: "星夜庆典",
    description: "金色礼花、蓝色星芒与红色花瓣在三个点位依次绽放，每 3 秒开始一轮，共 4 轮。",
    program: normalizeProgram({ ...single, rounds: 4, period: 3, maxParticles: 2600, tracks: [
      { ...single.tracks[0], id: "gold", name: "金色散射", config: normalizeConfig({ ...firework, x: 25, y: 35, colorStart: "#fff1a3", colorEnd: "#ffac32" }) },
      { ...single.tracks[0], id: "blue", name: "蓝色星芒", delay: 0.4, config: normalizeConfig({ ...firework, x: 75, y: 30, shape: "star", colorStart: "#a4f1ff", colorEnd: "#558dff", burst: 260, sizeMin: 3, sizeMax: 7 }) },
      { ...single.tracks[0], id: "red", name: "红色花瓣", delay: 0.8, config: normalizeConfig({ ...firework, x: 50, y: 20, shape: "petal", colorStart: "#ffcfdb", colorEnd: "#ed4c75", burst: 180, sizeMin: 6, sizeMax: 12, blend: "source-over", spinVariation: 120, trail: 0.15 }) }
    ] })
  },
  {
    id: "successive-fireworks",
    label: "流光连奏",
    description: "同一点位连续发射 5 次礼花，每发相隔 0.8 秒，保留前一发的拖尾。",
    program: normalizeProgram({ ...single, maxParticles: 2e3, period: 4, tracks: [{ ...single.tracks[0], name: "五连礼花", plays: 5, interval: 0.8 }] })
  },
  {
    id: "golden-willow",
    label: "金柳垂幕",
    description: "高空金色礼花与两侧错峰花火绽放，细长金丝随重力垂落，最后留下稀疏闪烁的余烬；约 9 秒自然结束。",
    program: normalizeProgram({ ...single, period: 10, maxParticles: 1500, tracks: [
      { ...single.tracks[0], id: "willow-crown", name: "高空金柳", config: willow },
      { ...single.tracks[0], id: "willow-flash", name: "绽放焰芯", config: normalizeConfig({
        ...willow,
        burst: 24,
        maxParticles: 24,
        lifeMin: 0.25,
        lifeMax: 0.5,
        speedMin: 10,
        speedMax: 50,
        gravityY: 0,
        sizeMin: 10,
        sizeMax: 26,
        endScale: 2,
        fadeOut: 1,
        colorStart: "#fff9dd",
        colorEnd: "#ffdc72",
        twinkle: 0,
        trail: 0
      }) },
      { ...single.tracks[0], id: "willow-left", name: "左侧垂金", delay: 1.1, config: normalizeConfig({
        ...willow,
        x: 28,
        y: 30,
        burst: 240,
        maxParticles: 250,
        lifeMin: 4.6,
        lifeMax: 6.5,
        speedMin: 110,
        speedMax: 250,
        sizeMin: 1.4,
        sizeMax: 3,
        seed: 73
      }) },
      { ...single.tracks[0], id: "willow-right", name: "右侧垂金", delay: 1.8, config: normalizeConfig({
        ...willow,
        x: 72,
        y: 27,
        burst: 240,
        maxParticles: 250,
        lifeMin: 4.6,
        lifeMax: 6.5,
        speedMin: 110,
        speedMax: 250,
        sizeMin: 1.4,
        sizeMax: 3,
        seed: 131
      }) },
      // These embers share the initial blast. Their slow fade-in reveals late
      // glints along falling paths without spawning sparks at a stale origin.
      { ...single.tracks[0], id: "willow-afterglow", name: "余烬星闪", config: normalizeConfig({
        ...willow,
        burst: 80,
        maxParticles: 80,
        lifeMin: 7.2,
        lifeMax: 8.8,
        speedMin: 160,
        speedMax: 320,
        sizeMin: 1.6,
        sizeMax: 3.2,
        endScale: 0.35,
        opacity: 0.8,
        fadeIn: 0.5,
        fadeOut: 0.3,
        colorStart: "#ffe6a0",
        colorEnd: "#d69d44",
        twinkle: 3.4,
        trail: 0.55,
        seed: 257
      }) }
    ] })
  },
  {
    id: "dream-tide",
    label: "梦境归潮",
    description: "青紫星屑从外围旋转收拢，中心柔雾随后舒展，最后花瓣缓缓落下；三个阶段约 14 秒自然结束。",
    program: normalizeProgram({ ...single, period: 14, maxParticles: 1400, tracks: [
      { ...single.tracks[0], id: "tide-cyan", name: "青星归流", config: returningStars },
      { ...single.tracks[0], id: "tide-violet", name: "紫星回旋", delay: 0.4, config: normalizeConfig({
        ...returningStars,
        radius: 38,
        rate: 40,
        burst: 150,
        maxParticles: 220,
        duration: 1,
        lifeMin: 3,
        lifeMax: 3.8,
        attraction: 650,
        vortex: -110,
        colorStart: "#d6bfff",
        colorEnd: "#976add",
        sizeMin: 2.2,
        sizeMax: 5,
        seed: 197
      }) },
      { ...single.tracks[0], id: "tide-mist", name: "柔雾舒展", delay: 2.8, config: normalizeConfig({
        ...getPreset("mist"),
        emitter: "point",
        x: 50,
        y: 48,
        rate: 10,
        burst: 14,
        maxParticles: 40,
        duration: 1.4,
        lifeMin: 3.5,
        lifeMax: 4.8,
        speedMin: 75,
        speedMax: 150,
        angle: 0,
        spread: 360,
        wind: 0,
        drag: 0.1,
        turbulence: 9,
        sizeMin: 40,
        sizeMax: 80,
        endScale: 3,
        opacity: 0.13,
        fadeIn: 0.18,
        fadeOut: 0.65,
        colorStart: "#c9caff",
        colorEnd: "#a5d6e5",
        depth: 0.2,
        blend: "screen",
        prewarm: 0
      }) },
      { ...single.tracks[0], id: "tide-petals", name: "花瓣入梦", delay: 4.4, config: normalizeConfig({
        ...getPreset("sakura"),
        x: 50,
        y: 8,
        width: 105,
        height: 14,
        rate: 18,
        burst: 20,
        maxParticles: 90,
        duration: 2.5,
        lifeMin: 4.5,
        lifeMax: 6.5,
        speedMin: 90,
        speedMax: 135,
        angle: 85,
        spread: 35,
        gravityY: 15,
        wind: 10,
        drag: 0.13,
        turbulence: 25,
        sizeMin: 7,
        sizeMax: 16,
        endScale: 0.7,
        opacity: 0.75,
        fadeIn: 0.1,
        fadeOut: 0.3,
        colorStart: "#f6e6ff",
        colorEnd: "#bca6e8",
        depth: 0.6,
        prewarm: 0
      }) }
    ] })
  }
];
function getShowPreset(id2) {
  const preset2 = SHOW_PRESETS.find((item) => item.id === id2);
  if (!preset2) throw new Error(`找不到组合预设「${id2}」。`);
  return normalizeProgram(preset2.program);
}
function ProgramNumber({ label, value, min: min2 = 0, max: max2, step = 0.1, unit, disabled, onChange }) {
  const id2 = useId();
  return /* @__PURE__ */ jsxs("label", { className: "pl-program-field", htmlFor: id2, children: [
    /* @__PURE__ */ jsxs("span", { children: [
      label,
      unit && /* @__PURE__ */ jsx$1("small", { children: unit })
    ] }),
    /* @__PURE__ */ jsx$1(
      Input,
      {
        id: id2,
        size: "sm",
        type: "number",
        min: min2,
        max: max2,
        step,
        value,
        disabled,
        onChange: (event) => {
          const next2 = event.currentTarget.valueAsNumber;
          if (Number.isFinite(next2)) onChange(Math.min(max2, Math.max(min2, step >= 1 ? Math.round(next2) : next2)));
        }
      }
    )
  ] });
}
function TrackList({ program, selected, solo, onSelect, onChange, onSolo, onCopy, onDelete, children }) {
  return /* @__PURE__ */ jsxs("section", { className: "pl-track-list", "aria-label": "演出轨道", children: [
    /* @__PURE__ */ jsxs("div", { className: "pl-track-heading", children: [
      /* @__PURE__ */ jsxs("span", { children: [
        /* @__PURE__ */ jsx$1(Layers, { size: 13 }),
        "演出轨道"
      ] }),
      /* @__PURE__ */ jsxs("small", { children: [
        program.tracks.length,
        " / ",
        MAX_TRACKS
      ] })
    ] }),
    /* @__PURE__ */ jsx$1("div", { className: "pl-track-items", children: program.tracks.map((track, index) => /* @__PURE__ */ jsxs("div", { className: "pl-track-card", "data-selected": selected === track.id, "data-enabled": track.enabled, children: [
      /* @__PURE__ */ jsxs(Button, { size: "sm", className: "pl-track-select", "aria-pressed": selected === track.id, onClick: () => onSelect(track.id), children: [
        /* @__PURE__ */ jsx$1("span", { className: "pl-track-number", style: { background: track.config.colorStart }, children: index + 1 }),
        /* @__PURE__ */ jsxs("span", { children: [
          /* @__PURE__ */ jsx$1("strong", { children: track.name }),
          /* @__PURE__ */ jsxs("small", { children: [
            track.delay,
            "s 开始 · ",
            track.plays,
            " 发",
            !track.enabled && " · 已停用"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "pl-track-actions", children: [
        /* @__PURE__ */ jsx$1(Button, { size: "sm", className: "pl-icon-button", "aria-label": `${track.enabled ? "停用" : "启用"}轨道 ${track.name}`, "aria-pressed": track.enabled, onClick: () => onChange(track.id, { enabled: !track.enabled }), children: track.enabled ? /* @__PURE__ */ jsx$1(Eye, { size: 13 }) : /* @__PURE__ */ jsx$1(EyeOff, { size: 13 }) }),
        /* @__PURE__ */ jsx$1(Button, { size: "sm", className: "pl-icon-button", "aria-label": `单轨预览 ${track.name}`, "aria-pressed": solo === track.id, title: "只预览此轨的一轮，不改变保存内容", onClick: () => onSolo(track.id), children: /* @__PURE__ */ jsx$1(Focus, { size: 13 }) }),
        /* @__PURE__ */ jsx$1(Button, { size: "sm", className: "pl-icon-button", "aria-label": `复制轨道 ${track.name}`, disabled: program.tracks.length >= MAX_TRACKS, onClick: () => onCopy(track.id), children: /* @__PURE__ */ jsx$1(Copy, { size: 13 }) }),
        /* @__PURE__ */ jsx$1(Button, { size: "sm", className: "pl-icon-button", "aria-label": `删除轨道 ${track.name}`, disabled: program.tracks.length === 1, onClick: () => onDelete(track.id), children: /* @__PURE__ */ jsx$1(Trash2, { size: 13 }) })
      ] })
    ] }, track.id)) }),
    /* @__PURE__ */ jsx$1("div", { className: "pl-track-add", children }),
    /* @__PURE__ */ jsx$1("p", { className: "pl-control-note", children: "选中轨道后在右侧调参；舞台编号可拖动。添加与复制均生成独立配置。" })
  ] });
}
function ProgramTimeline({ program, selected, solo, onSelect, playback }) {
  const last2 = Math.max(...program.tracks.map((track) => track.delay + (track.plays - 1) * track.interval + Math.min(track.config.duration, 600)), 0.1);
  const extent = Math.max(program.period, Math.min(600, last2));
  return /* @__PURE__ */ jsxs("section", { className: "pl-timeline", "aria-label": "一轮发射时间轴", children: [
    /* @__PURE__ */ jsxs("div", { className: "pl-composer-heading", children: [
      /* @__PURE__ */ jsx$1("h3", { children: "一轮时间轴" }),
      /* @__PURE__ */ jsxs("span", { children: [
        solo ? "单轨 · 一轮预览" : program.loop === "forever" ? "永久循环" : `${program.rounds} 轮`,
        " · 周期 ",
        program.period,
        "s"
      ] })
    ] }),
    /* @__PURE__ */ jsx$1("div", { className: "pl-playback-clock", "aria-label": "演出播放进度", children: playback ? /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsxs("span", { children: [
        playback.finished ? "已结束" : playback.paused ? "已暂停" : "播放中",
        " · 第 ",
        playback.round,
        " / ",
        playback.rounds ?? "∞",
        " 轮"
      ] }),
      /* @__PURE__ */ jsxs("output", { children: [
        playback.elapsed.toFixed(2),
        "s ",
        /* @__PURE__ */ jsx$1("small", { children: "已播放" })
      ] })
    ] }) : /* @__PURE__ */ jsx$1("span", { children: "等待有效预览" }) }),
    /* @__PURE__ */ jsxs("div", { className: "pl-timeline-ruler", children: [
      /* @__PURE__ */ jsx$1("span", { children: "0s" }),
      /* @__PURE__ */ jsxs("span", { children: [
        Number((extent / 2).toFixed(2)),
        "s"
      ] }),
      /* @__PURE__ */ jsxs("span", { children: [
        Number(extent.toFixed(2)),
        "s"
      ] })
    ] }),
    program.tracks.map((track, index) => /* @__PURE__ */ jsxs(Button, { size: "sm", className: "pl-timeline-row", "aria-label": `时间轴轨道 ${track.name}`, "aria-pressed": track.id === selected, "data-muted": !track.enabled || !!solo && solo !== track.id, onClick: () => onSelect(track.id), children: [
      /* @__PURE__ */ jsxs("span", { className: "pl-timeline-label", children: [
        index + 1,
        ". ",
        track.name
      ] }),
      /* @__PURE__ */ jsxs("span", { className: "pl-timeline-lane", style: { "--track-color": track.config.colorStart }, children: [
        /* @__PURE__ */ jsx$1("i", { className: "pl-timeline-period", style: { left: `${program.period / extent * 100}%` } }),
        Array.from({ length: track.plays }, (_, shot) => {
          const time = track.delay + shot * track.interval;
          return /* @__PURE__ */ jsx$1(
            "i",
            {
              className: "pl-timeline-shot",
              title: `第 ${shot + 1} 发 · ${time.toFixed(2)}s${track.config.duration ? ` · 发射 ${track.config.duration}s` : " · 持续 / 瞬时爆发"}`,
              style: { left: `${Math.min(100, time / extent * 100)}%`, width: track.config.duration > 0 ? `${Math.max(0.7, Math.min(extent - time, track.config.duration) / extent * 100)}%` : void 0 }
            },
            shot
          );
        }),
        playback && /* @__PURE__ */ jsx$1("i", { className: "pl-timeline-playhead", "aria-hidden": "true", style: { left: `${Math.min(100, Math.max(0, playback.roundTime / extent * 100))}%` } })
      ] })
    ] }, track.id)),
    /* @__PURE__ */ jsx$1("p", { className: "pl-control-note", children: "短线代表启动，长条代表发射时长；粒子尾迹可跨轮重叠。" })
  ] });
}
function ProgramPlaybackFields({ program, onChange }) {
  return /* @__PURE__ */ jsxs("section", { className: "pl-program-playback", "aria-label": "全组播放设置", children: [
    /* @__PURE__ */ jsxs("div", { className: "pl-composer-heading", children: [
      /* @__PURE__ */ jsx$1("h3", { children: "全组播放" }),
      /* @__PURE__ */ jsxs("div", { className: "pl-loop-toggle", role: "group", "aria-label": "全组循环方式", children: [
        /* @__PURE__ */ jsx$1(Button, { size: "sm", "aria-pressed": program.loop === "count", onClick: () => onChange({ loop: "count" }), children: "有限轮次" }),
        /* @__PURE__ */ jsx$1(Button, { size: "sm", "aria-pressed": program.loop === "forever", onClick: () => onChange({ loop: "forever" }), children: "永久循环" })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "pl-program-grid pl-program-grid-wide", children: [
      /* @__PURE__ */ jsx$1(ProgramNumber, { label: "全组轮次", value: program.rounds, min: 1, max: 1e3, step: 1, disabled: program.loop === "forever", onChange: (rounds) => onChange({ rounds }) }),
      /* @__PURE__ */ jsx$1(ProgramNumber, { label: "每轮周期", unit: "s", value: program.period, min: 0.05, max: 600, step: 0.05, onChange: (period) => onChange({ period }) }),
      /* @__PURE__ */ jsx$1(ProgramNumber, { label: "演出种子", value: program.seed, max: 2147483647, step: 1, onChange: (seed) => onChange({ seed }) }),
      /* @__PURE__ */ jsx$1(ProgramNumber, { label: "全组粒子上限", value: program.maxParticles, min: 1, max: 5e3, step: 1, onChange: (maxParticles) => onChange({ maxParticles }) })
    ] })
  ] });
}
const PARTICLE_PROGRAM_STYLES = `
.particle-lab-scope .pl-track-heading,
.particle-lab-scope .pl-composer-heading {
  display:flex; align-items:center; justify-content:space-between; gap:8px;
  margin-bottom:10px; color:var(--pl-secondary);
}
.particle-lab-scope .pl-track-heading>span {display:flex;align-items:center;gap:6px;font-weight:600;font-size:11px}
.particle-lab-scope .pl-track-heading small,
.particle-lab-scope .pl-composer-heading>span {font-size:10px;color:var(--pl-muted)}
.particle-lab-scope .pl-composer-heading h3,
.particle-lab-scope .pl-show-presets h3 {font-size:11px;font-weight:600;margin:0;color:var(--pl-secondary)}
.particle-lab-scope .pl-track-items {display:grid;gap:8px}
.particle-lab-scope .pl-track-card {min-width:0;border:1px solid var(--pl-line);border-radius:6px;background:var(--pl-canvas);overflow:hidden}
.particle-lab-scope .pl-track-card[data-selected=true] {border-color:var(--pl-accent);box-shadow:inset 2px 0 var(--pl-accent)}
.particle-lab-scope .pl-track-card[data-enabled=false] .pl-track-select {opacity:.55}
.particle-lab-scope .particle-lab button.pl-track-select {
  width:100%;display:flex;align-items:center;justify-content:flex-start;gap:8px;padding:9px 8px;
  text-align:left;background:transparent;border:0;min-height:49px;
}
.particle-lab-scope .pl-track-select>span:last-child {display:block;min-width:0;flex:1}
.particle-lab-scope .pl-track-select strong {display:block;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.particle-lab-scope .pl-track-select small {display:block;font-size:9px;font-weight:400;color:var(--pl-muted);margin-top:3px}
.particle-lab-scope .pl-track-number {flex:none;width:20px;height:20px;border-radius:5px;display:grid;place-items:center;color:#171717;font:600 10px var(--pl-font-mono)}
.particle-lab-scope .pl-track-actions {display:flex;align-items:center;justify-content:flex-end;gap:3px;padding:0 6px 6px}
.particle-lab-scope .particle-lab .pl-track-actions button {background:transparent;border-color:transparent;min-height:25px;width:25px;min-width:25px;flex-basis:25px}
.particle-lab-scope .particle-lab .pl-track-actions button[aria-pressed=true] {background:var(--pl-accent-soft);color:var(--pl-accent)}
.particle-lab-scope .pl-track-add {display:grid;gap:7px;margin-top:12px}
.particle-lab-scope .pl-track-add button {font-size:11px}
.particle-lab-scope .pl-track-list>.pl-control-note {margin-top:12px}
.particle-lab-scope .pl-show-presets {display:grid;gap:7px;margin-bottom:12px}
.particle-lab-scope .particle-lab button.pl-show-preset {min-height:53px}
.particle-lab-scope .pl-show-preset>svg {color:var(--pl-accent);flex-shrink:0}
.particle-lab-scope .pl-program-field {display:block;min-width:0;font-size:11px;color:var(--pl-secondary)}
.particle-lab-scope .pl-program-field>span {display:flex;justify-content:space-between;gap:4px;margin-bottom:5px;align-items:center}
.particle-lab-scope .pl-program-field small {font-size:9px;color:var(--pl-muted)}
.particle-lab-scope .particle-lab .pl-program-field input {width:100%;font-size:11px;font-family:var(--pl-font-mono)}
.particle-lab-scope .particle-lab .pl-program-field input[type=text] {font-family:var(--pl-font-ui)}
.particle-lab-scope .pl-program-grid {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 10px}
.particle-lab-scope .pl-timeline,
.particle-lab-scope .pl-program-playback {border:1px solid var(--pl-line);border-radius:7px;padding:13px;margin-top:14px;background:var(--pl-canvas)}
.particle-lab-scope .pl-timeline-ruler {display:flex;justify-content:space-between;margin-left:100px;margin-bottom:6px;padding-right:1px;font:9px var(--pl-font-mono);color:var(--pl-muted)}
.particle-lab-scope .particle-lab button.pl-timeline-row {display:flex;width:100%;gap:10px;align-items:center;border:0;border-radius:4px;padding:5px 0;background:transparent;min-height:29px}
.particle-lab-scope .particle-lab button.pl-timeline-row[aria-pressed=true] {background:var(--pl-accent-soft)}
.particle-lab-scope .pl-timeline-row[data-muted=true] {opacity:.42}
.particle-lab-scope .pl-timeline-label {width:90px;flex:none;text-align:left;padding-left:5px;font-size:10px;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
.particle-lab-scope .pl-timeline-lane {display:block;position:relative;flex:1;height:18px;margin-right:4px;border-bottom:1px solid var(--pl-line-strong);background:repeating-linear-gradient(90deg,var(--pl-line) 0,var(--pl-line) 1px,transparent 1px,transparent 25%)}
.particle-lab-scope .pl-timeline-shot {position:absolute;display:block;top:3px;min-width:4px;max-width:100%;height:12px;border-radius:2px;background:color-mix(in srgb,var(--track-color) 55%,var(--pl-secondary));border-left:3px solid var(--track-color);transform:translateX(-1px)}
.particle-lab-scope .pl-timeline-period {position:absolute;display:block;top:-2px;bottom:-2px;border-left:1px dashed var(--pl-accent)}
.particle-lab-scope .pl-timeline>.pl-control-note {margin-top:8px;margin-bottom:0}
.particle-lab-scope .pl-loop-toggle {display:flex;gap:3px}
.particle-lab-scope .particle-lab .pl-loop-toggle button {font-size:10px;padding:3px 7px;min-height:25px}
.particle-lab-scope .particle-lab .pl-loop-toggle button[aria-pressed=true] {background:var(--pl-accent-soft);border-color:var(--pl-accent);color:var(--pl-accent)}
.particle-lab-scope .pl-program-grid-wide {grid-template-columns:repeat(4,minmax(0,1fr))}
.particle-lab-scope .pl-program-errors {padding:12px;margin-bottom:12px;border:1px solid var(--pl-danger);border-radius:6px;background:var(--pl-danger-soft);font-size:11px;color:var(--pl-danger)}
.particle-lab-scope .pl-program-errors p {margin:5px 0 0}
.particle-lab-scope .pl-draft-bar {display:flex;align-items:center;justify-content:space-between;gap:8px;margin:-5px 0 10px;color:var(--pl-muted);font-size:10px}
.particle-lab-scope .particle-lab .pl-draft-bar button {font-size:10px;min-height:25px;padding:3px 5px;flex-shrink:0}
.particle-lab-scope .pl-playback-clock {display:flex;align-items:center;justify-content:space-between;color:var(--pl-secondary);font-size:10px;gap:8px;margin-bottom:9px}
.particle-lab-scope .pl-playback-clock output {font-family:var(--pl-font-mono);color:var(--pl-accent);font-size:11px}
.particle-lab-scope .pl-playback-clock small {font-family:var(--pl-font-ui);color:var(--pl-muted);font-size:9px}
.particle-lab-scope .pl-timeline-playhead {position:absolute;top:-2px;bottom:-2px;width:2px;background:var(--pl-accent);box-shadow:0 0 0 1px var(--pl-canvas);z-index:2;transform:translateX(-1px);pointer-events:none}
.particle-lab-scope .pl-live[data-finished=true] {color:var(--pl-muted)}
.particle-lab-scope .particle-lab button.pl-track-marker {
  position:absolute;z-index:3;transform:translate(-50%,-50%);width:28px;height:28px;min-height:28px;min-width:28px;
  padding:0;border:1px solid var(--track-color);border-radius:50%;background:rgba(9,12,22,.7);color:var(--track-color);
  font:600 11px var(--pl-font-mono);box-shadow:0 0 0 3px rgba(9,12,22,.3);cursor:grab;touch-action:none;user-select:none;
}
.particle-lab-scope .particle-lab button.pl-track-marker[aria-pressed=true] {outline:1px solid #fff;outline-offset:3px;background:rgba(9,12,22,.9)}
.particle-lab-scope .particle-lab button.pl-track-marker:active {cursor:grabbing}
.particle-lab-scope .particle-lab button.pl-track-marker[data-enabled=false] {opacity:.35}
@container (max-width:1080px) {
  .particle-lab-scope .pl-program-grid-wide {grid-template-columns:repeat(2,minmax(0,1fr))}
  .particle-lab-scope .pl-track-actions {padding-left:3px;padding-right:3px;gap:1px}
  .particle-lab-scope .pl-track-select small {font-size:8px}
}
@container (max-width:820px) {
  .particle-lab-scope .pl-presets {max-height:112px;align-items:center}
  .particle-lab-scope .pl-presets>.pl-library-tabs {flex:0 0 140px;min-width:140px}
  .particle-lab-scope .pl-track-list {display:flex;gap:10px;align-items:center;flex:none}
  .particle-lab-scope .pl-track-items {display:flex;gap:6px}
  .particle-lab-scope .pl-track-card {width:145px;flex:none}
  .particle-lab-scope .pl-track-add {width:140px;flex:none;margin:0}
  .particle-lab-scope .pl-track-heading,
  .particle-lab-scope .pl-track-list>.pl-control-note,
  .particle-lab-scope .pl-presets>.pl-control-note,
  .particle-lab-scope .pl-library-load-hint,
  .particle-lab-scope .pl-show-presets h3 {display:none}
  .particle-lab-scope .pl-show-presets {display:flex;flex:none;margin:0;gap:6px}
  .particle-lab-scope .pl-composer-heading {flex-wrap:wrap}
  .particle-lab-scope .pl-timeline-ruler {margin-left:78px}
  .particle-lab-scope .pl-timeline-label {width:68px;font-size:9px}
  .particle-lab-scope .pl-timeline,.particle-lab-scope .pl-program-playback {padding:10px}
}
`;
function formatInspectorNumber(value) {
  return Number.isInteger(value) ? String(value) : String(Number(value.toPrecision(6)));
}
function parseInspectorNumber(draft) {
  const text = draft.trim();
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(text)) return void 0;
  const value = Number(text);
  return Number.isFinite(value) ? value : void 0;
}
function clampInspectorNumber(value, { min: min2, max: max2, step = 0.1 }) {
  const numeric = step >= 1 ? Math.round(value) : value;
  return Math.min(max2, Math.max(min2, numeric));
}
function stepInspectorNumber(draft, value, direction, limits) {
  const current = parseInspectorNumber(draft) ?? value;
  const next2 = Number((current + (limits.step ?? 0.1) * direction).toPrecision(14));
  return clampInspectorNumber(next2, limits);
}
function editInspectorRange(value, index, next2, limits) {
  const changed = clampInspectorNumber(next2, limits);
  return index === 0 ? [changed, Math.max(changed, value[1])] : [Math.min(value[0], changed), changed];
}
function inspectorSliderBounds(min2, max2, sliderMin, sliderMax) {
  const start = Math.min(max2, Math.max(min2, sliderMin ?? min2));
  const end = Math.min(max2, Math.max(min2, sliderMax ?? max2));
  return start < end ? [start, end] : [min2, max2];
}
function clampInspectorThumb(value, min2, max2) {
  return Math.min(max2, Math.max(min2, value));
}
function editInspectorSliderRange(value, next2, activeIndex, limits) {
  if (activeIndex !== 0 && activeIndex !== 1 || !Number.isFinite(next2[activeIndex])) return [...value];
  return editInspectorRange(value, activeIndex, next2[activeIndex], limits);
}
function InspectorField({ label, note, children }) {
  const [helpOpen, setHelpOpen] = useState(false);
  const helpId = useId();
  return /* @__PURE__ */ jsxs("div", { className: "pl-inspector-field", children: [
    /* @__PURE__ */ jsxs("div", { className: "pl-inspector-field-label", children: [
      /* @__PURE__ */ jsx$1("span", { children: label }),
      note && /* @__PURE__ */ jsx$1(
        "button",
        {
          className: "pl-inspector-field-note",
          type: "button",
          "aria-label": `关于${label}`,
          "aria-expanded": helpOpen,
          "aria-controls": helpId,
          onClick: () => setHelpOpen((open) => !open),
          children: /* @__PURE__ */ jsx$1(Info, { size: 12, "aria-hidden": "true" })
        }
      )
    ] }),
    /* @__PURE__ */ jsx$1("div", { className: "pl-inspector-field-body", children }),
    note && helpOpen && /* @__PURE__ */ jsx$1("p", { id: helpId, className: "pl-inspector-field-help", children: note })
  ] });
}
function NumericInput({ label, value, min: min2, max: max2, step = 0.1, onChange }) {
  const [draft, setDraft] = useState(() => formatInspectorNumber(value));
  const draftRef = useRef(draft);
  const dirty = useRef(false);
  const composing = useRef(false);
  const focused = useRef(false);
  const setText = (next2) => {
    draftRef.current = next2;
    setDraft(next2);
  };
  useEffect(() => {
    dirty.current = false;
    setText(focused.current ? String(value) : formatInspectorNumber(value));
  }, [value, min2, max2, step]);
  const accept = (next2) => {
    dirty.current = false;
    setText(focused.current ? String(next2) : formatInspectorNumber(next2));
    if (next2 !== value) onChange(next2);
  };
  const commit = () => {
    if (!dirty.current || composing.current) {
      setText(formatInspectorNumber(value));
      return;
    }
    const parsed = parseInspectorNumber(draftRef.current);
    if (parsed === void 0) {
      dirty.current = false;
      setText(formatInspectorNumber(value));
    } else accept(clampInspectorNumber(parsed, { min: min2, max: max2, step }));
  };
  const onKeyDown = (event) => {
    const finishEditing = () => {
      const inspector = event.currentTarget.closest(".pl-inspector");
      event.currentTarget.blur();
      inspector == null ? void 0 : inspector.focus({ preventScroll: true });
    };
    if ((event.ctrlKey || event.metaKey) && ["z", "y"].includes(event.key.toLowerCase())) {
      if (dirty.current) event.stopPropagation();
      return;
    }
    if (composing.current || event.nativeEvent.isComposing || event.keyCode === 229) {
      event.stopPropagation();
      return;
    }
    if (event.key === "Enter") {
      event.preventDefault();
      event.stopPropagation();
      finishEditing();
    } else if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      dirty.current = false;
      setText(String(value));
      finishEditing();
    } else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      event.stopPropagation();
      accept(stepInspectorNumber(draftRef.current, value, event.key === "ArrowUp" ? 1 : -1, { min: min2, max: max2, step }));
    }
  };
  return /* @__PURE__ */ jsx$1(
    Input,
    {
      size: "xs",
      type: "text",
      inputMode: "decimal",
      autoComplete: "off",
      spellCheck: false,
      "aria-label": label,
      value: draft,
      title: String(value),
      "data-inspector-history": "native",
      onFocus: () => {
        focused.current = true;
        dirty.current = false;
        setText(String(value));
      },
      onChange: (event) => {
        dirty.current = true;
        setText(event.currentTarget.value);
      },
      onCompositionStart: () => {
        composing.current = true;
      },
      onCompositionEnd: (event) => {
        composing.current = false;
        if (!focused.current) {
          dirty.current = false;
          setText(formatInspectorNumber(value));
          return;
        }
        dirty.current = true;
        setText(event.currentTarget.value);
      },
      onBlur: () => {
        focused.current = false;
        commit();
      },
      onKeyDown
    }
  );
}
function SliderTrack({ thumbs }) {
  return /* @__PURE__ */ jsxs(SliderControl, { className: "pl-slider-control", children: [
    /* @__PURE__ */ jsx$1(SliderTrack$1, { className: "pl-slider-track", children: /* @__PURE__ */ jsx$1(SliderRange, { className: "pl-slider-range" }) }),
    Array.from({ length: thumbs }, (_, index) => /* @__PURE__ */ jsx$1(SliderThumb, { className: "pl-slider-thumb", index, children: /* @__PURE__ */ jsx$1(SliderHiddenInput, {}) }, index))
  ] });
}
function InspectorNumber({ label, value, min: min2, max: max2, step = 0.1, unit, sliderMin, sliderMax, note, onChange }) {
  const [start, end] = inspectorSliderBounds(min2, max2, sliderMin, sliderMax);
  return /* @__PURE__ */ jsx$1(InspectorField, { label, note, children: /* @__PURE__ */ jsxs("div", { className: "pl-inspector-number", children: [
    /* @__PURE__ */ jsxs("div", { className: "pl-inspector-number-input", children: [
      /* @__PURE__ */ jsx$1(NumericInput, { label, value, min: min2, max: max2, step, onChange }),
      unit && /* @__PURE__ */ jsx$1("span", { className: "pl-inspector-unit", children: unit })
    ] }),
    /* @__PURE__ */ jsx$1(
      SliderRoot,
      {
        className: "pl-inspector-slider",
        size: "sm",
        "aria-label": [`${label}滑杆`],
        min: start,
        max: end,
        step,
        origin: start < 0 && end > 0 ? "center" : "start",
        value: [clampInspectorThumb(value, start, end)],
        onValueChange: (details) => {
          const next2 = details.value[0];
          if (Number.isFinite(next2) && next2 !== value) onChange(clampInspectorNumber(next2, { min: min2, max: max2, step }));
        },
        children: /* @__PURE__ */ jsx$1(SliderTrack, { thumbs: 1 })
      }
    )
  ] }) });
}
function InspectorRange({ label, value, min: min2, max: max2, step = 0.1, unit, sliderMin, sliderMax, note, onChange }) {
  const [start, end] = inspectorSliderBounds(min2, max2, sliderMin, sliderMax);
  const activeThumb = useRef(null);
  const emit = (next2) => {
    if (next2[0] !== value[0] || next2[1] !== value[1]) onChange(next2);
  };
  return /* @__PURE__ */ jsx$1(InspectorField, { label, note, children: /* @__PURE__ */ jsxs("div", { className: "pl-inspector-range", children: [
    /* @__PURE__ */ jsxs("div", { className: "pl-inspector-range-inputs", children: [
      /* @__PURE__ */ jsx$1("div", { className: "pl-inspector-number-input", children: /* @__PURE__ */ jsx$1(
        NumericInput,
        {
          label: `${label}最小值`,
          value: value[0],
          min: min2,
          max: max2,
          step,
          onChange: (next2) => emit(editInspectorRange(value, 0, next2, { min: min2, max: max2, step }))
        }
      ) }),
      /* @__PURE__ */ jsx$1("span", { className: "pl-inspector-range-separator", "aria-hidden": "true", children: "–" }),
      /* @__PURE__ */ jsx$1("div", { className: "pl-inspector-number-input", children: /* @__PURE__ */ jsx$1(
        NumericInput,
        {
          label: `${label}最大值`,
          value: value[1],
          min: min2,
          max: max2,
          step,
          onChange: (next2) => emit(editInspectorRange(value, 1, next2, { min: min2, max: max2, step }))
        }
      ) }),
      unit && /* @__PURE__ */ jsx$1("span", { className: "pl-inspector-unit", children: unit })
    ] }),
    /* @__PURE__ */ jsx$1(
      SliderRoot,
      {
        className: "pl-inspector-slider",
        size: "sm",
        "aria-label": [`${label}最小值滑杆`, `${label}最大值滑杆`],
        min: start,
        max: end,
        step,
        minStepsBetweenThumbs: 0,
        value: [clampInspectorThumb(value[0], start, end), clampInspectorThumb(value[1], start, end)],
        onFocusChange: (details) => {
          activeThumb.current = details.focusedIndex;
        },
        onValueChange: (details) => emit(editInspectorSliderRange(value, details.value, activeThumb.current, { min: min2, max: max2, step })),
        children: /* @__PURE__ */ jsx$1(SliderTrack, { thumbs: 2 })
      }
    )
  ] }) });
}
function normalizeHexColor(value) {
  const hex = value.trim().replace(/^#/, "");
  if (/^[\da-f]{6}$/i.test(hex)) return `#${hex.toLowerCase()}`;
  if (/^[\da-f]{3}$/i.test(hex)) {
    return `#${hex.split("").map((channel) => channel + channel).join("").toLowerCase()}`;
  }
  return null;
}
function InspectorColor({ label, value, onChange }) {
  const [draft, setDraft] = useState(value);
  const draftRef = useRef(draft);
  const dirty = useRef(false);
  const composing = useRef(false);
  const setText = (next2) => {
    draftRef.current = next2;
    setDraft(next2);
  };
  useEffect(() => {
    dirty.current = false;
    setText(value);
  }, [value]);
  const commit = () => {
    if (!dirty.current || composing.current) return;
    const next2 = normalizeHexColor(draftRef.current);
    dirty.current = false;
    setText(next2 ?? value);
    if (next2 && next2 !== value) onChange(next2);
  };
  return /* @__PURE__ */ jsx$1(InspectorField, { label, children: /* @__PURE__ */ jsxs("div", { className: "pl-inspector-color", children: [
    /* @__PURE__ */ jsx$1(
      Input,
      {
        size: "sm",
        type: "color",
        "aria-label": `${label}拾色器`,
        value: normalizeHexColor(value) ?? "#000000",
        onChange: (event) => {
          const next2 = event.currentTarget.value.toLowerCase();
          dirty.current = false;
          setText(next2);
          if (next2 !== value) onChange(next2);
        }
      }
    ),
    /* @__PURE__ */ jsx$1(
      Input,
      {
        size: "sm",
        type: "text",
        "aria-label": `${label}色值`,
        autoComplete: "off",
        spellCheck: false,
        value: draft,
        "data-inspector-history": "native",
        onChange: (event) => {
          dirty.current = true;
          setText(event.currentTarget.value);
        },
        onCompositionStart: () => {
          composing.current = true;
        },
        onCompositionEnd: (event) => {
          composing.current = false;
          dirty.current = true;
          setText(event.currentTarget.value);
        },
        onBlur: commit,
        onKeyDown: (event) => {
          if ((event.ctrlKey || event.metaKey) && ["z", "y"].includes(event.key.toLowerCase())) {
            if (dirty.current) event.stopPropagation();
            return;
          }
          if (composing.current || event.nativeEvent.isComposing || event.keyCode === 229) {
            event.stopPropagation();
            return;
          }
          if (event.key === "Escape") {
            event.preventDefault();
            event.stopPropagation();
            dirty.current = false;
            setText(value);
            const inspector = event.currentTarget.closest(".pl-inspector");
            event.currentTarget.blur();
            inspector == null ? void 0 : inspector.focus({ preventScroll: true });
          } else if (event.key === "Enter") {
            event.preventDefault();
            event.stopPropagation();
            const inspector = event.currentTarget.closest(".pl-inspector");
            event.currentTarget.blur();
            inspector == null ? void 0 : inspector.focus({ preventScroll: true });
          }
        }
      }
    )
  ] }) });
}
const SHAPE_LABELS = {
  glow: "柔光光点",
  circle: "实心圆",
  petal: "樱花花瓣",
  snowflake: "六角雪花",
  streak: "速度线",
  star: "闪耀星芒",
  smoke: "柔软烟雾",
  confetti: "彩纸",
  ring: "光环",
  image: "自定义图片"
};
const EMITTER_LABELS = {
  screen: "全屏均匀分布",
  point: "点发射器",
  box: "矩形区域",
  line: "线段",
  ring: "圆环"
};
const EMISSION = [
  { key: "rate", label: "每秒发射", unit: "个/s", step: 1, sliderMax: 600 },
  { key: "burst", label: "启动爆发", unit: "个", step: 1, sliderMax: 1200, note: "仅在启动或重播时发射。" },
  { key: "maxParticles", label: "粒子上限", unit: "个", step: 1, sliderMax: 3e3 },
  { key: "duration", label: "发射时长", unit: "s", step: 0.1, sliderMax: 30, note: "0 = 持续发射；时长从本次重播开始计时。" },
  { key: "lifeMin", label: "最短寿命", unit: "s", step: 0.05, sliderMax: 15 },
  { key: "lifeMax", label: "最长寿命", unit: "s", step: 0.05, sliderMax: 15 }
];
const POSITION = [
  { key: "x", label: "中心 X", unit: "%", step: 0.1, sliderMin: 0, sliderMax: 100 },
  { key: "y", label: "中心 Y", unit: "%", step: 0.1, sliderMin: 0, sliderMax: 100 },
  { key: "width", label: "发射区宽度", unit: "%", step: 0.1, sliderMax: 150 },
  { key: "height", label: "发射区高度", unit: "%", step: 0.1, sliderMax: 150 },
  { key: "radius", label: "圆环半径", unit: "%", step: 0.1, sliderMax: 60 }
];
const MOTION = [
  { key: "speedMin", label: "最小速度", unit: "px/s", step: 1, sliderMax: 800 },
  { key: "speedMax", label: "最大速度", unit: "px/s", step: 1, sliderMax: 800 },
  { key: "angle", label: "发射方向", unit: "°", step: 1, note: "0° 向右，90° 向下，−90° 向上。" },
  { key: "spread", label: "角度散布", unit: "°", step: 1 },
  { key: "gravityX", label: "水平重力", unit: "px/s²", step: 1, sliderMin: -500, sliderMax: 500 },
  { key: "gravityY", label: "垂直重力", unit: "px/s²", step: 1, sliderMin: -500, sliderMax: 500 },
  { key: "wind", label: "侧向风力", step: 1, sliderMin: -500, sliderMax: 500 },
  { key: "drag", label: "空气阻力", step: 0.01, sliderMax: 3 }
];
const FORCE = [
  { key: "turbulence", label: "流场扰动", step: 1, sliderMax: 400 },
  { key: "turbulenceScale", label: "流场频率", step: 1e-4, sliderMax: 0.025, note: "较小数值产生更宽阔、平滑的流动。" },
  { key: "attraction", label: "中心引力", step: 1, sliderMin: -1e3, sliderMax: 1e3, note: "正值吸引，负值排斥。目标为发射器中心。" },
  { key: "vortex", label: "旋涡强度", step: 1, sliderMin: -1e3, sliderMax: 1e3 }
];
const APPEARANCE = [
  { key: "sizeMin", label: "最小尺寸", unit: "px", step: 0.5, sliderMax: 80 },
  { key: "sizeMax", label: "最大尺寸", unit: "px", step: 0.5, sliderMax: 80 },
  { key: "endScale", label: "结束缩放", unit: "×", step: 0.01, sliderMax: 4 },
  { key: "opacity", label: "不透明度", step: 0.01 },
  { key: "fadeIn", label: "淡入占比", step: 0.01, note: "相对于粒子的完整寿命。" },
  { key: "fadeOut", label: "淡出占比", step: 0.01 }
];
const DETAIL = [
  { key: "spin", label: "基础旋转", unit: "°/s", step: 1, sliderMin: -360, sliderMax: 360 },
  { key: "spinVariation", label: "随机旋转", unit: "°/s", step: 1, sliderMax: 360 },
  { key: "twinkle", label: "闪烁频率", unit: "Hz", step: 0.1 },
  { key: "depth", label: "纵深差异", step: 0.01, note: "为粒子叠加远近层次与速度、尺寸差异。" },
  { key: "trail", label: "运动拖尾", step: 0.01, note: "为移动粒子绘制轨迹，适合雨丝和流星。" }
];
const DRIFT_EMISSION = [
  { key: "burst", label: "循环粒子数", unit: "个", step: 1, sliderMax: 200, note: "保持固定数量；粒子越界后从区域另一侧继续漂移。" },
  { key: "maxParticles", label: "粒子上限", unit: "个", step: 1, sliderMax: 1e3 },
  { key: "duration", label: "循环时长", unit: "s", step: 0.1, sliderMax: 60, note: "0 = 持续循环；到期后不再补充越界粒子。" },
  { key: "lifeMin", label: "自然消散最短", unit: "s", step: 0.05, note: "停止循环或循环时长到期后，用最短与最长之间的随机时限收尾；循环中不会因寿命结束消失。" },
  { key: "lifeMax", label: "自然消散最长", unit: "s", step: 0.05 },
  { key: "fadeOut", label: "消散淡出占比", step: 0.01, note: "相对于停止循环后的消散时长；0 = 越界或到时消失。" }
];
const DRIFT_MOTION = [
  { key: "gravityX", label: "水平重力", unit: "系数", step: 0.01, sliderMin: -10, sliderMax: 10 },
  { key: "gravityY", label: "垂直重力", unit: "系数", step: 0.01, sliderMin: -10, sliderMax: 10, note: "负值向上。位移还会按纵深值缩小。" },
  { key: "wind", label: "基础侧风", unit: "系数", step: 0.01, sliderMin: -10, sliderMax: 10 },
  { key: "drag", label: "空气阻力", unit: "系数", step: 0.01, sliderMax: 10 },
  { key: "driftVelocityX", label: "水平初速范围", step: 0.1, note: "初次生成时在 ±此值的一半内随机。重播后重新抽取。" },
  { key: "driftVelocityY", label: "垂直初速范围", step: 0.1 }
];
const DRIFT_MASS = [
  { key: "driftMass", label: "默认质量", step: 0.01, sliderMax: 3, note: "质量越小，风力与阻力对速度的影响越明显。" },
  { key: "driftMassMin", label: "随机质量下限", step: 0.01, sliderMax: 3 },
  { key: "driftMassMax", label: "随机质量上限", step: 0.01, sliderMax: 3 },
  { key: "driftMassChance", label: "随机质量概率", step: 0.01, note: "0–1。每次初始化或越界时抽取；其余使用默认质量。" }
];
const DRIFT_WIND = [
  { key: "driftWindMin", label: "阵风强度下限", unit: "系数", step: 0.01 },
  { key: "driftWindMax", label: "阵风强度上限", unit: "系数", step: 0.01, note: "叠加于基础侧风；负值向左，正值向右。" },
  { key: "driftWindInterval", label: "阵风间隔", unit: "s", step: 0.01, sliderMax: 10 },
  { key: "driftWindDuration", label: "阵风持续", unit: "s", step: 0.01, sliderMax: 15, note: "0 = 关闭随机阵风。" },
  { key: "driftWindSmoothing", label: "阵风缓入缓出", step: 0.01 }
];
const DRIFT_WALK = [
  { key: "driftWalkChance", label: "游走触发概率", step: 0.01, note: "0–1。每个 60 Hz 模拟步独立抽取。" },
  { key: "driftWalkX", label: "水平游走幅度", step: 0.01, sliderMax: 3 },
  { key: "driftWalkY", label: "垂直游走幅度", step: 0.01, sliderMax: 3 }
];
const DRIFT_APPEARANCE = [
  { key: "driftDepthMin", label: "纵深下限", step: 0.1 },
  { key: "driftDepthMax", label: "纵深上限", step: 0.1, note: "数值越大，贴图越小、移动越慢。" },
  { key: "driftScaleMin", label: "贴图缩放下限", unit: "%", step: 1, sliderMax: 200 },
  { key: "driftScaleMax", label: "贴图缩放上限", unit: "%", step: 1, sliderMax: 200, note: "相对于图片原始尺寸，再除以纵深的平方根。" },
  { key: "driftOrientation", label: "贴图角度", unit: "°", step: 1, note: "所有粒子保持此角度，不随速度旋转。" },
  { key: "driftOpacityMin", label: "不透明度下限", step: 0.01 },
  { key: "opacity", label: "不透明度上限", step: 0.01 },
  { key: "driftFadeIn", label: "整场入场淡入", unit: "s", step: 0.1, note: "从本次播放开始计时。0 = 立即显示。" }
];
const RANGE_FIELDS = {
  lifeMin: { end: "lifeMax", label: "粒子寿命" },
  speedMin: { end: "speedMax", label: "初始速度" },
  sizeMin: { end: "sizeMax", label: "初始尺寸" },
  driftMassMin: { end: "driftMassMax", label: "随机质量" },
  driftWindMin: { end: "driftWindMax", label: "阵风强度" },
  driftDepthMin: { end: "driftDepthMax", label: "纵深范围" },
  driftScaleMin: { end: "driftScaleMax", label: "贴图缩放" },
  driftOpacityMin: { end: "opacity", label: "不透明度" }
};
function InspectorSelect({ children, ...props }) {
  return /* @__PURE__ */ jsxs(NativeSelectRoot, { className: "pl-native-select", size: "sm", children: [
    /* @__PURE__ */ jsx$1(NativeSelectField, { className: "pl-native-select-field", ...props, children }),
    /* @__PURE__ */ jsx$1(NativeSelectIndicator, { className: "pl-select-indicator", children: /* @__PURE__ */ jsx$1(ChevronDown, { size: 12, "aria-hidden": "true" }) })
  ] });
}
function InspectorGroup({ title, icon, detail, open = true, children }) {
  const id2 = useId();
  return /* @__PURE__ */ jsx$1(AccordionRoot, { className: "pl-inspector-group", collapsible: true, defaultValue: open ? [id2] : [], children: /* @__PURE__ */ jsxs(AccordionItem, { value: id2, children: [
    /* @__PURE__ */ jsx$1("h3", { children: /* @__PURE__ */ jsxs(AccordionItemTrigger, { className: "pl-inspector-group-trigger", children: [
      icon,
      /* @__PURE__ */ jsx$1("span", { children: title }),
      /* @__PURE__ */ jsx$1("i", { "aria-hidden": "true" }),
      detail && /* @__PURE__ */ jsx$1("small", { children: detail }),
      /* @__PURE__ */ jsx$1(AccordionItemIndicator, { children: /* @__PURE__ */ jsx$1(ChevronDown, { size: 12, "aria-hidden": "true" }) })
    ] }) }),
    /* @__PURE__ */ jsx$1(AccordionItemContent, { children: /* @__PURE__ */ jsx$1(AccordionItemBody, { className: "pl-inspector-group-body", children }) })
  ] }) });
}
function ParticleInspector({ track, index, revision, onChange, onTrackChange, onMotionChange }) {
  const config = track.config;
  const depthDrift = config.motion === "depth-drift";
  const imageParticles = depthDrift || config.shape === "image";
  const fieldKey = `${track.id}:${revision}`;
  const numbers = (specs) => specs.map((spec) => {
    if (specs.some((other) => {
      var _a2;
      return ((_a2 = RANGE_FIELDS[other.key]) == null ? void 0 : _a2.end) === spec.key;
    })) return null;
    const pair = RANGE_FIELDS[spec.key];
    const endSpec = pair && specs.find((other) => other.key === pair.end);
    const [min2, max2] = NUMERIC_LIMITS[spec.key];
    if (pair && endSpec) return /* @__PURE__ */ createElement(
      InspectorRange,
      {
        ...spec,
        key: `${fieldKey}:${spec.key}`,
        label: depthDrift && spec.key === "lifeMin" ? "自然消散" : pair.label,
        note: spec.note ?? endSpec.note,
        min: min2,
        max: max2,
        value: [config[spec.key], config[pair.end]],
        onChange: ([start, end]) => onChange({ [spec.key]: start, [pair.end]: end })
      }
    );
    return /* @__PURE__ */ createElement(
      InspectorNumber,
      {
        ...spec,
        key: `${fieldKey}:${spec.key}`,
        min: min2,
        max: max2,
        value: config[spec.key],
        onChange: (value) => onChange({ [spec.key]: value })
      }
    );
  });
  const region = POSITION.filter((spec) => spec.key === "x" || spec.key === "y" || (depthDrift || config.emitter === "box" || config.emitter === "line") && (spec.key === "width" || spec.key === "height") || !depthDrift && config.emitter === "ring" && spec.key === "radius");
  return /* @__PURE__ */ jsxs("aside", { className: "pl-inspector", "aria-label": "粒子参数", tabIndex: -1, children: [
    /* @__PURE__ */ jsxs("div", { className: "pl-inspector-head", children: [
      /* @__PURE__ */ jsxs("h2", { className: "pl-section-heading", children: [
        /* @__PURE__ */ jsx$1(SlidersHorizontal, { size: 12, "aria-hidden": "true" }),
        "轨道检查器",
        /* @__PURE__ */ jsx$1("span", { className: "pl-count", children: String(index).padStart(2, "0") })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "pl-inspector-track", children: [
        /* @__PURE__ */ jsx$1("span", { className: "pl-inspector-track-dot", style: { background: config.colorStart } }),
        /* @__PURE__ */ jsx$1("strong", { title: track.name, children: track.name }),
        /* @__PURE__ */ jsx$1("span", { children: track.enabled ? "已启用" : "已停用" })
      ] }),
      /* @__PURE__ */ jsx$1(InspectorField, { label: "运动模型", note: depthDrift ? "图片在矩形区域循环，远处更小、更慢。动力数值沿用 60 Hz 模拟系数。" : "通过发射器、寿命与流场制作持续效果或瞬间爆发。", children: /* @__PURE__ */ jsxs(InspectorSelect, { "aria-label": "运动模型", value: config.motion, onChange: (event) => onMotionChange(event.currentTarget.value), children: [
        /* @__PURE__ */ jsx$1("option", { value: "flow", children: "流场粒子" }),
        /* @__PURE__ */ jsx$1("option", { value: "depth-drift", children: "纵深漂移" })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs(TabsRoot, { className: "pl-inspector-tabs", defaultValue: "emission", lazyMount: true, unmountOnExit: true, children: [
      /* @__PURE__ */ jsxs(TabsList, { className: "pl-inspector-tab-list", "aria-label": "检查器分类", children: [
        /* @__PURE__ */ jsxs(TabsTrigger, { value: "emission", children: [
          /* @__PURE__ */ jsx$1(CircleDot, { size: 13, "aria-hidden": "true" }),
          "发射"
        ] }),
        /* @__PURE__ */ jsxs(TabsTrigger, { value: "appearance", children: [
          /* @__PURE__ */ jsx$1(Palette, { size: 13, "aria-hidden": "true" }),
          "外观"
        ] }),
        /* @__PURE__ */ jsxs(TabsTrigger, { value: "motion", children: [
          /* @__PURE__ */ jsx$1(MoveUpRight, { size: 13, "aria-hidden": "true" }),
          "运动"
        ] }),
        /* @__PURE__ */ jsxs(TabsTrigger, { value: "forces", children: [
          /* @__PURE__ */ jsx$1(Wind, { size: 13, "aria-hidden": "true" }),
          "力场"
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "pl-inspector-scroll", children: [
        /* @__PURE__ */ jsxs(TabsContent, { value: "emission", className: "pl-inspector-page", children: [
          /* @__PURE__ */ jsxs(InspectorGroup, { title: "轨道编排", icon: /* @__PURE__ */ jsx$1(Clock3, { size: 12 }), detail: `${track.plays} 发`, children: [
            /* @__PURE__ */ jsx$1(InspectorField, { label: "轨道名称", children: /* @__PURE__ */ jsx$1(Input, { "aria-label": "轨道名称", size: "sm", value: track.name, maxLength: 64, onChange: (event) => onTrackChange({ name: event.currentTarget.value }) }) }),
            /* @__PURE__ */ jsx$1(InspectorNumber, { label: "起始延迟", unit: "s", value: track.delay, min: 0, max: 600, sliderMax: 30, onChange: (delay2) => onTrackChange({ delay: delay2 }) }, `${fieldKey}:delay`),
            /* @__PURE__ */ jsx$1(InspectorNumber, { label: "发射次数", unit: "发", value: track.plays, min: 1, max: 64, step: 1, sliderMax: 16, note: "次数包含第一发。每一发使用此轨道的点位与粒子配置。", onChange: (plays) => onTrackChange({ plays }) }, `${fieldKey}:plays`),
            track.plays > 1 && /* @__PURE__ */ jsx$1(InspectorNumber, { label: "发射间隔", unit: "s", value: track.interval, min: 0.05, max: 60, step: 0.05, sliderMax: 10, note: "从每次启动计时，多个点位可使用多条轨道错开发射。", onChange: (interval) => onTrackChange({ interval }) }, `${fieldKey}:interval`),
            numbers([{ key: "duration", label: "单次时长", unit: "s", step: 0.1, sliderMax: 30, note: "只限制发射，已有粒子自然消散。0 = 持续；连续效果重复播放时需设置有限时长。" }])
          ] }),
          /* @__PURE__ */ jsx$1(InspectorGroup, { title: depthDrift ? "循环与退场" : "数量与寿命", icon: /* @__PURE__ */ jsx$1(Sparkles, { size: 12 }), children: numbers((depthDrift ? DRIFT_EMISSION : EMISSION).filter((spec) => spec.key !== "duration")) }),
          /* @__PURE__ */ jsxs(InspectorGroup, { title: depthDrift ? "循环区域" : "发射区域", icon: /* @__PURE__ */ jsx$1(CircleDot, { size: 12 }), children: [
            !depthDrift && /* @__PURE__ */ jsx$1(InspectorField, { label: "区域形状", children: /* @__PURE__ */ jsx$1(InspectorSelect, { "aria-label": "发射器形状", value: config.emitter, onChange: (event) => onChange({ emitter: event.currentTarget.value }), children: EMITTERS.map((value) => /* @__PURE__ */ jsx$1("option", { value, children: EMITTER_LABELS[value] }, value)) }) }),
            numbers(region),
            /* @__PURE__ */ jsx$1("p", { className: "pl-inspector-hint", children: depthDrift ? "越界后从对侧进入。点击画布调整中心。" : config.emitter === "screen" ? "铺满全屏，中心用于引力与旋涡。" : config.emitter === "ring" ? "半径以画面高度为基准。点击画布定位。" : config.emitter === "line" ? "宽高共同决定两端；高度为 0 时水平。" : "以画面百分比定位。点击画布调整中心。" })
          ] }),
          /* @__PURE__ */ jsxs(InspectorGroup, { title: "模拟设置", icon: /* @__PURE__ */ jsx$1(SlidersHorizontal, { size: 12 }), open: false, children: [
            numbers([{ key: "seed", label: "随机种子", step: 1, sliderMax: 9999, note: "相同种子可复现粒子轨迹，修改后重播。" }]),
            !depthDrift && numbers([{ key: "prewarm", label: "启动预热", unit: "s", step: 0.1, note: "启动时预先模拟，避免持续效果从空画面开始。" }])
          ] })
        ] }),
        /* @__PURE__ */ jsxs(TabsContent, { value: "appearance", className: "pl-inspector-page", children: [
          /* @__PURE__ */ jsxs(InspectorGroup, { title: depthDrift ? "贴图与纵深" : "形状与尺寸", icon: /* @__PURE__ */ jsx$1(Layers, { size: 12 }), children: [
            !depthDrift && /* @__PURE__ */ jsx$1(InspectorField, { label: "粒子形状", children: /* @__PURE__ */ jsx$1(InspectorSelect, { "aria-label": "粒子形状", value: config.shape, onChange: (event) => onChange({ shape: event.currentTarget.value }), children: SHAPES.map((value) => /* @__PURE__ */ jsx$1("option", { value, children: SHAPE_LABELS[value] }, value)) }) }),
            numbers(depthDrift ? DRIFT_APPEARANCE.filter((spec) => !["driftOpacityMin", "opacity", "driftFadeIn"].includes(spec.key)) : APPEARANCE.filter((spec) => ["sizeMin", "sizeMax", "endScale"].includes(spec.key))),
            imageParticles && /* @__PURE__ */ jsx$1(InspectorField, { label: "图片资源", note: "内置孔明灯：builtin:kongming-lantern。也可填写项目资源 URI，建议使用透明 PNG。", children: /* @__PURE__ */ jsx$1(Input, { "aria-label": "图片资源 URI", size: "sm", type: "text", value: config.texture, title: config.texture, placeholder: "图片资源 URI", onChange: (event) => onChange({ texture: event.currentTarget.value }) }) })
          ] }),
          /* @__PURE__ */ jsxs(InspectorGroup, { title: "颜色与透明度", icon: /* @__PURE__ */ jsx$1(Palette, { size: 12 }), children: [
            imageParticles ? /* @__PURE__ */ jsx$1("p", { className: "pl-inspector-hint", children: "保留图片原色，通过透明度和混合模式调整。" }) : /* @__PURE__ */ jsxs(Fragment, { children: [
              /* @__PURE__ */ jsx$1(InspectorColor, { label: "初始颜色", value: config.colorStart, onChange: (colorStart) => onChange({ colorStart }) }, `${fieldKey}:start`),
              /* @__PURE__ */ jsx$1(InspectorColor, { label: "结束颜色", value: config.colorEnd, onChange: (colorEnd) => onChange({ colorEnd }) }, `${fieldKey}:end`),
              /* @__PURE__ */ jsx$1("div", { className: "pl-inspector-gradient", role: "img", "aria-label": "粒子生命周期颜色渐变", style: { background: `linear-gradient(90deg, ${config.colorStart}, ${config.colorEnd})` } })
            ] }),
            /* @__PURE__ */ jsx$1(InspectorField, { label: "混合模式", children: /* @__PURE__ */ jsxs(InspectorSelect, { "aria-label": "混合模式", value: config.blend, onChange: (event) => onChange({ blend: event.currentTarget.value }), children: [
              /* @__PURE__ */ jsx$1("option", { value: "source-over", children: "正常 · Normal" }),
              /* @__PURE__ */ jsx$1("option", { value: "lighter", children: "加亮 · Add" }),
              /* @__PURE__ */ jsx$1("option", { value: "screen", children: "滤色 · Screen" })
            ] }) }),
            numbers(depthDrift ? DRIFT_APPEARANCE.filter((spec) => ["driftOpacityMin", "opacity", "driftFadeIn"].includes(spec.key)) : APPEARANCE.filter((spec) => ["opacity", "fadeIn", "fadeOut"].includes(spec.key)))
          ] }),
          !depthDrift && /* @__PURE__ */ jsx$1(InspectorGroup, { title: "闪烁与拖尾", icon: /* @__PURE__ */ jsx$1(Sparkles, { size: 12 }), children: numbers(DETAIL.filter((spec) => ["twinkle", "depth", "trail"].includes(spec.key))) })
        ] }),
        /* @__PURE__ */ jsxs(TabsContent, { value: "motion", className: "pl-inspector-page", children: [
          /* @__PURE__ */ jsx$1(InspectorGroup, { title: depthDrift ? "初始速度" : "速度与方向", icon: /* @__PURE__ */ jsx$1(MoveUpRight, { size: 12 }), children: numbers(depthDrift ? DRIFT_MOTION.filter((spec) => spec.key.startsWith("driftVelocity")) : MOTION.filter((spec) => ["speedMin", "speedMax", "angle", "spread"].includes(spec.key))) }),
          depthDrift ? /* @__PURE__ */ jsx$1(InspectorGroup, { title: "粒子质量", icon: /* @__PURE__ */ jsx$1(Layers, { size: 12 }), children: numbers(DRIFT_MASS) }) : /* @__PURE__ */ jsx$1(InspectorGroup, { title: "粒子旋转", icon: /* @__PURE__ */ jsx$1(SlidersHorizontal, { size: 12 }), children: numbers(DETAIL.filter((spec) => ["spin", "spinVariation"].includes(spec.key))) }),
          /* @__PURE__ */ jsxs("p", { className: "pl-inspector-hint", children: [
            "初速",
            depthDrift ? "、质量" : "与旋转",
            "由新粒子采用；点击「重播」立即查看。"
          ] })
        ] }),
        /* @__PURE__ */ jsxs(TabsContent, { value: "forces", className: "pl-inspector-page", children: [
          /* @__PURE__ */ jsx$1(InspectorGroup, { title: "风与重力", icon: /* @__PURE__ */ jsx$1(Wind, { size: 12 }), detail: depthDrift ? "60 Hz" : void 0, children: numbers((depthDrift ? DRIFT_MOTION : MOTION).filter((spec) => ["gravityX", "gravityY", "wind", "drag"].includes(spec.key))) }),
          depthDrift ? /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsx$1(InspectorGroup, { title: "随机阵风", icon: /* @__PURE__ */ jsx$1(Wind, { size: 12 }), children: numbers(DRIFT_WIND) }),
            /* @__PURE__ */ jsx$1(InspectorGroup, { title: "随机游走", icon: /* @__PURE__ */ jsx$1(MoveUpRight, { size: 12 }), children: numbers(DRIFT_WALK) })
          ] }) : /* @__PURE__ */ jsx$1(InspectorGroup, { title: "流场与旋涡", icon: /* @__PURE__ */ jsx$1(SlidersHorizontal, { size: 12 }), children: numbers(FORCE) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "pl-inspector-foot", children: [
      /* @__PURE__ */ jsx$1("span", { className: "pl-inspector-live-dot" }),
      "仅编辑当前轨道",
      /* @__PURE__ */ jsx$1("span", { children: "Enter 确认 · Esc 取消" })
    ] })
  ] });
}
const PARTICLE_INSPECTOR_STYLES = `
.particle-lab-scope .pl-inspector {
  display:flex; flex-direction:column; overflow:hidden; min-width:0;min-height:0;outline:none;
  background:var(--pl-panel);border-left:1px solid var(--pl-line);
}
.particle-lab-scope .pl-inspector-head {
  position:static; flex-shrink:0; padding:13px 12px 8px;
  background:var(--pl-panel); backdrop-filter:none;border-bottom:1px solid var(--pl-line);
}
.particle-lab-scope .pl-inspector-head .pl-section-heading {
  display:flex; align-items:center; gap:6px; margin:0 0 10px; font-size:10px;
}
.particle-lab-scope .pl-inspector-head .pl-count {margin-left:auto}
.particle-lab-scope .pl-inspector-track {display:flex;align-items:center;gap:7px;margin-bottom:8px;min-width:0}
.particle-lab-scope .pl-inspector-track strong {font-size:12px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.particle-lab-scope .pl-inspector-track>span:last-child {margin-left:auto;flex-shrink:0;font-size:9px;color:var(--pl-muted)}
.particle-lab-scope .pl-inspector-track-dot {width:7px;height:7px;border-radius:50%;flex-shrink:0;box-shadow:0 0 0 2px var(--pl-line)}
.particle-lab-scope .pl-inspector-tabs {display:flex;flex-direction:column;flex:1;min-height:0;min-width:0;gap:0}
.particle-lab-scope .pl-inspector-tab-list {display:grid;grid-template-columns:repeat(4,minmax(0,1fr));flex-shrink:0;gap:0;border-bottom:1px solid var(--pl-line);padding:0 6px;background:var(--pl-panel)}
.particle-lab-scope .particle-lab .pl-inspector-tab-list button {
  display:flex;justify-content:center;align-items:center;gap:5px;min-width:0;min-height:34px;height:34px;
  padding:0 5px;border:0;border-bottom:2px solid transparent;border-radius:0;background:transparent;
  font-size:11px;font-weight:500;color:var(--pl-muted);box-shadow:none;
}
.particle-lab-scope .particle-lab .pl-inspector-tab-list button::before {display:none}
.particle-lab-scope .particle-lab .pl-inspector-tab-list button[data-selected] {background:var(--pl-accent-soft);color:var(--pl-accent);border-bottom-color:var(--pl-accent)}
.particle-lab-scope .particle-lab .pl-inspector-tab-list button:hover {background:var(--pl-hover);color:var(--pl-text)}
.particle-lab-scope .pl-inspector-scroll {flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;scrollbar-gutter:stable;overscroll-behavior:contain}
.particle-lab-scope .pl-inspector-page {padding:10px 6px 16px;outline-offset:-2px;animation:none}
.particle-lab-scope .pl-inspector-page[hidden] {display:none}
.particle-lab-scope .pl-inspector-group {border:0;margin:0 0 12px;min-width:0}
.particle-lab-scope .pl-inspector-group>[data-part=item] {border:0}
.particle-lab-scope .pl-inspector-group h3 {margin:0;font:inherit}
.particle-lab-scope .particle-lab .pl-inspector-group-trigger {
  display:flex;align-items:center;justify-content:flex-start;gap:6px;width:100%;min-height:28px;
  padding:4px 8px;border:0;border-radius:4px;background:transparent;color:var(--pl-secondary);
  font-size:11px;font-weight:600;text-align:left;
}
.particle-lab-scope .particle-lab .pl-inspector-group-trigger:hover {background:var(--pl-hover)}
.particle-lab-scope .pl-inspector-group-trigger>svg {color:var(--pl-muted);flex-shrink:0}
.particle-lab-scope .pl-inspector-group-trigger>i {height:1px;flex:1;background:var(--pl-line)}
.particle-lab-scope .pl-inspector-group-trigger small {font-size:9px;font-weight:400;color:var(--pl-muted)}
.particle-lab-scope .pl-inspector-group-trigger [data-part=item-indicator] {color:var(--pl-muted)}
.particle-lab-scope .pl-inspector-group-body {display:flex;flex-direction:column;gap:2px;padding:5px 0 0}
.particle-lab-scope .pl-inspector-field {display:grid;grid-template-columns:64px minmax(0,1fr);align-items:center;gap:4px 10px;min-width:0;min-height:36px;padding:4px 8px;border-radius:4px}
.particle-lab-scope .pl-inspector-field:hover {background:color-mix(in srgb,var(--pl-hover) 55%,transparent)}
.particle-lab-scope .pl-inspector-field-label {display:flex;align-items:center;gap:3px;flex:0 0 64px;min-width:0;font-size:11px;line-height:16px;color:var(--pl-secondary);font-weight:500}
.particle-lab-scope .pl-inspector-field-label>span:first-child {min-width:0;overflow-wrap:anywhere}
.particle-lab-scope .particle-lab button.pl-inspector-field-note {display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;width:14px;min-width:14px;height:18px;min-height:18px;padding:0;border:0;background:transparent;color:var(--pl-muted);border-radius:3px;outline-offset:2px}
.particle-lab-scope .particle-lab button.pl-inspector-field-note:hover,
.particle-lab-scope .particle-lab button.pl-inspector-field-note[aria-expanded=true] {color:var(--pl-accent);background:var(--pl-accent-soft)}
.particle-lab-scope .pl-inspector-field-note:focus-visible {outline:2px solid var(--pl-accent);color:var(--pl-accent)}
.particle-lab-scope .pl-inspector-field-help {grid-column:1/-1;padding:6px 8px;margin:2px 0 4px;background:var(--pl-canvas);border-left:2px solid var(--pl-accent);border-radius:0 3px 3px 0;font-size:10px;line-height:1.6;color:var(--pl-secondary);overflow-wrap:anywhere}
.particle-lab-scope .pl-inspector-field-body {flex:1;min-width:0}
.particle-lab-scope .pl-inspector-number {display:flex;align-items:center;gap:8px;min-width:0}
.particle-lab-scope .pl-inspector-number-input {display:flex;align-items:center;gap:3px;min-width:0;flex:0 1 82px;background:var(--pl-canvas);border:1px solid var(--pl-line);border-radius:4px;padding:0 5px}
.particle-lab-scope .pl-inspector-number-input:focus-within {border-color:var(--pl-accent);box-shadow:0 0 0 1px var(--pl-accent-soft)}
.particle-lab-scope .pl-inspector-number:focus-within>.pl-inspector-number-input {flex:1}
.particle-lab-scope .pl-inspector-number:has(input:focus)>.pl-inspector-slider {display:none}
.particle-lab-scope .particle-lab .pl-inspector-field-body input,
.particle-lab-scope .particle-lab .pl-inspector-field-body .pl-native-select-field {
  height:28px;min-height:28px;width:100%;min-width:0;border-radius:4px;padding:3px 7px;font-size:11px;
  background:var(--pl-canvas);color:var(--pl-text);border:1px solid var(--pl-line);line-height:20px;
}
.particle-lab-scope .particle-lab .pl-inspector-field-body .pl-native-select-field {padding-right:22px;text-overflow:ellipsis}
.particle-lab-scope .particle-lab .pl-inspector-number-input input {
  flex:1;height:26px;min-height:26px;width:0;min-width:25px;padding:0;border:0;background:transparent;box-shadow:none;
  font:11px var(--pl-font-mono);text-align:right;outline:none;
}
.particle-lab-scope .pl-inspector-unit {font:9px var(--pl-font-mono);color:var(--pl-muted);white-space:nowrap;flex-shrink:0}
.particle-lab-scope .pl-inspector-slider {flex:1;min-width:24px;width:auto;padding:0 5px}
.particle-lab-scope .pl-inspector-slider .pl-slider-control {height:26px;min-height:26px}
.particle-lab-scope .pl-inspector-slider .pl-slider-track {height:3px;background:var(--pl-line-strong)}
.particle-lab-scope .pl-inspector-slider .pl-slider-thumb {width:10px;height:10px;border-width:2px;box-shadow:none}
.particle-lab-scope .pl-inspector-range {min-width:0}
.particle-lab-scope .pl-inspector-range-inputs {display:flex;align-items:center;gap:4px;min-width:0}
.particle-lab-scope .pl-inspector-range-inputs .pl-inspector-number-input {flex:1;min-width:0}
.particle-lab-scope .pl-inspector-range-separator {font-size:10px;color:var(--pl-muted)}
.particle-lab-scope .pl-inspector-range .pl-inspector-slider {width:100%;padding:0 5px}
.particle-lab-scope .pl-inspector-range .pl-slider-control {height:20px;min-height:20px}
.particle-lab-scope .pl-inspector-color {display:flex;align-items:center;gap:7px;min-width:0}
.particle-lab-scope .particle-lab .pl-inspector-color input[type=color] {flex:none;width:27px;height:27px;min-height:27px;padding:3px;border-radius:4px;cursor:pointer}
.particle-lab-scope .pl-inspector-color input[type=color]::-webkit-color-swatch-wrapper {padding:0}
.particle-lab-scope .pl-inspector-color input[type=color]::-webkit-color-swatch {border:0;border-radius:2px}
.particle-lab-scope .particle-lab .pl-inspector-color input[type=text] {font:11px var(--pl-font-mono);text-transform:uppercase}
.particle-lab-scope .pl-inspector-gradient {height:5px;margin:2px 8px 8px 82px;border-radius:3px}
.particle-lab-scope .pl-inspector-hint {margin:4px 8px;font-size:10px;color:var(--pl-muted);line-height:1.6}
.particle-lab-scope .pl-inspector-head .pl-inspector-field {padding:2px 0;gap:10px}
.particle-lab-scope .pl-inspector-head .pl-inspector-field-label {flex-basis:64px}
.particle-lab-scope .pl-inspector-foot {flex-shrink:0;display:flex;align-items:center;gap:5px;min-height:29px;padding:6px 10px;border-top:1px solid var(--pl-line);font-size:9px;line-height:14px;color:var(--pl-muted)}
.particle-lab-scope .pl-inspector-foot>span:last-child {margin-left:auto;font-size:8px}
.particle-lab-scope .pl-inspector-live-dot {width:4px;height:4px;background:var(--pl-accent);border-radius:50%;flex:none}
@container (max-width:1080px) {
  .particle-lab-scope .pl-inspector-number {gap:5px}
  .particle-lab-scope .pl-inspector-number-input {flex-basis:72px;padding:0 4px}
  .particle-lab-scope .pl-inspector-field {grid-template-columns:60px minmax(0,1fr);gap:4px 7px;padding:4px 5px}
  .particle-lab-scope .pl-inspector-field-label {flex-basis:60px;font-size:10.5px}
  .particle-lab-scope .pl-inspector-gradient {margin-left:72px;margin-right:5px}
  .particle-lab-scope .pl-inspector-foot {flex-wrap:wrap;gap:3px}
  .particle-lab-scope .pl-inspector-foot>span:last-child {font-size:8px}
}
@container (max-width:580px) {
  .particle-lab-scope .pl-inspector {overflow:visible;flex-shrink:0;min-height:480px;border-left:0;border-top:1px solid var(--pl-line)}
  .particle-lab-scope .pl-inspector-tabs {flex:none}
  .particle-lab-scope .pl-inspector-scroll {overflow:visible;scrollbar-gutter:auto}
  .particle-lab-scope .pl-inspector-field {grid-template-columns:78px minmax(0,1fr)}
  .particle-lab-scope .pl-inspector-field-label {flex-basis:78px;font-size:11px}
  .particle-lab-scope .pl-inspector-gradient {margin-left:90px}
  .particle-lab-scope .pl-inspector-number-input {flex-basis:90px}
  .particle-lab-scope .pl-inspector-page {padding:10px 12px 16px}
  .particle-lab-scope .pl-inspector-foot {margin-top:auto}
}
`;
function documentSignature(document2) {
  return JSON.stringify([document2.program, document2.presetName]);
}
function cloneDocument(document2) {
  return { ...document2, program: { ...document2.program, tracks: document2.program.tracks.map((track) => ({ ...track, config: { ...track.config } })) } };
}
class LabHistory {
  constructor(initial) {
    this.past = [];
    this.future = [];
    this.editedAt = 0;
    this.current = cloneDocument(initial);
  }
  get canUndo() {
    return this.past.length > 0;
  }
  get canRedo() {
    return this.future.length > 0;
  }
  seal() {
    this.groupKey = void 0;
  }
  commit(next2, groupKey, now = Date.now()) {
    if (JSON.stringify(next2) === JSON.stringify(this.current)) return false;
    if (!groupKey || groupKey !== this.groupKey || now - this.editedAt > 800) {
      this.past.push(cloneDocument(this.current));
      if (this.past.length > 50) this.past.shift();
    }
    this.current = cloneDocument(next2);
    this.future = [];
    this.groupKey = groupKey;
    this.editedAt = now;
    return true;
  }
  /** Selection and successful-save normalization do not create their own edit step. */
  revise(next2) {
    this.current = cloneDocument(next2);
    this.seal();
  }
  acceptSaved(next2) {
    const anchor = (document2) => document2.documentId === next2.documentId ? { ...document2, selectedId: next2.selectedId } : document2;
    this.past = this.past.map(anchor);
    this.future = this.future.map(anchor);
    this.revise(next2);
  }
  undo() {
    const previous = this.past.pop();
    if (!previous) return false;
    this.future.push(this.current);
    this.current = previous;
    this.seal();
    return true;
  }
  redo() {
    const next2 = this.future.pop();
    if (!next2) return false;
    this.past.push(this.current);
    this.current = next2;
    this.seal();
    return true;
  }
}
const drafts = /* @__PURE__ */ new WeakMap();
const MAX_SESSION_DRAFTS = 8;
const SESSION_STORE = Symbol.for("avg.ink.zenly.ext-233b1e.particle-lab-drafts.v1");
function draftStore(scope) {
  if (!scope.surface) return drafts;
  const surface = scope.surface;
  const existing = surface[SESSION_STORE];
  if (existing instanceof WeakMap) return existing;
  const store = /* @__PURE__ */ new WeakMap();
  try {
    Object.defineProperty(surface, SESSION_STORE, { value: store, configurable: true, enumerable: false });
    return store;
  } catch {
    return drafts;
  }
}
function labDraftScope(ctx, surface) {
  var _a2, _b2;
  try {
    const host = (_a2 = ctx.getHost) == null ? void 0 : _a2.call(ctx);
    const application = host == null ? void 0 : host.application;
    if (application && typeof application === "object") {
      const config = (_b2 = application.getConfig) == null ? void 0 : _b2.call(application);
      if (surface && (config == null ? void 0 : config.variable_session_namespace) === "studio-extension-preview" && typeof config.gameId === "string" && /^ext-preview-[a-f0-9]{64}$/i.test(config.gameId)) {
        return { owner: surface, key: config.gameId, surface };
      }
      return { owner: application, key: "particle-lab", surface };
    }
  } catch {
  }
  return { owner: ctx.asset ?? ctx.settings ?? ctx, key: "particle-lab", surface };
}
function readLabDraft(scope) {
  var _a2;
  const value = (_a2 = draftStore(scope).get(scope.owner)) == null ? void 0 : _a2.get(scope.key);
  return value && typeof value.documentId === "string" ? cloneDocument(value) : void 0;
}
function writeLabDraft(scope, value) {
  const store = draftStore(scope);
  let bucket = store.get(scope.owner);
  if (!bucket) {
    bucket = /* @__PURE__ */ new Map();
    store.set(scope.owner, bucket);
  }
  bucket.delete(scope.key);
  bucket.set(scope.key, cloneDocument(value));
  if (bucket.size > MAX_SESSION_DRAFTS) bucket.delete(bucket.keys().next().value);
}
function previewProgramFor(program, solo) {
  return solo ? { ...program, loop: "count", rounds: 1, tracks: program.tracks.map((track) => ({ ...track, enabled: track.id === solo })) } : program;
}
function useLabDocument(initial, scope) {
  const source = useRef();
  if (!source.current || source.current.scope.owner !== scope.owner || source.current.scope.key !== scope.key) {
    const draft = readLabDraft(scope);
    source.current = { scope, history: new LabHistory(draft ?? initial()), recovered: !!draft };
  }
  const [, render] = useState(0);
  const { history, recovered } = source.current;
  const publish = () => {
    writeLabDraft(scope, history.current);
    render((value) => value + 1);
  };
  return {
    document: history.current,
    recovered,
    canUndo: history.canUndo,
    canRedo: history.canRedo,
    edit(update, groupKey) {
      if (history.commit(update(history.current), groupKey)) publish();
    },
    revise(update) {
      history.revise(update(history.current));
      publish();
    },
    acceptSaved(update) {
      history.acceptSaved(update(history.current));
      publish();
    },
    undo() {
      if (history.undo()) publish();
    },
    redo() {
      if (history.redo()) publish();
    },
    seal: () => history.seal()
  };
}
const LIBRARY_KEY = "particles.presetLibrary";
const MAX_CUSTOM_PRESETS = 64;
const EMPTY_LIBRARY = '{"version":2,"presets":[]}';
function cloneProgram(program) {
  return parseProgramJSON(JSON.stringify(program));
}
function canonical(value) {
  return value.trim().normalize("NFC").toLocaleLowerCase();
}
function readLibrary(value) {
  if (value === void 0 || value === null || value === "") return { version: 2, presets: [] };
  if (typeof value !== "string" || value.length > 8 * 1024 * 1024) throw new Error("预设库格式错误或数据过大，请先导出备份后修复项目设置。");
  let raw;
  try {
    raw = JSON.parse(value);
  } catch {
    throw new Error("项目预设库不是有效 JSON，未覆盖原数据。");
  }
  if (!isRecord(raw) || raw.version !== 2 || !Array.isArray(raw.presets) || raw.presets.length > MAX_CUSTOM_PRESETS) throw new Error("不支持的预设库格式，未覆盖原数据。");
  const ids = /* @__PURE__ */ new Set();
  const names = /* @__PURE__ */ new Set();
  const presets = raw.presets.map((item) => {
    if (!isRecord(item) || typeof item.id !== "string" || !/^[a-zA-Z0-9_-]{1,100}$/.test(item.id) || typeof item.name !== "string") throw new Error("预设库含无效的名称或 ID，未覆盖原数据。");
    if (!isRecord(item.program)) throw new Error("预设库含无效的粒子编排，未覆盖原数据。");
    const name = presetName(item.name);
    if (ids.has(item.id) || names.has(canonical(name))) throw new Error("预设库含重复的 ID 或名称，未覆盖原数据。");
    ids.add(item.id);
    names.add(canonical(name));
    return { id: item.id, name, program: parseProgramJSON(JSON.stringify(item.program)) };
  });
  return { version: 2, presets };
}
function serializeLibrary(library) {
  return JSON.stringify(library);
}
function presetName(value) {
  const name = String(value ?? "").trim();
  if (!name || name.length > 64) throw new Error("预设名称须为 1～64 个字符。");
  return name;
}
function uniquePresetName(library, base) {
  const seed = base.trim().slice(0, 55) || "自定义预设";
  let name = seed;
  let suffix = 2;
  while (library.presets.some((preset2) => canonical(preset2.name) === canonical(name))) name = `${seed} ${suffix++}`;
  return name;
}
function newPresetId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return `custom-${crypto.randomUUID()}`;
  return `custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}
function saveCustomPreset(library, id2, name, program, create = false) {
  const cleanName = presetName(name);
  if (!/^[a-zA-Z0-9_-]{1,100}$/.test(id2)) throw new Error("预设 ID 无效。");
  const exists = library.presets.some((preset2) => preset2.id === id2);
  if (create && exists) throw new Error("预设 ID 已存在，请重新另存。");
  if (!create && !exists) throw new Error("该预设已被删除，请另存为新预设。");
  if (library.presets.some((preset2) => preset2.id !== id2 && canonical(preset2.name) === canonical(cleanName))) throw new Error("已有同名预设，请使用不同名称。");
  if (!exists && library.presets.length >= MAX_CUSTOM_PRESETS) throw new Error(`最多保存 ${MAX_CUSTOM_PRESETS} 个自定义预设。`);
  const entry = { id: id2, name: cleanName, program: cloneProgram(program) };
  return { version: 2, presets: exists ? library.presets.map((preset2) => preset2.id === id2 ? entry : { ...preset2, program: cloneProgram(preset2.program) }) : [...library.presets.map((preset2) => ({ ...preset2, program: cloneProgram(preset2.program) })), entry] };
}
function deleteCustomPreset(library, id2) {
  return { version: 2, presets: library.presets.filter((preset2) => preset2.id !== id2) };
}
function resolveCustomPreset(library, reference) {
  const query = String(reference ?? "").trim();
  if (query) {
    const preset2 = library.presets.find((item) => item.id === query) ?? library.presets.find((item) => canonical(item.name) === canonical(query));
    if (!preset2) throw new Error(`找不到自定义预设「${query}」，请在粒子实验室检查名称或 ID。`);
    return { ...preset2, program: cloneProgram(preset2.program) };
  }
  throw new Error("请填写自定义预设名称或 ID，或直接提供配置 JSON。");
}
function LabSelect({ className, children, ...props }) {
  return /* @__PURE__ */ jsxs(NativeSelectRoot, { size: "sm", className: ["pl-native-select", className].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ jsx$1(NativeSelectField, { className: "pl-native-select-field", ...props, children }),
    /* @__PURE__ */ jsx$1(NativeSelectIndicator, { className: "pl-select-indicator", children: /* @__PURE__ */ jsx$1(ChevronDown, { size: 14, "aria-hidden": "true" }) })
  ] });
}
const ParticleLab = (props) => /* @__PURE__ */ jsx$1(ParticleLabProvider, { children: /* @__PURE__ */ jsx$1(ParticleLabContent, { ...props }) });
const ParticleLabContent = ({ onClose }) => {
  var _a2, _b2, _c2, _d2, _e2;
  const ctx = useExtensionContext();
  const [libraryValue] = ctx.settings.useValue(LIBRARY_KEY);
  const libraryState = useMemo(() => {
    try {
      return { library: readLibrary(libraryValue), error: "" };
    } catch (error) {
      return { library: void 0, error: error instanceof Error ? error.message : String(error) };
    }
  }, [libraryValue]);
  const draftScope = labDraftScope(ctx, typeof document === "undefined" ? void 0 : document);
  const initialDocument = () => {
    var _a3;
    const program2 = createProgram(getPreset("vortex"));
    const compositionTitle2 = ((_a3 = PRESETS.find((item) => item.id === "vortex")) == null ? void 0 : _a3.label) ?? "粒子演出";
    const baseName = `${compositionTitle2} 自定义`;
    const presetName22 = libraryState.library ? uniquePresetName(libraryState.library, baseName) : baseName;
    return { documentId: newPresetId(), program: program2, selectedTrackId: program2.tracks[0].id, selectedId: null, presetName: presetName22, compositionTitle: compositionTitle2, cleanSignature: documentSignature({ program: program2, presetName: presetName22 }) };
  };
  const editor = useLabDocument(initialDocument, draftScope);
  const { program, selectedTrackId, selectedId, presetName: presetName2, compositionTitle } = editor.document;
  const setSelectedTrackId = (id2) => {
    if (id2 !== selectedTrackId) editor.revise((previous) => ({ ...previous, selectedTrackId: id2 }));
  };
  const [soloTrackId, setSoloTrackId] = useState(null);
  const [presetSource, setPresetSource] = useState("tracks");
  const [trackSource, setTrackSource] = useState("builtin:fireworks");
  const [deletePending, setDeletePending] = useState(false);
  const [revision, setRevision] = useState(1);
  const [paused, setPaused] = useState(false);
  const [stats, setStats] = useState({ particles: 0, emitters: 1, fps: 0, capped: false, playback: [] });
  const [category, setCategory] = useState("全部");
  const [background, setBackground] = useState("night");
  const [grid, setGrid] = useState(true);
  const [marker, setMarker] = useState(true);
  const [timeScale, setTimeScale] = useState(1);
  const [status, setStatus] = useState(editor.recovered ? "已恢复本会话草稿。轨道与未保存的编辑均已保留。" : "独立预览已就绪。编辑会保留为本会话草稿。");
  const [statusError, setStatusError] = useState(false);
  const [renderError, setRenderError] = useState("");
  const [jsonOpen, setJsonOpen] = useState(false);
  const [jsonText, setJsonText] = useState("");
  const [jsonFeedback, setJsonFeedback] = useState("");
  const [jsonError, setJsonError] = useState(false);
  const canvasRef = useRef(null);
  const rendererRef = useRef(null);
  const jsonRef = useRef(null);
  const jsonTriggerRef = useRef(null);
  const presetIdRef = useRef(null);
  const presetNameInputId = useId();
  const presetIdInputId = useId();
  const selectedTrack = program.tracks.find((track) => track.id === selectedTrackId) ?? program.tracks[0];
  const config = selectedTrack.config;
  const programErrors = useMemo(() => validateProgram(program), [program]);
  const previewProgram = useMemo(() => previewProgramFor(program, soloTrackId), [program, soloTrackId]);
  const previewErrors = useMemo(() => validateProgram(previewProgram), [previewProgram]);
  const activePreset = PRESETS.find((item) => item.id === config.preset) ?? PRESETS[0];
  const selectedPreset = (_a2 = libraryState.library) == null ? void 0 : _a2.presets.find((item) => item.id === selectedId);
  const unsaved = documentSignature(editor.document) !== (selectedPreset ? documentSignature({ program: selectedPreset.program, presetName: selectedPreset.name }) : editor.document.cleanSignature);
  const playback = stats.playback.find((item) => item.id === "lab-preview");
  const previewFinished = (playback == null ? void 0 : playback.finished) === true;
  const depthDrift = config.motion === "depth-drift";
  const imageParticles = depthDrift || config.shape === "image";
  const categories = ["全部", ...new Set(PRESETS.map((item) => item.category))];
  useEffect(() => {
    if (!canvasRef.current) return;
    let renderer;
    try {
      renderer = new ParticleRenderer(canvasRef.current);
      renderer.setTextureResolver((uri) => resolveParticleTexture(ctx, uri));
      renderer.onStats = setStats;
      rendererRef.current = renderer;
      renderer.start();
      setRenderError("");
    } catch (error) {
      setRenderError(`预览初始化失败：${error instanceof Error ? error.message : String(error)}`);
    }
    return () => {
      renderer == null ? void 0 : renderer.destroy();
      rendererRef.current = null;
    };
  }, [ctx.asset]);
  useEffect(() => {
    const renderer = rendererRef.current;
    if (!renderer) return;
    try {
      renderer.setEffects(previewErrors.length ? [] : [{ id: "lab-preview", revision, program: previewProgram, paused, stopping: false, fadeOut: 0, layer: "topmost", zIndex: 0 }]);
      setRenderError("");
    } catch (error) {
      renderer.reset();
      setRenderError(`预览失败：${error instanceof Error ? error.message : String(error)}。请调整参数后重试。`);
    }
  }, [previewProgram, previewErrors, paused, revision, ctx.asset]);
  useEffect(() => {
    var _a3;
    (_a3 = rendererRef.current) == null ? void 0 : _a3.setQuality({ ...DEFAULT_QUALITY, timeScale });
  }, [timeScale, ctx.asset]);
  useEffect(() => {
    setDeletePending(false);
  }, [selectedId, program, presetName2]);
  function notify(message, error = false) {
    setStatus(message);
    setStatusError(error);
  }
  function editProgram(update2, groupKey) {
    editor.edit((previous) => ({ ...previous, program: update2(previous.program) }), groupKey);
  }
  function changeProgram(patch) {
    editProgram((previous) => ({ ...previous, ...patch }), patch.loop ? void 0 : `program:${Object.keys(patch).join(",")}`);
    notify("全组设置已更新。时间编排的修改将从头预览。");
  }
  function changeTrack(id2, patch) {
    editProgram(
      (previous) => ({ ...previous, tracks: previous.tracks.map((track) => track.id === id2 ? { ...track, ...patch } : track) }),
      patch.enabled === void 0 ? `track:${id2}:${Object.keys(patch).join(",")}` : void 0
    );
    notify("轨道已更新。");
  }
  function updateTrackConfig(id2, patch) {
    editProgram((previous) => ({ ...previous, tracks: previous.tracks.map((track) => track.id === id2 ? { ...track, config: normalizeConfig({ ...track.config, ...patch }, track.config) } : track) }), `config:${id2}:${Object.keys(patch).join(",")}`);
  }
  function update(patch) {
    updateTrackConfig(selectedTrack.id, patch);
    notify(depthDrift ? "参数已应用；初速、质量与消散时限在新粒子生成时采用。点击「重播」可立即重建全部粒子。" : "参数已应用；初始尺寸、速度、寿命等由新粒子采用。点击「重播」可立即重建全部粒子。");
  }
  function changeMotion(motion) {
    update(motion === "depth-drift" ? { motion, shape: "image", emitter: "box", texture: config.texture || "builtin:kongming-lantern", burst: config.burst || getPreset("kongming").burst } : { motion });
    setRevision((value) => value + 1);
    setPaused(false);
    notify("已切换运动模型并重新播放。其他参数已保留，可从右侧继续调节。");
  }
  function replace2(next2, message, custom = true, metadata = {}) {
    const clean = normalizeProgram(next2);
    editor.edit((previous) => {
      const document2 = { ...previous, ...metadata, documentId: custom ? previous.documentId : newPresetId(), program: clean, selectedTrackId: clean.tracks[0].id };
      return custom ? document2 : { ...document2, cleanSignature: documentSignature(document2) };
    });
    setSoloTrackId(null);
    setRevision((value) => value + 1);
    setPaused(false);
    notify(message);
  }
  function restoreEdit(redo = false) {
    if (redo ? !editor.canRedo : !editor.canUndo) return;
    if (redo) editor.redo();
    else editor.undo();
    setSoloTrackId(null);
    setPresetSource("tracks");
    setRevision((value) => value + 1);
    setPaused(false);
    notify(redo ? "已重做上一步编辑。" : "已撤销上一步编辑，项目中已保存的预设不受影响。");
  }
  function resetDraft() {
    editor.edit(() => initialDocument());
    setSoloTrackId(null);
    setPresetSource("tracks");
    setRevision((value) => value + 1);
    setPaused(false);
    notify("本会话草稿已重置。可点击撤销恢复，预设库未修改。");
  }
  function replay() {
    setRevision((value) => value + 1);
    setPaused(false);
    notify("已按当前参数重新发射。");
  }
  function readCurrentLibrary() {
    return readLibrary(ctx.settings.get(LIBRARY_KEY));
  }
  function save(asNew = false) {
    try {
      if (programErrors.length) throw new Error(programErrors.join(" "));
      const library = readCurrentLibrary();
      const create = asNew || !selectedId;
      const id2 = create ? newPresetId() : selectedId;
      const name = asNew ? uniquePresetName(library, presetName2) : presetName2;
      const next2 = saveCustomPreset(library, id2, name, program, create);
      ctx.settings.set(LIBRARY_KEY, serializeLibrary(next2));
      const saved = next2.presets.find((item) => item.id === id2);
      editor.acceptSaved((previous) => ({
        ...previous,
        selectedId: id2,
        presetName: saved.name,
        program: saved.program,
        selectedTrackId: saved.program.tracks.some((track) => track.id === previous.selectedTrackId) ? previous.selectedTrackId : saved.program.tracks[0].id,
        cleanSignature: documentSignature({ program: saved.program, presetName: saved.name })
      }));
      setPresetSource("custom");
      setDeletePending(false);
      notify(`已${create ? "新增" : "更新"}「${name.trim()}」。剧本调用「播放自定义粒子」时填写预设名称或 ID，JSON 留空。（播放器中仅在当前运行有效。）`);
    } catch (error) {
      notify(`保存失败：${error instanceof Error ? error.message : String(error)}`, true);
    }
  }
  function load(id2) {
    try {
      const saved = readCurrentLibrary().presets.find((item) => item.id === id2);
      if (!saved) throw new Error("该预设已被删除，请选择其他预设。");
      setPresetSource("custom");
      setDeletePending(false);
      replace2(
        saved.program,
        `已载入「${saved.name}」的 ${saved.program.tracks.length} 条轨道。编辑后保存会更新此预设。`,
        false,
        { selectedId: saved.id, presetName: saved.name, compositionTitle: saved.name }
      );
    } catch (error) {
      notify(`载入失败：${error instanceof Error ? error.message : String(error)}`, true);
    }
  }
  function selectBuiltin(id2, label) {
    setDeletePending(false);
    const presetName22 = libraryState.library ? uniquePresetName(libraryState.library, `${label} 自定义`) : `${label} 自定义`;
    const next2 = createProgram(getPreset(id2));
    next2.tracks[0].name = label;
    replace2(next2, `已载入内置「${label}」为一条轨道。可添加其他轨道组成演出。`, false, { selectedId: null, presetName: presetName22, compositionTitle: label });
  }
  function selectShow(id2, label) {
    setDeletePending(false);
    const presetName22 = libraryState.library ? uniquePresetName(libraryState.library, `${label} 自定义`) : `${label} 自定义`;
    replace2(getShowPreset(id2), `已载入「${label}」。切换轨道分别调整样式与发射节奏。`, false, { selectedId: null, presetName: presetName22, compositionTitle: label });
    setPresetSource("tracks");
    setMarker(true);
  }
  function addTrack(source) {
    var _a3;
    if (program.tracks.length >= MAX_TRACKS) return;
    try {
      let next2;
      if (source) next2 = { ...source, name: `${source.name} 副本`.slice(0, 64), config: { ...source.config } };
      else if (trackSource.startsWith("builtin:")) {
        const id2 = trackSource.slice(8);
        const preset2 = PRESETS.find((item) => item.id === id2);
        next2 = { ...createProgram(getPreset(id2)).tracks[0], name: (preset2 == null ? void 0 : preset2.label) ?? "新轨道" };
      } else {
        const [presetId, trackId] = trackSource.split("/");
        const original = (_a3 = readCurrentLibrary().presets.find((item) => item.id === presetId)) == null ? void 0 : _a3.program.tracks.find((track) => track.id === trackId);
        if (!original) throw new Error("来源轨道已删除，请重新选择。");
        next2 = { ...original, config: { ...original.config } };
      }
      next2.id = `track-${newPresetId().slice(7)}`;
      next2.enabled = true;
      editor.edit((previous) => ({ ...previous, program: { ...previous.program, tracks: [...previous.program.tracks, next2] }, selectedTrackId: next2.id }));
      setSoloTrackId(null);
      notify(`已${source ? "复制" : "添加"}「${next2.name}」。参数副本独立于来源预设。`);
    } catch (error) {
      notify(error instanceof Error ? error.message : String(error), true);
    }
  }
  function removeTrack(id2) {
    if (program.tracks.length <= 1) return;
    const tracks = program.tracks.filter((track) => track.id !== id2);
    editor.edit((previous) => ({ ...previous, program: { ...previous.program, tracks }, selectedTrackId: selectedTrack.id === id2 ? tracks[0].id : previous.selectedTrackId }));
    if (soloTrackId === id2) setSoloTrackId(null);
    notify("轨道已删除，可撤销。已保存的预设仅在再次保存后更新。");
  }
  function soloTrack(id2) {
    setSoloTrackId((previous) => previous === id2 ? null : id2);
    setSelectedTrackId(id2);
    setRevision((value) => value + 1);
    setPaused(false);
  }
  function removePreset() {
    if (!selectedId) return;
    if (!deletePending) {
      setDeletePending(true);
      return;
    }
    try {
      const library = readCurrentLibrary();
      const deleted = library.presets.find((item) => item.id === selectedId);
      if (!deleted) throw new Error("该预设已被删除。");
      ctx.settings.set(LIBRARY_KEY, serializeLibrary(deleteCustomPreset(library, selectedId)));
      editor.revise((previous) => ({ ...previous, selectedId: null, cleanSignature: "" }));
      setDeletePending(false);
      notify(`已删除「${deleted.name}」。当前预览仍保留，可重新命名并保存为新预设。`);
    } catch (error) {
      notify(`删除失败：${error instanceof Error ? error.message : String(error)}`, true);
      setDeletePending(false);
    }
  }
  async function copyPresetId() {
    var _a3, _b3, _c3;
    if (!selectedId) return;
    try {
      if (!((_a3 = navigator.clipboard) == null ? void 0 : _a3.writeText)) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(selectedId);
      notify("预设 ID 已复制，粘贴到「播放自定义粒子」的「预设名称或 ID」参数。");
    } catch {
      (_b3 = presetIdRef.current) == null ? void 0 : _b3.focus();
      (_c3 = presetIdRef.current) == null ? void 0 : _c3.select();
      notify("已选中预设 ID，请按 Ctrl+C / ⌘C 复制。");
    }
  }
  function openJSON() {
    setJsonText(JSON.stringify(program, null, 2));
    setJsonFeedback("已填入整组演出配置，包含所有轨道与循环设置。修改后点击「导入并预览」。");
    setJsonError(false);
    setJsonOpen(true);
  }
  function closeJSON() {
    setJsonOpen(false);
  }
  function importJSON() {
    try {
      replace2(parseProgramJSON(jsonText), "演出 JSON 已导入预览，尚未保存到项目。", true, { compositionTitle: "导入的演出" });
      setJsonFeedback("导入成功。关闭面板查看效果，确认后可保存到项目。");
      setJsonError(false);
    } catch (error) {
      setJsonFeedback(error instanceof Error ? error.message : String(error));
      setJsonError(true);
    }
  }
  async function copyJSON() {
    var _a3, _b3, _c3;
    try {
      if (!((_a3 = navigator.clipboard) == null ? void 0 : _a3.writeText)) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(jsonText);
      setJsonFeedback("JSON 已复制到剪贴板。");
      setJsonError(false);
    } catch {
      (_b3 = jsonRef.current) == null ? void 0 : _b3.focus();
      (_c3 = jsonRef.current) == null ? void 0 : _c3.select();
      setJsonFeedback("剪贴板不可用，已全选文本。请按 Ctrl+C / ⌘C 手动复制。");
      setJsonError(false);
    }
  }
  function positionEmitter(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    update({ x: Math.round((event.clientX - rect.left) / rect.width * 1e3) / 10, y: Math.round((event.clientY - rect.top) / rect.height * 1e3) / 10 });
    setMarker(true);
  }
  function moveTrackMarker(event, id2) {
    const stage = event.currentTarget.parentElement;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    updateTrackConfig(id2, {
      x: Math.round(Math.min(100, Math.max(0, (event.clientX - rect.left) / rect.width * 100)) * 10) / 10,
      y: Math.round(Math.min(100, Math.max(0, (event.clientY - rect.top) / rect.height * 100)) * 10) / 10
    });
  }
  function emitterKeys(event) {
    const increment2 = event.shiftKey ? 5 : 1;
    const movements = { ArrowLeft: [-increment2, 0], ArrowRight: [increment2, 0], ArrowUp: [0, -increment2], ArrowDown: [0, increment2] };
    const movement = movements[event.key];
    if (movement) {
      event.preventDefault();
      update({ x: config.x + movement[0], y: config.y + movement[1] });
      setMarker(true);
    }
    if (event.key === " ") {
      event.preventDefault();
      setPaused((value) => !value);
    }
  }
  return /* @__PURE__ */ jsxs("div", { className: "particle-lab", tabIndex: -1, onBlurCapture: () => editor.seal(), onPointerUp: () => editor.seal(), onPointerCancel: () => editor.seal(), onKeyUp: (event) => {
    if (event.target.closest('[role="slider"], [data-inspector-history]')) editor.seal();
  }, onKeyDown: (event) => {
    event.stopPropagation();
    if ((event.ctrlKey || event.metaKey) && !event.altKey && !event.target.closest(".pl-json")) {
      const key = event.key.toLowerCase();
      if (key === "z" || key === "y") {
        event.preventDefault();
        event.currentTarget.focus({ preventScroll: true });
        restoreEdit(key === "y" || event.shiftKey);
      }
    }
  }, children: [
    /* @__PURE__ */ jsx$1("style", { children: PARTICLE_LAB_STYLES }),
    /* @__PURE__ */ jsx$1("style", { children: PARTICLE_PROGRAM_STYLES }),
    /* @__PURE__ */ jsx$1("style", { children: PARTICLE_INSPECTOR_STYLES }),
    /* @__PURE__ */ jsxs("header", { className: "pl-header", children: [
      /* @__PURE__ */ jsx$1("span", { className: "pl-logo", "aria-hidden": "true", children: /* @__PURE__ */ jsx$1(Sparkles, { size: 23 }) }),
      /* @__PURE__ */ jsxs("div", { className: "pl-heading", children: [
        /* @__PURE__ */ jsx$1("h1", { children: "粒子实验室" }),
        /* @__PURE__ */ jsx$1("p", { children: "PARTICLE ATELIER / ADVANCED FX" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "pl-header-actions", children: [
        /* @__PURE__ */ jsx$1("span", { className: "pl-local-tag", children: "独立创作预览" }),
        /* @__PURE__ */ jsx$1(Button, { size: "sm", className: "pl-quiet pl-icon-button", "aria-label": "撤销编辑", title: "撤销 · Ctrl / ⌘ Z", disabled: !editor.canUndo, onClick: () => restoreEdit(), children: /* @__PURE__ */ jsx$1(Undo2, { size: 15 }) }),
        /* @__PURE__ */ jsx$1(Button, { size: "sm", className: "pl-quiet pl-icon-button", "aria-label": "重做编辑", title: "重做 · Ctrl / ⌘ Shift Z", disabled: !editor.canRedo, onClick: () => restoreEdit(true), children: /* @__PURE__ */ jsx$1(Redo2, { size: 15 }) }),
        /* @__PURE__ */ jsxs(Button, { size: "sm", ref: jsonTriggerRef, className: "pl-quiet", onClick: openJSON, children: [
          /* @__PURE__ */ jsx$1(CodeXml, { size: 14, "aria-hidden": "true" }),
          "JSON 配置"
        ] }),
        /* @__PURE__ */ jsxs(Button, { size: "sm", className: "pl-primary", onClick: () => save(), disabled: !!libraryState.error || !!programErrors.length, children: [
          /* @__PURE__ */ jsx$1(Save, { size: 14, "aria-hidden": "true" }),
          selectedId ? "保存当前预设" : "保存为新预设"
        ] }),
        onClose && /* @__PURE__ */ jsx$1(Button, { size: "sm", className: "pl-quiet pl-icon-button", onClick: onClose, "aria-label": "关闭粒子实验室", children: /* @__PURE__ */ jsx$1(X, { size: 16, "aria-hidden": "true" }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "pl-body", children: [
      /* @__PURE__ */ jsxs("aside", { className: "pl-presets", "aria-label": "效果预设", children: [
        /* @__PURE__ */ jsx$1("h2", { className: "pl-section-heading", children: "演出编排 / COMPOSER" }),
        /* @__PURE__ */ jsxs("div", { className: "pl-library-tabs", role: "group", "aria-label": "预设来源", children: [
          /* @__PURE__ */ jsxs(Button, { size: "sm", "aria-pressed": presetSource === "tracks", onClick: () => setPresetSource("tracks"), children: [
            "轨道 ",
            /* @__PURE__ */ jsx$1("span", { children: program.tracks.length })
          ] }),
          /* @__PURE__ */ jsxs(Button, { size: "sm", "aria-pressed": presetSource === "builtin", onClick: () => setPresetSource("builtin"), children: [
            "内置 ",
            /* @__PURE__ */ jsx$1("span", { children: PRESETS.length + SHOW_PRESETS.length })
          ] }),
          /* @__PURE__ */ jsxs(Button, { size: "sm", "aria-pressed": presetSource === "custom", onClick: () => setPresetSource("custom"), children: [
            "我的 ",
            /* @__PURE__ */ jsx$1("span", { children: ((_b2 = libraryState.library) == null ? void 0 : _b2.presets.length) ?? "!" })
          ] })
        ] }),
        presetSource === "tracks" && /* @__PURE__ */ jsxs(
          TrackList,
          {
            program,
            selected: selectedTrack.id,
            solo: soloTrackId,
            onSelect: setSelectedTrackId,
            onChange: changeTrack,
            onSolo: soloTrack,
            onCopy: (id2) => addTrack(program.tracks.find((track) => track.id === id2)),
            onDelete: removeTrack,
            children: [
              /* @__PURE__ */ jsxs(LabSelect, { "aria-label": "添加轨道来源", value: trackSource, onChange: (event) => setTrackSource(event.currentTarget.value), children: [
                /* @__PURE__ */ jsx$1("optgroup", { label: "内置样式", children: PRESETS.map((preset2) => /* @__PURE__ */ jsx$1("option", { value: `builtin:${preset2.id}`, children: preset2.label }, preset2.id)) }),
                (_c2 = libraryState.library) == null ? void 0 : _c2.presets.map((preset2) => /* @__PURE__ */ jsx$1("optgroup", { label: preset2.name, children: preset2.program.tracks.map((track) => /* @__PURE__ */ jsx$1("option", { value: `${preset2.id}/${track.id}`, children: track.name }, track.id)) }, preset2.id))
              ] }),
              /* @__PURE__ */ jsxs(Button, { size: "sm", onClick: () => addTrack(), disabled: program.tracks.length >= MAX_TRACKS, children: [
                /* @__PURE__ */ jsx$1(Plus, { size: 13 }),
                "添加轨道"
              ] })
            ]
          }
        ),
        presetSource === "builtin" && /* @__PURE__ */ jsx$1(LabSelect, { className: "pl-filter", "aria-label": "预设分类", value: category, onChange: (event) => setCategory(event.currentTarget.value), children: categories.map((item) => /* @__PURE__ */ jsx$1("option", { value: item, children: item === "全部" ? "全部效果" : item }, item)) }),
        presetSource === "builtin" && /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsxs("div", { className: "pl-show-presets", children: [
            /* @__PURE__ */ jsx$1("h3", { children: "组合演出 · 载入整组" }),
            SHOW_PRESETS.map((preset2) => /* @__PURE__ */ jsxs(Button, { size: "sm", className: "pl-preset pl-show-preset", onClick: () => selectShow(preset2.id, preset2.label), title: preset2.description, children: [
              /* @__PURE__ */ jsx$1(Layers, { size: 19 }),
              /* @__PURE__ */ jsxs("span", { className: "pl-preset-copy", children: [
                /* @__PURE__ */ jsx$1("strong", { children: preset2.label }),
                /* @__PURE__ */ jsxs("small", { children: [
                  preset2.program.tracks.length,
                  " 轨 · ",
                  preset2.program.rounds,
                  " 轮"
                ] })
              ] })
            ] }, preset2.id))
          ] }),
          /* @__PURE__ */ jsx$1("p", { className: "pl-control-note", children: "点击以下样式，将整组替换为一条轨道。" }),
          /* @__PURE__ */ jsx$1("div", { className: "pl-preset-list", children: PRESETS.filter((item) => category === "全部" || item.category === category).map((preset2) => /* @__PURE__ */ jsxs(
            Button,
            {
              size: "sm",
              className: "pl-preset",
              "aria-pressed": !selectedId && program.tracks.length === 1 && config.preset === preset2.id,
              title: preset2.description,
              onClick: () => selectBuiltin(preset2.id, preset2.label),
              children: [
                /* @__PURE__ */ jsxs(
                  "span",
                  {
                    className: "pl-preset-art",
                    "data-preset": preset2.id,
                    "aria-hidden": "true",
                    style: { "--swatch": preset2.config.colorStart, "--swatch-glow": `${preset2.config.colorEnd}50` },
                    children: [
                      /* @__PURE__ */ jsx$1("i", {}),
                      /* @__PURE__ */ jsx$1("i", {}),
                      /* @__PURE__ */ jsx$1("i", {}),
                      /* @__PURE__ */ jsx$1("i", {}),
                      /* @__PURE__ */ jsx$1("i", {})
                    ]
                  }
                ),
                /* @__PURE__ */ jsxs("span", { className: "pl-preset-copy", children: [
                  /* @__PURE__ */ jsx$1("strong", { children: preset2.label }),
                  /* @__PURE__ */ jsxs("small", { children: [
                    preset2.category,
                    " · ",
                    SHAPE_LABELS[preset2.config.shape]
                  ] })
                ] })
              ]
            },
            preset2.id
          )) })
        ] }),
        presetSource === "custom" && /* @__PURE__ */ jsxs("div", { className: "pl-preset-list", "aria-label": "我的预设列表", children: [
          /* @__PURE__ */ jsx$1("p", { className: "pl-library-load-hint pl-control-note", children: "载入将替换全部轨道。只取一条轨道，请在「轨道」页选择添加来源。" }),
          (_d2 = libraryState.library) == null ? void 0 : _d2.presets.map((preset2) => /* @__PURE__ */ jsxs(
            Button,
            {
              size: "sm",
              className: "pl-preset pl-custom-preset",
              "aria-pressed": selectedId === preset2.id,
              title: `载入「${preset2.name}」
${preset2.id}`,
              onClick: () => load(preset2.id),
              children: [
                /* @__PURE__ */ jsx$1("span", { className: "pl-custom-swatch", "aria-hidden": "true", style: { background: `linear-gradient(135deg,${preset2.program.tracks[0].config.colorStart},${preset2.program.tracks[preset2.program.tracks.length - 1].config.colorEnd})` } }),
                /* @__PURE__ */ jsxs("span", { className: "pl-preset-copy", children: [
                  /* @__PURE__ */ jsx$1("strong", { children: preset2.name }),
                  /* @__PURE__ */ jsxs("small", { children: [
                    preset2.program.tracks.length,
                    " 条轨道 · ",
                    preset2.program.loop === "forever" ? "永久循环" : `${preset2.program.rounds} 轮`
                  ] })
                ] })
              ]
            },
            preset2.id
          )),
          !libraryState.error && !((_e2 = libraryState.library) == null ? void 0 : _e2.presets.length) && /* @__PURE__ */ jsxs("p", { className: "pl-library-empty", children: [
            "还没有自定义预设。选择内置效果，调节并命名后保存。最多可保存 ",
            MAX_CUSTOM_PRESETS,
            " 个。"
          ] }),
          libraryState.error && /* @__PURE__ */ jsxs("p", { className: "pl-library-error", role: "alert", children: [
            "预设库读取失败。",
            libraryState.error
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("main", { className: "pl-workspace", children: [
        /* @__PURE__ */ jsxs("div", { className: "pl-workspace-top", children: [
          /* @__PURE__ */ jsxs("div", { className: "pl-workspace-title", children: [
            /* @__PURE__ */ jsxs("div", { className: "pl-eyebrow", children: [
              "PARTICLE COMPOSITION / ",
              program.tracks.length,
              " 条轨道"
            ] }),
            /* @__PURE__ */ jsxs("h2", { children: [
              selectedId ? presetName2 || "未命名预设" : compositionTitle,
              unsaved && /* @__PURE__ */ jsx$1("span", { style: { color: "var(--pl-muted)", fontSize: 12, marginLeft: 9 }, children: "未保存" })
            ] }),
            /* @__PURE__ */ jsx$1("p", { children: program.tracks.length === 1 ? activePreset.description : "每条轨道拥有独立点位、样式和发射节奏，整组可复用与循环。" })
          ] }),
          /* @__PURE__ */ jsx$1("div", { className: "pl-live", "data-paused": paused || previewFinished || !!previewErrors.length || !!renderError, "data-finished": previewFinished, children: previewErrors.length || renderError ? "ERROR" : previewFinished ? "已结束" : paused ? "已暂停" : "LIVE" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "pl-draft-bar", children: [
          /* @__PURE__ */ jsx$1("span", { children: "本会话草稿 · 关闭重开可恢复，退出应用后不保留" }),
          /* @__PURE__ */ jsxs(Button, { size: "sm", className: "pl-quiet", onClick: resetDraft, title: "重置为初始效果，可撤销；不修改预设库", children: [
            /* @__PURE__ */ jsx$1(RotateCcw, { size: 12 }),
            "重置草稿"
          ] })
        ] }),
        /* @__PURE__ */ jsxs("section", { className: "pl-preset-editor", "aria-label": "自定义预设管理", children: [
          /* @__PURE__ */ jsxs("div", { className: "pl-preset-name-row", children: [
            /* @__PURE__ */ jsx$1("label", { htmlFor: presetNameInputId, children: "预设名称" }),
            /* @__PURE__ */ jsx$1(Input, { size: "sm", id: presetNameInputId, type: "text", value: presetName2, maxLength: 64, placeholder: "例如：教室窗外细雨", onChange: (event) => {
              const presetName22 = event.currentTarget.value;
              editor.edit((previous) => ({ ...previous, presetName: presetName22 }), "preset-name");
            } }),
            /* @__PURE__ */ jsx$1("span", { className: "pl-preset-state", children: selectedId ? !selectedPreset ? "未载入" : unsaved ? "待保存" : "已保存" : "新预设" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "pl-preset-actions", children: [
            /* @__PURE__ */ jsx$1("span", { children: selectedId ? "保存当前会保留 ID" : "保存将新增到「我的预设」" }),
            selectedId && /* @__PURE__ */ jsxs(Button, { size: "sm", className: "pl-quiet", onClick: () => load(selectedId), disabled: !!libraryState.error || !selectedPreset, title: "重新加载此预设已保存的参数", children: [
              /* @__PURE__ */ jsx$1(RotateCcw, { size: 13, "aria-hidden": "true" }),
              "载入已存"
            ] }),
            /* @__PURE__ */ jsxs(Button, { size: "sm", onClick: () => save(true), disabled: !!libraryState.error || !!programErrors.length, children: [
              /* @__PURE__ */ jsx$1(Files, { size: 13, "aria-hidden": "true" }),
              "另存为新"
            ] }),
            selectedId && /* @__PURE__ */ jsxs(Button, { size: "sm", className: "pl-delete", "data-confirm": deletePending, onClick: removePreset, disabled: !!libraryState.error || !selectedPreset, children: [
              deletePending ? /* @__PURE__ */ jsx$1(Check, { size: 13, "aria-hidden": "true" }) : /* @__PURE__ */ jsx$1(Trash2, { size: 13, "aria-hidden": "true" }),
              deletePending ? "确认删除" : "删除"
            ] }),
            deletePending && /* @__PURE__ */ jsx$1(Button, { size: "sm", className: "pl-quiet", onClick: () => setDeletePending(false), children: "取消" })
          ] }),
          selectedId && /* @__PURE__ */ jsxs("div", { className: "pl-preset-id", children: [
            /* @__PURE__ */ jsx$1("label", { htmlFor: presetIdInputId, children: "调用 ID" }),
            /* @__PURE__ */ jsx$1(Input, { size: "sm", ref: presetIdRef, id: presetIdInputId, type: "text", readOnly: true, value: selectedId, onClick: (event) => event.currentTarget.select() }),
            /* @__PURE__ */ jsxs(Button, { size: "sm", className: "pl-quiet", onClick: copyPresetId, children: [
              /* @__PURE__ */ jsx$1(Copy, { size: 13, "aria-hidden": "true" }),
              "复制"
            ] })
          ] }),
          /* @__PURE__ */ jsx$1("p", { className: "pl-preset-hint", children: "剧本「播放自定义粒子」填写「预设名称或 ID」，JSON 留空。ID 在重命名后仍有效。" }),
          deletePending && /* @__PURE__ */ jsxs("p", { className: "pl-library-error", role: "status", children: [
            "再次点击将删除「",
            selectedPreset == null ? void 0 : selectedPreset.name,
            "」。剧本中对此 ID 的调用将失效。"
          ] }),
          selectedId && !selectedPreset && !libraryState.error && /* @__PURE__ */ jsx$1("p", { className: "pl-library-error", role: "alert", children: "此预设已从项目中删除，当前预览可另存为新预设。" }),
          libraryState.error && /* @__PURE__ */ jsxs("p", { className: "pl-library-error", role: "alert", children: [
            libraryState.error,
            " 当前已禁用保存与删除，可用 JSON 导出当前效果。"
          ] })
        ] }),
        !!programErrors.length && /* @__PURE__ */ jsxs("div", { className: "pl-program-errors", role: "alert", children: [
          /* @__PURE__ */ jsxs("strong", { children: [
            "整组暂不可保存",
            soloTrackId && !previewErrors.length ? "；当前单轨可继续预览" : "，请修正编排"
          ] }),
          programErrors.map((error) => /* @__PURE__ */ jsx$1("p", { children: error }, error))
        ] }),
        !!previewErrors.length && (!programErrors.length || soloTrackId) && /* @__PURE__ */ jsxs("div", { className: "pl-program-errors pl-preview-errors", role: "alert", children: [
          /* @__PURE__ */ jsx$1("strong", { children: soloTrackId ? "当前单轨无法预览，可修正参数或返回全组" : "当前编排无法预览" }),
          previewErrors.map((error) => /* @__PURE__ */ jsx$1("p", { children: error }, error))
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "pl-preview-wrap", children: [
          /* @__PURE__ */ jsxs("div", { className: "pl-stage-frame", children: [
            /* @__PURE__ */ jsxs(
              "div",
              {
                className: "pl-stage",
                "data-background": background,
                role: "application",
                tabIndex: 0,
                "aria-label": "粒子预览。点击定位发射器；方向键微调，Shift 加速；空格暂停或播放。",
                onClick: positionEmitter,
                onKeyDown: emitterKeys,
                children: [
                  grid && /* @__PURE__ */ jsx$1("div", { className: "pl-grid" }),
                  /* @__PURE__ */ jsx$1("canvas", { ref: canvasRef, "aria-label": "粒子实时渲染画布" }),
                  marker && program.tracks.map((track, index) => /* @__PURE__ */ jsx$1(
                    Button,
                    {
                      size: "sm",
                      className: "pl-track-marker",
                      "aria-label": `定位轨道 ${track.name}`,
                      "aria-pressed": selectedTrack.id === track.id,
                      "data-enabled": track.enabled,
                      style: { left: `${track.config.x}%`, top: `${track.config.y}%`, "--track-color": track.config.colorStart },
                      onFocus: () => setSelectedTrackId(track.id),
                      onClick: (event) => {
                        event.stopPropagation();
                        setSelectedTrackId(track.id);
                      },
                      onPointerDown: (event) => {
                        event.stopPropagation();
                        event.preventDefault();
                        setSelectedTrackId(track.id);
                        event.currentTarget.focus();
                        event.currentTarget.setPointerCapture(event.pointerId);
                      },
                      onPointerMove: (event) => {
                        if (event.currentTarget.hasPointerCapture(event.pointerId)) moveTrackMarker(event, track.id);
                      },
                      onPointerUp: (event) => {
                        if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
                      },
                      onKeyDown: (event) => {
                        if (event.key === "Enter" || event.key === " ") event.stopPropagation();
                      },
                      children: index + 1
                    },
                    track.id
                  )),
                  /* @__PURE__ */ jsx$1("span", { className: "pl-stage-badge", children: "1920 × 1080 / DESIGN SPACE" }),
                  /* @__PURE__ */ jsx$1("span", { className: "pl-stage-tip", children: soloTrackId ? "单轨 · 一轮预览" : "拖动编号定位 · 空格暂停" }),
                  renderError && /* @__PURE__ */ jsx$1("div", { className: "pl-render-error", role: "alert", children: renderError })
                ]
              }
            ),
            /* @__PURE__ */ jsxs("div", { className: "pl-toolbar", children: [
              /* @__PURE__ */ jsxs(Button, { size: "sm", onClick: () => previewFinished ? replay() : setPaused((value) => !value), "aria-label": previewFinished ? "重新播放预览" : paused ? "播放预览" : "暂停预览", children: [
                paused || previewFinished ? /* @__PURE__ */ jsx$1(Play, { size: 14, "aria-hidden": "true" }) : /* @__PURE__ */ jsx$1(Pause, { size: 14, "aria-hidden": "true" }),
                paused || previewFinished ? "播放" : "暂停"
              ] }),
              /* @__PURE__ */ jsxs(Button, { size: "sm", onClick: replay, children: [
                /* @__PURE__ */ jsx$1(RotateCcw, { size: 14, "aria-hidden": "true" }),
                "重播"
              ] }),
              soloTrackId && /* @__PURE__ */ jsxs(Button, { size: "sm", onClick: () => {
                setSoloTrackId(null);
                replay();
              }, children: [
                /* @__PURE__ */ jsx$1(Layers, { size: 14 }),
                "全组"
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "pl-toolbar-right", children: [
                /* @__PURE__ */ jsxs(Button, { size: "sm", "aria-pressed": grid, onClick: () => setGrid((value) => !value), title: "显示或隐藏预览网格", children: [
                  /* @__PURE__ */ jsx$1(Grid2x2, { size: 14, "aria-hidden": "true" }),
                  "网格"
                ] }),
                /* @__PURE__ */ jsxs(Button, { size: "sm", "aria-pressed": marker, onClick: () => setMarker((value) => !value), title: "显示或隐藏发射器定位标记", children: [
                  /* @__PURE__ */ jsx$1(Crosshair, { size: 14, "aria-hidden": "true" }),
                  "定位"
                ] }),
                /* @__PURE__ */ jsxs(LabSelect, { "aria-label": "预览背景", value: background, onChange: (event) => setBackground(event.currentTarget.value), children: [
                  /* @__PURE__ */ jsx$1("option", { value: "night", children: "夜幕" }),
                  /* @__PURE__ */ jsx$1("option", { value: "black", children: "纯黑" }),
                  /* @__PURE__ */ jsx$1("option", { value: "light", children: "浅灰" }),
                  /* @__PURE__ */ jsx$1("option", { value: "checker", children: "透明棋盘" })
                ] }),
                /* @__PURE__ */ jsxs(LabSelect, { "aria-label": "预览速度", value: timeScale, onChange: (event) => setTimeScale(Number(event.currentTarget.value)), children: [
                  /* @__PURE__ */ jsx$1("option", { value: 0.25, children: "0.25×" }),
                  /* @__PURE__ */ jsx$1("option", { value: 0.5, children: "0.5×" }),
                  /* @__PURE__ */ jsx$1("option", { value: 1, children: "1× 速度" }),
                  /* @__PURE__ */ jsx$1("option", { value: 2, children: "2×" })
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "pl-statbar", "aria-label": "预览性能", children: [
            /* @__PURE__ */ jsxs("div", { className: "pl-stat", "data-warning": stats.capped, children: [
              /* @__PURE__ */ jsx$1("span", { children: "存活粒子 / ACTIVE" }),
              /* @__PURE__ */ jsx$1("strong", { children: stats.particles.toLocaleString() }),
              stats.capped && /* @__PURE__ */ jsx$1("small", { children: "已限流" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "pl-stat", children: [
              /* @__PURE__ */ jsx$1("span", { children: "帧率 / FPS" }),
              /* @__PURE__ */ jsx$1("strong", { children: paused ? "—" : Math.round(stats.fps) })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "pl-stat", children: [
              /* @__PURE__ */ jsx$1("span", { children: "轨道 / TRACKS" }),
              /* @__PURE__ */ jsx$1("strong", { children: program.tracks.filter((track) => track.enabled).length }),
              /* @__PURE__ */ jsxs("small", { children: [
                "/ ",
                program.tracks.length
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "pl-stat", children: [
              /* @__PURE__ */ jsx$1("span", { children: "当前轮次 / ROUND" }),
              /* @__PURE__ */ jsx$1("strong", { style: { fontSize: 16 }, children: playback ? `${playback.round} / ${playback.rounds ?? "∞"}` : "—" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsx$1(ProgramTimeline, { program, selected: selectedTrack.id, solo: soloTrackId, onSelect: setSelectedTrackId, playback }),
        /* @__PURE__ */ jsx$1(ProgramPlaybackFields, { program, onChange: changeProgram }),
        /* @__PURE__ */ jsxs("div", { className: "pl-guide", children: [
          /* @__PURE__ */ jsx$1("span", { className: "pl-guide-mark", "aria-hidden": "true", children: /* @__PURE__ */ jsx$1(CornerDownRight, { size: 16 }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsxs("p", { children: [
              /* @__PURE__ */ jsxs("strong", { children: [
                "正在编辑：",
                selectedTrack.name,
                "。"
              ] }),
              " ",
              depthDrift ? "纵深漂移保持固定粒子数量；重复播放时设置有限发射时长。" : "右侧参数只影响选中轨道。修改初始尺寸、速度或爆发后可重播查看。"
            ] }),
            /* @__PURE__ */ jsx$1("div", { className: "pl-quick-colors", children: imageParticles ? /* @__PURE__ */ jsxs("span", { children: [
              "保留图片原色 / SEED ",
              config.seed
            ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
              /* @__PURE__ */ jsx$1("i", { style: { background: config.colorStart } }),
              /* @__PURE__ */ jsx$1("i", { style: { background: config.colorEnd } }),
              /* @__PURE__ */ jsxs("span", { children: [
                config.colorStart.toUpperCase(),
                " → ",
                config.colorEnd.toUpperCase(),
                " / SEED ",
                config.seed
              ] })
            ] }) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx$1(
        ParticleInspector,
        {
          track: selectedTrack,
          index: program.tracks.indexOf(selectedTrack) + 1,
          revision,
          onChange: update,
          onTrackChange: (patch) => changeTrack(selectedTrack.id, patch),
          onMotionChange: changeMotion
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("footer", { className: "pl-footer", children: [
      /* @__PURE__ */ jsx$1("span", { className: "pl-footer-status", "data-error": statusError, role: "status", "aria-live": "polite", children: status }),
      /* @__PURE__ */ jsx$1("span", { className: "pl-footer-meta", children: "CANVAS 2D · LOCAL PREVIEW" })
    ] }),
    /* @__PURE__ */ jsxs(
      DialogRoot,
      {
        open: jsonOpen,
        onOpenChange: (details) => {
          if (details.open) setJsonOpen(true);
          else closeJSON();
        },
        lazyMount: true,
        unmountOnExit: true,
        modal: false,
        trapFocus: true,
        preventScroll: false,
        initialFocusEl: () => jsonRef.current,
        finalFocusEl: () => jsonTriggerRef.current,
        onExitComplete: () => {
          var _a3;
          return (_a3 = jsonTriggerRef.current) == null ? void 0 : _a3.focus({ preventScroll: true });
        },
        children: [
          /* @__PURE__ */ jsx$1(DialogBackdrop, { className: "pl-json-backdrop", position: "absolute", onPointerDown: (event) => {
            event.preventDefault();
            closeJSON();
          } }),
          /* @__PURE__ */ jsx$1(DialogPositioner, { className: "pl-json-positioner", position: "absolute", inset: "0", justifyContent: "flex-end", alignItems: "stretch", padding: "0", children: /* @__PURE__ */ jsxs(DialogContent, { className: "pl-json", "aria-label": "粒子 JSON 配置", children: [
            /* @__PURE__ */ jsxs("div", { className: "pl-json-header", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx$1(DialogTitle, { children: "把效果带进你的故事" }),
                /* @__PURE__ */ jsx$1(DialogDescription, { children: "导出完整配置，或粘贴 JSON 后导入预览。" })
              ] }),
              /* @__PURE__ */ jsx$1(Button, { size: "sm", className: "pl-icon-button", onClick: closeJSON, "aria-label": "关闭 JSON 面板", children: /* @__PURE__ */ jsx$1(X, { size: 16, "aria-hidden": "true" }) })
            ] }),
            /* @__PURE__ */ jsx$1(Textarea, { size: "sm", ref: jsonRef, value: jsonText, onChange: (event) => {
              setJsonText(event.currentTarget.value);
              setJsonFeedback("JSON 已修改，点击导入进行校验。");
              setJsonError(false);
            }, spellCheck: false, "aria-label": "粒子配置 JSON" }),
            /* @__PURE__ */ jsx$1("div", { className: "pl-json-feedback", "data-error": jsonError, role: "status", "aria-live": "polite", children: jsonFeedback }),
            /* @__PURE__ */ jsxs("div", { className: "pl-json-actions", children: [
              /* @__PURE__ */ jsxs(Button, { size: "sm", className: "pl-primary", onClick: importJSON, children: [
                /* @__PURE__ */ jsx$1(Upload, { size: 14, "aria-hidden": "true" }),
                "导入并预览"
              ] }),
              /* @__PURE__ */ jsxs(Button, { size: "sm", onClick: () => {
                setJsonText(JSON.stringify(program, null, 2));
                setJsonFeedback("已导出整组演出配置。");
                setJsonError(false);
              }, children: [
                /* @__PURE__ */ jsx$1(ArrowDownToLine, { size: 14, "aria-hidden": "true" }),
                "导出当前配置"
              ] }),
              /* @__PURE__ */ jsxs(Button, { size: "sm", onClick: copyJSON, children: [
                /* @__PURE__ */ jsx$1(Copy, { size: 14, "aria-hidden": "true" }),
                "复制 JSON"
              ] }),
              /* @__PURE__ */ jsxs(Button, { size: "sm", onClick: () => {
                var _a3, _b3;
                (_a3 = jsonRef.current) == null ? void 0 : _a3.focus();
                (_b3 = jsonRef.current) == null ? void 0 : _b3.select();
              }, children: [
                /* @__PURE__ */ jsx$1(ScanText, { size: 14, "aria-hidden": "true" }),
                "全选"
              ] })
            ] }),
            /* @__PURE__ */ jsx$1("div", { className: "pl-json-helper", children: /* @__PURE__ */ jsx$1("p", { children: "JSON 包含整组演出的全部轨道、点位、样式与循环编排。命名并保存后，剧本「播放自定义粒子」填写预设名称或 ID，JSON 留空；也可直接填写整组 JSON。单轨预览不会改变导出内容。" }) })
          ] }) })
        ]
      }
    )
  ] });
};
const id = "ink.zenly.ext-233b1e";
const manifest = {
  id
};
const PARTICLE_LAYERS = ["behind-scene", "bottom", "top", "topmost"];
const LAYER_OPTIONS = [
  { value: "behind-scene", label: "场景后（透过透明场景可见）" },
  { value: "bottom", label: "场景前、立绘后" },
  { value: "top", label: "立绘前、对话框后" },
  { value: "topmost", label: "顶层 UI（覆盖对话框）" }
];
function isParticleLayer(value) {
  return typeof value === "string" && PARTICLE_LAYERS.includes(value);
}
function parseLayer(value) {
  if (value === void 0 || value === null || value === "") return "topmost";
  if (isParticleLayer(value)) return value;
  throw new Error("无效的粒子作用图层，请选择场景后、场景前、立绘前或顶层 UI。");
}
function overlayId(layer) {
  return layer === "topmost" ? "particle-overlay" : `particle-overlay-${layer}`;
}
const layerCaches = /* @__PURE__ */ new WeakMap();
function layerHost(ctx) {
  var _a2, _b2, _c2;
  try {
    const host = (_a2 = ctx.getHost) == null ? void 0 : _a2.call(ctx);
    const uiHost = (_c2 = (_b2 = host == null ? void 0 : host.application) == null ? void 0 : _b2.getExtension) == null ? void 0 : _c2.call(_b2, "ui-extension-host");
    return uiHost && typeof uiHost.open === "function" && typeof uiHost.close === "function" ? uiHost : void 0;
  } catch {
    return void 0;
  }
}
function markParticleLayerClosed(ctx, layer) {
  var _a2;
  const cache2 = layerCaches.get(ctx.flow);
  cache2 == null ? void 0 : cache2.mounted.delete(layer);
  if (((_a2 = cache2 == null ? void 0 : cache2.pending.get(layer)) == null ? void 0 : _a2.phase) !== "closing") cache2 == null ? void 0 : cache2.pending.delete(layer);
}
async function ensureParticleLayer(ctx, requestedLayer = "topmost") {
  const layer = parseLayer(requestedLayer);
  const signal = ctx.flow.signal;
  if (signal.aborted) return;
  let cache2 = layerCaches.get(ctx.flow);
  if (!cache2 || cache2.signal !== signal) {
    cache2 = { signal, mounted: /* @__PURE__ */ new Set(), pending: /* @__PURE__ */ new Map() };
    layerCaches.set(ctx.flow, cache2);
  }
  if (cache2.mounted.has(layer)) return;
  const pending = cache2.pending.get(layer);
  if (pending) return pending.promise;
  const currentCache = cache2;
  const request = { phase: "closing", promise: Promise.resolve() };
  const operation = Promise.resolve().then(async () => {
    if (signal.aborted || ctx.flow.signal !== signal) return;
    const host = layerHost(ctx);
    if (!host) {
      throw new Error("当前宿主不支持粒子图层接口，无法挂载到所选图层。");
    }
    const path = `${manifest.id}/${overlayId(layer)}`;
    await host.close(path);
    if (signal.aborted || ctx.flow.signal !== signal || layerCaches.get(ctx.flow) !== currentCache || currentCache.pending.get(layer) !== request) return;
    request.phase = "opening";
    const options = {
      layer,
      interactable: false,
      pointerEventsPassthrough: true,
      size: "(100%,100%)",
      position: "(0,0)"
    };
    let opened = false;
    await host.open(path, {}, options, false, {
      signal,
      requireOpened: true,
      onOpened: () => {
        opened = true;
      }
    });
    if (!opened && !signal.aborted) {
      throw new Error("当前宿主未能确认粒子图层挂载，请使用支持图层宿主接口的 AVG Engine。");
    }
    if (!signal.aborted && ctx.flow.signal === signal && layerCaches.get(ctx.flow) === currentCache && currentCache.pending.get(layer) === request) {
      currentCache.mounted.add(layer);
    }
  }).finally(() => {
    if (currentCache.pending.get(layer) === request) currentCache.pending.delete(layer);
  });
  request.promise = operation;
  currentCache.pending.set(layer, request);
  return operation;
}
const STATE_KEY = `${manifest.id}.particleState`;
const MAX_EFFECTS = 12;
const MAX_STATE_BYTES = 32 * 1024 * 1024;
const EMPTY_STATE = '{"version":2,"serial":0,"effects":[]}';
const runtimes = /* @__PURE__ */ new WeakMap();
const runtimeKeys = /* @__PURE__ */ new WeakMap();
const bridges = /* @__PURE__ */ new WeakMap();
function registryFor(ctx) {
  var _a2, _b2, _c2;
  const contextKey = ctx.flow ?? ctx.variables;
  let key = runtimeKeys.get(contextKey);
  if (!key) {
    const host = (_a2 = ctx.getHost) == null ? void 0 : _a2.call(ctx);
    const app = isRecord(host) && isRecord(host.application) ? host.application : void 0;
    const system = typeof (app == null ? void 0 : app.getSubSystem) === "function" ? app.getSubSystem(13) : void 0;
    key = isRecord(system) && typeof system.onSaveSlot === "function" && typeof system.onLoadSlot === "function" ? system : contextKey;
    runtimeKeys.set(contextKey, key);
  }
  let registry = runtimes.get(key);
  if (!registry) {
    registry = { epoch: 0, restoreSequence: 0, providers: /* @__PURE__ */ new Map(), frozen: /* @__PURE__ */ new Map(), listeners: /* @__PURE__ */ new Set() };
    runtimes.set(key, registry);
  }
  const signal = (_b2 = ctx.flow) == null ? void 0 : _b2.signal;
  if (registry.signal !== signal) {
    (_c2 = registry.offAbort) == null ? void 0 : _c2.call(registry);
    registry.signal = signal;
    invalidateRuntime(registry);
    if (signal) {
      const current = registry;
      const abort = () => {
        if (current.signal === signal) invalidateRuntime(current);
      };
      signal.addEventListener("abort", abort, { once: true });
      registry.offAbort = () => signal.removeEventListener("abort", abort);
    }
  }
  return registry;
}
function invalidateRuntime(registry) {
  registry.providers.clear();
  registry.frozen.clear();
  registry.restoring = void 0;
  registry.remountDuringRestore = void 0;
  registry.epoch += 1;
  for (const listener of [...registry.listeners]) listener();
}
function getParticleRestoreEpoch(ctx) {
  return registryFor(ctx).epoch;
}
function subscribeParticleRestore(ctx, listener) {
  const registry = registryFor(ctx);
  registry.listeners.add(listener);
  return () => {
    registry.listeners.delete(listener);
  };
}
function registerParticleRuntime(ctx, layer, read) {
  const registry = registryFor(ctx);
  const provider = { signal: ctx.flow.signal, epoch: registry.epoch, disposed: false, read };
  if (!provider.signal.aborted && registry.restoring === void 0) {
    registry.providers.set(layer, provider);
    registry.frozen.delete(layer);
  } else if (!provider.signal.aborted) registry.remountDuringRestore = registry.restoring;
  return () => {
    if (provider.disposed) return;
    provider.disposed = true;
    if (registryFor(ctx) !== registry || registry.providers.get(layer) !== provider || provider.signal.aborted || provider.signal !== registry.signal || provider.epoch !== registry.epoch || registry.restoring !== void 0) return;
    try {
      const entries = provider.read();
      if (registry.providers.get(layer) === provider && provider.signal === registry.signal && !provider.signal.aborted && provider.epoch === registry.epoch && registry.restoring === void 0) {
        registry.frozen.set(layer, { signal: provider.signal, epoch: provider.epoch, entries });
      }
    } finally {
      if (registry.providers.get(layer) === provider) registry.providers.delete(layer);
    }
  };
}
function frozenCheckpoints(registry) {
  var _a2;
  const entries = /* @__PURE__ */ new Map();
  if (((_a2 = registry.signal) == null ? void 0 : _a2.aborted) || registry.restoring !== void 0) return entries;
  for (const [layer, frozen] of registry.frozen) {
    if (frozen.signal === registry.signal && frozen.epoch === registry.epoch) entries.set(layer, frozen.entries);
  }
  return entries;
}
function restoreParticleRuntimeState(ctx, state2, ceiling = 5e3) {
  const entries = frozenCheckpoints(registryFor(ctx));
  return entries.size ? mergeCheckpoints(state2, entries, ceiling) : state2;
}
function captureCheckpoints(ctx) {
  var _a2;
  const registry = registryFor(ctx);
  const entries = frozenCheckpoints(registry);
  if (((_a2 = registry.signal) == null ? void 0 : _a2.aborted) || registry.restoring !== void 0) return entries;
  for (const [layer, provider] of registry.providers) {
    if (provider.disposed || provider.signal !== registry.signal || provider.epoch !== registry.epoch || provider.signal.aborted) continue;
    entries.set(layer, provider.read());
  }
  return entries;
}
function mergeCheckpoints(state2, checkpoints, ceiling = 5e3) {
  const budgets = allocateParticleBudgets(state2.effects.map((effect) => effect.program.maxParticles), ceiling);
  const result = { ...state2, effects: state2.effects.map((effect, index) => {
    var _a2;
    const entry = (_a2 = checkpoints.get(effect.layer)) == null ? void 0 : _a2.find((item) => item.id === effect.id && item.revision === effect.revision);
    const progress = entry ? validateProgramCheckpoint(entry.progress, effect.program) : effect.progress;
    if (entry && !progress) throw new Error(`粒子组「${effect.id}」的运行快照无效，已取消本次保存。`);
    if (progress && progress.budget > budgets[index]) {
      const simulation = new ParticleProgramSimulation(effect.program, progress.budget, progress);
      try {
        simulation.setBudget(budgets[index]);
        return { ...effect, progress: simulation.snapshot() };
      } finally {
        simulation.destroy();
      }
    }
    return entry ? { ...effect, progress } : effect;
  }) };
  if (result.effects.reduce((total, effect) => total + checkpointParticles(effect.progress), 0) > 5e3) {
    throw new Error("粒子存档的活动粒子合计超过全局 5000 上限，已取消本次保存。");
  }
  return result;
}
function checkpointParticles(progress) {
  return (progress == null ? void 0 : progress.children.reduce((sum, child) => sum + child.snapshot.particles.length, 0)) ?? 0;
}
function decodeState(value) {
  const empty2 = { version: 2, serial: 0, effects: [] };
  if (typeof value !== "string" || value.length > MAX_STATE_BYTES || new TextEncoder().encode(value).byteLength > MAX_STATE_BYTES) return empty2;
  let raw;
  try {
    raw = JSON.parse(value);
  } catch {
    return empty2;
  }
  if (!isRecord(raw) || raw.version !== 2 || !Array.isArray(raw.effects)) return empty2;
  const seen = /* @__PURE__ */ new Set();
  const effects = [];
  let particles = 0;
  for (const effect of raw.effects.slice(0, MAX_EFFECTS)) {
    if (!isRecord(effect) || typeof effect.id !== "string" || !effect.id.trim() || !isRecord(effect.program) || !isParticleLayer(effect.layer)) continue;
    const id2 = effect.id.trim().slice(0, 80);
    if (seen.has(id2)) continue;
    let program;
    try {
      program = normalizeProgram(effect.program);
    } catch {
      continue;
    }
    if (validateProgram(program).length) continue;
    const progress = effect.progress === void 0 ? void 0 : validateProgramCheckpoint(effect.progress, program);
    if (effect.progress !== void 0 && !progress) continue;
    const count = checkpointParticles(progress);
    if (particles + count > 5e3) continue;
    particles += count;
    seen.add(id2);
    effects.push({
      id: id2,
      revision: finite(effect.revision, 0, 0, Number.MAX_SAFE_INTEGER),
      program,
      ...progress ? { progress } : {},
      paused: effect.paused === true,
      stopping: effect.stopping === true,
      fadeOut: finite(effect.fadeOut, 0, 0, 30),
      zIndex: finite(effect.zIndex, 0, -100, 100),
      layer: effect.layer
    });
  }
  return { version: 2, serial: Math.max(finite(raw.serial, 0, 0, Number.MAX_SAFE_INTEGER), ...effects.map((effect) => effect.revision)), effects };
}
function readState(ctx) {
  return decodeState(ctx.variables.get(STATE_KEY));
}
function snapshotState(ctx) {
  var _a2;
  const checkpoints = captureCheckpoints(ctx);
  return mergeCheckpoints(readState(ctx), checkpoints, finite((_a2 = ctx.settings) == null ? void 0 : _a2.get("particles.maxParticles"), 5e3, 100, 5e3));
}
function encodeState(state2) {
  const encoded = JSON.stringify(state2);
  if (encoded.length > MAX_STATE_BYTES || new TextEncoder().encode(encoded).byteLength > MAX_STATE_BYTES) throw new Error("粒子存档超过 32 MiB，请降低粒子数量或拖尾。");
  return encoded;
}
function writeState(ctx, state2) {
  const encoded = encodeState(state2);
  const registry = registryFor(ctx);
  const signal = registry.signal;
  const epoch = registry.epoch;
  const previous = registry.frozen;
  const cleared = /* @__PURE__ */ new Map();
  registry.frozen = cleared;
  try {
    ctx.variables.set(STATE_KEY, encoded);
  } catch (error) {
    if (registry.frozen === cleared && registry.signal === signal && registry.epoch === epoch) registry.frozen = previous;
    throw error;
  }
}
function effectId(value) {
  const id2 = String(value ?? "").trim();
  if (!id2 || id2 === "*") throw new Error("请填写效果名称（* 仅用于控制全部效果）。");
  if (id2.length > 80) throw new Error("效果名称不能超过 80 个字符。");
  return id2;
}
function playEffect(ctx, name, program, zIndex = 0, layer = "topmost") {
  const id2 = effectId(name);
  const clean = normalizeProgram(program);
  const errors = validateProgram(clean);
  if (errors.length) throw new Error(errors.join("\n"));
  const state2 = snapshotState(ctx);
  if (!state2.effects.some((effect2) => effect2.id === id2) && state2.effects.length >= MAX_EFFECTS) throw new Error(`最多同时播放 ${MAX_EFFECTS} 组效果，请先停止一组。`);
  state2.serial = state2.serial < Number.MAX_SAFE_INTEGER ? state2.serial + 1 : 1;
  const effect = {
    id: id2,
    revision: state2.serial,
    program: clean,
    paused: false,
    stopping: false,
    fadeOut: 0,
    zIndex: finite(zIndex, 0, -100, 100),
    layer
  };
  state2.effects = [...state2.effects.filter((item) => item.id !== id2), effect];
  writeState(ctx, state2);
}
function updateEffects(ctx, name, update) {
  const id2 = String(name ?? "").trim();
  const state2 = snapshotState(ctx);
  let changed = false;
  state2.effects = state2.effects.flatMap((effect) => {
    if (id2 !== "*" && id2 !== effect.id) return [effect];
    changed = true;
    const next2 = update(effect);
    if ((next2 == null ? void 0 : next2.progress) && !validateProgramCheckpoint(next2.progress, next2.program)) {
      if (programTimelineKey(effect.program) !== programTimelineKey(next2.program)) delete next2.progress;
      else {
        const simulation = new ParticleProgramSimulation(effect.program, next2.progress.budget, next2.progress);
        try {
          simulation.updateProgram(next2.program);
          next2.progress = simulation.snapshot();
        } finally {
          simulation.destroy();
        }
      }
    }
    return next2 ? [next2] : [];
  });
  if (changed) writeState(ctx, state2);
}
function completeEffect(ctx, id2, revision) {
  const state2 = snapshotState(ctx);
  const next2 = state2.effects.filter((effect) => effect.id !== id2 || effect.revision !== revision);
  if (next2.length !== state2.effects.length) writeState(ctx, { ...state2, effects: next2 });
}
function parsePosition(value) {
  const match2 = /^\s*\(?\s*([+-]?\d+(?:\.\d+)?)\s*%?\s*,\s*([+-]?\d+(?:\.\d+)?)\s*%?\s*\)?\s*$/.exec(value ?? "");
  if (!match2) throw new Error("位置格式应为 (50%,50%)。");
  return { x: finite(Number(match2[1]), 50, -100, 200), y: finite(Number(match2[2]), 50, -100, 200) };
}
function installParticleArchiveBridge(ctx) {
  var _a2;
  const host = (_a2 = ctx.getHost) == null ? void 0 : _a2.call(ctx);
  const application = isRecord(host) && isRecord(host.application) ? host.application : void 0;
  if (!application || typeof application.getSubSystem !== "function" || typeof application.onDestroy !== "function") {
    throw new Error("当前宿主不支持粒子编排的精确存档钩子，需要提供 getSubSystem 和 onDestroy。");
  }
  const app = application;
  const candidate = app.getSubSystem(13);
  if (!isRecord(candidate) || typeof candidate.getValue !== "function" || typeof candidate.onSaveSlot !== "function" || typeof candidate.onLoadSlot !== "function") {
    throw new Error("当前宿主的变量系统缺少粒子编排所需的 onSaveSlot / onLoadSlot 钩子。");
  }
  const system = candidate;
  runtimeKeys.set(ctx.flow, system);
  const registry = registryFor(ctx);
  const existing = bridges.get(system);
  if (existing) {
    if (existing.registry !== registry) throw new Error("粒子存档宿主与运行上下文不一致。");
    return existing.dispose;
  }
  const save = system.onSaveSlot;
  const load = system.onLoadSlot;
  const ownSave = Object.getOwnPropertyDescriptor(system, "onSaveSlot");
  const ownLoad = Object.getOwnPropertyDescriptor(system, "onLoadSlot");
  const temporary = system.restoreSlotSnapshotForTemporarySession;
  const ownTemporary = Object.getOwnPropertyDescriptor(system, "restoreSlotSnapshotForTemporarySession");
  let disposed = false;
  const saveWrapper = function(...args) {
    var _a3;
    if (disposed) return save.apply(this, args);
    const checkpoints = captureCheckpoints(ctx);
    const ceiling = finite((_a3 = ctx.settings) == null ? void 0 : _a3.get("particles.maxParticles"), 5e3, 100, 5e3);
    const result = save.apply(this, args);
    return Promise.resolve(result).then((snapshot) => {
      if (!isRecord(snapshot)) throw new Error("宿主返回了无效的变量存档快照。");
      if (!Object.prototype.hasOwnProperty.call(snapshot, STATE_KEY)) return snapshot;
      return { ...snapshot, [STATE_KEY]: encodeState(mergeCheckpoints(decodeState(snapshot[STATE_KEY]), checkpoints, ceiling)) };
    });
  };
  const wrapRestore = (original) => function(...args) {
    if (disposed) return original.apply(this, args);
    const active = registryFor(ctx);
    const signal = active.signal;
    const epoch = active.epoch;
    const previousCheckpoints = captureCheckpoints(ctx);
    const sequence = ++active.restoreSequence;
    const previous = active.providers;
    const previousFrozen = active.frozen;
    active.restoring = sequence;
    active.remountDuringRestore = void 0;
    active.providers = /* @__PURE__ */ new Map();
    active.frozen = /* @__PURE__ */ new Map();
    const failed = (error) => {
      if (active.restoreSequence === sequence && active.signal === signal && active.epoch === epoch) {
        const remounted = active.remountDuringRestore === sequence;
        active.restoring = void 0;
        active.remountDuringRestore = void 0;
        active.providers = new Map([...previous].filter(([, provider]) => !provider.disposed));
        active.frozen = previousFrozen;
        for (const [layer, provider] of previous) {
          if (provider.disposed && previousCheckpoints.has(layer)) active.frozen.set(
            layer,
            { signal: provider.signal, epoch: provider.epoch, entries: previousCheckpoints.get(layer) }
          );
        }
        if (remounted) {
          const checkpoints = previousCheckpoints;
          if (active.restoreSequence === sequence && active.signal === signal && active.epoch === epoch) {
            active.providers.clear();
            active.epoch += 1;
            active.frozen = new Map([...checkpoints].map(([layer, entries]) => [
              layer,
              { signal, epoch: active.epoch, entries }
            ]));
            for (const listener of [...active.listeners]) listener();
          }
        }
      }
      throw error;
    };
    let result;
    try {
      result = original.apply(this, args);
    } catch (error) {
      return failed(error);
    }
    return Promise.resolve(result).then(() => {
      if (active.restoreSequence === sequence && active.signal === signal && active.epoch === epoch) invalidateRuntime(active);
    }, failed);
  };
  const loadWrapper = wrapRestore(load);
  const temporaryWrapper = typeof temporary === "function" ? wrapRestore(temporary) : void 0;
  let offDestroy;
  const restore = (name, descriptor) => {
    if (descriptor) Object.defineProperty(system, name, descriptor);
    else delete system[name];
  };
  const dispose = () => {
    var _a3;
    if (disposed) return;
    disposed = true;
    if (system.onSaveSlot === saveWrapper) restore("onSaveSlot", ownSave);
    if (system.onLoadSlot === loadWrapper) restore("onLoadSlot", ownLoad);
    if (temporaryWrapper && system.restoreSlotSnapshotForTemporarySession === temporaryWrapper) restore("restoreSlotSnapshotForTemporarySession", ownTemporary);
    bridges.delete(system);
    (_a3 = registry.offAbort) == null ? void 0 : _a3.call(registry);
    invalidateRuntime(registry);
    offDestroy == null ? void 0 : offDestroy();
  };
  try {
    Object.defineProperty(system, "onSaveSlot", { configurable: true, writable: true, value: saveWrapper });
    Object.defineProperty(system, "onLoadSlot", { configurable: true, writable: true, value: loadWrapper });
    if (temporaryWrapper) Object.defineProperty(system, "restoreSlotSnapshotForTemporarySession", { configurable: true, writable: true, value: temporaryWrapper });
    bridges.set(system, { registry, dispose });
    offDestroy = app.onDestroy(dispose);
  } catch (error) {
    dispose();
    throw new Error(`无法安装粒子编排存档钩子：${error instanceof Error ? error.message : String(error)}`);
  }
  return dispose;
}
function particleLayerView(stored, layer, maxParticles, ctx) {
  const state2 = decodeState(stored);
  const effects = (ctx ? restoreParticleRuntimeState(ctx, state2, maxParticles) : state2).effects;
  const budgets = allocateParticleBudgets(effects.map((effect) => effect.program.maxParticles), maxParticles);
  const selected = effects.filter((effect) => effect.layer === layer);
  const budget = effects.reduce((total, effect, index) => total + (effect.layer === layer ? budgets[index] : 0), 0);
  return { effects: selected, budget };
}
const ParticleOverlay = ({ layer = "topmost" }) => {
  const ctx = useExtensionContext();
  const canvas = useRef(null);
  const renderer = useRef(null);
  const unregister = useRef();
  const appliedEpoch = useRef();
  const epoch = useSyncExternalStore(
    (listener) => subscribeParticleRestore(ctx, listener),
    () => getParticleRestoreEpoch(ctx),
    () => getParticleRestoreEpoch(ctx)
  );
  const [stored] = ctx.variables.useValue(STATE_KEY);
  const [maxParticles] = ctx.settings.useValue("particles.maxParticles");
  const [pixelRatio] = ctx.settings.useValue("particles.pixelRatio");
  const [timeScale] = ctx.settings.useValue("particles.timeScale");
  useEffect(() => {
    if (!canvas.current) return;
    const instance = new ParticleRenderer(canvas.current);
    renderer.current = instance;
    instance.setTextureResolver((uri) => resolveParticleTexture(ctx, uri));
    instance.start();
    return () => {
      var _a2;
      try {
        (_a2 = unregister.current) == null ? void 0 : _a2.call(unregister);
      } finally {
        instance.destroy();
        renderer.current = null;
        appliedEpoch.current = void 0;
      }
    };
  }, [ctx, layer]);
  useEffect(() => {
    const instance = renderer.current;
    if (!instance) return;
    if (appliedEpoch.current !== epoch) {
      instance.reset();
      appliedEpoch.current = epoch;
    }
    const view = particleLayerView(stored, layer, finite(maxParticles, 5e3, 100, 5e3), ctx);
    const signal = ctx.flow.signal;
    instance.onComplete = (id2, revision) => {
      if (!signal.aborted && ctx.flow.signal === signal && getParticleRestoreEpoch(ctx) === epoch) completeEffect(ctx, id2, revision);
    };
    instance.setEffects(view.effects, {
      maxParticles: view.budget,
      pixelRatio: finite(pixelRatio, 1.5, 0.5, 2),
      timeScale: finite(timeScale, 1, 0.1, 3)
    });
  }, [ctx, layer, stored, maxParticles, pixelRatio, timeScale, epoch]);
  useEffect(() => {
    const instance = renderer.current;
    if (!instance) return;
    const dispose = registerParticleRuntime(ctx, layer, () => {
      const current = particleLayerView(
        ctx.variables.get(STATE_KEY),
        layer,
        finite(ctx.settings.get("particles.maxParticles"), 5e3, 100, 5e3),
        ctx
      );
      instance.setEffects(current.effects, {
        maxParticles: current.budget,
        pixelRatio: finite(ctx.settings.get("particles.pixelRatio"), 1.5, 0.5, 2),
        timeScale: finite(ctx.settings.get("particles.timeScale"), 1, 0.1, 3)
      });
      return instance.getCheckpoints();
    });
    unregister.current = dispose;
    return () => {
      dispose();
      if (unregister.current === dispose) unregister.current = void 0;
    };
  }, [ctx, layer, epoch]);
  return /* @__PURE__ */ jsx$1("div", { "aria-hidden": "true", style: { position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }, children: /* @__PURE__ */ jsx$1("canvas", { ref: canvas, style: { display: "block", width: "100%", height: "100%", pointerEvents: "none" } }) });
};
function createLayerSelectionCache(decode = decodeState) {
  let previous = Symbol("unread");
  let layers = [];
  return (stored) => {
    if (stored !== previous) {
      layers = Object.freeze([...new Set(decode(stored).effects.map((effect) => effect.layer))]);
      previous = stored;
    }
    return layers;
  };
}
const targetField = { type: "string", label: "效果名称（* 表示全部）", default: "*", suggestions: { key: "particle-effect" } };
const nameField = { type: "string", label: "效果名称（同名替换）", default: "氛围", required: true, suggestions: { key: "particle-effect" } };
const presetField = { type: "enum", label: "粒子预设", default: "stardust", options: PRESETS.map((preset2) => ({ value: preset2.id, label: preset2.label })) };
const positionField = { type: "position", label: "发射中心偏移（50%,50% 保持预设）", default: "(50%,50%)", previewKind: "point" };
const layerField = { type: "enum", label: "渲染图层", default: "topmost", options: LAYER_OPTIONS };
async function ensureOverlay(ctx, selected) {
  const layers = new Set(selected ?? readState(ctx).effects.map((effect) => effect.layer));
  if (!layers.size) layers.add("topmost");
  await Promise.all([...layers].map((layer) => ensureParticleLayer(ctx, layer)));
}
async function withOverlay(ctx, write, layer) {
  const signal = ctx.flow.signal;
  if (signal.aborted) return;
  installParticleArchiveBridge(ctx);
  if (layer) await ensureParticleLayer(ctx, layer);
  else await ensureOverlay(ctx);
  if (!signal.aborted && ctx.flow.signal === signal) write();
}
async function showEffect(ctx, name, program, order, layer) {
  effectId(name);
  const errors = validateProgram(program);
  if (errors.length) throw new Error(errors.join("\n"));
  await withOverlay(ctx, () => playEffect(ctx, name, program, order, layer), layer);
}
function mapTracks(program, update) {
  return normalizeProgram({ ...program, tracks: program.tracks.map((track) => ({ ...track, config: update(track.config) })) });
}
async function restoreOnly(ctx) {
  const layers = readState(ctx).effects.map((effect) => effect.layer);
  if (layers.length) {
    installParticleArchiveBridge(ctx);
    await ensureOverlay(ctx, layers);
  }
}
_ParticleLabExtension_decorators = [extension({ id: "welcome", label: "粒子实验室", description: "预览内置粒子效果，调参与管理多份自定义预设。", category: "高级粒子" })];
class ParticleLabExtension extends (_ka = Extension) {
  render() {
    return { component: ParticleLab, props: { ...this.data, onClose: () => this.close() } };
  }
}
_init = __decoratorStart(_ka);
ParticleLabExtension = __decorateElement(_init, 0, "ParticleLabExtension", _ParticleLabExtension_decorators, ParticleLabExtension);
__runInitializers(_init, 1, ParticleLabExtension);
_ParticleOverlayExtension_decorators = [extension({ id: "particle-overlay", label: "粒子运行层", description: "透明且穿透点击，由粒子方法自动打开。", category: "高级粒子" })];
class ParticleOverlayExtension extends (_la = Extension) {
  render() {
    return { component: ParticleOverlay, props: { layer: "topmost" } };
  }
  onClose() {
    markParticleLayerClosed(this.context, "topmost");
  }
}
_init2 = __decoratorStart(_la);
ParticleOverlayExtension = __decorateElement(_init2, 0, "ParticleOverlayExtension", _ParticleOverlayExtension_decorators, ParticleOverlayExtension);
__runInitializers(_init2, 1, ParticleOverlayExtension);
_ParticleTopExtension_decorators = [extension({ id: "particle-overlay-top", label: "粒子层 · 立绘前／对白后", category: "高级粒子" })];
class ParticleTopExtension extends (_ma = Extension) {
  render() {
    return { component: ParticleOverlay, props: { layer: "top" } };
  }
  onClose() {
    markParticleLayerClosed(this.context, "top");
  }
}
_init3 = __decoratorStart(_ma);
ParticleTopExtension = __decorateElement(_init3, 0, "ParticleTopExtension", _ParticleTopExtension_decorators, ParticleTopExtension);
__runInitializers(_init3, 1, ParticleTopExtension);
_ParticleBottomExtension_decorators = [extension({ id: "particle-overlay-bottom", label: "粒子层 · 场景前／立绘后", category: "高级粒子" })];
class ParticleBottomExtension extends (_na = Extension) {
  render() {
    return { component: ParticleOverlay, props: { layer: "bottom" } };
  }
  onClose() {
    markParticleLayerClosed(this.context, "bottom");
  }
}
_init4 = __decoratorStart(_na);
ParticleBottomExtension = __decorateElement(_init4, 0, "ParticleBottomExtension", _ParticleBottomExtension_decorators, ParticleBottomExtension);
__runInitializers(_init4, 1, ParticleBottomExtension);
_ParticleBehindSceneExtension_decorators = [extension({ id: "particle-overlay-behind-scene", label: "粒子层 · 场景后", category: "高级粒子" })];
class ParticleBehindSceneExtension extends (_oa = Extension) {
  render() {
    return { component: ParticleOverlay, props: { layer: "behind-scene" } };
  }
  onClose() {
    markParticleLayerClosed(this.context, "behind-scene");
  }
}
_init5 = __decoratorStart(_oa);
ParticleBehindSceneExtension = __decorateElement(_init5, 0, "ParticleBehindSceneExtension", _ParticleBehindSceneExtension_decorators, ParticleBehindSceneExtension);
__runInitializers(_init5, 1, ParticleBehindSceneExtension);
_ParticleEffectsExtension_decorators = [extension({ id: "particles", label: "高级粒子效果", category: "高级粒子", autonomous: true })];
let _ParticleEffectsExtension = class _ParticleEffectsExtension extends (_pa = Extension) {
  static async onRegister(ctx) {
    installParticleArchiveBridge(ctx);
    const selectLayers = createLayerSelectionCache();
    ctx.subscribe("variable:changed", () => {
      if (ctx.flow.signal.aborted) return;
      const layers = selectLayers(ctx.variables.get(STATE_KEY));
      if (!layers.length) return;
      void ensureOverlay(ctx, layers).catch((error) => console.error("[高级粒子] 恢复运行层失败", error));
    });
    await ensureOverlay(ctx, selectLayers(ctx.variables.get(STATE_KEY)));
  }
};
_init6 = __decoratorStart(_pa);
_ParticleEffectsExtension = __decorateElement(_init6, 0, "ParticleEffectsExtension", _ParticleEffectsExtension_decorators, _ParticleEffectsExtension);
_ParticleEffectsExtension.saveSchema = defineSave({
  particleState: { type: "string", persistence: "slot", default: EMPTY_STATE, label: "粒子编排、调度与活动粒子快照（JSON）" }
});
_ParticleEffectsExtension.settings = settings((s) => ({
  maxParticles: s.number("全局粒子上限").default(5e3).range(100, 5e3).step(100).describe("全部效果共享预算；不是每组各自独占此数量。"),
  pixelRatio: s.number("渲染像素比上限").default(1.5).range(0.5, 2).step(0.25).describe("高分屏建议 1～1.5；降低数值可减少绘制开销。"),
  timeScale: s.number("全局时间倍率").default(1).range(0.1, 3).step(0.1),
  presetLibrary: s.string("自定义粒子预设库").default(EMPTY_LIBRARY).describe("在粒子实验室管理多个命名预设；请勿手动覆盖整库。")
}));
_ParticleEffectsExtension.playPreset = method({
  id: "play-preset",
  title: "播放粒子预设",
  description: "同名重新播放，异名叠加；0 秒使用预设时长。",
  schema: {
    name: nameField,
    preset: presetField,
    layer: layerField,
    position: positionField,
    intensity: { type: "number", label: "密度", default: 100, min: 0, max: 300, unit: "%" },
    duration: { type: "number", label: "发射时长（0=使用预设）", default: 0, min: 0, max: 600, unit: "秒" },
    plays: { type: "number", label: "播放总次数", default: 1, min: 1, max: 64 },
    interval: { type: "number", label: "每次开始的间隔", default: 1, min: 0.05, max: 60, unit: "秒" },
    order: { type: "number", label: "粒子组叠放顺序", default: 0, min: -100, max: 100 }
  },
  async run(ctx, p) {
    const base = getPreset(p.preset);
    const intensity = finite(p.intensity, 100, 0, 300) / 100;
    const position2 = parsePosition(p.position || "(50%,50%)");
    const program = createProgram(normalizeConfig({
      ...base,
      x: base.x + position2.x - 50,
      y: base.y + position2.y - 50,
      rate: base.rate * intensity,
      burst: base.burst * intensity,
      duration: p.duration > 0 ? p.duration : base.duration
    }));
    program.tracks[0].plays = Math.round(finite(p.plays, 1, 1, 64));
    program.tracks[0].interval = finite(p.interval, 1, 0.05, 60);
    await showEffect(ctx, p.name, program, p.order, parseLayer(p.layer));
  },
  runImmediately: restoreOnly
});
_ParticleEffectsExtension.playShow = method({
  id: "play-show",
  title: "播放组合粒子预设",
  description: "播放包含多轨道、间隔与循环轮次的完整编排；整组使用所选图层。",
  schema: {
    name: nameField,
    preset: { type: "enum", label: "组合预设", default: SHOW_PRESETS[0].id, options: SHOW_PRESETS.map((preset2) => ({ value: preset2.id, label: preset2.label })) },
    layer: layerField,
    order: { type: "number", label: "粒子组叠放顺序", default: 0, min: -100, max: 100 }
  },
  async run(ctx, p) {
    await showEffect(ctx, p.name, getShowPreset(p.preset), p.order, parseLayer(p.layer));
  },
  runImmediately: restoreOnly
});
_ParticleEffectsExtension.playCustom = method({
  id: "play-custom",
  title: "播放自定义粒子",
  description: "按名称或稳定 ID 调用实验室预设；填写 JSON 时以 JSON 为准。",
  schema: {
    name: nameField,
    presetName: { type: "string", label: "预设名称或 ID", default: "", suggestions: { key: "custom-particle-preset" } },
    layer: layerField,
    config: { type: "string", label: "完整编排 JSON（可留空）", default: "", multiline: true },
    order: { type: "number", label: "粒子组叠放顺序", default: 0, min: -100, max: 100 }
  },
  async run(ctx, p) {
    var _a2;
    const program = ((_a2 = p.config) == null ? void 0 : _a2.trim()) ? parseProgramJSON(p.config) : resolveCustomPreset(
      readLibrary(ctx.settings.get(LIBRARY_KEY)),
      p.presetName
    ).program;
    await showEffect(ctx, p.name, program, p.order, parseLayer(p.layer));
  },
  runImmediately: restoreOnly
});
_ParticleEffectsExtension.burst = method({
  id: "burst",
  title: "爆发粒子",
  description: "在指定位置一次发射；快进与定位时省略瞬时效果。",
  schema: {
    name: nameField,
    preset: { ...presetField, default: "fireworks" },
    layer: layerField,
    position: { ...positionField, label: "爆发位置" },
    count: { type: "number", label: "爆发数量", default: 200, min: 1, max: 5e3 },
    order: { type: "number", label: "粒子组叠放顺序", default: 10, min: -100, max: 100 }
  },
  async run(ctx, p) {
    await showEffect(ctx, p.name, createProgram(normalizeConfig({
      ...getPreset(p.preset),
      ...parsePosition(p.position || "(50%,50%)"),
      emitter: "point",
      rate: 0,
      burst: finite(p.count, 200, 1, 5e3),
      duration: 0.05,
      prewarm: 0,
      driftFadeIn: 0
    })), p.order, parseLayer(p.layer));
  },
  runImmediately() {
  },
  skip() {
  }
});
_ParticleEffectsExtension.stop = method({
  id: "stop",
  title: "停止粒子",
  schema: {
    name: targetField,
    mode: { type: "enum", label: "结束方式", default: "fade", options: [
      { value: "fade", label: "限时淡出" },
      { value: "natural", label: "停止发射，自然消散" },
      { value: "immediate", label: "立即清除" }
    ] },
    seconds: { type: "number", label: "淡出时长", default: 1, min: 0.05, max: 30, unit: "秒", visibleWhen: { field: "mode", equals: "fade" } }
  },
  async run(ctx, p) {
    await withOverlay(ctx, () => updateEffects(ctx, p.name, (effect) => p.mode === "immediate" ? null : {
      ...effect,
      paused: false,
      stopping: true,
      fadeOut: p.mode === "natural" ? 0 : finite(p.seconds, 1, 0.05, 30)
    }));
  },
  runImmediately: restoreOnly,
  skip(ctx, p) {
    updateEffects(ctx, p.name, () => null);
  }
});
_ParticleEffectsExtension.pause = method({
  id: "pause",
  title: "暂停或继续粒子",
  schema: { name: targetField, paused: { type: "boolean", label: "暂停", default: true } },
  async run(ctx, p) {
    await withOverlay(ctx, () => updateEffects(ctx, p.name, (effect) => ({ ...effect, paused: p.paused })));
  },
  runImmediately: restoreOnly
});
_ParticleEffectsExtension.move = method({
  id: "move",
  title: "移动粒子发射器",
  description: "将首条启用轨道移到指定位置，其余点位同步平移；现有粒子继续运动。",
  schema: { name: { ...targetField, default: "氛围" }, position: { ...positionField, label: "首条启用轨道的位置" } },
  async run(ctx, p) {
    const position2 = parsePosition(p.position);
    await withOverlay(ctx, () => updateEffects(ctx, p.name, (effect) => {
      const anchor = effect.program.tracks.find((track) => track.enabled) ?? effect.program.tracks[0];
      const dx = position2.x - anchor.config.x;
      const dy = position2.y - anchor.config.y;
      return { ...effect, program: mapTracks(effect.program, (config) => normalizeConfig({ ...config, x: config.x + dx, y: config.y + dy })) };
    }));
  },
  runImmediately: restoreOnly
});
_ParticleEffectsExtension.tune = method({
  id: "tune",
  title: "调整粒子风与力场",
  schema: {
    name: targetField,
    wind: { type: "number", label: "水平风力", default: 0, min: -1500, max: 1500 },
    gravityY: { type: "number", label: "垂直重力", default: 0, min: -2e3, max: 2e3 },
    turbulence: { type: "number", label: "湍流", default: 50, min: 0, max: 1500 },
    vortex: { type: "number", label: "旋涡（负数反向）", default: 0, min: -3e3, max: 3e3 },
    attraction: { type: "number", label: "吸引力（负数排斥）", default: 0, min: -3e3, max: 3e3 }
  },
  async run(ctx, p) {
    await withOverlay(ctx, () => updateEffects(ctx, p.name, (effect) => ({
      ...effect,
      program: mapTracks(effect.program, (config) => normalizeConfig({ ...config, wind: p.wind, gravityY: p.gravityY, turbulence: p.turbulence, vortex: p.vortex, attraction: p.attraction }))
    })));
  },
  runImmediately: restoreOnly
});
_ParticleEffectsExtension.texture = method({
  id: "set-texture",
  title: "设置粒子图片",
  description: "选择项目图片作为粒子；读取失败时回退到发光圆点。",
  schema: { name: { ...targetField, default: "氛围" }, image: { type: "asset", assetType: "image", label: "粒子图片", required: true } },
  async run(ctx, p) {
    await withOverlay(ctx, () => updateEffects(ctx, p.name, (effect) => ({
      ...effect,
      program: mapTracks(effect.program, (config) => normalizeConfig({ ...config, shape: "image", texture: p.image }))
    })));
  },
  runImmediately: restoreOnly
});
_ParticleEffectsExtension.clear = method({
  id: "clear",
  title: "清空全部粒子",
  run(ctx) {
    const state2 = readState(ctx);
    writeState(ctx, { ...state2, effects: [] });
  },
  runImmediately: restoreOnly
});
_ParticleEffectsExtension.isPlaying = method({
  id: "is-playing",
  title: "粒子是否存在",
  description: "暂停和消散中的效果也视为存在。",
  schema: { name: { ...targetField, default: "氛围" } },
  returns: { type: "boolean", label: "正在播放" },
  run(ctx, p) {
    const name = String(p.name ?? "").trim();
    return readState(ctx).effects.some((effect) => name === "*" || effect.id === name);
  }
});
__runInitializers(_init6, 1, _ParticleEffectsExtension);
let ParticleEffectsExtension = _ParticleEffectsExtension;
export {
  ParticleBehindSceneExtension,
  ParticleBottomExtension,
  ParticleEffectsExtension,
  ParticleOverlayExtension,
  ParticleTopExtension,
  ParticleLabExtension as default
};
//# sourceMappingURL=index.mjs.map
