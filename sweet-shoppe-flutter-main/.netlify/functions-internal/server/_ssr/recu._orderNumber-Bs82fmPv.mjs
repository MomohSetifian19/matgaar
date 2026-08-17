import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as Route, o as STORE_NAME, s as formatDA } from "./router-BLMntFqY.mjs";
import { t as StoreLayout } from "./StoreLayout-CE8WmH-y.mjs";
import { t as loadReceipt } from "./receipt-store-CPFdtToZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/recu._orderNumber-Bs82fmPv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Row({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-start justify-between gap-4 border-b border-dashed border-primary/20 py-2.5 text-sm last:border-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-left font-semibold",
			children: value
		})]
	});
}
function ReceiptPage() {
	const { orderNumber } = Route.useParams();
	const [receipt, setReceipt] = (0, import_react.useState)(null);
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setReceipt(loadReceipt(orderNumber));
		setReady(true);
	}, [orderNumber]);
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoreLayout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto max-w-2xl px-4 py-20 text-center text-muted-foreground",
		children: "جاري تحميل الوصل..."
	}) });
	if (!receipt) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoreLayout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-2xl px-4 py-20 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-2xl font-black text-brand-deep",
				children: "الوصل غير متوفر"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-sm text-muted-foreground",
				children: [
					"لم نعثر على تفاصيل الطلب رقم ",
					orderNumber,
					" على هذا الجهاز."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "gradient-brand mt-6 inline-block rounded-full px-6 py-3 text-sm font-bold text-primary-foreground",
				children: "العودة للمتجر"
			})
		]
	}) });
	const date = new Date(receipt.createdAt);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoreLayout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto max-w-2xl px-4 py-8 md:py-12",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "shadow-soft overflow-hidden rounded-3xl border border-primary/25 bg-card print:border-0 print:shadow-none",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "gradient-brand px-6 py-7 text-center text-primary-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/20 text-2xl",
						children: "✓"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display mt-3 text-2xl font-black",
						children: "تم تأكيد طلبك"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm opacity-90",
						children: [STORE_NAME, " — سنتصل بك قريباً لتأكيد التوصيل"]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6 p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-2 rounded-2xl bg-brand-soft/60 p-4 sm:flex-row sm:items-center sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "رقم الطلب"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-lg font-extrabold text-primary",
							children: receipt.orderNumber
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sm:text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "تاريخ ووقت الطلب"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold",
								children: date.toLocaleString("fr-DZ")
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display mb-2 text-sm font-black text-brand-deep",
						children: "معلومات العميل"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border px-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "الاسم واللقب",
								value: receipt.fullName
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "رقم الهاتف",
								value: receipt.phone
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "الولاية",
								value: receipt.wilaya
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "البلدية",
								value: receipt.commune
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "العنوان",
								value: receipt.address
							})
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display mb-2 text-sm font-black text-brand-deep",
						children: "تفاصيل الطلب"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-hidden rounded-2xl border border-border",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
								className: "bg-brand-soft/60 text-xs text-muted-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-3 py-2 text-right font-semibold",
										children: "المنتج"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-3 py-2 text-center font-semibold",
										children: "الكمية"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-3 py-2 text-left font-semibold",
										children: "السعر"
									})
								] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-t border-border",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-3 font-semibold",
										children: receipt.productName
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-3 text-center",
										children: receipt.qty
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-3 text-left",
										children: formatDA(receipt.unitPrice)
									})
								]
							}) })]
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between rounded-2xl bg-brand-soft px-4 py-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-bold",
							children: "المبلغ الإجمالي"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xl font-extrabold text-primary",
							children: formatDA(receipt.total)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-center text-xs text-muted-foreground",
						children: "الدفع عند الاستلام — احتفظ برقم الطلب لمتابعة طلبيتك."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3 sm:flex-row print:hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => window.print(),
							className: "w-full rounded-full border border-primary/40 py-3 text-sm font-bold text-primary transition-colors hover:bg-accent",
							children: "طباعة الوصل"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							className: "gradient-brand w-full rounded-full py-3 text-center text-sm font-black text-primary-foreground",
							children: "مواصلة التسوق"
						})]
					})
				]
			})]
		})
	}) });
}
//#endregion
export { ReceiptPage as component };
