import { createFileRoute, Link } from "@tanstack/react-router";
import { ProductCard } from "@/components/site/ProductCard";
import { products } from "@/lib/products";
import { useState } from "react";

export const Route = createFileRoute("/collections")({
  component: Collections,
  head: () => ({
    meta: [
      { title: "Collections — Veloura" },
      { name: "description", content: "Browse the Veloura couture collections — Heritage, Soirée, and Daylight." },
    ],
  }),
});

const filters = ["All", "Heritage", "Soirée", "Daylight"] as const;

function Collections() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const list = products.filter((p) => filter === "All" || p.collection === filter);
  return (
    <div className="mx-auto max-w-7xl px-5 lg:px-10 py-16 md:py-24">
      <div className="text-center max-w-2xl mx-auto">
        <div className="eyebrow">The Maison · Winter MMXXVI</div>
        <h1 className="font-display text-5xl md:text-6xl mt-5">All Collections</h1>
        <p className="mt-4 text-muted-foreground">Forty-three pieces, three moods, one season — every garment hand-finished in our Mumbai atelier.</p>
      </div>
      <div className="mt-12 flex justify-center gap-3 flex-wrap">
        {filters.map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`px-5 py-2 text-xs tracking-[0.25em] uppercase border ${filter === f ? "bg-foreground text-background border-foreground" : "border-border hover:border-foreground"}`}>
            {f}
          </button>
        ))}
      </div>
      <div className="mt-16 grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
        {list.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
      <div className="mt-20 text-center">
        <Link to="/trial-room" className="text-xs tracking-[0.3em] uppercase border-b border-foreground/40 pb-1">Try any piece in the AI Trial Room →</Link>
      </div>
    </div>
  );
}