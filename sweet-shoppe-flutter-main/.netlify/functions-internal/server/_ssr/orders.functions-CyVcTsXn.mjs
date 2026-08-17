import { r as createServerFn, t as TSS_SERVER_FUNCTION } from "./server-JlEDBq1K2.mjs";
import { n as objectType, r as stringType, t as numberType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/orders.functions-CyVcTsXn.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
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
var TELEGRAM_CHAT_ID = "6520408250";
var formatDA = (n) => `${n.toLocaleString("fr-DZ")} دج`;
var sendOrder_createServerFn_handler = createServerRpc({
	id: "2f8fc4b7652b6a1e1e7da89591e978abe9ea2a5d160d0b9a4c4f0663735d02b2",
	name: "sendOrder",
	filename: "src/lib/orders.functions.ts"
}, (opts) => sendOrder.__executeServer(opts));
var sendOrder = createServerFn({ method: "POST" }).inputValidator((input) => orderSchema.parse(input)).handler(sendOrder_createServerFn_handler, async ({ data }) => {
	const token = process.env["TELEGRAM_BOT_TOKEN"];
	if (!token) throw new Error("TELEGRAM_BOT_TOKEN is not configured");
	const total = data.unitPrice * data.qty;
	const createdAt = (/* @__PURE__ */ new Date()).toISOString();
	const orderNumber = `BS-${Date.now().toString(36).toUpperCase()}`;
	const esc = (v) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
	const text = [
		"🌸 <b>طلبية جديدة</b>",
		`🧾 رقم الطلب: <b>${orderNumber}</b>`,
		"———",
		`👤 الاسم واللقب: ${esc(data.fullName)}`,
		`📞 الهاتف: ${esc(data.phone)}`,
		`📍 الولاية: ${esc(data.wilaya)}`,
		`🏘️ البلدية: ${esc(data.commune)}`,
		`🏠 العنوان: ${esc(data.address)}`,
		"———",
		`🛍️ المنتج: ${esc(data.productName)}`,
		`🔢 الكمية: ${data.qty}`,
		`💵 سعر الوحدة: ${formatDA(data.unitPrice)}`,
		`💰 المجموع: <b>${formatDA(total)}</b>`
	].join("\n");
	const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({
			chat_id: TELEGRAM_CHAT_ID,
			text,
			parse_mode: "HTML"
		})
	});
	if (!res.ok) {
		const body = await res.text();
		console.error(`Telegram sendMessage failed [${res.status}]: ${body}`);
		throw new Error("تعذّر إرسال الطلب، حاول مرة أخرى");
	}
	return {
		orderNumber,
		createdAt,
		total
	};
});
//#endregion
export { sendOrder_createServerFn_handler };
