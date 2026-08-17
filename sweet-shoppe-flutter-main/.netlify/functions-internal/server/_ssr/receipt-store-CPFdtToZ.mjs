//#region node_modules/.nitro/vite/services/ssr/assets/receipt-store-CPFdtToZ.js
var key = (orderNumber) => `receipt:${orderNumber}`;
function saveReceipt(receipt) {
	if (typeof window === "undefined") return;
	try {
		window.sessionStorage.setItem(key(receipt.orderNumber), JSON.stringify(receipt));
	} catch {}
}
function loadReceipt(orderNumber) {
	if (typeof window === "undefined") return null;
	try {
		const raw = window.sessionStorage.getItem(key(orderNumber));
		return raw ? JSON.parse(raw) : null;
	} catch {
		return null;
	}
}
//#endregion
export { saveReceipt as n, loadReceipt as t };
