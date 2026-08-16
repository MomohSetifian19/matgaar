import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const orderSchema = z.object({
  fullName: z.string().trim().min(3).max(80),
  phone: z.string().trim().regex(/^0[5-7][0-9]{8}$/),
  wilaya: z.string().trim().min(2).max(60),
  commune: z.string().trim().min(2).max(80),
  address: z.string().trim().min(5).max(200),
  productName: z.string().trim().min(1).max(120),
  unitPrice: z.number().int().nonnegative().max(100000000),
  qty: z.number().int().min(1).max(50),
});

const TELEGRAM_CHAT_ID = "6520408250";

const formatDA = (n: number) => `${n.toLocaleString("fr-DZ")} دج`;

export const sendOrder = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => orderSchema.parse(input))
  .handler(async ({ data }) => {
    const token = process.env["TELEGRAM_BOT_TOKEN"];
    if (!token) throw new Error("TELEGRAM_BOT_TOKEN is not configured");

    const total = data.unitPrice * data.qty;
    const createdAt = new Date().toISOString();
    const orderNumber = `BS-${Date.now().toString(36).toUpperCase()}`;

    const esc = (v: string) =>
      v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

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
      `💰 المجموع: <b>${formatDA(total)}</b>`,
    ].join("\n");

    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text, parse_mode: "HTML" }),
    });

    if (!res.ok) {
      const body = await res.text();
      console.error(`Telegram sendMessage failed [${res.status}]: ${body}`);
      throw new Error("تعذّر إرسال الطلب، حاول مرة أخرى");
    }

    return { orderNumber, createdAt, total };
  });
