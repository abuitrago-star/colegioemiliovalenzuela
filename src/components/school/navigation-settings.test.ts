import { test } from "node:test";
import { strict as assert } from "node:assert";
import { menuItems } from "./navigation-settings";

test("sitúa Admisiones primero y Contacto al final", () => {
    assert.deepEqual(menuItems.map((item) => item.label), [
      "Admisiones", "Quiénes somos", "Plataformas", "Formación", "Contacto",
    ]);
});
test("abre las páginas internas de Admisiones y Contacto", () => {
    assert.equal(menuItems[0].to, "/admisiones");
    assert.equal(menuItems[4].to, "/contacto");
});