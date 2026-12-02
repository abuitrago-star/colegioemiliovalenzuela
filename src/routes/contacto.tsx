import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { SiteLayout } from "@/components/school/site-layout";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/contacto")({
  component: ContactPage,
  head: () => ({ meta: [
    { title: "Contacto — Colegio Emilio Valenzuela" },
    { name: "description", content: "Comunícate con el Colegio Emilio Valenzuela: teléfonos, correos de Admisiones y contacto, Tesorería y dirección." },
    { property: "og:title", content: "Contacto — Colegio Emilio Valenzuela" },
    { property: "og:description", content: "Encuentra los canales de atención del Colegio Emilio Valenzuela." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
});

function ContactPage() {
  return <SiteLayout>
    <main className="bg-paper">
      <section className="border-b border-line px-5 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase text-brick">Colegio Emilio Valenzuela</p>
          <h1 className="mt-3 font-display text-4xl font-bold text-navigation md:text-5xl">Contacto</h1>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2 md:py-20">
        <div>
          <h2 className="text-2xl font-bold text-navigation">Admisiones</h2>
          <div className="mt-6 space-y-5 text-ink-soft">
            <a href="tel:+573124804441" className="flex items-center gap-3 hover:text-brick"><Phone className="size-5 shrink-0 text-brick" />312 480 44 41</a>
            <a href="mailto:admisiones@emiliovalenzuela.edu.co" className="flex items-center gap-3 hover:text-brick"><Mail className="size-5 shrink-0 text-brick" /><span className="break-all">admisiones@emiliovalenzuela.edu.co</span></a>
          </div>
          <Button asChild className="mt-8 bg-brick text-paper hover:bg-navigation"><a href="https://wa.me/573124804441" target="_blank" rel="noopener noreferrer"><MessageCircle />WhatsApp Admisiones</a></Button>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-navigation">Contacto general</h2>
          <div className="mt-6 space-y-5 text-ink-soft">
            <a href="tel:+576017042298" className="flex items-center gap-3 hover:text-brick"><Phone className="size-5 shrink-0 text-brick" />(601) 7042298</a>
            <a href="mailto:contactenos@emiliovalenzuela.edu.co" className="flex items-center gap-3 hover:text-brick"><Mail className="size-5 shrink-0 text-brick" /><span className="break-all">contactenos@emiliovalenzuela.edu.co</span></a>
            <p className="flex items-center gap-3"><MapPin className="size-5 shrink-0 text-brick" />Carrera 68 Nº 180 - 45</p>
          </div>
          <h3 className="mt-8 font-semibold text-navigation">Tesorería (solo WhatsApp)</h3>
          <Button asChild variant="outline" className="mt-3 border-brick text-brick hover:bg-brick hover:text-paper"><a href="https://wa.me/573208399660" target="_blank" rel="noopener noreferrer"><MessageCircle />320 839 9660</a></Button>
        </div>
      </section>
    </main>
  </SiteLayout>;
}