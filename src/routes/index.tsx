import { createFileRoute, Link } from "@tanstack/react-router";
import { NewsCarousel, FormationHighlights } from "@/components/school/school-highlights";
import { InstitutionalSections } from "@/components/school/institutional-sections";
import fachada1 from "../assets/fachada-1.jpg.asset.json";
import fachada2 from "../assets/fachada-2.jpg.asset.json";
import fachada3 from "../assets/fachada-3.jpg.asset.json";
import fachada4 from "../assets/fachada-4.jpg.asset.json";
import { useEffect, useState } from "react";
import { SiteLayout } from "@/components/school/site-layout";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Colegio Emilio Valenzuela — Un ambiente diferente" },
      { name: "description", content: "Fundación Colegio Emilio Valenzuela: un ambiente diferente, una formación humana. Conoce nuestras áreas, admisiones y vida escolar." },
      { property: "og:title", content: "Colegio Emilio Valenzuela — Un ambiente diferente" },
      { property: "og:description", content: "Fundación Colegio Emilio Valenzuela: un ambiente diferente, una formación humana." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const slides = [
  {
    src: fachada1.url,
    alt: "Patio y jardín del Colegio Emilio Valenzuela con bancas, mesas techadas y árboles",
  },
  {
    src: fachada2.url,
    alt: "Patio de recreo infantil con juegos frente a la fachada de ladrillo del colegio",
  },
  {
    src: fachada3.url,
    alt: "Entrada de la biblioteca del Colegio Emilio Valenzuela con arco de ladrillo y jardín",
  },
  {
    src: fachada4.url,
    alt: "Patio con césped y juegos infantiles frente al edificio de ladrillo de dos plantas",
  },
];

function HeroSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setActive((i) => (i + 1) % slides.length),
      6000,
    );
    return () => clearInterval(id);
  }, []);

  return (
    <section
      className="relative w-full h-[70vh] min-h-[460px] md:h-[85vh] overflow-hidden"
      aria-label="Banner principal"
    >
      {slides.map((slide, i) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          className={`absolute inset-0 size-full object-cover animate-slow-zoom transition-opacity duration-[2200ms] ease-in-out ${
            i === active ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-ink/60" />

      <div className="relative z-10 mx-auto h-full w-full max-w-7xl px-5 sm:px-10 lg:px-16 flex flex-col justify-center items-start">
        <p
                    className="animate-rise font-mono text-xs md:text-sm uppercase tracking-[0.3em] text-paper/80"
        >
          Bienvenidos al Emilio Valenzuela
        </p>
        <h1
                    className="animate-rise-delay-1 mt-4 font-display text-4xl md:text-6xl lg:text-6xl xl:text-7xl leading-[1.05] tracking-normal text-paper"
        >
          Un ambiente diferente,<br />una formación humana
        </h1>
        <div className="animate-rise-delay-2 mt-8 flex flex-wrap gap-3">
          <Link
            to="/admisiones"
            className="inline-flex items-center gap-2 bg-brick text-paper font-semibold px-5 py-3 rounded-md hover:bg-paper hover:text-ink transition-colors"
          >
            Admisiones
          </Link>
          <a
            href="#quienes-somos"
            className="inline-flex items-center gap-2 bg-glass ring-1 ring-paper/30 text-paper font-semibold px-5 py-3 rounded-md hover:bg-paper/10 transition-colors"
          >
            Quiénes somos
          </a>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            onClick={() => setActive(i)}
            aria-label={`Ir a la imagen ${i + 1}`}
            className={`h-1.5 rounded-full transition-all ${
              i === active ? "w-8 bg-paper" : "w-3 bg-paper/50 hover:bg-paper/80"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

function Index() {
  return (
    <SiteLayout>
      <HeroSlider />
      <NewsCarousel />
      <FormationHighlights />
      <InstitutionalSections />
    </SiteLayout>
  );
}
