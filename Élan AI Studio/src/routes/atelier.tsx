import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/atelier")({
  component: Atelier,
  head: () => ({ meta: [{ title: "The Atelier — Veloura" }, { name: "description", content: "Inside the Veloura atelier — the people, places, and craft behind every piece." }] }),
});

function Atelier() {
  return (
    <div>
      <section className="relative h-[70vh]">
        <img src={hero} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-noir/40" />
        <div className="relative h-full flex items-end px-6 lg:px-16 pb-16 text-ivory max-w-4xl">
          <div>
            <div className="eyebrow text-gold">The Maison</div>
            <h1 className="font-display text-5xl md:text-7xl mt-4 leading-[1.05]">A house of <em className="not-italic gold-text">eleven hands</em>, one season at a time.</h1>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <p className="font-display text-2xl md:text-3xl leading-relaxed text-foreground/80">
          Veloura began in a small Mumbai studio with a single rule: every garment leaves the atelier only when its maker would wear it themselves. We work with eleven master karigars across India — in Varanasi, Lucknow, Kanjivaram, and Srinagar — to translate inherited craft into a wardrobe for now.
        </p>
      </section>
      <section className="bg-secondary/40 py-24">
        <div className="mx-auto max-w-5xl px-6 grid md:grid-cols-3 gap-10 text-center">
          {[
            { n: "11", l: "Master ateliers" },
            { n: "40+", l: "Days per piece" },
            { n: "0", l: "Designs repeated" },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-display text-6xl">{s.n}</div>
              <div className="eyebrow mt-3">{s.l}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}