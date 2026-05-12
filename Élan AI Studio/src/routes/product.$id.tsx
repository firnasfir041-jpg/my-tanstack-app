import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { products } from "@/lib/products";
import { formatINR, useCart } from "@/lib/cart";
import { useState } from "react";
import { ArrowRight, Heart, Sparkles, Truck, ShieldCheck } from "lucide-react";
import { ProductCard } from "@/components/site/ProductCard";

export const Route = createFileRoute("/product/$id")({
  component: ProductPage,
  loader: ({ params }) => {
    const product = products.find((p) => p.id === params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData ? [
      { title: `${loaderData.product.name} — Veloura` },
      { name: "description", content: loaderData.product.description },
      { property: "og:image", content: loaderData.product.image },
    ] : [],
  }),
  notFoundComponent: () => (
    <div className="py-32 text-center">
      <h1 className="font-display text-4xl">Piece not found</h1>
      <Link to="/collections" className="mt-6 inline-block eyebrow underline">Back to collections</Link>
    </div>
  ),
});

const sizes = ["XS", "S", "M", "L", "XL"];

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { add } = useCart();
  const [size, setSize] = useState("M");
  const [added, setAdded] = useState(false);
  const related = products.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div>
      <div className="mx-auto max-w-7xl px-5 lg:px-10 pt-8">
        <div className="eyebrow"><Link to="/collections">Collections</Link> · {product.collection}</div>
      </div>
      <div className="mx-auto max-w-7xl px-5 lg:px-10 mt-6 grid lg:grid-cols-2 gap-10 lg:gap-16">
        <div className="space-y-3">
          <div className="aspect-[3/4] bg-secondary/40 overflow-hidden rounded-sm">
            <img src={product.image} alt={product.name} width={900} height={1200} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[product.image, product.image, product.image].map((src, i) => (
              <div key={i} className="aspect-square bg-secondary/40 overflow-hidden rounded-sm opacity-80 hover:opacity-100">
                <img src={src} alt="" loading="lazy" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
        <div className="lg:py-6">
          <div className="eyebrow">{product.collection}</div>
          <h1 className="font-display text-4xl md:text-5xl mt-3 leading-tight">{product.name}</h1>
          <div className="mt-4 font-display text-2xl">{formatINR(product.price)}</div>
          <p className="mt-6 text-muted-foreground leading-relaxed">{product.description}</p>

          <div className="mt-10">
            <div className="flex justify-between items-center mb-3">
              <div className="eyebrow">Size</div>
              <button className="text-xs underline underline-offset-4">Size guide</button>
            </div>
            <div className="flex gap-2 flex-wrap">
              {sizes.map((s) => (
                <button key={s} onClick={() => setSize(s)} className={`size-12 border text-sm tracking-wider ${size === s ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground"}`}>{s}</button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex gap-3">
            <button onClick={() => { add(product.id); setAdded(true); setTimeout(() => setAdded(false), 1800); }} className="flex-1 bg-foreground text-background py-4 text-xs tracking-[0.3em] uppercase hover:bg-foreground/85 transition">
              {added ? "Added ✓" : "Add to Bag"}
            </button>
            <button className="border border-foreground/30 px-5 hover:border-foreground" aria-label="Save"><Heart className="size-4" /></button>
          </div>

          <Link to="/trial-room" className="mt-4 flex items-center justify-center gap-2 text-xs tracking-[0.3em] uppercase border border-gold/60 text-foreground py-4 hover:bg-gold/10">
            <Sparkles className="size-4 text-gold" /> Try in AI Trial Room
          </Link>

          <div className="mt-10 hairline pt-6 grid grid-cols-2 gap-6 text-xs text-muted-foreground">
            <div className="flex gap-3"><Truck className="size-4 mt-0.5" /><span>Complimentary worldwide shipping with white-glove delivery.</span></div>
            <div className="flex gap-3"><ShieldCheck className="size-4 mt-0.5" /><span>Authenticity guaranteed. Lifetime atelier care included.</span></div>
          </div>

          <details className="mt-8 border-t border-border pt-5">
            <summary className="cursor-pointer eyebrow text-foreground">Fabric & Craft</summary>
            <p className="mt-3 text-sm text-muted-foreground">{product.fabric}. Hand-finished in Mumbai with karigars from Varanasi and Lucknow.</p>
          </details>
          <details className="border-t border-border pt-5">
            <summary className="cursor-pointer eyebrow text-foreground">Care</summary>
            <p className="mt-3 text-sm text-muted-foreground">Dry clean only by a couture specialist. Store flat in muslin, away from direct light.</p>
          </details>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-5 lg:px-10 mt-28">
        <div className="flex items-end justify-between mb-10">
          <h2 className="font-display text-3xl md:text-4xl">Complete the look</h2>
          <Link to="/collections" className="text-xs tracking-[0.3em] uppercase border-b border-foreground/40 pb-1">All pieces <ArrowRight className="inline size-3" /></Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
          {related.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  );
}