import { useMemo, useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { useServerFn } from "@tanstack/react-start";
import { useNavigate } from "@tanstack/react-router";
import { formatDA, wilayas, type Product } from "@/lib/store-data";
import { getCommunes } from "@/lib/dz-locations";
import { saveReceipt } from "@/lib/receipt-store";
import { sendOrder } from "@/lib/orders.functions";

const schema = z.object({
  fullName: z.string().trim().min(3, "المرجو كتابة الاسم واللقب").max(80),
  phone: z
    .string()
    .trim()
    .regex(/^0[5-7][0-9]{8}$/, "رقم الهاتف غير صحيح (مثال: 0555123456)"),
  wilaya: z.string().trim().min(2, "المرجو اختيار الولاية"),
  commune: z.string().trim().min(2, "المرجو اختيار البلدية").max(80),
  address: z.string().trim().min(5, "المرجو كتابة العنوان / الشارع").max(200),
});

const emptyForm = { fullName: "", phone: "", wilaya: "", commune: "", address: "" };

const inputClass =
  "w-full rounded-xl border border-input bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-ring/30";

export function OrderForm({ product, qty }: { product: Product; qty: number }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [communeQuery, setCommuneQuery] = useState("");
  const [communeOpen, setCommuneOpen] = useState(false);
  const submitOrder = useServerFn(sendOrder);
  const navigate = useNavigate();
  const total = product.price * qty;

  const communes = useMemo(() => getCommunes(form.wilaya), [form.wilaya]);
  const filteredCommunes = useMemo(() => {
    const q = communeQuery.trim();
    if (!q) return communes;
    return communes.filter((c) => c.includes(q));
  }, [communes, communeQuery]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const next: Record<string, string> = {};
      for (const issue of result.error.issues) next[String(issue.path[0])] = issue.message;
      setErrors(next);
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      const d = result.data;
      const res = await submitOrder({
        data: { ...d, productName: product.name, unitPrice: product.price, qty },
      });
      saveReceipt({
        ...d,
        ...res,
        productName: product.name,
        unitPrice: product.price,
        qty,
      });
      setForm(emptyForm);
      setCommuneQuery("");
      toast.success("تم إرسال طلبك بنجاح ✅");
      await navigate({ to: "/recu/$orderNumber", params: { orderNumber: res.orderNumber } });
    } catch {
      toast.error("تعذّر إرسال الطلب، المرجو المحاولة مرة أخرى");
    } finally {
      setLoading(false);
    }
  };

  const field = (name: keyof typeof form) => ({
    value: form[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((f) => ({ ...f, [name]: e.target.value })),
  });

  return (
    <form
      onSubmit={submit}
      className="shadow-soft rounded-3xl border border-primary/25 bg-card p-6"
      id="order"
    >
      <h2 className="font-display text-xl font-black text-brand-deep">اطلب الآن — الدفع عند الاستلام</h2>
      <p className="mt-1 text-sm text-muted-foreground">عمّر المعلومات وسنتصل بك لتأكيد الطلب.</p>

      <div className="mt-5 space-y-4">
        <div>
          <label className="mb-1 block text-sm font-semibold" htmlFor="fullName">
            الاسم واللقب
          </label>
          <input id="fullName" className={inputClass} placeholder="مثال: أمين بن علي" {...field("fullName")} />
          {errors["fullName"] && <p className="mt-1 text-xs text-destructive">{errors["fullName"]}</p>}
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold" htmlFor="phone">
            رقم الهاتف
          </label>
          <input id="phone" inputMode="tel" className={inputClass} placeholder="0555123456" {...field("phone")} />
          {errors["phone"] && <p className="mt-1 text-xs text-destructive">{errors["phone"]}</p>}
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold" htmlFor="wilaya">
            الولاية
          </label>
          <select
            id="wilaya"
            className={inputClass}
            value={form.wilaya}
            onChange={(e) => {
              setForm((f) => ({ ...f, wilaya: e.target.value, commune: "" }));
              setCommuneQuery("");
              setCommuneOpen(false);
            }}
          >
            <option value="">اختر الولاية</option>
            {wilayas.map((w, i) => (
              <option key={w} value={w}>
                {i + 1} - {w}
              </option>
            ))}
          </select>
          {errors["wilaya"] && <p className="mt-1 text-xs text-destructive">{errors["wilaya"]}</p>}
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold" htmlFor="commune">
            البلدية
          </label>
          <div className="relative">
            <input
              id="commune"
              autoComplete="off"
              disabled={!form.wilaya}
              className={`${inputClass} disabled:cursor-not-allowed disabled:opacity-60`}
              placeholder={form.wilaya ? "ابحث عن البلدية..." : "اختر الولاية أولاً"}
              value={communeOpen ? communeQuery : form.commune || communeQuery}
              onFocus={() => setCommuneOpen(true)}
              onChange={(e) => {
                setCommuneQuery(e.target.value);
                setCommuneOpen(true);
                setForm((f) => ({ ...f, commune: "" }));
              }}
              onBlur={() => window.setTimeout(() => setCommuneOpen(false), 150)}
            />
            {communeOpen && form.wilaya && (
              <ul className="shadow-soft absolute z-30 mt-1 max-h-60 w-full overflow-y-auto rounded-xl border border-border bg-card py-1">
                {filteredCommunes.length === 0 && (
                  <li className="px-4 py-2 text-sm text-muted-foreground">لا توجد نتائج</li>
                )}
                {filteredCommunes.map((c) => (
                  <li key={c}>
                    <button
                      type="button"
                      className="w-full px-4 py-2 text-right text-sm transition-colors hover:bg-accent"
                      onMouseDown={(ev) => ev.preventDefault()}
                      onClick={() => {
                        setForm((f) => ({ ...f, commune: c }));
                        setCommuneQuery(c);
                        setCommuneOpen(false);
                      }}
                    >
                      {c}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {errors["commune"] && <p className="mt-1 text-xs text-destructive">{errors["commune"]}</p>}
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold" htmlFor="address">
            العنوان / الشارع
          </label>
          <input id="address" className={inputClass} placeholder="الحي، الشارع، رقم المنزل..." {...field("address")} />
          {errors["address"] && <p className="mt-1 text-xs text-destructive">{errors["address"]}</p>}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between rounded-2xl bg-brand-soft px-4 py-3">
        <span className="text-sm font-semibold">المجموع</span>
        <span className="text-lg font-extrabold text-primary">{formatDA(total)}</span>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="gradient-brand mt-5 w-full rounded-full py-3.5 text-base font-black text-primary-foreground transition-transform hover:scale-[1.02] disabled:opacity-60"
      >
        {loading ? "جاري الإرسال..." : "تأكيد الطلب"}
      </button>
    </form>
  );
}
