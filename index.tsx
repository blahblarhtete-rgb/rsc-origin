import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import { ProductCard } from "@/components/site/ProductCard";
import { Parallax, PointerGlow, Reveal } from "@/components/site/motion";
import { products } from "@/lib/products";

const LivingScene = lazy(() => import("@/components/scene/LivingScene"));

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RSC Origin — Clothing in motion" },
      { name: "description", content: "RSC Origin tees and hoodies, shown in a living 3D world that moves with you. Tops £20, jumpers £40." },
      { property: "og:title", content: "RSC Origin — Clothing in motion" },
      { property: "og:description", content: "RSC Origin tees and hoodies, shown in a living 3D world that moves with you." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  { href: "#collection", label: "Collection" },
  { href: "#worn", label: "Worn" },
  { href: "#origin", label: "Origin" },
];

const MARQUEE = ["RSC Origin", "Made to move", "Tops £20", "Jumpers £40", "Five pieces", "Start at the origin"];

function Letters({ text, start }: { text: string; start: number }) {
  return (
    <span aria-hidden className="inline-flex overflow-hidden pb-[0.12em]">
      {text.split("").map((ch, i) => (
        <span key={i} className="rise-in inline-block" style={{ animationDelay: `${start + i * 90}ms` }}>
          {ch}
        </span>
      ))}
    </span>
  );
}

function Index() {
  const lookbook = [products[0], products[3], products[1], products[2], products[4]].filter((p) => p !== undefined);

  return (
    <div className="relative min-h-screen text-foreground">
      <div aria-hidden className="fixed inset-0 -z-20 bg-background">
        <div className="absolute inset-0" style={{ background: "radial-gradient(80% 60% at 65% 40%, color-mix(in oklab, var(--primary) 18%, transparent), transparent 70%)" }} />
        <ClientOnly fallback={null}>
          <Suspense fallback={null}>
            <LivingScene />
          </Suspense>
        </ClientOnly>
      </div>
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10" style={{ background: "radial-gradient(120% 90% at 50% 45%, transparent 45%, color-mix(in oklab, var(--background) 85%, transparent) 100%)" }} />
      <PointerGlow />

      <header className="fixed inset-x-0 top-0 z-30 px-4 pt-4 sm:px-8">
        <nav className="glass mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full px-5 py-3">
          <a href="#top" className="shrink-0 font-display text-xl tracking-wide">
            RSC <span className="text-primary italic">Origin</span>
          </a>
          <ul className="flex items-center gap-4 text-[0.7rem] tracking-[0.22em] text-muted-foreground uppercase sm:gap-8">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition-colors hover:text-primary">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="top" className="relative z-20">
        <section className="relative flex min-h-svh flex-col justify-end px-5 pt-32 pb-14 sm:px-10 sm:pb-20">
          <div className="mx-auto w-full max-w-6xl">
            <p className="rise-in mb-4 text-xs tracking-[0.45em] text-primary uppercase" style={{ animationDelay: "200ms" }}>
              Collection 01
            </p>
            <h1 aria-label="RSC Origin" className="font-display leading-[0.82] font-light tracking-tight">
              <span className="block text-[clamp(5.5rem,22vw,19rem)]">
                <Letters text="RSC" start={300} />
              </span>
              <span className="text-gold-sheen -mt-2 block pl-[0.06em] text-[clamp(4rem,15vw,13rem)] italic sm:pl-[0.9em]">
                <Letters text="Origin" start={650} />
              </span>
            </h1>
            <div className="mt-10 grid gap-6 sm:grid-cols-[minmax(0,26rem)_auto] sm:items-end sm:justify-between">
              <p className="rise-in text-base leading-relaxed text-muted-foreground sm:text-lg" style={{ animationDelay: "1300ms" }}>
                Clothing that starts where you do. Move your cursor, scroll, push things around — nothing here sits still.
              </p>
              <a
                href="#collection"
                className="rise-in inline-flex w-fit items-center gap-3 rounded-full bg-primary px-7 py-4 text-xs tracking-[0.3em] text-primary-foreground uppercase shadow-glow transition-transform duration-500 hover:scale-105"
                style={{ animationDelay: "1500ms" }}
              >
                Enter the collection <span aria-hidden>↓</span>
              </a>
            </div>
          </div>
        </section>

        <div aria-hidden className="relative -rotate-2 overflow-hidden border-y border-border bg-background/60 py-5 backdrop-blur-md">
          <div className="marquee-track flex w-max gap-10 font-display text-3xl whitespace-nowrap italic sm:text-5xl">
            {[...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE].map((m, i) => (
              <span key={i} className="flex items-center gap-10">
                {m} <span className="text-primary not-italic">✦</span>
              </span>
            ))}
          </div>
        </div>

        <section id="collection" className="scroll-mt-28 px-5 py-28 sm:px-10 sm:py-40">
          <div className="mx-auto max-w-6xl">
            <Reveal className="mb-16 max-w-2xl">
              <p className="mb-3 text-xs tracking-[0.45em] text-primary uppercase">The collection</p>
              <h2 className="font-display text-5xl leading-none font-light sm:text-7xl">
                Five pieces. <span className="italic">One mark.</span>
              </h2>
              <p className="mt-5 text-muted-foreground">Tilt each one with your cursor, then see it on a body.</p>
            </Reveal>
            <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((p, i) => (
                <Reveal key={p.id} delay={(i % 3) * 120} className={i % 3 === 1 ? "lg:mt-20" : ""}>
                  <ProductCard product={p} index={i} />
                </Reveal>
              ))}
              <Reveal delay={240} className="flex">
                <div className="glass flex w-full flex-col justify-end rounded-3xl p-8">
                  <p className="font-display text-4xl leading-tight font-light">
                    Not for sale online — <span className="text-primary italic">yet.</span>
                  </p>
                  <p className="mt-4 text-sm text-muted-foreground">This is a showcase. Tops are £20 and jumpers are £40.</p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="worn" className="scroll-mt-28 overflow-x-clip px-5 py-28 sm:px-10 sm:py-40">
          <div className="mx-auto max-w-6xl">
            <Reveal className="mb-20 text-center">
              <p className="mb-3 text-xs tracking-[0.45em] text-primary uppercase">Worn</p>
              <h2 className="font-display text-6xl leading-none font-light sm:text-8xl">
                On the <span className="text-gold-sheen italic">body</span>
              </h2>
              <p className="mt-5 text-sm text-muted-foreground">Our pieces shown on AI-generated models.</p>
            </Reveal>
            <div className="grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-5">
              {lookbook.map((p, i) => (
                <Parallax key={p.id} speed={[0.06, -0.05, 0.09, -0.07, 0.04][i] ?? 0.1} className={i === 4 ? "col-span-2 mx-auto w-1/2 lg:col-span-1 lg:w-full" : ""}>
                  <figure className="group relative overflow-hidden rounded-2xl shadow-deep">
                    <img
                      src={p.worn}
                      alt={`${p.name} in ${p.colour}, worn by an AI-generated model`}
                      width={1104}
                      height={1472}
                      loading="lazy"
                      className="aspect-[3/4] w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-background/90 to-transparent p-4 pt-12">
                      <span className="block font-display text-xl">{p.name}</span>
                      <span className="text-[0.65rem] tracking-[0.25em] text-primary uppercase">{p.colour}</span>
                    </figcaption>
                  </figure>
                </Parallax>
              ))}
            </div>
          </div>
        </section>

        <section id="origin" className="scroll-mt-28 px-5 py-28 sm:px-10 sm:py-48">
          <div className="mx-auto max-w-5xl text-center">
            <Reveal>
              <p className="mb-6 text-xs tracking-[0.45em] text-primary uppercase">Origin</p>
              <p className="font-display text-4xl leading-[1.1] font-light sm:text-7xl">
                Everything starts <span className="italic">somewhere.</span> A blank tee. A heavy hoodie. A small mark over the heart.
                <span className="text-gold-sheen italic"> This is ours.</span>
              </p>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="relative z-20 border-t border-border bg-background/70 px-5 py-12 backdrop-blur-md sm:px-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-xs tracking-[0.25em] text-muted-foreground uppercase sm:flex-row">
          <span className="font-display text-2xl tracking-normal text-foreground normal-case">
            RSC <span className="text-primary italic">Origin</span>
          </span>
          <span>Showcase · Collection 01</span>
        </div>
      </footer>
    </div>
  );
}
