export type StoredReceipt = {
  orderNumber: string;
  createdAt: string;
  total: number;
  fullName: string;
  phone: string;
  wilaya: string;
  commune: string;
  address: string;
  productName: string;
  unitPrice: number;
  qty: number;
};

const key = (orderNumber: string) => `receipt:${orderNumber}`;

export function saveReceipt(receipt: StoredReceipt) {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(key(receipt.orderNumber), JSON.stringify(receipt));
  } catch {
    /* storage unavailable */
  }
}

export function loadReceipt(orderNumber: string): StoredReceipt | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(key(orderNumber));
    return raw ? (JSON.parse(raw) as StoredReceipt) : null;
  } catch {
    return null;
  }
}