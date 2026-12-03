import { test } from "node:test";
import { strict as assert } from "node:assert";
import { menuItems } from "./navigation-settings";

test("sitúa Admisiones primero y Formación al final", () => {
    assert.deepEqual(menuItems.map((item) => item.label), [
      "Admisiones", "Quiénes somos", "Plataformas", "Formación",
    ]);
});
test("abre la página interna de Admisiones", () => {
    assert.equal(menuItems[0].to, "/admisiones");
});