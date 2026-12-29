import * as e from "yup";
import * as t from "vue";
import { Fragment as n, Teleport as r, Transition as i, computed as a, createBlock as o, createCommentVNode as s, createElementBlock as c, createElementVNode as l, createSlots as u, createTextVNode as d, createVNode as f, defineComponent as p, effectScope as m, guardReactiveProps as h, h as g, inject as _, isRef as v, mergeDefaults as y, mergeModels as b, mergeProps as x, nextTick as S, normalizeClass as C, normalizeProps as w, normalizeStyle as T, onBeforeUnmount as E, onBeforeUpdate as D, onMounted as O, onScopeDispose as k, onUnmounted as A, openBlock as j, provide as M, reactive as N, readonly as P, ref as F, renderList as I, renderSlot as L, resolveComponent as R, resolveDynamicComponent as z, toDisplayString as B, toRaw as V, toRef as ee, toValue as H, unref as U, useId as te, useModel as W, useSlots as ne, useTemplateRef as G, vModelText as re, vShow as ie, watch as K, withCtx as q, withDirectives as J, withKeys as ae, withModifiers as oe } from "vue";
import { RouterLink as se, useRoute as ce } from "vue-router";
import { ErrorMessage as le, Field as ue, Form as de } from "vee-validate";
import { onClickOutside as fe, unrefElement as pe, useInfiniteScroll as me, useResizeObserver as he, useStorage as ge, useSwipe as _e, watchDebounced as ve } from "@vueuse/core";
//#region \0rolldown/runtime.js
var ye = Object.defineProperty, be = Object.getOwnPropertyDescriptor, xe = Object.getOwnPropertyNames, Se = Object.prototype.hasOwnProperty, Ce = (e, t) => {
	let n = {};
	for (var r in e) ye(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t || ye(n, Symbol.toStringTag, { value: "Module" }), n;
}, we = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (var i = xe(t), a = 0, o = i.length, s; a < o; a++) s = i[a], !Se.call(e, s) && s !== n && ye(e, s, {
		get: ((e) => t[e]).bind(null, s),
		enumerable: !(r = be(t, s)) || r.enumerable
	});
	return e;
}, Te = (e, t, n) => (we(e, t, "default"), n && we(n, t, "default")), Ee = {
	outline: {
		xmlns: "http://www.w3.org/2000/svg",
		width: 24,
		height: 24,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		"stroke-width": 2,
		"stroke-linecap": "round",
		"stroke-linejoin": "round"
	},
	filled: {
		xmlns: "http://www.w3.org/2000/svg",
		width: 24,
		height: 24,
		viewBox: "0 0 24 24",
		fill: "currentColor",
		stroke: "none"
	}
}, De = (e, t, n, r) => ({ color: n = "currentColor", size: i = 24, stroke: a = 2, title: o, class: s, ...c }, { attrs: l, slots: u }) => {
	let d = [...r.map((e) => g(...e)), ...u.default ? [u.default()] : []];
	return o && (d = [g("title", o), ...d]), g("svg", {
		...Ee[e],
		width: i,
		height: i,
		...l,
		class: ["tabler-icon", `tabler-icon-${t}`],
		...e === "filled" ? { fill: n } : {
			"stroke-width": a ?? Ee[e]["stroke-width"],
			stroke: n
		},
		...c
	}, d);
}, Oe = De("outline", "alert-circle", "AlertCircle", [
	["path", {
		d: "M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0",
		key: "svg-0"
	}],
	["path", {
		d: "M12 8v4",
		key: "svg-1"
	}],
	["path", {
		d: "M12 16h.01",
		key: "svg-2"
	}]
]), ke = De("outline", "alert-triangle", "AlertTriangle", [
	["path", {
		d: "M12 9v4",
		key: "svg-0"
	}],
	["path", {
		d: "M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0",
		key: "svg-1"
	}],
	["path", {
		d: "M12 16h.01",
		key: "svg-2"
	}]
]), Ae = De("outline", "arrow-up-right", "ArrowUpRight", [["path", {
	d: "M17 7l-10 10",
	key: "svg-0"
}], ["path", {
	d: "M8 7l9 0l0 9",
	key: "svg-1"
}]]), je = De("outline", "bell", "Bell", [["path", {
	d: "M10 5a2 2 0 1 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6",
	key: "svg-0"
}], ["path", {
	d: "M9 17v1a3 3 0 0 0 6 0v-1",
	key: "svg-1"
}]]), Me = De("outline", "check", "Check", [["path", {
	d: "M5 12l5 5l10 -10",
	key: "svg-0"
}]]), Ne = De("outline", "chevron-down", "ChevronDown", [["path", {
	d: "M6 9l6 6l6 -6",
	key: "svg-0"
}]]), Pe = De("outline", "chevron-left", "ChevronLeft", [["path", {
	d: "M15 6l-6 6l6 6",
	key: "svg-0"
}]]), Fe = De("outline", "chevron-right", "ChevronRight", [["path", {
	d: "M9 6l6 6l-6 6",
	key: "svg-0"
}]]), Ie = De("outline", "currency-dollar", "CurrencyDollar", [["path", {
	d: "M16.7 8a3 3 0 0 0 -2.7 -2h-4a3 3 0 0 0 0 6h4a3 3 0 0 1 0 6h-4a3 3 0 0 1 -2.7 -2",
	key: "svg-0"
}], ["path", {
	d: "M12 3v3m0 12v3",
	key: "svg-1"
}]]), Le = De("outline", "dots-vertical", "DotsVertical", [
	["path", {
		d: "M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
		key: "svg-0"
	}],
	["path", {
		d: "M11 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
		key: "svg-1"
	}],
	["path", {
		d: "M11 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
		key: "svg-2"
	}]
]), Re = De("outline", "eye-off", "EyeOff", [
	["path", {
		d: "M10.585 10.587a2 2 0 0 0 2.829 2.828",
		key: "svg-0"
	}],
	["path", {
		d: "M16.681 16.673a8.717 8.717 0 0 1 -4.681 1.327c-3.6 0 -6.6 -2 -9 -6c1.272 -2.12 2.712 -3.678 4.32 -4.674m2.86 -1.146a9.055 9.055 0 0 1 1.82 -.18c3.6 0 6.6 2 9 6c-.666 1.11 -1.379 2.067 -2.138 2.87",
		key: "svg-1"
	}],
	["path", {
		d: "M3 3l18 18",
		key: "svg-2"
	}]
]), ze = De("outline", "eye", "Eye", [["path", {
	d: "M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0",
	key: "svg-0"
}], ["path", {
	d: "M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6",
	key: "svg-1"
}]]), Be = De("outline", "info-circle", "InfoCircle", [
	["path", {
		d: "M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0",
		key: "svg-0"
	}],
	["path", {
		d: "M12 9h.01",
		key: "svg-1"
	}],
	["path", {
		d: "M11 12h1v4h1",
		key: "svg-2"
	}]
]), Ve = De("outline", "loader-2", "Loader2", [["path", {
	d: "M12 3a9 9 0 1 0 9 9",
	key: "svg-0"
}]]), He = De("outline", "menu-2", "Menu2", [
	["path", {
		d: "M4 6l16 0",
		key: "svg-0"
	}],
	["path", {
		d: "M4 12l16 0",
		key: "svg-1"
	}],
	["path", {
		d: "M4 18l16 0",
		key: "svg-2"
	}]
]), Ue = De("outline", "moon", "Moon", [["path", {
	d: "M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454l0 .008",
	key: "svg-0"
}]]), We = De("outline", "search", "Search", [["path", {
	d: "M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0",
	key: "svg-0"
}], ["path", {
	d: "M21 21l-6 -6",
	key: "svg-1"
}]]), Ge = De("outline", "shield-check", "ShieldCheck", [["path", {
	d: "M11.46 20.846a12 12 0 0 1 -7.96 -14.846a12 12 0 0 0 8.5 -3a12 12 0 0 0 8.5 3a12 12 0 0 1 -.09 7.06",
	key: "svg-0"
}], ["path", {
	d: "M15 19l2 2l4 -4",
	key: "svg-1"
}]]), Ke = De("outline", "sun", "Sun", [["path", {
	d: "M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0",
	key: "svg-0"
}], ["path", {
	d: "M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7",
	key: "svg-1"
}]]), qe = De("outline", "x", "X", [["path", {
	d: "M18 6l-12 12",
	key: "svg-0"
}], ["path", {
	d: "M6 6l12 12",
	key: "svg-1"
}]]), Je = /*@__PURE__*/ p({
	__name: "Alert",
	props: {
		type: {},
		show: {
			type: Boolean,
			default: !0
		}
	},
	setup(e) {
		let t = e, n = a(() => {
			switch (t.type) {
				case "warning": return {
					border: "border-warning-subtle-light dark:border-warning-subtle-dark",
					background: "bg-warning-50/85 dark:bg-warning-900/40",
					icon: "text-warning-700 dark:text-warning-100",
					text: "text-warning-700 dark:text-warning-100"
				};
				case "danger": return {
					border: "border-danger-subtle-light dark:border-danger-subtle-dark",
					background: "bg-danger-50/85 dark:bg-danger-900/40",
					icon: "text-danger-700 dark:text-danger-100",
					text: "text-danger-700 dark:text-danger-100"
				};
				case "info": return {
					border: "border-secondary-subtle-light dark:border-secondary-subtle-dark",
					background: "bg-secondary-50/85 dark:bg-secondary-900/40",
					icon: "text-secondary-700 dark:text-secondary-100",
					text: "text-secondary-700 dark:text-secondary-100"
				};
				case "success": return {
					border: "border-success-subtle-light dark:border-success-subtle-dark",
					background: "bg-success-50/85 dark:bg-success-900/40",
					icon: "text-success-700 dark:text-success-100",
					text: "text-success-700 dark:text-success-100"
				};
				default: return {
					border: "border-warning-subtle-light dark:border-warning-subtle-dark",
					background: "bg-warning-50/85 dark:bg-warning-900/40",
					icon: "text-warning-700 dark:text-warning-100",
					text: "text-warning-700 dark:text-warning-100"
				};
			}
		}), r = a(() => {
			switch (t.type) {
				case "warning": return ke;
				case "danger": return Oe;
				case "info": return Be;
				case "success": return Ge;
				default: return ke;
			}
		});
		return (t, a) => (j(), o(i, { name: "alert-reveal" }, {
			default: q(() => [e.show ? (j(), c("div", {
				key: 0,
				class: C([
					"flex items-start gap-3 p-4 rounded-lg border backdrop-blur-sm",
					n.value.border,
					n.value.background
				])
			}, [(j(), o(z(r.value), { class: C(["w-5 h-5 shrink-0 mt-0.5", n.value.icon]) }, null, 8, ["class"])), l("div", { class: C(["flex-1 text-sm", n.value.text]) }, [L(t.$slots, "default", {}, void 0, !0)], 2)], 2)) : s("", !0)]),
			_: 3
		}));
	}
}), Ye = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, Xe = /*#__PURE__*/ Ye(Je, [["__scopeId", "data-v-0f59423b"]]), Ze = { class: "flex h-full items-center justify-center relative" }, Qe = { class: "flex items-center space-x-2" }, $e = /* @__PURE__ */ p({
	__name: "BaseButton",
	props: {
		type: { default: "button" },
		variant: { default: "primary" },
		size: { default: "full" },
		icon: { default: null },
		iconPosition: { default: "left" },
		iconClass: { default: "" },
		disabled: {
			type: Boolean,
			default: !1
		},
		loading: {
			type: Boolean,
			default: !1
		},
		to: {}
	},
	setup(e) {
		let t = e, n = a(() => t.to !== void 0), r = a(() => n.value ? se : "button"), i = a(() => t.variant === "link"), u = {
			primary: "bg-button-primary-bg-light dark:bg-button-primary-bg-dark text-button-primary-text-light dark:text-button-primary-text-dark hover:bg-button-primary-bg-hover-light dark:hover:bg-button-primary-bg-hover-dark active:bg-button-primary-bg-active-light dark:active:bg-button-primary-bg-active-dark hover:text-button-primary-text-hover-light dark:hover:text-button-primary-text-hover-dark active:text-button-primary-text-active-light dark:active:text-button-primary-text-active-dark",
			secondary: "bg-button-secondary-bg-light dark:bg-button-secondary-bg-dark text-button-secondary-text-light dark:text-button-secondary-text-dark hover:bg-button-secondary-bg-hover-light dark:hover:bg-button-secondary-bg-hover-dark active:bg-button-secondary-bg-active-light dark:active:bg-button-secondary-bg-active-dark hover:text-button-secondary-text-hover-light dark:hover:text-button-secondary-text-hover-dark active:text-button-secondary-text-active-light dark:active:text-button-secondary-text-active-dark",
			outline: "border border-button-outline-border-light dark:border-button-outline-border-dark bg-button-outline-bg-light dark:bg-button-outline-bg-dark text-button-outline-text-light dark:text-button-outline-text-dark hover:bg-button-outline-bg-hover-light dark:hover:bg-button-outline-bg-hover-dark active:bg-button-outline-bg-active-light dark:active:bg-button-outline-bg-active-dark hover:text-button-outline-text-hover-light dark:hover:text-button-outline-text-hover-dark active:text-button-outline-text-active-light dark:active:text-button-outline-text-active-dark",
			"primary-outline": "border border-button-primary-outline-border-light dark:border-button-primary-outline-border-dark bg-button-primary-outline-bg-light dark:bg-button-primary-outline-bg-dark text-button-primary-outline-text-light dark:text-button-primary-outline-text-dark hover:bg-button-primary-outline-bg-hover-light dark:hover:bg-button-primary-outline-bg-hover-dark active:bg-button-primary-outline-bg-active-light dark:active:bg-button-primary-outline-bg-active-dark hover:text-button-primary-outline-text-hover-light dark:hover:text-button-primary-outline-text-hover-dark active:text-button-primary-outline-text-active-light dark:active:text-button-primary-outline-text-active-dark",
			danger: "bg-button-danger-bg-light dark:bg-button-danger-bg-dark text-button-danger-text-light dark:text-button-danger-text-dark hover:bg-button-danger-bg-hover-light dark:hover:bg-button-danger-bg-hover-dark active:bg-button-danger-bg-active-light dark:active:bg-button-danger-bg-active-dark hover:text-button-danger-text-hover-light dark:hover:text-button-danger-text-hover-dark active:text-button-danger-text-active-light dark:active:text-button-danger-text-active-dark",
			"danger-outline": "border border-button-danger-outline-border-light dark:border-button-danger-outline-border-dark bg-button-danger-outline-bg-light dark:bg-button-danger-outline-bg-dark text-button-danger-outline-text-light dark:text-button-danger-outline-text-dark hover:bg-button-danger-outline-bg-hover-light dark:hover:bg-button-danger-outline-bg-hover-dark active:bg-button-danger-outline-bg-active-light dark:active:bg-button-danger-outline-bg-active-dark hover:text-button-danger-outline-text-hover-light dark:hover:text-button-danger-outline-text-hover-dark active:text-button-danger-outline-text-active-light dark:active:text-button-danger-outline-text-active-dark",
			overlay: "bg-button-overlay-bg-light dark:bg-button-overlay-bg-dark text-button-overlay-text-light dark:text-button-overlay-text-dark hover:bg-button-overlay-bg-hover-light dark:hover:bg-button-overlay-bg-hover-dark active:bg-button-overlay-bg-active-light dark:active:bg-button-overlay-bg-active-dark hover:text-button-overlay-text-hover-light dark:hover:text-button-overlay-text-hover-dark active:text-button-overlay-text-active-light dark:active:text-button-overlay-text-active-dark text-sm",
			link: "text-button-link-text-light dark:text-button-link-text-dark hover:text-button-link-text-hover-light dark:hover:text-button-link-text-hover-dark active:text-button-link-text-active-light dark:active:text-button-link-text-active-dark"
		}, d = a(() => u[t.variant]), f = a(() => ({
			primary: "text-button-primary-spinner-text-light dark:text-button-primary-spinner-text-dark",
			secondary: "text-button-secondary-spinner-text-light dark:text-button-secondary-spinner-text-dark",
			outline: "text-button-outline-spinner-text-light dark:text-button-outline-spinner-text-dark",
			"primary-outline": "text-button-primary-outline-spinner-text-light dark:text-button-primary-outline-spinner-text-dark",
			danger: "text-button-danger-spinner-text-light dark:text-button-danger-spinner-text-dark",
			"danger-outline": "text-button-danger-outline-spinner-text-light dark:text-button-danger-outline-spinner-text-dark",
			overlay: "text-button-overlay-spinner-text-light dark:text-button-overlay-spinner-text-dark",
			link: "text-button-link-spinner-text-light dark:text-button-link-spinner-text-dark"
		})[t.variant]);
		return (t, a) => (j(), o(z(U(r)), {
			to: e.to,
			type: e.type,
			disabled: e.disabled || e.loading,
			class: C([
				"font-medium transition-all duration-200 relative cursor-pointer",
				"disabled:opacity-50 disabled:cursor-not-allowed",
				"focus:outline-none",
				U(i) ? "w-auto hover:underline focus-visible:underline" : "rounded-lg px-3.5 py-2 active:scale-95 shadow-sm hover:shadow",
				!U(i) && (e.size === "small" ? "min-h-10" : "min-h-11"),
				!U(i) && U(n) && "inline-flex items-center justify-center",
				!U(i) && e.size === "full" && "w-full",
				!U(i) && e.size === "auto" && "w-auto",
				e.size === "small" && "text-sm",
				U(d)
			])
		}, {
			default: q(() => [l("div", Ze, [e.loading ? (j(), c("svg", {
				key: 0,
				class: C(["animate-spin h-4 w-4 transition-all duration-300 ease-in-out mr-2", U(f)]),
				xmlns: "http://www.w3.org/2000/svg",
				fill: "none",
				viewBox: "0 0 24 24"
			}, [...a[0] ||= [l("circle", {
				class: "opacity-25",
				cx: "12",
				cy: "12",
				r: "10",
				stroke: "currentColor",
				"stroke-width": "4"
			}, null, -1), l("path", {
				class: "opacity-75",
				fill: "currentColor",
				d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
			}, null, -1)]], 2)) : s("", !0), l("div", Qe, [
				e.icon && !e.loading && e.iconPosition !== "right" ? (j(), o(z(e.icon), {
					key: 0,
					class: C([
						"h-5 w-5",
						t.$slots.default ? "mr-2" : "",
						e.iconClass
					])
				}, null, 8, ["class"])) : s("", !0),
				L(t.$slots, "default"),
				e.icon && !e.loading && e.iconPosition === "right" ? (j(), o(z(e.icon), {
					key: 1,
					class: C(["h-5 w-5", e.iconClass])
				}, null, 8, ["class"])) : s("", !0)
			])])]),
			_: 3
		}, 8, [
			"to",
			"type",
			"disabled",
			"class"
		]));
	}
}), et = ["type", "disabled"], tt = /* @__PURE__ */ p({
	__name: "BaseButtonIcon",
	props: {
		icon: {},
		type: {},
		variant: { default: "secondary" },
		size: { default: "md" },
		disabled: { type: Boolean },
		loading: { type: Boolean }
	},
	setup(e) {
		let t = a(() => ({
			sm: "size-10",
			md: "p-1.5",
			lg: "p-2"
		})[e.size]), n = a(() => ({
			sm: "w-4 h-4",
			md: "w-5 h-5",
			lg: "w-6 h-6"
		})[e.size]), r = a(() => ({
			primary: "bg-button-primary-bg-light dark:bg-button-primary-bg-dark text-button-primary-text-light dark:text-button-primary-text-dark hover:bg-button-primary-bg-hover-light dark:hover:bg-button-primary-bg-hover-dark active:bg-button-primary-bg-active-light dark:active:bg-button-primary-bg-active-dark hover:text-button-primary-text-hover-light dark:hover:text-button-primary-text-hover-dark active:text-button-primary-text-active-light dark:active:text-button-primary-text-active-dark shadow-sm hover:shadow",
			secondary: "bg-button-secondary-bg-light dark:bg-button-secondary-bg-dark text-button-secondary-text-light dark:text-button-secondary-text-dark hover:bg-button-secondary-bg-hover-light dark:hover:bg-button-secondary-bg-hover-dark active:bg-button-secondary-bg-active-light dark:active:bg-button-secondary-bg-active-dark hover:text-button-secondary-text-hover-light dark:hover:text-button-secondary-text-hover-dark active:text-button-secondary-text-active-light dark:active:text-button-secondary-text-active-dark shadow-sm hover:shadow",
			outline: "border-2 border-button-outline-border-light dark:border-button-outline-border-dark bg-button-outline-bg-light dark:bg-button-outline-bg-dark text-button-outline-text-light dark:text-button-outline-text-dark hover:bg-button-outline-bg-hover-light dark:hover:bg-button-outline-bg-hover-dark active:bg-button-outline-bg-active-light dark:active:bg-button-outline-bg-active-dark hover:text-button-outline-text-hover-light dark:hover:text-button-outline-text-hover-dark active:text-button-outline-text-active-light dark:active:text-button-outline-text-active-dark",
			"primary-outline": "border-2 border-button-primary-outline-border-light dark:border-button-primary-outline-border-dark bg-button-primary-outline-bg-light dark:bg-button-primary-outline-bg-dark text-button-primary-outline-text-light dark:text-button-primary-outline-text-dark hover:bg-button-primary-outline-bg-hover-light dark:hover:bg-button-primary-outline-bg-hover-dark active:bg-button-primary-outline-bg-active-light dark:active:bg-button-primary-outline-bg-active-dark hover:text-button-primary-outline-text-hover-light dark:hover:text-button-primary-outline-text-hover-dark active:text-button-primary-outline-text-active-light dark:active:text-button-primary-outline-text-active-dark",
			danger: "bg-button-danger-bg-light dark:bg-button-danger-bg-dark text-button-danger-text-light dark:text-button-danger-text-dark hover:bg-button-danger-bg-hover-light dark:hover:bg-button-danger-bg-hover-dark active:bg-button-danger-bg-active-light dark:active:bg-button-danger-bg-active-dark hover:text-button-danger-text-hover-light dark:hover:text-button-danger-text-hover-dark active:text-button-danger-text-active-light dark:active:text-button-danger-text-active-dark focus:ring-button-danger-ring-focus-light dark:focus:ring-button-danger-ring-focus-dark shadow-sm hover:shadow",
			"danger-outline": "border-2 border-button-danger-outline-border-light dark:border-button-danger-outline-border-dark bg-button-danger-outline-bg-light dark:bg-button-danger-outline-bg-dark text-button-danger-outline-text-light dark:text-button-danger-outline-text-dark hover:bg-button-danger-outline-bg-hover-light dark:hover:bg-button-danger-outline-bg-hover-dark active:bg-button-danger-outline-bg-active-light dark:active:bg-button-danger-outline-bg-active-dark hover:text-button-danger-outline-text-hover-light dark:hover:text-button-danger-outline-text-hover-dark active:text-button-danger-outline-text-active-light dark:active:text-button-danger-outline-text-active-dark focus:ring-button-danger-ring-focus-light dark:focus:ring-button-danger-ring-focus-dark",
			overlay: "bg-button-overlay-bg-light dark:bg-button-overlay-bg-dark text-button-overlay-text-light dark:text-button-overlay-text-dark hover:bg-button-overlay-bg-hover-light dark:hover:bg-button-overlay-bg-hover-dark active:bg-button-overlay-bg-active-light dark:active:bg-button-overlay-bg-active-dark hover:text-button-overlay-text-hover-light dark:hover:text-button-overlay-text-hover-dark active:text-button-overlay-text-active-light dark:active:text-button-overlay-text-active-dark shadow-sm hover:shadow"
		})[e.variant]), i = a(() => ({
			primary: "text-button-icon-primary-spinner-text-light dark:text-button-icon-primary-spinner-text-dark",
			secondary: "text-button-icon-secondary-spinner-text-light dark:text-button-icon-secondary-spinner-text-dark",
			outline: "text-button-icon-outline-spinner-text-light dark:text-button-icon-outline-spinner-text-dark",
			"primary-outline": "text-button-icon-primary-outline-spinner-text-light dark:text-button-icon-primary-outline-spinner-text-dark",
			danger: "text-button-icon-danger-spinner-text-light dark:text-button-icon-danger-spinner-text-dark",
			"danger-outline": "text-button-icon-danger-outline-spinner-text-light dark:text-button-icon-danger-outline-spinner-text-dark",
			overlay: "text-button-icon-overlay-spinner-text-light dark:text-button-icon-overlay-spinner-text-dark"
		})[e.variant]);
		return (a, s) => (j(), c("button", {
			type: e.type,
			disabled: e.disabled || e.loading,
			class: C([
				"rounded-lg transition-all duration-200 cursor-pointer inline-flex items-center justify-center",
				"disabled:opacity-50 disabled:cursor-not-allowed",
				"focus:outline-none",
				"active:scale-95",
				U(t),
				U(r)
			])
		}, [e.loading ? (j(), c("svg", {
			key: 0,
			class: C(["animate-spin", [U(n), U(i)]]),
			xmlns: "http://www.w3.org/2000/svg",
			fill: "none",
			viewBox: "0 0 24 24"
		}, [...s[0] ||= [l("circle", {
			class: "opacity-25",
			cx: "12",
			cy: "12",
			r: "10",
			stroke: "currentColor",
			"stroke-width": "4"
		}, null, -1), l("path", {
			class: "opacity-75",
			fill: "currentColor",
			d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
		}, null, -1)]], 2)) : (j(), o(z(e.icon), {
			key: 1,
			class: C(U(n))
		}, null, 8, ["class"]))], 10, et));
	}
}), nt = {
	class: "flex mb-6",
	"aria-label": "Breadcrumb"
}, rt = { class: "inline-flex items-center space-x-1 md:space-x-3" }, it = {
	key: 0,
	class: "flex items-center"
}, at = /* @__PURE__ */ p({
	__name: "Breadcrumb",
	props: { items: {} },
	setup(e) {
		return (t, r) => (j(), c("nav", nt, [l("ol", rt, [(j(!0), c(n, null, I(e.items, (t, n) => (j(), c("li", {
			key: n,
			class: "inline-flex items-center"
		}, [n > 0 ? (j(), c("div", it, [...r[0] ||= [l("svg", {
			class: "w-3 h-3 text-breadcrumb-separator-text-light dark:text-breadcrumb-separator-text-dark mx-1",
			"aria-hidden": "true",
			xmlns: "http://www.w3.org/2000/svg",
			fill: "none",
			viewBox: "0 0 6 10"
		}, [l("path", {
			stroke: "currentColor",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			"stroke-width": "2",
			d: "m1 9 4-4-4-4"
		})], -1)]])) : s("", !0), t.to && n < e.items.length - 1 ? (j(), o(U(se), {
			key: 1,
			to: t.to,
			class: "inline-flex items-center text-sm font-medium text-breadcrumb-link-text-light dark:text-breadcrumb-link-text-dark hover:text-breadcrumb-link-text-hover-light dark:hover:text-breadcrumb-link-text-hover-dark transition-colors"
		}, {
			default: q(() => [t.icon ? (j(), o(z(t.icon), {
				key: 0,
				class: "w-4 h-4 mr-2"
			})) : s("", !0), d(" " + B(t.label), 1)]),
			_: 2
		}, 1032, ["to"])) : (j(), c("span", {
			key: 2,
			class: C(["inline-flex items-center text-sm font-medium", n === e.items.length - 1 ? "text-breadcrumb-current-text-light dark:text-breadcrumb-current-text-dark" : "text-breadcrumb-item-text-light dark:text-breadcrumb-item-text-dark"])
		}, [t.icon ? (j(), o(z(t.icon), {
			key: 0,
			class: "w-4 h-4 mr-2"
		})) : s("", !0), d(" " + B(t.label), 1)], 2))]))), 128))])]));
	}
}), ot = /* @__PURE__ */ p({
	__name: "Badge",
	props: {
		variant: { default: "neutral" },
		text: { default: "base" }
	},
	setup(e) {
		let t = e, n = a(() => {
			switch (t.variant) {
				case "success": return "bg-success-50 dark:bg-success-900/30 text-success-700 dark:text-success-400";
				case "warning": return "bg-warning-50 dark:bg-warning-900/30 text-warning-700 dark:text-warning-400";
				case "danger": return "bg-danger-50 dark:bg-danger-900/30 text-danger-700 dark:text-danger-400";
				case "info": return "bg-secondary-50 dark:bg-secondary-900/30 text-secondary-700 dark:text-secondary-400";
				default: return "bg-badge-neutral-bg-light dark:bg-badge-neutral-bg-dark text-badge-neutral-text-light dark:text-badge-neutral-text-dark";
			}
		}), r = a(() => {
			switch (t.text) {
				case "xs": return "text-xs";
				case "sm": return "text-sm";
				default: return "text-base";
			}
		});
		return (e, t) => (j(), c("span", { class: C([
			"inline-flex items-center px-2 py-0.5 rounded-md font-medium tabular-nums",
			U(n),
			U(r)
		]) }, [L(e.$slots, "default")], 2));
	}
}), st = ["aria-label"], ct = { class: "bottom-modal__panel relative z-10 flex w-full max-w-none flex-col overflow-hidden rounded-t-3xl bg-bottom-modal-panel-bg-light text-bottom-modal-text-light shadow-[0_-2px_8px_var(--ds-color-black-alpha-12)] dark:bg-bottom-modal-panel-bg-dark dark:text-bottom-modal-text-dark" }, lt = { class: "shrink-0" }, ut = { class: "flex items-start justify-between gap-4 px-6 pb-4 pt-6" }, dt = { class: "min-w-0 flex-1" }, ft = {
	key: 0,
	class: "text-base font-medium text-bottom-modal-title-text-light dark:text-bottom-modal-title-text-dark"
}, pt = {
	key: 1,
	class: "mt-1 text-sm text-bottom-modal-subtitle-text-light dark:text-bottom-modal-subtitle-text-dark"
}, mt = { class: "bottom-modal__content min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-4" }, ht = /*#__PURE__*/ Ye(/* @__PURE__ */ p({
	__name: "BottomModal",
	props: {
		open: { type: Boolean },
		title: {},
		subtitle: {},
		showFooterDivider: {
			type: Boolean,
			default: !0
		}
	},
	emits: ["update:open", "close"],
	setup(e, { emit: t }) {
		let n = e, u = t, d = F(null), p = typeof window < "u" && typeof window.matchMedia == "function" ? window.matchMedia("(prefers-reduced-motion: reduce)") : null, m = F(p?.matches ?? !1), h = a(() => m.value ? 1 : {
			enter: 460,
			leave: 320
		}), g = [
			"a[href]",
			"area[href]",
			"button:not([disabled])",
			"input:not([disabled]):not([type=\"hidden\"])",
			"select:not([disabled])",
			"textarea:not([disabled])",
			"[tabindex]:not([tabindex=\"-1\"])"
		].join(","), _ = null, v = "", y = "", b = "", x = !1;
		function S(e) {
			m.value = e.matches;
		}
		function w(e) {
			return Array.from(e.querySelectorAll(g)).filter((e) => e.getClientRects().length > 0);
		}
		function T() {
			let e = d.value;
			if (!n.open || !e || x) return;
			_ = document.activeElement instanceof HTMLElement ? document.activeElement : null, v = document.documentElement.style.overflow, y = document.body.style.overflow, b = document.body.style.paddingRight;
			let t = window.innerWidth - document.documentElement.clientWidth;
			if (t > 0) {
				let e = Number.parseFloat(window.getComputedStyle(document.body).paddingRight) || 0;
				document.body.style.paddingRight = `${e + t}px`;
			}
			document.documentElement.style.overflow = "hidden", document.body.style.overflow = "hidden", x = !0, (w(e)[0] ?? e).focus({ preventScroll: !0 });
		}
		function D() {
			x && (document.documentElement.style.overflow = v, document.body.style.overflow = y, document.body.style.paddingRight = b, x = !1, _?.isConnected && _.focus({ preventScroll: !0 }), _ = null);
		}
		function k(e) {
			let t = d.value;
			if (!t) return;
			if (e.key === "Escape") {
				e.preventDefault(), A();
				return;
			}
			if (e.key !== "Tab") return;
			let n = w(t), r = n[0], i = n[n.length - 1];
			!r || !i ? (e.preventDefault(), t.focus({ preventScroll: !0 })) : e.shiftKey && (document.activeElement === r || !t.contains(document.activeElement)) ? (e.preventDefault(), i.focus({ preventScroll: !0 })) : !e.shiftKey && (document.activeElement === i || !t.contains(document.activeElement)) && (e.preventDefault(), r.focus({ preventScroll: !0 }));
		}
		function A() {
			u("update:open", !1), u("close");
		}
		return K(() => n.open, (e) => {
			e && T();
		}, { flush: "post" }), O(() => {
			p?.addEventListener("change", S), T();
		}), E(() => {
			p?.removeEventListener("change", S), D();
		}), (t, a) => (j(), o(r, { to: "body" }, [f(i, {
			name: "bottom-modal",
			duration: h.value,
			appear: "",
			onAfterLeave: D
		}, {
			default: q(() => [e.open ? (j(), c("div", {
				key: 0,
				ref_key: "overlayRef",
				ref: d,
				class: "bottom-modal__overlay fixed inset-0 z-100 flex h-dvh w-full items-end justify-center overflow-hidden text-left focus:outline-none",
				role: "dialog",
				"aria-modal": "true",
				"aria-label": e.title || "Bottom modal",
				tabindex: "-1",
				onKeydown: k
			}, [l("div", {
				class: "bottom-modal__scrim absolute inset-0 bg-bottom-modal-scrim-bg-light dark:bg-bottom-modal-scrim-bg-dark",
				"aria-hidden": "true",
				onClick: A
			}), l("section", ct, [
				l("header", lt, [l("div", ut, [l("div", dt, [e.title ? (j(), c("h2", ft, B(e.title), 1)) : s("", !0), e.subtitle ? (j(), c("p", pt, B(e.subtitle), 1)) : s("", !0)]), l("button", {
					class: "cursor-pointer shrink-0 rounded-full p-2 text-bottom-modal-close-text-light hover:bg-bottom-modal-close-bg-hover-light hover:text-bottom-modal-close-text-hover-light focus:outline-none focus-visible:ring-2 focus-visible:ring-bottom-modal-close-ring-focus-light dark:text-bottom-modal-close-text-dark dark:hover:bg-bottom-modal-close-bg-hover-dark dark:hover:text-bottom-modal-close-text-hover-dark dark:focus-visible:ring-bottom-modal-close-ring-focus-dark",
					type: "button",
					"aria-label": "Close",
					onClick: A
				}, [...a[0] ||= [l("svg", {
					xmlns: "http://www.w3.org/2000/svg",
					class: "h-5 w-5",
					fill: "none",
					viewBox: "0 0 24 24",
					stroke: "currentColor",
					"aria-hidden": "true"
				}, [l("path", {
					"stroke-linecap": "round",
					"stroke-linejoin": "round",
					"stroke-width": "2",
					d: "M6 18L18 6M6 6l12 12"
				})], -1)]])])]),
				l("div", mt, [L(t.$slots, "default", {}, void 0, !0)]),
				t.$slots.footer ? (j(), c("footer", {
					key: 0,
					class: C(["shrink-0 px-6 py-4", n.showFooterDivider && "border-t border-bottom-modal-divider-border-light dark:border-bottom-modal-divider-border-dark"])
				}, [L(t.$slots, "footer", {}, void 0, !0)], 2)) : s("", !0)
			])], 40, st)) : s("", !0)]),
			_: 3
		}, 8, ["duration"])]));
	}
}), [["__scopeId", "data-v-1e68fc59"]]), gt = {
	key: 0,
	class: "px-4 pt-4"
}, _t = { class: "flex-1 min-w-0" }, vt = {
	key: 0,
	class: "text-base font-semibold tracking-tight text-card-title-text-light dark:text-card-title-text-dark"
}, yt = {
	key: 1,
	class: "mt-0.5 text-sm text-card-subtitle-text-light dark:text-card-subtitle-text-dark"
}, bt = {
	key: 0,
	class: "flex items-center gap-2 shrink-0"
}, xt = /* @__PURE__ */ p({
	__name: "Card",
	props: {
		title: {},
		subtitle: {},
		colInMobile: {
			type: Boolean,
			default: !1
		},
		noPadding: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let t = ne(), n = a(() => e.title || e.subtitle || t.headerButtons);
		return (t, r) => (j(), c("div", { class: C(["bg-card-bg-light dark:bg-card-bg-dark rounded-xl border border-card-light dark:border-card-dark shadow-sm", { "overflow-hidden flex flex-col": e.noPadding }]) }, [U(n) ? (j(), c("div", gt, [l("div", { class: C(["flex items-start justify-between gap-4 pb-4 border-b border-strong-light dark:border-strong-dark", { "flex-col gap-3 sm:flex-row sm:items-start": e.colInMobile }]) }, [l("div", _t, [e.title ? (j(), c("h3", vt, B(e.title), 1)) : s("", !0), e.subtitle ? (j(), c("p", yt, B(e.subtitle), 1)) : s("", !0)]), t.$slots.headerButtons ? (j(), c("div", bt, [L(t.$slots, "headerButtons")])) : s("", !0)], 2)])) : s("", !0), l("div", { class: C(e.noPadding ? "flex-1 flex flex-col" : "p-4") }, [L(t.$slots, "default")], 2)], 2));
	}
}), St = {
	key: 0,
	class: "flex items-center justify-between pt-4"
}, Ct = { class: "text-base text-card-pagination-summary-text-light dark:text-card-pagination-summary-text-dark tabular-nums" }, wt = { class: "flex items-center gap-2" }, Tt = ["disabled"], Et = { class: "text-base text-card-pagination-page-text-light dark:text-card-pagination-page-text-dark tabular-nums" }, Dt = ["disabled"], Ot = /* @__PURE__ */ p({
	__name: "CardPaginations",
	props: { pagination: {} },
	emits: ["page-change"],
	setup(e, { emit: t }) {
		let n = t, r = (t) => {
			e.pagination && (t < 1 || t > e.pagination.last_page || n("page-change", t));
		};
		return (t, n) => e.pagination && e.pagination.last_page > 1 ? (j(), c("div", St, [l("p", Ct, " Mostrando " + B(e.pagination.from) + "-" + B(e.pagination.to) + " de " + B(e.pagination.total), 1), l("div", wt, [
			l("button", {
				type: "button",
				disabled: e.pagination.current_page === 1,
				class: "w-8 h-8 flex items-center justify-center rounded-full bg-card-pagination-button-bg-light text-card-pagination-button-text-light hover:bg-card-pagination-button-bg-hover-light dark:bg-card-pagination-button-bg-dark dark:text-card-pagination-button-text-dark dark:hover:bg-card-pagination-button-bg-hover-dark disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors",
				onClick: n[0] ||= (t) => r(e.pagination.current_page - 1)
			}, [f(U(Pe), { class: "w-4 h-4" })], 8, Tt),
			l("span", Et, B(e.pagination.current_page) + " / " + B(e.pagination.last_page), 1),
			l("button", {
				type: "button",
				disabled: e.pagination.current_page === e.pagination.last_page,
				class: "w-8 h-8 flex items-center justify-center rounded-full bg-card-pagination-button-bg-light text-card-pagination-button-text-light hover:bg-card-pagination-button-bg-hover-light dark:bg-card-pagination-button-bg-dark dark:text-card-pagination-button-text-dark dark:hover:bg-card-pagination-button-bg-hover-dark disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors",
				onClick: n[1] ||= (t) => r(e.pagination.current_page + 1)
			}, [f(U(Fe), { class: "w-4 h-4" })], 8, Dt)
		])])) : s("", !0);
	}
}), kt = /* @__PURE__ */ p({
	__name: "CollapseTransition",
	setup(e) {
		function t(e) {
			let t = e;
			t.style.height = "0", t.style.overflow = "hidden", t.style.transition = "height 0.3s ease-out, opacity 0.3s ease-out", t.style.opacity = "0", requestAnimationFrame(() => {
				t.style.height = `${t.scrollHeight}px`, t.style.opacity = "1";
			});
		}
		function n(e) {
			let t = e;
			t.style.height = "", t.style.overflow = "", t.style.transition = "", t.style.opacity = "";
		}
		function r(e) {
			let t = e;
			t.style.height = `${t.scrollHeight}px`, t.style.overflow = "hidden", t.style.transition = "height 0.3s ease-out, opacity 0.3s ease-out", t.style.opacity = "1", t.offsetHeight, requestAnimationFrame(() => {
				t.style.height = "0", t.style.opacity = "0";
			});
		}
		function a(e) {
			let t = e;
			t.style.height = "", t.style.overflow = "", t.style.transition = "", t.style.opacity = "";
		}
		return (e, s) => (j(), o(i, {
			name: "collapse",
			onEnter: t,
			onAfterEnter: n,
			onLeave: r,
			onAfterLeave: a
		}, {
			default: q(() => [L(e.$slots, "default")]),
			_: 3
		}));
	}
}), At = { class: "relative py-4" }, jt = /* @__PURE__ */ p({
	__name: "Divider",
	setup(e) {
		return (e, t) => (j(), c("div", At, [...t[0] ||= [l("div", { class: "absolute inset-0 flex items-center" }, [l("div", { class: "w-full border-t border-default-light dark:border-default-dark" })], -1)]]));
	}
}), Mt = { class: "flex items-start justify-between" }, Nt = { class: "flex-1 min-w-0" }, Pt = {
	key: 0,
	class: "text-lg font-semibold text-modal-title-text-light dark:text-modal-title-text-dark"
}, Ft = {
	key: 1,
	class: "text-sm text-modal-subtitle-text-light dark:text-modal-subtitle-text-dark mt-1"
}, It = { class: "ml-4 flex shrink-0 items-center gap-2" }, Lt = { class: "overflow-y-auto max-h-[70vh] p-0.5 -m-0.5" }, Rt = /*#__PURE__*/ Ye(/* @__PURE__ */ p({
	__name: "Modal",
	props: {
		open: { type: Boolean },
		title: {},
		subtitle: {},
		size: {}
	},
	emits: ["update:open", "close"],
	setup(e, { emit: t }) {
		let n = e, u = a(() => ({
			sm: "max-w-sm",
			md: "max-w-lg",
			lg: "max-w-2xl",
			xl: "max-w-4xl",
			"2xl": "max-w-6xl"
		})[n.size ?? "md"]), d = t, p = F(null);
		function m() {
			d("update:open", !1), d("close");
		}
		function h(e) {
			e.target === p.value && m();
		}
		function g(e) {
			e.key === "Escape" && m();
		}
		return K(() => n.open, async (e) => {
			e ? (p.value?.showModal(), await S(), p.value?.focus()) : p.value?.close();
		}), O(async () => {
			n.open && (p.value?.showModal(), await S(), p.value?.focus());
		}), E(() => {
			p.value?.open && p.value.close();
		}), (t, n) => {
			let a = jt;
			return j(), o(r, { to: "body" }, [f(i, {
				name: "modal-fade",
				appear: ""
			}, {
				default: q(() => [e.open ? (j(), c("dialog", {
					key: 0,
					ref_key: "dialogRef",
					ref: p,
					class: "rutely-modal fixed inset-0 z-100 flex items-center justify-center bg-modal-scrim-bg-light dark:bg-modal-scrim-bg-dark backdrop-blur-sm p-4 m-0 border-0 w-full h-full max-w-none max-h-none focus:outline-none",
					onClose: m,
					onClick: oe(h, ["self"]),
					onKeydown: g
				}, [l("div", { class: C(["relative bg-modal-panel-bg-light dark:bg-modal-panel-bg-dark rounded-xl shadow-lg w-full p-6 transform transition-all duration-300 border border-default-light dark:border-default-dark", [U(u), e.open ? "scale-100 opacity-100" : "scale-95 opacity-0"]]) }, [l("div", null, [l("div", Mt, [l("div", Nt, [e.title ? (j(), c("div", Pt, B(e.title), 1)) : s("", !0), e.subtitle ? (j(), c("div", Ft, B(e.subtitle), 1)) : s("", !0)]), l("div", It, [L(t.$slots, "headerActions", {}, void 0, !0), l("button", {
					onClick: m,
					"aria-label": "Cerrar",
					class: "cursor-pointer text-modal-close-text-light dark:text-modal-close-text-dark hover:text-modal-close-text-hover-light dark:hover:text-modal-close-text-hover-dark rounded-lg p-1 focus:outline-none focus:ring-2 focus:ring-modal-close-ring-focus-light dark:focus:ring-modal-close-ring-focus-dark",
					type: "button"
				}, [...n[0] ||= [l("svg", {
					xmlns: "http://www.w3.org/2000/svg",
					class: "h-5 w-5",
					fill: "none",
					viewBox: "0 0 24 24",
					stroke: "currentColor"
				}, [l("path", {
					"stroke-linecap": "round",
					"stroke-linejoin": "round",
					"stroke-width": "2",
					d: "M6 18L18 6M6 6l12 12"
				})], -1)]])])]), f(a)]), l("div", Lt, [L(t.$slots, "default", {}, void 0, !0)])], 2)], 544)) : s("", !0)]),
				_: 3
			})]);
		};
	}
}), [["__scopeId", "data-v-b69937e7"]]), zt = /* @__PURE__ */ p({
	__name: "DropdownAnimation",
	setup(e) {
		return (e, t) => (j(), o(i, {
			"enter-active-class": "transition ease-out duration-200",
			"enter-from-class": "transform opacity-0 scale-95",
			"enter-to-class": "transform opacity-100 scale-100",
			"leave-active-class": "transition ease-in duration-150",
			"leave-from-class": "transform opacity-100 scale-100",
			"leave-to-class": "transform opacity-0 scale-95"
		}, {
			default: q(() => [L(e.$slots, "default")]),
			_: 3
		}));
	}
}), Bt = /* @__PURE__ */ p({
	__name: "LoadingSVG",
	props: { customClass: {} },
	setup(e) {
		let t = e, n = a(() => t.customClass || "animate-spin -ml-1 mr-3 h-12 w-12 text-loading-svg-text-light dark:text-loading-svg-text-dark");
		return (e, t) => (j(), c("svg", {
			class: C(U(n)),
			xmlns: "http://www.w3.org/2000/svg",
			fill: "none",
			viewBox: "0 0 24 24"
		}, [...t[0] ||= [l("circle", {
			class: "opacity-25",
			cx: "12",
			cy: "12",
			r: "10",
			stroke: "currentColor",
			"stroke-width": "4"
		}, null, -1), l("path", {
			class: "opacity-75",
			fill: "currentColor",
			d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
		}, null, -1)]], 2));
	}
}), Vt = Symbol("useRequest"), Ht = ["for"], Ut = { class: "relative" }, Wt = [
	"id",
	"onBlur",
	"placeholder",
	"name",
	"disabled"
], Gt = {
	key: 0,
	class: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"
}, Kt = { class: "absolute inset-y-0 right-0 pr-3 flex items-center gap-2" }, qt = ["aria-label", "onClick"], Jt = {
	key: 0,
	class: "flex flex-wrap gap-2 mt-2"
}, Yt = ["onClick"], Xt = {
	key: 0,
	class: "py-4 px-4 flex items-center justify-center"
}, Zt = {
	key: 1,
	class: "py-4 px-4 text-center text-form-supporting-text-light dark:text-form-supporting-text-dark"
}, Qt = {
	key: 2,
	class: "space-y-2 p-2 max-h-64 overflow-y-auto"
}, $t = ["onClick"], en = { class: "flex justify-between items-center" }, tn = { class: "flex items-center space-x-2" }, nn = { class: "flex flex-col" }, rn = { class: "font-semibold text-form-control-text-light dark:text-form-control-text-dark" }, an = {
	key: 0,
	class: "text-primary-600 dark:text-primary-400"
}, on = /* @__PURE__ */ p({
	__name: "SearchableSelect",
	props: /*@__PURE__*/ b({
		url: {},
		searchBy: {},
		placeholder: { default: "Buscar..." },
		leftIcon: {},
		id: { default: "searchable-select" },
		name: {},
		label: {},
		rules: {},
		small: {
			type: Boolean,
			default: !1
		},
		labelKey: { default: "label" },
		valueKey: { default: "value" },
		subtitleKey: {},
		disabled: {
			type: Boolean,
			default: !1
		},
		multiple: {
			type: Boolean,
			default: !1
		},
		localSearchFirst: {
			type: Boolean,
			default: !1
		},
		clearLabel: { default: "Limpiar selección" },
		clearable: {
			type: Boolean,
			default: !0
		}
	}, {
		modelValue: {},
		modelModifiers: {}
	}),
	emits: /*@__PURE__*/ b(["select", "data"], ["update:modelValue"]),
	setup(e, { emit: t }) {
		let r = W(e, "modelValue"), i = _(Vt);
		if (!i) throw Error("SearchableSelect: no request instance provided. Call app.provide(useRequestKey, useRequest) in the consuming app.");
		let { get: u } = i(), p = F(!1), m = F(""), h = F([]), g = F([]), y = F(/* @__PURE__ */ new Map()), b = F(null), x = F([]), S = F(!1), w = F(), T = F(), E = F(""), D = F(!1), k = F(!1), M = null, N = (e) => {
			m.value !== e && (M = e, m.value = e);
		}, P = (e) => e != null && e !== "", L = a(() => P(r.value) ? b.value && b.value.value === r.value ? b.value : h.value.find((e) => e.value === r.value) || g.value.find((e) => e.value === r.value) : null), R = a(() => P(r.value)), V = a(() => "absolute w-full bg-form-suggestion-panel-bg-light dark:bg-form-suggestion-panel-bg-dark border border-default-light dark:border-default-dark rounded-xl shadow-lg z-9999 mt-2 overflow-hidden"), ee = a(() => Array.isArray(r.value) ? r.value : []), H = (e, t) => {
			let n = t.toLocaleLowerCase();
			return [e.label, ...e.subtitles].some((e) => e.toLocaleLowerCase().includes(n));
		}, te = (e) => g.value.filter((t) => H(t, e)), ne = (t) => e.multiple ? ee.value.includes(t.value) : L.value?.value === t.value, G = 0, ie = async () => {
			let t = ++G, n = ee.value;
			if (n.length === 0) {
				x.value = [];
				return;
			}
			let r = /* @__PURE__ */ new Map();
			for (let e of x.value) r.set(e.value, e);
			for (let e of h.value) r.set(e.value, e);
			for (let e of g.value) r.set(e.value, e);
			let i = n.filter((e) => !r.has(e));
			if (i.length && e.url) {
				if (g.value.length === 0) {
					if (await me(), t !== G) return;
					for (let e of g.value) r.set(e.value, e);
					i = n.filter((e) => !r.has(e));
				}
				for (let n of i) try {
					let i = e.url.includes("?") ? "&" : "?", { data: a } = await u(`${e.url}${i}filter[${e.valueKey}]=${n}`);
					if (t !== G) return;
					let o = Array.isArray(a.value) ? a.value : a.value?.data || [];
					o.length && r.set(n, pe(o[0]));
				} catch {}
			}
			t === G && (x.value = n.map((e) => r.get(e) ?? {
				label: String(e),
				value: e,
				subtitles: []
			}));
		}, ae = (e, t) => {
			k.value = !0;
			let n = ee.value.filter((t) => t !== e);
			r.value = n, t(n), x.value = x.value.filter((t) => t.value !== e);
		}, se = (e) => {
			r.value = null, e(null), b.value = null, N(""), p.value = !1, T.value?.blur();
		};
		function ce(e, t) {
			return t.trim().split(".").reduce((e, t) => e?.[t], e);
		}
		function de(e, t) {
			let n = [...e.matchAll(/\{([^}]+)\}/g)];
			if (n.length === 0) {
				let n = ce(t, e);
				return n == null ? "" : String(n);
			}
			let r = n.map((e) => ce(t, e[1]));
			if (r.every((e) => e == null || e === "")) return "";
			let i = e;
			return n.forEach((e, t) => {
				let n = r[t];
				i = i.replace(e[0], n == null ? "" : String(n));
			}), i.replace(/^[\s\-:|,·]+/, "").replace(/[\s\-:|,·]+$/, "").replace(/\s+/g, " ").trim();
		}
		function fe(t) {
			return e.subtitleKey ? (Array.isArray(e.subtitleKey) ? e.subtitleKey : [e.subtitleKey]).map((e) => de(e, t)).filter(Boolean) : [];
		}
		let pe = (t) => {
			let n = {
				label: de(e.labelKey, t),
				value: ce(t, e.valueKey),
				icon: t.icon,
				subtitles: fe(t)
			};
			return y.value.set(n.value, t), n;
		}, me = async (t = {}) => {
			if (!e.url) return;
			let n = e.url;
			if (t.searchWithId && P(r.value)) {
				let t = e.url.includes("?") ? "&" : "?";
				n = `${e.url}${t}filter[${e.valueKey}]=${r.value}`;
			}
			S.value = !0;
			try {
				let { data: e } = await u(n);
				if (e.value) {
					let t = (Array.isArray(e.value) ? e.value : e.value.data || []).map(pe);
					h.value = t, g.value = t;
				}
			} catch (e) {
				console.error("Error fetching initial data:", e), h.value = [], g.value = [];
			} finally {
				S.value = !1;
			}
		}, he = async (t) => {
			if (!e.url || !t.trim()) {
				h.value = g.value;
				return;
			}
			if (e.localSearchFirst) {
				let e = te(t);
				if (e.length > 0) {
					h.value = e;
					return;
				}
			}
			S.value = !0;
			try {
				let n = e.url.includes("?") ? "&" : "?", r = `${e.url}${n}${e.searchBy}=${encodeURIComponent(t)}`, { data: i } = await u(r);
				if (i.value) {
					let e = (Array.isArray(i.value) ? i.value : i.value.data || []).map(pe);
					h.value = e;
				}
			} catch (e) {
				console.error("Error searching data:", e), h.value = [];
			} finally {
				S.value = !1;
			}
		}, ge = () => {
			p.value = !0, E.value = m.value, N(""), g.value.length === 0 ? me() : (h.value = g.value, b.value && !h.value.find((e) => e.value === b.value.value) && (h.value = [b.value, ...h.value])), T.value && T.value.select();
		}, _e = () => {
			setTimeout(() => {
				p.value = !1, e.multiple ? N("") : P(r.value) && L.value ? N(L.value.label) : P(r.value) || N(""), E.value = "";
			}, 200);
		};
		ve(m, (e) => {
			if (M !== null) {
				let t = e === M;
				if (M = null, t) return;
			}
			let t = e.trim();
			t && !D.value ? (he(t), D.value = !1) : h.value = g.value;
		}, { debounce: 500 });
		let ye = t, be = (t, n, i) => {
			if (n && (n.preventDefault(), n.stopPropagation()), e.multiple) {
				if (k.value = !0, ee.value.includes(t.value)) {
					let e = ee.value.filter((e) => e !== t.value);
					r.value = e, i(e), x.value = x.value.filter((e) => e.value !== t.value);
				} else {
					let e = [...ee.value, t.value];
					r.value = e, i(e), x.value.find((e) => e.value === t.value) || x.value.push(t);
				}
				N(""), h.value = g.value, ye("select", t);
				let e = y.value.get(t.value);
				e !== void 0 && ye("data", e), T.value && T.value.focus();
				return;
			}
			r.value = t.value, i(t.value), N(t.label), b.value = t, p.value = !1, T.value && T.value.blur(), ye("select", t);
			let a = y.value.get(t.value);
			a !== void 0 && ye("data", a);
		}, xe = (e) => {
			let t = e.target;
			w.value && !w.value.contains(t) && (p.value = !1);
		};
		O(() => {
			if (document.addEventListener("click", xe), e.multiple) {
				ie();
				return;
			}
			P(r.value) && Se(r.value);
		}), A(() => {
			document.removeEventListener("click", xe);
		}), K(r, (t, n) => {
			if (e.multiple) {
				if (k.value) {
					k.value = !1;
					return;
				}
				ie();
				return;
			}
			P(t) && t !== n ? L.value && L.value.value === t ? (m.value = L.value.label, b.value ||= L.value) : (!b.value || b.value.value !== t) && Se(t) : P(t) || (m.value = "", b.value = null);
		});
		let Se = async (t) => {
			D.value = !0, await me();
			let n = h.value.find((e) => e.value === t);
			if (n) N(n.label), b.value = n;
			else {
				let n = e.url.includes("?") ? "&" : "?", r = `${e.url}${n}filter[${e.valueKey}]=${t}`;
				try {
					let { data: e } = await u(r);
					if (e.value) {
						let t = Array.isArray(e.value) ? e.value : e.value.data || [];
						if (t.length > 0) {
							let e = pe(t[0]);
							h.value = [e, ...h.value], g.value = [e, ...g.value], b.value = e, N(e.label);
						}
					}
				} catch (e) {
					console.error("Error fetching item by ID:", e);
				}
			}
			D.value = !1;
		};
		return (t, i) => {
			let a = Bt, u = zt;
			return j(), c("div", {
				class: "relative",
				ref_key: "selectRef",
				ref: w
			}, [
				e.label && !e.small ? (j(), c("label", {
					key: 0,
					for: e.id,
					class: "block text-sm font-medium text-form-label-text-light dark:text-form-label-text-dark mb-2"
				}, B(e.label), 9, Ht)) : s("", !0),
				f(U(ue), {
					name: e.name || e.id,
					rules: e.rules,
					modelValue: r.value,
					"onUpdate:modelValue": i[2] ||= (e) => r.value = e
				}, {
					default: q(({ field: t, errorMessage: r, handleChange: g }) => [
						l("div", Ut, [
							J(l("input", {
								id: e.id,
								ref_key: "inputRef",
								ref: T,
								"onUpdate:modelValue": i[0] ||= (e) => v(m) ? m.value = e : null,
								onFocus: ge,
								onBlur: (e) => {
									t.onBlur(e), _e();
								},
								placeholder: e.placeholder,
								name: t.name,
								autocomplete: "off",
								"aria-autocomplete": "none",
								"data-lpignore": "true",
								"data-bwignore": "true",
								"data-form-type": "other",
								spellcheck: "false",
								class: C([
									"w-full bg-form-control-bg-light dark:bg-form-control-bg-dark text-form-control-text-light dark:text-form-control-text-dark placeholder-form-control-placeholder-text-light dark:placeholder-form-control-placeholder-text-dark border border-input-light dark:border-input-dark px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-form-control-border-focus-light dark:focus:border-form-control-border-focus-dark",
									"disabled:cursor-not-allowed",
									e.leftIcon ? "pl-10" : "pl-4",
									e.clearable && !e.disabled && !e.multiple && U(R) ? "pr-16" : "pr-10",
									r ? "border-danger-light dark:border-danger-dark" : "",
									e.small ? "h-10" : "h-11"
								]),
								disabled: e.disabled
							}, null, 42, Wt), [[re, U(m)]]),
							e.leftIcon ? (j(), c("div", Gt, [(j(), o(z(e.leftIcon), { class: C([e.small ? "h-4 w-4" : "h-5 w-5", "text-form-control-icon-text-light dark:text-form-control-icon-text-dark"]) }, null, 8, ["class"]))])) : s("", !0),
							l("div", Kt, [e.clearable && !e.disabled && !e.multiple && U(R) ? (j(), c("button", {
								key: 0,
								type: "button",
								"aria-label": e.clearLabel,
								class: "cursor-pointer rounded text-form-control-icon-text-light dark:text-form-control-icon-text-dark hover:text-form-control-text-light dark:hover:text-form-control-text-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500",
								onMousedown: i[1] ||= oe(() => {}, ["prevent"]),
								onClick: oe((e) => se(g), ["stop"])
							}, [f(U(qe), { class: C(e.small ? "h-4 w-4" : "h-5 w-5") }, null, 8, ["class"])], 40, qt)) : s("", !0), (j(), o(z(U(Ne)), { class: C([
								e.small ? "h-4 w-4" : "h-5 w-5",
								"pointer-events-none text-form-control-icon-text-light dark:text-form-control-icon-text-dark transition-transform duration-200",
								U(p) ? "rotate-180" : ""
							]) }, null, 8, ["class"]))])
						]),
						e.multiple && U(x).length ? (j(), c("div", Jt, [(j(!0), c(n, null, I(U(x), (e) => (j(), c("span", {
							key: e.value,
							class: "inline-flex items-center gap-1 rounded-md bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 px-2 py-1"
						}, [d(B(e.label) + " ", 1), l("button", {
							type: "button",
							onClick: (t) => ae(e.value, g),
							class: "cursor-pointer hover:text-primary-900 dark:hover:text-primary-100"
						}, [f(U(qe), { class: "h-4 w-4" })], 8, Yt)]))), 128))])) : s("", !0),
						f(u, null, {
							default: q(() => [U(p) ? (j(), c("div", {
								key: 0,
								class: C(U(V))
							}, [U(S) ? (j(), c("div", Xt, [f(a, { "custom-class": "animate-spin -ml-1 mr-3 h-12 w-12 text-form-control-text-light dark:text-form-control-text-dark" })])) : U(h).length === 0 ? (j(), c("div", Zt, " No se encontraron datos ")) : (j(), c("div", Qt, [(j(!0), c(n, null, I(U(h), (e) => (j(), c("div", {
								key: e.value,
								onClick: (t) => be(e, t, g),
								class: C(["rounded-lg p-3 border cursor-pointer transition-colors", {
									"border-primary-subtle-light dark:border-primary-subtle-dark bg-primary-100 dark:bg-primary-900/20 hover:bg-primary-200 dark:hover:bg-primary-900/30": ne(e),
									"bg-form-control-bg-light dark:bg-form-control-bg-dark border-default-light dark:border-default-dark hover:bg-form-suggestion-bg-hover-light dark:hover:bg-form-suggestion-bg-hover-dark": !ne(e)
								}])
							}, [l("div", en, [l("div", tn, [e.icon ? (j(), o(z(e.icon), {
								key: 0,
								class: "w-5 h-5 text-form-suggestion-icon-text-light dark:text-form-suggestion-icon-text-dark"
							})) : s("", !0), l("div", nn, [l("span", rn, B(e.label), 1), (j(!0), c(n, null, I(e.subtitles, (e, t) => (j(), c("span", {
								key: t,
								class: "text-xs text-form-supporting-text-light dark:text-form-supporting-text-dark"
							}, B(e), 1))), 128))])]), ne(e) ? (j(), c("div", an, [f(U(Me), { class: "h-6 w-6" })])) : s("", !0)])], 10, $t))), 128))]))], 2)) : s("", !0)]),
							_: 2
						}, 1024)
					]),
					_: 1
				}, 8, [
					"name",
					"rules",
					"modelValue"
				]),
				f(U(le), {
					name: e.name || e.id,
					class: "mt-1 text-sm text-danger-600 dark:text-danger-400"
				}, null, 8, ["name"])
			], 512);
		};
	}
}), sn = {
	debug: !1,
	masked: !1,
	prefix: "",
	suffix: "",
	thousands: ",",
	decimal: ".",
	precision: 2,
	disableNegative: !1,
	disabled: !1,
	min: null,
	max: null,
	setMaxIfBigger: !0,
	allowBlank: !1,
	treatZeroAsBlank: !0,
	minimumNumberOfCharacters: 0,
	modelModifiers: { number: !1 },
	shouldRound: !0,
	focusOnRight: !1,
	lazy: !0
}, cn = ["+", "-"], ln = [
	"decimal",
	"thousands",
	"prefix",
	"suffix"
];
function un(e) {
	return Math.max(0, Math.min(e, 100));
}
function dn(e, t) {
	return e = e.padStart(t + 1, "0"), t === 0 ? e : `${e.slice(0, -t)}.${e.slice(-t)}`;
}
function fn(e) {
	return e = e ? e.toString() : "", e.replace(/\D+/g, "") || "0";
}
function pn(e, t) {
	return e.replace(/(\d)(?=(?:\d{3})+\b)/gm, `$1${t}`);
}
function mn(e, t, n) {
	return t ? e + n + t : e;
}
function hn(e, t) {
	return cn.includes(e) ? (console.warn(`v-money3 "${t}" property don't accept "${e}" as a value.`), !1) : !/\d/g.test(e) || (console.warn(`v-money3 "${t}" property don't accept "${e}" (any number) as a value.`), !1);
}
function gn(e) {
	for (let t of ln) if (!hn(e[t], t)) return !1;
	return !0;
}
function _n(e) {
	for (let t of ln) {
		if (typeof e[t] != "string") {
			e[t] = "";
			continue;
		}
		e[t] = e[t].replace(/\d+/g, "");
		for (let n of cn) e[t] = e[t].replaceAll(n, "");
	}
	return e;
}
function vn(e) {
	return e.length - (e.indexOf(".") + 1);
}
function yn(e) {
	return e.replace(/^(-?)0+(?!\.)(.+)/, "$1$2");
}
function bn(e) {
	return /^-?[\d]+$/g.test(e);
}
function xn(e) {
	return /^-?[\d]+(\.[\d]+)$/g.test(e);
}
function Sn(e, t, n) {
	return t > e.length - 1 ? e : e.substring(0, t) + n + e.substring(t + 1);
}
function Cn(e, t) {
	let n = t - vn(e);
	if (n >= 0) return e;
	let r = e.slice(0, n), i = e.slice(n);
	if (r.charAt(r.length - 1) === "." && (r = r.slice(0, -1)), parseInt(i.charAt(0), 10) >= 5) {
		for (let e = r.length - 1; e >= 0; --e) {
			let t = r.charAt(e);
			if (t !== "." && t !== "-") {
				let n = parseInt(t, 10) + 1;
				if (n < 10) return Sn(r, e, n);
				r = Sn(r, e, "0");
			}
		}
		return `1${r}`;
	}
	return r;
}
function wn(e, t) {
	let n = () => {
		e === document.activeElement && e.setSelectionRange(t, t);
	};
	e === document.activeElement && (n(), setTimeout(n, 1));
}
function Tn(e) {
	return new Event(e, {
		bubbles: !0,
		cancelable: !1
	});
}
function En({ debug: e = !1 }, ...t) {
	e && console.log(...t);
}
function Dn(e) {
	"@babel/helpers - typeof";
	return Dn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, Dn(e);
}
function On(e, t) {
	if (Dn(e) != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (Dn(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function kn(e) {
	var t = On(e, "string");
	return Dn(t) == "symbol" ? t : t + "";
}
function An(e, t, n) {
	return (t = kn(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
var jn = class e {
	constructor(e) {
		An(this, "number", 0n), An(this, "decimal", 0), this.setNumber(e);
	}
	getNumber() {
		return this.number;
	}
	getDecimalPrecision() {
		return this.decimal;
	}
	setNumber(e) {
		this.decimal = 0, typeof e == "bigint" ? this.number = e : typeof e == "number" ? this.setupString(e.toString()) : this.setupString(e);
	}
	toFixed(e = 0, t = !0) {
		let n = this.toString(), r = e - this.getDecimalPrecision();
		if (r > 0) return n.includes(".") || (n += "."), n.padEnd(n.length + r, "0");
		if (r < 0) {
			if (t) return Cn(n, e);
			let i = n.slice(0, r);
			return i.endsWith(".") ? i.slice(0, -1) : i;
		}
		return n;
	}
	toString() {
		let e = this.number.toString();
		if (this.decimal) {
			let t = !1;
			return e.charAt(0) === "-" && (e = e.substring(1), t = !0), e = e.padStart(e.length + this.decimal, "0"), e = `${e.slice(0, -this.decimal)}.${e.slice(-this.decimal)}`, e = yn(e), (t ? "-" : "") + e;
		}
		return e;
	}
	lessThan(e) {
		let [t, n] = this.adjustComparisonNumbers(e);
		return t < n;
	}
	biggerThan(e) {
		let [t, n] = this.adjustComparisonNumbers(e);
		return t > n;
	}
	isEqual(e) {
		let [t, n] = this.adjustComparisonNumbers(e);
		return t === n;
	}
	setupString(e) {
		if (e = yn(e), bn(e)) this.number = BigInt(e);
		else if (xn(e)) this.decimal = vn(e), this.number = BigInt(e.replace(".", ""));
		else throw Error(`BigNumber has received an invalid format for the constructor: ${e}`);
	}
	adjustComparisonNumbers(t) {
		let n;
		n = t instanceof e ? t : new e(t);
		let r = this.getDecimalPrecision() - n.getDecimalPrecision(), i = this.getNumber(), a = n.getNumber();
		return r > 0 ? a = n.getNumber() * 10n ** BigInt(r) : r < 0 && (i = this.getNumber() * 10n ** BigInt(r * -1)), [i, a];
	}
};
function Mn(e, t = sn, n = "") {
	En(t, "utils format() - caller", n), En(t, "utils format() - input1", e);
	let r = un(t.precision);
	if ((e == null || e === "") && t.allowBlank) return "";
	if (e == null) e = "";
	else if (typeof e == "number") e = t.shouldRound ? e.toFixed(r) : e.toFixed(Math.min(r + 1, 100)).slice(0, -1);
	else if (t.modelModifiers && t.modelModifiers.number && bn(e)) e = Number(e).toFixed(r);
	else if (!t.disableNegative && e === "-") return e;
	En(t, "utils format() - input2", e);
	let i = t.disableNegative ? "" : e.indexOf("-") >= 0 ? "-" : "", a = e.replace(t.prefix, "").replace(t.suffix, "");
	En(t, "utils format() - filtered", a), !r && t.thousands !== "." && xn(a) && (a = Cn(a, 0), En(t, "utils format() - !precision && isValidFloat()", a));
	let o = fn(a);
	En(t, "utils format() - numbers", o), En(t, "utils format() - numbersToCurrency", i + dn(o, r));
	let s = new jn(i + dn(o, r));
	En(t, "utils format() - bigNumber1", s.toString()), t.setMaxIfBigger !== !1 && t.max !== null && t.max !== void 0 && t.max !== "" && s.biggerThan(t.max) && s.setNumber(t.max), t.min !== null && t.min !== void 0 && t.min !== "" && s.lessThan(t.min) && s.setNumber(t.min), t.disableNegative && s.lessThan(0) && s.setNumber(0);
	let c = s.toFixed(r, t.shouldRound);
	if (En(t, "utils format() - bigNumber2", s.toFixed(r)), /^0(\.0+)?$/g.test(c) && t.allowBlank && t.treatZeroAsBlank) return "";
	let [l, u] = c.split("."), d = u === void 0 ? 0 : u.length, f = l.charAt(0) === "-", p = (f ? l.slice(1) : l).padStart(t.minimumNumberOfCharacters - d, "0");
	l = (f ? "-" : "") + pn(p, t.thousands);
	let m = t.prefix + mn(l, u, t.decimal) + t.suffix;
	return En(t, "utils format() - output", m), m;
}
function Nn(e, t = sn, n = "") {
	if (En(t, "utils unformat() - caller", n), En(t, "utils unformat() - input", e), !t.disableNegative && e === "-") return En(t, "utils unformat() - return netagive symbol", e), e;
	let r = t.disableNegative ? "" : e.indexOf("-") >= 0 ? "-" : "", i = e.replace(t.prefix, "").replace(t.suffix, "");
	En(t, "utils unformat() - filtered", i);
	let a = fn(i);
	En(t, "utils unformat() - numbers", a);
	let o = new jn(r + dn(a, t.precision));
	En(t, "utils unformat() - bigNumber1", a.toString()), t.setMaxIfBigger !== !1 && t.max !== null && t.max !== void 0 && t.max !== "" && o.biggerThan(t.max) && o.setNumber(t.max), t.min !== null && t.min !== void 0 && t.min !== "" && o.lessThan(t.min) && o.setNumber(t.min), t.disableNegative && o.lessThan(0) && o.setNumber(0);
	let s = o.toFixed(un(t.precision), t.shouldRound);
	return t.modelModifiers && t.modelModifiers.number && (s = parseFloat(s)), En(t, "utils unformat() - output", s), s;
}
var Pn = [
	"precision",
	"decimal",
	"thousands",
	"prefix",
	"suffix",
	"min",
	"max",
	"setMaxIfBigger",
	"allowBlank",
	"treatZeroAsBlank",
	"minimumNumberOfCharacters",
	"shouldRound",
	"modelModifiers"
], Fn = "__v_money3_last_valid__", In = "__v_money3_is_wrapper__", Ln = "__v_money3_synth__", Rn = (e, t, n) => {
	if (En(t, "directive setValue() - caller", n), !gn(t)) {
		En(t, "directive setValue() - validateRestrictedOptions() return false. Stopping here...", e.value);
		return;
	}
	let r = e.value.length - (e.selectionEnd || 0), i = Mn(e.value, t, n);
	if (t.setMaxIfBigger === !1 && t.max !== null && t.max !== void 0 && t.max !== "") {
		let n = Nn(i, t, "directive setValue overflow check");
		if (new jn(String(n)).biggerThan(t.max)) {
			let t = e[Fn];
			typeof t == "string" && t !== e.value && (e.value = t);
			return;
		}
	}
	if (i === e.value) {
		let t = e[Fn];
		e[Fn] = i, t !== void 0 && t !== i && e.dispatchEvent(Tn("change"));
		return;
	}
	if (e.value = i, e[Fn] = i, r = Math.max(r, t.suffix.length), r = e.value.length - r, r = Math.max(r, t.prefix.length), wn(e, r), e.dispatchEvent(Tn("change")), e[In]) {
		let t = new Event("input", { bubbles: !1 });
		t[Ln] = !0, e.dispatchEvent(t);
	}
}, zn = (e, t) => {
	let n = e.currentTarget, r = e.code === "Backspace" || e.code === "Delete", i = n.value.length - (n.selectionEnd || 0) === 0;
	En(t, "directive onkeydown() - el.value", n.value), En(t, "directive onkeydown() - backspacePressed", r), En(t, "directive onkeydown() - isAtEndPosition", i), t.allowBlank && t.treatZeroAsBlank && r && i && parseFloat(String(Nn(n.value, t, "directive onkeydown allowBlank"))) === 0 && (En(t, "directive onkeydown() - set el.value = \"\"", n.value), n.value = "", n.dispatchEvent(Tn("change"))), En(t, "directive onkeydown() - e.key", e.key), e.key === "+" && n.value.indexOf("-") >= 0 && (En(t, "directive onkeydown() - flipping sign on el.value", n.value), n.value = n.value.replace("-", ""), Rn(n, t, "directive onkeydown +"));
}, Bn = (e, t) => {
	if (e[Ln]) return;
	let n = e.currentTarget;
	En(t, "directive oninput()", n.value), /^[1-9]$/.test(n.value) && (n.value = dn(n.value, un(t.precision)), En(t, "directive oninput() - is 1-9", n.value)), Rn(n, t, "directive oninput");
}, Vn = (e, t) => {
	let n = e.currentTarget;
	En(t, "directive onFocus()", n.value), t.focusOnRight && wn(n, n.value.length - t.suffix.length);
}, Hn = (e) => {
	if (e.tagName.toLocaleUpperCase() !== "INPUT") {
		let t = e.getElementsByTagName("input");
		if (t.length !== 1) throw Error(`v-money3 requires 1 input, found ${t.length} elements.`);
		return t[0];
	}
	return e;
}, Un = (e, t) => {
	e.onkeydown = (e) => {
		zn(e, t);
	}, e.oninput = (e) => {
		Bn(e, t);
	}, e.onfocus = (e) => {
		Vn(e, t);
	};
};
function Wn(e, t) {
	return e ? Pn.some((n) => JSON.stringify(e[n]) !== JSON.stringify(t[n])) : !1;
}
var Gn = "__v_money3_input__";
function Kn(e) {
	let t = e[Gn];
	if (t) return t;
	let n = Hn(e);
	return e[Gn] = n, n;
}
var qn = {
	mounted(e, t) {
		if (!t.value) return;
		let n = _n({
			...sn,
			...t.value
		});
		En(n, "directive mounted() - opt", n);
		let r = Kn(e);
		r[In] = e !== r, Un(r, n), En(n, "directive mounted() - el.value", r.value), Rn(r, n, "directive mounted");
	},
	updated(e, t) {
		if (!t.value) return;
		let n = _n({
			...sn,
			...t.value
		});
		En(n, "directive updated() - opt", n), En(n, "directive updated() - host.value", e.value);
		let r = Kn(e);
		if (r[In] = e !== r, Mn(r.value, n, "directive updated check") !== r.value) {
			if (Wn(t.oldValue ? _n({
				...sn,
				...t.oldValue
			}) : null, n) && r.value !== "") {
				console.warn("v-money3: runtime change of format options on the bare directive is unsupported and was skipped to avoid corrupting the value. Re-mount the directive or use the Money3 component instead.");
				return;
			}
			Rn(r, n, "directive updated");
		}
	},
	beforeUnmount(e) {
		let t = e[Gn] || e;
		t.onkeydown = null, t.oninput = null, t.onfocus = null, delete t[In], delete e[Gn];
	}
}, Jn = Object.defineProperty, Yn = (e, t, n) => t in e ? Jn(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Xn = (e, t, n) => Yn(e, typeof t == "symbol" ? t : t + "", n), Zn = {
	"#": { pattern: /[0-9]/ },
	"@": { pattern: /[a-zA-Z]/ },
	"*": { pattern: /[a-zA-Z0-9]/ }
}, Qn = (e, t, n) => e.replaceAll(t, "").replace(n, ".").replace("..", ".").replace(/[^.\d]/g, ""), $n = (e, t, n) => new Intl.NumberFormat(n.number?.locale ?? "en", {
	minimumFractionDigits: e,
	maximumFractionDigits: t,
	roundingMode: "trunc"
}), er = (e, t = !0, n) => {
	let r = n.number?.unsigned !== !0 && e.startsWith("-") ? "-" : "", i = n.number?.fraction ?? 0, a = $n(0, i, n), o = a.formatToParts(1000.12), s = o.find((e) => e.type === "group")?.value ?? " ", c = o.find((e) => e.type === "decimal")?.value ?? ".", l = Qn(e, s, c);
	if (Number.isNaN(parseFloat(l))) return r;
	let u = l.split(".");
	u[1] != null && u[1].length >= 1 && (a = $n(u[1].length <= i ? u[1].length : i, i, n));
	let d = a.format(parseFloat(l));
	return t ? i > 0 && l.endsWith(".") && !l.slice(0, -1).includes(".") && (d += c) : d = Qn(d, s, c), r + d;
}, tr = (e) => JSON.parse(e.replaceAll("'", "\"")), nr = (e, t = {}) => {
	let n = { ...t };
	e.dataset.maska != null && e.dataset.maska !== "" && (n.mask = ir(e.dataset.maska)), e.dataset.maskaEager != null && (n.eager = rr(e.dataset.maskaEager)), e.dataset.maskaReversed != null && (n.reversed = rr(e.dataset.maskaReversed)), e.dataset.maskaTokensReplace != null && (n.tokensReplace = rr(e.dataset.maskaTokensReplace)), e.dataset.maskaTokens != null && (n.tokens = ar(e.dataset.maskaTokens));
	let r = {};
	return e.dataset.maskaNumberLocale != null && (r.locale = e.dataset.maskaNumberLocale), e.dataset.maskaNumberFraction != null && (r.fraction = parseInt(e.dataset.maskaNumberFraction)), e.dataset.maskaNumberUnsigned != null && (r.unsigned = rr(e.dataset.maskaNumberUnsigned)), (e.dataset.maskaNumber != null || Object.values(r).length > 0) && (n.number = r), n;
}, rr = (e) => e === "" || !!JSON.parse(e), ir = (e) => e.startsWith("[") && e.endsWith("]") ? tr(e) : e, ar = (e) => {
	if (e.startsWith("{") && e.endsWith("}")) return tr(e);
	let t = {};
	return e.split("|").forEach((e) => {
		let n = e.split(":");
		t[n[0]] = {
			pattern: or() ? new RegExp(n[1], "u") : new RegExp(n[1]),
			optional: n[2] === "optional",
			multiple: n[2] === "multiple",
			repeated: n[2] === "repeated"
		};
	}), t;
}, or = () => {
	try {
		return !0;
	} catch {
		return !1;
	}
}, sr = class {
	constructor(e = {}) {
		Xn(this, "opts", {}), Xn(this, "memo", /* @__PURE__ */ new Map());
		let t = { ...e };
		if (t.tokens != null) {
			t.tokens = t.tokensReplace ? { ...t.tokens } : {
				...Zn,
				...t.tokens
			};
			for (let e of Object.values(t.tokens)) typeof e.pattern == "string" && (e.pattern = or() ? new RegExp(e.pattern, "u") : new RegExp(e.pattern));
		} else t.tokens = Zn;
		Array.isArray(t.mask) && (t.mask = t.mask.length > 1 ? [...t.mask].sort((e, t) => e.length - t.length) : t.mask[0] ?? ""), t.mask === "" && (t.mask = null), this.opts = t;
	}
	masked(e) {
		return this.process(String(e), this.findMask(String(e)));
	}
	unmasked(e) {
		return this.process(String(e), this.findMask(String(e)), !1);
	}
	isEager() {
		return this.opts.eager === !0;
	}
	isReversed() {
		return this.opts.reversed === !0;
	}
	completed(e) {
		let t = this.findMask(String(e));
		if (this.opts.mask == null || t == null) return !1;
		let n = this.process(String(e), t).length;
		return typeof this.opts.mask == "string" ? n >= this.opts.mask.length : n >= t.length;
	}
	findMask(e) {
		let t = this.opts.mask;
		if (t == null) return null;
		if (typeof t == "string") return t;
		if (typeof t == "function") return t(e);
		let n = this.process(e, t.slice(-1).pop() ?? "", !1);
		return t.find((t) => this.process(e, t, !1).length >= n.length) ?? "";
	}
	escapeMask(e) {
		let t = [], n = [];
		return e.split("").forEach((r, i) => {
			r === "!" && e[i - 1] !== "!" ? n.push(i - n.length) : t.push(r);
		}), {
			mask: t.join(""),
			escaped: n
		};
	}
	process(e, t, n = !0) {
		if (this.opts.number != null) return er(e, n, this.opts);
		if (t == null) return e;
		let r = `v=${e},mr=${t},m=${+!!n}`;
		if (this.memo.has(r)) return this.memo.get(r);
		let { mask: i, escaped: a } = this.escapeMask(t), o = [], s = this.opts.tokens == null ? {} : this.opts.tokens, c = this.isReversed() ? -1 : 1, l = this.isReversed() ? "unshift" : "push", u = this.isReversed() ? 0 : i.length - 1, d = this.isReversed() ? () => h > -1 && g > -1 : () => h < i.length && g < e.length, f = (e) => !this.isReversed() && e <= u || this.isReversed() && e >= u, p, m = -1, h = this.isReversed() ? i.length - 1 : 0, g = this.isReversed() ? e.length - 1 : 0, _ = !1;
		for (; d();) {
			let t = i.charAt(h), r = s[t], d = r?.transform == null ? e.charAt(g) : r.transform(e.charAt(g));
			if (!a.includes(h) && r != null ? (d.match(r.pattern) == null ? r.multiple ? _ &&= (h += c, g -= c, !1) : d === p ? p = void 0 : r.optional && (h += c, g -= c) : (o[l](d), r.repeated ? (m === -1 ? m = h : h === u && h !== m && (h = m - c), u === m && (h -= c)) : r.multiple && (_ = !0, h -= c), h += c), g += c) : (n && !this.isEager() && o[l](t), d === t && !this.isEager() ? g += c : p = t, this.isEager() || (h += c)), this.isEager()) for (; f(h) && (s[i.charAt(h)] == null || a.includes(h));) {
				if (n) {
					if (o[l](i.charAt(h)), e.charAt(g) === i.charAt(h)) {
						h += c, g += c;
						continue;
					}
				} else i.charAt(h) === e.charAt(g) && (g += c);
				h += c;
			}
		}
		return this.memo.set(r, o.join("")), this.memo.get(r);
	}
}, cr = class {
	constructor(e, t = {}) {
		Xn(this, "items", /* @__PURE__ */ new Map()), Xn(this, "eventAbortController"), Xn(this, "onInput", (e) => {
			if (e instanceof CustomEvent && e.type === "input" && !e.isTrusted && !e.bubbles) return;
			let t = e.target, n = this.items.get(t);
			if (n === void 0) return;
			let r = "inputType" in e && e.inputType.startsWith("delete"), i = n.isEager(), a = r && i && n.unmasked(t.value) === "" ? "" : t.value;
			this.fixCursor(t, r, () => this.setValue(t, a));
		}), this.options = t, this.eventAbortController = new AbortController(), this.init(this.getInputs(e));
	}
	update(e = {}) {
		this.options = { ...e }, this.init(Array.from(this.items.keys()));
	}
	updateValue(e) {
		e.value !== "" && e.value !== this.processInput(e)?.masked && this.setValue(e, e.value);
	}
	destroy() {
		this.eventAbortController.abort(), this.items.clear();
	}
	init(e) {
		let t = this.getOptions(this.options);
		for (let n of e) {
			if (!this.items.has(n)) {
				let { signal: e } = this.eventAbortController;
				n.addEventListener("input", this.onInput, {
					capture: !0,
					signal: e
				});
			}
			let e = new sr(nr(n, t));
			this.items.set(n, e), queueMicrotask(() => this.updateValue(n)), n.selectionStart === null && e.isEager() && console.warn("Maska: input of `%s` type is not supported", n.type);
		}
	}
	getInputs(e) {
		return typeof e == "string" ? Array.from(document.querySelectorAll(e)) : "length" in e ? Array.from(e) : [e];
	}
	getOptions(e) {
		let { onMaska: t, preProcess: n, postProcess: r, ...i } = e;
		return i;
	}
	fixCursor(e, t, n) {
		let r = e.selectionStart, i = e.value;
		if (n(), r === null || r === i.length && !t) return;
		let a = e.value, o = i.slice(0, r), s = a.slice(0, r), c = this.processInput(e, o)?.unmasked, l = this.processInput(e, s)?.unmasked;
		if (c === void 0 || l === void 0) return;
		let u = r;
		o !== s && (u += t ? a.length - i.length : c.length - l.length), e.setSelectionRange(u, u);
	}
	setValue(e, t) {
		let n = this.processInput(e, t);
		n !== void 0 && (e.value = n.masked, this.options.onMaska != null && (Array.isArray(this.options.onMaska) ? this.options.onMaska.forEach((e) => e(n)) : this.options.onMaska(n)), e.dispatchEvent(new CustomEvent("maska", { detail: n })), e.dispatchEvent(new CustomEvent("input", { detail: n.masked })));
	}
	processInput(e, t) {
		let n = this.items.get(e);
		if (n === void 0) return;
		let r = t ?? e.value;
		this.options.preProcess != null && (r = this.options.preProcess(r));
		let i = n.masked(r);
		return this.options.postProcess != null && (i = this.options.postProcess(i)), {
			masked: i,
			unmasked: n.unmasked(r),
			completed: n.completed(r)
		};
	}
}, lr = /* @__PURE__ */ new WeakMap(), ur = (e, t) => {
	if (e.arg == null || e.instance == null) return;
	let n = "setup" in e.instance.$.type;
	e.arg in e.instance ? e.instance[e.arg] = t : n && console.warn("Maska: please expose `%s` using defineExpose", e.arg);
}, dr = (e, t) => {
	var n;
	let r = e instanceof HTMLInputElement ? e : e.querySelector("input");
	if (r == null || r?.type === "file") return;
	let i = {};
	if (t.value != null && (i = typeof t.value == "string" ? { mask: t.value } : { ...t.value }), t.arg != null) {
		let e = (e) => {
			ur(t, t.modifiers.unmasked ? e.unmasked : t.modifiers.completed ? e.completed : e.masked);
		};
		i.onMaska = i.onMaska == null ? e : Array.isArray(i.onMaska) ? [...i.onMaska, e] : [i.onMaska, e];
	}
	lr.has(r) ? (n = lr.get(r)) == null || n.update(i) : lr.set(r, new cr(r, i));
}, fr = Math.min, pr = Math.max, mr = Math.round, hr = Math.floor, gr = (e) => ({
	x: e,
	y: e
}), _r = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function vr(e, t, n) {
	return pr(e, fr(t, n));
}
function yr(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function br(e) {
	return e.split("-")[0];
}
function xr(e) {
	return e.split("-")[1];
}
function Sr(e) {
	return e === "x" ? "y" : "x";
}
function Cr(e) {
	return e === "y" ? "height" : "width";
}
function wr(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function Tr(e) {
	return Sr(wr(e));
}
function Er(e, t, n) {
	n === void 0 && (n = !1);
	let r = xr(e), i = Tr(e), a = Cr(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
	return t.reference[a] > t.floating[a] && (o = Fr(o)), [o, Fr(o)];
}
function Dr(e) {
	let t = Fr(e);
	return [
		Or(e),
		t,
		Or(t)
	];
}
function Or(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var kr = ["left", "right"], Ar = ["right", "left"], jr = ["top", "bottom"], Mr = ["bottom", "top"];
function Nr(e, t, n) {
	switch (e) {
		case "top":
		case "bottom": return n ? t ? Ar : kr : t ? kr : Ar;
		case "left":
		case "right": return t ? jr : Mr;
		default: return [];
	}
}
function Pr(e, t, n, r) {
	let i = xr(e), a = Nr(br(e), n === "start", r);
	return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(Or)))), a;
}
function Fr(e) {
	let t = br(e);
	return _r[t] + e.slice(t.length);
}
function Ir(e) {
	return {
		top: e.top ?? 0,
		right: e.right ?? 0,
		bottom: e.bottom ?? 0,
		left: e.left ?? 0
	};
}
function Lr(e) {
	return typeof e == "number" ? {
		top: e,
		right: e,
		bottom: e,
		left: e
	} : Ir(e);
}
function Rr(e) {
	let { x: t, y: n, width: r, height: i } = e;
	return {
		width: r,
		height: i,
		top: n,
		left: t,
		right: t + r,
		bottom: n + i,
		x: t,
		y: n
	};
}
//#endregion
//#region node_modules/.pnpm/@floating-ui+core@1.8.0/node_modules/@floating-ui/core/dist/floating-ui.core.mjs
function zr(e, t, n) {
	let { reference: r, floating: i } = e, a = wr(t), o = Tr(t), s = Cr(o), c = br(t), l = a === "y", u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p;
	switch (c) {
		case "top":
			p = {
				x: u,
				y: r.y - i.height
			};
			break;
		case "bottom":
			p = {
				x: u,
				y: r.y + r.height
			};
			break;
		case "right":
			p = {
				x: r.x + r.width,
				y: d
			};
			break;
		case "left":
			p = {
				x: r.x - i.width,
				y: d
			};
			break;
		default: p = {
			x: r.x,
			y: r.y
		};
	}
	let m = xr(t);
	return m && (p[o] += f * (m === "end" ? 1 : -1) * (n && l ? -1 : 1)), p;
}
async function Br(e, t) {
	t === void 0 && (t = {});
	let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = "clippingAncestors", rootBoundary: l = "viewport", elementContext: u = "floating", altBoundary: d = !1, padding: f = 0 } = yr(t, e), p = Lr(f), m = o[d ? u === "floating" ? "reference" : "floating" : u], h = Rr(await i.getClippingRect({
		element: await (i.isElement == null ? void 0 : i.isElement(m)) ?? !0 ? m : m.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(o.floating)),
		boundary: c,
		rootBoundary: l,
		strategy: s
	})), g = u === "floating" ? {
		x: n,
		y: r,
		width: a.floating.width,
		height: a.floating.height
	} : a.reference, _ = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(o.floating)), v = await (i.isElement == null ? void 0 : i.isElement(_)) && await (i.getScale == null ? void 0 : i.getScale(_)) || {
		x: 1,
		y: 1
	}, y = Rr(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
		elements: o,
		rect: g,
		offsetParent: _,
		strategy: s
	}) : g);
	return {
		top: (h.top - y.top + p.top) / v.y,
		bottom: (y.bottom - h.bottom + p.bottom) / v.y,
		left: (h.left - y.left + p.left) / v.x,
		right: (y.right - h.right + p.right) / v.x
	};
}
var Vr = 50, Hr = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: Br
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = zr(l, r, c), f = r, p = 0, m = {};
	for (let n = 0; n < a.length; n++) {
		let h = a[n];
		if (!h) continue;
		let { name: g, fn: _ } = h, { x: v, y, data: b, reset: x } = await _({
			x: u,
			y: d,
			initialPlacement: r,
			placement: f,
			strategy: i,
			middlewareData: m,
			rects: l,
			platform: s,
			elements: {
				reference: e,
				floating: t
			}
		});
		u = v ?? u, d = y ?? d, m[g] = {
			...m[g],
			...b
		}, x && p < Vr && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = zr(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, Ur = (e) => ({
	name: "arrow",
	options: e,
	async fn(t) {
		let { x: n, y: r, placement: i, rects: a, platform: o, elements: s, middlewareData: c } = t, { element: l, padding: u = 0 } = yr(e, t) || {};
		if (l == null) return {};
		let d = Lr(u), f = {
			x: n,
			y: r
		}, p = Tr(i), m = Cr(p), h = await o.getDimensions(l), g = p === "y", _ = g ? "top" : "left", v = g ? "bottom" : "right", y = g ? "clientHeight" : "clientWidth", b = a.reference[m] + a.reference[p] - f[p] - a.floating[m], x = f[p] - a.reference[p], S = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(l)), C = S ? S[y] : 0;
		(!C || !await (o.isElement == null ? void 0 : o.isElement(S))) && (C = s.floating[y] || a.floating[m]);
		let w = b / 2 - x / 2, T = C / 2 - h[m] / 2 - 1, E = fr(d[_], T), D = fr(d[v], T), O = C - h[m] - D, k = C / 2 - h[m] / 2 + w, A = vr(E, k, O), j = !c.arrow && xr(i) != null && k !== A && a.reference[m] / 2 - (k < E ? E : D) - h[m] / 2 < 0, M = j ? k < E ? k - E : k - O : 0;
		return {
			[p]: f[p] + M,
			data: {
				[p]: A,
				centerOffset: k - A - M,
				...j && { alignmentOffset: M }
			},
			reset: j
		};
	}
}), Wr = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n;
			let { placement: r, middlewareData: i, rects: a, initialPlacement: o, platform: s, elements: c } = t, { mainAxis: l = !0, crossAxis: u = !0, fallbackPlacements: d, fallbackStrategy: f = "bestFit", fallbackAxisSideDirection: p = "none", flipAlignment: m = !0, ...h } = yr(e, t);
			if ((n = i.arrow) != null && n.alignmentOffset) return {};
			let g = br(r), _ = wr(o), v = br(o) === o, y = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), b = d || (v || !m ? [Fr(o)] : Dr(o)), x = p !== "none";
			!d && x && b.push(...Pr(o, m, p, y));
			let S = [o, ...b], C = await s.detectOverflow(t, h), w = [], T = i.flip?.overflows || [];
			if (l && w.push(C[g]), u) {
				let e = Er(r, a, y);
				w.push(C[e[0]], C[e[1]]);
			}
			if (T = [...T, {
				placement: r,
				overflows: w
			}], !w.every((e) => e <= 0)) {
				let e = (i.flip?.index || 0) + 1, t = S[e];
				if (t && (u !== "alignment" || _ === wr(t) || T.every((e) => wr(e.placement) !== _ || e.overflows[0] > 0))) return {
					data: {
						index: e,
						overflows: T
					},
					reset: { placement: t }
				};
				let n = T.filter((e) => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]?.placement;
				if (!n) switch (f) {
					case "bestFit": {
						let e = T.filter((e) => {
							if (x) {
								let t = wr(e.placement);
								return t === _ || t === "y";
							}
							return !0;
						}).map((e) => [e.placement, e.overflows.filter((e) => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]?.[0];
						e && (n = e);
						break;
					}
					case "initialPlacement": n = o;
				}
				if (r !== n) return { reset: { placement: n } };
			}
			return {};
		}
	};
}, Gr = /*#__PURE__*/ new Set(["left", "top"]);
async function Kr(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = br(n), s = xr(n), c = wr(n) === "y", l = Gr.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = yr(t, e), { mainAxis: f, crossAxis: p, alignmentAxis: m } = typeof d == "number" ? {
		mainAxis: d,
		crossAxis: 0,
		alignmentAxis: null
	} : {
		mainAxis: d.mainAxis || 0,
		crossAxis: d.crossAxis || 0,
		alignmentAxis: d.alignmentAxis
	};
	return s && typeof m == "number" && (p = s === "end" ? m * -1 : m), c ? {
		x: p * u,
		y: f * l
	} : {
		x: f * l,
		y: p * u
	};
}
var qr = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await Kr(t, e);
			return a === o.offset?.placement && (n = o.arrow) != null && n.alignmentOffset ? {} : {
				x: r + s.x,
				y: i + s.y,
				data: {
					...s,
					placement: a
				}
			};
		}
	};
}, Jr = function(e) {
	return e === void 0 && (e = {}), {
		name: "shift",
		options: e,
		async fn(t) {
			let { x: n, y: r, placement: i, platform: a } = t, { mainAxis: o = !0, crossAxis: s = !1, limiter: c = { fn: (e) => {
				let { x: t, y: n } = e;
				return {
					x: t,
					y: n
				};
			} }, ...l } = yr(e, t), u = {
				x: n,
				y: r
			}, d = await a.detectOverflow(t, l), f = wr(i), p = Sr(f), m = u[p], h = u[f], g = (e, t) => vr(t + d[e === "y" ? "top" : "left"], t, t - d[e === "y" ? "bottom" : "right"]);
			o && (m = g(p, m)), s && (h = g(f, h));
			let _ = c.fn({
				...t,
				[p]: m,
				[f]: h
			});
			return {
				..._,
				data: {
					x: _.x - n,
					y: _.y - r,
					enabled: {
						[p]: o,
						[f]: s
					}
				}
			};
		}
	};
};
//#endregion
//#region node_modules/.pnpm/@floating-ui+utils@0.2.12/node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function Yr() {
	return typeof window < "u";
}
function Xr(e) {
	return $r(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Zr(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function Qr(e) {
	return (($r(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function $r(e) {
	return Yr() ? e instanceof Node || e instanceof Zr(e).Node : !1;
}
function ei(e) {
	return Yr() ? e instanceof Element || e instanceof Zr(e).Element : !1;
}
function ti(e) {
	return Yr() ? e instanceof HTMLElement || e instanceof Zr(e).HTMLElement : !1;
}
function ni(e) {
	return !Yr() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Zr(e).ShadowRoot;
}
function ri(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = mi(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function ii(e) {
	return /^(table|td|th)$/.test(Xr(e));
}
function ai(e) {
	try {
		if (e.matches(":popover-open")) return !0;
	} catch {}
	try {
		return e.matches(":modal");
	} catch {
		return !1;
	}
}
var oi = /transform|translate|scale|rotate|perspective|filter/, si = /paint|layout|strict|content/, ci = (e) => !!e && e !== "none", li;
function ui(e) {
	let t = ei(e) ? mi(e) : e;
	return ci(t.transform) || ci(t.translate) || ci(t.scale) || ci(t.rotate) || ci(t.perspective) || !fi() && (ci(t.backdropFilter) || ci(t.filter)) || oi.test(t.willChange || "") || si.test(t.contain || "");
}
function di(e) {
	let t = gi(e);
	for (; ti(t) && !pi(t);) {
		if (ui(t)) return t;
		if (ai(t)) return null;
		t = gi(t);
	}
	return null;
}
function fi() {
	return li ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none"), li;
}
function pi(e) {
	return /^(html|body|#document)$/.test(Xr(e));
}
function mi(e) {
	return Zr(e).getComputedStyle(e);
}
function hi(e) {
	return ei(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function gi(e) {
	if (Xr(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || ni(e) && e.host || Qr(e);
	return ni(t) ? t.host : t;
}
function _i(e) {
	let t = gi(e);
	return pi(t) ? (e.ownerDocument || e).body : ti(t) && ri(t) ? t : _i(t);
}
function vi(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = _i(e), i = r === e.ownerDocument?.body, a = Zr(r);
	if (i) {
		let e = yi(a);
		return t.concat(a, a.visualViewport || [], ri(r) ? r : [], e && n ? vi(e) : []);
	}
	return t.concat(r, vi(r, [], n));
}
function yi(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
//#endregion
//#region node_modules/.pnpm/@floating-ui+dom@1.8.0/node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
function bi(e) {
	let t = mi(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = ti(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = mr(n) !== a || mr(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function xi(e) {
	return ei(e) ? e : e.contextElement;
}
function Si(e) {
	let t = xi(e);
	if (!ti(t)) return gr(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = bi(t), o = (a ? mr(n.width) : n.width) / r, s = (a ? mr(n.height) : n.height) / i;
	return (!o || !Number.isFinite(o)) && (o = 1), (!s || !Number.isFinite(s)) && (s = 1), {
		x: o,
		y: s
	};
}
var Ci = /*#__PURE__*/ gr(0);
function wi(e) {
	let t = Zr(e);
	return !fi() || !t.visualViewport ? Ci : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function Ti(e, t, n) {
	return t === void 0 && (t = !1), !!n && t && n === Zr(e);
}
function Ei(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = xi(e), o = gr(1);
	t && (r ? ei(r) && (o = Si(r)) : o = Si(e));
	let s = Ti(a, n, r) ? wi(a) : gr(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a && r) {
		let e = Zr(a), t = ei(r) ? Zr(r) : r, n = e, i = yi(n);
		for (; i && t !== n;) {
			let e = Si(i), t = i.getBoundingClientRect(), r = mi(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = Zr(i), i = yi(n);
		}
	}
	return Rr({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function Di(e, t) {
	let n = hi(e).scrollLeft;
	return t ? t.left + n : Ei(Qr(e)).left + n;
}
function Oi(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - Di(e, n),
		y: n.top + t.scrollTop
	};
}
function ki(e) {
	let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = Qr(r), s = t ? ai(t.floating) : !1;
	if (r === o || s && a) return n;
	let c = {
		scrollLeft: 0,
		scrollTop: 0
	}, l = gr(1), u = gr(0), d = ti(r);
	if ((d || !a) && ((Xr(r) !== "body" || ri(o)) && (c = hi(r)), d)) {
		let e = Ei(r);
		l = Si(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop;
	}
	let f = o && !d && !a ? Oi(o, c) : gr(0);
	return {
		width: n.width * l.x,
		height: n.height * l.y,
		x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
		y: n.y * l.y - c.scrollTop * l.y + u.y + f.y
	};
}
function Ai(e) {
	return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function ji(e) {
	let t = hi(e), n = e.ownerDocument.body, r = pr(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), i = pr(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight), a = -t.scrollLeft + Di(e), o = -t.scrollTop;
	return mi(n).direction === "rtl" && (a += pr(e.clientWidth, n.clientWidth) - r), {
		width: r,
		height: i,
		x: a,
		y: o
	};
}
var Mi = 25;
function Ni(e, t, n) {
	n === void 0 && (n = "viewport");
	let r = n === "layoutViewport", i = Zr(e), a = Qr(e), o = i.visualViewport, s = a.clientWidth, c = a.clientHeight, l = 0, u = 0;
	if (o) {
		let e = !fi() || t === "fixed";
		r ? e || (l = -o.offsetLeft, u = -o.offsetTop) : (s = o.width, c = o.height, e && (l = o.offsetLeft, u = o.offsetTop));
	}
	if (Di(a) <= 0) {
		let e = a.ownerDocument, t = e.body, n = getComputedStyle(t), r = e.compatMode === "CSS1Compat" && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0, i = Math.abs(a.clientWidth - t.clientWidth - r), o = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? i / 2 : i;
		o <= Mi && (s -= o);
	}
	return {
		width: s,
		height: c,
		x: l,
		y: u
	};
}
function Pi(e, t) {
	let n = Ei(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = Si(e);
	return {
		width: e.clientWidth * a.x,
		height: e.clientHeight * a.y,
		x: i * a.x,
		y: r * a.y
	};
}
function Fi(e, t, n) {
	let r;
	if (t === "viewport" || t === "layoutViewport") r = Ni(e, n, t);
	else if (t === "document") r = ji(Qr(e));
	else if (ei(t)) r = Pi(t, n);
	else {
		let n = wi(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return Rr(r);
}
function Ii(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = vi(e, [], !1).filter((e) => ei(e) && Xr(e) !== "body"), i = null, a = mi(e).position === "fixed", o = a ? gi(e) : e;
	for (; ei(o) && !pi(o);) {
		let e = mi(o), t = ui(o), n = i ? i.position : a ? "fixed" : "";
		!t && (n === "fixed" || n === "absolute" && e.position === "static") ? r = r.filter((e) => e !== o) : i = e, o = gi(o);
	}
	return t.set(e, r), r;
}
function Li(e) {
	let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? ai(t) ? [] : Ii(t, this._c) : [].concat(n), r], o = Fi(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
	for (let e = 1; e < a.length; e++) {
		let n = Fi(t, a[e], i);
		s = pr(n.top, s), c = fr(n.right, c), l = fr(n.bottom, l), u = pr(n.left, u);
	}
	return {
		width: c - u,
		height: l - s,
		x: u,
		y: s
	};
}
function Ri(e) {
	let { width: t, height: n } = bi(e);
	return {
		width: t,
		height: n
	};
}
function zi(e, t, n) {
	let r = ti(t), i = Qr(t), a = n === "fixed", o = Ei(e, !0, a, t), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = gr(0);
	if ((r || !a) && ((Xr(t) !== "body" || ri(i)) && (s = hi(t)), r)) {
		let e = Ei(t, !0, a, t);
		c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop;
	}
	!r && i && (c.x = Di(i));
	let l = i && !r && !a ? Oi(i, s) : gr(0);
	return {
		x: o.left + s.scrollLeft - c.x - l.x,
		y: o.top + s.scrollTop - c.y - l.y,
		width: o.width,
		height: o.height
	};
}
function Bi(e) {
	return mi(e).position === "static";
}
function Vi(e, t) {
	if (!ti(e) || mi(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return Qr(e) === n && (n = n.ownerDocument.body), n;
}
function Hi(e, t) {
	let n = Zr(e);
	if (ai(e)) return n;
	if (!ti(e)) {
		let t = gi(e);
		for (; t && !pi(t);) {
			if (ei(t) && !Bi(t)) return t;
			t = gi(t);
		}
		return n;
	}
	let r = Vi(e, t);
	for (; r && ii(r) && Bi(r);) r = Vi(r, t);
	return r && pi(r) && Bi(r) && !ui(r) ? n : r || di(e) || n;
}
var Ui = async function(e) {
	let t = this.getOffsetParent || Hi, n = this.getDimensions, r = await n(e.floating);
	return {
		reference: zi(e.reference, await t(e.floating), e.strategy),
		floating: {
			x: 0,
			y: 0,
			width: r.width,
			height: r.height
		}
	};
};
function Wi(e) {
	return mi(e).direction === "rtl";
}
var Gi = {
	convertOffsetParentRelativeRectToViewportRelativeRect: ki,
	getDocumentElement: Qr,
	getClippingRect: Li,
	getOffsetParent: Hi,
	getElementRects: Ui,
	getClientRects: Ai,
	getDimensions: Ri,
	getScale: Si,
	isElement: ei,
	isRTL: Wi
};
function Ki(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function qi(e, t, n) {
	let r = null, i, a = Qr(e);
	function o() {
		var e;
		clearTimeout(i), (e = r) == null || e.disconnect(), r = null;
	}
	function s(n, c) {
		n === void 0 && (n = !1), c === void 0 && (c = 1), o();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (n || t(), !f || !p) return;
		let m = hr(d), h = hr(a.clientWidth - (u + f)), g = hr(a.clientHeight - (d + p)), _ = hr(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: pr(0, fr(1, c)) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (!Ki(l, e.getBoundingClientRect())) return s();
			if (n !== c) {
				if (!y) return s();
				n ? s(!1, n) : i = setTimeout(() => {
					s(!1, 1e-7);
				}, 1e3);
			}
			y = !1;
		}
		try {
			r = new IntersectionObserver(b, {
				...v,
				root: a.ownerDocument
			});
		} catch {
			r = new IntersectionObserver(b, v);
		}
		r.observe(e);
	}
	let c = Zr(e), l = () => s(n);
	return c.addEventListener("resize", l), s(!0), () => {
		c.removeEventListener("resize", l), o();
	};
}
function Ji(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = xi(e), u = i || a ? [...l ? vi(l) : [], ...t ? vi(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n), a && e.addEventListener("resize", n);
	});
	let d = l && s ? qi(l, n, a) : null, f = -1, p = null;
	o && (p = new ResizeObserver((e) => {
		let [r] = e;
		r && r.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		})), n();
	}), l && !c && p.observe(l), t && p.observe(t));
	let m, h = c ? Ei(e) : null;
	c && g();
	function g() {
		let t = Ei(e);
		h && !Ki(h, t) && n(), h = t, m = requestAnimationFrame(g);
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && cancelAnimationFrame(m);
	};
}
var Yi = qr, Xi = Jr, Zi = Wr, Qi = Ur, $i = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = n ?? {}, a = {
		...Gi,
		...i.platform,
		_c: r
	};
	return Hr(e, t, {
		...i,
		platform: a
	});
}, ea = /* @__PURE__ */ Ce({
	Vue: () => t,
	Vue2: () => void 0,
	del: () => ia,
	install: () => na,
	isVue2: () => !1,
	isVue3: () => !0,
	set: () => ra
});
import * as ta from "vue";
Te(ea, ta);
function na() {}
function ra(e, t, n) {
	return Array.isArray(e) ? (e.length = Math.max(e.length, t), e.splice(t, 1, n), n) : (e[t] = n, n);
}
function ia(e, t) {
	if (Array.isArray(e)) {
		e.splice(t, 1);
		return;
	}
	delete e[t];
}
//#endregion
//#region node_modules/.pnpm/@floating-ui+vue@1.1.11_vue@3.5.41_typescript@6.0.3_/node_modules/@floating-ui/vue/dist/floating-ui.vue.mjs
function aa(e) {
	return typeof e == "object" && !!e && "$el" in e;
}
function oa(e) {
	if (aa(e)) {
		let t = e.$el;
		return $r(t) && Xr(t) === "#comment" ? null : t;
	}
	return e;
}
function sa(e) {
	return typeof e == "function" ? e() : (0, ea.unref)(e);
}
function ca(e) {
	return {
		name: "arrow",
		options: e,
		fn(t) {
			let n = oa(sa(e.element));
			return n == null ? {} : Qi({
				element: n,
				padding: e.padding
			}).fn(t);
		}
	};
}
function la(e) {
	return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function ua(e, t) {
	let n = la(e);
	return Math.round(t * n) / n;
}
function da(e, t, n) {
	n === void 0 && (n = {});
	let r = n.whileElementsMounted, i = (0, ea.computed)(() => sa(n.open) ?? !0), a = (0, ea.computed)(() => sa(n.middleware)), o = (0, ea.computed)(() => sa(n.placement) ?? "bottom"), s = (0, ea.computed)(() => sa(n.strategy) ?? "absolute"), c = (0, ea.computed)(() => sa(n.transform) ?? !0), l = (0, ea.computed)(() => oa(e.value)), u = (0, ea.computed)(() => oa(t.value)), d = (0, ea.ref)(0), f = (0, ea.ref)(0), p = (0, ea.ref)(s.value), m = (0, ea.ref)(o.value), h = (0, ea.shallowRef)({}), g = (0, ea.ref)(!1), _ = (0, ea.computed)(() => {
		let e = {
			position: p.value,
			left: "0",
			top: "0"
		};
		if (!u.value) return e;
		let t = ua(u.value, d.value), n = ua(u.value, f.value);
		return c.value ? {
			...e,
			transform: "translate(" + t + "px, " + n + "px)",
			...la(u.value) >= 1.5 && { willChange: "transform" }
		} : {
			position: p.value,
			left: t + "px",
			top: n + "px"
		};
	}), v;
	function y() {
		if (l.value == null || u.value == null) return;
		let e = i.value;
		$i(l.value, u.value, {
			middleware: a.value,
			placement: o.value,
			strategy: s.value
		}).then((t) => {
			d.value = t.x, f.value = t.y, p.value = t.strategy, m.value = t.placement, h.value = t.middlewareData, g.value = e !== !1;
		});
	}
	function b() {
		typeof v == "function" && (v(), v = void 0);
	}
	function x() {
		if (b(), r === void 0) {
			y();
			return;
		}
		if (l.value != null && u.value != null) {
			v = r(l.value, u.value, y);
			return;
		}
	}
	function S() {
		i.value || (g.value = !1);
	}
	return (0, ea.watch)([
		a,
		o,
		s,
		i
	], y, { flush: "sync" }), (0, ea.watch)([l, u], x, { flush: "sync" }), (0, ea.watch)(i, S, { flush: "sync" }), (0, ea.getCurrentScope)() && (0, ea.onScopeDispose)(b), {
		x: (0, ea.shallowReadonly)(d),
		y: (0, ea.shallowReadonly)(f),
		strategy: (0, ea.shallowReadonly)(p),
		placement: (0, ea.shallowReadonly)(m),
		middlewareData: (0, ea.shallowReadonly)(h),
		isPositioned: (0, ea.shallowReadonly)(g),
		floatingStyles: _,
		update: y
	};
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/constants.js
var fa = 365.2425, pa = 6048e5, ma = 864e5, ha = 6e4, ga = 36e5, _a = 1e3, va = 86400;
va * 7, va * fa / 12 * 3;
var ya = Symbol.for("constructDateFrom");
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/constructFrom.js
function ba(e, t) {
	return typeof e == "function" ? e(t) : e && typeof e == "object" && ya in e ? e[ya](t) : e instanceof Date ? new e.constructor(t) : new Date(t);
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/toDate.js
function Y(e, t) {
	return ba(t || e, e);
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addDays.js
function xa(e, t, n) {
	let r = Y(e, n?.in);
	return isNaN(t) ? ba(n?.in || e, NaN) : (t && r.setDate(r.getDate() + t), r);
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addMonths.js
function Sa(e, t, n) {
	let r = Y(e, n?.in);
	if (isNaN(t)) return ba(n?.in || e, NaN);
	if (!t) return r;
	let i = r.getDate(), a = ba(n?.in || e, r.getTime());
	return a.setMonth(r.getMonth() + t + 1, 0), i >= a.getDate() ? a : (r.setFullYear(a.getFullYear(), a.getMonth(), i), r);
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/add.js
function Ca(e, t, n) {
	let { years: r = 0, months: i = 0, weeks: a = 0, days: o = 0, hours: s = 0, minutes: c = 0, seconds: l = 0 } = t, u = Y(e, n?.in), d = i || r ? Sa(u, i + r * 12) : u, f = o || a ? xa(d, o + a * 7) : d, p = (l + (c + s * 60) * 60) * 1e3;
	return ba(n?.in || e, +f + p);
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/_lib/defaultOptions.js
var wa = {};
function Ta() {
	return wa;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfWeek.js
function Ea(e, t) {
	let n = Ta(), r = t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn ?? n.weekStartsOn ?? n.locale?.options?.weekStartsOn ?? 0, i = Y(e, t?.in), a = i.getDay(), o = (a < r ? 7 : 0) + a - r;
	return i.setDate(i.getDate() - o), i.setHours(0, 0, 0, 0), i;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfISOWeek.js
function Da(e, t) {
	return Ea(e, {
		...t,
		weekStartsOn: 1
	});
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getISOWeekYear.js
function Oa(e, t) {
	let n = Y(e, t?.in), r = n.getFullYear(), i = ba(n, 0);
	i.setFullYear(r + 1, 0, 4), i.setHours(0, 0, 0, 0);
	let a = Da(i), o = ba(n, 0);
	o.setFullYear(r, 0, 4), o.setHours(0, 0, 0, 0);
	let s = Da(o);
	return n.getTime() >= a.getTime() ? r + 1 : n.getTime() >= s.getTime() ? r : r - 1;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/_lib/getTimezoneOffsetInMilliseconds.js
function ka(e) {
	let t = Y(e), n = new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate(), t.getHours(), t.getMinutes(), t.getSeconds(), t.getMilliseconds()));
	return n.setUTCFullYear(t.getFullYear()), e - +n;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/_lib/normalizeDates.js
function Aa(e, ...t) {
	let n = ba.bind(null, e || t.find((e) => typeof e == "object"));
	return t.map(n);
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfDay.js
function ja(e, t) {
	let n = Y(e, t?.in);
	return n.setHours(0, 0, 0, 0), n;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInCalendarDays.js
function Ma(e, t, n) {
	let [r, i] = Aa(n?.in, e, t), a = ja(r), o = ja(i), s = +a - ka(a), c = +o - ka(o);
	return Math.round((s - c) / ma);
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfISOWeekYear.js
function Na(e, t) {
	let n = Oa(e, t), r = ba(t?.in || e, 0);
	return r.setFullYear(n, 0, 4), r.setHours(0, 0, 0, 0), Da(r);
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addQuarters.js
function Pa(e, t, n) {
	return Sa(e, t * 3, n);
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addYears.js
function Fa(e, t, n) {
	return Sa(e, t * 12, n);
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/compareAsc.js
function Ia(e, t) {
	let n = Y(e) - +Y(t);
	return n < 0 ? -1 : n > 0 ? 1 : n;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isDate.js
function La(e) {
	return e instanceof Date || typeof e == "object" && Object.prototype.toString.call(e) === "[object Date]";
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isValid.js
function Ra(e) {
	return !(!La(e) && typeof e != "number" || isNaN(+Y(e)));
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getQuarter.js
function za(e, t) {
	let n = Y(e, t?.in);
	return Math.trunc(n.getMonth() / 3) + 1;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInCalendarYears.js
function Ba(e, t, n) {
	let [r, i] = Aa(n?.in, e, t);
	return r.getFullYear() - i.getFullYear();
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/_lib/getRoundingMethod.js
function Va(e) {
	return (t) => {
		let n = (e ? Math[e] : Math.trunc)(t);
		return n === 0 ? 0 : n;
	};
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInYears.js
function Ha(e, t, n) {
	let [r, i] = Aa(n?.in, e, t), a = Ia(r, i), o = Math.abs(Ba(r, i));
	r.setFullYear(1584), i.setFullYear(1584);
	let s = a * (o - +(Ia(r, i) === -a));
	return s === 0 ? 0 : s;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/_lib/normalizeInterval.js
function Ua(e, t) {
	let [n, r] = Aa(e, t.start, t.end);
	return {
		start: n,
		end: r
	};
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/eachDayOfInterval.js
function Wa(e, t) {
	let { start: n, end: r } = Ua(t?.in, e), i = +n > +r, a = i ? +n : +r, o = i ? r : n;
	o.setHours(0, 0, 0, 0);
	let s = t?.step ?? 1;
	if (!s) return [];
	s < 0 && (s = -s, i = !i);
	let c = [];
	for (; +o <= a;) c.push(ba(n, o)), o.setDate(o.getDate() + s), o.setHours(0, 0, 0, 0);
	return i ? c.reverse() : c;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfQuarter.js
function Ga(e, t) {
	let n = Y(e, t?.in), r = n.getMonth(), i = r - r % 3;
	return n.setMonth(i, 1), n.setHours(0, 0, 0, 0), n;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/eachQuarterOfInterval.js
function Ka(e, t) {
	let { start: n, end: r } = Ua(t?.in, e), i = +n > +r, a = i ? +Ga(n) : +Ga(r), o = Ga(i ? r : n), s = t?.step ?? 1;
	if (!s) return [];
	s < 0 && (s = -s, i = !i);
	let c = [];
	for (; +o <= a;) c.push(ba(n, o)), o = Pa(o, s);
	return i ? c.reverse() : c;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfMonth.js
function qa(e, t) {
	let n = Y(e, t?.in);
	return n.setDate(1), n.setHours(0, 0, 0, 0), n;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfYear.js
function Ja(e, t) {
	let n = Y(e, t?.in), r = n.getFullYear();
	return n.setFullYear(r + 1, 0, 0), n.setHours(23, 59, 59, 999), n;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfYear.js
function Ya(e, t) {
	let n = Y(e, t?.in);
	return n.setFullYear(n.getFullYear(), 0, 1), n.setHours(0, 0, 0, 0), n;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfWeek.js
function Xa(e, t) {
	let n = Ta(), r = t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn ?? n.weekStartsOn ?? n.locale?.options?.weekStartsOn ?? 0, i = Y(e, t?.in), a = i.getDay(), o = (a < r ? -7 : 0) + 6 - (a - r);
	return i.setDate(i.getDate() + o), i.setHours(23, 59, 59, 999), i;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfQuarter.js
function Za(e, t) {
	let n = Y(e, t?.in), r = n.getMonth(), i = r - r % 3 + 3;
	return n.setMonth(i, 0), n.setHours(23, 59, 59, 999), n;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/locale/en-US/_lib/formatDistance.js
var Qa = {
	lessThanXSeconds: {
		one: "less than a second",
		other: "less than {{count}} seconds"
	},
	xSeconds: {
		one: "1 second",
		other: "{{count}} seconds"
	},
	halfAMinute: "half a minute",
	lessThanXMinutes: {
		one: "less than a minute",
		other: "less than {{count}} minutes"
	},
	xMinutes: {
		one: "1 minute",
		other: "{{count}} minutes"
	},
	aboutXHours: {
		one: "about 1 hour",
		other: "about {{count}} hours"
	},
	xHours: {
		one: "1 hour",
		other: "{{count}} hours"
	},
	xDays: {
		one: "1 day",
		other: "{{count}} days"
	},
	aboutXWeeks: {
		one: "about 1 week",
		other: "about {{count}} weeks"
	},
	xWeeks: {
		one: "1 week",
		other: "{{count}} weeks"
	},
	aboutXMonths: {
		one: "about 1 month",
		other: "about {{count}} months"
	},
	xMonths: {
		one: "1 month",
		other: "{{count}} months"
	},
	aboutXYears: {
		one: "about 1 year",
		other: "about {{count}} years"
	},
	xYears: {
		one: "1 year",
		other: "{{count}} years"
	},
	overXYears: {
		one: "over 1 year",
		other: "over {{count}} years"
	},
	almostXYears: {
		one: "almost 1 year",
		other: "almost {{count}} years"
	}
}, $a = (e, t, n) => {
	let r, i = Qa[e];
	return r = typeof i == "string" ? i : t === 1 ? i.one : i.other.replace("{{count}}", t.toString()), n?.addSuffix ? n.comparison && n.comparison > 0 ? "in " + r : r + " ago" : r;
};
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/locale/_lib/buildFormatLongFn.js
function eo(e) {
	return (t = {}) => {
		let n = t.width ? String(t.width) : e.defaultWidth;
		return e.formats[n] || e.formats[e.defaultWidth];
	};
}
var to = {
	date: eo({
		formats: {
			full: "EEEE, MMMM do, y",
			long: "MMMM do, y",
			medium: "MMM d, y",
			short: "MM/dd/yyyy"
		},
		defaultWidth: "full"
	}),
	time: eo({
		formats: {
			full: "h:mm:ss a zzzz",
			long: "h:mm:ss a z",
			medium: "h:mm:ss a",
			short: "h:mm a"
		},
		defaultWidth: "full"
	}),
	dateTime: eo({
		formats: {
			full: "{{date}} 'at' {{time}}",
			long: "{{date}} 'at' {{time}}",
			medium: "{{date}}, {{time}}",
			short: "{{date}}, {{time}}"
		},
		defaultWidth: "full"
	})
}, no = {
	lastWeek: "'last' eeee 'at' p",
	yesterday: "'yesterday at' p",
	today: "'today at' p",
	tomorrow: "'tomorrow at' p",
	nextWeek: "eeee 'at' p",
	other: "P"
}, ro = (e, t, n, r) => no[e];
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/locale/_lib/buildLocalizeFn.js
function io(e) {
	return (t, n) => {
		let r = n?.context ? String(n.context) : "standalone", i;
		if (r === "formatting" && e.formattingValues) {
			let t = e.defaultFormattingWidth || e.defaultWidth, r = n?.width ? String(n.width) : t;
			i = e.formattingValues[r] || e.formattingValues[t];
		} else {
			let t = e.defaultWidth, r = n?.width ? String(n.width) : e.defaultWidth;
			i = e.values[r] || e.values[t];
		}
		let a = e.argumentCallback ? e.argumentCallback(t) : t;
		return i[a];
	};
}
var ao = {
	ordinalNumber: (e, t) => {
		let n = Number(e), r = n % 100;
		if (r > 20 || r < 10) switch (r % 10) {
			case 1: return n + "st";
			case 2: return n + "nd";
			case 3: return n + "rd";
		}
		return n + "th";
	},
	era: io({
		values: {
			narrow: ["B", "A"],
			abbreviated: ["BC", "AD"],
			wide: ["Before Christ", "Anno Domini"]
		},
		defaultWidth: "wide"
	}),
	quarter: io({
		values: {
			narrow: [
				"1",
				"2",
				"3",
				"4"
			],
			abbreviated: [
				"Q1",
				"Q2",
				"Q3",
				"Q4"
			],
			wide: [
				"1st quarter",
				"2nd quarter",
				"3rd quarter",
				"4th quarter"
			]
		},
		defaultWidth: "wide",
		argumentCallback: (e) => e - 1
	}),
	month: io({
		values: {
			narrow: [
				"J",
				"F",
				"M",
				"A",
				"M",
				"J",
				"J",
				"A",
				"S",
				"O",
				"N",
				"D"
			],
			abbreviated: [
				"Jan",
				"Feb",
				"Mar",
				"Apr",
				"May",
				"Jun",
				"Jul",
				"Aug",
				"Sep",
				"Oct",
				"Nov",
				"Dec"
			],
			wide: [
				"January",
				"February",
				"March",
				"April",
				"May",
				"June",
				"July",
				"August",
				"September",
				"October",
				"November",
				"December"
			]
		},
		defaultWidth: "wide"
	}),
	day: io({
		values: {
			narrow: [
				"S",
				"M",
				"T",
				"W",
				"T",
				"F",
				"S"
			],
			short: [
				"Su",
				"Mo",
				"Tu",
				"We",
				"Th",
				"Fr",
				"Sa"
			],
			abbreviated: [
				"Sun",
				"Mon",
				"Tue",
				"Wed",
				"Thu",
				"Fri",
				"Sat"
			],
			wide: [
				"Sunday",
				"Monday",
				"Tuesday",
				"Wednesday",
				"Thursday",
				"Friday",
				"Saturday"
			]
		},
		defaultWidth: "wide"
	}),
	dayPeriod: io({
		values: {
			narrow: {
				am: "a",
				pm: "p",
				midnight: "mi",
				noon: "n",
				morning: "morning",
				afternoon: "afternoon",
				evening: "evening",
				night: "night"
			},
			abbreviated: {
				am: "AM",
				pm: "PM",
				midnight: "midnight",
				noon: "noon",
				morning: "morning",
				afternoon: "afternoon",
				evening: "evening",
				night: "night"
			},
			wide: {
				am: "a.m.",
				pm: "p.m.",
				midnight: "midnight",
				noon: "noon",
				morning: "morning",
				afternoon: "afternoon",
				evening: "evening",
				night: "night"
			}
		},
		defaultWidth: "wide",
		formattingValues: {
			narrow: {
				am: "a",
				pm: "p",
				midnight: "mi",
				noon: "n",
				morning: "in the morning",
				afternoon: "in the afternoon",
				evening: "in the evening",
				night: "at night"
			},
			abbreviated: {
				am: "AM",
				pm: "PM",
				midnight: "midnight",
				noon: "noon",
				morning: "in the morning",
				afternoon: "in the afternoon",
				evening: "in the evening",
				night: "at night"
			},
			wide: {
				am: "a.m.",
				pm: "p.m.",
				midnight: "midnight",
				noon: "noon",
				morning: "in the morning",
				afternoon: "in the afternoon",
				evening: "in the evening",
				night: "at night"
			}
		},
		defaultFormattingWidth: "wide"
	})
};
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/locale/_lib/buildMatchFn.js
function oo(e) {
	return (t, n = {}) => {
		let r = n.width, i = r && e.matchPatterns[r] || e.matchPatterns[e.defaultMatchWidth], a = t.match(i);
		if (!a) return null;
		let o = a[0], s = r && e.parsePatterns[r] || e.parsePatterns[e.defaultParseWidth], c = Array.isArray(s) ? co(s, (e) => e.test(o)) : so(s, (e) => e.test(o)), l;
		l = e.valueCallback ? e.valueCallback(c) : c, l = n.valueCallback ? n.valueCallback(l) : l;
		let u = t.slice(o.length);
		return {
			value: l,
			rest: u
		};
	};
}
function so(e, t) {
	for (let n in e) if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n])) return n;
}
function co(e, t) {
	for (let n = 0; n < e.length; n++) if (t(e[n])) return n;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/locale/_lib/buildMatchPatternFn.js
function lo(e) {
	return (t, n = {}) => {
		let r = t.match(e.matchPattern);
		if (!r) return null;
		let i = r[0], a = t.match(e.parsePattern);
		if (!a) return null;
		let o = e.valueCallback ? e.valueCallback(a[0]) : a[0];
		o = n.valueCallback ? n.valueCallback(o) : o;
		let s = t.slice(i.length);
		return {
			value: o,
			rest: s
		};
	};
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/locale/en-US.js
var uo = {
	code: "en-US",
	formatDistance: $a,
	formatLong: to,
	formatRelative: ro,
	localize: ao,
	match: {
		ordinalNumber: lo({
			matchPattern: /^(\d+)(th|st|nd|rd)?/i,
			parsePattern: /\d+/i,
			valueCallback: (e) => parseInt(e, 10)
		}),
		era: oo({
			matchPatterns: {
				narrow: /^(b|a)/i,
				abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
				wide: /^(before christ|before common era|anno domini|common era)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: { any: [/^b/i, /^(a|c)/i] },
			defaultParseWidth: "any"
		}),
		quarter: oo({
			matchPatterns: {
				narrow: /^[1234]/i,
				abbreviated: /^q[1234]/i,
				wide: /^[1234](th|st|nd|rd)? quarter/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: { any: [
				/1/i,
				/2/i,
				/3/i,
				/4/i
			] },
			defaultParseWidth: "any",
			valueCallback: (e) => e + 1
		}),
		month: oo({
			matchPatterns: {
				narrow: /^[jfmasond]/i,
				abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
				wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: {
				narrow: [
					/^j/i,
					/^f/i,
					/^m/i,
					/^a/i,
					/^m/i,
					/^j/i,
					/^j/i,
					/^a/i,
					/^s/i,
					/^o/i,
					/^n/i,
					/^d/i
				],
				any: [
					/^ja/i,
					/^f/i,
					/^mar/i,
					/^ap/i,
					/^may/i,
					/^jun/i,
					/^jul/i,
					/^au/i,
					/^s/i,
					/^o/i,
					/^n/i,
					/^d/i
				]
			},
			defaultParseWidth: "any"
		}),
		day: oo({
			matchPatterns: {
				narrow: /^[smtwf]/i,
				short: /^(su|mo|tu|we|th|fr|sa)/i,
				abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
				wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: {
				narrow: [
					/^s/i,
					/^m/i,
					/^t/i,
					/^w/i,
					/^t/i,
					/^f/i,
					/^s/i
				],
				any: [
					/^su/i,
					/^m/i,
					/^tu/i,
					/^w/i,
					/^th/i,
					/^f/i,
					/^sa/i
				]
			},
			defaultParseWidth: "any"
		}),
		dayPeriod: oo({
			matchPatterns: {
				narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
				any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i
			},
			defaultMatchWidth: "any",
			parsePatterns: { any: {
				am: /^a/i,
				pm: /^p/i,
				midnight: /^mi/i,
				noon: /^no/i,
				morning: /morning/i,
				afternoon: /afternoon/i,
				evening: /evening/i,
				night: /night/i
			} },
			defaultParseWidth: "any"
		})
	},
	options: {
		weekStartsOn: 0,
		firstWeekContainsDate: 1
	}
};
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getDayOfYear.js
function fo(e, t) {
	let n = Y(e, t?.in);
	return Ma(n, Ya(n)) + 1;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getISOWeek.js
function po(e, t) {
	let n = Y(e, t?.in), r = Da(n) - +Na(n);
	return Math.round(r / pa) + 1;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getWeekYear.js
function mo(e, t) {
	let n = Y(e, t?.in), r = n.getFullYear(), i = Ta(), a = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? i.firstWeekContainsDate ?? i.locale?.options?.firstWeekContainsDate ?? 1, o = ba(t?.in || e, 0);
	o.setFullYear(r + 1, 0, a), o.setHours(0, 0, 0, 0);
	let s = Ea(o, t), c = ba(t?.in || e, 0);
	c.setFullYear(r, 0, a), c.setHours(0, 0, 0, 0);
	let l = Ea(c, t);
	return +n >= +s ? r + 1 : +n >= +l ? r : r - 1;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfWeekYear.js
function ho(e, t) {
	let n = Ta(), r = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? n.firstWeekContainsDate ?? n.locale?.options?.firstWeekContainsDate ?? 1, i = mo(e, t), a = ba(t?.in || e, 0);
	return a.setFullYear(i, 0, r), a.setHours(0, 0, 0, 0), Ea(a, t);
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getWeek.js
function go(e, t) {
	let n = Y(e, t?.in), r = Ea(n, t) - +ho(n, t);
	return Math.round(r / pa) + 1;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/_lib/addLeadingZeros.js
function _o(e, t) {
	return (e < 0 ? "-" : "") + Math.abs(e).toString().padStart(t, "0");
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/_lib/format/lightFormatters.js
var vo = {
	y(e, t) {
		let n = e.getFullYear(), r = n > 0 ? n : 1 - n;
		return _o(t === "yy" ? r % 100 : r, t.length);
	},
	M(e, t) {
		let n = e.getMonth();
		return t === "M" ? String(n + 1) : _o(n + 1, 2);
	},
	d(e, t) {
		return _o(e.getDate(), t.length);
	},
	a(e, t) {
		let n = e.getHours() / 12 >= 1 ? "pm" : "am";
		switch (t) {
			case "a":
			case "aa": return n.toUpperCase();
			case "aaa": return n;
			case "aaaaa": return n[0];
			default: return n === "am" ? "a.m." : "p.m.";
		}
	},
	h(e, t) {
		return _o(e.getHours() % 12 || 12, t.length);
	},
	H(e, t) {
		return _o(e.getHours(), t.length);
	},
	m(e, t) {
		return _o(e.getMinutes(), t.length);
	},
	s(e, t) {
		return _o(e.getSeconds(), t.length);
	},
	S(e, t) {
		let n = t.length, r = e.getMilliseconds();
		return _o(Math.trunc(r * 10 ** (n - 3)), t.length);
	}
}, yo = {
	am: "am",
	pm: "pm",
	midnight: "midnight",
	noon: "noon",
	morning: "morning",
	afternoon: "afternoon",
	evening: "evening",
	night: "night"
}, bo = {
	G: function(e, t, n) {
		let r = +(e.getFullYear() > 0);
		switch (t) {
			case "G":
			case "GG":
			case "GGG": return n.era(r, { width: "abbreviated" });
			case "GGGGG": return n.era(r, { width: "narrow" });
			default: return n.era(r, { width: "wide" });
		}
	},
	y: function(e, t, n) {
		if (t === "yo") {
			let t = e.getFullYear(), r = t > 0 ? t : 1 - t;
			return n.ordinalNumber(r, { unit: "year" });
		}
		return vo.y(e, t);
	},
	Y: function(e, t, n, r) {
		let i = mo(e, r), a = i > 0 ? i : 1 - i;
		return t === "YY" ? _o(a % 100, 2) : t === "Yo" ? n.ordinalNumber(a, { unit: "year" }) : _o(a, t.length);
	},
	R: function(e, t) {
		return _o(Oa(e), t.length);
	},
	u: function(e, t) {
		return _o(e.getFullYear(), t.length);
	},
	Q: function(e, t, n) {
		let r = Math.ceil((e.getMonth() + 1) / 3);
		switch (t) {
			case "Q": return String(r);
			case "QQ": return _o(r, 2);
			case "Qo": return n.ordinalNumber(r, { unit: "quarter" });
			case "QQQ": return n.quarter(r, {
				width: "abbreviated",
				context: "formatting"
			});
			case "QQQQQ": return n.quarter(r, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.quarter(r, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	q: function(e, t, n) {
		let r = Math.ceil((e.getMonth() + 1) / 3);
		switch (t) {
			case "q": return String(r);
			case "qq": return _o(r, 2);
			case "qo": return n.ordinalNumber(r, { unit: "quarter" });
			case "qqq": return n.quarter(r, {
				width: "abbreviated",
				context: "standalone"
			});
			case "qqqqq": return n.quarter(r, {
				width: "narrow",
				context: "standalone"
			});
			default: return n.quarter(r, {
				width: "wide",
				context: "standalone"
			});
		}
	},
	M: function(e, t, n) {
		let r = e.getMonth();
		switch (t) {
			case "M":
			case "MM": return vo.M(e, t);
			case "Mo": return n.ordinalNumber(r + 1, { unit: "month" });
			case "MMM": return n.month(r, {
				width: "abbreviated",
				context: "formatting"
			});
			case "MMMMM": return n.month(r, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.month(r, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	L: function(e, t, n) {
		let r = e.getMonth();
		switch (t) {
			case "L": return String(r + 1);
			case "LL": return _o(r + 1, 2);
			case "Lo": return n.ordinalNumber(r + 1, { unit: "month" });
			case "LLL": return n.month(r, {
				width: "abbreviated",
				context: "standalone"
			});
			case "LLLLL": return n.month(r, {
				width: "narrow",
				context: "standalone"
			});
			default: return n.month(r, {
				width: "wide",
				context: "standalone"
			});
		}
	},
	w: function(e, t, n, r) {
		let i = go(e, r);
		return t === "wo" ? n.ordinalNumber(i, { unit: "week" }) : _o(i, t.length);
	},
	I: function(e, t, n) {
		let r = po(e);
		return t === "Io" ? n.ordinalNumber(r, { unit: "week" }) : _o(r, t.length);
	},
	d: function(e, t, n) {
		return t === "do" ? n.ordinalNumber(e.getDate(), { unit: "date" }) : vo.d(e, t);
	},
	D: function(e, t, n) {
		let r = fo(e);
		return t === "Do" ? n.ordinalNumber(r, { unit: "dayOfYear" }) : _o(r, t.length);
	},
	E: function(e, t, n) {
		let r = e.getDay();
		switch (t) {
			case "E":
			case "EE":
			case "EEE": return n.day(r, {
				width: "abbreviated",
				context: "formatting"
			});
			case "EEEEE": return n.day(r, {
				width: "narrow",
				context: "formatting"
			});
			case "EEEEEE": return n.day(r, {
				width: "short",
				context: "formatting"
			});
			default: return n.day(r, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	e: function(e, t, n, r) {
		let i = e.getDay(), a = (i - r.weekStartsOn + 8) % 7 || 7;
		switch (t) {
			case "e": return String(a);
			case "ee": return _o(a, 2);
			case "eo": return n.ordinalNumber(a, { unit: "day" });
			case "eee": return n.day(i, {
				width: "abbreviated",
				context: "formatting"
			});
			case "eeeee": return n.day(i, {
				width: "narrow",
				context: "formatting"
			});
			case "eeeeee": return n.day(i, {
				width: "short",
				context: "formatting"
			});
			default: return n.day(i, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	c: function(e, t, n, r) {
		let i = e.getDay(), a = (i - r.weekStartsOn + 8) % 7 || 7;
		switch (t) {
			case "c": return String(a);
			case "cc": return _o(a, t.length);
			case "co": return n.ordinalNumber(a, { unit: "day" });
			case "ccc": return n.day(i, {
				width: "abbreviated",
				context: "standalone"
			});
			case "ccccc": return n.day(i, {
				width: "narrow",
				context: "standalone"
			});
			case "cccccc": return n.day(i, {
				width: "short",
				context: "standalone"
			});
			default: return n.day(i, {
				width: "wide",
				context: "standalone"
			});
		}
	},
	i: function(e, t, n) {
		let r = e.getDay(), i = r === 0 ? 7 : r;
		switch (t) {
			case "i": return String(i);
			case "ii": return _o(i, t.length);
			case "io": return n.ordinalNumber(i, { unit: "day" });
			case "iii": return n.day(r, {
				width: "abbreviated",
				context: "formatting"
			});
			case "iiiii": return n.day(r, {
				width: "narrow",
				context: "formatting"
			});
			case "iiiiii": return n.day(r, {
				width: "short",
				context: "formatting"
			});
			default: return n.day(r, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	a: function(e, t, n) {
		let r = e.getHours() / 12 >= 1 ? "pm" : "am";
		switch (t) {
			case "a":
			case "aa": return n.dayPeriod(r, {
				width: "abbreviated",
				context: "formatting"
			});
			case "aaa": return n.dayPeriod(r, {
				width: "abbreviated",
				context: "formatting"
			}).toLowerCase();
			case "aaaaa": return n.dayPeriod(r, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.dayPeriod(r, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	b: function(e, t, n) {
		let r = e.getHours(), i;
		switch (i = r === 12 ? yo.noon : r === 0 ? yo.midnight : r / 12 >= 1 ? "pm" : "am", t) {
			case "b":
			case "bb": return n.dayPeriod(i, {
				width: "abbreviated",
				context: "formatting"
			});
			case "bbb": return n.dayPeriod(i, {
				width: "abbreviated",
				context: "formatting"
			}).toLowerCase();
			case "bbbbb": return n.dayPeriod(i, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.dayPeriod(i, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	B: function(e, t, n) {
		let r = e.getHours(), i;
		switch (i = r >= 17 ? yo.evening : r >= 12 ? yo.afternoon : r >= 4 ? yo.morning : yo.night, t) {
			case "B":
			case "BB":
			case "BBB": return n.dayPeriod(i, {
				width: "abbreviated",
				context: "formatting"
			});
			case "BBBBB": return n.dayPeriod(i, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.dayPeriod(i, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	h: function(e, t, n) {
		if (t === "ho") {
			let t = e.getHours() % 12;
			return t === 0 && (t = 12), n.ordinalNumber(t, { unit: "hour" });
		}
		return vo.h(e, t);
	},
	H: function(e, t, n) {
		return t === "Ho" ? n.ordinalNumber(e.getHours(), { unit: "hour" }) : vo.H(e, t);
	},
	K: function(e, t, n) {
		let r = e.getHours() % 12;
		return t === "Ko" ? n.ordinalNumber(r, { unit: "hour" }) : _o(r, t.length);
	},
	k: function(e, t, n) {
		let r = e.getHours();
		return r === 0 && (r = 24), t === "ko" ? n.ordinalNumber(r, { unit: "hour" }) : _o(r, t.length);
	},
	m: function(e, t, n) {
		return t === "mo" ? n.ordinalNumber(e.getMinutes(), { unit: "minute" }) : vo.m(e, t);
	},
	s: function(e, t, n) {
		return t === "so" ? n.ordinalNumber(e.getSeconds(), { unit: "second" }) : vo.s(e, t);
	},
	S: function(e, t) {
		return vo.S(e, t);
	},
	X: function(e, t, n) {
		let r = e.getTimezoneOffset();
		if (r === 0) return "Z";
		switch (t) {
			case "X": return So(r);
			case "XXXX":
			case "XX": return Co(r);
			default: return Co(r, ":");
		}
	},
	x: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "x": return So(r);
			case "xxxx":
			case "xx": return Co(r);
			default: return Co(r, ":");
		}
	},
	O: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "O":
			case "OO":
			case "OOO": return "GMT" + xo(r, ":");
			default: return "GMT" + Co(r, ":");
		}
	},
	z: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "z":
			case "zz":
			case "zzz": return "GMT" + xo(r, ":");
			default: return "GMT" + Co(r, ":");
		}
	},
	t: function(e, t, n) {
		return _o(Math.trunc(e / 1e3), t.length);
	},
	T: function(e, t, n) {
		return _o(+e, t.length);
	}
};
function xo(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = Math.trunc(r / 60), a = r % 60;
	return a === 0 ? n + String(i) : n + String(i) + t + _o(a, 2);
}
function So(e, t) {
	return e % 60 == 0 ? (e > 0 ? "-" : "+") + _o(Math.abs(e) / 60, 2) : Co(e, t);
}
function Co(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = _o(Math.trunc(r / 60), 2), a = _o(r % 60, 2);
	return n + i + t + a;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/_lib/format/longFormatters.js
var wo = (e, t) => {
	switch (e) {
		case "P": return t.date({ width: "short" });
		case "PP": return t.date({ width: "medium" });
		case "PPP": return t.date({ width: "long" });
		default: return t.date({ width: "full" });
	}
}, To = (e, t) => {
	switch (e) {
		case "p": return t.time({ width: "short" });
		case "pp": return t.time({ width: "medium" });
		case "ppp": return t.time({ width: "long" });
		default: return t.time({ width: "full" });
	}
}, Eo = {
	p: To,
	P: (e, t) => {
		let n = e.match(/(P+)(p+)?/) || [], r = n[1], i = n[2];
		if (!i) return wo(e, t);
		let a;
		switch (r) {
			case "P":
				a = t.dateTime({ width: "short" });
				break;
			case "PP":
				a = t.dateTime({ width: "medium" });
				break;
			case "PPP":
				a = t.dateTime({ width: "long" });
				break;
			default: a = t.dateTime({ width: "full" });
		}
		return a.replace("{{date}}", wo(r, t)).replace("{{time}}", To(i, t));
	}
}, Do = /^D+$/, Oo = /^Y+$/, ko = [
	"D",
	"DD",
	"YY",
	"YYYY"
];
function Ao(e) {
	return Do.test(e);
}
function jo(e) {
	return Oo.test(e);
}
function Mo(e, t, n) {
	let r = No(e, t, n);
	if (console.warn(r), ko.includes(e)) throw RangeError(r);
}
function No(e, t, n) {
	let r = e[0] === "Y" ? "years" : "days of the month";
	return `Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/format.js
var Po = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g, Fo = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g, Io = /^'([^]*?)'?$/, Lo = /''/g, Ro = /[a-zA-Z]/;
function zo(e, t, n) {
	let r = Ta(), i = n?.locale ?? r.locale ?? uo, a = n?.firstWeekContainsDate ?? n?.locale?.options?.firstWeekContainsDate ?? r.firstWeekContainsDate ?? r.locale?.options?.firstWeekContainsDate ?? 1, o = n?.weekStartsOn ?? n?.locale?.options?.weekStartsOn ?? r.weekStartsOn ?? r.locale?.options?.weekStartsOn ?? 0, s = Y(e, n?.in);
	if (!Ra(s)) throw RangeError("Invalid time value");
	let c = t.match(Fo).map((e) => {
		let t = e[0];
		if (t === "p" || t === "P") {
			let n = Eo[t];
			return n(e, i.formatLong);
		}
		return e;
	}).join("").match(Po).map((e) => {
		if (e === "''") return {
			isToken: !1,
			value: "'"
		};
		let t = e[0];
		if (t === "'") return {
			isToken: !1,
			value: Bo(e)
		};
		if (bo[t]) return {
			isToken: !0,
			value: e
		};
		if (t.match(Ro)) throw RangeError("Format string contains an unescaped latin alphabet character `" + t + "`");
		return {
			isToken: !1,
			value: e
		};
	});
	i.localize.preprocessor && (c = i.localize.preprocessor(s, c));
	let l = {
		firstWeekContainsDate: a,
		weekStartsOn: o,
		locale: i
	};
	return c.map((r) => {
		if (!r.isToken) return r.value;
		let a = r.value;
		(!n?.useAdditionalWeekYearTokens && jo(a) || !n?.useAdditionalDayOfYearTokens && Ao(a)) && Mo(a, t, String(e));
		let o = bo[a[0]];
		return o(s, a, i.localize, l);
	}).join("");
}
function Bo(e) {
	let t = e.match(Io);
	return t ? t[1].replace(Lo, "'") : e;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getDay.js
function Vo(e, t) {
	return Y(e, t?.in).getDay();
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getDaysInMonth.js
function Ho(e, t) {
	let n = Y(e, t?.in), r = n.getFullYear(), i = n.getMonth(), a = ba(n, 0);
	return a.setFullYear(r, i + 1, 0), a.setHours(0, 0, 0, 0), a.getDate();
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getDefaultOptions.js
function Uo() {
	return Object.assign({}, Ta());
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getHours.js
function Wo(e, t) {
	return Y(e, t?.in).getHours();
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getISODay.js
function Go(e, t) {
	let n = Y(e, t?.in).getDay();
	return n === 0 ? 7 : n;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getMinutes.js
function Ko(e, t) {
	return Y(e, t?.in).getMinutes();
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getMonth.js
function X(e, t) {
	return Y(e, t?.in).getMonth();
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getSeconds.js
function qo(e) {
	return Y(e).getSeconds();
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getYear.js
function Z(e, t) {
	return Y(e, t?.in).getFullYear();
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isAfter.js
function Jo(e, t) {
	return +Y(e) > +Y(t);
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isBefore.js
function Yo(e, t) {
	return +Y(e) < +Y(t);
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isEqual.js
function Xo(e, t) {
	return +Y(e) == +Y(t);
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/transpose.js
function Zo(e, t) {
	let n = Qo(t) ? new t(0) : ba(t, 0);
	return n.setFullYear(e.getFullYear(), e.getMonth(), e.getDate()), n.setHours(e.getHours(), e.getMinutes(), e.getSeconds(), e.getMilliseconds()), n;
}
function Qo(e) {
	return typeof e == "function" && e.prototype?.constructor === e;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/Setter.js
var $o = 10, es = class {
	subPriority = 0;
	validate(e, t) {
		return !0;
	}
}, ts = class extends es {
	constructor(e, t, n, r, i) {
		super(), this.value = e, this.validateValue = t, this.setValue = n, this.priority = r, i && (this.subPriority = i);
	}
	validate(e, t) {
		return this.validateValue(e, this.value, t);
	}
	set(e, t, n) {
		return this.setValue(e, t, this.value, n);
	}
}, ns = class extends es {
	priority = $o;
	subPriority = -1;
	constructor(e, t) {
		super(), this.context = e || ((e) => ba(t, e));
	}
	set(e, t) {
		return t.timestampIsSet ? e : ba(e, Zo(e, this.context));
	}
}, rs = class {
	run(e, t, n, r) {
		let i = this.parse(e, t, n, r);
		return i ? {
			setter: new ts(i.value, this.validate, this.set, this.priority, this.subPriority),
			rest: i.rest
		} : null;
	}
	validate(e, t, n) {
		return !0;
	}
}, is = class extends rs {
	priority = 140;
	parse(e, t, n) {
		switch (t) {
			case "G":
			case "GG":
			case "GGG": return n.era(e, { width: "abbreviated" }) || n.era(e, { width: "narrow" });
			case "GGGGG": return n.era(e, { width: "narrow" });
			default: return n.era(e, { width: "wide" }) || n.era(e, { width: "abbreviated" }) || n.era(e, { width: "narrow" });
		}
	}
	set(e, t, n) {
		return t.era = n, e.setFullYear(n, 0, 1), e.setHours(0, 0, 0, 0), e;
	}
	incompatibleTokens = [
		"R",
		"u",
		"t",
		"T"
	];
}, as = {
	month: /^(1[0-2]|0?\d)/,
	date: /^(3[0-1]|[0-2]?\d)/,
	dayOfYear: /^(36[0-6]|3[0-5]\d|[0-2]?\d?\d)/,
	week: /^(5[0-3]|[0-4]?\d)/,
	hour23h: /^(2[0-3]|[0-1]?\d)/,
	hour24h: /^(2[0-4]|[0-1]?\d)/,
	hour11h: /^(1[0-1]|0?\d)/,
	hour12h: /^(1[0-2]|0?\d)/,
	minute: /^[0-5]?\d/,
	second: /^[0-5]?\d/,
	singleDigit: /^\d/,
	twoDigits: /^\d{1,2}/,
	threeDigits: /^\d{1,3}/,
	fourDigits: /^\d{1,4}/,
	anyDigitsSigned: /^-?\d+/,
	singleDigitSigned: /^-?\d/,
	twoDigitsSigned: /^-?\d{1,2}/,
	threeDigitsSigned: /^-?\d{1,3}/,
	fourDigitsSigned: /^-?\d{1,4}/
}, os = {
	basicOptionalMinutes: /^([+-])(\d{2})(\d{2})?|Z/,
	basic: /^([+-])(\d{2})(\d{2})|Z/,
	basicOptionalSeconds: /^([+-])(\d{2})(\d{2})((\d{2}))?|Z/,
	extended: /^([+-])(\d{2}):(\d{2})|Z/,
	extendedOptionalSeconds: /^([+-])(\d{2}):(\d{2})(:(\d{2}))?|Z/
};
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/utils.js
function ss(e, t) {
	return e && {
		value: t(e.value),
		rest: e.rest
	};
}
function cs(e, t) {
	let n = t.match(e);
	return n ? {
		value: parseInt(n[0], 10),
		rest: t.slice(n[0].length)
	} : null;
}
function ls(e, t) {
	let n = t.match(e);
	if (!n) return null;
	if (n[0] === "Z") return {
		value: 0,
		rest: t.slice(1)
	};
	let r = n[1] === "+" ? 1 : -1, i = n[2] ? parseInt(n[2], 10) : 0, a = n[3] ? parseInt(n[3], 10) : 0, o = n[5] ? parseInt(n[5], 10) : 0;
	return {
		value: r * (i * ga + a * ha + o * _a),
		rest: t.slice(n[0].length)
	};
}
function us(e) {
	return cs(as.anyDigitsSigned, e);
}
function ds(e, t) {
	switch (e) {
		case 1: return cs(as.singleDigit, t);
		case 2: return cs(as.twoDigits, t);
		case 3: return cs(as.threeDigits, t);
		case 4: return cs(as.fourDigits, t);
		default: return cs(RegExp("^\\d{1," + e + "}"), t);
	}
}
function fs(e, t) {
	switch (e) {
		case 1: return cs(as.singleDigitSigned, t);
		case 2: return cs(as.twoDigitsSigned, t);
		case 3: return cs(as.threeDigitsSigned, t);
		case 4: return cs(as.fourDigitsSigned, t);
		default: return cs(RegExp("^-?\\d{1," + e + "}"), t);
	}
}
function ps(e) {
	switch (e) {
		case "morning": return 4;
		case "evening": return 17;
		case "pm":
		case "noon":
		case "afternoon": return 12;
		default: return 0;
	}
}
function ms(e, t) {
	let n = t > 0, r = n ? t : 1 - t, i;
	if (r <= 50) i = e || 100;
	else {
		let t = r + 50, n = Math.trunc(t / 100) * 100, a = e >= t % 100;
		i = e + n - (a ? 100 : 0);
	}
	return n ? i : 1 - i;
}
function hs(e) {
	return e % 400 == 0 || e % 4 == 0 && e % 100 != 0;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/YearParser.js
var gs = class extends rs {
	priority = 130;
	incompatibleTokens = [
		"Y",
		"R",
		"u",
		"w",
		"I",
		"i",
		"e",
		"c",
		"t",
		"T"
	];
	parse(e, t, n) {
		let r = (e) => ({
			year: e,
			isTwoDigitYear: t === "yy"
		});
		switch (t) {
			case "y": return ss(ds(4, e), r);
			case "yo": return ss(n.ordinalNumber(e, { unit: "year" }), r);
			default: return ss(ds(t.length, e), r);
		}
	}
	validate(e, t) {
		return t.isTwoDigitYear || t.year > 0;
	}
	set(e, t, n) {
		let r = e.getFullYear();
		if (n.isTwoDigitYear) {
			let t = ms(n.year, r);
			return e.setFullYear(t, 0, 1), e.setHours(0, 0, 0, 0), e;
		}
		let i = !("era" in t) || t.era === 1 ? n.year : 1 - n.year;
		return e.setFullYear(i, 0, 1), e.setHours(0, 0, 0, 0), e;
	}
}, _s = class extends rs {
	priority = 130;
	parse(e, t, n) {
		let r = (e) => ({
			year: e,
			isTwoDigitYear: t === "YY"
		});
		switch (t) {
			case "Y": return ss(ds(4, e), r);
			case "Yo": return ss(n.ordinalNumber(e, { unit: "year" }), r);
			default: return ss(ds(t.length, e), r);
		}
	}
	validate(e, t) {
		return t.isTwoDigitYear || t.year > 0;
	}
	set(e, t, n, r) {
		let i = mo(e, r);
		if (n.isTwoDigitYear) {
			let t = ms(n.year, i);
			return e.setFullYear(t, 0, r.firstWeekContainsDate), e.setHours(0, 0, 0, 0), Ea(e, r);
		}
		let a = !("era" in t) || t.era === 1 ? n.year : 1 - n.year;
		return e.setFullYear(a, 0, r.firstWeekContainsDate), e.setHours(0, 0, 0, 0), Ea(e, r);
	}
	incompatibleTokens = [
		"y",
		"R",
		"u",
		"Q",
		"q",
		"M",
		"L",
		"I",
		"d",
		"D",
		"i",
		"t",
		"T"
	];
}, vs = class extends rs {
	priority = 130;
	parse(e, t) {
		return fs(t === "R" ? 4 : t.length, e);
	}
	set(e, t, n) {
		let r = ba(e, 0);
		return r.setFullYear(n, 0, 4), r.setHours(0, 0, 0, 0), Da(r);
	}
	incompatibleTokens = [
		"G",
		"y",
		"Y",
		"u",
		"Q",
		"q",
		"M",
		"L",
		"w",
		"d",
		"D",
		"e",
		"c",
		"t",
		"T"
	];
}, ys = class extends rs {
	priority = 130;
	parse(e, t) {
		return fs(t === "u" ? 4 : t.length, e);
	}
	set(e, t, n) {
		return e.setFullYear(n, 0, 1), e.setHours(0, 0, 0, 0), e;
	}
	incompatibleTokens = [
		"G",
		"y",
		"Y",
		"R",
		"w",
		"I",
		"i",
		"e",
		"c",
		"t",
		"T"
	];
}, bs = class extends rs {
	priority = 120;
	parse(e, t, n) {
		switch (t) {
			case "Q":
			case "QQ": return ds(t.length, e);
			case "Qo": return n.ordinalNumber(e, { unit: "quarter" });
			case "QQQ": return n.quarter(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.quarter(e, {
				width: "narrow",
				context: "formatting"
			});
			case "QQQQQ": return n.quarter(e, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.quarter(e, {
				width: "wide",
				context: "formatting"
			}) || n.quarter(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.quarter(e, {
				width: "narrow",
				context: "formatting"
			});
		}
	}
	validate(e, t) {
		return t >= 1 && t <= 4;
	}
	set(e, t, n) {
		return e.setMonth((n - 1) * 3, 1), e.setHours(0, 0, 0, 0), e;
	}
	incompatibleTokens = [
		"Y",
		"R",
		"q",
		"M",
		"L",
		"w",
		"I",
		"d",
		"D",
		"i",
		"e",
		"c",
		"t",
		"T"
	];
}, xs = class extends rs {
	priority = 120;
	parse(e, t, n) {
		switch (t) {
			case "q":
			case "qq": return ds(t.length, e);
			case "qo": return n.ordinalNumber(e, { unit: "quarter" });
			case "qqq": return n.quarter(e, {
				width: "abbreviated",
				context: "standalone"
			}) || n.quarter(e, {
				width: "narrow",
				context: "standalone"
			});
			case "qqqqq": return n.quarter(e, {
				width: "narrow",
				context: "standalone"
			});
			default: return n.quarter(e, {
				width: "wide",
				context: "standalone"
			}) || n.quarter(e, {
				width: "abbreviated",
				context: "standalone"
			}) || n.quarter(e, {
				width: "narrow",
				context: "standalone"
			});
		}
	}
	validate(e, t) {
		return t >= 1 && t <= 4;
	}
	set(e, t, n) {
		return e.setMonth((n - 1) * 3, 1), e.setHours(0, 0, 0, 0), e;
	}
	incompatibleTokens = [
		"Y",
		"R",
		"Q",
		"M",
		"L",
		"w",
		"I",
		"d",
		"D",
		"i",
		"e",
		"c",
		"t",
		"T"
	];
}, Ss = class extends rs {
	incompatibleTokens = [
		"Y",
		"R",
		"q",
		"Q",
		"L",
		"w",
		"I",
		"D",
		"i",
		"e",
		"c",
		"t",
		"T"
	];
	priority = 110;
	parse(e, t, n) {
		let r = (e) => e - 1;
		switch (t) {
			case "M": return ss(cs(as.month, e), r);
			case "MM": return ss(ds(2, e), r);
			case "Mo": return ss(n.ordinalNumber(e, { unit: "month" }), r);
			case "MMM": return n.month(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.month(e, {
				width: "narrow",
				context: "formatting"
			});
			case "MMMMM": return n.month(e, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.month(e, {
				width: "wide",
				context: "formatting"
			}) || n.month(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.month(e, {
				width: "narrow",
				context: "formatting"
			});
		}
	}
	validate(e, t) {
		return t >= 0 && t <= 11;
	}
	set(e, t, n) {
		return e.setMonth(n, 1), e.setHours(0, 0, 0, 0), e;
	}
}, Cs = class extends rs {
	priority = 110;
	parse(e, t, n) {
		let r = (e) => e - 1;
		switch (t) {
			case "L": return ss(cs(as.month, e), r);
			case "LL": return ss(ds(2, e), r);
			case "Lo": return ss(n.ordinalNumber(e, { unit: "month" }), r);
			case "LLL": return n.month(e, {
				width: "abbreviated",
				context: "standalone"
			}) || n.month(e, {
				width: "narrow",
				context: "standalone"
			});
			case "LLLLL": return n.month(e, {
				width: "narrow",
				context: "standalone"
			});
			default: return n.month(e, {
				width: "wide",
				context: "standalone"
			}) || n.month(e, {
				width: "abbreviated",
				context: "standalone"
			}) || n.month(e, {
				width: "narrow",
				context: "standalone"
			});
		}
	}
	validate(e, t) {
		return t >= 0 && t <= 11;
	}
	set(e, t, n) {
		return e.setMonth(n, 1), e.setHours(0, 0, 0, 0), e;
	}
	incompatibleTokens = [
		"Y",
		"R",
		"q",
		"Q",
		"M",
		"w",
		"I",
		"D",
		"i",
		"e",
		"c",
		"t",
		"T"
	];
};
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setWeek.js
function ws(e, t, n) {
	let r = Y(e, n?.in), i = go(r, n) - t;
	return r.setDate(r.getDate() - i * 7), Y(r, n?.in);
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/LocalWeekParser.js
var Ts = class extends rs {
	priority = 100;
	parse(e, t, n) {
		switch (t) {
			case "w": return cs(as.week, e);
			case "wo": return n.ordinalNumber(e, { unit: "week" });
			default: return ds(t.length, e);
		}
	}
	validate(e, t) {
		return t >= 1 && t <= 53;
	}
	set(e, t, n, r) {
		return Ea(ws(e, n, r), r);
	}
	incompatibleTokens = [
		"y",
		"R",
		"u",
		"q",
		"Q",
		"M",
		"L",
		"I",
		"d",
		"D",
		"i",
		"t",
		"T"
	];
};
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setISOWeek.js
function Es(e, t, n) {
	let r = Y(e, n?.in), i = po(r, n) - t;
	return r.setDate(r.getDate() - i * 7), r;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/ISOWeekParser.js
var Ds = class extends rs {
	priority = 100;
	parse(e, t, n) {
		switch (t) {
			case "I": return cs(as.week, e);
			case "Io": return n.ordinalNumber(e, { unit: "week" });
			default: return ds(t.length, e);
		}
	}
	validate(e, t) {
		return t >= 1 && t <= 53;
	}
	set(e, t, n) {
		return Da(Es(e, n));
	}
	incompatibleTokens = [
		"y",
		"Y",
		"u",
		"q",
		"Q",
		"M",
		"L",
		"w",
		"d",
		"D",
		"e",
		"c",
		"t",
		"T"
	];
}, Os = [
	31,
	28,
	31,
	30,
	31,
	30,
	31,
	31,
	30,
	31,
	30,
	31
], ks = [
	31,
	29,
	31,
	30,
	31,
	30,
	31,
	31,
	30,
	31,
	30,
	31
], As = class extends rs {
	priority = 90;
	subPriority = 1;
	parse(e, t, n) {
		switch (t) {
			case "d": return cs(as.date, e);
			case "do": return n.ordinalNumber(e, { unit: "date" });
			default: return ds(t.length, e);
		}
	}
	validate(e, t) {
		let n = hs(e.getFullYear()), r = e.getMonth();
		return n ? t >= 1 && t <= ks[r] : t >= 1 && t <= Os[r];
	}
	set(e, t, n) {
		return e.setDate(n), e.setHours(0, 0, 0, 0), e;
	}
	incompatibleTokens = [
		"Y",
		"R",
		"q",
		"Q",
		"w",
		"I",
		"D",
		"i",
		"e",
		"c",
		"t",
		"T"
	];
}, js = class extends rs {
	priority = 90;
	subpriority = 1;
	parse(e, t, n) {
		switch (t) {
			case "D":
			case "DD": return cs(as.dayOfYear, e);
			case "Do": return n.ordinalNumber(e, { unit: "date" });
			default: return ds(t.length, e);
		}
	}
	validate(e, t) {
		return hs(e.getFullYear()) ? t >= 1 && t <= 366 : t >= 1 && t <= 365;
	}
	set(e, t, n) {
		return e.setMonth(0, n), e.setHours(0, 0, 0, 0), e;
	}
	incompatibleTokens = [
		"Y",
		"R",
		"q",
		"Q",
		"M",
		"L",
		"w",
		"I",
		"d",
		"E",
		"i",
		"e",
		"c",
		"t",
		"T"
	];
};
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setDay.js
function Ms(e, t, n) {
	let r = Ta(), i = n?.weekStartsOn ?? n?.locale?.options?.weekStartsOn ?? r.weekStartsOn ?? r.locale?.options?.weekStartsOn ?? 0, a = Y(e, n?.in), o = a.getDay(), s = (t % 7 + 7) % 7, c = 7 - i;
	return xa(a, t < 0 || t > 6 ? t - (o + c) % 7 : (s + c) % 7 - (o + c) % 7, n);
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/DayParser.js
var Ns = class extends rs {
	priority = 90;
	parse(e, t, n) {
		switch (t) {
			case "E":
			case "EE":
			case "EEE": return n.day(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.day(e, {
				width: "short",
				context: "formatting"
			}) || n.day(e, {
				width: "narrow",
				context: "formatting"
			});
			case "EEEEE": return n.day(e, {
				width: "narrow",
				context: "formatting"
			});
			case "EEEEEE": return n.day(e, {
				width: "short",
				context: "formatting"
			}) || n.day(e, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.day(e, {
				width: "wide",
				context: "formatting"
			}) || n.day(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.day(e, {
				width: "short",
				context: "formatting"
			}) || n.day(e, {
				width: "narrow",
				context: "formatting"
			});
		}
	}
	validate(e, t) {
		return t >= 0 && t <= 6;
	}
	set(e, t, n, r) {
		return e = Ms(e, n, r), e.setHours(0, 0, 0, 0), e;
	}
	incompatibleTokens = [
		"D",
		"i",
		"e",
		"c",
		"t",
		"T"
	];
}, Ps = class extends rs {
	priority = 90;
	parse(e, t, n, r) {
		let i = (e) => {
			let t = Math.floor((e - 1) / 7) * 7;
			return (e + r.weekStartsOn + 6) % 7 + t;
		};
		switch (t) {
			case "e":
			case "ee": return ss(ds(t.length, e), i);
			case "eo": return ss(n.ordinalNumber(e, { unit: "day" }), i);
			case "eee": return n.day(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.day(e, {
				width: "short",
				context: "formatting"
			}) || n.day(e, {
				width: "narrow",
				context: "formatting"
			});
			case "eeeee": return n.day(e, {
				width: "narrow",
				context: "formatting"
			});
			case "eeeeee": return n.day(e, {
				width: "short",
				context: "formatting"
			}) || n.day(e, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.day(e, {
				width: "wide",
				context: "formatting"
			}) || n.day(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.day(e, {
				width: "short",
				context: "formatting"
			}) || n.day(e, {
				width: "narrow",
				context: "formatting"
			});
		}
	}
	validate(e, t) {
		return t >= 0 && t <= 6;
	}
	set(e, t, n, r) {
		return e = Ms(e, n, r), e.setHours(0, 0, 0, 0), e;
	}
	incompatibleTokens = [
		"y",
		"R",
		"u",
		"q",
		"Q",
		"M",
		"L",
		"I",
		"d",
		"D",
		"E",
		"i",
		"c",
		"t",
		"T"
	];
}, Fs = class extends rs {
	priority = 90;
	parse(e, t, n, r) {
		let i = (e) => {
			let t = Math.floor((e - 1) / 7) * 7;
			return (e + r.weekStartsOn + 6) % 7 + t;
		};
		switch (t) {
			case "c":
			case "cc": return ss(ds(t.length, e), i);
			case "co": return ss(n.ordinalNumber(e, { unit: "day" }), i);
			case "ccc": return n.day(e, {
				width: "abbreviated",
				context: "standalone"
			}) || n.day(e, {
				width: "short",
				context: "standalone"
			}) || n.day(e, {
				width: "narrow",
				context: "standalone"
			});
			case "ccccc": return n.day(e, {
				width: "narrow",
				context: "standalone"
			});
			case "cccccc": return n.day(e, {
				width: "short",
				context: "standalone"
			}) || n.day(e, {
				width: "narrow",
				context: "standalone"
			});
			default: return n.day(e, {
				width: "wide",
				context: "standalone"
			}) || n.day(e, {
				width: "abbreviated",
				context: "standalone"
			}) || n.day(e, {
				width: "short",
				context: "standalone"
			}) || n.day(e, {
				width: "narrow",
				context: "standalone"
			});
		}
	}
	validate(e, t) {
		return t >= 0 && t <= 6;
	}
	set(e, t, n, r) {
		return e = Ms(e, n, r), e.setHours(0, 0, 0, 0), e;
	}
	incompatibleTokens = [
		"y",
		"R",
		"u",
		"q",
		"Q",
		"M",
		"L",
		"I",
		"d",
		"D",
		"E",
		"i",
		"e",
		"t",
		"T"
	];
};
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setISODay.js
function Is(e, t, n) {
	let r = Y(e, n?.in);
	return xa(r, t - Go(r, n), n);
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/ISODayParser.js
var Ls = class extends rs {
	priority = 90;
	parse(e, t, n) {
		let r = (e) => e === 0 ? 7 : e;
		switch (t) {
			case "i":
			case "ii": return ds(t.length, e);
			case "io": return n.ordinalNumber(e, { unit: "day" });
			case "iii": return ss(n.day(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.day(e, {
				width: "short",
				context: "formatting"
			}) || n.day(e, {
				width: "narrow",
				context: "formatting"
			}), r);
			case "iiiii": return ss(n.day(e, {
				width: "narrow",
				context: "formatting"
			}), r);
			case "iiiiii": return ss(n.day(e, {
				width: "short",
				context: "formatting"
			}) || n.day(e, {
				width: "narrow",
				context: "formatting"
			}), r);
			default: return ss(n.day(e, {
				width: "wide",
				context: "formatting"
			}) || n.day(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.day(e, {
				width: "short",
				context: "formatting"
			}) || n.day(e, {
				width: "narrow",
				context: "formatting"
			}), r);
		}
	}
	validate(e, t) {
		return t >= 1 && t <= 7;
	}
	set(e, t, n) {
		return e = Is(e, n), e.setHours(0, 0, 0, 0), e;
	}
	incompatibleTokens = [
		"y",
		"Y",
		"u",
		"q",
		"Q",
		"M",
		"L",
		"w",
		"d",
		"D",
		"E",
		"e",
		"c",
		"t",
		"T"
	];
}, Rs = class extends rs {
	priority = 80;
	parse(e, t, n) {
		switch (t) {
			case "a":
			case "aa":
			case "aaa": return n.dayPeriod(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.dayPeriod(e, {
				width: "narrow",
				context: "formatting"
			});
			case "aaaaa": return n.dayPeriod(e, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.dayPeriod(e, {
				width: "wide",
				context: "formatting"
			}) || n.dayPeriod(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.dayPeriod(e, {
				width: "narrow",
				context: "formatting"
			});
		}
	}
	set(e, t, n) {
		return e.setHours(ps(n), 0, 0, 0), e;
	}
	incompatibleTokens = [
		"b",
		"B",
		"H",
		"k",
		"t",
		"T"
	];
}, zs = class extends rs {
	priority = 80;
	parse(e, t, n) {
		switch (t) {
			case "b":
			case "bb":
			case "bbb": return n.dayPeriod(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.dayPeriod(e, {
				width: "narrow",
				context: "formatting"
			});
			case "bbbbb": return n.dayPeriod(e, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.dayPeriod(e, {
				width: "wide",
				context: "formatting"
			}) || n.dayPeriod(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.dayPeriod(e, {
				width: "narrow",
				context: "formatting"
			});
		}
	}
	set(e, t, n) {
		return e.setHours(ps(n), 0, 0, 0), e;
	}
	incompatibleTokens = [
		"a",
		"B",
		"H",
		"k",
		"t",
		"T"
	];
}, Bs = class extends rs {
	priority = 80;
	parse(e, t, n) {
		switch (t) {
			case "B":
			case "BB":
			case "BBB": return n.dayPeriod(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.dayPeriod(e, {
				width: "narrow",
				context: "formatting"
			});
			case "BBBBB": return n.dayPeriod(e, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.dayPeriod(e, {
				width: "wide",
				context: "formatting"
			}) || n.dayPeriod(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.dayPeriod(e, {
				width: "narrow",
				context: "formatting"
			});
		}
	}
	set(e, t, n) {
		return e.setHours(ps(n), 0, 0, 0), e;
	}
	incompatibleTokens = [
		"a",
		"b",
		"t",
		"T"
	];
}, Vs = class extends rs {
	priority = 70;
	parse(e, t, n) {
		switch (t) {
			case "h": return cs(as.hour12h, e);
			case "ho": return n.ordinalNumber(e, { unit: "hour" });
			default: return ds(t.length, e);
		}
	}
	validate(e, t) {
		return t >= 1 && t <= 12;
	}
	set(e, t, n) {
		let r = e.getHours() >= 12;
		return r && n < 12 ? e.setHours(n + 12, 0, 0, 0) : !r && n === 12 ? e.setHours(0, 0, 0, 0) : e.setHours(n, 0, 0, 0), e;
	}
	incompatibleTokens = [
		"H",
		"K",
		"k",
		"t",
		"T"
	];
}, Hs = class extends rs {
	priority = 70;
	parse(e, t, n) {
		switch (t) {
			case "H": return cs(as.hour23h, e);
			case "Ho": return n.ordinalNumber(e, { unit: "hour" });
			default: return ds(t.length, e);
		}
	}
	validate(e, t) {
		return t >= 0 && t <= 23;
	}
	set(e, t, n) {
		return e.setHours(n, 0, 0, 0), e;
	}
	incompatibleTokens = [
		"a",
		"b",
		"h",
		"K",
		"k",
		"t",
		"T"
	];
}, Us = class extends rs {
	priority = 70;
	parse(e, t, n) {
		switch (t) {
			case "K": return cs(as.hour11h, e);
			case "Ko": return n.ordinalNumber(e, { unit: "hour" });
			default: return ds(t.length, e);
		}
	}
	validate(e, t) {
		return t >= 0 && t <= 11;
	}
	set(e, t, n) {
		return e.getHours() >= 12 && n < 12 ? e.setHours(n + 12, 0, 0, 0) : e.setHours(n, 0, 0, 0), e;
	}
	incompatibleTokens = [
		"h",
		"H",
		"k",
		"t",
		"T"
	];
}, Ws = class extends rs {
	priority = 70;
	parse(e, t, n) {
		switch (t) {
			case "k": return cs(as.hour24h, e);
			case "ko": return n.ordinalNumber(e, { unit: "hour" });
			default: return ds(t.length, e);
		}
	}
	validate(e, t) {
		return t >= 1 && t <= 24;
	}
	set(e, t, n) {
		let r = n <= 24 ? n % 24 : n;
		return e.setHours(r, 0, 0, 0), e;
	}
	incompatibleTokens = [
		"a",
		"b",
		"h",
		"H",
		"K",
		"t",
		"T"
	];
}, Gs = class extends rs {
	priority = 60;
	parse(e, t, n) {
		switch (t) {
			case "m": return cs(as.minute, e);
			case "mo": return n.ordinalNumber(e, { unit: "minute" });
			default: return ds(t.length, e);
		}
	}
	validate(e, t) {
		return t >= 0 && t <= 59;
	}
	set(e, t, n) {
		return e.setMinutes(n, 0, 0), e;
	}
	incompatibleTokens = ["t", "T"];
}, Ks = class extends rs {
	priority = 50;
	parse(e, t, n) {
		switch (t) {
			case "s": return cs(as.second, e);
			case "so": return n.ordinalNumber(e, { unit: "second" });
			default: return ds(t.length, e);
		}
	}
	validate(e, t) {
		return t >= 0 && t <= 59;
	}
	set(e, t, n) {
		return e.setSeconds(n, 0), e;
	}
	incompatibleTokens = ["t", "T"];
}, qs = class extends rs {
	priority = 30;
	parse(e, t) {
		return ss(ds(t.length, e), (e) => Math.trunc(e * 10 ** (-t.length + 3)));
	}
	set(e, t, n) {
		return e.setMilliseconds(n), e;
	}
	incompatibleTokens = ["t", "T"];
}, Js = class extends rs {
	priority = 10;
	parse(e, t) {
		switch (t) {
			case "X": return ls(os.basicOptionalMinutes, e);
			case "XX": return ls(os.basic, e);
			case "XXXX": return ls(os.basicOptionalSeconds, e);
			case "XXXXX": return ls(os.extendedOptionalSeconds, e);
			default: return ls(os.extended, e);
		}
	}
	set(e, t, n) {
		return t.timestampIsSet ? e : ba(e, e.getTime() - ka(e) - n);
	}
	incompatibleTokens = [
		"t",
		"T",
		"x"
	];
}, Ys = class extends rs {
	priority = 10;
	parse(e, t) {
		switch (t) {
			case "x": return ls(os.basicOptionalMinutes, e);
			case "xx": return ls(os.basic, e);
			case "xxxx": return ls(os.basicOptionalSeconds, e);
			case "xxxxx": return ls(os.extendedOptionalSeconds, e);
			default: return ls(os.extended, e);
		}
	}
	set(e, t, n) {
		return t.timestampIsSet ? e : ba(e, e.getTime() - ka(e) - n);
	}
	incompatibleTokens = [
		"t",
		"T",
		"X"
	];
}, Xs = class extends rs {
	priority = 40;
	parse(e) {
		return us(e);
	}
	set(e, t, n) {
		return [ba(e, n * 1e3), { timestampIsSet: !0 }];
	}
	incompatibleTokens = "*";
}, Zs = class extends rs {
	priority = 20;
	parse(e) {
		return us(e);
	}
	set(e, t, n) {
		return [ba(e, n), { timestampIsSet: !0 }];
	}
	incompatibleTokens = "*";
}, Qs = {
	G: new is(),
	y: new gs(),
	Y: new _s(),
	R: new vs(),
	u: new ys(),
	Q: new bs(),
	q: new xs(),
	M: new Ss(),
	L: new Cs(),
	w: new Ts(),
	I: new Ds(),
	d: new As(),
	D: new js(),
	E: new Ns(),
	e: new Ps(),
	c: new Fs(),
	i: new Ls(),
	a: new Rs(),
	b: new zs(),
	B: new Bs(),
	h: new Vs(),
	H: new Hs(),
	K: new Us(),
	k: new Ws(),
	m: new Gs(),
	s: new Ks(),
	S: new qs(),
	X: new Js(),
	x: new Ys(),
	t: new Xs(),
	T: new Zs()
}, $s = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g, ec = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g, tc = /^'([^]*?)'?$/, nc = /''/g, rc = /\S/, ic = /[a-zA-Z]/;
function ac(e, t, n, r) {
	let i = () => ba(r?.in || n, NaN), a = Uo(), o = r?.locale ?? a.locale ?? uo, s = r?.firstWeekContainsDate ?? r?.locale?.options?.firstWeekContainsDate ?? a.firstWeekContainsDate ?? a.locale?.options?.firstWeekContainsDate ?? 1, c = r?.weekStartsOn ?? r?.locale?.options?.weekStartsOn ?? a.weekStartsOn ?? a.locale?.options?.weekStartsOn ?? 0;
	if (!t) return e ? i() : Y(n, r?.in);
	let l = {
		firstWeekContainsDate: s,
		weekStartsOn: c,
		locale: o
	}, u = [new ns(r?.in, n)], d = t.match(ec).map((e) => {
		let t = e[0];
		if (t in Eo) {
			let n = Eo[t];
			return n(e, o.formatLong);
		}
		return e;
	}).join("").match($s), f = [];
	for (let n of d) {
		!r?.useAdditionalWeekYearTokens && jo(n) && Mo(n, t, e), !r?.useAdditionalDayOfYearTokens && Ao(n) && Mo(n, t, e);
		let a = n[0], s = Qs[a];
		if (s) {
			let { incompatibleTokens: t } = s;
			if (Array.isArray(t)) {
				let e = f.find((e) => t.includes(e.token) || e.token === a);
				if (e) throw RangeError(`The format string mustn't contain \`${e.fullToken}\` and \`${n}\` at the same time`);
			} else if (s.incompatibleTokens === "*" && f.length > 0) throw RangeError(`The format string mustn't contain \`${n}\` and any other token at the same time`);
			f.push({
				token: a,
				fullToken: n
			});
			let r = s.run(e, n, o.match, l);
			if (!r) return i();
			u.push(r.setter), e = r.rest;
		} else {
			if (a.match(ic)) throw RangeError("Format string contains an unescaped latin alphabet character `" + a + "`");
			if (n === "''" ? n = "'" : a === "'" && (n = oc(n)), e.indexOf(n) === 0) e = e.slice(n.length);
			else return i();
		}
	}
	if (e.length > 0 && rc.test(e)) return i();
	let p = u.map((e) => e.priority).sort((e, t) => t - e).filter((e, t, n) => n.indexOf(e) === t).map((e) => u.filter((t) => t.priority === e).sort((e, t) => t.subPriority - e.subPriority)).map((e) => e[0]), m = Y(n, r?.in);
	if (isNaN(+m)) return i();
	let h = {};
	for (let e of p) {
		if (!e.validate(m, l)) return i();
		let t = e.set(m, h, l);
		Array.isArray(t) ? (m = t[0], Object.assign(h, t[1])) : m = t;
	}
	return m;
}
function oc(e) {
	return e.match(tc)[1].replace(nc, "'");
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isSameQuarter.js
function sc(e, t, n) {
	let [r, i] = Aa(n?.in, e, t);
	return +Ga(r) == +Ga(i);
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/subDays.js
function cc(e, t, n) {
	return xa(e, -t, n);
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parseISO.js
function lc(e, t) {
	let n = () => ba(t?.in, NaN), r = t?.additionalDigits ?? 2, i = mc(e), a;
	if (i.date) {
		let e = hc(i.date, r);
		a = gc(e.restDateString, e.year);
	}
	if (!a || isNaN(+a)) return n();
	let o = +a, s = 0, c;
	if (i.time && (s = vc(i.time), isNaN(s))) return n();
	if (i.timezone) {
		if (c = bc(i.timezone), isNaN(c)) return n();
	} else {
		let e = new Date(o + s), n = Y(0, t?.in);
		return n.setFullYear(e.getUTCFullYear(), e.getUTCMonth(), e.getUTCDate()), n.setHours(e.getUTCHours(), e.getUTCMinutes(), e.getUTCSeconds(), e.getUTCMilliseconds()), n;
	}
	return Y(o + s + c, t?.in);
}
var uc = {
	dateTimeDelimiter: /[T ]/,
	timeZoneDelimiter: /[Z ]/i,
	timezone: /([Z+-].*)$/
}, dc = /^-?(?:(\d{3})|(\d{2})(?:-?(\d{2}))?|W(\d{2})(?:-?(\d{1}))?|)$/, fc = /^(\d{2}(?:[.,]\d*)?)(?::?(\d{2}(?:[.,]\d*)?))?(?::?(\d{2}(?:[.,]\d*)?))?$/, pc = /^([+-])(\d{2})(?::?(\d{2}))?$/;
function mc(e) {
	let t = {}, n = e.split(uc.dateTimeDelimiter), r;
	if (n.length > 2) return t;
	if (/:/.test(n[0]) ? r = n[0] : (t.date = n[0], r = n[1], uc.timeZoneDelimiter.test(t.date) && (t.date = e.split(uc.timeZoneDelimiter)[0], r = e.substr(t.date.length, e.length))), r) {
		let e = uc.timezone.exec(r);
		e ? (t.time = r.replace(e[1], ""), t.timezone = e[1]) : t.time = r;
	}
	return t;
}
function hc(e, t) {
	let n = RegExp("^(?:(\\d{4}|[+-]\\d{" + (4 + t) + "})|(\\d{2}|[+-]\\d{" + (2 + t) + "})$)"), r = e.match(n);
	if (!r) return {
		year: NaN,
		restDateString: ""
	};
	let i = r[1] ? parseInt(r[1]) : null, a = r[2] ? parseInt(r[2]) : null;
	return {
		year: a === null ? i : a * 100,
		restDateString: e.slice((r[1] || r[2]).length)
	};
}
function gc(e, t) {
	if (t === null) return /* @__PURE__ */ new Date(NaN);
	let n = e.match(dc);
	if (!n) return /* @__PURE__ */ new Date(NaN);
	let r = !!n[4], i = _c(n[1]), a = _c(n[2]) - 1, o = _c(n[3]), s = _c(n[4]), c = _c(n[5]) - 1;
	if (r) return Ec(t, s, c) ? xc(t, s, c) : /* @__PURE__ */ new Date(NaN);
	{
		let e = /* @__PURE__ */ new Date(0);
		return !wc(t, a, o) || !Tc(t, i) ? /* @__PURE__ */ new Date(NaN) : (e.setUTCFullYear(t, a, Math.max(i, o)), e);
	}
}
function _c(e) {
	return e ? parseInt(e) : 1;
}
function vc(e) {
	let t = e.match(fc);
	if (!t) return NaN;
	let n = yc(t[1]), r = yc(t[2]), i = yc(t[3]);
	return Dc(n, r, i) ? n * ga + r * ha + i * 1e3 : NaN;
}
function yc(e) {
	return e && parseFloat(e.replace(",", ".")) || 0;
}
function bc(e) {
	if (e === "Z") return 0;
	let t = e.match(pc);
	if (!t) return 0;
	let n = t[1] === "+" ? -1 : 1, r = parseInt(t[2]), i = t[3] && parseInt(t[3]) || 0;
	return Oc(r, i) ? n * (r * ga + i * ha) : NaN;
}
function xc(e, t, n) {
	let r = /* @__PURE__ */ new Date(0);
	r.setUTCFullYear(e, 0, 4);
	let i = r.getUTCDay() || 7, a = (t - 1) * 7 + n + 1 - i;
	return r.setUTCDate(r.getUTCDate() + a), r;
}
var Sc = [
	31,
	null,
	31,
	30,
	31,
	30,
	31,
	31,
	30,
	31,
	30,
	31
];
function Cc(e) {
	return e % 400 == 0 || e % 4 == 0 && e % 100 != 0;
}
function wc(e, t, n) {
	return t >= 0 && t <= 11 && n >= 1 && n <= (Sc[t] || (Cc(e) ? 29 : 28));
}
function Tc(e, t) {
	return t >= 1 && t <= (Cc(e) ? 366 : 365);
}
function Ec(e, t, n) {
	return t >= 1 && t <= 53 && n >= 0 && n <= 6;
}
function Dc(e, t, n) {
	return e === 24 ? t === 0 && n === 0 : n >= 0 && n < 60 && t >= 0 && t < 60 && e >= 0 && e < 25;
}
function Oc(e, t) {
	return t >= 0 && t <= 59;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/roundToNearestMinutes.js
function kc(e, t) {
	let n = t?.nearestTo ?? 1;
	if (n < 1 || n > 30) return ba(e, NaN);
	let r = Y(e, t?.in), i = r.getSeconds() / 60, a = r.getMilliseconds() / 1e3 / 60, o = r.getMinutes() + i + a, s = Va(t?.roundingMethod ?? "round")(o / n) * n;
	return r.setMinutes(s, 0, 0), r;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setMonth.js
function Ac(e, t, n) {
	let r = Y(e, n?.in), i = r.getFullYear(), a = r.getDate(), o = ba(n?.in || e, 0);
	o.setFullYear(i, t, 15), o.setHours(0, 0, 0, 0);
	let s = Ho(o);
	return r.setMonth(t, Math.min(a, s)), r;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/set.js
function Q(e, t, n) {
	let r = Y(e, n?.in);
	return isNaN(+r) ? ba(n?.in || e, NaN) : (t.year != null && r.setFullYear(t.year), t.month != null && (r = Ac(r, t.month)), t.date != null && r.setDate(t.date), t.hours != null && r.setHours(t.hours), t.minutes != null && r.setMinutes(t.minutes), t.seconds != null && r.setSeconds(t.seconds), t.milliseconds != null && r.setMilliseconds(t.milliseconds), r);
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setMilliseconds.js
function jc(e, t, n) {
	let r = Y(e, n?.in);
	return r.setMilliseconds(t), r;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setSeconds.js
function Mc(e, t, n) {
	let r = Y(e, n?.in);
	return r.setSeconds(t), r;
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setYear.js
function Nc(e, t, n) {
	let r = Y(e, n?.in);
	return isNaN(+r) ? ba(n?.in || e, NaN) : (r.setFullYear(t), r);
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/subMonths.js
function Pc(e, t, n) {
	return Sa(e, -t, n);
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/sub.js
function Fc(e, t, n) {
	let { years: r = 0, months: i = 0, weeks: a = 0, days: o = 0, hours: s = 0, minutes: c = 0, seconds: l = 0 } = t, u = cc(Pc(e, i + r * 12, n), o + a * 7, n), d = (l + (c + s * 60) * 60) * 1e3;
	return ba(n?.in || e, +u - d);
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/subYears.js
function Ic(e, t, n) {
	return Fa(e, -t, n);
}
//#endregion
//#region node_modules/.pnpm/@date-fns+tz@1.5.0/node_modules/@date-fns/tz/tzName/index.js
function Lc(e, t, n = "long") {
	return new Intl.DateTimeFormat("en-US", {
		hour: "numeric",
		timeZone: e,
		timeZoneName: n
	}).format(t).split(/\s/g).slice(2).join(" ");
}
//#endregion
//#region node_modules/.pnpm/@date-fns+tz@1.5.0/node_modules/@date-fns/tz/tzOffset/index.js
var Rc = {}, zc = {};
function Bc(e, t) {
	try {
		let n = (Rc[e] ||= new Intl.DateTimeFormat("en-US", {
			timeZone: e,
			timeZoneName: "longOffset"
		}).format)(t).split("GMT")[1];
		return n in zc ? zc[n] : Hc(n, n.split(":"));
	} catch {
		if (e in zc) return zc[e];
		let t = e?.match(Vc);
		return t ? Hc(e, t.slice(1)) : NaN;
	}
}
var Vc = /([+-]\d\d):?(\d\d)?/;
function Hc(e, t) {
	let n = +(t[0] || 0), r = +(t[1] || 0), i = (t[2] || 0) / 60;
	return zc[e] = n * 60 + r > 0 ? n * 60 + r + i : n * 60 - r - i;
}
//#endregion
//#region node_modules/.pnpm/@date-fns+tz@1.5.0/node_modules/@date-fns/tz/date/mini.js
var Uc = class e extends Date {
	constructor(...e) {
		super(), e.length > 1 && typeof e[e.length - 1] == "string" && (this.timeZone = e.pop()), this.internal = /* @__PURE__ */ new Date(), isNaN(Bc(this.timeZone, this)) ? this.setTime(NaN) : e.length ? typeof e[0] == "number" && (e.length === 1 || e.length === 2 && typeof e[1] != "number") ? this.setTime(e[0]) : typeof e[0] == "string" ? this.setTime(+new Date(e[0])) : e[0] instanceof Date ? this.setTime(+e[0]) : (this.setTime(+new Date(...e)), qc(this, e)) : this.setTime(Date.now());
	}
	static tz(t, ...n) {
		return n.length ? new e(...n, t) : new e(Date.now(), t);
	}
	withTimeZone(t) {
		return new e(+this, t);
	}
	getTimezoneOffset() {
		let e = -Bc(this.timeZone, this);
		return e > 0 ? Math.floor(e) : Math.ceil(e);
	}
	setTime(e) {
		return Date.prototype.setTime.apply(this, arguments), Gc(this), +this;
	}
	[Symbol.for("constructDateFrom")](t) {
		return new e(+new Date(t), this.timeZone);
	}
}, Wc = /^(get|set)(?!UTC)/;
Object.getOwnPropertyNames(Date.prototype).forEach((e) => {
	if (!Wc.test(e)) return;
	let t = e.replace(Wc, "$1UTC");
	Uc.prototype[t] && (e.startsWith("get") ? Uc.prototype[e] = function() {
		return this.internal[t]();
	} : (Uc.prototype[e] = function() {
		return Date.prototype[t].apply(this.internal, arguments), Kc(this), +this;
	}, Uc.prototype[t] = function() {
		return Date.prototype[t].apply(this, arguments), Gc(this), +this;
	}));
});
function Gc(e) {
	e.internal.setTime(+e), e.internal.setUTCSeconds(e.internal.getUTCSeconds() - Math.round(-Bc(e.timeZone, e) * 60));
}
function Kc(e) {
	Date.prototype.setFullYear.call(e, e.internal.getUTCFullYear(), e.internal.getUTCMonth(), e.internal.getUTCDate()), Date.prototype.setHours.call(e, e.internal.getUTCHours(), e.internal.getUTCMinutes(), e.internal.getUTCSeconds(), e.internal.getUTCMilliseconds()), qc(e);
}
function qc(e, t) {
	let n = Array.isArray(t) ? Jc(t) : +e.internal, r = Bc(e.timeZone, e), i = r > 0 ? Math.floor(r) : Math.ceil(r), a = /* @__PURE__ */ new Date(+e);
	a.setUTCHours(a.getUTCHours() - 1);
	let o = -(/* @__PURE__ */ new Date(+e)).getTimezoneOffset(), s = -(/* @__PURE__ */ new Date(+a)).getTimezoneOffset(), c = o - s, l = o;
	if (c && o !== i && Date.prototype.getHours.apply(e) !== (Array.isArray(t) ? t[3] || 0 : e.internal.getUTCHours())) {
		let t = /* @__PURE__ */ new Date(+e), n = o - i;
		n && t.setUTCMinutes(t.getUTCMinutes() + n);
		let r = Bc(e.timeZone, t);
		(r > 0 ? Math.floor(r) : Math.ceil(r)) === i && (l = s);
	}
	let u = l - i;
	u && Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + u);
	let d = /* @__PURE__ */ new Date(+e);
	d.setUTCSeconds(0);
	let f = o > 0 ? d.getSeconds() : (d.getSeconds() - 60) % 60, p = Math.round(-(Bc(e.timeZone, e) * 60)) % 60;
	(p || f) && Date.prototype.setUTCSeconds.call(e, Date.prototype.getUTCSeconds.call(e) + p + f);
	let m = Bc(e.timeZone, e), h = m > 0 ? Math.floor(m) : Math.ceil(m), g = -(/* @__PURE__ */ new Date(+e)).getTimezoneOffset() - h, _ = h !== i, v = g - u, y = h - i, b = n - h * 60 * 1e3, x = y > 0 && Yc(e) - n === y * 60 * 1e3 && Yc(e, b) !== n;
	if (_ && v && !x) {
		Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + v);
		let t = Bc(e.timeZone, e), n = h - (t > 0 ? Math.floor(t) : Math.ceil(t));
		n && v < 0 && Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + n);
	}
	Gc(e);
	let S = (t ? n : n + p * 1e3) - +e.internal;
	S && Math.abs(S) < 18e5 && (Date.prototype.setTime.call(e, +e + S), Gc(e));
}
function Jc(e) {
	return Date.UTC(e[0], e.length > 1 ? e[1] : 0, e.length > 2 ? e[2] : 1, ...e.slice(3));
}
function Yc(e, t) {
	let n = new Date(t ?? +e);
	return n.setUTCSeconds(n.getUTCSeconds() - Math.round(-Bc(e.timeZone, n) * 60)), +n;
}
//#endregion
//#region node_modules/.pnpm/@date-fns+tz@1.5.0/node_modules/@date-fns/tz/date/index.js
var Xc = class e extends Uc {
	static tz(t, ...n) {
		return n.length ? new e(...n, t) : new e(Date.now(), t);
	}
	toISOString() {
		let [e, t, n] = this.tzComponents(), r = `${e}${t}:${n}`;
		return this.internal.toISOString().slice(0, -1) + r;
	}
	toString() {
		return `${this.toDateString()} ${this.toTimeString()}`;
	}
	toDateString() {
		let [e, t, n, r] = this.internal.toUTCString().split(" ");
		return `${e?.slice(0, -1)} ${n} ${t} ${r}`;
	}
	toTimeString() {
		let e = this.internal.toUTCString().split(" ")[4], [t, n, r] = this.tzComponents();
		return `${e} GMT${t}${n}${r} (${Lc(this.timeZone, this)})`;
	}
	toLocaleString(e, t) {
		return Date.prototype.toLocaleString.call(this, e, {
			...t,
			timeZone: t?.timeZone || this.timeZone
		});
	}
	toLocaleDateString(e, t) {
		return Date.prototype.toLocaleDateString.call(this, e, {
			...t,
			timeZone: t?.timeZone || this.timeZone
		});
	}
	toLocaleTimeString(e, t) {
		return Date.prototype.toLocaleTimeString.call(this, e, {
			...t,
			timeZone: t?.timeZone || this.timeZone
		});
	}
	tzComponents() {
		let e = this.getTimezoneOffset();
		return [
			e > 0 ? "-" : "+",
			String(Math.floor(Math.abs(e) / 60)).padStart(2, "0"),
			String(Math.abs(e) % 60).padStart(2, "0")
		];
	}
	withTimeZone(t) {
		return new e(+this, t);
	}
	[Symbol.for("constructDateFrom")](t) {
		return new e(+new Date(t), this.timeZone);
	}
};
//#endregion
//#region node_modules/.pnpm/@vuepic+vue-datepicker@12.1.0_vue@3.5.41_typescript@6.0.3_/node_modules/@vuepic/vue-datepicker/dist/vue-datepicker.js
function Zc() {
	return g("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 32 32",
		fill: "currentColor",
		"aria-hidden": "true",
		class: "dp__icon",
		role: "img"
	}, [
		g("path", { d: "M29.333 8c0-2.208-1.792-4-4-4h-18.667c-2.208 0-4 1.792-4 4v18.667c0 2.208 1.792 4 4 4h18.667c2.208 0 4-1.792 4-4v-18.667zM26.667 8v18.667c0 0.736-0.597 1.333-1.333 1.333 0 0-18.667 0-18.667 0-0.736 0-1.333-0.597-1.333-1.333 0 0 0-18.667 0-18.667 0-0.736 0.597-1.333 1.333-1.333 0 0 18.667 0 18.667 0 0.736 0 1.333 0.597 1.333 1.333z" }),
		g("path", { d: "M20 2.667v5.333c0 0.736 0.597 1.333 1.333 1.333s1.333-0.597 1.333-1.333v-5.333c0-0.736-0.597-1.333-1.333-1.333s-1.333 0.597-1.333 1.333z" }),
		g("path", { d: "M9.333 2.667v5.333c0 0.736 0.597 1.333 1.333 1.333s1.333-0.597 1.333-1.333v-5.333c0-0.736-0.597-1.333-1.333-1.333s-1.333 0.597-1.333 1.333z" }),
		g("path", { d: "M4 14.667h24c0.736 0 1.333-0.597 1.333-1.333s-0.597-1.333-1.333-1.333h-24c-0.736 0-1.333 0.597-1.333 1.333s0.597 1.333 1.333 1.333z" })
	]);
}
function Qc() {
	return g("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 32 32",
		fill: "currentColor",
		"aria-hidden": "true",
		class: "dp__icon",
		role: "img"
	}, [g("path", { d: "M23.057 7.057l-16 16c-0.52 0.52-0.52 1.365 0 1.885s1.365 0.52 1.885 0l16-16c0.52-0.52 0.52-1.365 0-1.885s-1.365-0.52-1.885 0z" }), g("path", { d: "M7.057 8.943l16 16c0.52 0.52 1.365 0.52 1.885 0s0.52-1.365 0-1.885l-16-16c-0.52-0.52-1.365-0.52-1.885 0s-0.52 1.365 0 1.885z" })]);
}
function $c() {
	return g("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 32 32",
		fill: "currentColor",
		"aria-hidden": "true",
		class: "dp__icon",
		role: "img"
	}, [g("path", { d: "M20.943 23.057l-7.057-7.057c0 0 7.057-7.057 7.057-7.057 0.52-0.52 0.52-1.365 0-1.885s-1.365-0.52-1.885 0l-8 8c-0.521 0.521-0.521 1.365 0 1.885l8 8c0.52 0.52 1.365 0.52 1.885 0s0.52-1.365 0-1.885z" })]);
}
function el() {
	return g("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 32 32",
		fill: "currentColor",
		"aria-hidden": "true",
		class: "dp__icon",
		role: "img"
	}, [g("path", { d: "M12.943 24.943l8-8c0.521-0.521 0.521-1.365 0-1.885l-8-8c-0.52-0.52-1.365-0.52-1.885 0s-0.52 1.365 0 1.885l7.057 7.057c0 0-7.057 7.057-7.057 7.057-0.52 0.52-0.52 1.365 0 1.885s1.365 0.52 1.885 0z" })]);
}
function tl() {
	return g("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 32 32",
		fill: "currentColor",
		"aria-hidden": "true",
		class: "dp__icon",
		role: "img"
	}, [g("path", { d: "M16 1.333c-8.095 0-14.667 6.572-14.667 14.667s6.572 14.667 14.667 14.667c8.095 0 14.667-6.572 14.667-14.667s-6.572-14.667-14.667-14.667zM16 4c6.623 0 12 5.377 12 12s-5.377 12-12 12c-6.623 0-12-5.377-12-12s5.377-12 12-12z" }), g("path", { d: "M14.667 8v8c0 0.505 0.285 0.967 0.737 1.193l5.333 2.667c0.658 0.329 1.46 0.062 1.789-0.596s0.062-1.46-0.596-1.789l-4.596-2.298c0 0 0-7.176 0-7.176 0-0.736-0.597-1.333-1.333-1.333s-1.333 0.597-1.333 1.333z" })]);
}
function nl() {
	return g("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 32 32",
		fill: "currentColor",
		"aria-hidden": "true",
		class: "dp__icon",
		role: "img"
	}, [g("path", { d: "M24.943 19.057l-8-8c-0.521-0.521-1.365-0.521-1.885 0l-8 8c-0.52 0.52-0.52 1.365 0 1.885s1.365 0.52 1.885 0l7.057-7.057c0 0 7.057 7.057 7.057 7.057 0.52 0.52 1.365 0.52 1.885 0s0.52-1.365 0-1.885z" })]);
}
function rl() {
	return g("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 32 32",
		fill: "currentColor",
		"aria-hidden": "true",
		class: "dp__icon",
		role: "img"
	}, [g("path", { d: "M7.057 12.943l8 8c0.521 0.521 1.365 0.521 1.885 0l8-8c0.52-0.52 0.52-1.365 0-1.885s-1.365-0.52-1.885 0l-7.057 7.057c0 0-7.057-7.057-7.057-7.057-0.52-0.52-1.365-0.52-1.885 0s-0.52 1.365 0 1.885z" })]);
}
var il = Symbol("ContextKey"), al = (e, t) => {
	let { setTimeModelValue: n } = Jl(), r = ql(e), i = F(null), o = N({
		menuFocused: !1,
		shiftKeyInMenu: !1,
		isInputFocused: !1,
		isTextInputDate: !1,
		arrowNavigationLevel: 0
	}), s = r.getDate(/* @__PURE__ */ new Date()), c = F(""), l = F([{
		month: X(s),
		year: Z(s)
	}]), u = N({
		hours: 0,
		minutes: 0,
		seconds: 0
	});
	n(u, null, s, r.range.value.enabled);
	let d = a({
		get: () => i.value,
		set: (e) => {
			i.value = e;
		}
	}), f = a(() => (e) => l.value[e] ? l.value[e].month : 0), p = a(() => (e) => l.value[e] ? l.value[e].year : 0);
	M(il, {
		rootProps: e,
		defaults: r,
		modelValue: d,
		state: P(o),
		rootEmit: t,
		calendars: l,
		month: f,
		year: p,
		time: u,
		today: s,
		inputValue: c,
		setState: (e, t) => {
			o[e] = t;
		},
		updateTime: () => {
			n(u, d.value, s, r.range.value.enabled);
		},
		getDate: r.getDate
	});
}, $ = () => {
	let e = _(il);
	if (!e) throw Error("Can't use context");
	return e;
}, ol = /* @__PURE__ */ ((e) => (e.month = "month", e.year = "year", e))(ol || {}), sl = /* @__PURE__ */ ((e) => (e.header = "header", e.calendar = "calendar", e.timePicker = "timePicker", e))(sl || {}), cl = /* @__PURE__ */ ((e) => (e.month = "month", e.year = "year", e.calendar = "calendar", e.time = "time", e.minutes = "minutes", e.hours = "hours", e.seconds = "seconds", e))(cl || {}), ll = [
	"timestamp",
	"date",
	"iso"
], ul = /* @__PURE__ */ ((e) => (e.up = "up", e.down = "down", e.left = "left", e.right = "right", e))(ul || {}), dl = /* @__PURE__ */ ((e) => (e.arrowUp = "ArrowUp", e.arrowDown = "ArrowDown", e.arrowLeft = "ArrowLeft", e.arrowRight = "ArrowRight", e.enter = "Enter", e.space = " ", e.esc = "Escape", e.tab = "Tab", e.home = "Home", e.end = "End", e.pageUp = "PageUp", e.pageDown = "PageDown", e))(dl || {}), fl = /* @__PURE__ */ ((e) => (e.MONTH_AND_YEAR = "MM-yyyy", e.YEAR = "yyyy", e.DATE = "dd-MM-yyyy", e))(fl || {}), pl = /* @__PURE__ */ ((e) => (e[e.Sunday = 0] = "Sunday", e[e.Monday = 1] = "Monday", e[e.Tuesday = 2] = "Tuesday", e[e.Wednesday = 3] = "Wednesday", e[e.Thursday = 4] = "Thursday", e[e.Friday = 5] = "Friday", e[e.Saturday = 6] = "Saturday", e))(pl || {}), ml = () => {
	let { rootProps: e, state: t } = $(), n = a(() => t.arrowNavigationLevel), r = F(-1), i = F(-1);
	K(n, (e, t) => {
		v(e === 0 && t > 0);
	});
	let o = F([]), s = F(/* @__PURE__ */ new Map()), c = () => {
		let e = Array.from(document.querySelectorAll(`[data-dp-action-element="${n.value}"]`)), t = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
		for (let n of e) {
			let e = n.getBoundingClientRect(), i = e.top, a = e.left;
			t.has(i) || t.set(i, []), t.get(i).push(n), r.set(n, {
				row: i,
				col: a
			});
		}
		o.value = Array.from(t.entries()).sort((e, t) => e[0] - t[0]).map(([e, t]) => l(t, r)), s.value = r;
	}, l = (e, t) => e.sort((e, n) => {
		let r = t.get(e), i = t.get(n);
		return r.col - i.col;
	}), u = (e, t) => {
		n.value === 0 && (r.value = e, i.value = t);
	}, d = (e) => {
		if (![
			dl.arrowUp,
			dl.arrowDown,
			dl.arrowLeft,
			dl.arrowRight
		].includes(e.key)) return;
		c(), e.preventDefault();
		let t = document.activeElement;
		if (!t?.hasAttribute("data-dp-action-element")) return;
		let n = -1, r = -1;
		for (let e = 0; e < o.value.length; e++) {
			let i = o.value[e].indexOf(t);
			if (i !== -1) {
				n = e, r = i;
				break;
			}
		}
		if (n !== -1) switch (e.key) {
			case dl.arrowLeft: return f(n, r);
			case dl.arrowRight: return p(n, r);
			case dl.arrowUp: return m(n, r);
			case dl.arrowDown: return h(n, r);
			default: return;
		}
	}, f = (e, t) => {
		if (t > 0) {
			let n = o.value[e][t - 1];
			u(e, t - 1), n && n.focus();
		}
	}, p = (e, t) => {
		if (t < o.value[e].length - 1) {
			let n = o.value[e][t + 1];
			u(e, t + 1), n && n.focus();
		}
	}, m = (e, t) => {
		if (e > 0) {
			let n = o.value[e - 1], r = Math.min(t, n.length - 1), i = n[r];
			u(e - 1, r), i && i.focus();
		}
	}, h = (e, t) => {
		if (e < o.value.length - 1) {
			let n = o.value[e + 1], r = Math.min(t, n.length - 1), i = n[r];
			u(e + 1, r), i && i.focus();
		}
	}, g = () => {
		S().then(() => {
			c();
			let e = o.value[r.value]?.[i.value];
			e && _(e);
		});
	}, _ = (e) => {
		requestAnimationFrame(() => {
			requestAnimationFrame(() => {
				e.focus({ preventScroll: !0 });
			});
		});
	}, v = (e) => {
		if (e) return g();
		let t = document.querySelector(`[data-dp-element-active="${n.value}"]`);
		if (t && !e) _(t);
		else {
			let e = document.querySelector(`[data-dp-action-element="${n.value}"]`);
			e && _(e);
		}
	};
	O(() => {
		e.arrowNavigation && (v(!1), document.addEventListener("keydown", d));
	}), A(() => {
		e.arrowNavigation && document.removeEventListener("keydown", d);
	});
}, hl = () => {
	let { checkPartialRangeValue: e, checkRangeEnabled: t, isValidDate: n } = vl(), { convertType: r, errorMapper: i } = Jl(), { getDate: a, rootEmit: o, state: s, rootProps: c, inputValue: l, defaults: { textInput: u, range: d, multiDates: f, timeConfig: p, formats: m }, modelValue: h, updateTime: g } = $(), { setTime: _, getWeekFromDate: v } = Yl(), { formatSelectedDate: y, formatForTextInput: b } = Zl();
	K(h, (e, t) => {
		o("internal-model-change", h.value), JSON.stringify(t ?? {}) !== JSON.stringify(e ?? {}) && g();
	}, { deep: !0 }), K(d, (e, t) => {
		e.enabled !== t.enabled && (h.value = null);
	}), K(() => m.value.input, () => {
		R();
	});
	let x = (e) => e ? c.modelType ? B(e) : {
		hours: Wo(e),
		minutes: Ko(e),
		seconds: p.value.enableSeconds ? qo(e) : 0
	} : null, S = (e) => c.modelType ? B(e) : {
		month: X(e),
		year: Z(e)
	}, C = (n) => Array.isArray(n) ? f.value.enabled ? n.map((e) => w(e, Nc(a(), e))) : t(() => [Nc(a(), n[0]), n[1] ? Nc(a(), n[1]) : e(d.value.partialRange)], d.value.enabled) : Nc(a(), +n), w = (e, t) => (typeof e == "string" || typeof e == "number") && c.modelType ? z(e) : t, T = (e) => Array.isArray(e) ? [w(e[0], _(e[0])), w(e[1], _(e[1]))] : w(e, _(e)), E = (n) => {
		let r = Q(a(), { date: 1 });
		return Array.isArray(n) ? f.value.enabled ? n.map((e) => w(e, Q(r, {
			month: +e.month,
			year: +e.year
		}))) : t(() => [w(n[0], Q(r, {
			month: +n[0].month,
			year: +n[0].year
		})), w(n[1], n[1] ? Q(r, {
			month: +n[1].month,
			year: +n[1].year
		}) : e(d.value.partialRange))], d.value.enabled) : w(n, Q(r, {
			month: +n.month,
			year: +n.year
		}));
	}, D = (e) => {
		if (Array.isArray(e)) return e.map((e) => z(e));
		throw Error(i.dateArr("multi-dates"));
	}, O = (e) => {
		if (Array.isArray(e) && d.value.enabled) {
			let t = e[0], n = e[1];
			return [a(Array.isArray(t) ? t[0] : null), Array.isArray(n) && n.length ? a(n[0]) : null];
		}
		return a(e[0]);
	}, k = (n) => c.modelAuto ? Array.isArray(n) ? [z(n[0]), z(n[1])] : c.autoApply ? [z(n)] : [z(n), null] : Array.isArray(n) ? t(() => n[1] ? [z(n[0]), n[1] ? z(n[1]) : e(d.value.partialRange)] : [z(n[0])], d.value.enabled) : z(n), A = () => {
		Array.isArray(h.value) && d.value.enabled && h.value.length === 1 && h.value.push(e(d.value.partialRange));
	}, j = () => {
		let t = h.value;
		return [B(t[0]), t[1] ? B(t[1]) : e(d.value.partialRange)];
	}, M = () => Array.isArray(h.value) ? h.value[1] ? j() : B(r(h.value[0])) : [], N = () => (h.value || []).map((e) => B(e)), P = (e = !1) => (e || A(), c.modelAuto ? M() : f.value.enabled ? N() : Array.isArray(h.value) ? t(() => j(), d.value.enabled) : B(r(h.value))), F = (e) => !e || Array.isArray(e) && !e.length ? null : c.timePicker ? T(r(e)) : c.monthPicker ? E(r(e)) : c.yearPicker ? C(r(e)) : f.value.enabled ? D(r(e)) : c.weekPicker ? O(r(e)) : k(r(e)), I = (e) => {
		if (s.isTextInputDate) return;
		let t = F(e);
		n(r(t)) ? (h.value = r(t), R()) : (h.value = null, l.value = "");
	}, L = () => h.value ? f.value.enabled ? h.value.map((e) => y(e)).join("; ") : u.value.enabled ? b() : y(h.value) : "", R = () => {
		l.value = L();
	}, z = (e) => c.modelType ? ll.includes(c.modelType) ? a(e) : c.modelType === "format" && typeof m.value.input == "string" ? ac(e, m.value.input, a(), { locale: c.locale }) : ac(e, c.modelType, a(), { locale: c.locale }) : a(e), B = (e) => e ? c.modelType ? c.modelType === "timestamp" ? +e : c.modelType === "iso" ? e.toISOString() : c.modelType === "format" && typeof m.value.input == "string" ? y(e) : y(e, c.modelType) : e : null, V = (e) => {
		o("update:model-value", e);
	}, ee = (e) => Array.isArray(h.value) ? f.value.enabled ? h.value.map((t) => e(t)) : [e(h.value[0]), h.value[1] ? e(h.value[1]) : null] : e(r(h.value)), H = () => {
		if (Array.isArray(h.value)) {
			let e = v(h.value[0], c.weekStart), t = h.value[1] ? v(h.value[1], c.weekStart) : [];
			return [e.map((e) => a(e)), t.map((e) => a(e))];
		}
		return v(h.value, c.weekStart).map((e) => a(e));
	}, U = (e) => V(r(ee(e))), te = () => o("update:model-value", H());
	return {
		checkBeforeEmit: () => h.value ? d.value.enabled ? d.value.partialRange ? h.value.length >= 1 : h.value.length === 2 : !!h.value : !1,
		parseExternalModelValue: I,
		formatInputValue: R,
		emitModelValue: () => (R(), c.monthPicker ? U(S) : c.timePicker ? U(x) : c.yearPicker ? U(Z) : c.weekPicker ? te() : V(P()))
	};
}, gl = () => {
	let { defaults: { transitions: e } } = $(), t = a(() => (t) => e.value ? t ? e.value.open : e.value.close : ""), n = a(() => (t) => e.value ? t ? e.value.menuAppearTop : e.value.menuAppearBottom : "");
	return {
		transitionName: t,
		showTransition: !!e.value,
		menuTransition: n
	};
}, _l = (e) => {
	let { today: t, time: n, modelValue: r, defaults: { range: i } } = $(), { setTimeModelValue: a } = Jl();
	K(i, (e, o) => {
		e.enabled !== o.enabled && a(n, r.value, t, i.value.enabled);
	}, { deep: !0 }), K(r, (t, n) => {
		e && JSON.stringify(t ?? {}) !== JSON.stringify(n ?? {}) && e();
	}, { deep: !0 });
}, vl = () => {
	let { defaults: { safeDates: e, range: t, multiDates: n, filters: r, timeConfig: i }, rootProps: o, getDate: s } = $(), { getMapKeyType: c, getMapDate: l, errorMapper: u, convertType: d } = Jl(), { isDateBefore: f, isDateAfter: p, isDateEqual: m, resetDate: h, getDaysInBetween: g, setTimeValue: _, getTimeObj: v, setTime: y } = Yl(), b = (t) => e.value.disabledDates ? typeof e.value.disabledDates == "function" ? e.value.disabledDates(s(t)) : !!l(t, e.value.disabledDates) : !1, x = (t) => e.value.maxDate ? o.yearPicker ? Z(t) > Z(e.value.maxDate) : p(t, e.value.maxDate) : !1, S = (t) => e.value.minDate ? o.yearPicker ? Z(t) < Z(e.value.minDate) : f(t, e.value.minDate) : !1, C = (e) => {
		if (!e) return !1;
		let t = x(e), n = S(e), i = b(e), a = r.value.months.map((e) => +e).includes(X(e)), s = r.value.weekDays?.length ? r.value.weekDays.some((t) => +t === Vo(e)) : !1, c = O(e), l = Z(e), u = l < +o.yearRange[0] || l > +o.yearRange[1];
		return !(t || n || i || a || u || s || c);
	}, w = (t, n) => f(...W(e.value.minDate, t, n)) || m(...W(e.value.minDate, t, n)), T = (t, n) => p(...W(e.value.maxDate, t, n)) || m(...W(e.value.maxDate, t, n)), E = (t, n, r) => {
		let i = !1;
		return e.value.maxDate && r && T(t, n) && (i = !0), e.value.minDate && !r && w(t, n) && (i = !0), i;
	}, D = (t, n, r, i) => {
		let a = !1;
		return i && (e.value.minDate || e.value.maxDate) ? e.value.minDate && e.value.maxDate ? a = E(t, n, r) : (e.value.minDate && w(t, n) || e.value.maxDate && T(t, n)) && (a = !0) : a = !0, a;
	}, O = (t) => Array.isArray(e.value.allowedDates) && !e.value.allowedDates.length ? !0 : e.value.allowedDates ? !l(t, e.value.allowedDates, c(o.monthPicker, o.yearPicker)) : !1, k = (e) => !C(e), A = (e) => !t.value.noDisabledRange || !Wa({
		start: e[0],
		end: e[1]
	}).some((e) => k(e)), j = (e) => {
		if (e) {
			let t = Z(e);
			return t >= +o.yearRange[0] && t <= o.yearRange[1];
		}
		return !0;
	}, M = (e, n) => !!(Array.isArray(e) && e[n] && (t.value.maxRange || t.value.minRange) && j(e[n])), N = (e, n, r = 0) => {
		if (M(n, r) && j(e)) {
			let i = Ma(e, n[r]), a = g(n[r], e), o = a.length === 1 ? 0 : a.filter((e) => k(e)).length, s = Math.abs(i) - (t.value.minMaxRawRange ? 0 : o);
			if (t.value.minRange && t.value.maxRange) return s >= +t.value.minRange && s <= +t.value.maxRange;
			if (t.value.minRange) return s >= +t.value.minRange;
			if (t.value.maxRange) return s <= +t.value.maxRange;
		}
		return !0;
	}, P = () => !i.value.enableTimePicker || o.monthPicker || o.yearPicker || i.value.ignoreTimeValidation, F = (e) => Array.isArray(e) ? [e[0] ? _(e[0]) : null, e[1] ? _(e[1]) : null] : _(e), I = (e, t, n) => t ? e.find((e) => +e.hours === Wo(t) && e.minutes === "*" || +e.minutes === Ko(t) && +e.hours === Wo(t)) && n : !1, L = (e, t, n) => {
		let [r, i] = e, [a, o] = t;
		return !I(r, a, n) && !I(i, o, n) && n;
	}, R = (e, t) => {
		let n = Array.isArray(t) ? t : [t];
		return Array.isArray(o.disabledTimes) ? Array.isArray(o.disabledTimes[0]) ? L(o.disabledTimes, n, e) : !n.some((t) => I(o.disabledTimes, t, e)) : e;
	}, z = (e, t) => {
		let n = Array.isArray(t) ? [v(t[0]), t[1] ? v(t[1]) : void 0] : v(t), r = !o.disabledTimes(n);
		return e && r;
	}, B = (e, t) => o.disabledTimes ? Array.isArray(o.disabledTimes) ? R(t, e) : z(t, e) : t, V = (t) => {
		let n = !0;
		if (!t || P()) return !0;
		let r = !e.value.minDate && !e.value.maxDate ? F(t) : t;
		return (o.maxTime || e.value.maxDate) && (n = G(o.maxTime, e.value.maxDate, "max", d(r), n)), (o.minTime || e.value.minDate) && (n = G(o.minTime, e.value.minDate, "min", d(r), n)), B(t, n);
	}, ee = (t) => {
		if (!o.monthPicker) return !0;
		let n = !0, r = s(h(t));
		if (e.value.minDate && e.value.maxDate) {
			let t = s(h(e.value.minDate)), n = s(h(e.value.maxDate));
			return p(r, t) && f(r, n) || m(r, t) || m(r, n);
		}
		if (e.value.minDate) {
			let t = s(h(e.value.minDate));
			n = p(r, t) || m(r, t);
		}
		if (e.value.maxDate) {
			let t = s(h(e.value.maxDate));
			n = f(r, t) || m(r, t);
		}
		return n;
	}, H = a(() => (e) => !i.value.enableTimePicker || i.value.ignoreTimeValidation ? !0 : V(e)), U = a(() => (e) => o.monthPicker ? Array.isArray(e) && (t.value.enabled || n.value.enabled) ? !e.filter((e) => !ee(e)).length : ee(e) : !0), te = (t, n, r) => {
		if (!n || r && !e.value.maxDate || !r && !e.value.minDate) return !1;
		let i = r ? Sa(t, 1) : Pc(t, 1), a = [X(i), Z(i)];
		return r ? !T(...a) : !w(...a);
	}, W = (e, t, n) => [Q(s(e), { date: 1 }), Q(s(), {
		month: t,
		year: n,
		date: 1
	})], ne = (e, t, n, r) => {
		if (!e) return !0;
		if (r) {
			let r = n === "max" ? Yo(e, t) : Jo(e, t), i = {
				seconds: 0,
				milliseconds: 0
			};
			return r || Xo(Q(e, i), Q(t, i));
		}
		return n === "max" ? e.getTime() <= t.getTime() : e.getTime() >= t.getTime();
	}, G = (e, t, n, r, i) => {
		if (Array.isArray(r)) {
			let a = re(e, r[0], t), o = re(e, r[1], t);
			return ne(r[0], a, n, !!t) && ne(r[1], o, n, !!t) && i;
		}
		let a = re(e, r, t);
		return ne(r, a, n, !!t) && i;
	}, re = (e, t, n) => e ? y(e, t) : s(n ?? t);
	return {
		isDisabled: k,
		validateDate: C,
		validateMonthYearInRange: D,
		isDateRangeAllowed: A,
		checkMinMaxRange: N,
		isValidTime: V,
		validateMonthYear: te,
		validateMinDate: w,
		validateMaxDate: T,
		isValidDate: (e) => Array.isArray(e) ? Ra(e[0]) && (!e[1] || Ra(e[1])) : e ? Ra(e) : !1,
		checkPartialRangeValue: (e) => {
			if (e) return null;
			throw Error(u.prop("partial-range"));
		},
		checkRangeEnabled: (e, t) => {
			if (t) return e();
			throw Error(u.prop("range"));
		},
		checkMinMaxValue: (e, t, n) => {
			let r = n != null, i = t != null;
			if (!r && !i) return !1;
			let a = +n, o = +t;
			return r && i ? +e > a || +e < o : r ? +e > a : i ? +e < o : !1;
		},
		isTimeValid: H,
		isMonthValid: U
	};
}, yl = (e) => {
	let { rootEmit: t, rootProps: n, defaults: { timeConfig: r, flow: i } } = $(), o = F(0), s = N({
		[sl.timePicker]: !r.value.enableTimePicker || n.timePicker || n.monthPicker,
		[sl.calendar]: !1,
		[sl.header]: !1
	}), c = a(() => n.monthPicker || n.timePicker), l = (e) => {
		if (i.value?.steps?.length) {
			if (!e && c.value) return p();
			s[e] = !0, Object.keys(s).filter((e) => !s[e]).length || p();
		}
	}, u = () => {
		i.value?.steps?.length && o.value !== -1 && (o.value += 1, t("flow-step", o.value), p()), i.value?.steps?.length === o.value && S().then(() => d());
	}, d = () => {
		o.value = -1;
	}, f = (t, n, ...r) => {
		i.value?.steps[o.value] === t && e.value && e.value[n]?.(...r);
	}, p = (e = 0) => {
		e && (o.value += e), f(cl.month, "toggleMonthPicker", !0), f(cl.year, "toggleYearPicker", !0), f(cl.calendar, "toggleTimePicker", !1, !0), f(cl.time, "toggleTimePicker", !0, !0);
		let t = i.value?.steps[o.value];
		(t === cl.hours || t === cl.minutes || t === cl.seconds) && f(t, "toggleTimePicker", !0, !0, t);
	};
	return {
		childMount: l,
		updateFlowStep: u,
		resetFlow: d,
		handleFlow: p,
		flowStep: o
	};
};
function bl(e) {
	return (t = {}) => {
		let n = t.width ? String(t.width) : e.defaultWidth;
		return e.formats[n] || e.formats[e.defaultWidth];
	};
}
function xl(e) {
	return (t, n) => {
		let r = n?.context ? String(n.context) : "standalone", i;
		if (r === "formatting" && e.formattingValues) {
			let t = e.defaultFormattingWidth || e.defaultWidth, r = n?.width ? String(n.width) : t;
			i = e.formattingValues[r] || e.formattingValues[t];
		} else {
			let t = e.defaultWidth, r = n?.width ? String(n.width) : e.defaultWidth;
			i = e.values[r] || e.values[t];
		}
		let a = e.argumentCallback ? e.argumentCallback(t) : t;
		return i[a];
	};
}
function Sl(e) {
	return (t, n = {}) => {
		let r = n.width, i = r && e.matchPatterns[r] || e.matchPatterns[e.defaultMatchWidth], a = t.match(i);
		if (!a) return null;
		let o = a[0], s = r && e.parsePatterns[r] || e.parsePatterns[e.defaultParseWidth], c = Array.isArray(s) ? wl(s, (e) => e.test(o)) : Cl(s, (e) => e.test(o)), l;
		l = e.valueCallback ? e.valueCallback(c) : c, l = n.valueCallback ? n.valueCallback(l) : l;
		let u = t.slice(o.length);
		return {
			value: l,
			rest: u
		};
	};
}
function Cl(e, t) {
	for (let n in e) if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n])) return n;
}
function wl(e, t) {
	for (let n = 0; n < e.length; n++) if (t(e[n])) return n;
}
function Tl(e) {
	return (t, n = {}) => {
		let r = t.match(e.matchPattern);
		if (!r) return null;
		let i = r[0], a = t.match(e.parsePattern);
		if (!a) return null;
		let o = e.valueCallback ? e.valueCallback(a[0]) : a[0];
		o = n.valueCallback ? n.valueCallback(o) : o;
		let s = t.slice(i.length);
		return {
			value: o,
			rest: s
		};
	};
}
var El = {
	lessThanXSeconds: {
		one: "less than a second",
		other: "less than {{count}} seconds"
	},
	xSeconds: {
		one: "1 second",
		other: "{{count}} seconds"
	},
	halfAMinute: "half a minute",
	lessThanXMinutes: {
		one: "less than a minute",
		other: "less than {{count}} minutes"
	},
	xMinutes: {
		one: "1 minute",
		other: "{{count}} minutes"
	},
	aboutXHours: {
		one: "about 1 hour",
		other: "about {{count}} hours"
	},
	xHours: {
		one: "1 hour",
		other: "{{count}} hours"
	},
	xDays: {
		one: "1 day",
		other: "{{count}} days"
	},
	aboutXWeeks: {
		one: "about 1 week",
		other: "about {{count}} weeks"
	},
	xWeeks: {
		one: "1 week",
		other: "{{count}} weeks"
	},
	aboutXMonths: {
		one: "about 1 month",
		other: "about {{count}} months"
	},
	xMonths: {
		one: "1 month",
		other: "{{count}} months"
	},
	aboutXYears: {
		one: "about 1 year",
		other: "about {{count}} years"
	},
	xYears: {
		one: "1 year",
		other: "{{count}} years"
	},
	overXYears: {
		one: "over 1 year",
		other: "over {{count}} years"
	},
	almostXYears: {
		one: "almost 1 year",
		other: "almost {{count}} years"
	}
}, Dl = (e, t, n) => {
	let r, i = El[e];
	return r = typeof i == "string" ? i : t === 1 ? i.one : i.other.replace("{{count}}", t.toString()), n?.addSuffix ? n.comparison && n.comparison > 0 ? "in " + r : r + " ago" : r;
}, Ol = {
	lastWeek: "'last' eeee 'at' p",
	yesterday: "'yesterday at' p",
	today: "'today at' p",
	tomorrow: "'tomorrow at' p",
	nextWeek: "eeee 'at' p",
	other: "P"
}, kl = (e, t, n, r) => Ol[e], Al = {
	ordinalNumber: (e, t) => {
		let n = Number(e), r = n % 100;
		if (r > 20 || r < 10) switch (r % 10) {
			case 1: return n + "st";
			case 2: return n + "nd";
			case 3: return n + "rd";
		}
		return n + "th";
	},
	era: xl({
		values: {
			narrow: ["B", "A"],
			abbreviated: ["BC", "AD"],
			wide: ["Before Christ", "Anno Domini"]
		},
		defaultWidth: "wide"
	}),
	quarter: xl({
		values: {
			narrow: [
				"1",
				"2",
				"3",
				"4"
			],
			abbreviated: [
				"Q1",
				"Q2",
				"Q3",
				"Q4"
			],
			wide: [
				"1st quarter",
				"2nd quarter",
				"3rd quarter",
				"4th quarter"
			]
		},
		defaultWidth: "wide",
		argumentCallback: (e) => e - 1
	}),
	month: xl({
		values: {
			narrow: [
				"J",
				"F",
				"M",
				"A",
				"M",
				"J",
				"J",
				"A",
				"S",
				"O",
				"N",
				"D"
			],
			abbreviated: [
				"Jan",
				"Feb",
				"Mar",
				"Apr",
				"May",
				"Jun",
				"Jul",
				"Aug",
				"Sep",
				"Oct",
				"Nov",
				"Dec"
			],
			wide: [
				"January",
				"February",
				"March",
				"April",
				"May",
				"June",
				"July",
				"August",
				"September",
				"October",
				"November",
				"December"
			]
		},
		defaultWidth: "wide"
	}),
	day: xl({
		values: {
			narrow: [
				"S",
				"M",
				"T",
				"W",
				"T",
				"F",
				"S"
			],
			short: [
				"Su",
				"Mo",
				"Tu",
				"We",
				"Th",
				"Fr",
				"Sa"
			],
			abbreviated: [
				"Sun",
				"Mon",
				"Tue",
				"Wed",
				"Thu",
				"Fri",
				"Sat"
			],
			wide: [
				"Sunday",
				"Monday",
				"Tuesday",
				"Wednesday",
				"Thursday",
				"Friday",
				"Saturday"
			]
		},
		defaultWidth: "wide"
	}),
	dayPeriod: xl({
		values: {
			narrow: {
				am: "a",
				pm: "p",
				midnight: "mi",
				noon: "n",
				morning: "morning",
				afternoon: "afternoon",
				evening: "evening",
				night: "night"
			},
			abbreviated: {
				am: "AM",
				pm: "PM",
				midnight: "midnight",
				noon: "noon",
				morning: "morning",
				afternoon: "afternoon",
				evening: "evening",
				night: "night"
			},
			wide: {
				am: "a.m.",
				pm: "p.m.",
				midnight: "midnight",
				noon: "noon",
				morning: "morning",
				afternoon: "afternoon",
				evening: "evening",
				night: "night"
			}
		},
		defaultWidth: "wide",
		formattingValues: {
			narrow: {
				am: "a",
				pm: "p",
				midnight: "mi",
				noon: "n",
				morning: "in the morning",
				afternoon: "in the afternoon",
				evening: "in the evening",
				night: "at night"
			},
			abbreviated: {
				am: "AM",
				pm: "PM",
				midnight: "midnight",
				noon: "noon",
				morning: "in the morning",
				afternoon: "in the afternoon",
				evening: "in the evening",
				night: "at night"
			},
			wide: {
				am: "a.m.",
				pm: "p.m.",
				midnight: "midnight",
				noon: "noon",
				morning: "in the morning",
				afternoon: "in the afternoon",
				evening: "in the evening",
				night: "at night"
			}
		},
		defaultFormattingWidth: "wide"
	})
}, jl = {
	ordinalNumber: Tl({
		matchPattern: /^(\d+)(th|st|nd|rd)?/i,
		parsePattern: /\d+/i,
		valueCallback: (e) => parseInt(e, 10)
	}),
	era: Sl({
		matchPatterns: {
			narrow: /^(b|a)/i,
			abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
			wide: /^(before christ|before common era|anno domini|common era)/i
		},
		defaultMatchWidth: "wide",
		parsePatterns: { any: [/^b/i, /^(a|c)/i] },
		defaultParseWidth: "any"
	}),
	quarter: Sl({
		matchPatterns: {
			narrow: /^[1234]/i,
			abbreviated: /^q[1234]/i,
			wide: /^[1234](th|st|nd|rd)? quarter/i
		},
		defaultMatchWidth: "wide",
		parsePatterns: { any: [
			/1/i,
			/2/i,
			/3/i,
			/4/i
		] },
		defaultParseWidth: "any",
		valueCallback: (e) => e + 1
	}),
	month: Sl({
		matchPatterns: {
			narrow: /^[jfmasond]/i,
			abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
			wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i
		},
		defaultMatchWidth: "wide",
		parsePatterns: {
			narrow: [
				/^j/i,
				/^f/i,
				/^m/i,
				/^a/i,
				/^m/i,
				/^j/i,
				/^j/i,
				/^a/i,
				/^s/i,
				/^o/i,
				/^n/i,
				/^d/i
			],
			any: [
				/^ja/i,
				/^f/i,
				/^mar/i,
				/^ap/i,
				/^may/i,
				/^jun/i,
				/^jul/i,
				/^au/i,
				/^s/i,
				/^o/i,
				/^n/i,
				/^d/i
			]
		},
		defaultParseWidth: "any"
	}),
	day: Sl({
		matchPatterns: {
			narrow: /^[smtwf]/i,
			short: /^(su|mo|tu|we|th|fr|sa)/i,
			abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
			wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i
		},
		defaultMatchWidth: "wide",
		parsePatterns: {
			narrow: [
				/^s/i,
				/^m/i,
				/^t/i,
				/^w/i,
				/^t/i,
				/^f/i,
				/^s/i
			],
			any: [
				/^su/i,
				/^m/i,
				/^tu/i,
				/^w/i,
				/^th/i,
				/^f/i,
				/^sa/i
			]
		},
		defaultParseWidth: "any"
	}),
	dayPeriod: Sl({
		matchPatterns: {
			narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
			any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i
		},
		defaultMatchWidth: "any",
		parsePatterns: { any: {
			am: /^a/i,
			pm: /^p/i,
			midnight: /^mi/i,
			noon: /^no/i,
			morning: /morning/i,
			afternoon: /afternoon/i,
			evening: /evening/i,
			night: /night/i
		} },
		defaultParseWidth: "any"
	})
}, Ml = {
	code: "en-US",
	formatDistance: Dl,
	formatLong: {
		date: bl({
			formats: {
				full: "EEEE, MMMM do, y",
				long: "MMMM do, y",
				medium: "MMM d, y",
				short: "MM/dd/yyyy"
			},
			defaultWidth: "full"
		}),
		time: bl({
			formats: {
				full: "h:mm:ss a zzzz",
				long: "h:mm:ss a z",
				medium: "h:mm:ss a",
				short: "h:mm a"
			},
			defaultWidth: "full"
		}),
		dateTime: bl({
			formats: {
				full: "{{date}} 'at' {{time}}",
				long: "{{date}} 'at' {{time}}",
				medium: "{{date}}, {{time}}",
				short: "{{date}}, {{time}}"
			},
			defaultWidth: "full"
		})
	},
	formatRelative: kl,
	localize: Al,
	match: jl,
	options: {
		weekStartsOn: 0,
		firstWeekContainsDate: 1
	}
}, Nl = {
	noDisabledRange: !1,
	showLastInRange: !0,
	minMaxRawRange: !1,
	partialRange: !0,
	disableTimeRangeValidation: !1,
	maxRange: void 0,
	minRange: void 0,
	autoRange: void 0,
	fixedStart: !1,
	fixedEnd: !1,
	autoSwitchStartEnd: !0
}, Pl = {
	allowStopPropagation: !0,
	closeOnScroll: !1,
	modeHeight: 255,
	allowPreventDefault: !1,
	closeOnClearValue: !0,
	closeOnAutoApply: !0,
	noSwipe: !1,
	keepActionRow: !1,
	onClickOutside: void 0,
	tabOutClosesMenu: !0,
	arrowLeft: void 0,
	keepViewOnOffsetClick: !1,
	timeArrowHoldThreshold: 0,
	shadowDom: !1,
	mobileBreakpoint: 600,
	setDateOnMenuClose: !1,
	escClose: !0,
	spaceConfirm: !0,
	monthChangeOnArrows: !0,
	monthChangeOnScroll: !0
}, Fl = {
	enterSubmit: !0,
	tabSubmit: !0,
	openMenu: "open",
	selectOnFocus: !1,
	rangeSeparator: " - ",
	escClose: !0,
	format: void 0,
	maskFormat: void 0,
	applyOnBlur: !1,
	separators: void 0
}, Il = {
	dates: [],
	years: [],
	months: [],
	quarters: [],
	weeks: [],
	weekdays: [],
	options: { highlightDisabled: !1 }
}, Ll = {
	showSelect: !0,
	showCancel: !0,
	showNow: !1,
	showPreview: !0,
	selectBtnLabel: "Select",
	cancelBtnLabel: "Cancel",
	nowBtnLabel: "Now",
	nowBtnRound: void 0
}, Rl = {
	toggleOverlay: "Toggle overlay",
	menu: "Datepicker menu",
	input: "Datepicker input",
	openTimePicker: "Open time picker",
	closeTimePicker: "Close time Picker",
	incrementValue: (e) => `Increment ${e}`,
	decrementValue: (e) => `Decrement ${e}`,
	openTpOverlay: (e) => `Open ${e} overlay`,
	amPmButton: "Switch AM/PM mode",
	openYearsOverlay: "Open years overlay",
	openMonthsOverlay: "Open months overlay",
	nextMonth: "Next month",
	prevMonth: "Previous month",
	nextYear: "Next year",
	prevYear: "Previous year",
	day: void 0,
	weekDay: void 0,
	clearInput: "Clear value",
	calendarIcon: "Calendar icon",
	timePicker: "Time picker",
	monthPicker: (e) => `Month picker${e ? " overlay" : ""}`,
	yearPicker: (e) => `Year picker${e ? " overlay" : ""}`,
	timeOverlay: (e) => `${e} overlay`
}, zl = {
	menuAppearTop: "dp-menu-appear-top",
	menuAppearBottom: "dp-menu-appear-bottom",
	open: "dp-slide-down",
	close: "dp-slide-up",
	next: "calendar-next",
	previous: "calendar-prev",
	vNext: "dp-slide-up",
	vPrevious: "dp-slide-down"
}, Bl = {
	weekDays: [],
	months: [],
	years: [],
	times: {
		hours: [],
		minutes: [],
		seconds: []
	}
}, Vl = {
	month: "LLL",
	year: "yyyy",
	weekDay: "EEEEEE",
	quarter: "MMMM",
	day: "d",
	input: void 0,
	preview: void 0
}, Hl = {
	enableTimePicker: !0,
	ignoreTimeValidation: !1,
	enableSeconds: !1,
	enableMinutes: !0,
	is24: !0,
	noHoursOverlay: !1,
	noMinutesOverlay: !1,
	noSecondsOverlay: !1,
	hoursGridIncrement: 1,
	minutesGridIncrement: 5,
	secondsGridIncrement: 5,
	hoursIncrement: 1,
	minutesIncrement: 1,
	secondsIncrement: 1,
	timePickerInline: !1,
	startTime: void 0
}, Ul = {
	flowStep: 0,
	menuWrapRef: null,
	collapse: !1
}, Wl = {
	weekStart: pl.Monday,
	yearRange: () => [1900, 2100],
	ui: () => ({}),
	locale: () => Ml,
	dark: !1,
	transitions: !0,
	hideNavigation: () => [],
	vertical: !1,
	hideMonthYearSelect: !1,
	disableYearSelect: !1,
	autoApply: !1,
	disabledDates: () => [],
	hideOffsetDates: !1,
	noToday: !1,
	markers: () => [],
	presetDates: () => [],
	preventMinMaxNavigation: !1,
	reverseYears: !1,
	weekPicker: !1,
	arrowNavigation: !1,
	monthPicker: !1,
	yearPicker: !1,
	quarterPicker: !1,
	timePicker: !1,
	modelAuto: !1,
	multiDates: !1,
	range: !1,
	inline: !1,
	sixWeeks: !1,
	focusStartDate: !1,
	yearFirst: !1,
	loading: !1,
	centered: !1
}, Gl = {
	name: void 0,
	required: !1,
	autocomplete: "off",
	state: void 0,
	clearable: !0,
	alwaysClearable: !1,
	hideInputIcon: !1,
	id: void 0,
	inputmode: "none"
}, Kl = {
	type: "local",
	hideOnOffsetDates: !1,
	label: "W"
}, ql = (e) => {
	let { getMapKey: t, getMapKeyType: n, getTimeObjFromCurrent: r } = Jl();
	function i(t, n) {
		let r;
		return r = e.timezone ? new Xc(t ?? /* @__PURE__ */ new Date(), e.timezone) : t ? new Date(t) : /* @__PURE__ */ new Date(), n ? Q(r, {
			hours: 0,
			minutes: 0,
			seconds: 0,
			milliseconds: 0
		}) : r;
	}
	let o = () => {
		let e = A.value.enableSeconds ? ":ss" : "", t = A.value.enableMinutes ? ":mm" : "";
		return A.value.is24 ? `HH${t}${e}` : `hh${t}${e} aa`;
	}, s = () => e.monthPicker ? "MM/yyyy" : e.timePicker ? o() : e.weekPicker ? `${C.value?.type === "iso" ? "II" : "ww"}-RR` : e.yearPicker ? "yyyy" : e.quarterPicker ? "QQQ/yyyy" : A.value.enableTimePicker ? `MM/dd/yyyy, ${o()}` : "MM/dd/yyyy", c = (e) => r(i(), e, A.value.enableSeconds), l = () => E.value.enabled ? A.value.startTime && Array.isArray(A.value.startTime) ? [c(A.value.startTime[0]), c(A.value.startTime[1])] : null : A.value.startTime && !Array.isArray(A.value.startTime) ? c(A.value.startTime) : null, u = (e) => e ? typeof e == "boolean" ? e ? 2 : 0 : Math.max(+e, 2) : 0, d = (r) => {
		let a = n(e.monthPicker, e.yearPicker);
		return new Map(r.map((e) => {
			let n = i(e, f.value);
			return [t(n, a), n];
		}));
	}, f = a(() => e.monthPicker || e.yearPicker || e.quarterPicker), p = a(() => {
		let t = typeof e.multiCalendars == "object" && e.multiCalendars, n = {
			static: !0,
			solo: !1
		};
		if (!e.multiCalendars) return {
			...n,
			count: u(!1)
		};
		let r = t ? e.multiCalendars : {}, i = t ? r.count ?? !0 : e.multiCalendars, a = u(i);
		return Object.assign(n, r, { count: a });
	}), m = a(() => l()), h = a(() => ({
		...Rl,
		...e.ariaLabels
	})), g = a(() => ({
		...Bl,
		...e.filters
	})), _ = a(() => typeof e.transitions == "boolean" ? e.transitions ? zl : !1 : {
		...zl,
		...e.transitions
	}), v = a(() => ({
		...Ll,
		...e.actionRow
	})), y = a(() => typeof e.textInput == "object" ? {
		...Fl,
		...e.textInput,
		format: typeof e.textInput.format == "string" ? e.textInput.format : O.value.input,
		pattern: e.textInput.format ?? O.value.input,
		enabled: !0
	} : {
		...Fl,
		format: O.value.input,
		pattern: O.value.input,
		enabled: e.textInput
	}), b = a(() => {
		let t = { input: !1 };
		return typeof e.inline == "object" ? {
			...t,
			...e.inline,
			enabled: !0
		} : {
			enabled: e.inline,
			...t
		};
	}), x = a(() => ({
		...Pl,
		...e.config
	})), S = a(() => typeof e.highlight == "function" ? e.highlight : {
		...Il,
		...e.highlight
	}), C = a(() => typeof e.weekNumbers == "object" ? {
		type: e.weekNumbers?.type ?? Kl.type,
		hideOnOffsetDates: e.weekNumbers?.hideOnOffsetDates ?? Kl.hideOnOffsetDates,
		label: e.weekNumbers.label ?? Kl.label
	} : e.weekNumbers ? Kl : void 0), w = a(() => typeof e.multiDates == "boolean" ? {
		enabled: e.multiDates,
		dragSelect: !0,
		limit: null
	} : {
		enabled: !!e.multiDates,
		limit: e.multiDates?.limit ? +e.multiDates.limit : null,
		dragSelect: e.multiDates?.dragSelect ?? !0
	}), T = a(() => ({
		minDate: e.minDate ? i(e.minDate) : null,
		maxDate: e.maxDate ? i(e.maxDate) : null,
		disabledDates: Array.isArray(e.disabledDates) ? d(e.disabledDates) : e.disabledDates,
		allowedDates: Array.isArray(e.allowedDates) ? d(e.allowedDates) : null,
		highlight: typeof S.value == "object" && Array.isArray(S.value.dates) ? d(S.value.dates) : S.value,
		markers: e.markers?.length ? new Map(e.markers.map((e) => {
			let n = i(e.date);
			return [t(n, fl.DATE), e];
		})) : null
	})), E = a(() => typeof e.range == "object" ? {
		enabled: !0,
		...Nl,
		...e.range
	} : {
		enabled: e.range,
		...Nl
	}), D = a(() => ({ ...Object.fromEntries(Object.keys(e.ui).map((t) => {
		let n = t, r = e.ui[n];
		return n === "dayClass" ? [n, e.ui[n]] : [t, typeof e.ui[n] == "string" ? { [r]: !0 } : Object.fromEntries(r.map((e) => [e, !0]))];
	})) })), O = a(() => ({
		...Vl,
		...e.formats,
		input: e.formats?.input ?? s(),
		preview: e.formats?.preview ?? s()
	})), k = a(() => {
		if (e.teleport) return typeof e.teleport == "string" ? e.teleport : typeof e.teleport == "boolean" ? "body" : e.teleport;
	}), A = a(() => ({
		...Hl,
		...e.timeConfig
	}));
	return {
		transitions: _,
		multiCalendars: p,
		startTime: m,
		ariaLabels: h,
		filters: g,
		actionRow: v,
		textInput: y,
		inline: b,
		config: x,
		highlight: S,
		weekNumbers: C,
		range: E,
		safeDates: T,
		multiDates: w,
		ui: D,
		formats: O,
		teleport: k,
		timeConfig: A,
		flow: a(() => {
			if (e.flow) return {
				steps: [],
				partial: !1,
				...e.flow
			};
		}),
		inputAttrs: a(() => {
			let t = y.value.enabled ? "text" : "none";
			return e.inputAttrs ? {
				...Gl,
				inputmode: t,
				...e.inputAttrs
			} : {
				...Gl,
				inputmode: t
			};
		}),
		floatingConfig: a(() => ({
			offset: e.floating?.offset ?? 10,
			arrow: e.floating?.arrow ?? !0,
			strategy: e.floating?.strategy ?? void 0,
			placement: e.floating?.placement ?? void 0,
			flip: e.floating?.flip ?? !0,
			shift: e.floating?.shift ?? !0
		})),
		getDate: i
	};
}, Jl = () => {
	let e = (e, t) => zo(e, t ?? fl.DATE), t = (e, t) => e ? fl.MONTH_AND_YEAR : t ? fl.YEAR : fl.DATE, n = (t, n, r) => n.get(e(t, r)), r = (e) => e, i = (e) => e === 0 ? e : !e || Number.isNaN(+e) ? null : +e, a = () => [
		"a[href]",
		"area[href]",
		"input:not([disabled]):not([type='hidden'])",
		"select:not([disabled])",
		"textarea:not([disabled])",
		"button:not([disabled])",
		"[tabindex]:not([tabindex='-1'])",
		"[data-datepicker-instance]"
	].join(", "), o = (e, t) => {
		let n = [...document.querySelectorAll(a())];
		n = n.filter((t) => !e.contains(t) || "datepicker-instance" in t.dataset);
		let r = n.indexOf(e);
		if (r >= 0 && (t ? r - 1 >= 0 : r + 1 <= n.length)) return n[r + (t ? -1 : 1)];
	}, s = (e) => String(e).padStart(2, "0"), c = (e, t) => e?.querySelector(`[data-dp-element="${t}"]`), l = (e, t, n = !1) => {
		e && t.allowStopPropagation && (n && e.stopImmediatePropagation(), e.stopPropagation());
	}, u = (e, t, n = !1, r) => {
		if (e.key === dl.enter || e.key === dl.space) return n && e.preventDefault(), t();
		if (r) return r(e);
	}, d = (e, t) => {
		t.allowStopPropagation && e.stopPropagation(), t.allowPreventDefault && e.preventDefault();
	}, f = (e) => {
		if (e) return [...e.querySelectorAll("input, button, select, textarea, a[href]")][0];
	}, p = () => "ontouchstart" in globalThis || navigator.maxTouchPoints > 0, m = (e) => [
		12,
		1,
		2,
		3,
		4,
		5,
		6,
		7,
		8,
		9,
		10,
		11,
		12,
		1,
		2,
		3,
		4,
		5,
		6,
		7,
		8,
		9,
		10,
		11
	][e], h = (e) => {
		let t = [], n = (e) => e.filter((e) => !!e);
		for (let r = 0; r < e.length; r += 3) {
			let i = [
				e[r],
				e[r + 1],
				e[r + 2]
			];
			t.push(n(i));
		}
		return t;
	}, g = {
		prop: (e) => `"${e}" prop must be enabled!`,
		dateArr: (e) => `You need to use array as "model-value" binding in order to support "${e}"`
	}, _ = (e, t, n, r, i) => {
		let a = {
			hours: Wo,
			minutes: Ko,
			seconds: qo
		};
		if (!t) return r ? [a[e](n), a[e](n)] : a[e](n);
		if (Array.isArray(t) && r) {
			let r = t[0] ?? n, o = t[1];
			return [a[e](r), o ? a[e](o) : i[e][1] ?? a[e](n)];
		}
		return Array.isArray(t) && !r ? a[e](t[t.length - 1] ?? n) : a[e](t);
	};
	return {
		getMapKey: e,
		getMapKeyType: t,
		getMapDate: n,
		convertType: r,
		getNumVal: i,
		findNextFocusableElement: o,
		padZero: s,
		getElWithin: c,
		checkStopPropagation: l,
		checkKeyDown: u,
		handleEventPropagation: d,
		findFocusableEl: f,
		isTouchDevice: p,
		hoursToAmPmHours: m,
		getGroupedList: h,
		setTimeModelValue: (e, t, n, r) => {
			e.hours = _("hours", t, n, r, e), e.minutes = _("minutes", t, n, r, e), e.seconds = _("seconds", t, n, r, e);
		},
		getTimeObjFromCurrent: (e, t, n) => {
			let r = {
				hours: Wo(e),
				minutes: Ko(e),
				seconds: n ? qo(e) : 0
			};
			return Object.assign(r, t);
		},
		errorMapper: g
	};
}, Yl = () => {
	let { getDate: e } = $(), { getMapDate: t, getGroupedList: n } = Jl(), r = (t, n) => {
		if (!t) return e();
		let r = Q(e(t), {
			hours: 0,
			minutes: 0,
			seconds: 0,
			milliseconds: 0
		});
		return n ? qa(r) : r;
	}, i = (t, n) => {
		let r = e(n);
		return Q(r, {
			hours: +(t.hours ?? Wo(r)),
			minutes: +(t.minutes ?? Ko(r)),
			seconds: +(t.seconds ?? qo(r)),
			milliseconds: 0
		});
	}, a = (e, t) => [Ea(e, { weekStartsOn: +t }), Xa(e, { weekStartsOn: +t })], o = (e, t) => !e || !t ? !1 : Yo(r(e), r(t)), s = (e, t) => !e || !t ? !1 : Xo(r(e), r(t)), c = (e, t) => !e || !t ? !1 : Jo(r(e), r(t)), l = (e, t, n) => e?.[0] && e?.[1] ? c(n, e[0]) && o(n, e[1]) : e?.[0] && t ? c(n, e[0]) && o(n, t) || o(n, e[0]) && c(n, t) : !1, u = (e, t) => Wa({
		start: c(e, t) ? t : e,
		end: c(t, e) ? t : e
	}), d = (e) => `dp-${zo(e, "yyyy-MM-dd")}`, f = (t) => r(Q(e(t), { date: 1 })), p = (t, n) => {
		if (n) {
			let r = Z(e(n));
			if (r > t) return 12;
			if (r === t) return X(e(n));
		}
	}, m = (t, n) => {
		if (n) {
			let r = Z(e(n));
			return r < t ? -1 : r === t ? X(e(n)) : void 0;
		}
	}, h = (t) => {
		if (t) return Z(e(t));
	}, g = (e) => ({
		hours: Wo(e),
		minutes: Ko(e),
		seconds: qo(e)
	});
	return {
		resetDateTime: r,
		groupListAndMap: (e, t) => n(e).map((e) => e.map((e) => {
			let { active: n, disabled: r, isBetween: i, highlighted: a } = t(e);
			return {
				...e,
				active: n,
				disabled: r,
				className: {
					dp__overlay_cell_active: n,
					dp__overlay_cell: !n,
					dp__overlay_cell_disabled: r,
					dp__overlay_cell_pad: !0,
					dp__overlay_cell_active_disabled: r && n,
					dp__cell_in_between: i,
					"dp--highlighted": a
				}
			};
		})),
		setTime: i,
		getWeekFromDate: a,
		isDateAfter: c,
		isDateBefore: o,
		isDateBetween: l,
		isDateEqual: s,
		getDaysInBetween: u,
		getCellId: d,
		resetDate: f,
		getMinMonth: p,
		getMaxMonth: m,
		getYearFromDate: h,
		getTimeObj: g,
		setTimeValue: (t) => Q(e(), g(t)),
		sanitizeTime: (e, t, n) => t && (n || n === 0) ? Object.fromEntries([
			"hours",
			"minutes",
			"seconds"
		].map((r) => r === t ? [r, n] : [r, Number.isNaN(+e[r]) ? void 0 : +e[r]])) : {
			hours: Number.isNaN(+e.hours) ? void 0 : +e.hours,
			minutes: Number.isNaN(+e.minutes) ? void 0 : +e.minutes,
			seconds: Number.isNaN(+(e.seconds ?? "")) ? void 0 : +e.seconds
		},
		getBeforeAndAfterInRange: (e, t) => ({
			before: cc(r(t), e),
			after: xa(r(t), e)
		}),
		isModelAuto: (e) => Array.isArray(e) ? !!e[0] && !!e[1] : !1,
		matchDate: (n, r) => n ? r ? r instanceof Map ? !!t(n, r) : r(e(n)) : !1 : !0,
		checkHighlightMonth: (e, t, n) => typeof e == "function" ? e({
			month: t,
			year: n
		}) : e.months.some((e) => e.month === t && e.year === n),
		checkHighlightYear: (e, t) => typeof e == "function" ? e(t) : e.years.includes(t)
	};
}, Xl = () => {
	let { defaults: { config: e } } = $(), t = F(0);
	O(() => {
		n(), globalThis.addEventListener("resize", n, { passive: !0 });
	}), A(() => {
		globalThis.removeEventListener("resize", n);
	});
	let n = () => {
		t.value = globalThis.document.documentElement.clientWidth;
	};
	return { isMobile: a(() => t.value <= e.value.mobileBreakpoint || void 0) };
}, Zl = () => {
	let { getDate: e, state: t, modelValue: n, rootProps: r, defaults: { formats: i, textInput: a } } = $(), o = (t) => zo(Nc(e(), t), i.value.year, { locale: r.locale }), s = (t) => zo(Ac(e(), t), i.value.month, { locale: r.locale }), c = (e) => zo(e, i.value.weekDay, { locale: r.locale }), l = (e) => zo(e, i.value.quarter, { locale: r.locale }), u = (e, t) => [e, t].map((e) => l(e)).join("-"), d = (e) => zo(e, i.value.day, { locale: r.locale }), f = (e, t, n) => {
		let o = n ? i.value.preview : i.value.input;
		if (!e) return "";
		if (typeof o == "function") return o(e);
		let s = t ?? o, c = { locale: r.locale };
		return Array.isArray(e) ? `${zo(e[0], s, c)}${r.modelAuto && !e[1] ? "" : a.value.rangeSeparator}${e[1] ? zo(e[1], s, c) : ""}` : zo(e, s, c);
	}, p = () => {
		let e = (e) => zo(e, a.value.format);
		return Array.isArray(n.value) ? `${e(n.value[0])} ${a.value.rangeSeparator} ${n.value[1] ? e(n.value[1]) : ""}` : "";
	};
	return {
		formatYear: o,
		formatMonth: s,
		formatWeekDay: c,
		formatQuarter: l,
		formatSelectedDate: f,
		formatForTextInput: () => t.isInputFocused && n.value ? Array.isArray(n.value) ? p() : zo(n.value, a.value.format) : f(n.value),
		formatPreview: (e) => f(e, void 0, !0),
		formatQuarterText: u,
		formatDay: d
	};
}, Ql = () => {
	let { rootProps: e } = $(), { formatYear: t, formatMonth: n } = Zl();
	return {
		getMonths: () => [
			0,
			1,
			2,
			3,
			4,
			5,
			6,
			7,
			8,
			9,
			10,
			11
		].map((e) => ({
			text: n(e),
			value: e
		})),
		getYears: () => {
			let n = [];
			for (let r = +e.yearRange[0]; r <= +e.yearRange[1]; r++) n.push({
				value: +r,
				text: t(r)
			});
			return e.reverseYears ? n.reverse() : n;
		},
		isOutOfYearRange: (t) => t < +e.yearRange[0] || t > +e.yearRange[1]
	};
}, $l = (e) => ({
	openMenu: () => e.value?.openMenu(),
	closeMenu: () => e.value?.closeMenu(),
	selectDate: () => e.value?.selectDate(),
	clearValue: () => e.value?.clearValue(),
	formatInputValue: () => e.value?.formatInputValue(),
	updateInternalModelValue: (t) => e.value?.updateInternalModelValue(t),
	setMonthYear: (t, n) => e.value?.setMonthYear(t, n),
	parseModel: () => e.value?.parseModel(),
	switchView: (t, n) => e.value?.switchView(t, n),
	handleFlow: () => e.value?.handleFlow(),
	toggleMenu: () => e.value?.toggleMenu(),
	dpMenuRef: () => e.value?.dpMenuRef(),
	dpWrapMenuRef: () => e.value?.dpWrapMenuRef(),
	inputRef: () => e.value?.inputRef()
}), eu = () => ({ boolHtmlAttribute: (e) => e ? !0 : void 0 }), tu = () => {
	let { getDate: e, rootProps: t, defaults: { textInput: n, startTime: r, timeConfig: i } } = $(), { getTimeObjFromCurrent: o } = Jl(), s = F(!1), c = a(() => Array.isArray(r.value) ? r.value[0] : r.value ?? o(e(), {}, i.value.enableSeconds)), l = (e, t) => {
		let n = /[^a-zA-Z]+/g, r = /\D+/g, i = t.split(r), a = e.split(n), o = e.match(n) || [], s = t.match(r) || [], c = "";
		for (let e = 0; e < i.length && e < a.length; e++) {
			e > 0 && s[e - 1] && (c += o[e - 1] || s[e - 1]);
			let t = i[e]?.length;
			c += a[e]?.slice(0, t);
		}
		return c;
	}, u = (n, r, i) => {
		let a = ac(n, l(r, n), e(), { locale: t.locale });
		return Ra(a) && La(a) ? i || s.value ? a : Q(a, {
			hours: +c.value.hours,
			minutes: +c.value.minutes,
			seconds: +(c.value.seconds ?? 0),
			milliseconds: 0
		}) : null;
	};
	return {
		textPasted: s,
		parseFreeInput: (e, t) => {
			if (typeof n.value.pattern == "string") return u(e, n.value.pattern, t);
			if (Array.isArray(n.value.pattern)) {
				let r = null;
				for (let i of n.value.pattern) if (r = u(e, i, t), r) break;
				return r;
			}
			return typeof n.value.pattern == "function" ? n.value.pattern(e) : null;
		},
		applyMaxValues: (e, t) => {
			let n = {
				MM: 12,
				DD: 31,
				hh: 23,
				mm: 59,
				ss: 59
			}, r = "", i = 0;
			for (let a = 0; a < t.length; a++) {
				let o = t[a], s = o.length, c = e.slice(i, i + s);
				if (!c) break;
				if (c.length < s) r += c;
				else {
					let e = Number.parseInt(c, 10);
					n[o] && e > n[o] && (e = n[o]), r += e.toString().padStart(s, "0").slice(0, s);
				}
				i += s;
			}
			return r;
		},
		createMaskedValue: (e, t) => {
			let n = /(YYYY|MM|DD|hh|mm|ss)/g, r = [...t.matchAll(n)].map((e) => e[0]), i = t.replace(n, "|").split("|").filter(Boolean), a = r.map((e) => e.length), o = "", s = 0;
			for (let t = 0; t < r.length; t++) {
				let n = a[t], r = e.slice(s, s + n);
				if (!r) break;
				o += r, r.length === n && i[t] && (o += i[t]), s += n;
			}
			return o;
		}
	};
}, nu = /* @__PURE__ */ ((e) => (e.Input = "input", e.DatePicker = "date-picker", e.Calendar = "calendar", e.DatePickerHeader = "date-picker-header", e.Menu = "menu", e.ActionRow = "action-row", e.TimePicker = "time-picker", e.TimeInput = "time-input", e.PassTrough = "pass-trough", e.MonthPicker = "month-picker", e.YearMode = "year-mode", e.QuarterPicker = "quarter-picker", e.YearPicker = "year-picker", e))(nu || {}), ru = [
	"time-input",
	"time-picker",
	"pass-trough"
], iu = [
	{
		name: "trigger",
		use: ["input"]
	},
	{
		name: "input-icon",
		use: ["input"]
	},
	{
		name: "clear-icon",
		use: ["input"]
	},
	{
		name: "dp-input",
		use: ["input"]
	},
	{
		name: "clock-icon",
		use: [
			"time-picker",
			"time-input",
			"pass-trough"
		]
	},
	{
		name: "arrow-left",
		use: [
			"date-picker-header",
			"pass-trough",
			"year-mode"
		]
	},
	{
		name: "arrow-right",
		use: [
			"date-picker-header",
			"pass-trough",
			"year-mode"
		]
	},
	{
		name: "arrow-up",
		use: [
			"time-picker",
			"time-input",
			"date-picker-header",
			"pass-trough"
		]
	},
	{
		name: "arrow-down",
		use: [
			"time-picker",
			"time-input",
			"date-picker-header",
			"pass-trough"
		]
	},
	{
		name: "calendar-icon",
		use: [
			"date-picker-header",
			"time-picker",
			"pass-trough",
			"year-mode"
		]
	},
	{
		name: "day",
		use: ["calendar", "pass-trough"]
	},
	{
		name: "month-overlay-value",
		use: [
			"date-picker-header",
			"pass-trough",
			"month-picker"
		]
	},
	{
		name: "year-overlay-value",
		use: [
			"date-picker-header",
			"pass-trough",
			"year-mode",
			"year-picker"
		]
	},
	{
		name: "year-overlay",
		use: ["date-picker-header", "pass-trough"]
	},
	{
		name: "month-overlay",
		use: ["date-picker-header", "pass-trough"]
	},
	{
		name: "month-overlay-header",
		use: ["date-picker-header", "pass-trough"]
	},
	{
		name: "year-overlay-header",
		use: ["date-picker-header", "pass-trough"]
	},
	{
		name: "hours-overlay-value",
		use: ru
	},
	{
		name: "hours-overlay-header",
		use: ru
	},
	{
		name: "minutes-overlay-value",
		use: ru
	},
	{
		name: "minutes-overlay-header",
		use: ru
	},
	{
		name: "seconds-overlay-value",
		use: ru
	},
	{
		name: "seconds-overlay-header",
		use: ru
	},
	{
		name: "hours",
		use: [
			"time-input",
			"time-picker",
			"pass-trough"
		]
	},
	{
		name: "minutes",
		use: [
			"time-input",
			"time-picker",
			"pass-trough"
		]
	},
	{
		name: "seconds",
		use: [
			"time-input",
			"time-picker",
			"pass-trough"
		]
	},
	{
		name: "month",
		use: [
			"date-picker-header",
			"time-picker",
			"pass-trough"
		]
	},
	{
		name: "year",
		use: [
			"date-picker-header",
			"time-picker",
			"pass-trough",
			"year-mode"
		]
	},
	{
		name: "action-buttons",
		use: ["action-row"]
	},
	{
		name: "action-preview",
		use: ["action-row"]
	},
	{
		name: "calendar-header",
		use: ["calendar", "pass-trough"]
	},
	{
		name: "marker-tooltip",
		use: ["calendar", "pass-trough"]
	},
	{
		name: "action-extra",
		use: ["menu"]
	},
	{
		name: "time-picker-overlay",
		use: [
			"time-picker",
			"time-picker",
			"pass-trough"
		]
	},
	{
		name: "am-pm-button",
		use: [
			"time-picker",
			"time-input",
			"pass-trough"
		]
	},
	{
		name: "left-sidebar",
		use: ["menu"]
	},
	{
		name: "right-sidebar",
		use: ["menu"]
	},
	{
		name: "month-year",
		use: [
			"date-picker-header",
			"pass-trough",
			"month-picker",
			"year-picker"
		]
	},
	{
		name: "time-picker",
		use: ["date-picker", "pass-trough"]
	},
	{
		name: "action-row",
		use: ["action-row"]
	},
	{
		name: "marker",
		use: ["calendar", "pass-trough"]
	},
	{
		name: "quarter",
		use: ["quarter-picker", "pass-trough"]
	},
	{
		name: "top-extra",
		use: [
			"date-picker-header",
			"pass-trough",
			"month-picker",
			"quarter-picker",
			"year-picker"
		]
	},
	{
		name: "tp-inline-arrow-up",
		use: [
			"date-picker",
			"time-input",
			"time-picker",
			"pass-trough"
		]
	},
	{
		name: "tp-inline-arrow-down",
		use: [
			"date-picker",
			"time-input",
			"time-picker",
			"pass-trough"
		]
	},
	{
		name: "arrow",
		use: ["menu"]
	},
	{
		name: "menu-header",
		use: ["menu"]
	}
], au = (e, t) => iu.filter((n) => e[n.name] && n.use.includes(t)).map((e) => e.name), ou = (e, t) => iu.map((e) => e.name).concat(t?.filter((e) => e.slot).map((e) => e.slot) ?? []).filter((t) => !!e[t]), su = {
	key: 1,
	class: "dp__input_wrap"
}, cu = [
	"id",
	"name",
	"inputmode",
	"placeholder",
	"disabled",
	"readonly",
	"required",
	"value",
	"autocomplete",
	"aria-label",
	"aria-disabled",
	"aria-invalid"
], lu = {
	key: 1,
	class: "dp--clear-btn"
}, uu = ["aria-label"], du = /* @__PURE__ */ p({
	__name: "DatepickerInput",
	props: { isMenuOpen: {
		type: Boolean,
		default: !1
	} },
	emits: [
		"clear",
		"open",
		"set-input-date",
		"close",
		"select-date",
		"set-empty-date",
		"toggle",
		"focus",
		"blur",
		"real-blur"
	],
	setup(e, { expose: t, emit: n }) {
		let r = n, i = e, { rootEmit: u, inputValue: d, rootProps: p, defaults: { textInput: m, ariaLabels: h, inline: g, config: _, range: v, multiDates: y, ui: b, inputAttrs: x } } = $(), { checkMinMaxRange: w, isValidDate: T } = vl(), { parseFreeInput: E, textPasted: D, createMaskedValue: O, applyMaxValues: k } = tu(), { checkKeyDown: A, checkStopPropagation: M } = Jl(), { boolHtmlAttribute: N } = eu(), P = G("dp-input"), I = F(null), R = F(!1), z = a(() => ({
			dp__pointer: !p.disabled && !p.readonly && !m.value.enabled,
			dp__disabled: p.disabled,
			dp__input_readonly: !m.value.enabled,
			dp__input: !0,
			dp__input_not_clearable: !x.value.clearable,
			dp__input_icon_pad: !x.value.hideInputIcon,
			dp__input_valid: typeof x.value.state == "boolean" && x.value.state,
			dp__input_invalid: typeof x.value.state == "boolean" && !x.value.state,
			dp__input_focus: R.value || i.isMenuOpen,
			dp__input_reg: !m.value.enabled,
			...b.value.input
		})), B = () => {
			r("set-input-date", null), x && p.autoApply && (r("set-empty-date"), I.value = null);
		}, V = (e) => {
			if (m.value.separators?.length) {
				let t = new RegExp(m.value.separators.map((e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"));
				return e.split(t);
			}
			return e.split(m.value.rangeSeparator);
		}, ee = (e) => {
			let [t, n] = V(e);
			if (t) {
				let e = E(t.trim(), d.value), r = n ? E(n.trim(), d.value) : void 0;
				if (Jo(e, r)) return;
				let i = e && r ? [e, r] : [e];
				w(r, i, 0) && (I.value = e ? i : null);
			}
		}, H = () => {
			D.value = !0;
		}, te = (e) => {
			if (v.value.enabled) ee(e);
			else if (y.value.enabled) {
				let t = e.split(";");
				I.value = t.map((e) => E(e.trim())).filter((e) => !!e);
			} else I.value = E(e, d.value);
		}, W = (e) => {
			let t = typeof e == "string" ? e : e.target?.value, n = m?.value?.maskFormat, a = t;
			if (typeof n == "string") {
				let e = [...n.matchAll(/(YYYY|MM|DD|hh|mm|ss)/g)].map((e) => e[0]), r = t.replace(/\D/g, ""), i = k(r, e);
				a = O(i, n);
			}
			a === "" ? B() : (m.value.openMenu && !i.isMenuOpen && r("open"), te(a), r("set-input-date", I.value)), D.value = !1, d.value = a, u("text-input", e, I.value);
		}, ne = (e) => {
			m.value.enabled ? (te(e.target.value), m.value.enterSubmit && T(I.value) && d.value !== "" ? (r("set-input-date", I.value, !0), I.value = null) : m.value.enterSubmit && d.value === "" && (I.value = null, r("clear"))) : K(e);
		}, re = (e, t) => {
			m.value.enabled && m.value.tabSubmit && !t && te(e.target.value), m.value.tabSubmit && T(I.value) && d.value !== "" ? (r("set-input-date", I.value, !0, !0), I.value = null) : m.value.tabSubmit && d.value === "" && (I.value = null, r("clear"));
		}, ie = () => {
			R.value = !0, r("focus"), S().then(() => {
				m.value.enabled && m.value.selectOnFocus && P.value?.select();
			});
		}, K = (e) => {
			if (M(e, _.value, !0), m.value.enabled && m.value.openMenu && !g.value.input) {
				if (m.value.openMenu === "open" && !i.isMenuOpen) return r("open");
				if (m.value.openMenu === "toggle") return r("toggle");
			} else m.value.enabled || r("toggle");
		}, q = () => {
			r("real-blur"), R.value = !1, (!i.isMenuOpen || g.value.enabled && g.value.input) && r("blur"), (p.autoApply && m.value.enabled && I.value && !i.isMenuOpen || m.value.applyOnBlur) && (r("set-input-date", I.value), r("select-date"), I.value = null);
		}, J = (e) => {
			M(e, _.value, !0), r("clear");
		}, ae = () => {
			r("close");
		}, se = (e) => {
			if (e.key === "Tab" && re(e), e.key === "Enter" && ne(e), e.key === "Escape" && m.value.escClose && ae(), !m.value.enabled) {
				if (e.code === "Tab") return;
				e.preventDefault();
			}
		}, ce = () => {
			P.value?.focus({ preventScroll: !0 });
		}, le = (e) => {
			I.value = e;
		}, ue = (e) => {
			e.key === dl.tab && re(e, !0);
		};
		return t({
			focusInput: ce,
			setParsedDate: le
		}), (t, n) => (j(), c("div", { onClick: K }, [!t.$slots["dp-input"] && !U(g).enabled ? L(t.$slots, "trigger", { key: 0 }) : s("", !0), !t.$slots.trigger && (!U(g).enabled || U(g).input) ? (j(), c("div", su, [
			!t.$slots.trigger && (!U(g).enabled || U(g).enabled && U(g).input) ? L(t.$slots, "dp-input", {
				key: 0,
				value: U(d),
				isMenuOpen: e.isMenuOpen,
				onInput: W,
				onEnter: ne,
				onTab: re,
				onClear: J,
				onBlur: q,
				onKeypress: se,
				onPaste: H,
				onFocus: ie,
				openMenu: () => t.$emit("open"),
				closeMenu: () => t.$emit("close"),
				toggleMenu: () => t.$emit("toggle")
			}, () => [l("input", {
				id: U(x).id,
				ref: "dp-input",
				"data-test-id": "dp-input",
				name: U(x).name,
				class: C(z.value),
				inputmode: U(x).inputmode,
				placeholder: U(p).placeholder,
				disabled: U(N)(U(p).disabled),
				readonly: U(N)(U(p).readonly),
				required: U(N)(U(x).required),
				value: U(d),
				autocomplete: U(x).autocomplete,
				"aria-label": U(h).input,
				"aria-disabled": U(p).disabled || void 0,
				"aria-invalid": U(x).state === !1 || void 0,
				onInput: W,
				onBlur: q,
				onFocus: ie,
				onKeypress: se,
				onKeydown: n[0] ||= (e) => se(e),
				onPaste: H,
				onInvalid: n[1] ||= (e) => U(u)("invalid", e)
			}, null, 42, cu)]) : s("", !0),
			l("div", { onClick: n[4] ||= (e) => r("toggle") }, [t.$slots["input-icon"] && !U(x).hideInputIcon ? (j(), c("span", {
				key: 0,
				class: "dp__input_icon",
				onClick: n[2] ||= (e) => r("toggle")
			}, [L(t.$slots, "input-icon")])) : s("", !0), !t.$slots["input-icon"] && !U(x).hideInputIcon && !t.$slots["dp-input"] ? (j(), o(U(Zc), {
				key: 1,
				"aria-label": U(h)?.calendarIcon,
				class: "dp__input_icon dp__input_icons",
				onClick: n[3] ||= (e) => r("toggle")
			}, null, 8, ["aria-label"])) : s("", !0)]),
			t.$slots["clear-icon"] && (U(x).alwaysClearable || U(d) && U(x).clearable && !U(p).disabled && !U(p).readonly) ? (j(), c("span", lu, [L(t.$slots, "clear-icon", { clear: J })])) : s("", !0),
			!t.$slots["clear-icon"] && (U(x).alwaysClearable || U(x).clearable && U(d) && !U(p).disabled && !U(p).readonly) ? (j(), c("button", {
				key: 2,
				"aria-label": U(h)?.clearInput,
				class: "dp--clear-btn",
				type: "button",
				"data-test-id": "clear-input-value-btn",
				onKeydown: n[5] ||= (e) => U(A)(e, () => J(e), !0, ue),
				onClick: n[6] ||= oe((e) => J(e), ["prevent"])
			}, [f(U(Qc), { class: "dp__input_icons" })], 40, uu)) : s("", !0)
		])) : s("", !0)]));
	}
}), fu = {
	ref: "action-row",
	class: "dp__action_row"
}, pu = ["title"], mu = {
	ref: "action-buttons-container",
	class: "dp__action_buttons",
	"data-dp-element": "action-row"
}, hu = ["disabled"], gu = /* @__PURE__ */ p({
	__name: "ActionRow",
	props: {
		menuMount: {
			type: Boolean,
			default: !1
		},
		calendarWidth: { default: 0 }
	},
	emits: [
		"close-picker",
		"select-date",
		"select-now"
	],
	setup(e, { emit: t }) {
		let r = t, i = e, { rootEmit: o, rootProps: u, modelValue: f, defaults: { actionRow: p, multiCalendars: m, inline: h, range: g, multiDates: _, formats: v } } = $(), { isTimeValid: y, isMonthValid: b } = vl(), { formatPreview: S } = Zl(), { checkKeyDown: C, convertType: E } = Jl(), { boolHtmlAttribute: D } = eu(), k = G("action-buttons-container"), M = G("action-row"), N = F(!1), P = F({});
		O(() => {
			I(), globalThis.addEventListener("resize", I);
		}), A(() => {
			globalThis.removeEventListener("resize", I);
		});
		let I = () => {
			N.value = !1, setTimeout(() => {
				let e = k.value?.getBoundingClientRect(), t = M.value?.getBoundingClientRect();
				e && t && (P.value.maxWidth = `${t.width - e.width - 20}px`), N.value = !0;
			}, 0);
		}, R = a(() => g.value.enabled && !g.value.partialRange && f.value ? f.value.length === 2 : !0), z = a(() => !y.value(f.value) || !b.value(f.value) || !R.value), V = () => {
			let e = v.value.preview;
			return u.timePicker || u.monthPicker, e(E(f.value));
		}, ee = () => {
			let e = f.value;
			return m.value.count > 0 ? `${S(e[0])} - ${S(e[1])}` : [S(e[0]), S(e[1])];
		}, H = a(() => !f.value || !i.menuMount ? "" : typeof v.value.preview == "string" ? Array.isArray(f.value) ? f.value.length === 2 && f.value[1] ? ee() : _.value.enabled ? f.value.map((e) => `${S(e)}`) : u.modelAuto ? `${S(f.value[0])}` : `${S(f.value[0])} -` : S(f.value) : V()), te = () => _.value.enabled ? "; " : " - ", W = a(() => Array.isArray(H.value) ? H.value.join(te()) : H.value), ne = () => {
			y.value(f.value) && b.value(f.value) && R.value ? r("select-date") : o("invalid-select");
		};
		return (e, t) => (j(), c("div", fu, [e.$slots["action-row"] ? L(e.$slots, "action-row", w(x({ key: 0 }, {
			modelValue: U(f),
			disabled: z.value,
			selectDate: () => e.$emit("select-date"),
			closePicker: () => e.$emit("close-picker")
		}))) : (j(), c(n, { key: 1 }, [U(p).showPreview ? (j(), c("div", {
			key: 0,
			class: "dp__selection_preview",
			title: W.value || void 0,
			style: T(P.value)
		}, [e.$slots["action-preview"] && N.value ? L(e.$slots, "action-preview", {
			key: 0,
			value: U(f),
			formatValue: W.value
		}) : s("", !0), !e.$slots["action-preview"] && N.value ? (j(), c(n, { key: 1 }, [d(B(W.value), 1)], 64)) : s("", !0)], 12, pu)) : s("", !0), l("div", mu, [e.$slots["action-buttons"] ? L(e.$slots, "action-buttons", {
			key: 0,
			value: U(f),
			selectDate: ne,
			selectionDisabled: z.value
		}) : s("", !0), e.$slots["action-buttons"] ? s("", !0) : (j(), c(n, { key: 1 }, [
			!U(h).enabled && U(p).showCancel ? (j(), c("button", {
				key: 0,
				ref: "cancel-btn",
				type: "button",
				"data-dp-action-element": "0",
				class: "dp__action_button dp__action_cancel",
				onClick: t[0] ||= (t) => e.$emit("close-picker"),
				onKeydown: t[1] ||= (t) => U(C)(t, () => e.$emit("close-picker"))
			}, B(U(p).cancelBtnLabel), 545)) : s("", !0),
			U(p).showNow ? (j(), c("button", {
				key: 1,
				type: "button",
				"data-dp-action-element": "0",
				class: "dp__action_button dp__action_cancel",
				onClick: t[2] ||= (t) => e.$emit("select-now"),
				onKeydown: t[3] ||= (t) => U(C)(t, () => e.$emit("select-now"))
			}, B(U(p).nowBtnLabel), 33)) : s("", !0),
			U(p).showSelect ? (j(), c("button", {
				key: 2,
				ref: "select-btn",
				type: "button",
				"data-dp-action-element": "0",
				class: "dp__action_button dp__action_select",
				disabled: U(D)(z.value),
				"data-test-id": "select-button",
				onKeydown: t[4] ||= (e) => U(C)(e, () => ne()),
				onClick: ne
			}, B(U(p).selectBtnLabel), 41, hu)) : s("", !0)
		], 64))], 512)], 64))], 512));
	}
}), _u = () => {
	let { rootProps: e, defaults: { multiCalendars: t } } = $();
	return {
		hideNavigationButtons: a(() => (t) => e.hideNavigation?.includes(t)),
		showLeftIcon: a(() => (e) => t.value.count ? t.value.solo ? !0 : e === 0 : !0),
		showRightIcon: a(() => (e) => t.value.count ? t.value.solo ? !0 : e === t.value.count - 1 : !0)
	};
}, vu = [
	"role",
	"aria-label",
	"tabindex"
], yu = { class: "dp__selection_grid_header" }, bu = [
	"aria-selected",
	"aria-disabled",
	"data-dp-action-element",
	"data-dp-element-active",
	"data-test-id",
	"onClick",
	"onKeydown",
	"onMouseover"
], xu = ["aria-label", "data-dp-action-element"], Su = /* @__PURE__ */ p({
	__name: "SelectionOverlay",
	props: {
		items: {},
		type: {},
		useRelative: { type: Boolean },
		height: {},
		overlayLabel: {},
		isLast: { type: Boolean },
		level: {}
	},
	emits: [
		"selected",
		"toggle",
		"reset-flow",
		"hover-value"
	],
	setup(e, { emit: t }) {
		let r = t, i = e, { setState: o, defaults: { ariaLabels: u, config: f } } = $(), { hideNavigationButtons: p } = _u(), { handleEventPropagation: m, checkKeyDown: h } = Jl(), g = G("toggle-button"), _ = G("overlay-container"), v = G("grid-wrap"), y = F(!1), b = F(null), x = F(), w = F(0);
		D(() => {
			b.value = null;
		}), O(async () => {
			await S(), R(), o("arrowNavigationLevel", i.level ?? 1);
		}), A(() => {
			o("arrowNavigationLevel", (i.level ?? 1) - 1);
		});
		let E = a(() => ({
			dp__overlay: !0,
			"dp--overlay-absolute": !i.useRelative,
			"dp--overlay-relative": i.useRelative
		})), k = a(() => i.useRelative ? {
			height: `${i.height}px`,
			width: "var(--dp-menu-min-width)"
		} : void 0), M = a(() => ({ dp__overlay_col: !0 })), N = a(() => ({
			dp__btn: !0,
			dp__button: !0,
			dp__overlay_action: !0,
			dp__over_action_scroll: y.value,
			dp__button_bottom: i.isLast
		})), P = a(() => ({
			dp__overlay_container: !0,
			dp__container_flex: i.items?.length <= 6,
			dp__container_block: i.items?.length > 6
		}));
		K(() => i.items, () => R(!1), { deep: !0 });
		let R = (e = !0) => {
			S().then(() => {
				let t = document.querySelector(`[data-dp-element-active="${i.level ?? 1}"]`), n = pe(v), r = pe(g), a = pe(_), o = r ? r.getBoundingClientRect().height : 0;
				n && (n.getBoundingClientRect().height ? w.value = n.getBoundingClientRect().height - o : w.value = f.value.modeHeight - o), t && a && e && (a.scrollTop = t.offsetTop - a.offsetTop - (w.value / 2 - t.getBoundingClientRect().height) - o);
			});
		}, z = (e) => {
			e.disabled || r("selected", e.value);
		}, V = () => {
			r("toggle"), r("reset-flow");
		}, ee = (e) => {
			f.value.escClose && (V(), m(e, f.value));
		}, H = (e) => {
			x.value = e, r("hover-value", e);
		}, te = (e) => {
			if (e.key === dl.esc) return ee(e);
		}, W = (e) => {
			if (e.key === dl.enter) return V();
		};
		return (t, r) => (j(), c("div", {
			ref: "grid-wrap",
			class: C(E.value),
			style: T(k.value),
			role: e.useRelative ? void 0 : "dialog",
			"aria-label": e.overlayLabel,
			tabindex: e.useRelative ? void 0 : "0",
			onKeydown: te,
			onClick: r[0] ||= oe(() => {}, ["prevent"])
		}, [l("div", {
			ref: "overlay-container",
			class: C(P.value),
			style: T({ "--dp-overlay-height": `${w.value}px` }),
			role: "grid"
		}, [l("div", yu, [L(t.$slots, "header")]), L(t.$slots, "overlay", {}, () => [(j(!0), c(n, null, I(e.items, (r, i) => (j(), c("div", {
			key: i,
			class: C(["dp__overlay_row", { dp__flex_row: e.items.length >= 3 }]),
			role: "row"
		}, [(j(!0), c(n, null, I(r, (n) => (j(), c("div", {
			key: n.value,
			role: "gridcell",
			class: C(M.value),
			"aria-selected": n.active || void 0,
			"aria-disabled": n.disabled || void 0,
			"data-dp-action-element": e.level ?? 1,
			"data-dp-element-active": n.active ? e.level ?? 1 : void 0,
			tabindex: "0",
			"data-test-id": n.text,
			onClick: oe((e) => z(n), ["prevent"]),
			onKeydown: (e) => U(h)(e, () => z(n), !0),
			onMouseover: (e) => H(n.value)
		}, [l("div", { class: C(n.className) }, [L(t.$slots, "item", { item: n }, () => [d(B(n.text), 1)])], 2)], 42, bu))), 128))], 2))), 128))])], 6), t.$slots["button-icon"] ? J((j(), c("button", {
			key: 0,
			ref: "toggle-button",
			type: "button",
			"aria-label": U(u)?.toggleOverlay,
			class: C(N.value),
			tabindex: "0",
			"data-dp-action-element": e.level ?? 1,
			onClick: V,
			onKeydown: W
		}, [L(t.$slots, "button-icon")], 42, xu)), [[ie, !U(p)(e.type)]]) : s("", !0)], 46, vu));
	}
}), Cu = ["data-dp-mobile"], wu = /* @__PURE__ */ p({
	__name: "InstanceWrap",
	props: {
		stretch: { type: Boolean },
		collapse: { type: Boolean }
	},
	setup(e) {
		let { defaults: { multiCalendars: t } } = $(), { isMobile: n } = Xl(), r = a(() => t.value.count > 0 ? [...Array(t.value.count).keys()] : [0]);
		return (i, a) => (j(), c("div", {
			class: C({
				dp__menu_inner: !e.stretch,
				"dp--menu--inner-stretched": e.stretch,
				dp__flex_display: U(t).count > 0,
				"dp--flex-display-collapsed": e.collapse
			}),
			"data-dp-mobile": U(n)
		}, [L(i.$slots, "default", {
			instances: r.value,
			wrapClass: { dp__instance_calendar: U(t).count > 0 }
		})], 10, Cu));
	}
}), Tu = [
	"data-dp-element",
	"aria-label",
	"aria-disabled"
], Eu = /* @__PURE__ */ p({
	__name: "ArrowBtn",
	props: {
		ariaLabel: {},
		elName: {},
		disabled: { type: Boolean }
	},
	emits: ["activate", "set-ref"],
	setup(e, { emit: t }) {
		let { checkKeyDown: n } = Jl(), r = t;
		return (t, i) => (j(), c("button", {
			ref: "arrow-btn",
			type: "button",
			"data-dp-element": e.elName,
			"data-dp-action-element": "0",
			class: "dp__btn dp--arrow-btn-nav",
			tabindex: "0",
			"aria-label": e.ariaLabel,
			"aria-disabled": e.disabled || void 0,
			onClick: i[0] ||= (e) => r("activate"),
			onKeydown: i[1] ||= (e) => U(n)(e, () => r("activate"), !0)
		}, [l("span", { class: C(["dp__inner_nav", { dp__inner_nav_disabled: e.disabled }]) }, [L(t.$slots, "default")], 2)], 40, Tu));
	}
}), Du = ["aria-label", "data-test-id"], Ou = /* @__PURE__ */ p({
	__name: "YearModePicker",
	props: {
		items: {},
		instance: {},
		year: {},
		showYearPicker: {
			type: Boolean,
			default: !1
		},
		isDisabled: {}
	},
	emits: [
		"handle-year",
		"year-select",
		"toggle-year-picker"
	],
	setup(e, { emit: t }) {
		let r = t, p = e, { showRightIcon: m, showLeftIcon: h } = _u(), { rootProps: g, defaults: { config: _, ariaLabels: v, ui: y } } = $(), { showTransition: b, transitionName: x } = gl(), { formatYear: S } = Zl(), { boolHtmlAttribute: w } = eu(), T = F(!1), E = a(() => S(p.year)), D = (e = !1, t) => {
			T.value = !T.value, r("toggle-year-picker", {
				flow: e,
				show: t
			});
		}, O = (e) => {
			T.value = !1, r("year-select", e);
		}, k = (e = !1) => {
			r("handle-year", e);
		};
		return (t, r) => (j(), c(n, null, [l("div", { class: C(["dp--year-mode-picker", { "dp--hidden-el": T.value }]) }, [
			U(h)(e.instance) ? (j(), o(Eu, {
				key: 0,
				ref: "mpPrevIconRef",
				"aria-label": U(v)?.prevYear,
				disabled: U(w)(e.isDisabled(!1)),
				class: C(U(y)?.navBtnPrev),
				onActivate: r[0] ||= (e) => k(!1)
			}, {
				default: q(() => [t.$slots["arrow-left"] ? L(t.$slots, "arrow-left", { key: 0 }) : s("", !0), t.$slots["arrow-left"] ? s("", !0) : (j(), o(U($c), { key: 1 }))]),
				_: 3
			}, 8, [
				"aria-label",
				"disabled",
				"class"
			])) : s("", !0),
			l("button", {
				ref: "mpYearButtonRef",
				class: "dp__btn dp--year-select",
				type: "button",
				"aria-label": `${e.year}-${U(v)?.openYearsOverlay}`,
				"data-test-id": `year-mode-btn-${e.instance}`,
				"data-dp-action-element": "0",
				onClick: r[1] ||= () => D(!1),
				onKeydown: r[2] ||= ae(oe(() => D(!1), ["prevent"]), ["enter"])
			}, [t.$slots.year ? L(t.$slots, "year", {
				key: 0,
				text: E.value,
				value: e.year
			}) : s("", !0), t.$slots.year ? s("", !0) : (j(), c(n, { key: 1 }, [d(B(e.year), 1)], 64))], 40, Du),
			U(m)(e.instance) ? (j(), o(Eu, {
				key: 1,
				ref: "mpNextIconRef",
				"aria-label": U(v)?.nextYear,
				disabled: U(w)(e.isDisabled(!0)),
				class: C(U(y)?.navBtnNext),
				onActivate: r[3] ||= (e) => k(!0)
			}, {
				default: q(() => [t.$slots["arrow-right"] ? L(t.$slots, "arrow-right", { key: 0 }) : s("", !0), t.$slots["arrow-right"] ? s("", !0) : (j(), o(U(el), { key: 1 }))]),
				_: 3
			}, 8, [
				"aria-label",
				"disabled",
				"class"
			])) : s("", !0)
		], 2), f(i, {
			name: U(x)(e.showYearPicker),
			css: U(b)
		}, {
			default: q(() => [e.showYearPicker ? (j(), o(Su, {
				key: 0,
				items: e.items,
				config: U(_),
				"is-last": U(g).autoApply && !U(_).keepActionRow,
				"overlay-label": U(v)?.yearPicker?.(!0),
				type: "year",
				onToggle: D,
				onSelected: r[4] ||= (e) => O(e)
			}, u({
				"button-icon": q(() => [t.$slots["calendar-icon"] ? L(t.$slots, "calendar-icon", { key: 0 }) : s("", !0), t.$slots["calendar-icon"] ? s("", !0) : (j(), o(U(Zc), { key: 1 }))]),
				_: 2
			}, [t.$slots["year-overlay-value"] ? {
				name: "item",
				fn: q(({ item: e }) => [L(t.$slots, "year-overlay-value", {
					text: e.text,
					value: e.value
				})]),
				key: "0"
			} : void 0]), 1032, [
				"items",
				"config",
				"is-last",
				"overlay-label"
			])) : s("", !0)]),
			_: 3
		}, 8, ["name", "css"])], 64));
	}
}), ku = (e) => {
	let { getDate: t, rootEmit: n, state: r, month: i, year: o, modelValue: s, calendars: c, rootProps: l, defaults: { multiCalendars: u, range: d, safeDates: f, filters: p, highlight: m } } = $(), { resetDate: h, getYearFromDate: g, checkHighlightYear: _, groupListAndMap: v } = Yl(), { getYears: y } = Ql(), { validateMonthYear: b, checkMinMaxValue: x } = vl(), S = F([!1]), C = a(() => y()), w = a(() => (e, n) => {
		let r = Q(h(t()), {
			month: i.value(e),
			year: o.value(e)
		}), a = n ? Ja(r) : Ya(r);
		return b(a, l.preventMinMaxNavigation, n);
	}), T = () => Array.isArray(s.value) && u.value.solo && s.value[1], E = () => {
		for (let e = 0; e < u.value.count; e++) if (e === 0) c.value[e] = c.value[0];
		else if (e === u.value.count - 1 && T()) c.value[e] = {
			month: X(s.value[1]),
			year: Z(s.value[1])
		};
		else {
			let n = Q(t(), c.value[e - 1]);
			c.value[e] = {
				month: X(n),
				year: Z(Fa(n, 1))
			};
		}
	}, D = (e) => {
		if (!e) return E();
		let n = Q(t(), c.value[e]);
		return c.value[0].year = Z(Ic(n, u.value.count - 1)), E();
	}, k = (e, t) => {
		let n = Ha(t, e);
		return d.value.showLastInRange && n > 1 ? t : e;
	}, A = (e) => l.focusStartDate || u.value.solo ? e[0] : e[1] ? k(e[0], e[1]) : e[0], j = () => {
		if (s.value) {
			let e = Array.isArray(s.value) ? A(s.value) : s.value;
			c.value[0] = {
				month: X(e),
				year: Z(e)
			};
		}
	}, M = () => {
		j(), u.value.count && E();
	};
	K(s, (e, t) => {
		r.isTextInputDate && JSON.stringify(e ?? {}) !== JSON.stringify(t ?? {}) && M();
	}), O(() => {
		M();
	});
	let N = (e, t) => {
		c.value[t].year = e, n("update-month-year", {
			instance: t,
			year: e,
			month: c.value[t].month
		}), u.value.count && !u.value.solo && D(t);
	}, P = a(() => (e) => v(C.value, (t) => ({
		active: o.value(e) === t.value,
		disabled: x(t.value, g(f.value.minDate), g(f.value.maxDate)) || p.value.years?.includes(o.value(e)),
		highlighted: _(m.value, t.value)
	}))), I = (e, t) => {
		N(e, t), R(t);
	}, L = (e, t = !1) => {
		if (!w.value(e, t)) {
			let n = t ? o.value(e) + 1 : o.value(e) - 1;
			N(n, e);
		}
	}, R = (t, r = !1, i) => {
		r || e("reset-flow"), i === void 0 ? S.value[t] = !S.value[t] : S.value[t] = i, S.value[t] ? n("overlay-toggle", {
			open: !0,
			overlay: cl.year
		}) : n("overlay-toggle", {
			open: !1,
			overlay: cl.year
		});
	};
	return {
		isDisabled: w,
		groupedYears: P,
		showYearPicker: S,
		selectYear: N,
		setStartDate: () => {
			l.startDate && (s.value && l.focusStartDate || !s.value) && N(Z(t(l.startDate)), 0);
		},
		toggleYearPicker: R,
		handleYearSelect: I,
		handleYear: L
	};
}, Au = () => {
	let { isDateAfter: e, isDateBefore: t, isDateEqual: n } = Yl(), { getDate: r, rootEmit: i, rootProps: a, modelValue: o, defaults: { range: s } } = $();
	return {
		getRangeWithFixedDate: (r) => Array.isArray(o.value) && (o.value.length === 2 || o.value.length === 1 && s.value.partialRange) ? s.value.fixedStart && (e(r, o.value[0]) || n(r, o.value[0])) ? [o.value[0], r] : s.value.fixedEnd && (t(r, o.value[1]) || n(r, o.value[1])) ? [r, o.value[1]] : (i("invalid-fixed-range", r), o.value) : [],
		setPresetDate: (e) => {
			Array.isArray(e.value) && e.value.length <= 2 && s.value.enabled ? o.value = e.value.map((e) => r(e)) : Array.isArray(e.value) || (o.value = r(e.value));
		},
		checkRangeAutoApply: (e, t, n) => {
			s && (e[0] && e[1] && a.autoApply && t("auto-apply", n), e[0] && !e[1] && (a.modelAuto || s.value.partialRange) && a.autoApply && t("auto-apply", n));
		},
		setMonthOrYearRange: (e) => {
			let n = o.value ? o.value.slice() : [];
			return n.length === 2 && n[1] !== null && (n = []), n.length ? (t(e, n[0]) ? n.unshift(e) : n[1] = e, i("range-end", e)) : (n = [e], i("range-start", e)), n;
		},
		handleMultiDatesSelect: (e, t) => {
			if (o.value && Array.isArray(o.value)) {
				if (o.value.some((t) => n(e, t))) {
					let t = o.value.filter((t) => !n(t, e));
					o.value = t.length ? t : null;
				} else (t && +t > o.value.length || !t) && o.value.push(e);
			} else o.value = [e];
		}
	};
}, ju = (e, t) => {
	let { getDate: n, rootEmit: r, state: i, calendars: o, year: s, modelValue: c, rootProps: l, defaults: { range: u, highlight: d, safeDates: f, filters: p, multiDates: m } } = $();
	_l(() => {
		i.isTextInputDate && L(Z(n(l.startDate)), 0);
	});
	let { checkMinMaxRange: h, checkMinMaxValue: g } = vl(), { isDateBetween: _, resetDateTime: v, resetDate: y, getMinMonth: b, getMaxMonth: x, checkHighlightMonth: C, groupListAndMap: w } = Yl(), { checkRangeAutoApply: T, getRangeWithFixedDate: E, handleMultiDatesSelect: D, setMonthOrYearRange: k, setPresetDate: A } = Au(), { padZero: j } = Jl(), { getMonths: M, isOutOfYearRange: N } = Ql(), P = a(() => M()), I = F(null), { selectYear: L, groupedYears: R, showYearPicker: z, toggleYearPicker: B, handleYearSelect: V, handleYear: ee, isDisabled: H, setStartDate: U } = ku(t);
	O(() => {
		U();
	});
	let te = (e) => e ? {
		month: X(e),
		year: Z(e)
	} : {
		month: null,
		year: null
	}, W = () => c.value ? Array.isArray(c.value) ? c.value.map((e) => te(e)) : te(c.value) : te(), ne = (e, t) => {
		let n = o.value[e], r = W();
		return Array.isArray(r) ? r.some((e) => e.year === n?.year && e.month === t) : n?.year === r.year && t === r.month;
	}, G = (e, t, n) => {
		let r = W();
		return Array.isArray(r) ? s.value(t) === r[n]?.year && e === r[n]?.month : !1;
	}, re = (e, t) => {
		if (u.value.enabled) {
			let r = W();
			if (Array.isArray(c.value) && Array.isArray(r)) {
				let r = G(e, t, 0) || G(e, t, 1), i = Q(y(n()), {
					month: e,
					year: s.value(t)
				});
				return _(c.value, I.value, i) && !r;
			}
			return !1;
		}
		return !1;
	}, ie = a(() => (e) => w(P.value, (t) => ({
		active: ne(e, t.value),
		disabled: g(t.value, b(s.value(e), f.value.minDate), x(s.value(e), f.value.maxDate)) || de(f.value.disabledDates, s.value(e), t.value) || p.value.months?.includes(t.value) || !fe(f.value.allowedDates, s.value(e), t.value) || N(s.value(e)),
		isBetween: re(t.value, e),
		highlighted: C(d.value, t.value, s.value(e))
	}))), K = (e, t) => Q(y(n()), {
		month: e,
		year: s.value(t)
	}), q = (e, r) => {
		let i = c.value ? c.value : y(n());
		c.value = Q(i, {
			month: e,
			year: s.value(r)
		}), t("auto-apply"), t("update-flow-step");
	}, J = (e, n) => {
		let r = K(e, n);
		u.value.fixedEnd || u.value.fixedStart ? c.value = E(r) : c.value ? h(r, c.value) && (c.value = k(K(e, n))) : c.value = [K(e, n)], S().then(() => {
			T(c.value, t, c.value.length < 2);
		});
	}, ae = (e, n) => {
		D(K(e, n), m.value.limit), t("auto-apply", !0);
	}, oe = (e, t) => (o.value[t].month = e, ce(t, o.value[t].year, e), m.value.enabled ? ae(e, t) : u.value.enabled ? J(e, t) : q(e, t)), se = (e, t) => {
		L(e, t), ce(t, e, null);
	}, ce = (e, t, n) => {
		let i = n;
		if (!i && i !== 0) {
			let t = W();
			i = Array.isArray(t) ? t[e].month : t.month;
		}
		r("update-month-year", {
			instance: e,
			year: t,
			month: i
		});
	}, le = (e, t) => {
		I.value = K(e, t);
	}, ue = (e) => {
		A({ value: e }), t("auto-apply");
	}, de = (e, t, r) => {
		if (e instanceof Map) {
			let n = `${j(r + 1)}-${t}`;
			return e.size ? e.has(n) : !1;
		}
		return typeof e == "function" && e(v(Q(n(), {
			month: r,
			year: t
		}), !0));
	}, fe = (e, t, n) => {
		if (e instanceof Map) {
			let r = `${j(n + 1)}-${t}`;
			return !e.size || e.has(r);
		}
		return !0;
	};
	return {
		groupedMonths: ie,
		groupedYears: R,
		year: s,
		isDisabled: H,
		showYearPicker: z,
		modelValue: c,
		toggleYearPicker: B,
		handleYearSelect: V,
		handleYear: ee,
		presetDate: ue,
		setHoverDate: le,
		selectMonth: oe,
		selectYear: se,
		getModelMonthYear: W
	};
}, Mu = /* @__PURE__ */ p({
	__name: "MonthPicker",
	props: {
		flowStep: {},
		collapse: { type: Boolean },
		menuWrapRef: {},
		noOverlayFocus: { type: Boolean }
	},
	emits: [
		"reset-flow",
		"auto-apply",
		"update-flow-step",
		"mount"
	],
	setup(e, { expose: t, emit: r }) {
		let i = r, a = e, l = ne(), { rootProps: d, defaults: { config: p } } = $(), m = au(l, nu.YearMode);
		O(() => {
			i("mount");
		});
		let { groupedMonths: h, groupedYears: g, year: _, isDisabled: v, showYearPicker: y, modelValue: b, presetDate: S, setHoverDate: w, selectMonth: T, selectYear: E, toggleYearPicker: D, handleYearSelect: k, handleYear: A, getModelMonthYear: M } = ju(a, i);
		return t({
			getSidebarProps: () => ({
				modelValue: b,
				year: _,
				getModelMonthYear: M,
				selectMonth: T,
				selectYear: E,
				handleYear: A
			}),
			presetDate: S,
			toggleYearPicker: (e) => D(0, e)
		}), (t, r) => (j(), o(wu, {
			collapse: e.collapse,
			stretch: ""
		}, {
			default: q(({ instances: r, wrapClass: i }) => [(j(!0), c(n, null, I(r, (n) => (j(), c("div", {
				key: n,
				class: C(i)
			}, [t.$slots["top-extra"] ? L(t.$slots, "top-extra", {
				key: 0,
				value: U(b)
			}) : s("", !0), L(t.$slots, "month-year", x({ ref_for: !0 }, {
				year: U(_),
				months: U(h)(n),
				years: U(g)(n),
				selectMonth: U(T),
				selectYear: U(E),
				instance: n
			}), () => [f(Su, {
				items: U(h)(n),
				"is-last": U(d).autoApply && !U(p).keepActionRow,
				height: U(p).modeHeight,
				"no-overlay-focus": !!(e.noOverlayFocus || U(d).textInput),
				"use-relative": "",
				level: 0,
				type: "month",
				onSelected: (e) => U(T)(e, n),
				onHoverValue: (e) => U(w)(e, n)
			}, u({
				header: q(() => [f(Ou, {
					items: U(g)(n),
					instance: n,
					"show-year-picker": U(y)[n],
					year: U(_)(n),
					"is-disabled": (e) => U(v)(n, e),
					onHandleYear: (e) => U(A)(n, e),
					onYearSelect: (e) => U(k)(e, n),
					onToggleYearPicker: (e) => U(D)(n, e?.flow, e?.show)
				}, u({ _: 2 }, [I(U(m), (e, n) => ({
					name: e,
					fn: q((n) => [L(t.$slots, e, x({ ref_for: !0 }, n))])
				}))]), 1032, [
					"items",
					"instance",
					"show-year-picker",
					"year",
					"is-disabled",
					"onHandleYear",
					"onYearSelect",
					"onToggleYearPicker"
				])]),
				_: 2
			}, [t.$slots["month-overlay-value"] ? {
				name: "item",
				fn: q(({ item: e }) => [L(t.$slots, "month-overlay-value", {
					text: e.text,
					value: e.value
				})]),
				key: "0"
			} : void 0]), 1032, [
				"items",
				"is-last",
				"height",
				"no-overlay-focus",
				"onSelected",
				"onHoverValue"
			])])], 2))), 128))]),
			_: 3
		}, 8, ["collapse"]));
	}
}), Nu = (e, t) => {
	let { rootEmit: n, getDate: r, state: i, modelValue: o, rootProps: s, defaults: { highlight: c, multiDates: l, filters: u, range: d, safeDates: f } } = $(), { getYears: p } = Ql(), { isDateBetween: m, resetDate: h, resetDateTime: g, getYearFromDate: _, checkHighlightYear: v, groupListAndMap: y } = Yl(), { checkRangeAutoApply: b, setMonthOrYearRange: x } = Au(), { checkMinMaxValue: C, checkMinMaxRange: w } = vl();
	_l(() => {
		i.isTextInputDate && (E.value = Z(r(s.startDate)));
	});
	let T = F(null), E = F();
	O(() => {
		s.startDate && (o.value && s.focusStartDate || !o.value) && (E.value = Z(r(s.startDate)));
	});
	let D = (e) => Array.isArray(o.value) ? o.value.some((t) => Z(t) === e) : o.value ? Z(o.value) === e : !1, k = (e) => d.value.enabled && Array.isArray(o.value) ? m(o.value, T.value, N(e)) : !1, A = (e) => !f.value.allowedDates?.size || f.value.allowedDates.has(`${e}`), j = (e) => f.value.disabledDates instanceof Map ? f.value.disabledDates.size ? f.value.disabledDates.has(`${e}`) : !1 : typeof f.value.disabledDates != "function" || f.value.disabledDates(Nc(g(Ya(r())), e)), M = a(() => y(p(), (e) => {
		let t = D(e.value);
		return {
			active: t,
			disabled: C(e.value, _(f.value.minDate), _(f.value.maxDate)) || u.value.years.includes(e.value) || !A(e.value) || j(e.value),
			isBetween: k(e.value) && !t,
			highlighted: v(c.value, e.value)
		};
	})), N = (e) => Nc(h(Ya(r())), e);
	return {
		groupedYears: M,
		focusYear: E,
		setHoverValue: (e) => {
			T.value = Nc(h(r()), e);
		},
		selectYear: (e) => {
			if (n("update-month-year", {
				instance: 0,
				year: e,
				month: NaN
			}), l.value.enabled) return o.value ? Array.isArray(o.value) && ((o.value?.map((e) => Z(e))).includes(e) ? o.value = o.value.filter((t) => Z(t) !== e) : o.value.push(Nc(g(r()), e))) : o.value = [Nc(g(Ya(r())), e)], t("auto-apply", !0);
			d.value.enabled ? w(N(e), o.value) && (o.value = x(N(e)), S().then(() => {
				b(o.value, t, o.value.length < 2);
			})) : (o.value = N(e), t("auto-apply"));
		}
	};
}, Pu = /* @__PURE__ */ p({
	__name: "YearPicker",
	props: {
		flowStep: {},
		collapse: { type: Boolean },
		menuWrapRef: {},
		noOverlayFocus: { type: Boolean }
	},
	emits: ["reset-flow", "auto-apply"],
	setup(e, { expose: t, emit: n }) {
		let r = n, i = e, { modelValue: a, defaults: { config: l }, rootProps: d } = $(), { groupedYears: f, focusYear: p, selectYear: m, setHoverValue: h } = Nu(i, r);
		return t({ getSidebarProps: () => ({
			modelValue: a,
			selectYear: m
		}) }), (t, n) => (j(), c("div", null, [t.$slots["top-extra"] ? L(t.$slots, "top-extra", {
			key: 0,
			value: U(a)
		}) : s("", !0), t.$slots["month-year"] ? L(t.$slots, "month-year", w(x({ key: 1 }, {
			years: U(f),
			selectYear: U(m)
		}))) : (j(), o(Su, {
			key: 2,
			items: U(f),
			"is-last": U(d).autoApply && !U(l).keepActionRow,
			height: U(l).modeHeight,
			"no-overlay-focus": !!(e.noOverlayFocus || U(d).textInput),
			"focus-value": U(p),
			type: "year",
			"use-relative": "",
			onSelected: U(m),
			onHoverValue: U(h)
		}, u({ _: 2 }, [t.$slots["year-overlay-value"] ? {
			name: "item",
			fn: q(({ item: e }) => [L(t.$slots, "year-overlay-value", {
				text: e.text,
				value: e.value
			})]),
			key: "0"
		} : void 0]), 1032, [
			"items",
			"is-last",
			"height",
			"no-overlay-focus",
			"focus-value",
			"onSelected",
			"onHoverValue"
		]))]));
	}
}), Fu = {
	key: 0,
	class: "dp__time_input"
}, Iu = ["data-compact", "data-collapsed"], Lu = [
	"data-test-id",
	"aria-label",
	"data-dp-action-element",
	"onKeydown",
	"onClick",
	"onMousedown"
], Ru = [
	"aria-label",
	"disabled",
	"data-dp-action-element",
	"data-test-id",
	"onKeydown",
	"onClick"
], zu = [
	"data-test-id",
	"aria-label",
	"data-dp-action-element",
	"onKeydown",
	"onClick",
	"onMousedown"
], Bu = { key: 0 }, Vu = [
	"aria-label",
	"data-dp-action-element",
	"data-compact"
], Hu = /* @__PURE__ */ p({
	__name: "TimeInput",
	props: {
		hours: {},
		minutes: {},
		seconds: {},
		order: {},
		closeTimePickerBtn: {},
		disabledTimesConfig: {},
		validateTime: {}
	},
	emits: [
		"update:hours",
		"update:minutes",
		"update:seconds",
		"overlay-opened",
		"overlay-closed",
		"set-hours",
		"set-minutes",
		"reset-flow",
		"mounted"
	],
	setup(e, { expose: t, emit: r }) {
		let p = r, m = e, { getDate: h, rootEmit: g, rootProps: _, defaults: { ariaLabels: v, filters: y, config: b, range: x, multiCalendars: S, timeConfig: w } } = $(), { checkKeyDown: T, hoursToAmPmHours: E } = Jl(), { boolHtmlAttribute: D } = eu(), { sanitizeTime: k, groupListAndMap: A } = Yl(), { transitionName: M, showTransition: P } = gl(), R = N({
			hours: !1,
			minutes: !1,
			seconds: !1
		}), V = F("AM"), ee = F(null), H = F(), te = F(!1);
		O(() => {
			p("mounted");
		});
		let W = (e) => Q(h(), {
			hours: e.hours,
			minutes: e.minutes,
			seconds: w.value.enableSeconds ? e.seconds : 0,
			milliseconds: 0
		}), ne = a(() => _.timePicker || w.value.timePickerInline ? 0 : 1), G = a(() => (e) => pe(e, m[e]) || ie(e, m[e])), re = a(() => ({
			hours: m.hours,
			minutes: m.minutes,
			seconds: m.seconds
		})), ie = (e, t) => x.value.enabled && !x.value.disableTimeRangeValidation ? !m.validateTime(e, t) : !1, K = (e, t) => {
			if (x.value.enabled && !x.value.disableTimeRangeValidation) {
				let n = t ? +w.value[`${e}Increment`] : -+w.value[`${e}Increment`], r = m[e] + n;
				return !m.validateTime(e, r);
			}
			return !1;
		}, J = a(() => (e) => !ve(+m[e] + +w.value[`${e}Increment`], e) || K(e, !0)), ae = a(() => (e) => !ve(m[e] - +w.value[`${e}Increment`], e) || K(e, !1)), oe = (e, t) => Ca(Q(h(), e), t), se = (e, t) => Fc(Q(h(), e), t), ce = a(() => ({
			dp__time_col: !0,
			dp__time_col_block: !w.value.timePickerInline,
			dp__time_col_reg_block: !w.value.enableSeconds && w.value.is24 && !w.value.timePickerInline,
			dp__time_col_reg_inline: !w.value.enableSeconds && w.value.is24 && w.value.timePickerInline,
			dp__time_col_reg_with_button: !w.value.enableSeconds && !w.value.is24,
			dp__time_col_sec: w.value.enableSeconds && w.value.is24,
			dp__time_col_sec_with_button: w.value.enableSeconds && !w.value.is24
		})), le = a(() => w.value.timePickerInline && x.value.enabled && !S.value.count), ue = a(() => {
			let e = [{ type: "hours" }];
			return w.value.enableMinutes && e.push({
				type: "",
				separator: !0
			}, { type: "minutes" }), w.value.enableSeconds && e.push({
				type: "",
				separator: !0
			}, { type: "seconds" }), e;
		}), de = a(() => ue.value.filter((e) => !e.separator)), fe = a(() => (e) => {
			if (e === "hours") {
				let e = we(+m.hours);
				return {
					text: e < 10 ? `0${e}` : `${e}`,
					value: e
				};
			}
			return {
				text: m[e] < 10 ? `0${m[e]}` : `${m[e]}`,
				value: m[e]
			};
		}), pe = (e, t) => {
			if (!m.disabledTimesConfig) return !1;
			let n = m.disabledTimesConfig(m.order, e === "hours" ? t : void 0);
			return !n[e] || !!n[e]?.includes(t);
		}, me = (e, t) => t !== "hours" || V.value === "AM" ? e : e + 12, he = (e) => {
			let t = w.value.is24 ? 24 : 12, n = e === "hours" ? t : 60, r = +w.value[`${e}GridIncrement`], i = e === "hours" && !w.value.is24 ? r : 0, a = [];
			for (let t = i; t < n; t += r) a.push({
				value: w.value.is24 ? t : me(t, e),
				text: t < 10 ? `0${t}` : `${t}`
			});
			return e === "hours" && !w.value.is24 && a.unshift({
				value: V.value === "PM" ? 12 : 0,
				text: "12"
			}), A(a, (t) => ({
				active: !1,
				disabled: y.value.times[e].includes(t.value) || !ve(t.value, e) || pe(e, t.value) || ie(e, t.value)
			}));
		}, ge = (e) => e >= 0 ? e : 59, _e = (e) => e >= 0 ? e : 23, ve = (e, t) => {
			let n = _.minTime ? W(k(_.minTime)) : null, r = _.maxTime ? W(k(_.maxTime)) : null, i = W(k(re.value, t, t === "minutes" || t === "seconds" ? ge(e) : _e(e)));
			return n && r ? (Yo(i, r) || Xo(i, r)) && (Jo(i, n) || Xo(i, n)) : n ? Jo(i, n) || Xo(i, n) : !r || Yo(i, r) || Xo(i, r);
		}, ye = (e) => w.value[`no${e[0].toUpperCase() + e.slice(1)}Overlay`], be = (e) => {
			ye(e) || (R[e] = !R[e], R[e] ? (te.value = !0, p("overlay-opened", e)) : (te.value = !1, p("overlay-closed", e)));
		}, xe = (e) => e === "hours" ? Wo : e === "minutes" ? Ko : qo, Se = () => {
			H.value && clearTimeout(H.value);
		}, Ce = (e, t = !0, n) => {
			let r = t ? oe : se, i = t ? +w.value[`${e}Increment`] : -+w.value[`${e}Increment`];
			ve(+m[e] + i, e) && p(`update:${e}`, xe(e)(r({ [e]: +m[e] }, { [e]: +w.value[`${e}Increment`] }))), !n?.keyboard && b.value.timeArrowHoldThreshold && (H.value = setTimeout(() => {
				Ce(e, t);
			}, b.value.timeArrowHoldThreshold));
		}, we = (e) => w.value.is24 ? e : (e >= 12 ? V.value = "PM" : V.value = "AM", E(e)), Te = () => {
			V.value === "PM" ? (V.value = "AM", p("update:hours", m.hours - 12)) : (V.value = "PM", p("update:hours", m.hours + 12)), g("am-pm-change", V.value);
		}, Ee = (e) => {
			R[e] = !0;
		}, De = (e, t) => (be(e), p(`update:${e}`, t));
		return t({ openChildCmp: Ee }), (e, t) => U(_).disabled ? s("", !0) : (j(), c("div", Fu, [
			(j(!0), c(n, null, I(ue.value, (r, i) => (j(), c("div", {
				key: i,
				class: C(ce.value),
				"data-compact": le.value && !U(w).enableSeconds,
				"data-collapsed": le.value && U(w).enableSeconds
			}, [r.separator ? (j(), c(n, { key: 0 }, [te.value ? s("", !0) : (j(), c(n, { key: 0 }, [d(":")], 64))], 64)) : (j(), c(n, { key: 1 }, [
				l("button", {
					type: "button",
					class: C({
						dp__btn: !0,
						dp__inc_dec_button: !U(w).timePickerInline,
						dp__inc_dec_button_inline: U(w).timePickerInline,
						dp__tp_inline_btn_top: U(w).timePickerInline,
						dp__inc_dec_button_disabled: J.value(r.type),
						"dp--hidden-el": te.value
					}),
					"data-test-id": `${r.type}-time-inc-btn-${m.order}`,
					"aria-label": U(v)?.incrementValue(r.type),
					tabindex: "0",
					"data-dp-action-element": ne.value,
					onKeydown: (e) => U(T)(e, () => Ce(r.type, !0, { keyboard: !0 }), !0),
					onClick: (e) => U(b).timeArrowHoldThreshold ? void 0 : Ce(r.type, !0),
					onMousedown: (e) => U(b).timeArrowHoldThreshold ? Ce(r.type, !0) : void 0,
					onMouseup: Se
				}, [U(w).timePickerInline ? L(e.$slots, "tp-inline-arrow-up", { key: 1 }, () => [t[2] ||= l("span", { class: "dp__tp_inline_btn_bar dp__tp_btn_in_l" }, null, -1), t[3] ||= l("span", { class: "dp__tp_inline_btn_bar dp__tp_btn_in_r" }, null, -1)]) : L(e.$slots, "arrow-up", { key: 0 }, () => [f(U(nl))])], 42, Lu),
				l("button", {
					type: "button",
					"aria-label": `${fe.value(r.type).text}-${U(v)?.openTpOverlay(r.type)}`,
					class: C({
						dp__time_display: !0,
						dp__time_display_block: !U(w).timePickerInline,
						dp__time_display_inline: U(w).timePickerInline,
						"dp--time-invalid": G.value(r.type),
						"dp--time-overlay-btn": !G.value(r.type),
						"dp--hidden-el": te.value
					}),
					disabled: U(D)(ye(r.type)),
					tabindex: "0",
					"data-dp-action-element": ne.value,
					"data-test-id": `${r.type}-toggle-overlay-btn-${m.order}`,
					onKeydown: (e) => U(T)(e, () => be(r.type), !0),
					onClick: (e) => be(r.type)
				}, [L(e.$slots, r.type, {
					text: fe.value(r.type).text,
					value: fe.value(r.type).value
				}, () => [d(B(fe.value(r.type).text), 1)])], 42, Ru),
				l("button", {
					type: "button",
					class: C({
						dp__btn: !0,
						dp__inc_dec_button: !U(w).timePickerInline,
						dp__inc_dec_button_inline: U(w).timePickerInline,
						dp__tp_inline_btn_bottom: U(w).timePickerInline,
						dp__inc_dec_button_disabled: ae.value(r.type),
						"dp--hidden-el": te.value
					}),
					"data-test-id": `${r.type}-time-dec-btn-${m.order}`,
					"aria-label": U(v)?.decrementValue(r.type),
					tabindex: "0",
					"data-dp-action-element": ne.value,
					onKeydown: (e) => U(T)(e, () => Ce(r.type, !1, { keyboard: !0 }), !0),
					onClick: (e) => U(b).timeArrowHoldThreshold ? void 0 : Ce(r.type, !1),
					onMousedown: (e) => U(b).timeArrowHoldThreshold ? Ce(r.type, !1) : void 0,
					onMouseup: Se
				}, [U(w).timePickerInline ? L(e.$slots, "tp-inline-arrow-down", { key: 1 }, () => [t[4] ||= l("span", { class: "dp__tp_inline_btn_bar dp__tp_btn_in_l" }, null, -1), t[5] ||= l("span", { class: "dp__tp_inline_btn_bar dp__tp_btn_in_r" }, null, -1)]) : L(e.$slots, "arrow-down", { key: 0 }, () => [f(U(rl))])], 42, zu)
			], 64))], 10, Iu))), 128)),
			U(w).is24 ? s("", !0) : (j(), c("div", Bu, [L(e.$slots, "am-pm-button", {
				toggle: Te,
				value: V.value
			}, () => [l("button", {
				ref_key: "amPmButton",
				ref: ee,
				type: "button",
				class: "dp__pm_am_button",
				role: "button",
				"aria-label": U(v)?.amPmButton,
				tabindex: "0",
				"data-dp-action-element": ne.value,
				"data-compact": le.value,
				onClick: Te,
				onKeydown: t[0] ||= (e) => U(T)(e, () => Te(), !0)
			}, B(V.value), 41, Vu)])])),
			(j(!0), c(n, null, I(de.value, (n, r) => (j(), o(i, {
				key: r,
				name: U(M)(R[n.type]),
				css: U(P)
			}, {
				default: q(() => [R[n.type] ? (j(), o(Su, {
					key: 0,
					items: he(n.type),
					"is-last": U(_).autoApply && !U(b).keepActionRow,
					type: n.type,
					"aria-labels": U(v),
					level: U(w).timePickerInline || U(_).timePicker ? 1 : 2,
					"overlay-label": U(v).timeOverlay?.(n.type),
					onSelected: (e) => De(n.type, e),
					onToggle: (e) => be(n.type),
					onResetFlow: t[1] ||= (t) => e.$emit("reset-flow")
				}, u({
					"button-icon": q(() => [L(e.$slots, "clock-icon", {}, () => [e.$slots["clock-icon"] ? s("", !0) : (j(), o(z(U(w).timePickerInline ? U(Zc) : U(tl)), { key: 0 }))])]),
					_: 2
				}, [e.$slots[`${n.type}-overlay-value`] ? {
					name: "item",
					fn: q(({ item: t }) => [L(e.$slots, `${n.type}-overlay-value`, {
						text: t.text,
						value: t.value
					})]),
					key: "0"
				} : void 0, e.$slots[`${n.type}-overlay-header`] ? {
					name: "header",
					fn: q(() => [L(e.$slots, `${n.type}-overlay-header`, { toggle: () => be(n.type) })]),
					key: "1"
				} : void 0]), 1032, [
					"items",
					"is-last",
					"type",
					"aria-labels",
					"level",
					"overlay-label",
					"onSelected",
					"onToggle"
				])) : s("", !0)]),
				_: 2
			}, 1032, ["name", "css"]))), 128))
		]));
	}
}), Uu = ["data-dp-mobile"], Wu = ["aria-label", "tabindex"], Gu = [
	"role",
	"aria-label",
	"tabindex"
], Ku = ["aria-label"], qu = /* @__PURE__ */ p({
	__name: "TimePicker",
	props: {
		hours: {},
		minutes: {},
		seconds: {},
		disabledTimesConfig: { type: [Function, null] },
		noOverlayFocus: { type: Boolean },
		validateTime: { type: Function }
	},
	emits: [
		"update:hours",
		"update:minutes",
		"update:seconds",
		"mount",
		"reset-flow"
	],
	setup(e, { expose: t, emit: r }) {
		let d = r, p = e, { rootEmit: m, setState: h, modelValue: g, rootProps: _, defaults: { ariaLabels: v, textInput: y, config: b, range: w, timeConfig: E } } = $(), { isModelAuto: D } = Yl(), { checkKeyDown: k, findFocusableEl: A } = Jl(), { transitionName: M, showTransition: N } = gl(), { hideNavigationButtons: P } = _u(), { isMobile: R } = Xl(), z = ne(), B = G("overlay"), V = G("close-tp-btn"), ee = G("tp-input"), H = F(!1);
		O(() => {
			d("mount");
		});
		let te = a(() => w.value.enabled && _.modelAuto ? D(g.value) : !0), W = F(!1), re = (e) => ({
			hours: Array.isArray(p.hours) ? p.hours[e] : p.hours,
			minutes: Array.isArray(p.minutes) ? p.minutes[e] : p.minutes,
			seconds: Array.isArray(p.seconds) ? p.seconds[e] : p.seconds
		}), K = a(() => {
			let e = [];
			if (w.value.enabled) for (let t = 0; t < 2; t++) e.push(re(t));
			else e.push(re(0));
			return e;
		}), ae = (e, t = !1, n = "") => {
			t || d("reset-flow"), W.value = e, h("arrowNavigationLevel", +!!e), m("overlay-toggle", {
				open: e,
				overlay: cl.time
			}), S(() => {
				n !== "" && ee.value?.[0] && ee.value[0].openChildCmp(n);
			});
		}, oe = a(() => ({
			dp__btn: !0,
			dp__button: !0,
			dp__button_bottom: _.autoApply && !b.value.keepActionRow
		})), se = au(z, nu.TimeInput), ce = (e, t, n) => w.value.enabled ? t === 0 ? [e, K.value[1][n]] : [K.value[0][n], e] : e, le = (e) => {
			d("update:hours", e);
		}, ue = (e) => {
			d("update:minutes", e);
		}, de = (e) => {
			d("update:seconds", e);
		}, fe = () => {
			if (B.value && !y.value.enabled && !p.noOverlayFocus) {
				let e = A(B.value);
				e && e.focus({ preventScroll: !0 });
			}
		}, pe = (e) => {
			H.value = !1, m("overlay-toggle", {
				open: !1,
				overlay: e
			});
		}, me = (e) => {
			H.value = !0, m("overlay-toggle", {
				open: !0,
				overlay: e
			});
		};
		return t({ toggleTimePicker: ae }), (t, r) => (j(), c("div", {
			class: "dp--tp-wrap",
			"data-dp-mobile": U(R)
		}, [!U(_).timePicker && !U(E).timePickerInline ? J((j(), c("button", {
			key: 0,
			ref: "open-tp-btn",
			type: "button",
			"data-dp-action-element": "0",
			class: C({
				...oe.value,
				"dp--hidden-el": W.value
			}),
			"aria-label": U(v)?.openTimePicker,
			tabindex: e.noOverlayFocus ? void 0 : 0,
			"data-test-id": "open-time-picker-btn",
			onKeydown: r[0] ||= (e) => U(k)(e, () => ae(!0)),
			onClick: r[1] ||= (e) => ae(!0)
		}, [L(t.$slots, "clock-icon", {}, () => [f(U(tl))])], 42, Wu)), [[ie, !U(P)("time")]]) : s("", !0), f(i, {
			name: U(M)(W.value),
			css: U(N) && !U(E).timePickerInline
		}, {
			default: q(() => [W.value || U(_).timePicker || U(E).timePickerInline ? (j(), c("div", {
				key: 0,
				ref: "overlay",
				role: U(E).timePickerInline ? void 0 : "dialog",
				class: C({
					dp__overlay: !U(E).timePickerInline,
					"dp--overlay-absolute": !U(_).timePicker && !U(E).timePickerInline,
					"dp--overlay-relative": U(_).timePicker
				}),
				style: T(U(_).timePicker ? { height: `${U(b).modeHeight}px` } : void 0),
				"aria-label": U(v)?.timePicker,
				tabindex: U(E).timePickerInline ? void 0 : 0
			}, [l("div", {
				class: C(U(E).timePickerInline ? "dp__time_picker_inline_container" : "dp__overlay_container dp__container_flex dp__time_picker_overlay_container"),
				style: { display: "flex" }
			}, [L(t.$slots, "time-picker-overlay", {
				hours: e.hours,
				minutes: e.minutes,
				seconds: e.seconds,
				setHours: le,
				setMinutes: ue,
				setSeconds: de
			}, () => [l("div", { class: C(U(E).timePickerInline ? "dp__flex" : "dp__overlay_row dp__flex_row") }, [(j(!0), c(n, null, I(K.value, (n, r) => J((j(), o(Hu, x({ key: r }, { ref_for: !0 }, {
				order: r,
				hours: n.hours,
				minutes: n.minutes,
				seconds: n.seconds,
				closeTimePickerBtn: V.value,
				disabledTimesConfig: e.disabledTimesConfig,
				disabled: r === 0 ? U(w).fixedStart : U(w).fixedEnd
			}, {
				ref_for: !0,
				ref: "tp-input",
				"validate-time": (t, n) => e.validateTime(t, ce(n, r, t)),
				"onUpdate:hours": (e) => le(ce(e, r, "hours")),
				"onUpdate:minutes": (e) => ue(ce(e, r, "minutes")),
				"onUpdate:seconds": (e) => de(ce(e, r, "seconds")),
				onMounted: fe,
				onOverlayClosed: pe,
				onOverlayOpened: me
			}), u({ _: 2 }, [I(U(se), (e, n) => ({
				name: e,
				fn: q((n) => [L(t.$slots, e, x({ ref_for: !0 }, n))])
			}))]), 1040, [
				"validate-time",
				"onUpdate:hours",
				"onUpdate:minutes",
				"onUpdate:seconds"
			])), [[ie, r === 0 || te.value]])), 128))], 2)]), !U(_).timePicker && !U(E).timePickerInline ? J((j(), c("button", {
				key: 0,
				ref: "close-tp-btn",
				"data-dp-action-element": "1",
				type: "button",
				class: C({
					...oe.value,
					"dp--hidden-el": H.value
				}),
				"aria-label": U(v)?.closeTimePicker,
				tabindex: "0",
				onKeydown: r[2] ||= (e) => U(k)(e, () => ae(!1)),
				onClick: r[3] ||= (e) => ae(!1)
			}, [L(t.$slots, "calendar-icon", {}, () => [f(U(Zc))])], 42, Ku)), [[ie, !U(P)("time")]]) : s("", !0)], 2)], 14, Gu)) : s("", !0)]),
			_: 3
		}, 8, ["name", "css"])], 8, Uu));
	}
}), Ju = (e) => {
	let { getDate: t, modelValue: n, time: r, rootProps: i, defaults: { range: o, timeConfig: s } } = $(), { isDateEqual: c, setTime: l } = Yl(), u = (e, t) => Array.isArray(r[e]) ? r[e][t] : r[e], d = (e) => s.value.enableSeconds ? Array.isArray(r.seconds) ? r.seconds[e] : r.seconds : 0, f = (e, n) => e ? l(n === void 0 ? {
		hours: r.hours,
		minutes: r.minutes,
		seconds: d()
	} : {
		hours: u("hours", n),
		minutes: u("minutes", n),
		seconds: d(n)
	}, e) : Mc(t(), d(n)), p = (e, t) => {
		r[e] = t;
	}, m = a(() => i.modelAuto && o.value.enabled ? Array.isArray(n.value) ? n.value.length > 1 : !1 : o.value.enabled), h = (e, t) => {
		let i = Object.fromEntries(Object.keys(r).map((n) => n === e ? [n, t] : [n, r[n]].slice()));
		if (m.value && !o.value.disableTimeRangeValidation) {
			let e = (e) => n.value ? l({
				hours: i.hours[e],
				minutes: i.minutes[e],
				seconds: i.seconds[e]
			}, n.value[e]) : null, t = (e) => jc(n.value[e], 0);
			return !(c(e(0), e(1)) && (Jo(e(0), t(1)) || Yo(e(1), t(0))));
		}
		return !0;
	}, g = (t, n) => {
		h(t, n) && (p(t, n), e && e());
	}, _ = (e) => {
		g("hours", e);
	}, v = (e) => {
		g("minutes", e);
	}, y = (e) => {
		g("seconds", e);
	}, b = (e, t) => {
		_(e.hours), v(e.minutes), y(e.seconds), n.value && t(n.value);
	}, x = (e) => {
		if (e) {
			let t = Array.isArray(e), n = t ? [+e[0].hours, +e[1].hours] : +e.hours, r = t ? [+e[0].minutes, +e[1].minutes] : +e.minutes, i = t ? [+(e[0].seconds ?? 0), +(e[1].seconds ?? 0)] : +(e.seconds ?? 0);
			p("hours", n), p("minutes", r), s.value.enableSeconds && p("seconds", i);
		}
	}, S = (e, t) => {
		let n = {
			hours: Array.isArray(r.hours) ? r.hours[e] : r.hours,
			disabledArr: []
		};
		return (t || t === 0) && (n.hours = t), Array.isArray(i.disabledTimes) && (n.disabledArr = o.value.enabled && Array.isArray(i.disabledTimes[e]) ? i.disabledTimes[e] : i.disabledTimes), n;
	};
	return {
		assignTime: p,
		updateHours: _,
		updateMinutes: v,
		updateSeconds: y,
		getSetDateTime: f,
		updateTimeValues: b,
		getSecondsValue: d,
		assignStartTime: x,
		validateTime: h,
		disabledTimesConfig: a(() => (e, t) => {
			if (Array.isArray(i.disabledTimes)) {
				let { disabledArr: n, hours: r } = S(e, t), i = n.filter((e) => +e.hours === r);
				return i[0]?.minutes === "*" ? {
					hours: [r],
					minutes: void 0,
					seconds: void 0
				} : {
					hours: [],
					minutes: i?.map((e) => +e.minutes) ?? [],
					seconds: i?.map((e) => e.seconds ? +e.seconds : void 0) ?? []
				};
			}
			return {
				hours: [],
				minutes: [],
				seconds: []
			};
		})
	};
}, Yu = (e) => {
	let { getDate: t, time: n, modelValue: r, state: i, defaults: { startTime: a, range: o, timeConfig: s } } = $(), { getTimeObj: c } = Yl();
	_l(() => {
		i.isTextInputDate && x();
	});
	let { updateTimeValues: l, getSetDateTime: u, assignTime: d, assignStartTime: f, disabledTimesConfig: p, validateTime: m } = Ju(h);
	function h() {
		e("update-flow-step");
	}
	let g = (e) => {
		let { hours: t, minutes: n, seconds: r } = e;
		return {
			hours: +t,
			minutes: +n,
			seconds: r ? +r : 0
		};
	}, _ = () => {
		if (s.value.startTime) {
			if (Array.isArray(s.value.startTime)) {
				let e = g(s.value.startTime[0]), n = g(s.value.startTime[1]);
				return [Q(t(), e), Q(t(), n)];
			}
			let e = g(s.value.startTime);
			return Q(t(), e);
		}
		return o.value.enabled ? [null, null] : null;
	}, v = () => {
		if (o.value.enabled) {
			let [e, t] = _();
			r.value = [u(e, 0), u(t, 1)];
		} else r.value = u(_());
	}, y = (e) => Array.isArray(e) ? [c(t(e[0])), c(t(e[1]))] : [c(e ?? t())], b = (e, t, n) => {
		d("hours", e), d("minutes", t), d("seconds", s.value.enableSeconds ? n : 0);
	}, x = () => {
		let [e, t] = y(r.value);
		return o.value.enabled ? b([e.hours, t.hours], [e.minutes, t.minutes], [e.seconds, t.seconds]) : b(e.hours, e.minutes, e.seconds);
	};
	O(() => (f(a.value), r.value ? x() : v()));
	let S = () => {
		Array.isArray(r.value) ? r.value = r.value.map((e, t) => e && u(e, t)) : r.value = u(r.value), e("time-update");
	};
	return {
		modelValue: r,
		time: n,
		disabledTimesConfig: p,
		validateTime: m,
		updateTime: (e) => {
			l(e, S);
		}
	};
}, Xu = /* @__PURE__ */ p({
	__name: "TimePickerSolo",
	props: {
		flowStep: {},
		collapse: { type: Boolean },
		menuWrapRef: {},
		noOverlayFocus: { type: Boolean }
	},
	emits: [
		"time-update",
		"mount",
		"reset-flow",
		"update-flow-step"
	],
	setup(e, { expose: t, emit: n }) {
		let r = n, i = au(ne(), nu.TimePicker), a = G("time-input"), { time: s, modelValue: c, disabledTimesConfig: d, updateTime: p, validateTime: m } = Yu(r);
		return O(() => {
			r("mount");
		}), t({
			getSidebarProps: () => ({
				modelValue: c,
				time: s,
				updateTime: p
			}),
			toggleTimePicker: (e, t = !1, n = "") => {
				a.value?.toggleTimePicker(e, t, n);
			}
		}), (e, t) => (j(), o(wu, {
			"multi-calendars": 0,
			stretch: ""
		}, {
			default: q(({ wrapClass: n }) => [l("div", { class: C(n) }, [f(qu, x({ ref: "time-input" }, e.$props, {
				hours: U(s).hours,
				minutes: U(s).minutes,
				seconds: U(s).seconds,
				"disabled-times-config": U(d),
				"validate-time": U(m),
				"onUpdate:hours": t[0] ||= (e) => U(p)({
					hours: e,
					minutes: U(s).minutes,
					seconds: U(s).seconds
				}),
				"onUpdate:minutes": t[1] ||= (e) => U(p)({
					hours: U(s).hours,
					minutes: e,
					seconds: U(s).seconds
				}),
				"onUpdate:seconds": t[2] ||= (e) => U(p)({
					hours: U(s).hours,
					minutes: U(s).minutes,
					seconds: e
				}),
				onResetFlow: t[3] ||= (t) => e.$emit("reset-flow")
			}), u({ _: 2 }, [I(U(i), (t, n) => ({
				name: t,
				fn: q((n) => [L(e.$slots, t, w(h(n)))])
			}))]), 1040, [
				"hours",
				"minutes",
				"seconds",
				"disabled-times-config",
				"validate-time"
			])], 2)]),
			_: 3
		}));
	}
}), Zu = (e, t) => {
	let { getDate: n, rootProps: r, defaults: { filters: i } } = $(), { validateMonthYearInRange: o, validateMonthYear: s } = vl(), c = (e, t) => {
		let n = e;
		return i.value.months.includes(X(n)) ? (n = t ? Sa(e, 1) : Pc(e, 1), c(n, t)) : n;
	}, l = (e, t) => {
		let n = e;
		return i.value.years.includes(Z(n)) ? (n = t ? Fa(e, 1) : Ic(e, 1), l(n, t)) : n;
	}, u = (t, a = !1) => {
		let s = Q(n(), {
			month: e.month,
			year: e.year
		}), u = t ? Sa(s, 1) : Pc(s, 1);
		r.disableYearSelect && (u = Nc(u, e.year));
		let f = X(u), p = Z(u);
		i.value.months.includes(f) && (u = c(u, t), f = X(u), p = Z(u)), i.value.years.includes(p) && (u = l(u, t), p = Z(u)), o(f, p, t, r.preventMinMaxNavigation) && d(f, p, a);
	}, d = (e, n, r = !1) => {
		t("update-month-year", {
			month: e,
			year: n,
			fromNav: r
		});
	};
	return {
		handleMonthYearChange: u,
		isDisabled: a(() => (t) => s(Q(n(), {
			month: e.month,
			year: e.year
		}), r.preventMinMaxNavigation, t)),
		updateMonthYear: d
	};
}, Qu = { class: "dp--header-wrap" }, $u = {
	key: 0,
	class: "dp__month_year_wrap"
}, ed = { key: 0 }, td = { class: "dp__month_year_wrap" }, nd = [
	"data-dp-element",
	"aria-label",
	"data-test-id",
	"onClick",
	"onKeydown"
], rd = /* @__PURE__ */ p({
	__name: "DpHeader",
	props: {
		month: {},
		year: {},
		instance: {},
		years: {},
		months: {},
		menuWrapRef: {}
	},
	emits: [
		"mount",
		"reset-flow",
		"update-month-year"
	],
	setup(e, { expose: t, emit: r }) {
		let p = r, m = e, { rootEmit: g, rootProps: _, modelValue: v, defaults: { ariaLabels: y, filters: b, config: S, highlight: T, safeDates: E, ui: D } } = $(), { transitionName: k, showTransition: A } = gl(), { showLeftIcon: M, showRightIcon: N } = _u(), { handleMonthYearChange: P, isDisabled: R, updateMonthYear: V } = Zu(m, p), { getMaxMonth: ee, getMinMonth: H, getYearFromDate: te, groupListAndMap: W, checkHighlightYear: ne, checkHighlightMonth: G } = Yl(), { checkKeyDown: re } = Jl(), { formatYear: ie } = Zl(), { checkMinMaxValue: K } = vl(), { boolHtmlAttribute: J } = eu(), ae = F(!1), oe = F(!1), se = F(!1);
		O(() => {
			p("mount");
		});
		let ce = (e) => ({
			get: () => m[e],
			set: (t) => {
				let n = e === ol.month ? ol.year : ol.month;
				p("update-month-year", {
					[e]: t,
					[n]: m[n]
				}), e === ol.month ? ge(!0) : _e(!0);
			}
		}), le = a(ce(ol.month)), ue = a(ce(ol.year)), de = a(() => (e) => ({
			month: m.month,
			year: m.year,
			items: e === ol.month ? m.months : m.years,
			instance: m.instance,
			updateMonthYear: V,
			toggle: e === ol.month ? ge : _e
		})), fe = a(() => m.months.find((e) => e.value === m.month) || {
			text: "",
			value: 0
		}), pe = a(() => W(m.months, (e) => ({
			active: m.month === e.value,
			disabled: K(e.value, H(m.year, E.value.minDate), ee(m.year, E.value.maxDate)) || b.value.months.includes(e.value),
			highlighted: G(T.value, e.value, m.year)
		}))), me = a(() => W(m.years, (e) => ({
			active: m.year === e.value,
			disabled: K(e.value, te(E.value.minDate), te(E.value.maxDate)) || b.value.years.includes(e.value),
			highlighted: ne(T.value, e.value)
		}))), he = (e, t, n) => {
			e.value = n === void 0 ? !e.value : n, e.value ? (se.value = !0, g("overlay-toggle", {
				open: !0,
				overlay: t
			})) : (se.value = !1, g("overlay-toggle", {
				open: !1,
				overlay: t
			}));
		}, ge = (e = !1, t) => {
			ve(e), he(ae, cl.month, t);
		}, _e = (e = !1, t) => {
			ve(e), he(oe, cl.year, t);
		}, ve = (e) => {
			e || p("reset-flow");
		}, ye = a(() => [{
			type: ol.month,
			index: 1,
			toggle: ge,
			modelValue: le.value,
			updateModelValue: (e) => le.value = e,
			text: fe.value.text,
			showSelectionGrid: ae.value,
			items: pe.value,
			ariaLabel: y.value?.openMonthsOverlay,
			overlayLabel: y.value.monthPicker?.(!0) ?? void 0
		}, {
			type: ol.year,
			index: 2,
			toggle: _e,
			modelValue: ue.value,
			updateModelValue: (e) => ue.value = e,
			text: ie(m.year),
			showSelectionGrid: oe.value,
			items: me.value,
			ariaLabel: y.value?.openYearsOverlay,
			overlayLabel: y.value.yearPicker?.(!0) ?? void 0
		}]), be = a(() => _.disableYearSelect ? [ye.value[0]] : _.yearFirst ? [...ye.value].reverse() : ye.value);
		return t({
			toggleMonthPicker: ge,
			toggleYearPicker: _e,
			handleMonthYearChange: P
		}), (t, r) => (j(), c("div", Qu, [t.$slots["month-year"] ? (j(), c("div", $u, [L(t.$slots, "month-year", w(h({
			month: e.month,
			year: e.year,
			months: e.months,
			years: e.years,
			updateMonthYear: U(V),
			handleMonthYearChange: U(P),
			instance: e.instance,
			isDisabled: U(R)
		})))])) : (j(), c(n, { key: 1 }, [t.$slots["top-extra"] ? (j(), c("div", ed, [L(t.$slots, "top-extra", { value: U(v) })])) : s("", !0), l("div", td, [
			U(M)(e.instance) && !U(_).vertical ? (j(), o(Eu, {
				key: 0,
				"aria-label": U(y)?.prevMonth,
				disabled: U(J)(U(R)(!1)),
				class: C(U(D)?.navBtnPrev),
				"el-name": "action-prev",
				onActivate: r[0] ||= (e) => U(P)(!1, !0)
			}, {
				default: q(() => [t.$slots["arrow-left"] ? L(t.$slots, "arrow-left", { key: 0 }) : s("", !0), t.$slots["arrow-left"] ? s("", !0) : (j(), o(U($c), { key: 1 }))]),
				_: 3
			}, 8, [
				"aria-label",
				"disabled",
				"class"
			])) : s("", !0),
			l("div", { class: C(["dp__month_year_wrap", { dp__year_disable_select: U(_).disableYearSelect }]) }, [(j(!0), c(n, null, I(be.value, (r) => (j(), c(n, { key: r.type }, [l("button", {
				type: "button",
				"data-dp-element": `overlay-${r.type}`,
				class: C(["dp__btn dp__month_year_select", { "dp--hidden-el": se.value }]),
				"aria-label": `${r.text}-${r.ariaLabel}`,
				"data-test-id": `${r.type}-toggle-overlay-${e.instance}`,
				tabindex: "0",
				"data-dp-action-element": "0",
				onClick: (e) => r.toggle(!1),
				onKeydown: (e) => U(re)(e, () => r.toggle(), !0)
			}, [t.$slots[r.type] ? L(t.$slots, r.type, {
				key: 0,
				text: r.text,
				value: m[r.type]
			}) : s("", !0), t.$slots[r.type] ? s("", !0) : (j(), c(n, { key: 1 }, [d(B(r.text), 1)], 64))], 42, nd), f(i, {
				name: U(k)(r.showSelectionGrid),
				css: U(A)
			}, {
				default: q(() => [r.showSelectionGrid ? (j(), o(Su, {
					key: 0,
					items: r.items,
					"is-last": U(_).autoApply && !U(S).keepActionRow,
					"skip-button-ref": !1,
					type: r.type,
					"header-refs": [],
					"menu-wrap-ref": e.menuWrapRef,
					"overlay-label": r.overlayLabel,
					onSelected: r.updateModelValue,
					onToggle: r.toggle
				}, u({
					"button-icon": q(() => [t.$slots["calendar-icon"] ? L(t.$slots, "calendar-icon", { key: 0 }) : s("", !0), t.$slots["calendar-icon"] ? s("", !0) : (j(), o(U(Zc), { key: 1 }))]),
					_: 2
				}, [
					t.$slots[`${r.type}-overlay-value`] ? {
						name: "item",
						fn: q(({ item: e }) => [L(t.$slots, `${r.type}-overlay-value`, {
							text: e.text,
							value: e.value
						})]),
						key: "0"
					} : void 0,
					t.$slots[`${r.type}-overlay`] ? {
						name: "overlay",
						fn: q(() => [L(t.$slots, `${r.type}-overlay`, x({ ref_for: !0 }, de.value(r.type)))]),
						key: "1"
					} : void 0,
					t.$slots[`${r.type}-overlay-header`] ? {
						name: "header",
						fn: q(() => [L(t.$slots, `${r.type}-overlay-header`, { toggle: r.toggle })]),
						key: "2"
					} : void 0
				]), 1032, [
					"items",
					"is-last",
					"type",
					"menu-wrap-ref",
					"overlay-label",
					"onSelected",
					"onToggle"
				])) : s("", !0)]),
				_: 2
			}, 1032, ["name", "css"])], 64))), 128))], 2),
			U(M)(e.instance) && U(_).vertical ? (j(), o(Eu, {
				key: 1,
				"aria-label": U(y)?.prevMonth,
				"el-name": "action-prev",
				disabled: U(J)(U(R)(!1)),
				class: C(U(D)?.navBtnPrev),
				onActivate: r[1] ||= (e) => U(P)(!1, !0)
			}, {
				default: q(() => [t.$slots["arrow-up"] ? L(t.$slots, "arrow-up", { key: 0 }) : s("", !0), t.$slots["arrow-up"] ? s("", !0) : (j(), o(U(nl), { key: 1 }))]),
				_: 3
			}, 8, [
				"aria-label",
				"disabled",
				"class"
			])) : s("", !0),
			U(N)(e.instance) ? (j(), o(Eu, {
				key: 2,
				ref: "rightIcon",
				"el-name": "action-next",
				disabled: U(J)(U(R)(!0)),
				"aria-label": U(y)?.nextMonth,
				class: C(U(D)?.navBtnNext),
				onActivate: r[2] ||= (e) => U(P)(!0, !0)
			}, {
				default: q(() => [t.$slots[U(_).vertical ? "arrow-down" : "arrow-right"] ? L(t.$slots, U(_).vertical ? "arrow-down" : "arrow-right", { key: 0 }) : s("", !0), t.$slots[U(_).vertical ? "arrow-down" : "arrow-right"] ? s("", !0) : (j(), o(z(U(_).vertical ? U(rl) : U(el)), { key: 1 }))]),
				_: 3
			}, 8, [
				"disabled",
				"aria-label",
				"class"
			])) : s("", !0)
		])], 64))]));
	}
}), id = {
	class: "dp__calendar_header",
	role: "row"
}, ad = {
	key: 0,
	class: "dp__calendar_header_item",
	role: "gridcell"
}, od = ["aria-label"], sd = {
	key: 0,
	class: "dp__calendar_item dp__week_num",
	role: "gridcell"
}, cd = { class: "dp__cell_inner" }, ld = [
	"id",
	"aria-selected",
	"aria-disabled",
	"aria-label",
	"tabindex",
	"data-test-id",
	"data-dp-element-active",
	"onClick",
	"onTouchend",
	"onKeydown",
	"onMouseenter",
	"onMouseleave",
	"onMousedown"
], ud = /* @__PURE__ */ p({
	__name: "DpCalendar",
	props: {
		instance: {},
		mappedDates: {},
		month: {},
		year: {}
	},
	emits: [
		"mount",
		"select-date",
		"set-hover-date",
		"handle-scroll",
		"handle-swipe"
	],
	setup(e, { expose: t, emit: r }) {
		let o = r, u = e, { getDate: p, rootEmit: m, rootProps: h, defaults: { transitions: g, config: _, ariaLabels: v, multiCalendars: y, weekNumbers: b, multiDates: x, ui: w } } = $(), { isDateAfter: E, isDateEqual: D, resetDateTime: k, getCellId: M } = Yl(), { checkKeyDown: N, checkStopPropagation: P, isTouchDevice: R } = Jl(), { formatWeekDay: z } = Zl(), V = G("calendar-wrap"), ee = G("active-tooltip"), H = F([]), te = F(null), W = F(!0), ne = F(!1), re = F(""), ie = F({
			bottom: "",
			left: "",
			transform: ""
		}), K = F({ left: "50%" });
		_e(V, { onSwipeEnd: (e, t) => {
			_.value.noSwipe || (h.vertical ? (t === "up" || t === "down") && o("handle-swipe", t === "up" ? "left" : "right") : (t === "left" || t === "right") && o("handle-swipe", t === "right" ? "left" : "right"));
		} });
		let J = a(() => h.calendar ? h.calendar(u.mappedDates) : u.mappedDates), ae = a(() => h.dayNames ? Array.isArray(h.dayNames) ? h.dayNames : h.dayNames() : Oe());
		O(() => {
			o("mount", {
				cmp: "calendar",
				dayRefs: H.value
			}), _.value.monthChangeOnScroll && V.value && V.value.addEventListener("wheel", Se, { passive: !1 });
		}), A(() => {
			_.value.monthChangeOnScroll && V.value && V.value.removeEventListener("wheel", Se);
		});
		let se = (e) => e ? h.vertical ? "vNext" : "next" : h.vertical ? "vPrevious" : "previous", ce = (e, t) => {
			if (h.transitions) {
				let n = k(Q(p(), {
					month: u.month,
					year: u.year
				}));
				re.value = E(k(Q(p(), {
					month: e,
					year: t
				})), n) ? g.value[se(!0)] : g.value[se(!1)], W.value = !1, S(() => {
					W.value = !0;
				});
			}
		}, le = a(() => ({ ...w.value.calendar })), ue = (e) => ({
			type: "dot",
			...e
		}), de = a(() => (e) => {
			let t = ue(e);
			return {
				dp__marker_dot: t.type === "dot",
				dp__marker_line: t.type === "line"
			};
		}), fe = a(() => (e) => D(e, te.value)), me = a(() => ({
			dp__calendar: !0,
			dp__calendar_next: y.value.count > 0 && u.instance !== 0
		})), he = a(() => (e) => !h.hideOffsetDates || e.current), ge = async (e, t) => {
			let { width: n, height: r } = e.getBoundingClientRect();
			te.value = t.value;
			let i = { left: `${n / 2}px` }, a = -50;
			if (await S(), ee.value?.[0]) {
				let { left: e, width: t } = ee.value[0].getBoundingClientRect();
				e < 0 && (i = { left: "0" }, a = 0, K.value.left = `${n / 2}px`), globalThis.innerWidth < e + t && (i = { right: "0" }, a = 0, K.value.left = `${t - n / 2}px`);
			}
			ie.value = {
				bottom: `${r}px`,
				...i,
				transform: `translateX(${a}%)`
			};
		}, ve = async (e, t, n) => {
			let r = pe(H.value?.[t]?.[n]);
			r && (e.marker?.customPosition && e.marker?.tooltip?.length ? ie.value = e.marker.customPosition(r) : await ge(r, e), m("tooltip-open", e.marker));
		}, ye = async (e, t, n) => {
			if (ne.value && x.value.enabled && x.value.dragSelect) return o("select-date", e);
			if (o("set-hover-date", e), e.marker?.tooltip?.length) {
				if (h.hideOffsetDates && !e.current) return;
				await ve(e, t, n);
			}
		}, be = (e) => {
			te.value && (te.value = null, ie.value = structuredClone({
				bottom: "",
				left: "",
				transform: ""
			}), m("tooltip-close", e.marker));
		}, xe = (e, t, n) => {
			e && (Array.isArray(H.value[t]) ? H.value[t][n] = e : H.value[t] = [e]);
		}, Se = (e) => {
			_.value.monthChangeOnScroll && (e.preventDefault(), o("handle-scroll", e));
		}, Ce = (e) => b.value ? b.value.type === "local" ? go(e.value, {
			weekStartsOn: +h.weekStart,
			locale: h.locale
		}) : b.value.type === "iso" ? po(e.value) : typeof b.value.type == "function" ? b.value.type(e.value) : "" : "", we = (e) => {
			let t = e[0];
			return b.value?.hideOnOffsetDates ? e.some((e) => e.current) ? Ce(t) : "" : Ce(t);
		}, Te = (e, t, n = !0) => {
			!n && R() || (!x.value.enabled || _.value.allowPreventDefault) && (P(e, _.value), o("select-date", t));
		}, Ee = (e) => {
			P(e, _.value);
		}, De = (e) => {
			x.value.enabled && x.value.dragSelect ? (ne.value = !0, o("select-date", e)) : x.value.enabled && o("select-date", e);
		}, Oe = () => {
			let e = p();
			return Wa({
				start: Ea(e, {
					locale: h.locale,
					weekStartsOn: +h.weekStart
				}),
				end: Xa(e, {
					locale: h.locale,
					weekStartsOn: +h.weekStart
				})
			}).map((e) => z(e));
		};
		return t({ triggerTransition: ce }), (e, t) => (j(), c("div", { class: C(me.value) }, [l("div", {
			ref: "calendar-wrap",
			class: C(le.value),
			role: "grid"
		}, [
			l("div", id, [U(b) ? (j(), c("div", ad, B(U(b).label), 1)) : s("", !0), (j(!0), c(n, null, I(ae.value, (t, n) => (j(), c("div", {
				key: n,
				class: "dp__calendar_header_item",
				role: "gridcell",
				"data-test-id": "calendar-header",
				"aria-label": U(v)?.weekDay?.(n)
			}, [L(e.$slots, "calendar-header", {
				day: t,
				index: n
			}, () => [d(B(t), 1)])], 8, od))), 128))]),
			t[2] ||= l("div", { class: "dp__calendar_header_separator" }, null, -1),
			f(i, {
				name: re.value,
				css: !!U(g)
			}, {
				default: q(() => [W.value ? (j(), c("div", {
					key: 0,
					class: "dp__calendar",
					role: "rowgroup",
					onMouseleave: t[1] ||= (e) => ne.value = !1
				}, [(j(!0), c(n, null, I(J.value, (r, i) => (j(), c("div", {
					key: i,
					class: "dp__calendar_row",
					role: "row"
				}, [U(b) ? (j(), c("div", sd, [l("div", cd, B(we(r.days)), 1)])) : s("", !0), (j(!0), c(n, null, I(r.days, (r, a) => (j(), c("div", {
					id: U(M)(r.value),
					ref_for: !0,
					ref: (e) => xe(e, i, a),
					key: a + i,
					role: "gridcell",
					class: "dp__calendar_item",
					"aria-selected": (r.classData.dp__active_date || r.classData.dp__range_start || r.classData.dp__range_end) ?? void 0,
					"aria-disabled": r.classData.dp__cell_disabled || void 0,
					"aria-label": U(v)?.day?.(r),
					tabindex: !r.current && U(h).hideOffsetDates ? void 0 : 0,
					"data-test-id": U(M)(r.value),
					"data-dp-element-active": r.classData.dp__active_date ? 0 : void 0,
					"data-dp-action-element": "0",
					onClick: oe((e) => Te(e, r), ["prevent"]),
					onTouchend: (e) => Te(e, r, !1),
					onKeydown: (t) => U(N)(t, () => e.$emit("select-date", r)),
					onMouseenter: (e) => ye(r, i, a),
					onMouseleave: (e) => be(r),
					onMousedown: (e) => De(r),
					onMouseup: t[0] ||= (e) => ne.value = !1
				}, [l("div", { class: C(["dp__cell_inner", r.classData]) }, [
					e.$slots.day && he.value(r) ? L(e.$slots, "day", {
						key: 0,
						day: +r.text,
						date: r.value
					}) : s("", !0),
					e.$slots.day ? s("", !0) : (j(), c(n, { key: 1 }, [d(B(r.text), 1)], 64)),
					r.marker && he.value(r) ? L(e.$slots, "marker", {
						key: 2,
						marker: r.marker,
						day: +r.text,
						date: r.value
					}, () => [l("div", {
						class: C(de.value(r.marker)),
						style: T(r.marker.color ? { backgroundColor: r.marker.color } : {})
					}, null, 6)]) : s("", !0),
					fe.value(r.value) ? (j(), c("div", {
						key: 3,
						ref_for: !0,
						ref: "active-tooltip",
						class: "dp__marker_tooltip",
						style: T(ie.value)
					}, [r.marker?.tooltip ? (j(), c("div", {
						key: 0,
						class: "dp__tooltip_content",
						onClick: Ee
					}, [(j(!0), c(n, null, I(r.marker.tooltip, (t, n) => (j(), c("div", {
						key: n,
						class: "dp__tooltip_text"
					}, [L(e.$slots, "marker-tooltip", {
						tooltip: t,
						day: r.value
					}, () => [l("div", {
						class: "dp__tooltip_mark",
						style: T(t.color ? { backgroundColor: t.color } : {})
					}, null, 4), l("div", null, B(t.text), 1)])]))), 128)), l("div", {
						class: "dp__arrow_bottom_tp",
						style: T(K.value)
					}, null, 4)])) : s("", !0)], 4)) : s("", !0)
				], 2)], 40, ld))), 128))]))), 128))], 32)) : s("", !0)]),
				_: 3
			}, 8, ["name", "css"])
		], 2)], 2));
	}
}), dd = (e, t, n, r) => {
	let i = F([]), o = F(/* @__PURE__ */ new Date()), s = F(), { getDate: c, rootEmit: l, calendars: u, month: d, year: f, time: p, modelValue: m, rootProps: h, today: g, state: _, defaults: { multiCalendars: v, startTime: y, range: b, config: x, safeDates: C, multiDates: w, timeConfig: T, flow: E } } = $(), { validateMonthYearInRange: D, isDisabled: k, isDateRangeAllowed: A, checkMinMaxRange: j } = vl(), { updateTimeValues: M, getSetDateTime: N, assignTime: P, assignStartTime: I, validateTime: L, disabledTimesConfig: R } = Ju(r), { formatDay: z } = Zl(), { resetDateTime: B, setTime: V, isDateBefore: ee, isDateEqual: H, getDaysInBetween: U } = Yl(), { checkRangeAutoApply: te, getRangeWithFixedDate: W, handleMultiDatesSelect: ne, setPresetDate: G } = Au(), { getMapDate: re } = Jl();
	_l(() => se(_.isTextInputDate));
	let ie = (e) => !x.value.keepViewOnOffsetClick || e ? !0 : !s.value, K = (e, t, n, r = !1) => {
		ie(r) && (u.value[e] ??= u.value[e] = {
			month: 0,
			year: 0
		}, u.value[e].month = t ?? u.value[e]?.month, u.value[e].year = n ?? u.value[e]?.year);
	}, q = () => {
		h.autoApply && t("select-date");
	}, J = () => {
		y.value && I(y.value);
	};
	O(() => {
		m.value || (ye(), J()), se(!0), h.focusStartDate && h.startDate && ye();
	});
	let ae = a(() => E.value?.steps?.length && !E.value?.partial ? e.flowStep === E.value.steps.length : !0), oe = () => {
		h.autoApply && ae.value && t("auto-apply", E.value?.partial ? e.flowStep !== E.value?.steps?.length : !1);
	}, se = (e = !1) => {
		if (m.value) return Array.isArray(m.value) ? (i.value = m.value, he(e)) : de(m.value, e);
		if (v.value.count && e && !h.startDate) return ue(c(), e);
	}, ce = () => Array.isArray(m.value) && b.value.enabled ? X(m.value[0]) === X(m.value[1] ?? m.value[0]) : !1, le = (e) => {
		let t = Sa(e, 1);
		return {
			month: X(t),
			year: Z(t)
		};
	}, ue = (e = c(), t = !1) => {
		if ((!v.value.count || !v.value.static || t) && K(0, X(e), Z(e)), v.value.count && (!m.value || ce() || !v.value.solo) && (!v.value.solo || t)) for (let e = 1; e < v.value.count; e++) {
			let t = Ca(Q(c(), {
				month: d.value(e - 1),
				year: f.value(e - 1)
			}), { months: 1 });
			u.value[e] = {
				month: X(t),
				year: Z(t)
			};
		}
	}, de = (e, t) => {
		ue(e), P("hours", Wo(e)), P("minutes", Ko(e)), P("seconds", qo(e)), v.value.count && t && ve();
	}, fe = (e) => {
		if (v.value.count) {
			if (v.value.solo) return 0;
			let t = X(e[0]), n = X(e[1]);
			return Math.abs(n - t) < v.value.count ? 0 : 1;
		}
		return 1;
	}, pe = (e, t) => {
		e[1] && b.value.showLastInRange ? ue(e[fe(e)], t) : ue(e[0], t);
		let n = (t, n) => [t(e[0]), e?.[1] ? t(e[1]) : p[n][1]];
		P("hours", n(Wo, "hours")), P("minutes", n(Ko, "minutes")), P("seconds", n(qo, "seconds"));
	}, me = (e, t) => {
		if ((b.value.enabled || h.weekPicker) && !w.value.enabled) return pe(e, t);
		if (w.value.enabled && t) {
			let n = e[e.length - 1];
			return de(n, t);
		}
	}, he = (e) => {
		let t = m.value;
		me(t, e), v.value.count && v.value.solo && ve();
	}, ge = (e, t) => {
		let r = Q(c(), {
			month: d.value(t),
			year: f.value(t)
		}), i = e < 0 ? Sa(r, 1) : Pc(r, 1);
		D(X(i), Z(i), e < 0, h.preventMinMaxNavigation) && (K(t, X(i), Z(i)), l("update-month-year", {
			instance: t,
			month: X(i),
			year: Z(i)
		}), v.value.count && !v.value.solo && _e(t), n());
	}, _e = (e) => {
		for (let t = e - 1; t >= 0; t--) {
			let e = Pc(Q(c(), {
				month: d.value(t + 1),
				year: f.value(t + 1)
			}), 1);
			K(t, X(e), Z(e));
		}
		for (let t = e + 1; t <= v.value.count - 1; t++) {
			let e = Sa(Q(c(), {
				month: d.value(t - 1),
				year: f.value(t - 1)
			}), 1);
			K(t, X(e), Z(e));
		}
	}, ve = () => {
		if (Array.isArray(m.value) && m.value.length === 2) {
			let e = c(c(m.value[1] ?? Sa(m.value[0], 1))), [t, n] = [X(m.value[0]), Z(m.value[0])], [r, i] = [X(m.value[1]), Z(m.value[1])];
			(t !== r || t === r && n !== i) && v.value.solo && K(1, X(e), Z(e));
		} else m.value && !Array.isArray(m.value) && (K(0, X(m.value), Z(m.value)), ue(c()));
	}, ye = () => {
		h.startDate && (K(0, X(c(h.startDate)), Z(c(h.startDate))), v.value.count && _e(0));
	}, be = (e, t) => {
		if (x.value.monthChangeOnScroll) {
			let n = Date.now() - o.value.getTime(), r = Math.abs(e.deltaY), i = 500;
			r > 1 && (i = 100), r > 100 && (i = 0), n > i && (o.value = /* @__PURE__ */ new Date(), ge(x.value.monthChangeOnScroll === "inverse" ? e.deltaY : -e.deltaY, t));
		}
	}, xe = (e, t, n = !1) => {
		x.value.monthChangeOnArrows && h.vertical === n && Se(e, t);
	}, Se = (e, t) => {
		ge(e === "right" ? -1 : 1, t);
	}, Ce = (e) => {
		if (C.value.markers) return re(e.value, C.value.markers);
	}, we = (e, t) => {
		switch (h.sixWeeks === !0 ? "append" : h.sixWeeks) {
			case "prepend": return [!0, !1];
			case "center": return [e == 0, !0];
			case "fair": return [e == 0 || t > e, !0];
			case "append": return [!1, !1];
			default: return [!1, !1];
		}
	}, Te = (e, t, n, r) => {
		if (h.sixWeeks && e.length < 6) {
			let i = 6 - e.length, a = (t.getDay() + 7 - r) % 7, o = 6 - (n.getDay() + 7 - r) % 7, [s, c] = we(a, o);
			for (let n = 1; n <= i; n++) if (c ? !!(n % 2) == s : s) {
				let n = e[0].days[0], r = Ee(xa(n.value, -7), X(t));
				e.unshift({ days: r });
			} else {
				let n = e[e.length - 1], r = n.days[n.days.length - 1], i = Ee(xa(r.value, 1), X(t));
				e.push({ days: i });
			}
		}
		return e;
	}, Ee = (e, t) => {
		let n = c(e), r = [];
		for (let e = 0; e < 7; e++) {
			let i = xa(n, e), a = X(i) !== t;
			r.push({
				text: h.hideOffsetDates && a ? "" : z(i),
				value: i,
				current: !a,
				classData: {}
			});
		}
		return r;
	}, De = (e, t) => {
		let n = [], r = c(new Date(t, e)), i = c(new Date(t, e + 1, 0)), a = h.weekStart, o = Ea(r, { weekStartsOn: a }), s = (t) => {
			let r = Ee(t, e);
			if (n.push({ days: r }), !n[n.length - 1].days.some((e) => H(c(e.value), B(i)))) {
				let e = xa(t, 7);
				s(e);
			}
		};
		return s(o), Te(n, r, i, a);
	}, Oe = (e) => {
		let t = V({
			hours: p.hours,
			minutes: p.minutes,
			seconds: Fe()
		}, c(e.value));
		l("date-click", t), w.value.enabled ? ne(t, w.value.limit) : m.value = t, r(), S().then(() => {
			oe();
		});
	}, ke = (e) => b.value.noDisabledRange ? U(i.value[0], e).some((e) => k(e)) : !1, Ae = () => {
		i.value = m.value ? m.value.slice().filter((e) => !!e) : [], i.value.length === 2 && !(b.value.fixedStart || b.value.fixedEnd) && (i.value = []);
	}, je = (e, t) => {
		let n = [c(e.value), xa(c(e.value), +b.value.autoRange)];
		A(n) ? (t && Me(e.value), i.value = n) : l("invalid-date", e.value);
	}, Me = (e) => {
		let t = X(c(e)), n = Z(c(e));
		if (K(0, t, n), v.value.count > 0) for (let t = 1; t < v.value.count; t++) {
			let n = le(Q(c(e), {
				year: f.value(t - 1),
				month: d.value(t - 1)
			}));
			K(t, n.month, n.year);
		}
	}, Ne = (e) => {
		if (ke(e.value) || !j(e.value, m.value, +!b.value.fixedStart)) return l("invalid-date", e.value);
		i.value = W(c(e.value));
	}, Pe = (e, t) => {
		if (Ae(), b.value.autoRange) return je(e, t);
		if (b.value.fixedStart || b.value.fixedEnd) return Ne(e);
		i.value[0] ? j(c(e.value), m.value) && !ke(e.value) ? ee(c(e.value), c(i.value[0])) ? b.value.autoSwitchStartEnd ? (i.value.unshift(c(e.value)), l("range-end", i.value[0])) : (i.value[0] = c(e.value), l("range-start", i.value[0])) : (i.value[1] = c(e.value), l("range-end", i.value[1])) : l("invalid-date", e.value) : (i.value[0] = c(e.value), l("range-start", i.value[0]));
	}, Fe = (e = !0) => T.value.enableSeconds ? Array.isArray(p.seconds) ? e ? p.seconds[0] : p.seconds[1] : p.seconds : 0, Ie = (e) => {
		i.value[e] = V({
			hours: p.hours[e],
			minutes: p.minutes[e],
			seconds: Fe(e !== 1)
		}, i.value[e]);
	}, Le = () => {
		i.value[0] && i.value[1] && +i.value?.[0] > +i.value?.[1] && (i.value.reverse(), l("range-start", i.value[0]), l("range-end", i.value[1]));
	}, Re = () => {
		i.value.length && (i.value[0] && !i.value[1] ? Ie(0) : (Ie(0), Ie(1), r()), Le(), m.value = i.value.slice(), te(i.value, t, i.value.length < 2 || E.value?.steps.length ? e.flowStep !== E.value?.steps?.length : !1));
	}, ze = (e, t = !1) => {
		if (k(e.value) || !e.current && h.hideOffsetDates) return l("invalid-date", e.value);
		if (s.value = structuredClone(e), !b.value.enabled) return Oe(e);
		Array.isArray(p.hours) && Array.isArray(p.minutes) && !w.value.enabled && (Pe(e, t), Re());
	}, Be = (t, i) => {
		K(t, i.month, i.year, !0), v.value.count && !v.value.solo && _e(t), l("update-month-year", {
			instance: t,
			month: i.month,
			year: i.year
		}), n(v.value.solo ? t : void 0);
		let a = E.value?.steps?.length ? E.value.steps[e.flowStep] : void 0;
		!i.fromNav && (a === cl.month || a === cl.year) && r();
	}, Ve = (e) => {
		G({ value: e }), q(), h.multiCalendars && S().then(() => se(!0));
	}, He = () => {
		let e = c();
		return h.actionRow?.nowBtnRound && (e = kc(e, {
			roundingMethod: h.actionRow.nowBtnRound.rounding ?? "ceil",
			nearestTo: h.actionRow.nowBtnRound.roundTo ?? 15
		})), e;
	}, Ue = () => {
		let e = He();
		!b.value.enabled && !w.value.enabled ? m.value = e : m.value && Array.isArray(m.value) && m.value[0] ? w.value.enabled ? m.value = [...m.value, e] : m.value = ee(e, m.value[0]) ? [e, m.value[0]] : [m.value[0], e] : m.value = [e], q();
	}, We = () => {
		if (Array.isArray(m.value)) {
			if (w.value.enabled) {
				let e = Ge();
				m.value[m.value.length - 1] = N(e);
			} else m.value = m.value.map((e, t) => e && N(e, t));
		} else m.value = N(m.value);
		t("time-update");
	}, Ge = () => Array.isArray(m.value) && m.value.length ? m.value[m.value.length - 1] : null, Ke = (e) => {
		let t = "";
		if (b.value.enabled && Array.isArray(m.value)) for (let n of Object.keys(e)) {
			let r = e[n];
			Array.isArray(r) && (p[n][0] !== r[0] && (t = "range-start"), p[n][1] !== r[1] && (t = "range-start"));
		}
		return t;
	};
	return {
		calendars: u,
		modelValue: m,
		month: d,
		year: f,
		time: p,
		disabledTimesConfig: R,
		today: g,
		validateTime: L,
		getCalendarDays: De,
		getMarker: Ce,
		handleScroll: be,
		handleSwipe: Se,
		handleArrow: xe,
		selectDate: ze,
		updateMonthYear: Be,
		presetDate: Ve,
		selectCurrentDate: Ue,
		updateTime: (e) => {
			let t = Ke(e);
			M(e, We), t && l(t, m.value[t === "range-start" ? 0 : 1]);
		},
		assignMonthAndYear: ue,
		setStartTime: J
	};
}, fd = () => {
	let { isModelAuto: e, matchDate: t, isDateAfter: n, isDateBefore: r, isDateBetween: i, isDateEqual: a, getWeekFromDate: o, getBeforeAndAfterInRange: s } = Yl(), { getDate: c, today: l, rootProps: u, defaults: { multiCalendars: d, multiDates: f, ui: p, highlight: m, safeDates: h, range: g }, modelValue: _ } = $(), { isDisabled: v } = vl(), y = F(null), b = (e) => {
		!e.current && u.hideOffsetDates || (y.value = e.value);
	}, x = () => {
		y.value = null;
	}, S = (e) => Array.isArray(_.value) && g.value.enabled && _.value[0] && y.value ? e ? n(y.value, _.value[0]) : r(y.value, _.value[0]) : !0, C = (e, t) => {
		let n = _.value && Array.isArray(_.value) && _.value ? t ? _.value[0] || null : _.value[1] : null;
		return a(c(e.value), n);
	}, w = (e) => {
		let t = Array.isArray(_.value) ? _.value[0] : null;
		return !e || !r(y.value, t);
	}, T = (e, t = !0) => (g.value.enabled || u.weekPicker) && Array.isArray(_.value) && _.value.length === 2 ? u.hideOffsetDates && !e.current ? !1 : a(c(e.value), _.value[+!t]) : g.value.enabled ? C(e, t) && w(t) || a(e.value, Array.isArray(_.value) ? _.value[0] : null) && S(t) : !1, E = (e, t) => {
		if (Array.isArray(_.value) && _.value[0] && _.value.length === 1) {
			let i = a(e.value, y.value);
			return t ? n(_.value[0], e.value) && i : r(_.value[0], e.value) && i;
		}
		return !1;
	}, D = (e) => !_.value || u.hideOffsetDates && !e.current ? !1 : g.value.enabled ? u.modelAuto && Array.isArray(_.value) ? a(e.value, _.value[0] ?? l) : !1 : f.value.enabled && Array.isArray(_.value) ? _.value.some((t) => a(t, e.value)) : a(e.value, _.value ? _.value : l), O = (e) => {
		if (g.value.autoRange || u.weekPicker) {
			if (y.value) {
				if (u.hideOffsetDates && !e.current) return !1;
				let t = xa(y.value, +g.value.autoRange), n = o(c(y.value), u.weekStart);
				return u.weekPicker ? a(n[1], c(e.value)) : a(t, c(e.value));
			}
			return !1;
		}
		return !1;
	}, k = (e) => {
		if (g.value.autoRange || u.weekPicker) {
			if (y.value) {
				let t = xa(y.value, +g.value.autoRange);
				if (u.hideOffsetDates && !e.current) return !1;
				let i = o(c(y.value), u.weekStart);
				return u.weekPicker ? n(e.value, i[0]) && r(e.value, i[1]) : n(e.value, y.value) && r(e.value, t);
			}
			return !1;
		}
		return !1;
	}, A = (e) => {
		if (g.value.autoRange || u.weekPicker) {
			if (y.value) {
				if (u.hideOffsetDates && !e.current) return !1;
				let t = o(c(y.value), u.weekStart);
				return u.weekPicker ? a(t[0], e.value) : a(y.value, e.value);
			}
			return !1;
		}
		return !1;
	}, j = (e) => i(_.value, y.value, e.value), M = () => u.modelAuto && Array.isArray(_.value) ? !!_.value[0] : !1, N = () => !u.modelAuto || e(_.value), P = (e) => {
		if (u.weekPicker) return !1;
		let t = !g.value.enabled || !T(e) && !T(e, !1);
		return !v(e.value) && !D(e) && !(!e.current && u.hideOffsetDates) && t;
	}, I = (e) => g.value.enabled ? u.modelAuto ? M() && D(e) : !1 : D(e), L = (e) => m.value ? t(e.value, h.value.highlight) : !1, R = (e) => {
		let t = v(e.value);
		return t && (typeof m.value == "function" ? !m.value(e.value, t) : !m.value.options.highlightDisabled);
	}, z = (e) => typeof m.value == "function" ? m.value(e.value) : m.value.weekdays?.includes(e.value.getDay()), B = (e) => (g.value.enabled || u.weekPicker) && (!(d.value.count > 0) || e.current) && N() && !(!e.current && u.hideOffsetDates) && !D(e) ? j(e) : !1, V = (e) => {
		if (Array.isArray(_.value) && _.value.length === 1) {
			let { before: t, after: n } = s(+g.value.maxRange, _.value[0]);
			return Yo(e.value, t) || Jo(e.value, n);
		}
		return !1;
	}, ee = (e) => {
		if (Array.isArray(_.value) && _.value.length === 1) {
			let { before: t, after: n } = s(+g.value.minRange, _.value[0]);
			return i([t, n], _.value[0], e.value);
		}
		return !1;
	}, H = (e) => g.value.enabled && (g.value.maxRange || g.value.minRange) ? g.value.maxRange && g.value.minRange ? V(e) || ee(e) : g.value.maxRange ? V(e) : ee(e) : !1, U = (e) => {
		let { isRangeStart: t, isRangeEnd: i } = G(e), o = g.value.enabled ? t || i : !1;
		return {
			dp__cell_offset: !e.current,
			dp__pointer: !u.disabled && !(!e.current && u.hideOffsetDates) && !v(e.value) && !H(e),
			dp__cell_disabled: v(e.value) || H(e),
			dp__cell_highlight: !R(e) && (L(e) || z(e)) && !I(e) && !o && !A(e) && !(B(e) && u.weekPicker) && !i,
			dp__cell_highlight_active: !R(e) && (L(e) || z(e)) && I(e),
			dp__today: !u.noToday && a(e.value, l) && e.current,
			"dp--past": r(e.value, l),
			"dp--future": n(e.value, l)
		};
	}, te = (e) => ({
		dp__active_date: I(e),
		dp__date_hover: P(e)
	}), W = (e) => {
		if (_.value && !Array.isArray(_.value)) {
			let t = o(_.value, u.weekStart);
			return {
				...J(e),
				dp__range_start: a(t[0], e.value),
				dp__range_end: a(t[1], e.value),
				dp__range_between_week: n(e.value, t[0]) && r(e.value, t[1])
			};
		}
		return { ...J(e) };
	}, ne = (e) => {
		if (_.value && Array.isArray(_.value)) {
			let t = o(_.value[0], u.weekStart), i = _.value[1] ? o(_.value[1], u.weekStart) : [];
			return {
				...J(e),
				dp__range_start: a(t[0], e.value) || a(i[0], e.value),
				dp__range_end: a(t[1], e.value) || a(i[1], e.value),
				dp__range_between_week: n(e.value, t[0]) && r(e.value, t[1]) || n(e.value, i[0]) && r(e.value, i[1]),
				dp__range_between: n(e.value, t[1]) && r(e.value, i[0])
			};
		}
		return { ...J(e) };
	}, G = (e) => ({
		isRangeStart: d.value.count > 0 ? e.current && T(e) && N() : T(e) && N(),
		isRangeEnd: d.value.count > 0 ? e.current && T(e, !1) && N() : T(e, !1) && N()
	}), re = (e) => g.value.enabled && (g.value.fixedStart || g.value.fixedEnd) && Array.isArray(_.value) && _.value.length === 2, ie = (e, t, n, r) => !re(_.value) || !y.value ? !1 : t ? g.value.fixedEnd && a(e.value, y.value) && Yo(e.value, _.value[0]) && !n : g.value.fixedStart && a(e.value, y.value) && Jo(e.value, _.value[1]) && !r, K = (e, t) => !re(_.value) || !y.value ? !1 : t ? g.value.fixedEnd && Jo(e.value, y.value) && Yo(e.value, _.value[0]) : g.value.fixedStart && Yo(e.value, y.value) && Jo(e.value, _.value[1]), q = (e) => {
		let { isRangeStart: t, isRangeEnd: n } = G(e);
		return {
			dp__range_start: t,
			dp__range_end: n,
			dp__range_between: B(e),
			dp__date_hover: a(e.value, y.value) && !t && !n && !u.weekPicker,
			dp__date_hover_start: E(e, !0) || ie(e, !0, t, n),
			dp__date_hover_end: E(e, !1) || ie(e, !1, t, n),
			"dp--extended-fixed-start": K(e, !0),
			"dp--extended-fixed-end": K(e, !1)
		};
	}, J = (e) => ({
		...q(e),
		dp__cell_auto_range: k(e),
		dp__cell_auto_range_start: A(e),
		dp__cell_auto_range_end: O(e)
	}), ae = (e) => g.value.enabled ? g.value.autoRange ? J(e) : u.modelAuto ? {
		...te(e),
		...q(e)
	} : u.weekPicker ? ne(e) : q(e) : u.weekPicker ? W(e) : te(e);
	return {
		setHoverDate: b,
		clearHoverDate: x,
		getDayClassData: (e) => u.hideOffsetDates && !e.current ? {} : {
			...U(e),
			...ae(e),
			[p.value.dayClass ? p.value.dayClass(e.value, _.value) : ""]: !0,
			...p.value.calendarCell
		}
	};
}, pd = { key: 0 }, md = /* @__PURE__ */ p({
	__name: "DatePicker",
	props: /* @__PURE__ */ y({
		flowStep: {},
		collapse: { type: Boolean },
		menuWrapRef: {},
		noOverlayFocus: { type: Boolean }
	}, Ul),
	emits: [
		"mount",
		"update-flow-step",
		"reset-flow",
		"focus-menu",
		"select-date",
		"time-update",
		"auto-apply"
	],
	setup(e, { expose: t, emit: r }) {
		let i = r, { month: l, year: d, modelValue: p, time: m, disabledTimesConfig: g, today: _, validateTime: v, getCalendarDays: y, getMarker: b, handleArrow: S, handleScroll: T, handleSwipe: E, selectDate: D, updateMonthYear: O, presetDate: k, selectCurrentDate: A, updateTime: M, assignMonthAndYear: N, setStartTime: P } = dd(e, i, pe, me), F = ne(), { setHoverDate: R, getDayClassData: z, clearHoverDate: B } = fd(), { getDate: V, rootEmit: ee, rootProps: H, defaults: { multiCalendars: te, timeConfig: W } } = $(), { getYears: re, getMonths: ie } = Ql(), { getCellId: J } = Yl(), ae = G("calendar-header"), oe = G("calendar"), se = G("time-picker"), ce = au(F, nu.Calendar), le = au(F, nu.DatePickerHeader), ue = au(F, nu.TimePicker), de = (e) => {
			i("mount", e);
		};
		K(te, (e, t) => {
			e.count - t.count > 0 && N();
		}, { deep: !0 });
		let fe = a(() => (e) => y(l.value(e), d.value(e)).map((e) => ({
			...e,
			days: e.days.map((e) => (e.marker = b(e), e.classData = z(e), e))
		})));
		function pe(e) {
			e || e === 0 ? oe.value?.[e]?.triggerTransition(l.value(e), d.value(e)) : oe.value?.forEach((e, t) => e?.triggerTransition(l.value(t), d.value(t)));
		}
		function me() {
			i("update-flow-step");
		}
		let he = (e, t, n = 0) => {
			ae.value?.[n]?.toggleMonthPicker(e, t);
		}, ge = (e, t, n = 0) => {
			ae.value?.[n]?.toggleYearPicker(e, t);
		}, _e = (e, t, n) => {
			se.value?.toggleTimePicker(e, t, n);
		}, ve = (e, t) => {
			if (!H.range) {
				let n = p.value ? p.value : _, r = t ? V(t) : n, i = e ? Ea(r, { weekStartsOn: 1 }) : Xa(r, { weekStartsOn: 1 });
				D({
					value: i,
					current: X(r) === l.value(0),
					text: "",
					classData: {}
				}), document.getElementById(J(i))?.focus();
			}
		}, ye = (e) => {
			ae.value?.[0]?.handleMonthYearChange(e, !0);
		}, be = (e) => {
			O(0, {
				month: l.value(0),
				year: d.value(0) + (e ? 1 : -1),
				fromNav: !0
			});
		}, xe = (e) => {
			ee("overlay-toggle", {
				open: !1,
				overlay: e
			}), i("focus-menu");
		};
		return t({
			clearHoverDate: B,
			presetDate: k,
			selectCurrentDate: A,
			handleArrow: S,
			updateMonthYear: O,
			setStartTime: P,
			toggleMonthPicker: he,
			toggleYearPicker: ge,
			toggleTimePicker: _e,
			getSidebarProps: () => ({
				modelValue: p,
				month: l,
				year: d,
				time: m,
				updateTime: M,
				updateMonthYear: O,
				selectDate: D,
				presetDate: k
			}),
			changeMonth: ye,
			changeYear: be,
			selectWeekDate: ve
		}), (t, r) => (j(), c(n, null, [f(wu, { collapse: e.collapse }, {
			default: q(({ instances: i, wrapClass: a }) => [(j(!0), c(n, null, I(i, (n) => (j(), c("div", {
				key: n,
				class: C(a)
			}, [U(H).hideMonthYearSelect ? s("", !0) : (j(), o(rd, {
				key: 0,
				ref_for: !0,
				ref: "calendar-header",
				months: U(ie)(),
				years: U(re)(),
				month: U(l)(n),
				year: U(d)(n),
				instance: n,
				"menu-wrap-ref": e.menuWrapRef,
				onMount: r[0] ||= (e) => de(U(sl).header),
				onResetFlow: r[1] ||= (e) => t.$emit("reset-flow"),
				onUpdateMonthYear: (e) => U(O)(n, e),
				onOverlayClosed: xe
			}, u({ _: 2 }, [I(U(le), (e, n) => ({
				name: e,
				fn: q((n) => [L(t.$slots, e, x({ ref_for: !0 }, n))])
			}))]), 1032, [
				"months",
				"years",
				"month",
				"year",
				"instance",
				"menu-wrap-ref",
				"onUpdateMonthYear"
			])), f(ud, {
				ref_for: !0,
				ref: "calendar",
				"mapped-dates": fe.value(n),
				instance: n,
				month: U(l)(n),
				year: U(d)(n),
				onSelectDate: (e) => U(D)(e, n !== 1),
				onSetHoverDate: r[2] ||= (e) => U(R)(e),
				onHandleScroll: (e) => U(T)(e, n),
				onHandleSwipe: (e) => U(E)(e, n),
				onMount: r[3] ||= (e) => de(U(sl).calendar)
			}, u({ _: 2 }, [I(U(ce), (e, n) => ({
				name: e,
				fn: q((n) => [L(t.$slots, e, x({ ref_for: !0 }, n))])
			}))]), 1032, [
				"mapped-dates",
				"instance",
				"month",
				"year",
				"onSelectDate",
				"onHandleScroll",
				"onHandleSwipe"
			])], 2))), 128))]),
			_: 3
		}, 8, ["collapse"]), U(W).enableTimePicker ? (j(), c("div", pd, [L(t.$slots, "time-picker", w(h({
			time: U(m),
			updateTime: U(M)
		})), () => [f(qu, {
			ref: "time-picker",
			hours: U(m).hours,
			minutes: U(m).minutes,
			seconds: U(m).seconds,
			"disabled-times-config": U(g),
			"validate-time": U(v),
			"no-overlay-focus": e.noOverlayFocus,
			onMount: r[4] ||= (e) => de(U(sl).timePicker),
			"onUpdate:hours": r[5] ||= (e) => U(M)({
				hours: e,
				minutes: U(m).minutes,
				seconds: U(m).seconds
			}),
			"onUpdate:minutes": r[6] ||= (e) => U(M)({
				hours: U(m).hours,
				minutes: e,
				seconds: U(m).seconds
			}),
			"onUpdate:seconds": r[7] ||= (e) => U(M)({
				hours: U(m).hours,
				minutes: U(m).minutes,
				seconds: e
			}),
			onResetFlow: r[8] ||= (e) => t.$emit("reset-flow")
		}, u({ _: 2 }, [I(U(ue), (e, n) => ({
			name: e,
			fn: q((n) => [L(t.$slots, e, w(h(n)))])
		}))]), 1032, [
			"hours",
			"minutes",
			"seconds",
			"disabled-times-config",
			"validate-time",
			"no-overlay-focus"
		])])])) : s("", !0)], 64));
	}
}), hd = (e, t) => {
	let { getDate: n, modelValue: r, year: i, calendars: o, defaults: { highlight: s, range: c, multiDates: l } } = $(), { isDateBetween: u, isDateEqual: d } = Yl(), { checkRangeAutoApply: f, handleMultiDatesSelect: p, setMonthOrYearRange: m } = Au();
	_l();
	let { isDisabled: h } = vl(), { formatQuarterText: g } = Zl(), { selectYear: _, groupedYears: v, showYearPicker: y, isDisabled: b, toggleYearPicker: x, handleYearSelect: S, handleYear: C, setStartDate: w } = ku(t), T = F();
	O(() => {
		w();
	});
	let E = a(() => (e) => r.value ? Array.isArray(r.value) ? r.value.some((t) => sc(e, t)) : sc(r.value, e) : !1), D = (e) => {
		if (c.value.enabled) {
			if (Array.isArray(r.value)) {
				let t = d(e, r.value[0]) || d(e, r.value[1]);
				return u(r.value, T.value, e) && !t;
			}
			return !1;
		}
		return !1;
	}, k = (e, t) => e.quarter === za(t) && e.year === Z(t), A = (e) => typeof s.value == "function" ? s.value({
		quarter: za(e),
		year: Z(e)
	}) : s.value.quarters.some((t) => k(t, e)), j = a(() => (e) => {
		let t = Q(n(), { year: i.value(e) });
		return Ka({
			start: Ya(t),
			end: Ja(t)
		}).map((e) => {
			let t = Ga(e), n = Za(e), r = h(e), i = D(t), a = A(t);
			return {
				text: g(t, n),
				value: t,
				active: E.value(t),
				highlighted: a,
				disabled: r,
				isBetween: i
			};
		});
	}), M = (e) => {
		p(e, l.value.limit), t("auto-apply", !0);
	}, N = (e) => {
		r.value = m(e), f(r.value, t, r.value.length < 2);
	}, P = (e) => {
		r.value = e, t("auto-apply");
	};
	return {
		groupedYears: v,
		year: i,
		isDisabled: b,
		quarters: j,
		showYearPicker: y,
		modelValue: r,
		selectYear: _,
		toggleYearPicker: x,
		handleYearSelect: S,
		handleYear: C,
		setHoverDate: (e) => {
			T.value = e;
		},
		selectQuarter: (e, t, n) => {
			if (!n) return o.value[t].month = X(Za(e)), l.value.enabled ? M(e) : c.value.enabled ? N(e) : P(e);
		}
	};
}, gd = { class: "dp--quarter-items" }, _d = [
	"data-test-id",
	"disabled",
	"onClick",
	"onMouseover"
], vd = /* @__PURE__ */ p({
	__name: "QuarterPicker",
	props: {
		flowStep: {},
		collapse: { type: Boolean },
		menuWrapRef: {},
		noOverlayFocus: { type: Boolean }
	},
	emits: ["reset-flow", "auto-apply"],
	setup(e, { expose: t, emit: r }) {
		let i = r, a = e, { defaults: { config: p } } = $(), m = ne(), { boolHtmlAttribute: h } = eu(), g = au(m, nu.YearMode), { groupedYears: _, year: v, isDisabled: y, quarters: b, modelValue: S, showYearPicker: w, setHoverDate: E, selectQuarter: D, toggleYearPicker: O, handleYearSelect: k, handleYear: A } = hd(a, i);
		return t({ getSidebarProps: () => ({
			modelValue: S,
			year: v,
			selectQuarter: D,
			handleYearSelect: k,
			handleYear: A
		}) }), (t, r) => (j(), o(wu, {
			collapse: e.collapse,
			stretch: ""
		}, {
			default: q(({ instances: e, wrapClass: r }) => [(j(!0), c(n, null, I(e, (e) => (j(), c("div", {
				key: e,
				class: C(r)
			}, [l("div", {
				class: "dp-quarter-picker-wrap",
				style: T({ minHeight: `${U(p).modeHeight}px` })
			}, [
				t.$slots["top-extra"] ? L(t.$slots, "top-extra", {
					key: 0,
					value: U(S)
				}) : s("", !0),
				l("div", null, [f(Ou, {
					items: U(_)(e),
					instance: e,
					"show-year-picker": U(w)[e],
					year: U(v)(e),
					"is-disabled": (t) => U(y)(e, t),
					onHandleYear: (t) => U(A)(e, t),
					onYearSelect: (t) => U(k)(t, e),
					onToggleYearPicker: (t) => U(O)(e, t?.flow, t?.show)
				}, u({ _: 2 }, [I(U(g), (e, n) => ({
					name: e,
					fn: q((n) => [L(t.$slots, e, x({ ref_for: !0 }, n))])
				}))]), 1032, [
					"items",
					"instance",
					"show-year-picker",
					"year",
					"is-disabled",
					"onHandleYear",
					"onYearSelect",
					"onToggleYearPicker"
				])]),
				l("div", gd, [(j(!0), c(n, null, I(U(b)(e), (n, r) => (j(), c("div", { key: r }, [l("button", {
					type: "button",
					class: C(["dp--qr-btn", {
						"dp--qr-btn-active": n.active,
						"dp--qr-btn-between": n.isBetween,
						"dp--qr-btn-disabled": n.disabled,
						"dp--highlighted": n.highlighted
					}]),
					"data-dp-action-element": "0",
					"data-test-id": n.value,
					disabled: U(h)(n.disabled),
					onClick: (t) => U(D)(n.value, e, n.disabled),
					onMouseover: (e) => U(E)(n.value)
				}, [L(t.$slots, "quarter", {
					value: n.value,
					text: n.text
				}, () => [d(B(n.text), 1)])], 42, _d)]))), 128))])
			], 4)], 2))), 128))]),
			_: 3
		}, 8, ["collapse"]));
	}
}), yd = [
	"id",
	"tabindex",
	"role",
	"aria-label"
], bd = {
	key: 0,
	class: "dp--menu-load-container"
}, xd = {
	key: 1,
	class: "dp--menu-header"
}, Sd = ["data-dp-mobile"], Cd = {
	key: 0,
	class: "dp__sidebar_left"
}, wd = ["data-dp-mobile"], Td = [
	"data-test-id",
	"data-dp-mobile",
	"onClick",
	"onKeydown"
], Ed = { class: "dp__instance_calendar" }, Dd = {
	key: 2,
	class: "dp__sidebar_right"
}, Od = {
	key: 2,
	class: "dp__action_extra"
}, kd = /* @__PURE__ */ p({
	__name: "DatepickerMenu",
	props: {
		collapse: { type: Boolean },
		noOverlayFocus: { type: Boolean },
		getInputRect: { type: Function }
	},
	emits: [
		"close-picker",
		"select-date",
		"auto-apply",
		"time-update",
		"menu-blur"
	],
	setup(e, { expose: t, emit: r }) {
		let i = r, d = ne(), { state: f, rootProps: p, defaults: { textInput: m, inline: g, config: _, ui: v, ariaLabels: y }, setState: b } = $(), { isMobile: x } = Xl(), { handleEventPropagation: S, getElWithin: E, checkStopPropagation: D, checkKeyDown: k } = Jl();
		ml();
		let M = G("inner-menu"), N = G("dp-menu"), P = G("dyn-cmp"), R = F(0), V = F(!1), ee = F(!1), { flowStep: te, updateFlowStep: W, childMount: re, resetFlow: ie, handleFlow: K } = yl(P), J = (e) => {
			ee.value = !0, _.value.allowPreventDefault && e.preventDefault(), D(e, _.value, !0);
		};
		O(() => {
			V.value = !0, ae(), globalThis.addEventListener("resize", ae);
			let e = pe(N);
			e && !m.value.enabled && !g.value.enabled && b("menuFocused", !0), e && (e.addEventListener("pointerdown", J), e.addEventListener("mousedown", J)), document.addEventListener("mousedown", Oe);
		}), A(() => {
			globalThis.removeEventListener("resize", ae), document.removeEventListener("mousedown", Oe);
			let e = pe(N);
			e && (e.removeEventListener("pointerdown", J), e.removeEventListener("mousedown", J));
		});
		let ae = () => {
			let e = pe(M);
			e && (R.value = e.getBoundingClientRect().width);
		}, se = a(() => p.monthPicker ? Mu : p.yearPicker ? Pu : p.timePicker ? Xu : p.quarterPicker ? vd : md), ce = () => {
			let e = pe(N);
			e && e.focus({ preventScroll: !0 });
		}, le = a(() => P.value?.getSidebarProps() || {}), ue = au(d, nu.ActionRow), de = au(d, nu.PassTrough), fe = a(() => ({
			dp__menu_disabled: p.disabled,
			dp__menu_readonly: p.readonly,
			"dp-menu-loading": p.loading
		})), me = a(() => ({
			dp__menu: !0,
			dp__menu_index: !g.value.enabled,
			dp__relative: g.value.enabled,
			...v.value.menu
		})), he = (e) => {
			D(e, _.value, !0);
		}, ge = (e) => {
			_.value.escClose && (i("close-picker"), S(e, _.value));
		}, _e = (e) => {
			p.arrowNavigation || (e === ul.left || e === ul.up ? xe("handleArrow", ul.left, 0, e === ul.up) : xe("handleArrow", ul.right, 0, e === ul.down));
		}, ve = (e) => {
			b("shiftKeyInMenu", e.shiftKey), !p.hideMonthYearSelect && e.code === dl.tab && e.target.classList.contains("dp__menu") && f.shiftKeyInMenu && (e.preventDefault(), D(e, _.value, !0), i("close-picker"));
		}, ye = (e) => {
			P.value?.toggleTimePicker(!1, !1), P.value?.toggleMonthPicker(!1, !1, e), P.value?.toggleYearPicker(!1, !1, e);
		}, be = (e, t = 0) => e === "month" ? P.value?.toggleMonthPicker(!1, !0, t) : e === "year" ? P.value?.toggleYearPicker(!1, !0, t) : e === "time" ? P.value?.toggleTimePicker(!0, !1) : ye(t), xe = (e, ...t) => {
			P.value?.[e] && P.value?.[e](...t);
		}, Se = () => {
			xe("selectCurrentDate");
		}, Ce = (e) => {
			xe("presetDate", H(e));
		}, we = () => {
			xe("clearHoverDate");
		}, Te = (e, t) => {
			xe("updateMonthYear", e, t);
		}, Ee = (e, t) => {
			e.preventDefault(), _e(t);
		}, De = (e) => {
			if (ve(e), e.key === dl.home || e.key === dl.end) return xe("selectWeekDate", e.key === dl.home, e.target.getAttribute("id"));
			switch ((e.key === dl.pageUp || e.key === dl.pageDown) && (e.shiftKey ? (xe("changeYear", e.key === dl.pageUp), E(N.value, "overlay-year")?.focus()) : (xe("changeMonth", e.key === dl.pageUp), E(N.value, e.key === dl.pageUp ? "action-prev" : "action-next")?.focus()), e.target.getAttribute("id") && N.value?.focus({ preventScroll: !0 })), e.key) {
				case dl.esc: return ge(e);
				case dl.arrowLeft: return Ee(e, ul.left);
				case dl.arrowRight: return Ee(e, ul.right);
				case dl.arrowUp: return Ee(e, ul.up);
				case dl.arrowDown: return Ee(e, ul.down);
				default: return;
			}
		}, Oe = (e) => {
			g.value.enabled && !g.value.input && !N.value?.contains(e.target) && ee.value && (ee.value = !1, i("menu-blur"));
		};
		return t({
			updateMonthYear: Te,
			switchView: be,
			onValueCleared: () => {
				P.value?.setStartTime?.();
			},
			handleFlow: K
		}), (t, r) => (j(), c("div", {
			id: U(p).menuId,
			ref: "dp-menu",
			tabindex: U(g).enabled ? void 0 : "0",
			role: U(g).enabled ? void 0 : "dialog",
			"aria-label": U(y)?.menu,
			class: C(me.value),
			onMouseleave: we,
			onClick: he,
			onKeydown: De
		}, [
			(U(p).disabled || U(p).readonly) && U(g).enabled || U(p).loading ? (j(), c("div", {
				key: 0,
				class: C(fe.value)
			}, [U(p).loading ? (j(), c("div", bd, [...r[5] ||= [l("span", { class: "dp--menu-loader" }, null, -1)]])) : s("", !0)], 2)) : s("", !0),
			t.$slots["menu-header"] ? (j(), c("div", xd, [L(t.$slots, "menu-header")])) : s("", !0),
			L(t.$slots, "arrow"),
			l("div", {
				ref: "inner-menu",
				class: C({
					dp__menu_content_wrapper: U(p).presetDates?.length || !!t.$slots["left-sidebar"] || !!t.$slots["right-sidebar"],
					"dp--menu-content-wrapper-collapsed": e.collapse && (U(p).presetDates?.length || !!t.$slots["left-sidebar"] || !!t.$slots["right-sidebar"])
				}),
				"data-dp-mobile": U(x),
				style: T({ "--dp-menu-width": `${R.value}px` })
			}, [
				t.$slots["left-sidebar"] ? (j(), c("div", Cd, [L(t.$slots, "left-sidebar", w(h(le.value)))])) : s("", !0),
				U(p).presetDates.length ? (j(), c("div", {
					key: 1,
					class: C({
						"dp--preset-dates-collapsed": e.collapse,
						"dp--preset-dates": !0
					}),
					"data-dp-mobile": U(x)
				}, [(j(!0), c(n, null, I(U(p).presetDates, (r, i) => (j(), c(n, { key: i }, [r.slot ? L(t.$slots, r.slot, {
					key: 0,
					presetDate: Ce,
					label: r.label,
					value: r.value
				}) : (j(), c("button", {
					key: 1,
					type: "button",
					style: T(r.style || {}),
					class: C(["dp__btn dp--preset-range", { "dp--preset-range-collapsed": e.collapse }]),
					"data-test-id": r.testId ?? void 0,
					"data-dp-mobile": U(x),
					onClick: oe((e) => Ce(r.value), ["prevent"]),
					onKeydown: (e) => U(k)(e, () => Ce(r.value), !0)
				}, B(r.label), 47, Td))], 64))), 128))], 10, wd)) : s("", !0),
				l("div", Ed, [(j(), o(z(se.value), {
					ref: "dyn-cmp",
					"flow-step": U(te),
					collapse: e.collapse,
					"no-overlay-focus": e.noOverlayFocus,
					"menu-wrap-ref": N.value,
					onMount: U(re),
					onUpdateFlowStep: U(W),
					onResetFlow: U(ie),
					onFocusMenu: ce,
					onSelectDate: r[0] ||= (e) => t.$emit("select-date"),
					onAutoApply: r[1] ||= (e) => t.$emit("auto-apply", e),
					onTimeUpdate: r[2] ||= (e) => t.$emit("time-update")
				}, u({ _: 2 }, [I(U(de), (e, n) => ({
					name: e,
					fn: q((n) => [L(t.$slots, e, w(h({ ...n })))])
				}))]), 1064, [
					"flow-step",
					"collapse",
					"no-overlay-focus",
					"menu-wrap-ref",
					"onMount",
					"onUpdateFlowStep",
					"onResetFlow"
				]))]),
				t.$slots["right-sidebar"] ? (j(), c("div", Dd, [L(t.$slots, "right-sidebar", w(h(le.value)))])) : s("", !0)
			], 14, Sd),
			t.$slots["action-extra"] ? (j(), c("div", Od, [t.$slots["action-extra"] ? L(t.$slots, "action-extra", {
				key: 0,
				selectCurrentDate: Se
			}) : s("", !0)])) : s("", !0),
			!U(p).autoApply || U(_).keepActionRow ? (j(), o(gu, {
				key: 3,
				"menu-mount": V.value,
				"calendar-width": R.value,
				onClosePicker: r[3] ||= (e) => t.$emit("close-picker"),
				onSelectDate: r[4] ||= (e) => t.$emit("select-date"),
				onSelectNow: Se
			}, u({ _: 2 }, [I(U(ue), (e, n) => ({
				name: e,
				fn: q((n) => [L(t.$slots, e, w(h(n)))])
			}))]), 1032, ["menu-mount", "calendar-width"])) : s("", !0)
		], 42, yd));
	}
}), Ad = ["data-dp-mobile"], jd = /* @__PURE__ */ p({
	__name: "VueDatePicker",
	setup(e, { expose: t }) {
		let { rootEmit: n, setState: d, inputValue: p, modelValue: m, rootProps: g, defaults: { inline: _, config: v, textInput: y, range: b, multiDates: x, teleport: E, floatingConfig: D } } = $(), { validateDate: k, isValidTime: M } = vl(), { menuTransition: N, showTransition: P } = gl(), { isMobile: R } = Xl(), { findNextFocusableElement: z, getNumVal: B } = Jl(), V = ne(), H = F(!1), te = F(_.value.enabled || g.centered), W = ee(g, "modelValue"), re = ee(g, "timezone"), ie = G("dp-menu-wrap"), J = G("dp-menu"), ae = G("input-cmp"), oe = G("picker-wrapper"), se = G("menu-arrow"), ce = F(!1), le = F(!1), ue = F(!1), de = F(!0), { floatingStyles: pe, middlewareData: me, placement: he, y: ge } = da(ae, ie, {
			strategy: D.value.strategy,
			placement: D.value.placement,
			middleware: ((e) => (D.value.arrow && e.push(ca({ element: D.value.arrow === !0 ? se : D.value.arrow })), D.value.flip && e.push(Zi(typeof D.value.flip == "object" ? D.value.flip : {})), D.value.shift && e.push(Xi(typeof D.value.shift == "object" ? D.value.shift : {})), e))([Yi(D.value.offset)]),
			whileElementsMounted: Ji
		});
		O(() => {
			ye(g.modelValue), S().then(() => {
				_.value.enabled || globalThis.addEventListener("resize", Oe);
			}), _.value.enabled && (H.value = !0), globalThis.addEventListener("keyup", ke), globalThis.addEventListener("keydown", Ae);
		}), A(() => {
			_.value.enabled || globalThis.removeEventListener("resize", Oe), globalThis.removeEventListener("keyup", ke), globalThis.removeEventListener("keydown", Ae);
		});
		let _e = ou(V, g.presetDates), ve = au(V, nu.Input);
		K([W, re], () => {
			ye(W.value);
		}, { deep: !0 }), K([he, ge], () => {
			!_.value.enabled && !g.centered && de.value && (te.value = !1, S().then(() => {
				de.value = !1, te.value = !0;
			}));
		});
		let { parseExternalModelValue: ye, emitModelValue: be, formatInputValue: xe, checkBeforeEmit: Se } = hl(), Ce = a(() => ({
			dp__main: !0,
			dp__theme_dark: g.dark,
			dp__theme_light: !g.dark,
			dp__flex_display: _.value.enabled,
			"dp--flex-display-collapsed": ue.value,
			dp__flex_display_with_input: _.value.input
		})), we = a(() => g.dark ? "dp__theme_dark" : "dp__theme_light"), Te = a(() => _.value.enabled && (g.timePicker || g.monthPicker || g.yearPicker || g.quarterPicker)), Ee = () => ae.value?.$el?.getBoundingClientRect() ?? {
			width: 0,
			left: 0,
			right: 0
		}, De = () => {
			H.value && v.value.closeOnScroll && ze();
		}, Oe = () => {
			let e = J.value?.$el.getBoundingClientRect().width ?? 0;
			ue.value = document.body.offsetWidth <= e;
		}, ke = (e) => {
			e.key === "Tab" && !_.value.enabled && !g.teleport && v.value.tabOutClosesMenu && (oe.value.contains(document.activeElement) || ze()), le.value = e.shiftKey;
		}, Ae = (e) => {
			le.value = e.shiftKey;
		}, je = () => {
			!g.disabled && !g.readonly && (de.value = !0, H.value = !0, H.value && n("open"), H.value || Re(), ye(g.modelValue));
		}, Me = () => {
			p.value = "", Re(), J.value?.onValueCleared(), ae.value?.setParsedDate(null), n("update:model-value", null), n("cleared"), v.value.closeOnClearValue && ze();
		}, Ne = () => {
			let e = m.value;
			return !e || !Array.isArray(e) && k(e) ? !0 : Array.isArray(e) ? x.value.enabled || e.length === 2 && k(e[0]) && k(e[1]) ? !0 : b.value.partialRange && !g.timePicker ? k(e[0]) : !1 : !1;
		}, Pe = () => {
			Se() && Ne() ? (be(), ze()) : n("invalid-select");
		}, Fe = (e) => {
			Ie(), be(), v.value.closeOnAutoApply && !e && ze();
		}, Ie = () => {
			ae.value && y.value.enabled && ae.value.setParsedDate(m.value);
		}, Le = (e = !1) => {
			g.autoApply && M(m.value) && Ne() && (b.value.enabled && Array.isArray(m.value) ? (b.value.partialRange || m.value.length === 2) && Fe(e) : Fe(e));
		}, Re = () => {
			y.value.enabled || (m.value = null);
		}, ze = (e = !1) => {
			de.value = !0, e && m.value && v.value.setDateOnMenuClose && Pe(), _.value.enabled || (H.value && (H.value = !1, d("menuFocused", !1), d("shiftKeyInMenu", !1), n("closed"), p.value && ye(W.value)), Re(), n("blur"));
		}, Be = (e, t, r = !1) => {
			if (!e) {
				m.value = null;
				return;
			}
			let i = Array.isArray(e) ? e.every((e) => k(e)) : k(e), a = M(e);
			i && a ? (d("isTextInputDate", !0), m.value = e, t ? (ce.value = r, Pe(), n("text-submit")) : g.autoApply && Le(!0), S().then(() => {
				d("isTextInputDate", !1);
			})) : n("invalid-date", e);
		}, Ve = () => {
			g.autoApply && M(m.value) && be(), Ie();
		}, He = () => H.value ? ze() : je(), Ue = (e) => {
			m.value = e;
		}, We = () => {
			y.value.enabled && (d("isInputFocused", !0), xe()), n("focus");
		}, Ge = () => {
			y.value.enabled && (d("isInputFocused", !1), ye(g.modelValue), ce.value && z(oe.value, le.value)?.focus()), n("blur");
		}, Ke = (e, t) => {
			J.value && J.value.updateMonthYear(t ?? 0, {
				month: B(e.month),
				year: B(e.year)
			});
		}, qe = (e) => {
			ye(e ?? g.modelValue);
		}, Je = (e, t) => {
			J.value?.switchView(e, t);
		}, Ye = (e, t) => {
			if (H.value) return v.value.onClickOutside ? v.value.onClickOutside(e, t) : ze(!0);
		};
		return fe(ie, (e) => Ye(Ne, e), { ignore: [ae] }), t({
			closeMenu: ze,
			selectDate: Pe,
			clearValue: Me,
			openMenu: je,
			onScroll: De,
			formatInputValue: xe,
			updateInternalModelValue: Ue,
			setMonthYear: Ke,
			parseModel: qe,
			switchView: Je,
			toggleMenu: He,
			handleFlow: (e = 0) => {
				J.value?.handleFlow(e);
			},
			getDpWrapMenuRef: () => ie,
			dpMenuRef: () => J,
			dpWrapMenuRef: () => ie,
			inputRef: () => ae
		}), (e, t) => (j(), c("div", {
			ref: "picker-wrapper",
			class: C(Ce.value),
			"data-datepicker-instance": "",
			"data-dp-mobile": U(R)
		}, [f(du, {
			ref: "input-cmp",
			"is-menu-open": H.value,
			onClear: Me,
			onOpen: je,
			onSetInputDate: Be,
			onSetEmptyDate: U(be),
			onSelectDate: Pe,
			onToggle: He,
			onClose: ze,
			onFocus: We,
			onBlur: Ge,
			onRealBlur: t[0] ||= (e) => U(d)("isInputFocused", !1)
		}, u({ _: 2 }, [I(U(ve), (t, n) => ({
			name: t,
			fn: q((n) => [L(e.$slots, t, w(h(n)))])
		}))]), 1032, ["is-menu-open", "onSetEmptyDate"]), f(r, {
			to: U(E),
			disabled: !U(E)
		}, {
			default: q(() => [l("div", {
				ref: "dp-menu-wrap",
				class: C({
					"dp--menu-wrapper": !U(_).enabled,
					dp__outer_menu_wrap: !0,
					"dp--centered": U(g).centered
				}),
				style: T(!U(_).enabled && !U(g).centered ? U(pe) : void 0)
			}, [f(i, {
				name: U(N)(U(he).startsWith("top")),
				css: U(P) && !U(_).enabled && !U(g).centered && te.value
			}, {
				default: q(() => [H.value && te.value ? (j(), o(kd, {
					key: 0,
					ref: "dp-menu",
					class: C({ [we.value]: !0 }),
					"no-overlay-focus": Te.value,
					collapse: ue.value,
					"get-input-rect": Ee,
					onClosePicker: ze,
					onSelectDate: Pe,
					onAutoApply: Le,
					onTimeUpdate: Ve,
					onMenuBlur: t[1] ||= (e) => U(n)("blur")
				}, u({ _: 2 }, [I(U(_e), (t, n) => ({
					name: t,
					fn: q((n) => [L(e.$slots, t, w(h({ ...n })))])
				})), !U(_).enabled && !U(g).centered && U(D).arrow === !0 ? {
					name: "arrow",
					fn: q(() => [l("div", {
						ref: "menu-arrow",
						class: C({
							dp__arrow_top: U(he) === "bottom",
							dp__arrow_bottom: U(he) === "top"
						}),
						style: T({
							left: U(me).arrow?.x == null ? "" : `${U(me).arrow.x}px`,
							top: U(me).arrow?.y == null ? "" : `${U(me).arrow.y}px`
						})
					}, null, 6)]),
					key: "0"
				} : void 0]), 1032, [
					"class",
					"no-overlay-focus",
					"collapse"
				])) : s("", !0)]),
				_: 3
			}, 8, ["name", "css"])], 6)]),
			_: 3
		}, 8, ["to", "disabled"])], 10, Ad));
	}
}), Md = /* @__PURE__ */ p({
	__name: "VueDatePickerRoot",
	props: /* @__PURE__ */ y({
		multiCalendars: { type: [
			Boolean,
			Number,
			String,
			Object
		] },
		modelValue: {},
		modelType: {},
		dark: { type: Boolean },
		transitions: { type: [Boolean, Object] },
		ariaLabels: {},
		hideNavigation: {},
		timezone: {},
		vertical: { type: Boolean },
		hideMonthYearSelect: { type: Boolean },
		disableYearSelect: { type: Boolean },
		yearRange: {},
		autoApply: { type: Boolean },
		disabledDates: { type: [Array, Function] },
		startDate: {},
		hideOffsetDates: { type: Boolean },
		noToday: { type: Boolean },
		allowedDates: {},
		markers: {},
		presetDates: {},
		flow: {},
		preventMinMaxNavigation: { type: Boolean },
		reverseYears: { type: Boolean },
		weekPicker: { type: Boolean },
		filters: {},
		arrowNavigation: { type: Boolean },
		highlight: { type: [Function, Object] },
		teleport: { type: [String, Boolean] },
		centered: { type: Boolean },
		locale: {},
		weekStart: {},
		weekNumbers: { type: [Boolean, Object] },
		dayNames: { type: [Function, Array] },
		monthPicker: { type: Boolean },
		yearPicker: { type: Boolean },
		modelAuto: { type: Boolean },
		formats: {},
		multiDates: { type: [Boolean, Object] },
		minDate: {},
		maxDate: {},
		minTime: {},
		maxTime: {},
		inputAttrs: {},
		timeConfig: {},
		placeholder: {},
		timePicker: { type: Boolean },
		range: { type: [Boolean, Object] },
		menuId: {},
		disabled: { type: Boolean },
		readonly: { type: Boolean },
		inline: { type: [Boolean, Object] },
		textInput: { type: [Boolean, Object] },
		sixWeeks: { type: [Boolean, String] },
		actionRow: {},
		focusStartDate: { type: Boolean },
		disabledTimes: { type: [Function, Array] },
		calendar: { type: Function },
		config: {},
		quarterPicker: { type: Boolean },
		yearFirst: { type: Boolean },
		loading: { type: Boolean },
		ui: {},
		floating: {}
	}, Wl),
	emits: [
		"update:model-value",
		"internal-model-change",
		"text-submit",
		"text-input",
		"open",
		"closed",
		"focus",
		"blur",
		"cleared",
		"flow-step",
		"update-month-year",
		"invalid-select",
		"invalid-fixed-range",
		"invalid-date",
		"tooltip-open",
		"tooltip-close",
		"am-pm-change",
		"range-start",
		"range-end",
		"date-click",
		"overlay-toggle",
		"invalid"
	],
	setup(e, { expose: t, emit: n }) {
		let r = n, i = e;
		al(i, r);
		let a = ou(ne(), i.presetDates);
		return t($l(G("date-picker"))), (e, t) => (j(), o(jd, { ref: "date-picker" }, u({ _: 2 }, [I(U(a), (t, n) => ({
			name: t,
			fn: q((n) => [L(e.$slots, t, w(h(n)))])
		}))]), 1536));
	}
}), Nd = ge("darkMode", !0), Pd = () => {
	typeof window > "u" || (Nd.value ? document.documentElement.classList.add("dark") : document.documentElement.classList.remove("dark"));
};
function Fd() {
	Pd();
}
function Id() {
	return {
		isDarkMode: Nd,
		toggleTheme: () => {
			Nd.value = !Nd.value, Pd();
		},
		applyTheme: Pd
	};
}
//#endregion
//#region node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/locale/es/_lib/formatDistance.js
var Ld = {
	lessThanXSeconds: {
		one: "menos de un segundo",
		other: "menos de {{count}} segundos"
	},
	xSeconds: {
		one: "1 segundo",
		other: "{{count}} segundos"
	},
	halfAMinute: "medio minuto",
	lessThanXMinutes: {
		one: "menos de un minuto",
		other: "menos de {{count}} minutos"
	},
	xMinutes: {
		one: "1 minuto",
		other: "{{count}} minutos"
	},
	aboutXHours: {
		one: "alrededor de 1 hora",
		other: "alrededor de {{count}} horas"
	},
	xHours: {
		one: "1 hora",
		other: "{{count}} horas"
	},
	xDays: {
		one: "1 día",
		other: "{{count}} días"
	},
	aboutXWeeks: {
		one: "alrededor de 1 semana",
		other: "alrededor de {{count}} semanas"
	},
	xWeeks: {
		one: "1 semana",
		other: "{{count}} semanas"
	},
	aboutXMonths: {
		one: "alrededor de 1 mes",
		other: "alrededor de {{count}} meses"
	},
	xMonths: {
		one: "1 mes",
		other: "{{count}} meses"
	},
	aboutXYears: {
		one: "alrededor de 1 año",
		other: "alrededor de {{count}} años"
	},
	xYears: {
		one: "1 año",
		other: "{{count}} años"
	},
	overXYears: {
		one: "más de 1 año",
		other: "más de {{count}} años"
	},
	almostXYears: {
		one: "casi 1 año",
		other: "casi {{count}} años"
	}
}, Rd = (e, t, n) => {
	let r, i = Ld[e];
	return r = typeof i == "string" ? i : t === 1 ? i.one : i.other.replace("{{count}}", t.toString()), n?.addSuffix ? n.comparison && n.comparison > 0 ? "en " + r : "hace " + r : r;
}, zd = {
	date: eo({
		formats: {
			full: "EEEE, d 'de' MMMM 'de' y",
			long: "d 'de' MMMM 'de' y",
			medium: "d MMM y",
			short: "dd/MM/y"
		},
		defaultWidth: "full"
	}),
	time: eo({
		formats: {
			full: "HH:mm:ss zzzz",
			long: "HH:mm:ss z",
			medium: "HH:mm:ss",
			short: "HH:mm"
		},
		defaultWidth: "full"
	}),
	dateTime: eo({
		formats: {
			full: "{{date}} 'a las' {{time}}",
			long: "{{date}} 'a las' {{time}}",
			medium: "{{date}}, {{time}}",
			short: "{{date}}, {{time}}"
		},
		defaultWidth: "full"
	})
}, Bd = {
	lastWeek: "'el' eeee 'pasado a la' p",
	yesterday: "'ayer a la' p",
	today: "'hoy a la' p",
	tomorrow: "'mañana a la' p",
	nextWeek: "eeee 'a la' p",
	other: "P"
}, Vd = {
	lastWeek: "'el' eeee 'pasado a las' p",
	yesterday: "'ayer a las' p",
	today: "'hoy a las' p",
	tomorrow: "'mañana a las' p",
	nextWeek: "eeee 'a las' p",
	other: "P"
}, Hd = {
	code: "es",
	formatDistance: Rd,
	formatLong: zd,
	formatRelative: (e, t, n, r) => t.getHours() === 1 ? Bd[e] : Vd[e],
	localize: {
		ordinalNumber: (e, t) => Number(e) + "º",
		era: io({
			values: {
				narrow: ["AC", "DC"],
				abbreviated: ["AC", "DC"],
				wide: ["antes de cristo", "después de cristo"]
			},
			defaultWidth: "wide"
		}),
		quarter: io({
			values: {
				narrow: [
					"1",
					"2",
					"3",
					"4"
				],
				abbreviated: [
					"T1",
					"T2",
					"T3",
					"T4"
				],
				wide: [
					"1º trimestre",
					"2º trimestre",
					"3º trimestre",
					"4º trimestre"
				]
			},
			defaultWidth: "wide",
			argumentCallback: (e) => Number(e) - 1
		}),
		month: io({
			values: {
				narrow: [
					"e",
					"f",
					"m",
					"a",
					"m",
					"j",
					"j",
					"a",
					"s",
					"o",
					"n",
					"d"
				],
				abbreviated: [
					"ene",
					"feb",
					"mar",
					"abr",
					"may",
					"jun",
					"jul",
					"ago",
					"sep",
					"oct",
					"nov",
					"dic"
				],
				wide: [
					"enero",
					"febrero",
					"marzo",
					"abril",
					"mayo",
					"junio",
					"julio",
					"agosto",
					"septiembre",
					"octubre",
					"noviembre",
					"diciembre"
				]
			},
			defaultWidth: "wide"
		}),
		day: io({
			values: {
				narrow: [
					"d",
					"l",
					"m",
					"m",
					"j",
					"v",
					"s"
				],
				short: [
					"do",
					"lu",
					"ma",
					"mi",
					"ju",
					"vi",
					"sá"
				],
				abbreviated: [
					"dom",
					"lun",
					"mar",
					"mié",
					"jue",
					"vie",
					"sáb"
				],
				wide: [
					"domingo",
					"lunes",
					"martes",
					"miércoles",
					"jueves",
					"viernes",
					"sábado"
				]
			},
			defaultWidth: "wide"
		}),
		dayPeriod: io({
			values: {
				narrow: {
					am: "a",
					pm: "p",
					midnight: "mn",
					noon: "md",
					morning: "mañana",
					afternoon: "tarde",
					evening: "tarde",
					night: "noche"
				},
				abbreviated: {
					am: "AM",
					pm: "PM",
					midnight: "medianoche",
					noon: "mediodia",
					morning: "mañana",
					afternoon: "tarde",
					evening: "tarde",
					night: "noche"
				},
				wide: {
					am: "a.m.",
					pm: "p.m.",
					midnight: "medianoche",
					noon: "mediodia",
					morning: "mañana",
					afternoon: "tarde",
					evening: "tarde",
					night: "noche"
				}
			},
			defaultWidth: "wide",
			formattingValues: {
				narrow: {
					am: "a",
					pm: "p",
					midnight: "mn",
					noon: "md",
					morning: "de la mañana",
					afternoon: "de la tarde",
					evening: "de la tarde",
					night: "de la noche"
				},
				abbreviated: {
					am: "AM",
					pm: "PM",
					midnight: "medianoche",
					noon: "mediodia",
					morning: "de la mañana",
					afternoon: "de la tarde",
					evening: "de la tarde",
					night: "de la noche"
				},
				wide: {
					am: "a.m.",
					pm: "p.m.",
					midnight: "medianoche",
					noon: "mediodia",
					morning: "de la mañana",
					afternoon: "de la tarde",
					evening: "de la tarde",
					night: "de la noche"
				}
			},
			defaultFormattingWidth: "wide"
		})
	},
	match: {
		ordinalNumber: lo({
			matchPattern: /^(\d+)(º)?/i,
			parsePattern: /\d+/i,
			valueCallback: function(e) {
				return parseInt(e, 10);
			}
		}),
		era: oo({
			matchPatterns: {
				narrow: /^(ac|dc|a|d)/i,
				abbreviated: /^(a\.?\s?c\.?|a\.?\s?e\.?\s?c\.?|d\.?\s?c\.?|e\.?\s?c\.?)/i,
				wide: /^(antes de cristo|antes de la era com[uú]n|despu[eé]s de cristo|era com[uú]n)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: {
				any: [/^ac/i, /^dc/i],
				wide: [/^(antes de cristo|antes de la era com[uú]n)/i, /^(despu[eé]s de cristo|era com[uú]n)/i]
			},
			defaultParseWidth: "any"
		}),
		quarter: oo({
			matchPatterns: {
				narrow: /^[1234]/i,
				abbreviated: /^T[1234]/i,
				wide: /^[1234](º)? trimestre/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: { any: [
				/1/i,
				/2/i,
				/3/i,
				/4/i
			] },
			defaultParseWidth: "any",
			valueCallback: (e) => e + 1
		}),
		month: oo({
			matchPatterns: {
				narrow: /^[efmajsond]/i,
				abbreviated: /^(ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic)/i,
				wide: /^(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: {
				narrow: [
					/^e/i,
					/^f/i,
					/^m/i,
					/^a/i,
					/^m/i,
					/^j/i,
					/^j/i,
					/^a/i,
					/^s/i,
					/^o/i,
					/^n/i,
					/^d/i
				],
				any: [
					/^en/i,
					/^feb/i,
					/^mar/i,
					/^abr/i,
					/^may/i,
					/^jun/i,
					/^jul/i,
					/^ago/i,
					/^sep/i,
					/^oct/i,
					/^nov/i,
					/^dic/i
				]
			},
			defaultParseWidth: "any"
		}),
		day: oo({
			matchPatterns: {
				narrow: /^[dlmjvs]/i,
				short: /^(do|lu|ma|mi|ju|vi|s[áa])/i,
				abbreviated: /^(dom|lun|mar|mi[ée]|jue|vie|s[áa]b)/i,
				wide: /^(domingo|lunes|martes|mi[ée]rcoles|jueves|viernes|s[áa]bado)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: {
				narrow: [
					/^d/i,
					/^l/i,
					/^m/i,
					/^m/i,
					/^j/i,
					/^v/i,
					/^s/i
				],
				any: [
					/^do/i,
					/^lu/i,
					/^ma/i,
					/^mi/i,
					/^ju/i,
					/^vi/i,
					/^sa/i
				]
			},
			defaultParseWidth: "any"
		}),
		dayPeriod: oo({
			matchPatterns: {
				narrow: /^(a|p|mn|md|(de la|a las) (mañana|tarde|noche))/i,
				any: /^([ap]\.?\s?m\.?|medianoche|mediodia|(de la|a las) (mañana|tarde|noche))/i
			},
			defaultMatchWidth: "any",
			parsePatterns: { any: {
				am: /^a/i,
				pm: /^p/i,
				midnight: /^mn/i,
				noon: /^md/i,
				morning: /mañana/i,
				afternoon: /tarde/i,
				evening: /tarde/i,
				night: /noche/i
			} },
			defaultParseWidth: "any"
		})
	},
	options: {
		weekStartsOn: 1,
		firstWeekContainsDate: 1
	}
}, Ud = ["for"], Wd = {
	key: 1,
	class: "relative"
}, Gd = [
	"id",
	"value",
	"placeholder",
	"onInput",
	"onKeydown",
	"onBlur",
	"onFocus",
	"onKeypress",
	"onPaste",
	"disabled",
	"autocomplete"
], Kd = {
	key: 1,
	class: "space-y-1"
}, qd = [
	"id",
	"value",
	"onInput",
	"min",
	"max",
	"step",
	"disabled",
	"autocomplete"
], Jd = { class: "flex justify-between text-xs text-form-range-bound-text-light dark:text-form-range-bound-text-dark" }, Yd = { class: "font-medium text-form-range-value-text-light dark:text-form-range-value-text-dark" }, Xd = [
	"id",
	"value",
	"onInput",
	"type",
	"placeholder",
	"disabled",
	"autocomplete"
], Zd = [
	"id",
	"value",
	"onInput",
	"placeholder",
	"disabled",
	"autocomplete"
], Qd = {
	key: 4,
	class: "absolute inset-y-0 left-0 pl-3 flex items-center cursor-pointer transition-colors duration-200"
}, $d = {
	key: 5,
	class: "absolute inset-y-0 left-0 pl-3 flex items-center cursor-pointer transition-colors duration-200"
}, ef = {
	key: 6,
	class: "absolute inset-y-0 right-0 pr-3 flex items-center"
}, tf = {
	key: 7,
	class: "absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer transition-colors duration-200"
}, nf = {
	key: 2,
	class: "mt-1 text-xs text-form-supporting-text-light dark:text-form-supporting-text-dark"
}, rf = /* @__PURE__ */ p({
	__name: "FormInput",
	props: /*@__PURE__*/ b({
		label: {},
		id: {},
		name: {},
		type: { default: "text" },
		placeholder: { default: "" },
		leftIcon: {},
		rightIcon: {},
		rules: {},
		small: { type: Boolean },
		min: {},
		max: {},
		step: {},
		mask: {},
		help: {},
		url: {},
		searchBy: {},
		labelKey: {},
		valueKey: {},
		subtitleKey: {},
		disabled: { type: Boolean },
		loading: { type: Boolean },
		minDate: {},
		maxDate: {},
		autocomplete: { default: "off" },
		disabledDates: {}
	}, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = qn, n = a(() => {
			if (r.mask) return r.mask;
		}), r = e, i = W(e, "modelValue"), { isDarkMode: u } = Id(), d = F(""), p = F(null), m = a({
			get: () => r.type === "datetime" ? p.value : i.value,
			set: (e) => {
				if (r.type === "datetime") {
					let t = g(String(e || ""));
					t !== null && (i.value = t);
				} else i.value = e;
			}
		});
		function h(e) {
			if (!e) return null;
			try {
				let t = lc(e);
				return Ra(t) ? zo(t, "yyyy-MM-dd HH:mm") : null;
			} catch {
				return null;
			}
		}
		function g(e) {
			if (!e) return null;
			try {
				let t = lc(e.replace(" ", "T"));
				return Ra(t) ? t.toISOString() : null;
			} catch {
				return null;
			}
		}
		function _(e, t) {
			(r.type !== "datetime" || g(String(e || "")) !== null) && t.onChange(e);
		}
		function v(e, t) {
			let n = e.target;
			d.value = n.value;
			let r = Nn(n.value, y.value.config), a = Number.parseFloat(String(r)), o = Number.isFinite(a) ? Math.round(a * 100) : 0;
			i.value = o, t.onChange(o);
		}
		let y = a(() => ({ config: {
			prefix: "",
			suffix: "",
			thousands: ",",
			decimal: ".",
			precision: 2,
			masked: !1,
			allowBlank: !1,
			shouldRound: !0
		} }));
		K(() => i.value, (e) => {
			if (r.type === "money") {
				if (e == null || e === "") d.value = "";
				else if (typeof e == "number") d.value = (e / 100).toFixed(2);
				else {
					let t = parseFloat(String(e));
					isNaN(t) ? d.value = "" : d.value = (t / 100).toFixed(2);
				}
			} else if (r.type === "datetime") {
				let t = h(String(e || ""));
				p.value = t;
			}
		}, { immediate: !0 }), K(() => d.value, (e) => {
			if (r.type === "money") {
				if (!e || e === "") {
					i.value = 0;
					return;
				}
				let t = Nn(e, y.value.config), n = parseFloat(String(t));
				Number.isNaN(n) ? i.value = 0 : i.value = Math.round(n * 100);
			}
		}), K(() => p.value, (e) => {
			if (r.type === "datetime") {
				let t = g(e);
				t !== null && (i.value = t);
			}
		});
		let b = F(!1), S = a(() => r.type === "password"), w = a(() => r.type === "password" ? b.value ? "text" : "password" : r.type), T = a(() => r.type === "password" ? b.value ? Re : ze : null), E = () => {
			b.value = !b.value;
		};
		return (a, p) => {
			let h = on;
			return j(), c("div", null, [e.label && !e.small ? (j(), c("label", {
				key: 0,
				for: e.id,
				class: "block text-sm font-medium text-form-label-text-light dark:text-form-label-text-dark mb-2"
			}, B(e.label), 9, Ud)) : s("", !0), f(U(ue), {
				name: e.name,
				label: e.label?.toLowerCase(),
				rules: e.rules,
				"model-value": i.value
			}, {
				default: q(({ field: a, errorMessage: g }) => [l("div", null, [
					e.url && e.searchBy ? (j(), o(h, {
						key: 0,
						url: e.url,
						id: e.id,
						"search-by": e.searchBy,
						"label-key": e.labelKey,
						"value-key": e.valueKey,
						"subtitle-key": e.subtitleKey,
						placeholder: e.placeholder,
						"left-icon": e.leftIcon,
						modelValue: i.value,
						"onUpdate:modelValue": p[0] ||= (e) => i.value = e,
						disabled: e.disabled,
						onSelect: (e) => a.onChange(e.value)
					}, null, 8, [
						"url",
						"id",
						"search-by",
						"label-key",
						"value-key",
						"subtitle-key",
						"placeholder",
						"left-icon",
						"modelValue",
						"disabled",
						"onSelect"
					])) : (j(), c("div", Wd, [
						e.type === "date" || e.type === "datetime" || e.type === "time" ? (j(), o(U(Md), {
							key: 0,
							modelValue: m.value,
							"onUpdate:modelValue": [p[1] ||= (e) => m.value = e, (e) => _(e, a)],
							"min-date": e.minDate ?? void 0,
							"max-date": e.maxDate ?? void 0,
							"disabled-dates": e.disabledDates,
							id: e.id,
							locale: U(Hd),
							"time-picker": e.type === "time",
							"model-type": e.type === "time" ? "HH:mm" : e.type === "datetime" ? "yyyy-MM-dd HH:mm" : "yyyy-MM-dd",
							"time-config": e.type === "date" ? { enableTimePicker: !1 } : { enableTimePicker: !0 },
							dark: U(u),
							"text-input": "",
							teleport: !1,
							floating: { strategy: "fixed" },
							autocomplete: e.autocomplete
						}, {
							"dp-input": q((t) => [l("input", {
								id: e.id,
								value: t.value,
								placeholder: e.placeholder,
								onInput: t.onInput,
								onKeydown: [ae(t.onEnter, ["enter"]), ae(t.onTab, ["tab"])],
								onBlur: t.onBlur,
								onFocus: t.onFocus,
								onKeypress: t.onKeypress,
								onPaste: t.onPaste,
								class: C([
									"w-full bg-form-control-bg-light dark:bg-form-control-bg-dark text-form-control-text-light dark:text-form-control-text-dark placeholder-form-control-placeholder-text-light dark:placeholder-form-control-placeholder-text-dark border border-input-light dark:border-input-dark px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-form-control-border-focus-light dark:focus:border-form-control-border-focus-dark",
									e.leftIcon ? "pl-10" : "pl-4",
									e.rightIcon || S.value ? "pr-10" : "pr-4",
									g ? "border-danger-light dark:border-danger-dark" : "",
									e.small ? "h-10" : "h-11"
								]),
								disabled: e.disabled,
								autocomplete: e.autocomplete
							}, null, 42, Gd)]),
							_: 2
						}, 1032, [
							"modelValue",
							"min-date",
							"max-date",
							"disabled-dates",
							"id",
							"locale",
							"time-picker",
							"model-type",
							"time-config",
							"dark",
							"autocomplete",
							"onUpdate:modelValue"
						])) : e.type === "range" ? (j(), c("div", Kd, [l("input", x({ id: e.id }, a, {
							value: i.value,
							onInput: (e) => {
								a.onChange(e), i.value = Number(e.target.value);
							},
							type: "range",
							min: e.min,
							max: e.max,
							step: e.step,
							disabled: e.disabled,
							autocomplete: e.autocomplete,
							class: "w-full accent-primary-600"
						}), null, 16, qd), l("div", Jd, [
							l("span", null, B(e.min), 1),
							l("span", Yd, B(i.value), 1),
							l("span", null, B(e.max), 1)
						])])) : e.type === "money" ? J((j(), c("input", {
							key: 3,
							id: e.id,
							value: d.value,
							onInput: (e) => v(e, a),
							type: "text",
							placeholder: e.placeholder,
							disabled: e.disabled,
							autocomplete: e.autocomplete,
							class: C([
								"w-full bg-form-control-bg-light dark:bg-form-control-bg-dark text-form-control-text-light dark:text-form-control-text-dark placeholder-form-control-placeholder-text-light dark:placeholder-form-control-placeholder-text-dark border border-input-light dark:border-input-dark px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-form-control-border-focus-light dark:focus:border-form-control-border-focus-dark pl-10 disabled:cursor-not-allowed",
								e.rightIcon || S.value || e.type === "money" ? "pr-10" : "pr-4",
								g ? "border-danger-light dark:border-danger-dark" : "",
								e.small ? "h-10" : "h-11"
							])
						}, null, 42, Zd)), [[U(t), y.value.config]]) : J((j(), c("input", x({
							key: 2,
							id: e.id
						}, a, {
							value: i.value,
							onInput: (e) => {
								a.onChange(e), i.value = e.target.value;
							},
							type: w.value,
							placeholder: e.placeholder,
							disabled: e.disabled,
							autocomplete: e.autocomplete,
							class: [
								"w-full bg-form-control-bg-light dark:bg-form-control-bg-dark text-form-control-text-light dark:text-form-control-text-dark placeholder-form-control-placeholder-text-light dark:placeholder-form-control-placeholder-text-dark border border-input-light dark:border-input-dark px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-form-control-border-focus-light dark:focus:border-form-control-border-focus-dark disabled:cursor-not-allowed",
								e.leftIcon ? "pl-10" : "pl-4",
								e.rightIcon || S.value ? "pr-10" : "pr-4",
								g ? "border-danger-light dark:border-danger-dark" : "",
								e.small ? "h-10" : "h-11"
							]
						}), null, 16, Xd)), [[U(dr), n.value]]),
						e.type === "money" ? (j(), c("div", Qd, [(j(), o(z(U(Ie)), { class: C([e.small ? "h-4 w-4" : "h-5 w-5", "text-form-control-icon-text-light dark:text-form-control-icon-text-dark hover:text-form-control-icon-text-hover-light dark:hover:text-form-control-icon-text-hover-dark transition-colors duration-200"]) }, null, 8, ["class"]))])) : s("", !0),
						e.leftIcon ? (j(), c("div", $d, [(j(), o(z(e.leftIcon), { class: C([e.small ? "h-4 w-4" : "h-5 w-5", "text-form-control-icon-text-light dark:text-form-control-icon-text-dark hover:text-form-control-icon-text-hover-light dark:hover:text-form-control-icon-text-hover-dark transition-colors duration-200"]) }, null, 8, ["class"]))])) : s("", !0),
						r.loading ? (j(), c("div", ef, [f(U(Ve), { class: C([e.small ? "h-4 w-4" : "h-5 w-5", "text-form-control-icon-text-light dark:text-form-control-icon-text-dark animate-spin"]) }, null, 8, ["class"])])) : e.rightIcon && !S.value ? (j(), c("div", tf, [(j(), o(z(e.rightIcon), { class: C([e.small ? "h-4 w-4" : "h-5 w-5", "text-form-control-icon-text-light dark:text-form-control-icon-text-dark hover:text-form-control-icon-text-hover-light dark:hover:text-form-control-icon-text-hover-dark transition-colors duration-200"]) }, null, 8, ["class"]))])) : s("", !0),
						S.value ? (j(), c("button", {
							key: 8,
							type: "button",
							onClick: E,
							class: "absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer transition-colors duration-200"
						}, [(j(), o(z(T.value), { class: C([e.small ? "h-4 w-4" : "h-5 w-5", "text-form-control-icon-text-light dark:text-form-control-icon-text-dark hover:text-form-control-icon-text-hover-light dark:hover:text-form-control-icon-text-hover-dark transition-colors duration-200"]) }, null, 8, ["class"]))])) : s("", !0)
					])),
					f(U(le), {
						name: e.name,
						class: "mt-1 text-sm text-danger-600 dark:text-danger-400"
					}, null, 8, ["name"]),
					e.help ? (j(), c("p", nf, B(e.help), 1)) : s("", !0)
				])]),
				_: 1
			}, 8, [
				"name",
				"label",
				"rules",
				"model-value"
			])]);
		};
	}
}), af = { class: "flex justify-end space-x-3 pt-4" }, of = /* @__PURE__ */ p({
	__name: "ConfirmationModal",
	props: {
		open: { type: Boolean },
		loading: {
			type: Boolean,
			default: !1
		},
		title: { default: "Confirmar Acción" },
		subtitle: { default: "Esta acción no se puede deshacer. Escribe 'Confirmar' para continuar." }
	},
	emits: ["close", "confirm"],
	setup(t, { emit: n }) {
		let r = e.object({ confirmation: e.string().required("La confirmación es requerida").oneOf(["Confirmar"], "Debes escribir 'Confirmar' exactamente") }), i = n, a = N({ confirmation: "" }), s = () => {
			t.loading || (a.confirmation = "", i("close"));
		}, c = () => {
			i("confirm");
		};
		return K(() => t.open, (e) => {
			e || (a.confirmation = "");
		}), (e, n) => {
			let i = rf, u = $e, p = Rt;
			return j(), o(p, {
				open: t.open,
				title: t.title,
				subtitle: t.subtitle,
				onClose: s
			}, {
				default: q(() => [f(U(de), {
					onSubmit: c,
					class: "space-y-4",
					"initial-values": a,
					"validation-schema": U(r)
				}, {
					default: q(() => [l("div", null, [f(i, {
						modelValue: a.confirmation,
						"onUpdate:modelValue": n[0] ||= (e) => a.confirmation = e,
						id: "confirmation",
						name: "confirmation",
						label: "Confirmación",
						placeholder: "Escribe 'Confirmar'"
					}, null, 8, ["modelValue"])]), l("div", af, [f(u, {
						type: "button",
						variant: "outline",
						onClick: s,
						disabled: t.loading
					}, {
						default: q(() => [...n[1] ||= [d(" Cancelar ", -1)]]),
						_: 1
					}, 8, ["disabled"]), f(u, {
						type: "submit",
						variant: "danger",
						loading: t.loading,
						disabled: t.loading
					}, {
						default: q(() => [...n[2] ||= [d(" Confirmar ", -1)]]),
						_: 1
					}, 8, ["loading", "disabled"])])]),
					_: 1
				}, 8, ["initial-values", "validation-schema"])]),
				_: 1
			}, 8, [
				"open",
				"title",
				"subtitle"
			]);
		};
	}
}), sf = { class: "mt-4 text-sm text-table-footer-text-light dark:text-table-footer-text-dark tabular-nums" }, cf = /* @__PURE__ */ p({
	__name: "ResultCount",
	props: {
		internalPaginationServer: {},
		totalItems: {}
	},
	setup(e) {
		let t = e, n = a(() => t.internalPaginationServer.total);
		return (t, r) => (j(), c("div", sf, " Mostrando " + B(e.totalItems) + " de " + B(U(n)) + " resultados ", 1));
	}
}), lf = /* @__PURE__ */ p({
	__name: "DropdownItem",
	props: {
		label: {},
		icon: {},
		active: {
			type: Boolean,
			default: !1
		},
		to: {}
	},
	emits: ["click"],
	setup(e, { emit: t }) {
		let n = e, r = a(() => n.active ? "bg-dropdown-item-bg-active-light dark:bg-dropdown-item-bg-active-dark text-dropdown-item-text-active-light dark:text-dropdown-item-text-active-dark" : "text-dropdown-item-text-light dark:text-dropdown-item-text-dark"), i = t, u = () => {
			i("click", n.label);
		};
		return (t, n) => e.to ? (j(), o(U(se), {
			key: 0,
			to: e.to,
			class: C(["w-full text-left px-4 py-2 text-sm transition-colors duration-150 flex items-center space-x-2 hover:bg-dropdown-item-bg-hover-light dark:hover:bg-dropdown-item-bg-hover-dark hover:text-dropdown-item-text-hover-light dark:hover:text-dropdown-item-text-hover-dark", U(r)])
		}, {
			default: q(() => [e.icon ? (j(), o(z(e.icon), {
				key: 0,
				class: "w-4 h-4"
			})) : s("", !0), l("span", null, B(e.label), 1)]),
			_: 1
		}, 8, ["to", "class"])) : (j(), c("button", {
			key: 1,
			type: "button",
			onClick: u,
			class: C(["w-full text-left px-4 py-2 text-sm transition-colors duration-150 flex items-center space-x-2 cursor-pointer hover:bg-dropdown-item-bg-hover-light dark:hover:bg-dropdown-item-bg-hover-dark hover:text-dropdown-item-text-hover-light dark:hover:text-dropdown-item-text-hover-dark", U(r)])
		}, [e.icon ? (j(), o(z(e.icon), {
			key: 0,
			class: "w-4 h-4"
		})) : s("", !0), l("span", null, B(e.label), 1)], 2));
	}
}), uf = { class: "py-1" }, df = /* @__PURE__ */ p({
	__name: "Dropdown",
	props: /*@__PURE__*/ b({
		items: {},
		placeholder: { default: "Select an option" },
		triggerVariant: { default: "outline" },
		triggerSize: { default: "auto" },
		triggerSmall: {
			type: Boolean,
			default: !1
		},
		position: { default: "bottom-left" }
	}, {
		modelValue: {},
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = e, r = W(e, "modelValue"), i = F(!1), u = F(), p = a(() => t.items.find((e) => e.value === r.value)), m = a(() => `absolute w-48 max-h-60 bg-dropdown-panel-bg-light dark:bg-dropdown-panel-bg-dark backdrop-blur-sm border border-dropdown-panel-border-light dark:border-dropdown-panel-border-dark rounded-xl shadow-lg z-9999 ${{
			"bottom-left": "left-0 top-full mt-2",
			"bottom-right": "right-0 top-full mt-2",
			"top-left": "left-0 bottom-full mb-2",
			"top-right": "right-0 bottom-full mb-2"
		}[t.position]}`), h = () => {
			i.value = !i.value;
		}, g = () => {
			i.value = !1;
		}, _ = (e) => {
			r.value = e.value, g();
		}, v = (e) => {
			let t = e.target;
			u.value && !u.value.contains(t) && g();
		};
		return O(() => {
			document.addEventListener("click", v);
		}), A(() => {
			document.removeEventListener("click", v);
		}), (t, r) => {
			let a = $e, g = lf, v = zt;
			return j(), c("div", {
				class: "relative",
				ref_key: "dropdownRef",
				ref: u
			}, [f(a, {
				variant: e.triggerVariant,
				size: e.triggerSmall && e.triggerSize === "auto" ? "small" : e.triggerSize,
				icon: U(Ne),
				iconPosition: "right",
				iconClass: U(i) ? "rotate-180 transition-transform duration-200" : "transition-transform duration-200",
				onClick: h,
				class: C(["backdrop-blur-sm focus:ring-0", [
					"bg-dropdown-trigger-bg-light dark:bg-dropdown-trigger-bg-dark border-dropdown-trigger-border-light dark:border-dropdown-trigger-border-dark hover:bg-dropdown-trigger-bg-hover-light dark:hover:bg-dropdown-trigger-bg-hover-dark active:bg-dropdown-trigger-bg-active-light dark:active:bg-dropdown-trigger-bg-active-dark focus:border-hover-light dark:focus:border-hover-dark",
					e.triggerVariant === "outline" ? "text-dropdown-trigger-text-light dark:text-dropdown-trigger-text-dark" : "",
					e.triggerSmall ? "text-sm" : ""
				]])
			}, {
				default: q(() => [d(B(U(p)?.label || e.placeholder), 1)]),
				_: 1
			}, 8, [
				"variant",
				"size",
				"icon",
				"iconClass",
				"class"
			]), f(v, null, {
				default: q(() => [U(i) ? (j(), c("div", {
					key: 0,
					class: C(U(m))
				}, [l("div", uf, [(j(!0), c(n, null, I(e.items, (e) => (j(), o(g, {
					key: e.value,
					label: e.label,
					icon: e.icon,
					active: U(p)?.value === e.value,
					onClick: (t) => _(e)
				}, null, 8, [
					"label",
					"icon",
					"active",
					"onClick"
				]))), 128))])], 2)) : s("", !0)]),
				_: 1
			})], 512);
		};
	}
}), ff = { class: "@container" }, pf = { class: "flex items-center justify-between gap-4" }, mf = { class: "text-sm text-table-footer-text-light dark:text-table-footer-text-dark tabular-nums" }, hf = { class: "flex items-center space-x-2" }, gf = { class: "hidden items-center space-x-1 @xl:flex" }, _f = {
	key: 1,
	class: "px-2 text-table-footer-text-light dark:text-table-footer-text-dark"
}, vf = /* @__PURE__ */ p({
	__name: "TablePagination",
	props: { internalPaginationServer: {} },
	emits: ["page-change"],
	setup(e, { emit: t }) {
		let r = e, i = t, s = a(() => {
			let e = r.internalPaginationServer.last_page, t = r.internalPaginationServer.current_page, n = [];
			if (e <= 7) for (let t = 1; t <= e; t++) n.push(t);
			else {
				let r = Math.max(1, t - 2), i = Math.min(e, t + 2);
				r > 1 && (n.push(1), r > 2 && n.push(-1));
				for (let e = r; e <= i; e++) n.push(e);
				i < e && (i < e - 1 && n.push(-1), n.push(e));
			}
			return n;
		}), u = (e) => {
			e >= 1 && e <= r.internalPaginationServer.last_page && i("page-change", e);
		};
		return (t, r) => {
			let i = $e;
			return j(), c("div", ff, [l("div", pf, [l("div", mf, " Página " + B(e.internalPaginationServer.current_page) + " de " + B(e.internalPaginationServer.last_page), 1), l("div", hf, [
				f(i, {
					disabled: e.internalPaginationServer.current_page === 1,
					variant: "outline",
					size: "small",
					icon: U(Pe),
					"icon-class": "h-4 w-4",
					class: "size-10 p-0!",
					onClick: r[0] ||= (t) => u(e.internalPaginationServer.current_page - 1)
				}, null, 8, ["disabled", "icon"]),
				l("div", gf, [(j(!0), c(n, null, I(s.value, (t) => (j(), c(n, { key: t }, [t === -1 ? (j(), c("span", _f, "...")) : (j(), o(i, {
					key: 0,
					variant: t === e.internalPaginationServer.current_page ? "primary" : "outline",
					size: "small",
					class: "min-w-10 px-1! tabular-nums",
					onClick: (e) => u(t)
				}, {
					default: q(() => [d(B(t), 1)]),
					_: 2
				}, 1032, ["variant", "onClick"]))], 64))), 128))]),
				f(i, {
					disabled: e.internalPaginationServer.current_page === e.internalPaginationServer.last_page,
					variant: "outline",
					size: "small",
					icon: U(Fe),
					"icon-class": "h-4 w-4",
					class: "size-10 p-0!",
					onClick: r[1] ||= (t) => u(e.internalPaginationServer.current_page + 1)
				}, null, 8, ["disabled", "icon"])
			])])]);
		};
	}
}), yf = { class: "bg-table-header-bg-light dark:bg-table-header-bg-dark" }, bf = {
	key: 0,
	style: {
		width: "120px",
		"min-width": "120px",
		"max-width": "120px"
	},
	class: "px-6 py-3 text-left text-xs font-medium text-table-header-text-light dark:text-table-header-text-dark uppercase tracking-wider overflow-hidden text-ellipsis"
}, xf = /* @__PURE__ */ p({
	__name: "TableHeader",
	props: {
		columns: {},
		showActions: { type: Boolean },
		actionsLabel: {}
	},
	setup(e) {
		return (t, r) => (j(), c("thead", yf, [l("tr", null, [(j(!0), c(n, null, I(e.columns, (e) => (j(), c("th", {
			key: e.key,
			style: T({
				width: e.width ? typeof e.width == "number" ? `${e.width}px` : e.width : "auto",
				minWidth: e.width ? typeof e.width == "number" ? `${e.width}px` : e.width : "150px",
				maxWidth: e.width ? typeof e.width == "number" ? `${e.width}px` : e.width : "none"
			}),
			class: "px-6 py-3 text-left text-xs font-medium text-table-header-text-light dark:text-table-header-text-dark uppercase tracking-wider overflow-hidden text-ellipsis"
		}, B(e.label), 5))), 128)), e.showActions ? (j(), c("th", bf, B(e.actionsLabel || "Actions"), 1)) : s("", !0)])]));
	}
}), Sf = { class: "bg-table-body-bg-light dark:bg-table-body-bg-dark divide-y divide-default-light dark:divide-default-dark animate-pulse" }, Cf = {
	key: 0,
	style: {
		width: "120px",
		"min-width": "120px",
		"max-width": "120px"
	},
	class: "px-6 py-4 whitespace-nowrap text-sm text-table-body-text-light dark:text-table-body-text-dark overflow-hidden text-ellipsis"
}, wf = /* @__PURE__ */ p({
	__name: "TableSkeleton",
	props: {
		rows: { default: 10 },
		columns: {},
		showActions: { type: Boolean }
	},
	setup(e) {
		let t = () => {
			let e = [
				"50%",
				"65%",
				"75%",
				"85%",
				"95%",
				"100%"
			];
			return e[Math.floor(Math.random() * e.length)];
		};
		return (r, i) => (j(), c("tbody", Sf, [(j(!0), c(n, null, I(e.rows, (r) => (j(), c("tr", {
			key: r,
			class: "hover:bg-table-body-bg-hover-light dark:hover:bg-table-body-bg-hover-dark transition-colors duration-200"
		}, [(j(!0), c(n, null, I(e.columns, (e, n) => (j(), c("td", {
			key: n,
			class: "px-6 py-4 whitespace-nowrap text-sm text-table-body-text-light dark:text-table-body-text-dark overflow-hidden text-ellipsis"
		}, [l("div", {
			class: "h-4 bg-table-skeleton-placeholder-bg-light dark:bg-table-skeleton-placeholder-bg-dark rounded",
			style: T({ width: t() })
		}, null, 4)]))), 128)), e.showActions ? (j(), c("td", Cf, [...i[0] ||= [l("div", { class: "h-4 bg-table-skeleton-placeholder-bg-light dark:bg-table-skeleton-placeholder-bg-dark rounded w-16" }, null, -1)]])) : s("", !0)]))), 128))]));
	}
}), Tf = F(!1);
function Ef() {
	let e = _(Vt, void 0)?.().get, t = 0, n = F(!1), r = F(null), i = F([]), a = F({
		total: 0,
		per_page: 0,
		current_page: 1,
		from: 0,
		to: 0,
		last_page: 0
	});
	return {
		refreshData: Tf,
		isLoading: n,
		error: r,
		internalData: i,
		internalPaginationServer: a,
		fetchData: async (o, s, c, l, u) => {
			if (!o) return;
			if (!e) {
				r.value = "useTable: no request instance provided. Call app.provide(useRequestKey, useRequest) in the consuming app.";
				return;
			}
			let d = ++t;
			n.value = !0, r.value = null;
			try {
				let n = o + `${o.includes("?") ? "&" : "?"}page=${s}&per_page=${c}`;
				l && u && (typeof u == "string" ? n += `&filter[${u}]=${encodeURIComponent(l)}` : Array.isArray(u) && u.forEach((e) => {
					n += `&filter[${e}]=${encodeURIComponent(l)}`;
				}));
				let { data: r } = await e(n);
				if (d !== t) return;
				r.value && (i.value = r.value.data, a.value = r.value.pagination);
			} catch (e) {
				if (d !== t) return;
				r.value = e instanceof Error ? e.message : "Error fetching data", console.error("Error fetching table data:", e), i.value = [];
			} finally {
				d === t && (n.value = !1);
			}
		},
		refreshTable: () => {
			Tf.value = !0, setTimeout(() => {
				Tf.value = !1;
			}, 200);
		}
	};
}
//#endregion
//#region src/components/DataTable.vue?vue&type=script&setup=true&lang.ts
var Df = {
	key: 0,
	class: "mb-4 flex justify-between items-center gap-3"
}, Of = { class: "flex items-center relative" }, kf = { class: "relative w-full max-w-64" }, Af = {
	key: 0,
	"aria-hidden": "true",
	class: "pointer-events-none absolute right-3 top-1/2 transform -translate-y-1/2"
}, jf = {
	key: 1,
	class: "overflow-x-auto min-w-full"
}, Mf = {
	key: 1,
	class: "bg-table-body-bg-light dark:bg-table-body-bg-dark divide-y divide-default-light dark:divide-default-dark"
}, Nf = ["onClick"], Pf = { key: 1 }, Ff = { key: 2 }, If = {
	key: 0,
	style: {
		width: "120px",
		"min-width": "120px",
		"max-width": "120px"
	},
	class: "px-6 py-4 whitespace-nowrap text-sm text-table-body-text-light dark:text-table-body-text-dark"
}, Lf = {
	key: 2,
	class: "space-y-4"
}, Rf = {
	key: 0,
	class: "space-y-4"
}, zf = ["onClick"], Bf = { class: "space-y-3" }, Vf = { class: "text-xs font-medium text-table-card-label-text-light dark:text-table-card-label-text-dark uppercase tracking-wider w-1/3" }, Hf = { class: "text-sm text-table-body-text-light dark:text-table-body-text-dark w-2/3 text-right tabular-nums" }, Uf = { key: 1 }, Wf = { key: 2 }, Gf = {
	key: 0,
	class: "flex justify-between items-center pt-3 border-t border-default-light dark:border-default-dark"
}, Kf = { class: "text-xs font-medium text-table-card-label-text-light dark:text-table-card-label-text-dark uppercase tracking-wider" }, qf = { class: "flex space-x-2" }, Jf = {
	key: 3,
	class: "text-center py-12 text-danger-600 dark:text-danger-400"
}, Yf = { class: "text-lg" }, Xf = { class: "bg-table-footer-bg-light text-table-footer-text-light dark:bg-table-footer-bg-dark dark:text-table-footer-text-dark" }, Zf = /* @__PURE__ */ p({
	__name: "DataTable",
	props: {
		columns: {},
		data: {},
		url: {},
		showSearch: {
			type: Boolean,
			default: !0
		},
		searchPlaceholder: { default: "Buscar..." },
		actionsLabel: { default: "Actions" },
		searchBy: {}
	},
	emits: ["row-selected", "pagination-loaded"],
	setup(e, { emit: t }) {
		let r = t, { refreshData: i, isLoading: u, error: p, internalData: m, internalPaginationServer: h, fetchData: g } = Ef(), _ = F(""), y = F(""), b = F(!1), x, S = F("10"), w = F(1), E = [
			{
				label: "10",
				value: "10"
			},
			{
				label: "25",
				value: "25"
			},
			{
				label: "50",
				value: "50"
			}
		], D = e, k = ne(), M = a(() => !!k.actions), N = a(() => D.data !== void 0), P = a(() => D.data ?? m.value), R = a(() => N.value ? {
			...h.value,
			total: P.value.length
		} : h.value), z = F(!1), V = null, ee = () => {
			z.value = window.innerWidth < 640;
		};
		O(() => {
			ee(), V = new ResizeObserver(() => {
				ee();
			}), V.observe(document.body);
		}), A(() => {
			V &&= (V.disconnect(), null), x = void 0;
		});
		let H = (e) => {
			w.value = e;
		}, te = a(() => {
			let e = D.columns.reduce((e, t) => {
				if (t.width) {
					let n = typeof t.width == "number" ? t.width : parseInt(t.width.toString());
					return e + (isNaN(n) ? 0 : n);
				}
				return e;
			}, 0), t = D.columns.filter((e) => !e.width).length * 150, n = M.value ? 120 : 0;
			return e === 0 && !M.value ? "100%" : `max(${e + t + n}px, 100%)`;
		}), W = a(() => D.columns.some((e) => e.width)), G = async () => {
			if (!D.url || N.value) return;
			let e = g(D.url, w.value, S.value, y.value, D.searchBy);
			x = e, await e, x === e && (b.value = !1, w.value = h.value.current_page, r("pagination-loaded", h.value));
		};
		K(() => D.url, () => {
			D.url && !N.value && G();
		}, { immediate: !0 }), K([
			S,
			w,
			y
		], ([, , e], [, , t]) => {
			D.url && !N.value && (e !== t && (b.value = !0), G());
		}), K(() => N.value, (e) => {
			!e && D.url && G();
		}), ve(() => _.value, (e) => {
			!N.value && D.url && D.searchBy && (w.value = 1, y.value = e);
		}, { debounce: 500 }), K(() => i.value, (e) => {
			e && D.url && !N.value && G();
		});
		function re(e, t) {
			let n = t.key.toString().split("."), r = e;
			for (let e of n) if (r && typeof r == "object" && e in r) r = r[e];
			else return "";
			return r;
		}
		function ie(e) {
			r("row-selected", e);
		}
		return (t, r) => {
			let i = df, a = rf, m = $e, g = cf;
			return j(), c("div", null, [
				e.showSearch && !U(N) ? (j(), c("div", Df, [l("div", Of, [f(i, {
					modelValue: U(S),
					"onUpdate:modelValue": r[0] ||= (e) => v(S) ? S.value = e : null,
					items: E,
					"trigger-small": !0,
					class: "min-w-20"
				}, null, 8, ["modelValue"])]), l("div", kf, [f(a, {
					modelValue: U(_),
					"onUpdate:modelValue": r[1] ||= (e) => v(_) ? _.value = e : null,
					label: "",
					id: "table-search",
					name: "table-search",
					placeholder: e.searchPlaceholder,
					"left-icon": U(We),
					small: "",
					class: "[&_input]:pr-9"
				}, null, 8, [
					"modelValue",
					"placeholder",
					"left-icon"
				]), U(b) ? (j(), c("div", Af, [...r[2] ||= [l("div", { class: "animate-spin rounded-full h-4 w-4 border-b-2 border-primary-subtle-light dark:border-primary-subtle-dark" }, null, -1)]])) : s("", !0)])])) : s("", !0),
				U(z) ? (j(), c("div", Lf, [U(u) ? (j(), c("div", Rf, [(j(), c(n, null, I(5, (e) => l("div", {
					key: e,
					class: "bg-table-card-skeleton-bg-light dark:bg-table-card-skeleton-bg-dark rounded-lg p-4 animate-pulse"
				}, [...r[3] ||= [l("div", { class: "space-y-3" }, [
					l("div", { class: "h-4 bg-table-skeleton-placeholder-bg-light dark:bg-table-skeleton-placeholder-bg-dark rounded w-3/4" }),
					l("div", { class: "h-3 bg-table-skeleton-placeholder-bg-light dark:bg-table-skeleton-placeholder-bg-dark rounded w-1/2" }),
					l("div", { class: "h-3 bg-table-skeleton-placeholder-bg-light dark:bg-table-skeleton-placeholder-bg-dark rounded w-2/3" })
				], -1)]])), 64))])) : (j(!0), c(n, { key: 1 }, I(U(P), (r, i) => (j(), c("div", {
					key: i,
					class: "bg-table-body-bg-light dark:bg-table-body-bg-dark rounded-lg p-4 border border-default-light dark:border-default-dark cursor-pointer hover:bg-table-body-bg-hover-light dark:hover:bg-table-body-bg-hover-dark transition-colors duration-200",
					onClick: (e) => ie(r)
				}, [l("div", Bf, [(j(!0), c(n, null, I(D.columns, (e, n) => (j(), c("div", {
					key: e.key,
					class: C(["flex justify-between items-start", n < D.columns.length - 1 ? "pb-3 border-b border-default-light dark:border-default-dark" : ""])
				}, [l("span", Vf, B(e.label), 1), l("div", Hf, [e.slot ? L(t.$slots, e.slot, {
					row: r,
					value: re(r, e)
				}, void 0, void 0, 0) : e.format ? (j(), c("span", Uf, B(e.format(r)), 1)) : (j(), c("span", Wf, B(re(r, e)), 1))])], 2))), 128)), U(M) ? (j(), c("div", Gf, [l("span", Kf, B(e.actionsLabel || "Actions"), 1), l("div", qf, [L(t.$slots, "actions", { row: r })])])) : s("", !0)])], 8, zf))), 128))])) : (j(), c("div", jf, [l("table", {
					class: "min-w-full divide-y divide-default-light dark:divide-default-dark",
					style: T({
						width: U(te),
						tableLayout: U(W) ? "fixed" : "auto"
					})
				}, [f(xf, {
					columns: D.columns,
					"show-actions": U(M),
					"actions-label": e.actionsLabel
				}, null, 8, [
					"columns",
					"show-actions",
					"actions-label"
				]), U(u) ? (j(), o(wf, {
					key: 0,
					rows: 10,
					columns: D.columns,
					"show-actions": U(M)
				}, null, 8, ["columns", "show-actions"])) : (j(), c("tbody", Mf, [(j(!0), c(n, null, I(U(P), (e, r) => (j(), c("tr", {
					key: r,
					class: "hover:bg-table-body-bg-hover-light dark:hover:bg-table-body-bg-hover-dark transition-colors duration-200 cursor-pointer",
					onClick: (t) => ie(e)
				}, [(j(!0), c(n, null, I(D.columns, (n) => (j(), c("td", {
					key: n.key,
					style: T({
						width: n.width ? typeof n.width == "number" ? `${n.width}px` : n.width : "auto",
						minWidth: n.width ? typeof n.width == "number" ? `${n.width}px` : n.width : "150px",
						maxWidth: n.width ? typeof n.width == "number" ? `${n.width}px` : n.width : "none"
					}),
					class: "px-6 py-4 whitespace-nowrap text-sm text-table-body-text-light dark:text-table-body-text-dark overflow-hidden text-ellipsis tabular-nums"
				}, [n.slot ? L(t.$slots, n.slot, {
					row: e,
					value: re(e, n)
				}, void 0, void 0, 0) : n.format ? (j(), c("span", Pf, B(n.format(e)), 1)) : (j(), c("span", Ff, B(re(e, n)), 1))], 4))), 128)), U(M) ? (j(), c("td", If, [L(t.$slots, "actions", { row: e })])) : s("", !0)], 8, Nf))), 128))]))], 4)])),
				U(p) ? (j(), c("div", Jf, [l("p", Yf, B(U(p)), 1), f(m, {
					onClick: G,
					class: "mt-4",
					variant: "secondary",
					size: "small"
				}, {
					default: q(() => [...r[4] ||= [d(" Reintentar ", -1)]]),
					_: 1
				})])) : s("", !0),
				l("div", Xf, [f(g, {
					"internal-pagination-server": U(R),
					"total-items": U(P).length
				}, null, 8, ["internal-pagination-server", "total-items"]), U(N) ? s("", !0) : (j(), o(vf, {
					key: 0,
					"internal-pagination-server": U(h),
					onPageChange: H
				}, null, 8, ["internal-pagination-server"]))])
			]);
		};
	}
}), Qf = ["onClick"], $f = /* @__PURE__ */ p({
	__name: "DropdownMenu",
	props: {
		items: {},
		ariaLabel: { default: "Opciones" },
		position: { default: "bottom-right" },
		buttonVariant: { default: "outline" },
		icon: { default: () => Le }
	},
	emits: ["select"],
	setup(e, { emit: t }) {
		let i = t, a = F(!1), u = F(null), d = F(null), p = F({
			top: "0px",
			left: "0px"
		}), m = F(!1);
		fe(u, () => {
			a.value = !1;
		}, { ignore: [d] }), K(a, async (e) => {
			if (!e) {
				m.value = !1, g();
				return;
			}
			await S(), a.value && (h(), m.value = !0, window.addEventListener("resize", h), window.addEventListener("scroll", h, !0), window.addEventListener("keydown", _));
		}), A(g);
		function h() {
			let t = u.value?.querySelector("button"), n = d.value;
			if (!t || !n) return;
			let r = t.getBoundingClientRect(), i = n.getBoundingClientRect(), a = e.position === "bottom-right" ? r.right - i.width : r.left;
			a = Math.max(8, Math.min(a, window.innerWidth - i.width - 8));
			let o = r.bottom + 4, s = o + i.height <= window.innerHeight - 8, c = r.top - i.height - 4 >= 8;
			o = !s && c ? r.top - i.height - 4 : Math.max(8, Math.min(o, window.innerHeight - i.height - 8)), p.value = {
				top: `${o}px`,
				left: `${a}px`
			};
		}
		function g() {
			window.removeEventListener("resize", h), window.removeEventListener("scroll", h, !0), window.removeEventListener("keydown", _);
		}
		function _(e) {
			e.key !== "Escape" || !a.value || (a.value = !1, u.value?.querySelector("button")?.focus());
		}
		function v(e) {
			i("select", e), a.value = !1;
		}
		return (t, i) => {
			let h = tt, g = zt;
			return j(), c("div", {
				ref_key: "menuRef",
				ref: u,
				class: C(["relative", { "z-9999": a.value }])
			}, [f(h, {
				icon: e.icon,
				variant: e.buttonVariant,
				"aria-label": e.ariaLabel,
				onClick: i[0] ||= (e) => a.value = !a.value
			}, null, 8, [
				"icon",
				"variant",
				"aria-label"
			]), (j(), o(r, { to: "body" }, [f(g, null, {
				default: q(() => [a.value ? (j(), c("div", {
					key: 0,
					ref_key: "dropdownRef",
					ref: d,
					style: T({
						...p.value,
						visibility: m.value ? "visible" : "hidden"
					}),
					class: "fixed z-10000 max-h-[calc(100vh-1rem)] w-48 overflow-y-auto rounded-xl border border-default-light dark:border-default-dark bg-dropdown-menu-panel-bg-light py-1 shadow-lg dark:bg-dropdown-menu-panel-bg-dark"
				}, [(j(!0), c(n, null, I(e.items, (e) => (j(), c("button", {
					key: e.action,
					type: "button",
					class: C(["flex w-full cursor-pointer items-center space-x-2 px-4 py-2 text-left text-sm transition-colors duration-150 text-dropdown-item-text-light dark:text-dropdown-item-text-dark hover:bg-dropdown-item-bg-hover-light dark:hover:bg-dropdown-item-bg-hover-dark", {
						"text-danger-600 dark:text-danger-400": e.variant === "danger",
						"text-success-600 dark:text-success-400": e.variant === "success"
					}]),
					onClick: (t) => v(e)
				}, [e.icon ? (j(), o(z(e.icon), {
					key: 0,
					class: "h-4 w-4"
				})) : s("", !0), l("span", null, B(e.label), 1)], 10, Qf))), 128))], 4)) : s("", !0)]),
				_: 1
			})]))], 2);
		};
	}
}), ep = ["for"], tp = { class: "relative" }, np = [
	"id",
	"name",
	"onChange",
	"onBlur",
	"value"
], rp = {
	key: 0,
	value: "",
	class: "bg-form-select-placeholder-bg-light dark:bg-form-select-placeholder-bg-dark text-form-select-placeholder-text-light dark:text-form-select-placeholder-text-dark",
	disabled: ""
}, ip = ["value", "selected"], ap = { class: "absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none" }, op = {
	key: 0,
	class: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"
}, sp = /* @__PURE__ */ p({
	__name: "FormSelect",
	props: /*@__PURE__*/ b({
		label: {},
		id: {},
		name: {},
		placeholder: {},
		leftIcon: {},
		rules: {},
		small: { type: Boolean },
		options: {}
	}, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = e, { placeholder: r = "Selecciona una opción" } = t, i = W(e, "modelValue"), a = (e, n) => {
			let r = e.target, a = t.options.find((e) => String(e.value) === r.value), o = r.value === "" ? null : a ? a.value : r.value;
			i.value = o, n(o);
		};
		return (t, u) => (j(), c("div", null, [
			e.label && !e.small ? (j(), c("label", {
				key: 0,
				for: e.id,
				class: "block text-sm font-medium text-form-label-text-light dark:text-form-label-text-dark mb-2"
			}, B(e.label), 9, ep)) : s("", !0),
			f(U(ue), {
				name: e.name,
				rules: e.rules,
				modelValue: i.value,
				"onUpdate:modelValue": u[0] ||= (e) => i.value = e
			}, {
				default: q(({ field: t, value: i, errorMessage: u, handleChange: d }) => [l("div", tp, [
					l("select", {
						id: e.id,
						name: t.name,
						onChange: (e) => a(e, d),
						onBlur: t.onBlur,
						value: i,
						class: C([
							"w-full appearance-none bg-form-control-bg-light dark:bg-form-control-bg-dark text-form-control-text-light dark:text-form-control-text-dark placeholder-form-control-placeholder-text-light dark:placeholder-form-control-placeholder-text-dark border border-input-light dark:border-input-dark px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-form-control-border-focus-light dark:focus:border-form-control-border-focus-dark",
							e.leftIcon ? "pl-10" : "pl-4",
							"pr-10",
							u ? "border-danger-light dark:border-danger-dark" : "",
							e.small ? "h-10" : "h-11"
						])
					}, [U(r) ? (j(), c("option", rp, B(U(r)), 1)) : s("", !0), (j(!0), c(n, null, I(e.options, (e) => (j(), c("option", {
						key: e.value,
						value: e.value,
						selected: i != null && String(i) === String(e.value),
						class: "bg-form-control-bg-light dark:bg-form-control-bg-dark text-form-control-text-light dark:text-form-control-text-dark"
					}, B(e.label), 9, ip))), 128))], 42, np),
					l("div", ap, [f(U(Ne), { class: C([e.small ? "h-4 w-4" : "h-5 w-5", "text-form-control-icon-text-light dark:text-form-control-icon-text-dark"]) }, null, 8, ["class"])]),
					e.leftIcon ? (j(), c("div", op, [(j(), o(z(e.leftIcon), { class: C([e.small ? "h-4 w-4" : "h-5 w-5", "text-form-control-icon-text-light dark:text-form-control-icon-text-dark"]) }, null, 8, ["class"]))])) : s("", !0)
				])]),
				_: 1
			}, 8, [
				"name",
				"rules",
				"modelValue"
			]),
			f(U(le), {
				name: e.name,
				class: "mt-1 text-sm text-danger-600 dark:text-danger-400"
			}, null, 8, ["name"])
		]));
	}
}), cp = ["for"], lp = { class: "relative" }, up = [
	"id",
	"value",
	"onInput",
	"placeholder",
	"rows",
	"maxlength"
], dp = { class: "mt-1 flex items-start justify-between gap-2" }, fp = /* @__PURE__ */ p({
	__name: "FormTextarea",
	props: /*@__PURE__*/ b({
		label: {},
		id: {},
		name: {},
		placeholder: { default: "" },
		rules: {},
		small: { type: Boolean },
		rows: { default: 3 },
		maxLength: {}
	}, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = W(e, "modelValue"), n = a(() => (t.value ?? "").length);
		return (r, i) => (j(), c("div", null, [e.label && !e.small ? (j(), c("label", {
			key: 0,
			for: e.id,
			class: "block text-sm font-medium text-form-label-text-light dark:text-form-label-text-dark mb-2"
		}, B(e.label), 9, cp)) : s("", !0), f(U(ue), {
			name: e.name,
			rules: e.rules
		}, {
			default: q(({ field: r, errorMessage: i }) => [l("div", null, [l("div", lp, [l("textarea", x({ id: e.id }, r, {
				value: t.value,
				onInput: (e) => {
					r.onChange(e), t.value = e.target.value;
				},
				placeholder: e.placeholder,
				rows: e.rows,
				maxlength: e.maxLength,
				class: [
					"w-full bg-form-control-bg-light dark:bg-form-control-bg-dark text-form-control-text-light dark:text-form-control-text-dark placeholder-form-control-placeholder-text-light dark:placeholder-form-control-placeholder-text-dark border border-input-light dark:border-input-dark px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-form-control-border-focus-light dark:focus:border-form-control-border-focus-dark",
					i ? "border-danger-light dark:border-danger-dark" : "",
					e.small ? "py-2" : "py-2.5"
				]
			}), null, 16, up)]), l("div", dp, [f(U(le), {
				name: e.name,
				class: "text-sm text-danger-600 dark:text-danger-400"
			}, null, 8, ["name"]), e.maxLength ? (j(), c("span", {
				key: 0,
				class: C(["text-xs text-form-supporting-text-light dark:text-form-supporting-text-dark ml-auto shrink-0", n.value >= e.maxLength ? "text-danger-600 dark:text-danger-400" : ""])
			}, B(n.value) + " / " + B(e.maxLength), 3)) : s("", !0)])])]),
			_: 1
		}, 8, ["name", "rules"])]));
	}
}), pp = { class: "inline-flex items-center justify-center w-4 h-4 rounded-full bg-help-tooltip-trigger-bg-light dark:bg-help-tooltip-trigger-bg-dark text-help-tooltip-trigger-text-light dark:text-help-tooltip-trigger-text-dark text-[10px] font-bold cursor-help leading-none" }, mp = /* @__PURE__ */ p({
	__name: "HelpTooltip",
	props: {
		tooltip: {},
		icon: {}
	},
	setup(e) {
		let t = F(null), r = F(null), i = F(0), a = () => {
			if (!t.value || !r.value) return;
			let e = t.value.getBoundingClientRect(), n = e.left + e.width / 2, a = n + 96 - window.innerWidth + 8, o = -(n - 96 - 8);
			a > 0 ? i.value = -a : o > 0 ? i.value = o : i.value = 0;
		};
		return (s, u) => (j(), c("div", {
			ref_key: "triggerRef",
			ref: t,
			class: "relative group",
			onMouseenter: a
		}, [l("span", pp, [e.icon ? (j(), o(z(e.icon), {
			key: 0,
			class: "size-3",
			"aria-hidden": "true",
			focusable: "false"
		})) : (j(), c(n, { key: 1 }, [d("?")], 64))]), l("div", {
			ref_key: "tooltipRef",
			ref: r,
			class: "absolute bottom-full left-1/2 mb-2 px-3 py-2 text-xs text-help-tooltip-panel-text-light dark:text-help-tooltip-panel-text-dark bg-help-tooltip-panel-bg-light dark:bg-help-tooltip-panel-bg-dark rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 w-48 text-center z-50 pointer-events-none",
			style: T({ transform: `translateX(calc(-50% + ${U(i)}px))` })
		}, [d(B(e.tooltip) + " ", 1), u[0] ||= l("div", { class: "absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-help-tooltip-panel-bg-light dark:border-t-help-tooltip-panel-bg-dark" }, null, -1)], 4)], 544));
	}
}), hp = /* @__PURE__ */ p({
	__name: "IconButton",
	props: {
		icon: {},
		color: { default: "gray" },
		to: {},
		rounded: {
			type: Boolean,
			default: !1
		},
		outline: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let t = e, n = a(() => t.to !== void 0), r = a(() => n.value ? se : "button"), i = a(() => {
			let e = t.outline ? {
				gray: "border border-icon-button-gray-outline-border-light dark:border-icon-button-gray-outline-border-dark text-icon-button-gray-outline-text-light dark:text-icon-button-gray-outline-text-dark hover:bg-icon-button-gray-outline-bg-hover-light dark:hover:bg-icon-button-gray-outline-bg-hover-dark",
				primary: "border border-icon-button-primary-outline-border-light dark:border-icon-button-primary-outline-border-dark text-icon-button-primary-outline-text-light dark:text-icon-button-primary-outline-text-dark hover:bg-icon-button-primary-outline-bg-hover-light dark:hover:bg-icon-button-primary-outline-bg-hover-dark",
				secondary: "border border-icon-button-secondary-outline-border-light dark:border-icon-button-secondary-outline-border-dark text-icon-button-secondary-outline-text-light dark:text-icon-button-secondary-outline-text-dark hover:bg-icon-button-secondary-outline-bg-hover-light dark:hover:bg-icon-button-secondary-outline-bg-hover-dark",
				success: "border border-icon-button-success-outline-border-light dark:border-icon-button-success-outline-border-dark text-icon-button-success-outline-text-light dark:text-icon-button-success-outline-text-dark hover:bg-icon-button-success-outline-bg-hover-light dark:hover:bg-icon-button-success-outline-bg-hover-dark",
				green: "border border-icon-button-success-outline-border-light dark:border-icon-button-success-outline-border-dark text-icon-button-success-outline-text-light dark:text-icon-button-success-outline-text-dark hover:bg-icon-button-success-outline-bg-hover-light dark:hover:bg-icon-button-success-outline-bg-hover-dark",
				danger: "border border-icon-button-danger-outline-border-light dark:border-icon-button-danger-outline-border-dark text-icon-button-danger-outline-text-light dark:text-icon-button-danger-outline-text-dark hover:bg-icon-button-danger-outline-bg-hover-light dark:hover:bg-icon-button-danger-outline-bg-hover-dark",
				red: "border border-icon-button-danger-outline-border-light dark:border-icon-button-danger-outline-border-dark text-icon-button-danger-outline-text-light dark:text-icon-button-danger-outline-text-dark hover:bg-icon-button-danger-outline-bg-hover-light dark:hover:bg-icon-button-danger-outline-bg-hover-dark",
				warning: "border border-icon-button-warning-outline-border-light dark:border-icon-button-warning-outline-border-dark text-icon-button-warning-outline-text-light dark:text-icon-button-warning-outline-text-dark hover:bg-icon-button-warning-outline-bg-hover-light dark:hover:bg-icon-button-warning-outline-bg-hover-dark",
				yellow: "border border-icon-button-warning-outline-border-light dark:border-icon-button-warning-outline-border-dark text-icon-button-warning-outline-text-light dark:text-icon-button-warning-outline-text-dark hover:bg-icon-button-warning-outline-bg-hover-light dark:hover:bg-icon-button-warning-outline-bg-hover-dark",
				pink: "border border-icon-button-pink-outline-border-light dark:border-icon-button-pink-outline-border-dark text-icon-button-pink-outline-text-light dark:text-icon-button-pink-outline-text-dark hover:bg-icon-button-pink-outline-bg-hover-light dark:hover:bg-icon-button-pink-outline-bg-hover-dark"
			} : {
				gray: "bg-icon-button-gray-bg-light hover:bg-icon-button-gray-bg-hover-light dark:bg-icon-button-gray-bg-dark dark:hover:bg-icon-button-gray-bg-hover-dark text-icon-button-gray-text-light dark:text-icon-button-gray-text-dark",
				primary: "bg-icon-button-primary-bg-light hover:bg-icon-button-primary-bg-hover-light dark:bg-icon-button-primary-bg-dark dark:hover:bg-icon-button-primary-bg-hover-dark text-icon-button-primary-text-light dark:text-icon-button-primary-text-dark",
				secondary: "bg-icon-button-secondary-bg-light hover:bg-icon-button-secondary-bg-hover-light dark:bg-icon-button-secondary-bg-dark dark:hover:bg-icon-button-secondary-bg-hover-dark text-icon-button-secondary-text-light dark:text-icon-button-secondary-text-dark",
				success: "bg-icon-button-success-bg-light hover:bg-icon-button-success-bg-hover-light dark:bg-icon-button-success-bg-dark dark:hover:bg-icon-button-success-bg-hover-dark text-icon-button-success-text-light dark:text-icon-button-success-text-dark",
				green: "bg-icon-button-success-bg-light hover:bg-icon-button-success-bg-hover-light dark:bg-icon-button-success-bg-dark dark:hover:bg-icon-button-success-bg-hover-dark text-icon-button-success-text-light dark:text-icon-button-success-text-dark",
				danger: "bg-icon-button-danger-bg-light hover:bg-icon-button-danger-bg-hover-light dark:bg-icon-button-danger-bg-dark dark:hover:bg-icon-button-danger-bg-hover-dark text-icon-button-danger-text-light dark:text-icon-button-danger-text-dark",
				red: "bg-icon-button-danger-bg-light hover:bg-icon-button-danger-bg-hover-light dark:bg-icon-button-danger-bg-dark dark:hover:bg-icon-button-danger-bg-hover-dark text-icon-button-danger-text-light dark:text-icon-button-danger-text-dark",
				warning: "bg-icon-button-warning-bg-light hover:bg-icon-button-warning-bg-hover-light dark:bg-icon-button-warning-bg-dark dark:hover:bg-icon-button-warning-bg-hover-dark text-icon-button-warning-text-light dark:text-icon-button-warning-text-dark",
				yellow: "bg-icon-button-warning-bg-light hover:bg-icon-button-warning-bg-hover-light dark:bg-icon-button-warning-bg-dark dark:hover:bg-icon-button-warning-bg-hover-dark text-icon-button-warning-text-light dark:text-icon-button-warning-text-dark",
				pink: "bg-icon-button-pink-bg-light hover:bg-icon-button-pink-bg-hover-light dark:bg-icon-button-pink-bg-dark dark:hover:bg-icon-button-pink-bg-hover-dark text-icon-button-pink-text-light dark:text-icon-button-pink-text-dark"
			};
			return e[t.color] || e.gray;
		});
		return (t, n) => (j(), o(z(r.value), {
			to: e.to,
			class: C([
				"w-10 h-10 flex items-center justify-center transition-colors cursor-pointer",
				e.rounded ? "rounded-full" : "rounded-lg",
				i.value
			])
		}, {
			default: q(() => [L(t.$slots, "default", {}, () => [(j(), o(z(e.icon), { class: "w-4 h-4" }))])]),
			_: 3
		}, 8, ["to", "class"]));
	}
}), gp = ["src"], _p = /*#__PURE__*/ Ye(/* @__PURE__ */ p({
	__name: "ImageLightbox",
	props: {
		open: { type: Boolean },
		src: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, a = t;
		function l() {
			a("close");
		}
		function u(e) {
			n.open && e.key === "Escape" && l();
		}
		return O(() => {
			document.addEventListener("keydown", u);
		}), A(() => {
			document.removeEventListener("keydown", u);
		}), (t, n) => (j(), o(r, { to: "body" }, [f(i, { name: "lightbox-fade" }, {
			default: q(() => [e.open ? (j(), c("div", {
				key: 0,
				class: "fixed inset-0 z-110 flex cursor-zoom-out items-center justify-center bg-black/90 p-4 sm:p-8",
				onClick: l
			}, [e.src ? (j(), c("img", {
				key: 0,
				src: e.src,
				alt: "Vista ampliada",
				class: "max-h-full max-w-full rounded-lg object-contain"
			}, null, 8, gp)) : s("", !0)])) : s("", !0)]),
			_: 1
		})]));
	}
}), [["__scopeId", "data-v-490cdd34"]]), vp = { class: "text-base font-medium text-info-item-label-text-light dark:text-info-item-label-text-dark block mb-1" }, yp = { class: "text-info-item-value-text-light dark:text-info-item-value-text-dark text-base w-fit" }, bp = /* @__PURE__ */ p({
	__name: "InfoItem",
	props: {
		label: {},
		column: {
			type: Boolean,
			default: !0
		}
	},
	setup(e) {
		let t = e, n = a(() => t.column ? "" : "flex items-center space-x-2");
		return (t, r) => (j(), c("div", { class: C(U(n)) }, [l("span", vp, B(e.label), 1), l("div", yp, [L(t.$slots, "default")])], 2));
	}
}), xp = {
	key: 0,
	class: "h-12 w-12 shrink-0 overflow-hidden rounded-full"
}, Sp = ["src", "alt"], Cp = { class: "min-w-0 flex-1" }, wp = { class: "block wrap-break-word text-sm font-medium text-item-title-text-light dark:text-item-title-text-dark" }, Tp = {
	key: 0,
	class: "mt-0.5 block wrap-break-word text-sm text-item-subtitle-text-light dark:text-item-subtitle-text-dark"
}, Ep = {
	key: 1,
	class: "flex shrink-0 items-center justify-center text-item-icon-text-light dark:text-item-icon-text-dark"
}, Dp = /* @__PURE__ */ p({
	__name: "Item",
	props: {
		title: {},
		subtitle: {},
		image: {},
		imageAlt: { default: "" },
		icon: {},
		border: {
			type: Boolean,
			default: !1
		},
		hoverable: {
			type: Boolean,
			default: !0
		},
		clickable: {
			type: Boolean,
			default: !1
		},
		id: {}
	},
	emits: ["click"],
	setup(e, { emit: t }) {
		let n = t, r = () => {
			e.clickable && n("click", e.id);
		};
		return (t, n) => (j(), o(z(e.clickable ? "button" : "div"), {
			id: e.id === void 0 ? void 0 : String(e.id),
			type: e.clickable ? "button" : void 0,
			class: C(["flex w-full items-center gap-3 rounded-lg bg-item-bg-light px-4 py-3 text-left dark:bg-item-bg-dark", {
				"border border-default-light dark:border-default-dark": e.border,
				"border-0": !e.border,
				"cursor-pointer transition-colors duration-150 hover:bg-item-bg-hover-light dark:hover:bg-item-bg-hover-dark": e.clickable || e.hoverable,
				"[font:inherit] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-500": e.clickable
			}]),
			onClick: r
		}, {
			default: q(() => [
				e.image || t.$slots.image ? (j(), c("span", xp, [L(t.$slots, "image", {}, () => [l("img", {
					src: e.image,
					alt: e.imageAlt,
					class: "h-full w-full object-cover"
				}, null, 8, Sp)])])) : s("", !0),
				l("span", Cp, [l("span", wp, [L(t.$slots, "title", {}, () => [d(B(e.title), 1)])]), e.subtitle || t.$slots.subtitle ? (j(), c("span", Tp, [L(t.$slots, "subtitle", {}, () => [d(B(e.subtitle), 1)])])) : s("", !0)]),
				e.icon || t.$slots.icon ? (j(), c("span", Ep, [L(t.$slots, "icon", {}, () => [(j(), o(z(e.icon), {
					class: "h-5 w-5",
					"aria-hidden": "true",
					focusable: "false"
				}))])])) : s("", !0)
			]),
			_: 3
		}, 8, [
			"id",
			"type",
			"class"
		]));
	}
}), Op = ["aria-busy", "tabindex"], kp = /* @__PURE__ */ p({
	__name: "List",
	props: {
		border: {
			type: Boolean,
			default: !1
		},
		pagination: {},
		scrollDistance: { default: 50 },
		loading: {
			type: Boolean,
			default: !1
		}
	},
	emits: ["request"],
	setup(e, { emit: t }) {
		let n = t, r = F(null), i = a(() => Number.isFinite(e.scrollDistance) ? Math.max(0, e.scrollDistance) : 50), o, s = !1, l, u, d = (t) => {
			if (!t || !e.pagination || e.loading || t.clientHeight <= 0) return !1;
			let { current_page: n, last_page: r } = e.pagination;
			return !Number.isInteger(n) || !Number.isInteger(r) || n < 1 || n >= r ? !1 : o !== n + 1;
		};
		return K([i, () => !!e.pagination], ([t, i]) => {
			l?.stop(), u = void 0, i && (l = m(), l.run(() => {
				let i = !0;
				k(() => {
					i = !1;
				});
				let { reset: a } = me(r, () => {
					!d(r.value) || !e.pagination || (o = e.pagination.current_page + 1, s = !1, n("request", o));
				}, {
					distance: t,
					direction: "bottom",
					canLoadMore: (e) => i && d(e),
					onScroll: () => {
						!s || e.loading || (s = !1, o = void 0, u?.());
					}
				});
				u = a;
			}));
		}, {
			immediate: !0,
			flush: "post"
		}), k(() => l?.stop()), K(() => [
			e.pagination?.current_page,
			e.pagination?.last_page,
			e.loading
		], ([e, , t], [n, , r]) => {
			let i = e !== n;
			if (i && (o = void 0, s = !1), r && !t && !i && !(o === void 0 || e !== void 0 && e >= o)) {
				s = !0;
				return;
			}
			u?.();
		}, { flush: "post" }), (t, n) => (j(), c("ul", {
			ref_key: "listElement",
			ref: r,
			class: C(["m-0 w-full list-none divide-y divide-default-light dark:divide-default-dark rounded-xl bg-list-bg-light p-0 dark:bg-list-bg-dark [&>li>*]:rounded-none", {
				"border border-default-light dark:border-default-dark": e.border,
				"border-0": !e.border,
				"overflow-x-hidden overflow-y-auto": e.pagination,
				"overflow-hidden": !e.pagination
			}]),
			"aria-busy": e.pagination ? e.loading : void 0,
			tabindex: e.pagination ? 0 : void 0
		}, [L(t.$slots, "default")], 10, Op));
	}
}), Ap = { class: "bg-navbar-bg-light border-b-2 border-default-light dark:border-default-dark dark:bg-navbar-bg-dark px-6 h-20 flex items-center" }, jp = { class: "flex items-center justify-between w-full" }, Mp = { class: "flex gap-4" }, Np = { class: "flex items-center lg:hidden" }, Pp = { class: "flex items-center space-x-4" }, Fp = /* @__PURE__ */ p({
	__name: "Navbar",
	emits: ["toggle-mobile-sidebar"],
	setup(e) {
		return (e, t) => (j(), c("nav", Ap, [l("div", jp, [l("div", Mp, [l("div", Np, [l("button", {
			onClick: t[0] ||= (t) => e.$emit("toggle-mobile-sidebar"),
			class: "cursor-pointer w-10 h-10 bg-navbar-mobile-menu-bg-light hover:bg-navbar-mobile-menu-bg-hover-light dark:bg-navbar-mobile-menu-bg-dark dark:hover:bg-navbar-mobile-menu-bg-hover-dark rounded-lg flex items-center justify-center transition-colors"
		}, [f(U(He), { class: "w-5 h-5 text-navbar-mobile-menu-icon-text-light dark:text-navbar-mobile-menu-icon-text-dark" })])])]), l("div", Pp, [L(e.$slots, "right")])])]));
	}
}), Ip = ["for"], Lp = [
	"id",
	"name",
	"value",
	"checked",
	"disabled"
], Rp = { class: "text-sm font-medium" }, zp = /* @__PURE__ */ p({
	__name: "RadioButton",
	props: /*@__PURE__*/ b({
		id: {},
		name: {},
		value: {},
		label: {},
		disabled: {
			type: Boolean,
			default: !1
		}
	}, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = W(e, "modelValue"), n = a(() => t.value === e.value), r = () => {
			e.disabled || (t.value = e.value);
		};
		return (t, i) => (j(), c("label", {
			for: e.id,
			class: C([
				"flex min-h-14 items-center gap-3 rounded-xl border px-4 py-3 transition-colors",
				e.disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
				n.value ? "border-radio-button-card-border-selected-light bg-radio-button-card-bg-selected-light text-radio-button-card-text-selected-light ring-1 ring-radio-button-card-ring-selected-light dark:border-radio-button-card-border-selected-dark dark:bg-radio-button-card-bg-selected-dark dark:text-radio-button-card-text-selected-dark dark:ring-radio-button-card-ring-selected-dark" : "border-radio-button-card-border-light bg-radio-button-card-bg-light text-radio-button-card-text-light dark:border-radio-button-card-border-dark dark:bg-radio-button-card-bg-dark dark:text-radio-button-card-text-dark",
				!n.value && !e.disabled ? "hover:border-radio-button-card-border-hover-light dark:hover:border-radio-button-card-border-hover-dark" : ""
			])
		}, [l("input", {
			id: e.id,
			type: "radio",
			name: e.name,
			value: e.value,
			checked: n.value,
			disabled: e.disabled,
			onChange: r,
			class: "h-5 w-5 shrink-0 accent-radio-button-control-bg-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-radio-button-control-ring-focus-light focus-visible:ring-offset-2 focus-visible:ring-offset-radio-button-control-ring-offset-focus-light dark:accent-radio-button-control-bg-dark dark:focus-visible:ring-radio-button-control-ring-focus-dark dark:focus-visible:ring-offset-radio-button-control-ring-offset-focus-dark"
		}, null, 40, Lp), l("span", Rp, B(e.label), 1)], 10, Ip));
	}
}), Bp = (e, t, n, r = !1) => {
	if (!n) return r ? e === t || e.startsWith(`${t}/`) : e === t;
	if ("starts_with" in n) return e.startsWith(n.starts_with);
	if ("ends_with" in n) return e.endsWith(n.ends_with);
	if ("exact" in n) return e === n.exact;
	if ("regex" in n) try {
		return new RegExp(n.regex).test(e);
	} catch {
		return !1;
	}
	return !1;
}, Vp = /* @__PURE__ */ p({
	__name: "SidebarItem",
	props: {
		to: {},
		name: {},
		icon: {},
		isCollapsed: { type: Boolean },
		active: {},
		hasExternalIcon: {
			type: Boolean,
			default: !1
		},
		hasBadge: {
			type: Boolean,
			default: !1
		},
		badgeText: { default: "" },
		textFitContent: {
			type: Boolean,
			default: !1
		},
		showActiveBackground: {
			type: Boolean,
			default: !1
		},
		useExternalIndicator: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let t = e, n = ce(), r = a(() => Bp(n.path, t.to, t.active));
		return (t, n) => {
			let i = R("RouterLink");
			return j(), o(i, {
				to: e.to,
				"data-active": r.value,
				class: C(["group relative flex items-center py-2.5 px-3 rounded-xl w-full transition-all duration-200 focus:outline-none", [e.isCollapsed ? "justify-center" : "gap-3", r.value ? e.showActiveBackground ? "bg-sidebar-tab-bg-active-light text-sidebar-tab-text-active-light dark:bg-sidebar-tab-bg-active-dark dark:text-sidebar-tab-text-active-dark" : e.useExternalIndicator ? "bg-sidebar-tab-bg-active-light text-sidebar-tab-text-active-light dark:bg-sidebar-tab-bg-active-dark dark:text-sidebar-tab-text-active-dark lg:bg-transparent lg:dark:bg-transparent" : "text-sidebar-tab-text-active-light dark:text-sidebar-tab-text-active-dark" : "text-sidebar-tab-text-inactive-light hover:bg-sidebar-tab-bg-hover-light dark:text-sidebar-tab-text-inactive-dark dark:hover:bg-sidebar-tab-bg-hover-dark"]])
			}, {
				default: q(() => [(j(), o(z(e.icon), { class: C(["w-5 h-5 shrink-0 transition-colors duration-200", [r.value ? "text-sidebar-tab-text-active-light dark:text-sidebar-tab-text-active-dark" : "text-sidebar-tab-icon-text-light group-hover:text-sidebar-tab-icon-text-hover-light dark:text-sidebar-tab-icon-text-dark dark:group-hover:text-sidebar-tab-icon-text-hover-dark"]]) }, null, 8, ["class"])), l("div", { class: C(["overflow-hidden transition-all duration-300 flex items-center gap-2", e.isCollapsed ? "w-0" : e.textFitContent ? "w-fit" : "w-48"]) }, [
					l("span", { class: C(["whitespace-nowrap", r.value ? "font-medium" : "font-normal"]) }, B(e.name), 3),
					e.hasExternalIcon ? (j(), o(U(Ae), {
						key: 0,
						class: "w-3.5 h-3.5 shrink-0 opacity-50"
					})) : s("", !0),
					e.hasBadge ? (j(), c("span", {
						key: 1,
						class: C(["text-[10px] font-medium px-1.5 py-0.5 rounded shrink-0 tabular-nums", [r.value ? "bg-sidebar-tab-badge-bg-active-light text-sidebar-tab-badge-text-light dark:bg-sidebar-tab-badge-bg-active-dark dark:text-sidebar-tab-badge-text-dark" : "bg-sidebar-tab-badge-bg-light text-sidebar-tab-badge-text-light dark:bg-sidebar-tab-badge-bg-dark dark:text-sidebar-tab-badge-text-dark"]])
					}, B(e.badgeText), 3)) : s("", !0)
				], 2)]),
				_: 1
			}, 8, [
				"to",
				"data-active",
				"class"
			]);
		};
	}
}), Hp = ge("sidebarCollapsed", !1);
function Up() {
	return {
		isCollapsed: Hp,
		toggleCollapse: () => {
			Hp.value = !Hp.value;
		},
		expand: () => {
			Hp.value = !1;
		}
	};
}
//#endregion
//#region src/composables/useActiveIndicator.ts
function Wp(e) {
	let t = ce(), n = F(!1), r = F(!1), i = F({
		top: "0px",
		left: "0px",
		width: "0px",
		height: "0px",
		opacity: 0
	}), a = null, o = (e, t) => {
		let n = e.closest(".overflow-hidden");
		if (!n || !t.contains(n)) return !0;
		let r = n.getBoundingClientRect(), i = e.getBoundingClientRect();
		return i.bottom <= r.bottom + 1 && i.top >= r.top - 1;
	}, s = () => {
		if (!e.value) return;
		let t = e.value.querySelector("[data-active=\"true\"]");
		if (t && o(t, e.value)) {
			let n = e.value.getBoundingClientRect(), r = t.getBoundingClientRect();
			r.height > 0 ? i.value = {
				top: `${r.top - n.top}px`,
				left: `${r.left - n.left}px`,
				width: `${r.width}px`,
				height: `${r.height}px`,
				opacity: 1
			} : i.value = {
				...i.value,
				opacity: 0
			};
		} else i.value = {
			...i.value,
			opacity: 0
		};
	}, c = () => {
		a && cancelAnimationFrame(a);
		let e = performance.now(), t = () => {
			s(), performance.now() - e < 350 ? a = requestAnimationFrame(t) : r.value = !1;
		};
		a = requestAnimationFrame(t);
	}, l = () => {
		r.value = !0, c();
	}, u = async (t = 3) => {
		if (await S(), !e.value) return;
		let n = e.value.querySelector("[data-active=\"true\"]");
		if (n) {
			let r = e.value.getBoundingClientRect(), a = n.getBoundingClientRect();
			a.height > 0 ? i.value = {
				top: `${a.top - r.top}px`,
				left: `${a.left - r.left}px`,
				width: `${a.width}px`,
				height: `${a.height}px`,
				opacity: 1
			} : t > 0 && requestAnimationFrame(() => u(t - 1));
		} else t > 0 ? requestAnimationFrame(() => u(t - 1)) : i.value = {
			...i.value,
			opacity: 0
		};
	};
	return O(async () => {
		await S(), u(), requestAnimationFrame(() => {
			requestAnimationFrame(() => {
				n.value = !0;
			});
		});
	}), A(() => {
		a && cancelAnimationFrame(a);
	}), K(() => t.path, async () => {
		await u(), c();
	}), {
		isInitialized: n,
		isAnimating: r,
		activeIndicatorStyle: i,
		trackAnimation: l
	};
}
//#endregion
//#region src/components/Sidebar/SidebarList.vue?vue&type=script&setup=true&lang.ts
var Gp = { class: "space-y-0.5 relative" }, Kp = ["onClick"], qp = { class: "overflow-hidden" }, Jp = { class: "pl-6 space-y-0.5 pt-1 pb-1" }, Yp = /* @__PURE__ */ p({
	__name: "SidebarList",
	props: {
		isCollapsed: { type: Boolean },
		menuItems: {}
	},
	setup(e) {
		let t = e, r = ce(), { expand: i } = Up(), a = G("navRef"), { isInitialized: s, isAnimating: u, activeIndicatorStyle: d, trackAnimation: p } = Wp(a), m = F(/* @__PURE__ */ new Set()), h = F(/* @__PURE__ */ new Set()), g = (e) => (e.active ? Bp(r.path, e.route, e.active) : !1) || (e.children?.some((e) => Bp(r.path, e.route, e.active, !0)) ?? !1), _ = (e) => h.value.has(e.route) ? !1 : m.value.has(e.route) || g(e), v = (e) => {
			if (t.isCollapsed) {
				i(), m.value.add(e), h.value.delete(e), p();
				return;
			}
			_({ route: e }) ? (m.value.delete(e), h.value.add(e)) : (m.value.add(e), h.value.delete(e)), p();
		};
		return K(() => r.path, () => {
			h.value.clear();
		}), K(() => t.isCollapsed, () => {
			p();
		}), (r, i) => {
			let p = Vp;
			return j(), c("nav", {
				ref_key: "navRef",
				ref: a,
				class: "flex-1 px-3 py-2 relative"
			}, [l("div", {
				class: C(["absolute bg-sidebar-tab-bg-active-light dark:bg-sidebar-tab-bg-active-dark rounded-xl hidden lg:block", U(s) ? U(u) ? "transition-opacity duration-150 ease-out" : "transition-all duration-300 ease-out" : ""]),
				style: T({
					top: U(d).top,
					left: U(d).left,
					width: U(d).width,
					height: U(d).height,
					opacity: U(d).opacity
				})
			}, null, 6), l("ul", Gp, [(j(!0), c(n, null, I(t.menuItems, (t) => (j(), c("li", { key: t.route }, [t.children?.length ? (j(), c(n, { key: 0 }, [l("button", {
				class: C(["cursor-pointer group relative flex items-center py-2.5 px-3 rounded-xl w-full transition-all duration-200 outline-none", [e.isCollapsed ? "justify-center" : "gap-3", g(t) ? e.isCollapsed ? "bg-sidebar-tab-bg-active-light text-sidebar-tab-text-active-light dark:bg-sidebar-tab-bg-active-dark dark:text-sidebar-tab-text-active-dark" : "text-sidebar-tab-group-text-active-light dark:text-sidebar-tab-group-text-active-dark" : "text-sidebar-tab-text-inactive-light hover:bg-sidebar-tab-bg-hover-light dark:text-sidebar-tab-text-inactive-dark dark:hover:bg-sidebar-tab-bg-hover-dark"]]),
				onClick: (e) => v(t.route)
			}, [(j(), o(z(t.icon), { class: C(["w-5 h-5 shrink-0 transition-colors duration-200", [g(t) ? e.isCollapsed ? "text-sidebar-tab-text-active-light dark:text-sidebar-tab-text-active-dark" : "text-sidebar-tab-group-text-active-light dark:text-sidebar-tab-group-text-active-dark" : "text-sidebar-tab-icon-text-light group-hover:text-sidebar-tab-icon-text-hover-light dark:text-sidebar-tab-icon-text-dark dark:group-hover:text-sidebar-tab-icon-text-hover-dark"]]) }, null, 8, ["class"])), l("div", { class: C(["overflow-hidden transition-all duration-300 flex items-center justify-between", e.isCollapsed ? "w-0" : "w-48 flex-1"]) }, [l("span", { class: C([g(t) ? "font-medium" : "font-normal", "whitespace-nowrap"]) }, B(t.name), 3), f(U(Ne), { class: C(["w-4 h-4 shrink-0 transition-transform duration-300 ease-in-out", _(t) ? "rotate-180" : ""]) }, null, 8, ["class"])], 2)], 10, Kp), l("div", { class: C(["grid transition-all duration-300 ease-in-out", _(t) && !e.isCollapsed ? "grid-rows-[1fr]" : "grid-rows-[0fr]"]) }, [l("div", qp, [l("ul", Jp, [(j(!0), c(n, null, I(t.children, (t) => (j(), c("li", { key: t.route }, [f(p, {
				to: t.route,
				name: t.name,
				icon: t.icon,
				active: t.active,
				"is-collapsed": e.isCollapsed,
				"use-external-indicator": ""
			}, null, 8, [
				"to",
				"name",
				"icon",
				"active",
				"is-collapsed"
			])]))), 128))])])], 2)], 64)) : (j(), o(p, {
				key: 1,
				to: t.route,
				name: t.name,
				icon: t.icon,
				active: t.active,
				"is-collapsed": e.isCollapsed,
				"use-external-indicator": ""
			}, null, 8, [
				"to",
				"name",
				"icon",
				"active",
				"is-collapsed"
			]))]))), 128))])], 512);
		};
	}
}), Xp = F(!1), Zp = F(!1), Qp = F(!1);
function $p() {
	let e = () => {
		let e = window.innerWidth;
		Xp.value = e < 1024, Zp.value = e >= 768 && e < 1024, Qp.value = e >= 1024;
	};
	return O(() => {
		e(), window.addEventListener("resize", e);
	}), A(() => {
		window.removeEventListener("resize", e);
	}), {
		isMobile: Xp,
		isTablet: Zp,
		isDesktop: Qp,
		checkScreenSize: e
	};
}
//#endregion
//#region src/components/Sidebar.vue?vue&type=script&setup=true&lang.ts
var em = { class: "p-4 border-b-2 border-default-light dark:border-default-dark h-20 flex items-center" }, tm = {
	key: 0,
	class: "flex items-center space-x-2"
}, nm = { class: "w-8 h-8" }, rm = ["src", "alt"], im = { class: "overflow-hidden transition-all duration-300 w-auto" }, am = { class: "text-lg font-semibold whitespace-nowrap text-sidebar-title-text-light dark:text-sidebar-title-text-dark" }, om = { class: "text-sm whitespace-nowrap text-sidebar-subtitle-text-light dark:text-sidebar-subtitle-text-dark" }, sm = { class: "flex-1 overflow-y-auto" }, cm = {
	key: 0,
	class: "px-4 pb-1 text-left text-[10px] text-sidebar-version-text-light dark:text-sidebar-version-text-dark"
}, lm = { class: "p-4 space-y-2 border-t-2 border-default-light dark:border-default-dark" }, um = {
	key: 0,
	class: "text-sm text-sidebar-theme-toggle-content-text-light dark:text-sidebar-theme-toggle-content-text-dark whitespace-nowrap"
}, dm = /* @__PURE__ */ p({
	__name: "Sidebar",
	props: {
		isCollapsed: { type: Boolean },
		logo: {},
		title: {},
		subtitle: {},
		version: {},
		menuItems: {}
	},
	emits: ["toggle-collapse", "close"],
	setup(e, { emit: t }) {
		let n = e, { logo: r, title: i, subtitle: u, version: d, menuItems: p } = n, m = t, { isDarkMode: h, toggleTheme: g } = Id(), _ = a(() => h.value ? Ke : Ue), v = a(() => n.isCollapsed ? "w-20" : "lg:w-64 xl:w-72"), y = () => {
			m("toggle-collapse");
		};
		return (e, t) => {
			let a = Yp;
			return j(), c("aside", { class: C(["h-screen flex flex-col border-r-2 transition-all duration-300 bg-sidebar-bg-light dark:bg-sidebar-bg-dark text-sidebar-title-text-light dark:text-sidebar-title-text-dark border-default-light dark:border-default-dark", v.value]) }, [
				l("div", em, [l("div", { class: C(["flex items-center w-full", n.isCollapsed ? "justify-center" : "justify-between"]) }, [n.isCollapsed ? s("", !0) : (j(), c("div", tm, [l("div", nm, [l("img", {
					src: U(r),
					alt: U(i),
					class: "w-full h-full object-contain"
				}, null, 8, rm)]), l("div", im, [l("h1", am, B(U(i)), 1), l("p", om, B(U(u)), 1)])])), U(Xp) ? (j(), c("button", {
					key: 1,
					onClick: t[0] ||= (t) => e.$emit("close"),
					class: "cursor-pointer w-8 h-8 rounded-lg flex items-center justify-center transition-colors shrink-0 bg-sidebar-collapse-bg-light hover:bg-sidebar-collapse-bg-hover-light dark:bg-sidebar-collapse-bg-dark dark:hover:bg-sidebar-collapse-bg-hover-dark"
				}, [f(U(qe), { class: "w-4 h-4 text-sidebar-collapse-icon-text-light dark:text-sidebar-collapse-icon-text-dark" })])) : n.isCollapsed ? (j(), c("button", {
					key: 3,
					onClick: y,
					class: "cursor-pointer w-8 h-8 rounded-lg flex items-center justify-center transition-colors shrink-0 bg-sidebar-collapse-bg-light hover:bg-sidebar-collapse-bg-hover-light dark:bg-sidebar-collapse-bg-dark dark:hover:bg-sidebar-collapse-bg-hover-dark"
				}, [f(U(Fe), { class: "w-4 h-4 text-sidebar-collapse-icon-text-light dark:text-sidebar-collapse-icon-text-dark" })])) : (j(), c("button", {
					key: 2,
					onClick: y,
					class: "cursor-pointer w-8 h-8 rounded-lg flex items-center justify-center transition-colors shrink-0 ml-auto bg-sidebar-collapse-bg-light hover:bg-sidebar-collapse-bg-hover-light dark:bg-sidebar-collapse-bg-dark dark:hover:bg-sidebar-collapse-bg-hover-dark"
				}, [f(U(Pe), { class: "w-4 h-4 text-sidebar-collapse-icon-text-light dark:text-sidebar-collapse-icon-text-dark" })]))], 2)]),
				l("div", sm, [f(a, {
					"is-collapsed": n.isCollapsed,
					"menu-items": U(p)
				}, null, 8, ["is-collapsed", "menu-items"])]),
				n.isCollapsed ? s("", !0) : (j(), c("p", cm, " v" + B(U(d)), 1)),
				l("div", lm, [L(e.$slots, "footer", { isCollapsed: n.isCollapsed }), l("button", {
					onClick: t[1] ||= (...e) => U(g) && U(g)(...e),
					class: C(["cursor-pointer w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors bg-sidebar-theme-toggle-bg-light hover:bg-sidebar-theme-toggle-bg-hover-light dark:bg-sidebar-theme-toggle-bg-dark dark:hover:bg-sidebar-theme-toggle-bg-hover-dark", n.isCollapsed ? "justify-center" : ""]),
					"aria-label": "Toggle theme"
				}, [(j(), o(z(_.value), { class: "w-5 h-5 text-sidebar-theme-toggle-content-text-light dark:text-sidebar-theme-toggle-content-text-dark shrink-0" })), n.isCollapsed ? s("", !0) : (j(), c("span", um, B(U(h) ? "Modo claro" : "Modo oscuro"), 1))], 2)])
			], 2);
		};
	}
}), fm = /* @__PURE__ */ p({
	__name: "SidebarNav",
	props: { items: {} },
	setup(e) {
		let t = G("navRef"), { isInitialized: r, activeIndicatorStyle: i } = Wp(t);
		return (a, s) => {
			let u = Vp;
			return j(), c("nav", {
				ref_key: "navRef",
				ref: t,
				class: "relative space-y-2 flex gap-4 overflow-x-auto lg:flex-col lg:gap-0 lg:overflow-x-hidden"
			}, [l("div", {
				class: C(["absolute bg-sidebar-tab-bg-active-light dark:bg-sidebar-tab-bg-active-dark rounded-xl hidden lg:block", U(r) ? "transition-all duration-300 ease-out" : ""]),
				style: T({
					top: U(i).top,
					left: U(i).left,
					width: U(i).width,
					height: U(i).height,
					opacity: U(i).opacity
				})
			}, null, 6), (j(!0), c(n, null, I(e.items, (e) => (j(), o(u, {
				key: e.name,
				name: e.name,
				icon: e.icon,
				"text-fit-content": "",
				"is-collapsed": !1,
				to: e.to,
				"use-external-indicator": ""
			}, null, 8, [
				"name",
				"icon",
				"to"
			]))), 128))], 512);
		};
	}
}), pm = 3e3, mm = /* @__PURE__ */ p({
	__name: "SnackBarItem",
	props: {
		message: {
			type: Object,
			required: !0,
			validator: (e) => !!e.text
		},
		error: {
			type: Boolean,
			required: !0
		}
	},
	emits: ["expired", "cancel"],
	setup(e, { emit: t }) {
		let n = e, r = t, a = F(!1);
		O(() => {
			setTimeout(() => {
				a.value = !0;
			}, 50);
		}), setTimeout(() => {
			a.value = !1, setTimeout(() => {
				r("expired");
			}, 300);
		}, pm);
		let s = (e) => {
			e && (e.preventDefault(), e.stopPropagation()), a.value = !1, setTimeout(() => {
				r("cancel", n.message);
			}, 300);
		};
		return (t, n) => (j(), o(i, {
			"enter-active-class": "animate-fade-in-up-fast",
			"leave-active-class": "animate-fade-out"
		}, {
			default: q(() => [J(l("div", { class: C(["min-h-12 mb-4 snack-content flex items-center justify-between rounded-lg pointer-events-auto", [e.error ? "border border-danger-muted-light dark:border-danger-muted-dark bg-danger-50 dark:bg-danger-900" : "border border-success-muted-light dark:border-success-muted-dark bg-success-50 dark:bg-success-900"]]) }, [l("div", { class: C(["p-4 flex-1", [e.error ? "text-danger-700 dark:text-danger-100" : "text-success-700 dark:text-success-100"]]) }, B(e.message.text), 3), l("div", null, [l("button", {
				class: C(["px-3 py-2 text-center text-sm uppercase font-semibold cursor-pointer hover:opacity-70 transition-opacity", [e.error ? "text-danger-700 dark:text-danger-100" : "text-success-700 dark:text-success-100"]]),
				onClick: oe(s, ["stop"])
			}, [f(U(qe), {
				name: "close",
				class: "w-4 h-4"
			})], 2)])], 2), [[ie, U(a)]])]),
			_: 1
		}));
	}
}), hm = F([]);
function gm() {
	return {
		messages: hm,
		pushMessage: (e, t = !1) => {
			hm.value.push({
				ts: Date.now(),
				text: e,
				error: t
			});
		},
		shiftMessage: () => {
			hm.value.shift();
		}
	};
}
//#endregion
//#region src/components/Snack/SnackBar.vue?vue&type=script&setup=true&lang.ts
var _m = { class: "fixed top-0 right-0 flex flex-col-reverse p-4 overflow-hidden z-50 w-80" }, vm = /* @__PURE__ */ p({
	__name: "SnackBar",
	props: { active: Boolean },
	setup(e) {
		let { messages: t, shiftMessage: r } = gm(), i = () => {
			r();
		};
		return (e, r) => {
			let a = mm;
			return j(), c("div", _m, [(j(!0), c(n, null, I(U(t), (e) => (j(), o(a, {
				key: e.ts,
				message: e,
				error: e.error,
				onExpired: i
			}, null, 8, ["message", "error"]))), 128))]);
		};
	}
}), ym = { class: "flex items-center gap-1.5" }, bm = { class: "text-sm font-medium text-stat-card-title-text-light dark:text-stat-card-title-text-dark" }, xm = {
	key: 0,
	class: "text-2xl font-bold text-stat-card-empty-text-light dark:text-stat-card-empty-text-dark mt-1"
}, Sm = {
	key: 1,
	class: "text-2xl font-bold text-stat-card-value-text-light dark:text-stat-card-value-text-dark mt-1 tabular-nums"
}, Cm = {
	key: 0,
	class: "mt-4 flex items-center gap-1"
}, wm = {
	key: 1,
	class: "text-sm text-stat-card-description-text-light dark:text-stat-card-description-text-dark"
}, Tm = /* @__PURE__ */ p({
	__name: "StatCard",
	props: {
		title: {},
		value: {},
		change: {},
		changeType: { default: "neutral" },
		description: { default: "" },
		help: {},
		helpIcon: {}
	},
	setup(e) {
		let t = a(() => e.value === null), n = a(() => {
			switch (e.changeType) {
				case "positive": return "text-stat-card-change-positive-text-light dark:text-stat-card-change-positive-text-dark";
				case "negative": return "text-stat-card-change-negative-text-light dark:text-stat-card-change-negative-text-dark";
				case "neutral": return "text-stat-card-change-neutral-text-light dark:text-stat-card-change-neutral-text-dark";
				case "info": return "text-stat-card-change-info-text-light dark:text-stat-card-change-info-text-dark";
				default: return "text-stat-card-change-default-text-light dark:text-stat-card-change-default-text-dark";
			}
		});
		return (r, i) => {
			let a = mp, u = xt;
			return j(), o(u, null, {
				default: q(() => [l("div", null, [l("div", ym, [l("p", bm, B(e.title), 1), e.help ? (j(), o(a, {
					key: 0,
					tooltip: e.help,
					icon: e.helpIcon
				}, null, 8, ["tooltip", "icon"])) : s("", !0)]), U(t) ? (j(), c("p", xm, "Sin datos")) : (j(), c("p", Sm, B(e.value), 1))]), e.change !== void 0 || e.description ? (j(), c("div", Cm, [e.change === void 0 ? s("", !0) : (j(), c("span", {
					key: 0,
					class: C(["text-sm font-medium tabular-nums", U(n)])
				}, B(e.change), 3)), e.description ? (j(), c("span", wm, B(e.description), 1)) : s("", !0)])) : s("", !0)]),
				_: 1
			});
		};
	}
}), Em = {
	key: 0,
	class: "mb-2 block text-sm font-medium text-switch-input-label-text-light dark:text-switch-input-label-text-dark"
}, Dm = { class: "flex items-center space-x-3" }, Om = ["disabled"], km = {
	key: 0,
	class: "text-sm text-switch-input-label-text-light dark:text-switch-input-label-text-dark"
}, Am = /* @__PURE__ */ p({
	__name: "SwitchInput",
	props: /*@__PURE__*/ b({
		label: {},
		modelValue: { type: Boolean },
		disabled: {
			type: Boolean,
			default: !1
		},
		trueLabel: { default: "Activo" },
		falseLabel: { default: "Inactivo" },
		showLabel: {
			type: Boolean,
			default: !0
		}
	}, {
		modelValue: {
			type: Boolean,
			required: !0
		},
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = W(e, "modelValue"), n = () => {
			e.disabled || (t.value = !t.value);
		};
		return (r, i) => (j(), c("div", null, [e.label ? (j(), c("label", Em, B(e.label), 1)) : s("", !0), l("div", Dm, [l("button", {
			type: "button",
			onClick: n,
			disabled: e.disabled,
			class: C(["relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed", t.value ? "bg-switch-input-track-bg-on-light dark:bg-switch-input-track-bg-on-dark" : "bg-switch-input-track-bg-off-light dark:bg-switch-input-track-bg-off-dark"])
		}, [l("span", { class: C(["pointer-events-none inline-block h-5 w-5 transform rounded-full bg-switch-input-thumb-bg-light dark:bg-switch-input-thumb-bg-dark shadow ring-0 transition duration-200 ease-in-out", t.value ? "translate-x-5" : "translate-x-0"]) }, null, 2)], 10, Om), e.showLabel ? (j(), c("span", km, B(t.value ? e.trueLabel : e.falseLabel), 1)) : s("", !0)])]));
	}
}), jm = { class: "space-y-4" }, Mm = ["aria-label"], Nm = ["data-tabs-indicator"], Pm = [
	"id",
	"aria-selected",
	"aria-controls",
	"disabled",
	"tabindex",
	"onClick",
	"onKeydown"
], Fm = { class: "tab-content" }, Im = ["id", "aria-labelledby"], Lm = /*#__PURE__*/ Ye(/* @__PURE__ */ p({
	__name: "Tabs",
	props: {
		tabs: {},
		modelValue: { default: 0 },
		variant: { default: "segmented" },
		label: { default: "Tabs" }
	},
	emits: ["update:modelValue", "change"],
	setup(e, { emit: t }) {
		let r = e, u = t, d = te(), p = F(null), m = F([]), h = F(null), g = a(() => ({
			segmented: "w-full space-x-2 rounded-xl bg-tabs-segmented-bg-light px-3 py-2 dark:bg-tabs-segmented-bg-dark",
			pills: "pill-tab-list flex-wrap items-center gap-2",
			underline: "w-full min-w-max items-center gap-2 border-b border-muted-light dark:border-muted-dark"
		})[r.variant]), _ = a(() => ({
			segmented: "flex-1 rounded-lg px-3 py-2",
			pills: "shrink-0 rounded-xl px-4 py-2.5",
			underline: "-mb-px shrink-0 whitespace-nowrap rounded-t-lg border-b-2 px-4 py-2.5 focus-visible:ring-inset"
		})[r.variant]), v = a({
			get: () => r.modelValue,
			set: (e) => u("update:modelValue", e)
		}), y = a(() => r.tabs[v.value]), b = a(() => y.value && !y.value.disabled ? v.value : r.tabs.findIndex((e) => !e.disabled)), x = a(() => ({
			left: `${1 + v.value * (98 / r.tabs.length)}%`,
			width: `${98 / r.tabs.length}%`
		})), S = a(() => h.value ? {
			transform: `translate3d(${h.value.left}px, ${r.variant === "underline" ? h.value.top + h.value.height - 2 : h.value.top}px, 0)`,
			width: `${h.value.width}px`,
			height: `${r.variant === "underline" ? 2 : h.value.height}px`
		} : {});
		function w(e, t) {
			let n = v.value === t, i = r.variant === "underline" ? n && !e.disabled && !h.value ? "border-primary-active-light dark:border-primary-active-dark" : "border-transparent" : "";
			return e.disabled ? [i, "cursor-not-allowed text-tabs-text-disabled-light dark:text-tabs-text-disabled-dark"] : r.variant === "underline" ? [i, n ? "cursor-pointer text-tabs-underline-text-active-light dark:text-tabs-underline-text-active-dark" : "cursor-pointer text-tabs-underline-text-inactive-light hover:bg-tabs-underline-bg-hover-light hover:text-tabs-underline-text-hover-light dark:text-tabs-underline-text-inactive-dark dark:hover:bg-tabs-underline-bg-hover-dark dark:hover:text-tabs-underline-text-hover-dark"] : r.variant === "pills" ? n ? ["cursor-pointer text-tabs-pills-text-active-light dark:text-tabs-pills-text-active-dark", !h.value && "bg-tabs-pills-bg-active-light hover:bg-tabs-pills-bg-active-hover-light dark:bg-tabs-pills-bg-active-dark dark:hover:bg-tabs-pills-bg-active-hover-dark"] : "cursor-pointer text-tabs-pills-text-inactive-light hover:bg-tabs-pills-bg-inactive-hover-light hover:text-tabs-pills-text-inactive-hover-light dark:text-tabs-pills-text-inactive-dark dark:hover:bg-tabs-pills-bg-inactive-hover-dark dark:hover:text-tabs-pills-text-inactive-hover-dark" : n ? "cursor-pointer text-tabs-segmented-text-active-light dark:text-tabs-segmented-text-active-dark" : "cursor-pointer text-tabs-segmented-text-inactive-light hover:text-tabs-segmented-text-inactive-hover-light dark:text-tabs-segmented-text-inactive-dark dark:hover:text-tabs-segmented-text-inactive-hover-dark";
		}
		function E() {
			if (r.variant === "segmented" || !y.value || y.value.disabled) {
				h.value = null;
				return;
			}
			let e = p.value?.querySelectorAll("[role=\"tab\"]")[v.value];
			if (!e || !e.offsetWidth || !e.offsetHeight) {
				h.value = null;
				return;
			}
			let t = {
				left: e.offsetLeft,
				top: e.offsetTop,
				width: e.offsetWidth,
				height: e.offsetHeight
			}, n = h.value;
			(!n || n.left !== t.left || n.top !== t.top || n.width !== t.width || n.height !== t.height) && (h.value = t);
		}
		O(E), K([
			v,
			() => r.variant,
			() => r.tabs.map((e) => [
				e.id,
				e.label,
				e.icon,
				e.disabled
			])
		], E, { flush: "post" }), he(a(() => r.variant === "segmented" ? [] : [p.value, ...m.value]), E, { box: "border-box" });
		function D(e) {
			!r.tabs[e] || r.tabs[e].disabled || v.value !== e && (v.value = e, u("change", r.tabs[e], e));
		}
		function k(e, t) {
			let n = r.tabs.flatMap((e, t) => e.disabled ? [] : [t]);
			if (!n.length) return;
			let i = n.indexOf(t), a;
			switch (e.key) {
				case "ArrowRight":
					a = n[(i + 1) % n.length];
					break;
				case "ArrowLeft":
					a = n[(i - 1 + n.length) % n.length];
					break;
				case "Home":
					a = n[0];
					break;
				case "End":
					a = n[n.length - 1];
					break;
				default: return;
			}
			e.preventDefault(), D(a), p.value?.querySelectorAll("[role=\"tab\"]")[a]?.focus();
		}
		return (t, r) => (j(), c("div", jm, [l("div", { class: C(e.variant === "segmented" ? "h-16 flex items-center transition-transform duration-300" : ["flex items-center", e.variant === "underline" && "overflow-x-auto"]) }, [l("div", {
			ref_key: "tabList",
			ref: p,
			role: "tablist",
			"aria-label": e.label,
			class: C(["relative flex", g.value])
		}, [
			e.variant === "segmented" && y.value ? (j(), c("div", {
				key: 0,
				"aria-hidden": "true",
				class: "absolute top-1 bottom-1 rounded-lg bg-tabs-segmented-indicator-bg-light dark:bg-tabs-segmented-indicator-bg-dark shadow-sm transition-all duration-300 ease-in-out motion-reduce:transition-none",
				style: T(x.value)
			}, null, 4)) : s("", !0),
			e.variant !== "segmented" && h.value ? (j(), c("div", {
				key: 1,
				"data-tabs-indicator": e.variant,
				"aria-hidden": "true",
				class: C(["pointer-events-none absolute left-0 top-0 transition-all duration-300 ease-in-out motion-reduce:transition-none", e.variant === "pills" ? "bg-tabs-pills-bg-active-light dark:bg-tabs-pills-bg-active-dark pill-indicator rounded-xl" : "bg-tabs-underline-indicator-bg-light dark:bg-tabs-underline-indicator-bg-dark rounded-full"]),
				style: T(S.value)
			}, null, 14, Nm)) : s("", !0),
			(j(!0), c(n, null, I(e.tabs, (e, t) => (j(), c("button", {
				ref_for: !0,
				ref_key: "tabButtons",
				ref: m,
				key: e.id,
				id: `${U(d)}-tab-${t}`,
				type: "button",
				role: "tab",
				"aria-selected": v.value === t,
				"aria-controls": `${U(d)}-panel-${t}`,
				disabled: e.disabled,
				tabindex: t === b.value && !e.disabled ? 0 : -1,
				class: C(["cursor-pointer disabled:cursor-not-allowed relative z-10 inline-flex items-center justify-center gap-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tabs-ring-focus-light focus-visible:ring-offset-2 focus-visible:ring-offset-tabs-ring-offset-focus-light dark:focus-visible:ring-tabs-ring-focus-dark dark:focus-visible:ring-offset-tabs-ring-offset-focus-dark motion-reduce:transition-none", [_.value, w(e, t)]]),
				onClick: (e) => D(t),
				onKeydown: (e) => k(e, t)
			}, [e.icon ? (j(), o(z(V(e.icon)), {
				key: 0,
				class: "h-4 w-4 shrink-0",
				"aria-hidden": "true",
				focusable: "false"
			})) : s("", !0), l("span", null, B(e.label), 1)], 42, Pm))), 128))
		], 10, Mm)], 2), l("div", Fm, [f(i, {
			name: "tab-content",
			mode: "out-in",
			appear: ""
		}, {
			default: q(() => [y.value ? (j(), c("div", {
				id: `${U(d)}-panel-${v.value}`,
				key: v.value,
				role: "tabpanel",
				"aria-labelledby": `${U(d)}-tab-${v.value}`,
				tabindex: "0",
				class: "tab-panel"
			}, [L(t.$slots, `tab-${v.value}`, {
				activeTab: e.tabs[v.value],
				activeTabIndex: v.value
			}, () => [r[0] ||= l("div", { class: "text-tabs-empty-text-light dark:text-tabs-empty-text-dark text-center py-8" }, " No content available for this tab ", -1)], !0)], 8, Im)) : s("", !0)]),
			_: 3
		})])]));
	}
}), [["__scopeId", "data-v-422287ea"]]), Rm = ["src", "alt"], zm = /* @__PURE__ */ p({
	__name: "UserAvatar",
	props: {
		imageUrl: { default: null },
		name: {},
		size: { default: "md" }
	},
	setup(e) {
		let t = a(() => {
			let t = e.name.trim().split(/\s+/).filter(Boolean);
			return t.length === 0 ? "?" : t.length >= 2 ? `${t[0].charAt(0)}${t[1].charAt(0)}`.toUpperCase() : t[0].charAt(0).toUpperCase();
		}), n = a(() => {
			switch (e.size) {
				case "sm": return "w-8 h-8";
				case "lg": return "w-12 h-12";
				case "xl": return "w-16 h-16";
				default: return "w-10 h-10";
			}
		}), r = a(() => {
			switch (e.size) {
				case "sm": return "text-xs";
				case "lg": return "text-base";
				case "xl": return "text-lg";
				default: return "text-sm";
			}
		});
		return (i, a) => (j(), c("div", { class: C([U(n), "rounded-full shrink-0 overflow-hidden"]) }, [e.imageUrl ? (j(), c("img", {
			key: 0,
			src: e.imageUrl,
			alt: e.name,
			class: "w-full h-full object-cover"
		}, null, 8, Rm)) : (j(), c("div", {
			key: 1,
			class: C(["w-full h-full flex items-center justify-center bg-avatar-bg-light dark:bg-avatar-bg-dark text-avatar-text-light dark:text-avatar-text-dark font-semibold", U(r)])
		}, B(U(t)), 3))], 2));
	}
}), Bm = { class: "flex -space-x-2" }, Vm = /* @__PURE__ */ p({
	__name: "UserAvatars",
	props: { users: {} },
	setup(e) {
		return (t, r) => (j(), c("div", Bm, [(j(!0), c(n, null, I(e.users, (t, n) => (j(), c("div", {
			key: n,
			class: "relative"
		}, [l("div", {
			class: "w-8 h-8 rounded-full bg-avatar-bg-light dark:bg-avatar-bg-dark flex items-center justify-center text-avatar-text-light dark:text-avatar-text-dark text-xs font-medium border-2 border-avatar-light dark:border-avatar-dark",
			style: T({ zIndex: e.users.length - n })
		}, B(t.initials), 5)]))), 128))]));
	}
}), Hm = { class: "flex items-center gap-2 sm:gap-3" }, Um = {
	key: 0,
	class: "absolute -top-1 -right-1 bg-danger-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-medium tabular-nums"
}, Wm = {
	key: 0,
	class: "absolute right-0 top-14 w-80 bg-profile-panel-bg-light dark:bg-profile-panel-bg-dark backdrop-blur-sm border border-default-light dark:border-default-dark/50 rounded-lg shadow-lg z-50"
}, Gm = { class: "max-h-96 overflow-y-auto" }, Km = {
	key: 0,
	class: "py-2 px-4 border-t border-default-light dark:border-default-dark text-center"
}, qm = { class: "w-10 h-10 bg-profile-avatar-bg-light dark:bg-profile-avatar-bg-dark rounded-full flex items-center justify-center sm:mr-3 overflow-hidden" }, Jm = { class: "text-profile-avatar-text-light dark:text-profile-avatar-text-dark text-lg" }, Ym = {
	class: "hidden sm:flex items-center",
	style: { gap: "0" }
}, Xm = { class: "mr-3" }, Zm = { class: "text-profile-name-text-light dark:text-profile-name-text-dark font-medium" }, Qm = { class: "flex items-center" }, $m = { class: "text-sm text-profile-role-text-light dark:text-profile-role-text-dark" }, eh = {
	key: 0,
	class: "absolute right-0 top-14 w-56 sm:w-full bg-profile-panel-bg-light dark:bg-profile-panel-bg-dark backdrop-blur-sm border border-default-light dark:border-default-dark/50 rounded-lg shadow-lg z-50"
}, th = { class: "py-2" }, nh = /* @__PURE__ */ p({
	__name: "UserProfileDropdown",
	props: {
		userName: {},
		userInitials: {},
		userRole: {},
		menuItems: {},
		showNotifications: {
			type: Boolean,
			default: !0
		},
		unreadNotificationsCount: { default: 0 }
	},
	emits: [
		"bell-click",
		"panel-open",
		"mark-all-read"
	],
	setup(e, { emit: t }) {
		let r = t;
		$p();
		let i = F(!1), a = F(null), u = F(!1), d = F(null);
		function p() {
			i.value = !i.value, i.value && (u.value = !1);
		}
		function m() {
			i.value = !1;
		}
		function h(e) {
			m(), e.onClick?.();
		}
		function g() {
			if (r("bell-click"), Xp.value) return;
			let e = u.value;
			_(), !e && u.value && r("panel-open");
		}
		function _() {
			u.value = !u.value, u.value && (i.value = !1);
		}
		function v() {
			u.value = !1;
		}
		fe(a, m), fe(d, v);
		function y(e) {
			e.key === "Escape" && (i.value && m(), u.value && v());
		}
		return O(() => {
			window.addEventListener("keydown", y);
		}), E(() => {
			window.removeEventListener("keydown", y);
		}), (t, m) => {
			let _ = zt, v = lf;
			return j(), c("div", Hm, [e.showNotifications ? (j(), c("div", {
				key: 0,
				class: "relative",
				ref_key: "notificationDropdownRef",
				ref: d
			}, [l("button", {
				onClick: oe(g, ["stop"]),
				class: "w-10 h-10 rounded-lg flex items-center justify-center transition-colors bg-profile-notification-trigger-bg-light hover:bg-profile-notification-trigger-bg-hover-light dark:bg-profile-notification-trigger-bg-dark dark:hover:bg-profile-notification-trigger-bg-hover-dark relative cursor-pointer",
				"aria-label": "Show notifications"
			}, [f(U(je), { class: "w-5 h-5 text-profile-notification-trigger-icon-text-light dark:text-profile-notification-trigger-icon-text-dark" }), e.unreadNotificationsCount > 0 ? (j(), c("div", Um, B(e.unreadNotificationsCount > 9 ? "9+" : e.unreadNotificationsCount), 1)) : s("", !0)]), f(_, null, {
				default: q(() => [u.value && !U(Xp) ? (j(), c("div", Wm, [
					m[1] ||= l("div", { class: "py-2 px-4 border-b border-default-light dark:border-default-dark text-sm text-profile-notification-title-text-light dark:text-profile-notification-title-text-dark font-semibold" }, " Notificaciones ", -1),
					l("div", Gm, [L(t.$slots, "notifications")]),
					e.unreadNotificationsCount > 0 ? (j(), c("div", Km, [l("button", {
						onClick: m[0] ||= (e) => r("mark-all-read"),
						class: "text-xs font-medium text-primary-600 dark:text-primary-400 hover:underline focus:outline-none cursor-pointer"
					}, " Marcar todo como leído ")])) : s("", !0)
				])) : s("", !0)]),
				_: 3
			})], 512)) : s("", !0), l("div", {
				class: "items-center cursor-pointer relative",
				ref_key: "profileDropdownRef",
				ref: a
			}, [l("div", {
				class: "flex items-center",
				onClick: p
			}, [
				l("div", qm, [L(t.$slots, "avatar", {}, () => [l("span", Jm, B(e.userInitials), 1)])]),
				l("div", Ym, [l("div", Xm, [l("div", Zm, B(e.userName), 1), l("div", Qm, [l("span", $m, B(e.userRole), 1)])]), f(U(Ne), { class: C(["w-4 h-4 text-profile-chevron-text-light dark:text-profile-chevron-text-dark", i.value ? "rotate-180 transition-transform duration-200" : "transition-transform duration-200"]) }, null, 8, ["class"])]),
				f(U(Ne), { class: C(["sm:hidden w-4 h-4 text-profile-chevron-text-light dark:text-profile-chevron-text-dark ml-2", i.value ? "rotate-180 transition-transform duration-200" : "transition-transform duration-200"]) }, null, 8, ["class"])
			]), f(_, null, {
				default: q(() => [i.value ? (j(), c("div", eh, [l("ul", th, [(j(!0), c(n, null, I(e.menuItems, (e) => (j(), o(v, {
					key: e.label,
					label: e.label,
					icon: e.icon,
					class: C(e.class),
					to: e.to,
					onClick: (t) => h(e)
				}, null, 8, [
					"label",
					"icon",
					"class",
					"to",
					"onClick"
				]))), 128))])])) : s("", !0)]),
				_: 1
			})], 512)]);
		};
	}
}), rh = { class: "flex items-start justify-between gap-4 flex-col md:flex-row" }, ih = { class: "space-y-2" }, ah = { class: "text-3xl font-bold text-view-header-title-text-light dark:text-view-header-title-text-dark" }, oh = { class: "flex flex-col items-start gap-2 md:flex-row md:items-center" }, sh = { class: "text-view-header-subtitle-text-light dark:text-view-header-subtitle-text-dark text-sm" }, ch = { class: "flex items-center space-x-3" }, lh = /* @__PURE__ */ p({
	__name: "ViewHeader",
	props: {
		subtitle: {},
		title: {},
		badgeText: {}
	},
	setup(e) {
		return (t, n) => {
			let r = ot;
			return j(), c("div", null, [l("div", rh, [l("div", ih, [l("h1", ah, B(e.title), 1), l("div", oh, [l("span", sh, B(e.subtitle), 1), e.badgeText ? (j(), o(r, {
				key: 0,
				variant: "neutral",
				text: "sm"
			}, {
				default: q(() => [d(B(e.badgeText), 1)]),
				_: 1
			})) : s("", !0)])]), l("div", ch, [L(t.$slots, "right")])])]);
		};
	}
}), uh = { class: "flex items-start gap-3 p-4 rounded-lg border border-warning-muted-light dark:border-warning-muted-dark bg-warning-50 dark:bg-warning-500/15" }, dh = { class: "flex-1 text-sm text-warning-700 dark:text-warning-300" }, fh = /* @__PURE__ */ p({
	__name: "WarningAlert",
	setup(e) {
		return (e, t) => (j(), c("div", uh, [f(U(ke), { class: "w-5 h-5 text-warning-600 dark:text-warning-400 shrink-0 mt-0.5" }), l("div", dh, [L(e.$slots, "default")])]));
	}
});
//#endregion
export { Xe as Alert, ot as Badge, $e as BaseButton, tt as BaseButtonIcon, ht as BottomModal, at as Breadcrumb, xt as Card, Ot as CardPaginations, kt as CollapseTransition, of as ConfirmationModal, Zf as DataTable, jt as Divider, df as Dropdown, zt as DropdownAnimation, lf as DropdownItem, $f as DropdownMenu, rf as FormInput, sp as FormSelect, fp as FormTextarea, mp as HelpTooltip, hp as IconButton, _p as ImageLightbox, bp as InfoItem, Dp as Item, kp as List, Bt as LoadingSVG, Rt as Modal, Fp as Navbar, zp as RadioButton, cf as ResultCount, on as SearchableSelect, dm as Sidebar, Vp as SidebarItem, Yp as SidebarList, fm as SidebarNav, vm as SnackBar, mm as SnackBarItem, Tm as StatCard, Am as SwitchInput, xf as TableHeader, vf as TablePagination, wf as TableSkeleton, Lm as Tabs, zm as UserAvatar, Vm as UserAvatars, nh as UserProfileDropdown, lh as ViewHeader, fh as WarningAlert, Fd as initTheme, Qp as isDesktop, Xp as isMobile, Zp as isTablet, Wp as useActiveIndicator, gm as useMessages, $p as useMobile, Vt as useRequestKey, Up as useSidebar, Ef as useTable, Id as useTheme, e as yup };
