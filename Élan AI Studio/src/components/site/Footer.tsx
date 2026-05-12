import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-border/60 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-5 lg:px-10 py-16 grid gap-12 md:grid-cols-4">
        <div>
          <div className="font-display text-2xl tracking-[0.3em]">VELOURA</div>
          <p className="mt-4 text-sm text-muted-foreground max-w-xs">
            Hand-crafted couture for the modern connoisseur. Designed in Mumbai, woven across India.
          </p>
        </div>
        <div>
          <div className="eyebrow mb-4">Maison</div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/atelier">The Atelier</Link></li>
            <li><Link to="/journal">Journal</Link></li>
            <li><Link to="/trial-room">AI Trial Room</Link></li>
          </ul>
        </div>
        <div>
          <div className="eyebrow mb-4">Care</div>
          <ul className="space-y-2 text-sm">
            <li>Concierge</li>
            <li>Shipping & Returns</li>
            <li>Size & Fit</li>
          </ul>
        </div>
        <div>
          <div className="eyebrow mb-4">Letters from Veloura</div>
          <p className="text-sm text-muted-foreground mb-3">Private previews, atelier stories, and seasonal editorials.</p>
          <form className="flex border-b border-foreground/30 pb-1" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="your@email.com" className="flex-1 bg-transparent outline-none text-sm py-1" />
            <button className="text-sm tracking-widest uppercase">Join</button>
          </form>
        </div>
      </div>
      <div className="border-t border-border/60 py-5 px-5 lg:px-10 text-xs text-muted-foreground flex flex-col md:flex-row gap-2 justify-between max-w-7xl mx-auto">
        <span>© {new Date().getFullYear()} Veloura Maison. All rights reserved.</span>
        <span>Mumbai · Delhi · Dubai · London</span>
      </div>
    </footer>
  );
}