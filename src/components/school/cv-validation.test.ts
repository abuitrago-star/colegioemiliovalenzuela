import { test } from "node:test";
import { strict as assert } from "node:assert";
import { MAX_CV_FILE_SIZE, validateCvFile } from "./cv-validation";

test("acepta una hoja de vida PDF de hasta 10 MB", () => {
  assert.equal(validateCvFile({ name: "hoja-de-vida.pdf", type: "application/pdf", size: MAX_CV_FILE_SIZE }), null);
});

test("rechaza un PDF que supera 10 MB", () => {
  assert.equal(
    validateCvFile({ name: "hoja-de-vida.pdf", type: "application/pdf", size: MAX_CV_FILE_SIZE + 1 }),
    "El archivo PDF supera el límite máximo de 10 MB.",
  );
});

test("rechaza archivos que no sean PDF", () => {
  assert.equal(
    validateCvFile({ name: "hoja-de-vida.docx", type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", size: 1000 }),
    "Solo se admiten archivos en formato PDF (.pdf).",
  );
});
