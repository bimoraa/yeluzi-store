import assert       from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test         from "node:test";

const __cart_button_path      = new URL(
  "../components/ui/animated_cart_button.tsx",
  import.meta.url,
);
const __featured_product_path = new URL(
  "../components/product/featured_product.tsx",
  import.meta.url,
);
const __product_story_path    = new URL(
  "../components/product/product_story.tsx",
  import.meta.url,
);

test("hero keeps the approved Indonesian product copy", async () => {

  const source = await Promise.all([
    readFile(__product_story_path, "utf8"),
    readFile(__cart_button_path, "utf8"),
    readFile(__featured_product_path, "utf8"),
  ]).then((files) => files.join("\n"));

  assert.match(source, /Jaket/);
  assert.match(source, /Varsity/);
  assert.match(source, /Masukkan ke tas/);
  assert.match(source, /Pilihan minggu ini/);
  assert.match(source, /Facebook/);
  assert.match(source, /Instagram/);
  assert.match(source, /TikTok/);
  assert.doesNotMatch(source, /Yeluzi \/ Drop 01/);

});
