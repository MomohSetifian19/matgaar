import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { D as isRedirect, _ as useRouter, g as useNavigate, h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { i as getServerFnById, r as createServerFn, t as TSS_SERVER_FUNCTION } from "./server-JlEDBq1K2.mjs";
import { n as objectType, r as stringType, t as numberType } from "../_libs/zod.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { c as getCommunes, l as products, r as Route$1, s as formatDA, u as wilayas } from "./router-BLMntFqY.mjs";
import { t as StoreLayout } from "./StoreLayout-CE8WmH-y.mjs";
import { n as saveReceipt } from "./receipt-store-CPFdtToZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/produit._slug-CgTgFSMw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function useServerFn(serverFn) {
	const router = useRouter();
	return import_react.useCallback(async (...args) => {
		try {
			const res = await serverFn(...args);
			if (isRedirect(res)) throw res;
			return res;
		} catch (err) {
			if (isRedirect(err)) {
				err.options._fromLocation = router.stores.location.get();
				return router.navigate(router.resolveRedirect(err).options);
			}
			throw err;
		}
	}, [router, serverFn]);
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var orderSchema = objectType({
	fullName: stringType().trim().min(3).max(80),
	phone: stringType().trim().regex(/^0[5-7][0-9]{8}$/),
	wilaya: stringType().trim().min(2).max(60),
	commune: stringType().trim().min(2).max(80),
	address: stringType().trim().min(5).max(200),
	productName: stringType().trim().min(1).max(120),
	unitPrice: numberType().int().nonnegative().max(1e8),
	qty: numberType().int().min(1).max(50)
});
var sendOrder = createServerFn({ method: "POST" }).inputValidator((input) => orderSchema.parse(input)).handler(createSsrRpc("2f8fc4b7652b6a1e1e7da89591e978abe9ea2a5d160d0b9a4c4f0663735d02b2"));
var schema = objectType({
	fullName: stringType().trim().min(3, "المرجو كتابة الاسم واللقب").max(80),
	phone: stringType().trim().regex(/^0[5-7][0-9]{8}$/, "رقم الهاتف غير صحيح (مثال: 0555123456)"),
	wilaya: stringType().trim().min(2, "المرجو اختيار الولاية"),
	commune: stringType().trim().min(2, "المرجو اختيار البلدية").max(80),
	address: stringType().trim().min(5, "المرجو كتابة العنوان / الشارع").max(200)
});
var emptyForm = {
	fullName: "",
	phone: "",
	wilaya: "",
	commune: "",
	address: ""
};
var inputClass = "w-full rounded-xl border border-input bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-ring/30";
function OrderForm({ product, qty }) {
	const [form, setForm] = (0, import_react.useState)(emptyForm);
	const [errors, setErrors] = (0, import_react.useState)({});
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [communeQuery, setCommuneQuery] = (0, import_react.useState)("");
	const [communeOpen, setCommuneOpen] = (0, import_react.useState)(false);
	const submitOrder = useServerFn(sendOrder);
	const navigate = useNavigate();
	const total = product.price * qty;
	const communes = (0, import_react.useMemo)(() => getCommunes(form.wilaya), [form.wilaya]);
	const filteredCommunes = (0, import_react.useMemo)(() => {
		const q = communeQuery.trim();
		if (!q) return communes;
		return communes.filter((c) => c.includes(q));
	}, [communes, communeQuery]);
	const submit = async (e) => {
		e.preventDefault();
		const result = schema.safeParse(form);
		if (!result.success) {
			const next = {};
			for (const issue of result.error.issues) next[String(issue.path[0])] = issue.message;
			setErrors(next);
			return;
		}
		setErrors({});
		setLoading(true);
		try {
			const d = result.data;
			const res = await submitOrder({ data: {
				...d,
				productName: product.name,
				unitPrice: product.price,
				qty
			} });
			saveReceipt({
				...d,
				...res,
				productName: product.name,
				unitPrice: product.price,
				qty
			});
			setForm(emptyForm);
			setCommuneQuery("");
			toast.success("تم إرسال طلبك بنجاح ✅");
			await navigate({
				to: "/recu/$orderNumber",
				params: { orderNumber: res.orderNumber }
			});
		} catch {
			toast.error("تعذّر إرسال الطلب، المرجو المحاولة مرة أخرى");
		} finally {
			setLoading(false);
		}
	};
	const field = (name) => ({
		value: form[name],
		onChange: (e) => setForm((f) => ({
			...f,
			[name]: e.target.value
		}))
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: submit,
		className: "shadow-soft rounded-3xl border border-primary/25 bg-card p-6",
		id: "order",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-xl font-black text-brand-deep",
				children: "اطلب الآن — الدفع عند الاستلام"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: "عمّر المعلومات وسنتصل بك لتأكيد الطلب."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "mb-1 block text-sm font-semibold",
							htmlFor: "fullName",
							children: "الاسم واللقب"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "fullName",
							className: inputClass,
							placeholder: "مثال: أمين بن علي",
							...field("fullName")
						}),
						errors["fullName"] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-destructive",
							children: errors["fullName"]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "mb-1 block text-sm font-semibold",
							htmlFor: "phone",
							children: "رقم الهاتف"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "phone",
							inputMode: "tel",
							className: inputClass,
							placeholder: "0555123456",
							...field("phone")
						}),
						errors["phone"] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-destructive",
							children: errors["phone"]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "mb-1 block text-sm font-semibold",
							htmlFor: "wilaya",
							children: "الولاية"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							id: "wilaya",
							className: inputClass,
							value: form.wilaya,
							onChange: (e) => {
								setForm((f) => ({
									...f,
									wilaya: e.target.value,
									commune: ""
								}));
								setCommuneQuery("");
								setCommuneOpen(false);
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "اختر الولاية"
							}), wilayas.map((w, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: w,
								children: [
									i + 1,
									" - ",
									w
								]
							}, w))]
						}),
						errors["wilaya"] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-destructive",
							children: errors["wilaya"]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "mb-1 block text-sm font-semibold",
							htmlFor: "commune",
							children: "البلدية"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "commune",
								autoComplete: "off",
								disabled: !form.wilaya,
								className: `${inputClass} disabled:cursor-not-allowed disabled:opacity-60`,
								placeholder: form.wilaya ? "ابحث عن البلدية..." : "اختر الولاية أولاً",
								value: communeOpen ? communeQuery : form.commune || communeQuery,
								onFocus: () => setCommuneOpen(true),
								onChange: (e) => {
									setCommuneQuery(e.target.value);
									setCommuneOpen(true);
									setForm((f) => ({
										...f,
										commune: ""
									}));
								},
								onBlur: () => window.setTimeout(() => setCommuneOpen(false), 150)
							}), communeOpen && form.wilaya && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "shadow-soft absolute z-30 mt-1 max-h-60 w-full overflow-y-auto rounded-xl border border-border bg-card py-1",
								children: [filteredCommunes.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: "px-4 py-2 text-sm text-muted-foreground",
									children: "لا توجد نتائج"
								}), filteredCommunes.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "w-full px-4 py-2 text-right text-sm transition-colors hover:bg-accent",
									onMouseDown: (ev) => ev.preventDefault(),
									onClick: () => {
										setForm((f) => ({
											...f,
											commune: c
										}));
										setCommuneQuery(c);
										setCommuneOpen(false);
									},
									children: c
								}) }, c))]
							})]
						}),
						errors["commune"] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-destructive",
							children: errors["commune"]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "mb-1 block text-sm font-semibold",
							htmlFor: "address",
							children: "العنوان / الشارع"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "address",
							className: inputClass,
							placeholder: "الحي، الشارع، رقم المنزل...",
							...field("address")
						}),
						errors["address"] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-destructive",
							children: errors["address"]
						})
					] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 flex items-center justify-between rounded-2xl bg-brand-soft px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm font-semibold",
					children: "المجموع"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-lg font-extrabold text-primary",
					children: formatDA(total)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "submit",
				disabled: loading,
				className: "gradient-brand mt-5 w-full rounded-full py-3.5 text-base font-black text-primary-foreground transition-transform hover:scale-[1.02] disabled:opacity-60",
				children: loading ? "جاري الإرسال..." : "تأكيد الطلب"
			})
		]
	});
}
function ProductPage() {
	const product = Route$1.useLoaderData();
	const [qty, setQty] = (0, import_react.useState)(1);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoreLayout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "text-sm text-muted-foreground hover:text-primary",
				children: "← رجوع للمنتجات"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid grid-cols-1 gap-10 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "aspect-square overflow-hidden rounded-3xl border border-border bg-brand-soft",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: product.image,
						alt: product.name,
						width: 1024,
						height: 1024,
						className: "h-full w-full object-cover object-center"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-3xl font-black text-brand-deep md:text-4xl",
						children: product.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-muted-foreground",
						children: product.tagline
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-3xl font-extrabold text-primary",
							children: formatDA(product.price)
						}), product.oldPrice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-lg text-muted-foreground line-through",
							children: formatDA(product.oldPrice)
						}) : null]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 leading-relaxed text-foreground/80",
						children: product.description
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-5 space-y-2",
						children: product.benefits.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-start gap-2 text-sm text-foreground/80",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-0.5 text-primary",
								children: "✔"
							}), b]
						}, b))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex items-center gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm font-semibold",
							children: "الكمية"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center rounded-full border border-border",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setQty((q) => Math.max(1, q - 1)),
									className: "px-4 py-2 text-lg text-primary",
									"aria-label": "تقليل",
									children: "−"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "w-10 text-center font-bold",
									children: qty
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setQty((q) => q + 1),
									className: "px-4 py-2 text-lg text-primary",
									"aria-label": "زيادة",
									children: "+"
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderForm, {
							product,
							qty
						})
					})
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl font-black text-brand-deep",
					children: "منتجات أخرى"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4",
					children: products.filter((p) => p.slug !== product.slug).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/produit/$slug",
						params: { slug: p.slug },
						className: "overflow-hidden rounded-2xl border border-border bg-card",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: p.image,
							alt: p.name,
							width: 1024,
							height: 1024,
							loading: "lazy",
							className: "aspect-square w-full object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-bold",
								children: p.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm font-extrabold text-primary",
								children: formatDA(p.price)
							})]
						})]
					}, p.slug))
				})]
			})
		]
	}) });
}
//#endregion
export { ProductPage as component };
