import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import lineAsset from "@/assets/linea-degrade.png.asset.json";
import scienceImage from "@/assets/news-science.jpg";
import libraryImage from "@/assets/news-library.jpg";
import sportsImage from "@/assets/news-sports.jpg";
import preschoolImage from "@/assets/fachada-2.jpg.asset.json";
import { NEWS_AUTOPLAY_MS } from "./news-settings";

const news = [
  { title: "Ideas que transforman", category: "Ciencia", image: scienceImage, alt: "Estudiantes presentando proyectos de ciencias", description: "La curiosidad, la observación y el trabajo en equipo hacen parte del aprendizaje en ciencias. Un espacio para explorar preguntas y compartir ideas." },
  { title: "Historias que nos unen", category: "Lectura", image: libraryImage, alt: "Estudiantes compartiendo una lectura en la biblioteca", description: "Leer abre nuevas conversaciones y otras formas de entender el mundo. La biblioteca es un punto de encuentro para descubrir historias y aprender juntos." },
  { title: "Pasión dentro y fuera de la cancha", category: "Deporte", image: sportsImage, alt: "Jóvenes jugando fútbol en una cancha", description: "El deporte es una oportunidad para fortalecer el compañerismo, la disciplina y el respeto. Cada encuentro invita a crecer como equipo." },
];

export function NewsCarousel() {
  const [viewportRef, carousel] = useEmblaCarousel({ loop: true, align: "center", duration: 45 });
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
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
    if (!carousel || paused || interacting || detail || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => carousel.scrollNext(), NEWS_AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [carousel, paused, interacting, detail, selected]);

  return (
    <section id="noticias" className="news-section py-12 md:py-16" aria-labelledby="news-title">
      <div className="mx-auto max-w-7xl px-5 text-center">
        <h2 id="news-title" className="font-display text-3xl font-bold text-navigation md:text-4xl">NOTICIAS Y EVENTOS</h2>
        <img src={lineAsset.url} alt="" className="mx-auto mt-5 h-auto w-60 max-w-full" />
      </div>
      <div
        className="relative mr-16 mt-6 max-w-7xl md:mx-auto md:mt-10"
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
              <div key={item.title} className="news-slide min-w-0 shrink-0 grow-0 basis-[80%] px-2 md:basis-[58%] md:px-3">
                <article className={`news-piece ${selected === index ? "is-selected" : ""}`} aria-label={item.title}>
                  <div className="relative overflow-hidden rounded-lg">
                    <img src={item.image} alt={item.alt} loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-700" />
                    <span className="absolute left-4 top-4 rounded bg-paper px-3 py-1 text-xs font-semibold text-brick">{item.category}</span>
                  </div>
                  <div className={`px-3 pb-4 pt-5 text-center transition-opacity duration-500 ${selected === index ? "opacity-100" : "opacity-0"}`}>
                    <Button onClick={() => setDetail(item)} tabIndex={selected === index ? 0 : -1} className="rounded-md bg-brick px-7 text-paper hover:bg-navigation hover:text-paper">Ver más<span className="sr-only">: {item.title}</span><ArrowRight aria-hidden="true" /></Button>
                    <h3 className="mx-auto mt-4 max-w-md text-xl font-semibold text-navigation md:text-2xl">{item.title}</h3>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-2 flex items-center justify-center gap-5">
          <Button variant="outline" size="icon" aria-label="Noticia anterior" onClick={() => carousel?.scrollPrev()} className="size-11 rounded-full border-brick text-brick hover:bg-brick hover:text-paper"><ArrowLeft /></Button>
          <span className="min-w-14 text-center text-sm font-medium text-ink-soft" aria-live="polite">{String(selected + 1).padStart(2, "0")} / {String(news.length).padStart(2, "0")}</span>
          <Button variant="outline" size="icon" aria-label="Noticia siguiente" onClick={() => carousel?.scrollNext()} className="size-11 rounded-full border-brick text-brick hover:bg-brick hover:text-paper"><ArrowRight /></Button>
          <Button variant="ghost" size="icon" aria-label={paused ? "Reanudar noticias" : "Pausar noticias"} title={paused ? "Reanudar" : "Pausar"} onClick={() => setPaused((value) => !value)} className="text-ink-soft hover:text-brick">{paused ? <Play /> : <Pause />}</Button>
        </div>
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

export function FormationHighlights() {
  return (
    <section id="areas" aria-label="Secciones y formación extracurricular" className="bg-panel pt-10 md:pt-14">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 pb-10 md:grid-cols-3 md:pb-14">
        {levels.map((level) => (
          <article key={level.title} className="formation-card group overflow-hidden rounded-lg bg-navigation text-paper">
            <div className="overflow-hidden"><img src={level.image} alt={level.alt} loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
            <div className="p-5"><h2 className="text-xl font-bold">{level.title}</h2><p className="mt-2 min-h-20 text-sm leading-relaxed text-paper/85">{level.text}</p><Button asChild variant="link" className="h-auto px-0 text-highlight hover:text-paper"><a href="#admisiones">Conoce más<ArrowRight aria-hidden="true" /></a></Button></div>
          </article>
        ))}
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
    </section>
  );
}