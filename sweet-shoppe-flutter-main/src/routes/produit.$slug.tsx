import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useState } from "react";
import { StoreLayout } from "@/components/StoreLayout";
import { OrderForm } from "@/components/OrderForm";
import { getProduct, formatDA, products } from "@/lib/store-data";

export const Route = createFileRoute("/produit/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.name} | منتوجات بسومة` },
          { name: "description", content: loaderData.description.slice(0, 155) },
          { property: "og:title", content: `${loaderData.name} | منتوجات بسومة` },
          { property: "og:description", content: loaderData.description.slice(0, 155) },
        ]
      : [],
  }),
  component: ProductPage,
});

function ProductPage() {
  const product = Route.useLoaderData();
  const [qty, setQty] = useState(1);

  return (
    <StoreLayout>
      <div className="mx-auto max-w-6xl px-4 py-8">
        <Link to="/" className="text-sm text-muted-foreground hover:text-primary">
          ← رجوع للمنتجات
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="aspect-square overflow-hidden rounded-3xl border border-border bg-brand-soft">
            <img
              src={product.image}
              alt={product.name}
              width={1024}
              height={1024}
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div>
            <h1 className="font-display text-3xl font-black text-brand-deep md:text-4xl">
              {product.name}
            </h1>
            <p className="mt-2 text-muted-foreground">{product.tagline}</p>

            <div className="mt-4 flex items-center gap-3">
              <span className="text-3xl font-extrabold text-primary">{formatDA(product.price)}</span>
              {product.oldPrice ? (
                <span className="text-lg text-muted-foreground line-through">
                  {formatDA(product.oldPrice)}
                </span>
              ) : null}
            </div>

            <p className="mt-5 leading-relaxed text-foreground/80">{product.description}</p>

            <ul className="mt-5 space-y-2">
              {product.benefits.map((b: string) => (
                <li key={b} className="flex items-start gap-2 text-sm text-foreground/80">
                  <span className="mt-0.5 text-primary">✔</span>
                  {b}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-4">
              <span className="text-sm font-semibold">الكمية</span>
              <div className="flex items-center rounded-full border border-border">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-4 py-2 text-lg text-primary"
                  aria-label="تقليل"
                >
                  −
                </button>
                <span className="w-10 text-center font-bold">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="px-4 py-2 text-lg text-primary"
                  aria-label="زيادة"
                >
                  +
                </button>
              </div>
            </div>

            <div className="mt-8">
              <OrderForm product={product} qty={qty} />
            </div>
          </div>
        </div>

        <section className="mt-20">
          <h2 className="font-display text-2xl font-black text-brand-deep">منتجات أخرى</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {products
              .filter((p) => p.slug !== product.slug)
              .map((p) => (
                <Link
                  key={p.slug}
                  to="/produit/$slug"
                  params={{ slug: p.slug }}
                  className="overflow-hidden rounded-2xl border border-border bg-card"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    width={1024}
                    height={1024}
                    loading="lazy"
                    className="aspect-square w-full object-cover"
                  />
                  <div className="p-3">
                    <p className="text-sm font-bold">{p.name}</p>
                    <p className="mt-1 text-sm font-extrabold text-primary">{formatDA(p.price)}</p>
                  </div>
                </Link>
              ))}
          </div>
        </section>
      </div>
    </StoreLayout>
  );
}