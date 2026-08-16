import { createFileRoute, Link } from "@tanstack/react-router";
import { StoreLayout } from "@/components/StoreLayout";
import { products, formatDA, STORE_NAME } from "@/lib/store-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "منتوجات بسومة | منتجات طبيعية والدفع عند الاستلام" },
      {
        name: "description",
        content:
          "تسوق منتجات العناية والصحة الطبيعية في الجزائر. اطلب عبر الموقع، توصيل لكل الولايات والدفع عند الاستلام.",
      },
      { property: "og:title", content: "منتوجات بسومة | منتجات طبيعية والدفع عند الاستلام" },
      {
        property: "og:description",
        content: "تسوق منتجات العناية والصحة الطبيعية في الجزائر. اطلب عبر الموقع، توصيل لكل الولايات والدفع عند الاستلام.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <StoreLayout>
      <section className="relative overflow-hidden bg-brand-soft/70">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center md:py-24">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary">
            الدفع عند الاستلام 🚚
          </span>
          <h1 className="mt-5 font-display text-4xl font-black leading-tight text-brand-deep md:text-6xl">
            منتجات طبيعية {" "}
            <span className="bg-gradient-to-l from-primary to-brand-deep bg-clip-text text-transparent">
              تهتم بصحتك وجمالك
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base text-muted-foreground md:text-lg">
            {STORE_NAME} يقدم لك منتجات مختارة بعناية، توصيل لكل ولايات الوطن وتخلص عند الاستلام.
          </p>
          <a
            href="#products"
            className="gradient-brand shadow-soft mt-8 inline-flex items-center justify-center rounded-full px-8 py-3 text-base font-bold text-primary-foreground transition-transform hover:scale-105"
          >
            اكتشف المنتجات
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { t: "توصيل لكل الولايات", d: "58 ولاية عبر الوطن" },
            { t: "الدفع عند الاستلام", d: "تخلص كي توصلك السلعة" },
            { t: "منتجات أصلية", d: "مضمونة 100%" },
          ].map((f) => (
            <div key={f.t} className="rounded-2xl border border-border bg-card p-5 text-center">
              <p className="font-display text-lg font-bold text-brand-deep">{f.t}</p>
              <p className="mt-1 text-sm text-muted-foreground">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="products" className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="font-display text-3xl font-black text-brand-deep">منتجاتنا</h2>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p, i) => (
            <Link
              key={p.slug}
              to="/produit/$slug"
              params={{ slug: p.slug }}
              className="group overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-soft"
            >
              <div className="aspect-square overflow-hidden bg-brand-soft">
                <img
                  src={p.image}
                  alt={p.name}
                  width={1024}
                  height={1024}
                  loading={i === 0 ? "eager" : "lazy"}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h3 className="font-display text-lg font-bold text-foreground">{p.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-lg font-extrabold text-primary">{formatDA(p.price)}</span>
                  {p.oldPrice ? (
                    <span className="text-sm text-muted-foreground line-through">
                      {formatDA(p.oldPrice)}
                    </span>
                  ) : null}
                </div>
                <span className="gradient-brand mt-4 block rounded-full py-2 text-center text-sm font-bold text-primary-foreground">
                  اطلب الآن
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </StoreLayout>
  );
}
