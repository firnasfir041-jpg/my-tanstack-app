import { Link } from "@tanstack/react-router";
import { Search, ShoppingBag, User, Menu, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/lib/cart";

const nav = [
  { to: "/collections", label: "Collections" },
  { to: "/trial-room", label: "AI Trial Room" },
  { to: "/journal", label: "Journal" },
  { to: "/atelier", label: "Atelier" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  return (
    <header className="sticky top-0 z-50 glass">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="flex h-16 items-center justify-between md:h-20">
          <button className="md:hidden -ml-2 p-2" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
          <nav className="hidden md:flex items-center gap-9 text-[13px] tracking-wide text-foreground/80">
            {nav.slice(0, 2).map((n) => (
              <Link key={n.to} to={n.to} className="hover:text-foreground transition-colors">{n.label}</Link>
            ))}
          </nav>
          <Link to="/" className="font-display text-2xl md:text-[28px] tracking-[0.35em]">VELOURA</Link>
          <nav className="hidden md:flex items-center gap-9 text-[13px] tracking-wide text-foreground/80">
            {nav.slice(2).map((n) => (
              <Link key={n.to} to={n.to} className="hover:text-foreground transition-colors">{n.label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-3 md:gap-5">
            <button aria-label="Search" className="p-2 hover:text-gold transition-colors"><Search className="size-[18px]" /></button>
            <Link to="/account" aria-label="Account" className="hidden sm:inline-flex p-2 hover:text-gold transition-colors"><User className="size-[18px]" /></Link>
            <Link to="/cart" aria-label="Cart" className="relative p-2 hover:text-gold transition-colors">
              <ShoppingBag className="size-[18px]" />
              {count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 size-4 rounded-full bg-foreground text-background text-[10px] flex items-center justify-center">{count}</span>
              )}
            </Link>
          </div>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-border/60 px-5 py-4 flex flex-col gap-3 bg-background">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="text-sm py-1">{n.label}</Link>
          ))}
        </div>
      )}
    </header>
  );
}