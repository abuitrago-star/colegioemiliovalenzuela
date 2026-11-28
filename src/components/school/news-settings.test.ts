import { test } from "node:test";
import { strict as assert } from "node:assert";
import { NEWS_AUTOPLAY_MS } from "./news-settings";

test("el carrusel avanza automáticamente cada 5 segundos", () => {
  assert.equal(NEWS_AUTOPLAY_MS, 5000);
});
