import { useRef, useState, type FormEvent } from "react";
import { CloudUpload, FileText, Send, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { formatFileSize, validateCvFile } from "./cv-validation";

const field = "mt-1.5 w-full rounded-xl border border-ink bg-paper px-3.5 py-2 text-xs text-ink outline-none transition focus:border-brick focus:ring-2 focus:ring-brick/20";
const label = "block text-xs font-semibold text-ink";

export function CvApplicationDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const resetFile = () => {
    setFile(null);
    setError("");
    if (inputRef.current) inputRef.current.value = "";
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!file) {
      setError("Selecciona tu hoja de vida en formato PDF antes de continuar.");
      return;
    }
    const values = new FormData(event.currentTarget);
    const body = [
      "Cordial saludo,",
      "",
      "Adjunto mi hoja de vida para participar en los procesos de selección del Colegio Emilio Valenzuela.",
      "",
      `Nombre: ${String(values.get("Nombre"))}`,
      `Correo: ${String(values.get("Correo"))}`,
      `Cargo o área de interés: ${String(values.get("Área"))}`,
      `Perfil o mensaje adicional: ${String(values.get("Mensaje")) || "Sin mensaje adicional"}`,
      `Archivo seleccionado: ${file.name} (${formatFileSize(file.size)})`,
      "",
      "Nota: adjunta manualmente el PDF seleccionado antes de enviar este correo.",
    ].join("\n");
    window.location.href = `mailto:seleccion@emiliovalenzuela.edu.co?subject=${encodeURIComponent("Hoja de Vida - Trabaja con nosotros | Colegio Emilio Valenzuela")}&body=${encodeURIComponent(body)}`;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-[26px] border-ink bg-paper p-6 text-ink">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl border border-ink bg-highlight text-ink"><FileText aria-hidden="true" /></span>
            <div className="text-left">
              <DialogTitle className="text-lg leading-tight text-ink">Enviar CV</DialogTitle>
              <DialogDescription className="mt-0.5 text-xs text-navigation">Trabaja con nosotros · Colegio Emilio Valenzuela</DialogDescription>
            </div>
          </div>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-3">
          <label className={label}>Nombre completo *<input name="Nombre" required autoComplete="name" placeholder="Ej. Andrés Felipe Rojas" className={field} /></label>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className={label}>Correo electrónico *<input name="Correo" type="email" required autoComplete="email" placeholder="correo@ejemplo.com" className={field} /></label>
            <label className={label}>Cargo o área de interés *<input name="Área" required placeholder="Ej. Docente Primaria" className={field} /></label>
          </div>
          <div>
            <span className={label}>Hoja de vida en formato PDF *</span>
            <label className="mt-1.5 flex w-full cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-ink p-4 text-center transition hover:bg-highlight/15">
              <CloudUpload aria-hidden="true" className="mb-1.5 size-6 text-brick" />
              <span className="text-xs font-semibold text-ink">Haz clic para seleccionar tu archivo PDF</span>
              <span className="mt-0.5 text-xs text-navigation">Solo archivos .PDF (máx. 10 MB)</span>
              <input
                ref={inputRef}
                type="file"
                accept=".pdf,application/pdf"
                className="sr-only"
                aria-label="Seleccionar hoja de vida en PDF"
                onChange={(event) => {
                  const selected = event.target.files?.[0] ?? null;
                  if (!selected) { resetFile(); return; }
                  const validationError = validateCvFile(selected);
                  if (validationError) {
                    resetFile();
                    setError(validationError);
                    return;
                  }
                  setError("");
                  setFile(selected);
                }}
              />
            </label>
            {file && (
              <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl border border-ink bg-paper p-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <FileText aria-hidden="true" className="size-5 shrink-0 text-brick" />
                  <div className="min-w-0 text-left"><p className="truncate text-xs font-semibold">{file.name}</p><p className="text-[11px] text-navigation">{formatFileSize(file.size)}</p></div>
                </div>
                <Button type="button" variant="ghost" size="icon" aria-label="Quitar archivo" onClick={resetFile} className="size-8 shrink-0 text-navigation hover:bg-brick-soft hover:text-brick"><Trash2 aria-hidden="true" className="size-4" /></Button>
              </div>
            )}
            {error && <p role="alert" className="mt-1.5 text-[11px] font-semibold text-brick">{error}</p>}
          </div>
          <label className={label}>Perfil o mensaje adicional<textarea name="Mensaje" rows={2} placeholder="Cuéntanos brevemente sobre tu experiencia..." className={`${field} resize-none`} /></label>
          <p className="rounded-xl bg-highlight/20 p-3 text-[11px] leading-relaxed text-navigation">Al continuar se abrirá tu aplicación de correo. Por seguridad del navegador, adjunta allí el PDF que seleccionaste antes de enviar.</p>
          <div className="flex items-center justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="rounded-full border-ink text-xs text-ink hover:bg-navigation hover:text-paper">Cerrar</Button>
            <Button type="submit" className="rounded-full bg-ink text-xs text-paper hover:bg-brick"><Send aria-hidden="true" className="size-3.5" />Continuar en mi correo</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
