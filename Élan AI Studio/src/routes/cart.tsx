import { createFileRoute, Link } from "@tanstack/react-router";
import { formatINR, useCart } from "@/lib/cart";
import { Minus, Plus, X, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/cart")({
  component: CartPage,
  head: () => ({ meta: [{ title: "Your Bag — Veloura" }, { name: "description", content: "Review your selected couture pieces." }] }),
});

function CartPage() {
  const { items, total, setQty, remove } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-32 text-center">
        <div className="eyebrow">Your bag</div>
        <h1 className="font-display text-5xl mt-4">Empty, for now.</h1>
        <p className="mt-4 text-muted-foreground">Discover the season's pieces — woven, embroidered, and waiting.</p>
        <Link to="/collections" className="mt-10 inline-flex items-center gap-3 bg-foreground text-background px-7 py-4 text-xs tracking-[0.3em] uppercase">
          Explore Collections <ArrowRight className="size-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-5 lg:px-10 py-16">
      <div className="eyebrow">Step 01 · Bag</div>
      <h1 className="font-display text-4xl md:text-5xl mt-3">Your Selection</h1>
      <div className="mt-12 grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 divide-y divide-border">
          {items.map((i) => (
            <div key={i.product.id} className="py-6 flex gap-5">
              <Link to="/product/$id" params={{ id: i.product.id }} className="w-28 h-36 bg-secondary/40 shrink-0 overflow-hidden rounded-sm">
                <img src={i.product.image} alt={i.product.name} className="w-full h-full object-cover" />
              </Link>
              <div className="flex-1 flex flex-col">
                <div className="flex justify-between gap-4">
                  <div>
                    <div className="eyebrow">{i.product.collection}</div>
                    <h3 className="font-display text-xl mt-1">{i.product.name}</h3>
                    <div className="text-xs text-muted-foreground mt-1">Size M</div>
                  </div>
                  <button onClick={() => remove(i.product.id)} aria-label="Remove" className="text-muted-foreground hover:text-foreground"><X className="size-4" /></button>
                </div>
                <div className="mt-auto flex items-end justify-between pt-4">
                  <div className="inline-flex items-center border border-border">
                    <button onClick={() => setQty(i.product.id, i.qty - 1)} className="size-9 grid place-items-center hover:bg-secondary"><Minus className="size-3" /></button>
                    <span className="w-9 text-center text-sm">{i.qty}</span>
                    <button onClick={() => setQty(i.product.id, i.qty + 1)} className="size-9 grid place-items-center hover:bg-secondary"><Plus className="size-3" /></button>
                  </div>
                  <div className="font-display text-lg">{formatINR(i.product.price * i.qty)}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside className="bg-secondary/40 p-8 h-fit rounded-sm">
          <div className="eyebrow">Order Summary</div>
          <div className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{formatINR(total)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>Complimentary</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Estimated tax</span><span>{formatINR(Math.round(total * 0.05))}</span></div>
          </div>
          <div className="hairline mt-6 pt-6 flex justify-between items-baseline">
            <span className="eyebrow">Total</span>
            <span className="font-display text-2xl">{formatINR(total + Math.round(total * 0.05))}</span>
          </div>
          <button className="mt-8 w-full bg-foreground text-background py-4 text-xs tracking-[0.3em] uppercase hover:bg-foreground/85">Proceed to Checkout</button>
          <div className="mt-4 text-center text-xs text-muted-foreground">Encrypted checkout · Concierge support 24/7</div>
        </aside>
      </div>
    </div>
  );
}