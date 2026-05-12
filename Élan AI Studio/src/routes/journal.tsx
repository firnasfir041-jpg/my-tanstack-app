import { createFileRoute } from "@tanstack/react-router";
import editorial from "@/assets/editorial-1.jpg";

export const Route = createFileRoute("/journal")({
  component: Journal,
  head: () => ({ meta: [{ title: "Journal — Veloura" }, { name: "description", content: "Field letters, atelier stories, and seasonal editorials from Veloura." }] }),
});

const posts = [
  { tag: "Field Letter", title: "The hands behind the gold", excerpt: "Forty mornings in Varanasi with the karigars who wove our newest saree.", img: editorial },
  { tag: "Editorial", title: "On quiet opulence", excerpt: "Why the loudest luxury is now the one you almost don't see.", img: editorial },
  { tag: "Craft", title: "The grammar of zardozi", excerpt: "An illustrated dictionary of the motifs you will find in Heritage No. 04.", img: editorial },
];

function Journal() {
  return (
    <div className="mx-auto max-w-6xl px-5 lg:px-10 py-20">
      <div className="text-center max-w-2xl mx-auto">
        <div className="eyebrow">The Journal</div>
        <h1 className="font-display text-5xl md:text-6xl mt-5">Letters from the Maison</h1>
      </div>
      <div className="mt-16 grid md:grid-cols-3 gap-10">
        {posts.map((p) => (
          <article key={p.title} className="group cursor-pointer">
            <div className="aspect-[4/5] overflow-hidden rounded-sm bg-secondary/40">
              <img src={p.img} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-[1.04]" />
            </div>
            <div className="eyebrow mt-5">{p.tag}</div>
            <h2 className="font-display text-2xl mt-2 leading-tight">{p.title}</h2>
            <p className="text-sm text-muted-foreground mt-3">{p.excerpt}</p>
          </article>
        ))}
      </div>
    </div>
  );
}