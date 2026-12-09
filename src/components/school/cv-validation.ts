export const MAX_CV_FILE_SIZE = 10 * 1024 * 1024;

export type CvFileLike = Pick<File, "name" | "type" | "size">;

export function validateCvFile(file: CvFileLike): string | null {
  const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
  if (!isPdf) return "Solo se admiten archivos en formato PDF (.pdf).";
  if (file.size > MAX_CV_FILE_SIZE) return "El archivo PDF supera el límite máximo de 10 MB.";
  return null;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
