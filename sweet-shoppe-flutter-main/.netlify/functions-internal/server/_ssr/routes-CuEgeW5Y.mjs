import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { l as products, o as STORE_NAME, s as formatDA } from "./router-BLMntFqY.mjs";
import { t as StoreLayout } from "./StoreLayout-CE8WmH-y.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CuEgeW5Y.js
var import_jsx_runtime = require_jsx_runtime();
function Index() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(StoreLayout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "relative overflow-hidden bg-brand-soft/70",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-4 py-16 text-center md:py-24",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary",
						children: "الدفع عند الاستلام 🚚"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "mt-5 font-display text-4xl font-black leading-tight text-brand-deep md:text-6xl",
						children: [
							"منتجات طبيعية ",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "bg-gradient-to-l from-primary to-brand-deep bg-clip-text text-transparent",
								children: "تهتم بصحتك وجمالك"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mx-auto mt-5 max-w-xl text-base text-muted-foreground md:text-lg",
						children: [STORE_NAME, " يقدم لك منتجات مختارة بعناية، توصيل لكل ولايات الوطن وتخلص عند الاستلام."]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#products",
						className: "gradient-brand shadow-soft mt-8 inline-flex items-center justify-center rounded-full px-8 py-3 text-base font-bold text-primary-foreground transition-transform hover:scale-105",
						children: "اكتشف المنتجات"
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mx-auto max-w-6xl px-4 py-8",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 gap-4 sm:grid-cols-3",
				children: [
					{
						t: "توصيل لكل الولايات",
						d: "58 ولاية عبر الوطن"
					},
					{
						t: "الدفع عند الاستلام",
						d: "تخلص كي توصلك السلعة"
					},
					{
						t: "منتجات أصلية",
						d: "مضمونة 100%"
					}
				].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-border bg-card p-5 text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-lg font-bold text-brand-deep",
						children: f.t
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: f.d
					})]
				}, f.t))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "products",
			className: "mx-auto max-w-6xl px-4 py-12",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-3xl font-black text-brand-deep",
				children: "منتجاتنا"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4",
				children: products.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/produit/$slug",
					params: { slug: p.slug },
					className: "group overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-soft",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "aspect-square overflow-hidden bg-brand-soft",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: p.image,
							alt: p.name,
							width: 1024,
							height: 1024,
							loading: i === 0 ? "eager" : "lazy",
							className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-lg font-bold text-foreground",
								children: p.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: p.tagline
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-lg font-extrabold text-primary",
									children: formatDA(p.price)
								}), p.oldPrice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm text-muted-foreground line-through",
									children: formatDA(p.oldPrice)
								}) : null]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "gradient-brand mt-4 block rounded-full py-2 text-center text-sm font-bold text-primary-foreground",
								children: "اطلب الآن"
							})
						]
					})]
				}, p.slug))
			})]
		})
	] });
}
//#endregion
export { Index as component };
