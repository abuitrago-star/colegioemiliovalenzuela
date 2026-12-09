import { createFileRoute } from "@tanstack/react-router";
import { Fragment, useState, type FormEvent } from "react";
import { BriefcaseBusiness, ClipboardList, Copy, ExternalLink, FileUp, Mail, MessageCircle } from "lucide-react";
import { SiteLayout } from "@/components/school/site-layout";
import { CvApplicationDialog } from "@/components/school/cv-application-dialog";
import { dependencies, INSTITUTIONAL_LANDLINE, type ContactDependency } from "@/components/school/contact-data";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import gardenAsset from "@/assets/fachada-1.jpg.asset.json";

export const Route = createFileRoute("/contacto")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contacto y Dependencias — Colegio Emilio Valenzuela" },
      { name: "description", content: "Directorio de dependencias del Colegio Emilio Valenzuela: responsables, teléfonos, extensiones, correos, PQRS y hojas de vida." },
      { property: "og:title", content: "Contacto y Dependencias — Colegio Emilio Valenzuela" },
      { property: "og:description", content: "Comunícate directamente con Admisiones, secretarías, servicios escolares y demás dependencias del colegio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

type ContactSelection = { dependency: ContactDependency; mode: "email" | "whatsapp" };

const field = "mt-1.5 w-full rounded-xl border border-ink bg-paper px-3.5 py-2 text-xs text-ink outline-none transition focus:border-brick focus:ring-2 focus:ring-brick/20";
const label = "block text-xs font-semibold text-ink";

function cardClasses(variant: ContactDependency["variant"]) {
  if (variant === "red") return "border-ink bg-brick text-paper";
  if (variant === "dark") return "border-ink bg-navigation text-paper";
  return "border-ink bg-paper text-ink";
}

function ContactPage() {
  const [selected, setSelected] = useState<ContactSelection | null>(null);
  const [copied, setCopied] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [pqrsOpen, setPqrsOpen] = useState(false);

  const openContact = (dependency: ContactDependency, mode: ContactSelection["mode"]) => {
    setCopied(false);
    setSelected({ dependency, mode });
  };

  const contactTarget = selected
    ? selected.mode === "whatsapp"
      ? "+57 312 480 44 41"
      : selected.dependency.email
    : "";

  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selected) return;
    const values = new FormData(event.currentTarget);
    const name = String(values.get("Nombre") ?? "").trim();
    const message = String(values.get("Mensaje") ?? "").trim();
    const fullMessage = `${message}\n\nAtentamente,\n${name}`;
    if (selected.mode === "whatsapp" && selected.dependency.whatsapp) {
      window.open(`https://wa.me/${selected.dependency.whatsapp}?text=${encodeURIComponent(fullMessage)}`, "_blank", "noopener,noreferrer");
    } else {
      const subject = `Consulta ${selected.dependency.title} | Colegio Emilio Valenzuela`;
      window.location.href = `mailto:${selected.dependency.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullMessage)}`;
    }
  };

  const submitPqrs = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const lines = Array.from(values.entries()).map(([key, value]) => `${key}: ${String(value)}`);
    const subject = `${String(values.get("Tipo de solicitud"))} - ${String(values.get("Asunto"))} | PQRS Colegio Emilio Valenzuela`;
    window.location.href = `mailto:pqrs@emiliovalenzuela.edu.co?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
  };

  return (
    <SiteLayout>
      <main id="dependencias" className="scroll-mt-32 bg-paper px-4 py-10 text-ink sm:px-6 sm:py-12 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 text-center">
            <p className="mb-2 text-xs font-semibold uppercase text-brick">Colegio Emilio Valenzuela</p>
            <h1 className="text-3xl font-bold text-ink sm:text-[34px]">Contacto y Dependencias</h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">Encuentra el responsable, la extensión y el canal directo de cada área institucional.</p>
          </div>

          <section aria-label="Directorio de dependencias" className="grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-10">
            {dependencies.map((dependency, index) => (
              <Fragment key={dependency.id}>
                <article
                  id={dependency.id}
                  className={`animate-rise flex min-h-[356px] scroll-mt-32 flex-col justify-between rounded-[26px] border p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl ${cardClasses(dependency.variant)}`}
                  style={{ animationDelay: `${(index % 3) * 60}ms` }}
                >
                  <div>
                    <h2 className="mb-2 min-h-[58px] text-[1.35rem] font-bold leading-[1.2]">{dependency.title}</h2>
                    <p className={`mb-4 min-h-[40px] text-[13px] leading-snug ${dependency.variant === "outline" ? "text-navigation" : "text-paper/90"}`}>{dependency.subtitle}</p>
                    <div className="flex min-h-[92px] items-end justify-between gap-3 text-xs">
                      <div className="min-w-0">
                        {dependency.person && <p className="text-sm font-semibold leading-tight">{dependency.person}</p>}
                        <p className={`mt-1 text-xs leading-snug ${dependency.variant === "outline" ? "text-navigation" : "text-paper/85"}`}>{dependency.role}</p>
                      </div>
                      <div className="shrink-0 text-right">
                        <span className="block text-[13px] font-semibold leading-tight">{INSTITUTIONAL_LANDLINE}</span>
                        <span className={`mt-1 block text-xs font-semibold ${dependency.variant === "outline" ? "text-navigation" : "text-paper/85"}`}>Ext. {dependency.extension}</span>
                      </div>
                    </div>
                  </div>
                  <div className={`mt-4 flex flex-wrap justify-center gap-2 border-t pt-4 ${dependency.variant === "outline" ? "border-ink" : "border-paper/30"}`}>
                    {dependency.id === "pqrs" ? (
                      <Button type="button" onClick={() => setPqrsOpen(true)} className="h-auto rounded-full border border-ink bg-paper px-4 py-2 text-[11.5px] text-ink hover:bg-navigation hover:text-paper"><ClipboardList aria-hidden="true" className="size-3.5" />Formulario PQRS</Button>
                    ) : (
                      <>
                        {dependency.whatsapp && (
                          <Button type="button" onClick={() => openContact(dependency, "whatsapp")} className={`h-auto rounded-full border px-3 py-2 text-[11.5px] ${dependency.variant === "outline" ? "border-ink bg-ink text-paper hover:bg-brick" : "border-ink bg-paper text-ink hover:bg-navigation hover:text-paper"}`}><MessageCircle aria-hidden="true" className="size-3.5" />Contáctanos</Button>
                        )}
                        <Button type="button" onClick={() => openContact(dependency, "email")} className={`h-auto rounded-full border px-3 py-2 text-[11.5px] ${dependency.variant === "outline" ? "border-ink bg-ink text-paper hover:bg-brick" : "border-ink bg-paper text-ink hover:bg-brick hover:text-paper"}`}><Mail aria-hidden="true" className="size-3.5" />Enviar correo</Button>
                      </>
                    )}
                  </div>
                </article>
                {index === 1 && (
                  <article id="trabaja-con-nosotros" className="group animate-rise relative flex min-h-[356px] scroll-mt-32 flex-col items-center justify-center overflow-hidden rounded-[26px] border border-ink p-6 text-center text-paper shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                    <img src={gardenAsset.url} alt="Jardines del Colegio Emilio Valenzuela" loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-highlight/60" />
                    <div className="relative z-10 flex flex-col items-center">
                      <BriefcaseBusiness aria-hidden="true" className="mb-4 size-16 rounded-2xl border-2 border-paper bg-navigation p-3 text-highlight shadow-lg" />
                      <h2 className="mb-3 text-2xl font-bold text-paper">Trabaja con nosotros</h2>
                      <p className="mb-5 max-w-56 text-sm font-medium text-paper">Gestión de Talento Humano · Ext. 109</p>
                      <Button type="button" onClick={() => setCvOpen(true)} className="h-auto rounded-full border border-ink bg-paper px-5 py-2 text-xs text-ink shadow-md hover:bg-ink hover:text-paper"><FileUp aria-hidden="true" className="size-4" />Enviar CV</Button>
                    </div>
                  </article>
                )}
              </Fragment>
            ))}
          </section>
        </div>
      </main>

      <Dialog open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <DialogContent className="w-[calc(100%-2rem)] max-w-md rounded-[26px] border-ink bg-paper p-6 text-ink">
          {selected && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3">
                  <span className={`grid size-11 shrink-0 place-items-center rounded-2xl text-paper ${selected.mode === "whatsapp" ? "bg-navigation" : "bg-brick"}`}>
                    {selected.mode === "whatsapp" ? <MessageCircle aria-hidden="true" /> : <Mail aria-hidden="true" />}
                  </span>
                  <div className="text-left">
                    <DialogTitle className="text-lg leading-tight">{selected.mode === "whatsapp" ? "Contáctanos por WhatsApp" : "Enviar correo electrónico"}</DialogTitle>
                    <DialogDescription className="mt-0.5 text-xs">{selected.dependency.title}</DialogDescription>
                  </div>
                </div>
              </DialogHeader>
              <div className="space-y-1.5 rounded-2xl border border-ink bg-paper p-3.5 text-xs">
                <div className="flex justify-between gap-3"><span className="text-navigation">Responsable:</span><span className="text-right font-semibold">{selected.dependency.person || "Equipo Institucional"}</span></div>
                <div className="flex justify-between gap-3"><span className="text-navigation">Canal directo:</span><span className="break-all text-right font-semibold text-brick">{contactTarget}</span></div>
                <div className="flex justify-between gap-3"><span className="text-navigation">Teléfono fijo:</span><span className="text-right font-semibold">{INSTITUTIONAL_LANDLINE} Ext. {selected.dependency.extension}</span></div>
              </div>
              <form key={`${selected.dependency.id}-${selected.mode}`} onSubmit={submitContact} className="space-y-3">
                <label className={label}>Tu nombre completo<input name="Nombre" required autoComplete="name" placeholder="Ej. María Fernanda Gómez" className={field} /></label>
                <label className={label}>Mensaje para la dependencia<textarea name="Mensaje" rows={3} required defaultValue={`Cordial saludo ${selected.dependency.person}, me comunico desde la web del Colegio Emilio Valenzuela con el área de ${selected.dependency.title}.`} className={`${field} resize-none`} /></label>
                <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={async () => {
                      await navigator.clipboard.writeText(contactTarget);
                      setCopied(true);
                    }}
                    className="rounded-full border-ink text-xs text-ink hover:bg-navigation hover:text-paper"
                  ><Copy aria-hidden="true" className="size-3.5" />{copied ? "Dato copiado" : "Copiar dato"}</Button>
                  <Button type="submit" className="rounded-full bg-brick text-xs text-paper hover:bg-navigation">{selected.mode === "whatsapp" ? "Abrir WhatsApp" : "Abrir correo"}<ExternalLink aria-hidden="true" className="size-3.5" /></Button>
                </div>
              </form>
            </>
          )}
        </DialogContent>
      </Dialog>

      <CvApplicationDialog open={cvOpen} onOpenChange={setCvOpen} />

      <Dialog open={pqrsOpen} onOpenChange={setPqrsOpen}>
        <DialogContent className="max-h-[92dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-[26px] border-ink bg-paper p-6 text-ink">
          <DialogHeader>
            <div className="flex items-center gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl border border-ink bg-brick text-paper"><ClipboardList aria-hidden="true" /></span>
              <div className="text-left"><DialogTitle className="text-lg">Formulario PQRS</DialogTitle><DialogDescription className="text-xs">Peticiones, Quejas, Reclamos y Sugerencias</DialogDescription></div>
            </div>
          </DialogHeader>
          <p className="rounded-xl bg-highlight/20 p-3 text-[11px] leading-relaxed text-navigation">Al continuar se abrirá tu aplicación de correo con la solicitud diligenciada. El radicado oficial lo asignará el colegio al recibirla.</p>
          <form onSubmit={submitPqrs} className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <label className={label}>Tipo de solicitud *<select name="Tipo de solicitud" required defaultValue="" className={field}><option value="" disabled>Selecciona una opción</option><option>Petición</option><option>Queja</option><option>Reclamo</option><option>Sugerencia</option></select></label>
              <label className={label}>Dependencia relacionada *<select name="Dependencia" required defaultValue="PQRS" className={field}>{dependencies.map((dependency) => <option key={dependency.id}>{dependency.title}</option>)}<option>Gestión General</option></select></label>
            </div>
            <label className={label}>Nombre completo *<input name="Nombre completo" required autoComplete="name" className={field} /></label>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className={label}>Correo electrónico *<input name="Correo electrónico" type="email" required autoComplete="email" className={field} /></label>
              <label className={label}>Teléfono de contacto *<input name="Teléfono" type="tel" required autoComplete="tel" className={field} /></label>
            </div>
            <label className={label}>Asunto *<input name="Asunto" required placeholder="Resumen breve de tu solicitud" className={field} /></label>
            <label className={label}>Descripción detallada *<textarea name="Descripción" rows={3} required placeholder="Describe los hechos, fechas o detalles de tu solicitud..." className={`${field} resize-none`} /></label>
            <div className="flex items-center justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setPqrsOpen(false)} className="rounded-full border-ink text-xs text-ink hover:bg-navigation hover:text-paper">Cerrar</Button>
              <Button type="submit" className="rounded-full bg-brick text-xs text-paper hover:bg-ink"><Mail aria-hidden="true" className="size-3.5" />Continuar en mi correo</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </SiteLayout>
  );
}
