import { test } from "node:test";
import { strict as assert } from "node:assert";
import { formationSubmenuItems, menuItems, psePaymentUrl } from "./navigation-settings";

test("sitúa Admisiones primero y Formación al final", () => {
    assert.deepEqual(menuItems.map((item) => item.label), [
      "Admisiones", "Conócenos", "Plataformas", "Formación",
    ]);
});
test("abre la página interna de Admisiones", () => {
    assert.equal(menuItems[0]?.to, "/admisiones");
});
test("Conócenos abre su página interna", () => {
    assert.equal(menuItems.find((item) => item.label === "Conócenos")?.to, "/conocenos");
});
test("Bachillerato abre su página interna", () => {
    assert.equal(formationSubmenuItems.find((item) => item.label === "Bachillerato")?.href, "/bachillerato");
});
test("PSE usa el enlace de pago indicado", () => {
    assert.equal(psePaymentUrl, "https://checkout.wompi.co/l/nEs7QN");
});