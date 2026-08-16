import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { StoreLayout } from "@/components/StoreLayout";
import { formatDA, STORE_NAME } from "@/lib/store-data";
import { loadReceipt, type StoredReceipt } from "@/lib/receipt-store";

export const Route = createFileRoute("/recu/$orderNumber")({
  head: () => ({
    meta: [
      { title: `وصل الطلب | ${STORE_NAME}` },
      { name: "description", content: "وصل تأكيد الطلب: تفاصيل المنتج، الكمية، السعر، المجموع ومعلومات التوصيل." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: `وصل الطلب | ${STORE_NAME}` },
      { property: "og:description", content: "وصل تأكيد الطلب مع كل تفاصيل التوصيل والمبلغ الإجمالي." },
    ],
  }),
  component: ReceiptPage,
});

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-dashed border-primary/20 py-2.5 text-sm last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-left font-semibold">{value}</span>
    </div>
  );
}

function ReceiptPage() {
  const { orderNumber } = Route.useParams();
  const [receipt, setReceipt] = useState<StoredReceipt | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReceipt(loadReceipt(orderNumber));
    setReady(true);
  }, [orderNumber]);

  if (!ready) {
    return (
      <StoreLayout>
        <div className="mx-auto max-w-2xl px-4 py-20 text-center text-muted-foreground">جاري تحميل الوصل...</div>
      </StoreLayout>
    );
  }

  if (!receipt) {
    return (
      <StoreLayout>
        <div className="mx-auto max-w-2xl px-4 py-20 text-center">
          <h1 className="font-display text-2xl font-black text-brand-deep">الوصل غير متوفر</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            لم نعثر على تفاصيل الطلب رقم {orderNumber} على هذا الجهاز.
          </p>
          <Link
            to="/"
            className="gradient-brand mt-6 inline-block rounded-full px-6 py-3 text-sm font-bold text-primary-foreground"
          >
            العودة للمتجر
          </Link>
        </div>
      </StoreLayout>
    );
  }

  const date = new Date(receipt.createdAt);

  return (
    <StoreLayout>
      <div className="mx-auto max-w-2xl px-4 py-8 md:py-12">
        <div className="shadow-soft overflow-hidden rounded-3xl border border-primary/25 bg-card print:border-0 print:shadow-none">
          <div className="gradient-brand px-6 py-7 text-center text-primary-foreground">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/20 text-2xl">✓</div>
            <h1 className="font-display mt-3 text-2xl font-black">تم تأكيد طلبك</h1>
            <p className="mt-1 text-sm opacity-90">{STORE_NAME} — سنتصل بك قريباً لتأكيد التوصيل</p>
          </div>

          <div className="space-y-6 p-6">
            <div className="flex flex-col gap-2 rounded-2xl bg-brand-soft/60 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs text-muted-foreground">رقم الطلب</p>
                <p className="text-lg font-extrabold text-primary">{receipt.orderNumber}</p>
              </div>
              <div className="sm:text-left">
                <p className="text-xs text-muted-foreground">تاريخ ووقت الطلب</p>
                <p className="font-semibold">{date.toLocaleString("fr-DZ")}</p>
              </div>
            </div>

            <section>
              <h2 className="font-display mb-2 text-sm font-black text-brand-deep">معلومات العميل</h2>
              <div className="rounded-2xl border border-border px-4">
                <Row label="الاسم واللقب" value={receipt.fullName} />
                <Row label="رقم الهاتف" value={receipt.phone} />
                <Row label="الولاية" value={receipt.wilaya} />
                <Row label="البلدية" value={receipt.commune} />
                <Row label="العنوان" value={receipt.address} />
              </div>
            </section>

            <section>
              <h2 className="font-display mb-2 text-sm font-black text-brand-deep">تفاصيل الطلب</h2>
              <div className="overflow-hidden rounded-2xl border border-border">
                <table className="w-full text-sm">
                  <thead className="bg-brand-soft/60 text-xs text-muted-foreground">
                    <tr>
                      <th className="px-3 py-2 text-right font-semibold">المنتج</th>
                      <th className="px-3 py-2 text-center font-semibold">الكمية</th>
                      <th className="px-3 py-2 text-left font-semibold">السعر</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-border">
                      <td className="px-3 py-3 font-semibold">{receipt.productName}</td>
                      <td className="px-3 py-3 text-center">{receipt.qty}</td>
                      <td className="px-3 py-3 text-left">{formatDA(receipt.unitPrice)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <div className="flex items-center justify-between rounded-2xl bg-brand-soft px-4 py-4">
              <span className="font-bold">المبلغ الإجمالي</span>
              <span className="text-xl font-extrabold text-primary">{formatDA(receipt.total)}</span>
            </div>

            <p className="text-center text-xs text-muted-foreground">
              الدفع عند الاستلام — احتفظ برقم الطلب لمتابعة طلبيتك.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row print:hidden">
              <button
                type="button"
                onClick={() => window.print()}
                className="w-full rounded-full border border-primary/40 py-3 text-sm font-bold text-primary transition-colors hover:bg-accent"
              >
                طباعة الوصل
              </button>
              <Link
                to="/"
                className="gradient-brand w-full rounded-full py-3 text-center text-sm font-black text-primary-foreground"
              >
                مواصلة التسوق
              </Link>
            </div>
          </div>
        </div>
      </div>
    </StoreLayout>
  );
}
