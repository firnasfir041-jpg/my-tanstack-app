import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg";
import editorial from "@/assets/editorial-1.jpg";
import trial from "@/assets/trial-room.jpg";
import { ProductCard } from "@/components/site/ProductCard";
import { products } from "@/lib/products";
import { ArrowRight, Sparkles } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Veloura — Couture Maison" },
      { name: "description", content: "Hand-crafted Indian couture, seasonal collections, and a private AI trial room." },
    ],
  }),
});

function Index() {
  return (
    <div>
      {/* HERO */}
      <section className="relative">
        <div className="grid lg:grid-cols-12 min-h-[88vh]">
          <div className="lg:col-span-5 flex items-center px-6 lg:px-14 py-16 order-2 lg:order-1">
            <div className="max-w-md">
              <div className="eyebrow">Winter Couture · MMXXVI</div>
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl leading-[1.02] mt-6">
                A quiet kind of <em className="not-italic gold-text">opulence.</em>
              </h1>
              <p className="mt-6 text-base text-muted-foreground leading-relaxed">
                Veloura is a couture maison rooted in Indian craft and reimagined for a global, modern wardrobe — hand-loomed silks, restrained palettes, and silhouettes built to last a lifetime.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link to="/collections" className="group inline-flex items-center gap-3 bg-foreground text-background px-7 py-4 text-xs tracking-[0.3em] uppercase">
                  Discover the Collection
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link to="/trial-room" className="inline-flex items-center gap-2 px-2 py-4 text-xs tracking-[0.3em] uppercase border-b border-foreground/30 hover:border-foreground">
                  <Sparkles className="size-4 text-gold" /> AI Trial Room
                </Link>
              </div>
              <div className="mt-12 flex items-center gap-8">
                <div>
                  <div className="font-display text-3xl">40+</div>
                  <div className="eyebrow mt-1">Days per piece</div>
                </div>
                <div className="h-10 w-px bg-border" />
                <div>
                  <div className="font-display text-3xl">11</div>
                  <div className="eyebrow mt-1">Master ateliers</div>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 relative order-1 lg:order-2 min-h-[60vh] lg:min-h-full">
            <img src={hero} alt="Veloura signature lehenga" width={1080} height={1920} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ivory/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-ivory/70 lg:via-transparent lg:to-transparent" />
            <div className="hidden lg:block absolute bottom-10 right-10 glass rounded-sm p-5 max-w-[260px]">
              <div className="eyebrow text-foreground">Featured</div>
              <div className="font-display text-xl mt-1">The Marigold Edit</div>
              <p className="text-xs text-muted-foreground mt-2">Twelve heirloom pieces, woven over a season.</p>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="border-y border-border/60 overflow-hidden bg-background py-5">
        <div className="flex animate-marquee whitespace-nowrap gap-16 font-display text-2xl text-foreground/40">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex gap-16 items-center">
              {["Banaras Silks", "Chikankari", "Zardozi", "Mukaish", "Kanjivaram", "Pashmina", "Chanderi", "Aari"].map((w) => (
                <span key={w} className="flex items-center gap-16">{w}<span className="text-gold">✦</span></span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* COLLECTION */}
      <section className="mx-auto max-w-7xl px-5 lg:px-10 py-24 lg:py-32">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <div className="eyebrow">Edit No. 04</div>
            <h2 className="font-display text-4xl md:text-5xl mt-3 max-w-xl">Pieces of the season</h2>
          </div>
          <Link to="/collections" className="text-xs tracking-[0.3em] uppercase border-b border-foreground/40 pb-1 hover:border-foreground">View all</Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* AI TRIAL CTA */}
      <section className="relative">
        <div className="grid lg:grid-cols-2">
          <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[640px]">
            <img src={trial} alt="AI Trial Room" loading="lazy" width={1600} height={1000} className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="bg-noir text-ivory flex items-center px-8 lg:px-20 py-20">
            <div className="max-w-md">
              <div className="eyebrow text-gold">The Veloura Innovation</div>
              <h2 className="font-display text-4xl md:text-5xl mt-5 leading-tight">A trial room that lives <em className="not-italic gold-text">inside your phone.</em></h2>
              <p className="mt-6 text-sm text-ivory/70 leading-relaxed">
                Upload a portrait. Our private styling intelligence drapes the season's couture onto your silhouette in seconds — with body, skin tone, and posture honoured. Photos are encrypted and erased after the session.
              </p>
              <ul className="mt-8 space-y-3 text-sm text-ivory/80">
                <li className="flex gap-3"><span className="text-gold">✦</span> Realistic 360° draping</li>
                <li className="flex gap-3"><span className="text-gold">✦</span> Personal AI stylist recommendations</li>
                <li className="flex gap-3"><span className="text-gold">✦</span> End-to-end encrypted, auto-deleted</li>
              </ul>
              <Link to="/trial-room" className="mt-10 inline-flex items-center gap-3 border border-gold/60 text-ivory px-7 py-4 text-xs tracking-[0.3em] uppercase hover:bg-gold hover:text-noir transition-colors">
                Enter the Trial Room <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* EDITORIAL */}
      <section className="mx-auto max-w-7xl px-5 lg:px-10 py-24 lg:py-32 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7">
          <img src={editorial} alt="Veloura editorial" loading="lazy" width={1200} height={1500} className="w-full aspect-[4/5] object-cover rounded-sm" />
        </div>
        <div className="lg:col-span-5 lg:pl-10">
          <div className="eyebrow">From the Journal</div>
          <h2 className="font-display text-4xl md:text-5xl mt-4 leading-[1.05]">The hands behind the gold.</h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            A field letter from Varanasi, where eleven karigars spent forty mornings coaxing zari thread through silk for our newest saree. Each motif is a memory; each border, a meditation.
          </p>
          <Link to="/journal" className="mt-8 inline-flex items-center gap-2 text-xs tracking-[0.3em] uppercase border-b border-foreground/40 pb-1">Read the Letter <ArrowRight className="size-4" /></Link>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="bg-secondary/40 py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <div className="text-gold text-2xl">✦ ✦ ✦ ✦ ✦</div>
          <p className="font-display text-3xl md:text-4xl leading-[1.2] mt-6 italic">"Veloura draped me for a state dinner in Doha. The silk felt like it had been waiting for my mother's mother."</p>
          <div className="eyebrow mt-8">Anaïra K. — Mumbai</div>
        </div>
      </section>
    </div>
  );
}
