import { Link } from "@tanstack/react-router";
import { type Product } from "@/lib/products";
import { formatINR } from "@/lib/cart";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link to="/product/$id" params={{ id: product.id }} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden bg-secondary/50 rounded-sm">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={900}
          height={1200}
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-noir/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-500">
          <span className="eyebrow text-background">{product.collection}</span>
        </div>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <div className="eyebrow">{product.collection}</div>
          <h3 className="font-display text-lg mt-1 leading-tight">{product.name}</h3>
        </div>
        <div className="font-display text-lg whitespace-nowrap">{formatINR(product.price)}</div>
      </div>
    </Link>
  );
}