import type React from "react";
import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Globe2, GraduationCap, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import patternAsset from "@/assets/patron-secciones.png.asset.json";
import classroomAsset from "@/assets/estudiante-aula.jpg.asset.json";

function LatinCross(props: React.SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 24 24" fill="currentColor" {...props}><rect x="10" y="2" width="4" height="20" rx="0.6" /><rect x="5" y="7" width="14" height="4" rx="0.6" /></svg>;
}
import scienceImage from "@/assets/news-science.jpg";
import libraryImage from "@/assets/news-library.jpg";
import sportsImage from "@/assets/news-sports.jpg";
import preschoolImage from "@/assets/fachada-2.jpg.asset.json";
import gardenImage from "@/assets/fachada-1.jpg.asset.json";
import libraryEntranceImage from "@/assets/fachada-3.jpg.asset.json";
import { NEWS_AUTOPLAY_MS } from "./news-settings";

const news = [
  { title: "Ideas que transforman", category: "Ciencia", image: scienceImage, alt: "Estudiantes presentando proyectos de ciencias", description: "La curiosidad, la observación y el trabajo en equipo hacen parte del aprendizaje en ciencias. Un espacio para explorar preguntas y compartir ideas." },
  { title: "Historias que nos unen", category: "Lectura", image: libraryImage, alt: "Estudiantes compartiendo una lectura en la biblioteca", description: "Leer abre nuevas conversaciones y otras formas de entender el mundo. La biblioteca es un punto de encuentro para descubrir historias y aprender juntos." },
  { title: "Pasión dentro y fuera de la cancha", category: "Deporte", image: sportsImage, alt: "Jóvenes jugando fútbol en una cancha", description: "El deporte es una oportunidad para fortalecer el compañerismo, la disciplina y el respeto. Cada encuentro invita a crecer como equipo." },
  { title: "Una biblioteca para descubrir", category: "Biblioteca", image: libraryEntranceImage.url, alt: "Entrada de la biblioteca del colegio con arco de ladrillo y jardín", description: "Nuestra biblioteca abre sus puertas a la imaginación, la investigación y el gusto por la lectura en un ambiente acogedor para todos." },
  { title: "Espacios que inspiran", category: "Vida escolar", image: gardenImage.url, alt: "Patio y jardín del colegio con bancas, mesas techadas y árboles", description: "Los jardines y espacios comunes invitan a compartir, conversar y disfrutar cada día de una comunidad que aprende y crece unida." },
];

export function NewsCarousel() {
  const [viewportRef, carousel] = useEmblaCarousel({ loop: true, align: "center", duration: 45 });
  const [selected, setSelected] = useState(0);
  const [interacting, setInteracting] = useState(false);
  const [detail, setDetail] = useState<(typeof news)[number] | null>(null);

  useEffect(() => {
    if (!carousel) return;
    const sync = () => setSelected(carousel.selectedScrollSnap());
    sync();
    carousel.on("select", sync);
    return () => { carousel.off("select", sync); };
  }, [carousel]);

  useEffect(() => {
    if (!carousel || interacting || detail || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => carousel.scrollNext(), NEWS_AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [carousel, interacting, detail, selected]);

  return (
    <section id="noticias" className="news-section py-12 md:py-16" aria-labelledby="news-title">
      <div className="mx-auto max-w-7xl px-5 text-center">
        <h2 id="news-title" className="font-display text-3xl font-bold text-navigation md:text-4xl">NOTICIAS Y EVENTOS</h2>
      </div>
      <div
        className="news-carousel relative mx-auto mt-6 max-w-[1600px] md:mt-8"
        onMouseEnter={() => setInteracting(true)}
        onMouseLeave={() => setInteracting(false)}
        onFocusCapture={() => setInteracting(true)}
        onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false); }}
        aria-roledescription="carrusel"
        aria-label="Noticias y eventos del colegio"
      >
        <div ref={viewportRef} className="overflow-hidden py-6">
          <div className="flex touch-pan-y">
            {news.map((item, index) => (
              <div key={item.title} className="news-slide min-w-0 shrink-0 grow-0 basis-[86%] px-2 md:basis-[66%] md:px-3">
                <article className={`news-piece ${selected === index ? "is-selected" : ""}`} aria-label={item.title}>
                  <div className="relative overflow-hidden rounded-lg bg-navigation">
                    <img src={item.image} alt={item.alt} loading="lazy" className="aspect-video w-full object-cover transition-transform duration-700" />
                    <div className="news-card-shade absolute inset-0" />
                    <div className={`absolute inset-x-0 bottom-0 flex flex-col items-start p-5 text-left transition-opacity duration-500 md:p-7 ${selected === index ? "opacity-100" : "opacity-0"}`}>
                      <span className="rounded bg-paper px-3 py-1 text-xs font-semibold text-brick">{item.category}</span>
                      <h3 className="mt-3 max-w-lg text-xl font-semibold leading-tight text-paper md:text-2xl">{item.title}</h3>
                      <Button onClick={() => setDetail(item)} tabIndex={selected === index ? 0 : -1} className="mt-4 rounded-md bg-brick px-7 text-paper hover:bg-highlight hover:text-navigation">Ver más<span className="sr-only">: {item.title}</span><ArrowRight aria-hidden="true" /></Button>
                      <p className="mt-3 max-w-xl text-sm leading-relaxed text-paper/90">{item.description}</p>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
        <Button variant="outline" size="icon" aria-label="Noticia anterior" onClick={() => carousel?.scrollPrev()} className="absolute left-2 top-1/2 z-20 size-11 -translate-y-1/2 rounded-full border-paper/70 bg-paper/90 text-brick shadow-lg hover:bg-brick hover:text-paper md:left-5 md:size-12"><ArrowLeft /></Button>
        <Button variant="outline" size="icon" aria-label="Noticia siguiente" onClick={() => carousel?.scrollNext()} className="absolute right-2 top-1/2 z-20 size-11 -translate-y-1/2 rounded-full border-paper/70 bg-paper/90 text-brick shadow-lg hover:bg-brick hover:text-paper md:right-5 md:size-12"><ArrowRight /></Button>
      </div>
      <Dialog open={detail !== null} onOpenChange={(open) => { if (!open) setDetail(null); }}>
        <DialogContent className="max-h-[85vh] overflow-y-auto rounded-lg bg-paper">
          {detail && <><img src={detail.image} alt={detail.alt} className="mt-5 aspect-video w-full rounded-md object-cover" /><DialogTitle className="text-2xl leading-tight text-navigation">{detail.title}</DialogTitle><DialogDescription className="text-base leading-relaxed text-ink-soft">{detail.description}</DialogDescription></>}
        </DialogContent>
      </Dialog>
    </section>
  );
}

const levels = [
  { title: "PREESCOLAR", image: preschoolImage.url, alt: "Zona de juegos del preescolar del colegio", text: "Descubrimiento, creatividad y aprendizaje en un ambiente lleno de amor." },
  { title: "PRIMARIA", image: libraryImage, alt: "Lectura compartida entre estudiantes", text: "Fortalecemos bases académicas y humanas para construir su proyecto de vida." },
  { title: "BACHILLERATO", image: scienceImage, alt: "Estudiantes trabajando en proyectos de ciencias", text: "Liderazgo, autonomía y preparación para los retos de la vida y la educación superior." },
];

const institutionalPillars = [
  { title: "MÁS DE 60 AÑOS", tag: "Trayectoria", description: "Formando generaciones", icon: GraduationCap, image: gardenImage.url, detail: "Una trayectoria dedicada a la educación y a la formación humana de generaciones de estudiantes." },
  { title: "GRUPOS PEQUEÑOS", tag: "Cercanía", description: "Máximo 20 estudiantes por salón", icon: Users, image: classroomAsset.url, detail: "Grupos pequeños que favorecen la cercanía, la participación y el acompañamiento durante el aprendizaje." },
  { title: "BILINGÜE INTERNACIONAL", tag: "5 idiomas", description: "", icon: Globe2, languages: ["Inglés", "Francés", "Italiano", "Portugués", "Alemán"], image: libraryEntranceImage.url, detail: "Inglés, francés, italiano, portugués y alemán: idiomas que abren puertas al encuentro con otras culturas." },
  { title: "CATÓLICO", tag: "Identidad", description: "Formación integral en valores y fe", icon: LatinCross, image: preschoolImage.url, detail: "Una formación humana inspirada en la fe católica, el respeto y los valores para vivir en comunidad." },
];

export function FormationHighlights() {
  const [flippedPillar, setFlippedPillar] = useState<string | null>(null);
  return (
    <section id="areas" aria-label="Secciones y formación extracurricular" className="relative pt-10 md:pt-14">
      <div className="relative">
      <div aria-hidden="true" className="sections-pattern pointer-events-none absolute inset-0" style={{ backgroundImage: `url(${patternAsset.url})` }} />
      <div className="relative mx-auto max-w-7xl px-5 text-center">
        <h2 className="font-display text-3xl font-bold text-navigation md:text-4xl">SECCIONES</h2>
      </div>
      <div className="relative mx-auto grid max-w-6xl gap-6 px-5 pb-16 pt-8 md:grid-cols-3 md:pb-20">
        {levels.map((level) => (
          <article key={level.title} className="formation-card group overflow-hidden rounded-lg bg-navigation text-paper">
            <div className="overflow-hidden"><img src={level.image} alt={level.alt} loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
            <div className="p-5"><h3 className="text-xl font-bold">{level.title}</h3><p className="mt-2 min-h-20 text-sm leading-relaxed text-paper/85">{level.text}</p><Button asChild variant="link" className="h-auto px-0 text-highlight hover:text-paper"><a href="#admisiones">Conoce más<ArrowRight aria-hidden="true" /></a></Button></div>
          </article>
        ))}
      </div>
      </div>
      <div className="extracurricular-band relative overflow-hidden bg-navigation text-paper">
        <img src={sportsImage} alt="Actividades deportivas entre estudiantes" loading="lazy" className="absolute inset-0 size-full object-cover md:left-1/3 md:w-2/3" />
        <div className="extracurricular-shade absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-6xl px-5 py-16 md:py-20">
          <h2 className="max-w-lg text-2xl font-bold md:text-3xl">FORMACIÓN EXTRACURRICULAR</h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-paper/85">Espacios artísticos, científicos, académicos, deportivos y culturales para potenciar habilidades, talentos y destrezas en una formación integral.</p>
          <Button asChild className="mt-6 bg-highlight text-navigation hover:bg-brick hover:text-paper"><a href="#admisiones">Conoce más<ArrowRight aria-hidden="true" /></a></Button>
        </div>
      </div>
      <div className="relative mt-12 bg-brick px-5 pb-14 md:mt-16 pt-16 sm:pb-16 sm:pt-20" aria-label="Nuestros pilares institucionales">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {institutionalPillars.map((pillar) => (
            <Button key={pillar.title} variant="ghost" aria-label={`${pillar.title}. ${pillar.detail}`} aria-pressed={flippedPillar === pillar.title} onClick={() => setFlippedPillar((current) => current === pillar.title ? null : pillar.title)} className={`pillar-flip group relative block h-[190px] w-full whitespace-normal rounded-lg p-0 text-left hover:bg-transparent ${flippedPillar === pillar.title ? "is-flipped" : ""}`}>
            <span className="pillar-flip-inner block size-full">
            <span aria-hidden="true" className="pillar-face relative flex size-full select-none flex-col justify-between overflow-hidden rounded-lg border-2 border-highlight bg-paper px-5 py-4">
              <img src={pillar.image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover opacity-20" />
              <div className="absolute left-6 top-0 h-1.5 w-12 rounded-b-sm bg-highlight transition-colors duration-200 group-hover:bg-brick" />
              <div className="institutional-corner" />
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex size-10 items-center justify-center rounded-xl bg-highlight text-navigation transition-colors duration-200 group-hover:bg-brick group-hover:text-paper">
                  <pillar.icon aria-hidden="true" className="size-5" />
                </div>
                <span className="rounded-md border border-highlight/60 bg-highlight/15 px-2.5 py-0.5 font-display text-[10px] font-bold uppercase tracking-wider text-brick">{pillar.tag}</span>
              </div>
              <div className="relative z-10">
                <span className="block font-display text-[15px] font-extrabold uppercase leading-snug text-navigation">{pillar.title}</span>
                <div className="my-1.5 flex items-center gap-1.5" aria-hidden="true"><span className="h-[2.5px] w-6 rounded-full bg-highlight" /><span className="size-1.5 rounded-full bg-brick" /><span className="h-px flex-1 bg-line" /></div>
                {pillar.languages ? (
                  <div className="flex flex-nowrap items-center gap-1" title="Inglés, francés, italiano, portugués y alemán">
                    {pillar.languages.map((language) => <span key={language} className="rounded-md border border-highlight/60 bg-highlight/15 px-1 py-0.5 text-[9.5px] font-semibold leading-none text-navigation">{language}</span>)}
                  </div>
                ) : <p className="text-[13px] font-medium leading-snug text-ink-soft">{pillar.description}</p>}
              </div>
            </span>
            <span aria-hidden="true" className="pillar-face pillar-back absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-highlight bg-pillar-back px-5 py-4 text-center text-paper">
              <pillar.icon className="size-7 text-highlight" />
              <span className="text-sm font-bold text-highlight">{pillar.title}</span>
              <span className="text-sm font-normal leading-relaxed">{pillar.detail}</span>
            </span>
            </span>
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}
