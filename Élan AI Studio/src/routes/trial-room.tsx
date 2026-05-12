import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, ShieldCheck, Lock, Clock, Upload, Wand2 } from "lucide-react";
import trial from "@/assets/trial-room.jpg";
import { products } from "@/lib/products";

export const Route = createFileRoute("/trial-room")({
  component: TrialRoom,
  head: () => ({
    meta: [
      { title: "AI Trial Room — Veloura" },
      { name: "description", content: "A private, encrypted virtual trial room. Drape Veloura couture onto your silhouette in seconds." },
    ],
  }),
});

function TrialRoom() {
  return (
    <div>
      <section className="relative">
        <div className="absolute inset-0">
          <img src={trial} alt="" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-noir/70 via-noir/60 to-noir" />
        </div>
        <div className="relative mx-auto max-w-3xl px-6 py-32 text-center text-ivory">
          <div className="eyebrow text-gold">Veloura · Innovation</div>
          <h1 className="font-display text-5xl md:text-7xl mt-6 leading-[1.05]">The <em className="not-italic gold-text">Trial Room</em>, reimagined.</h1>
          <p className="mt-6 text-ivory/75 max-w-xl mx-auto leading-relaxed">
            Upload a portrait and watch couture drape onto your silhouette. Posture, skin tone, and proportion respected. All photographs are encrypted and erased after your session.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 lg:px-10 -mt-20 relative z-10">
        <div className="bg-card border border-border shadow-2xl rounded-sm p-8 md:p-14 grid md:grid-cols-2 gap-10">
          <div className="border-2 border-dashed border-gold/50 rounded-sm aspect-[3/4] flex flex-col items-center justify-center text-center p-8 bg-secondary/30">
            <div className="size-14 rounded-full bg-foreground text-background grid place-items-center"><Upload className="size-5" /></div>
            <div className="font-display text-2xl mt-5">Upload your portrait</div>
            <p className="text-sm text-muted-foreground mt-2 max-w-xs">Front-facing, full body, neutral light. JPG or PNG up to 12MB.</p>
            <button className="mt-6 bg-foreground text-background px-6 py-3 text-xs tracking-[0.3em] uppercase">Choose photo</button>
            <div className="mt-6 text-[10px] tracking-[0.25em] uppercase text-muted-foreground flex items-center gap-2"><Lock className="size-3" /> End-to-end encrypted</div>
          </div>
          <div>
            <div className="eyebrow">Step 02</div>
            <h2 className="font-display text-3xl mt-3">Choose a piece to drape</h2>
            <div className="mt-6 grid grid-cols-2 gap-4">
              {products.map((p) => (
                <button key={p.id} className="text-left group">
                  <div className="aspect-square bg-secondary/40 overflow-hidden rounded-sm">
                    <img src={p.image} alt={p.name} loading="lazy" className="w-full h-full object-cover transition-transform group-hover:scale-[1.04]" />
                  </div>
                  <div className="mt-2 font-display text-sm">{p.name}</div>
                </button>
              ))}
            </div>
            <button className="mt-8 w-full inline-flex items-center justify-center gap-3 border border-gold text-foreground py-4 text-xs tracking-[0.3em] uppercase hover:bg-gold/15">
              <Wand2 className="size-4 text-gold" /> Begin Virtual Trial
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 lg:px-10 py-28 grid md:grid-cols-3 gap-10">
        {[
          { icon: Sparkles, title: "Couture-grade rendering", body: "Fabric drape, shadow, and 360° rotation modelled per garment." },
          { icon: ShieldCheck, title: "Private by design", body: "Photographs never leave our encrypted enclave. No training, ever." },
          { icon: Clock, title: "Auto-erase", body: "Your session is wiped within 60 minutes — or instantly, on command." },
        ].map(({ icon: Icon, title, body }) => (
          <div key={title} className="border-t border-foreground/15 pt-6">
            <Icon className="size-5 text-gold" />
            <h3 className="font-display text-2xl mt-4">{title}</h3>
            <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{body}</p>
          </div>
        ))}
      </section>

      <section className="bg-noir text-ivory py-24 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <div className="eyebrow text-gold">Concierge</div>
          <h2 className="font-display text-4xl md:text-5xl mt-4">Prefer a private appointment?</h2>
          <p className="mt-4 text-ivory/70">A Veloura stylist will visit you, anywhere in the world.</p>
          <Link to="/collections" className="mt-8 inline-block border border-gold/60 px-7 py-4 text-xs tracking-[0.3em] uppercase hover:bg-gold hover:text-noir">Request Concierge</Link>
        </div>
      </section>
    </div>
  );
}