import assert       from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test         from "node:test";

const __featured_product_path = new URL(
  "../components/product/featured_product.tsx",
  import.meta.url,
);
const __product_story_path    = new URL(
  "../components/product/product_story.tsx",
  import.meta.url,
);
const __store_header_path     = new URL(
  "../components/store/store_header.tsx",
  import.meta.url,
);
const __mobile_nav_path       = new URL(
  "../components/store/mobile_nav.tsx",
  import.meta.url,
);
const __collection_section_path = new URL(
  "../components/product/collection_section.tsx",
  import.meta.url,
);
const __product_visual_path = new URL(
  "../components/product/product_visual.tsx",
  import.meta.url,
);
const __product_catalog_path = new URL(
  "../components/product/product_catalog.ts",
  import.meta.url,
);
const __collection_nav_path = new URL(
  "../components/store/collection_nav.tsx",
  import.meta.url,
);
const __dropdown_path = new URL(
  "../components/ui/dropdown.tsx",
  import.meta.url,
);

test("product compositions use shared UI primitives", async () => {

  const [featured_product, product_story, store_header] = await Promise.all([
    readFile(__featured_product_path, "utf8"),
    readFile(__product_story_path, "utf8"),
    readFile(__store_header_path, "utf8"),
  ]);

  assert.match(featured_product, /components\/ui\/accordion/);
  assert.match(featured_product, /components\/product\/product_card/);
  assert.match(product_story, /components\/ui\/brand_icon_button/);
  assert.match(product_story, /components\/ui\/color_picker/);
  assert.match(store_header, /components\/store\/brand_lockup/);
  assert.match(store_header, /components\/store\/store_actions/);
  assert.match(store_header, /components\/store\/mobile_nav/);
  assert.match(store_header, /__store_actions[\s\S]*__mobile_nav/);
  assert.match(featured_product, /yeluzi_featured_model\.png/);
  assert.match(featured_product, /arrow_right_up/);

});

test("mobile navigation exposes reusable accessible state", async () => {

  const mobile_nav = await readFile(__mobile_nav_path, "utf8");

  assert.match(mobile_nav, /aria-expanded=\{is_open\}/);
  assert.match(mobile_nav, /aria-hidden=\{!is_open\}/);
  assert.match(mobile_nav, /tabIndex=\{is_open \? undefined : -1\}/);
  assert.match(mobile_nav, /event\.key === "Escape"/);

});

test("the capsule section exposes working filters and reusable cards", async () => {

  const source = await readFile(__collection_section_path, "utf8");

  assert.match(source, /components\/store\/collection_nav/);
  assert.match(source, /components\/product\/collection_product_card/);
  assert.match(source, /requestAnimationFrame/);
  assert.match(source, /active_filter/);
  assert.match(source, /active_new/);
  assert.match(source, /active_sale/);
  assert.match(source, /normalized_query/);
  assert.match(source, /Belum ada yang cocok sama pencarian ini/);
  assert.match(source, /Keluar sebentar/);
  assert.doesNotMatch(source, /Drop 01|Capsule 01|01 — 03/);

});

test("collection tools toggle the reusable filter row directly", async () => {

  const [collection_nav, dropdown] = await Promise.all([
    readFile(__collection_nav_path, "utf8"),
    readFile(__dropdown_path, "utf8"),
  ]);

  assert.match(collection_nav, /components\/store\/collection_filter_controls/);
  assert.doesNotMatch(collection_nav, /components\/store\/mobile_nav/);
  assert.doesNotMatch(collection_nav, /<select/);
  assert.doesNotMatch(collection_nav, /role="dialog"|collection_tools_panel/);
  assert.match(collection_nav, /aria-controls=\{filters_id\}/);
  assert.match(collection_nav, /aria-label=\{filters_open \? "Tutup filter koleksi"/);
  assert.match(collection_nav, /is_open\s+:\s+filters_open/);
  assert.match(dropdown, /aria-haspopup="listbox"/);
  assert.match(dropdown, /role="option"/);
  assert.match(dropdown, /event\.key === "Escape"/);

});

test("collection navigation handoff follows scroll progress", async () => {

  const source = await readFile(__collection_section_path, "utf8");

  assert.match(source, /requestAnimationFrame\(__update_nav_handoff\)/);
  assert.match(source, /--nav-handoff-progress/);
  assert.match(source, /addEventListener\("scroll", __request_nav_handoff, \{ passive: true \}\)/);
  assert.doesNotMatch(source, /IntersectionObserver/);

});

test("the hero color selector maps every colorway to a real image", async () => {

  const [catalog, visual] = await Promise.all([
    readFile(__product_catalog_path, "utf8"),
    readFile(__product_visual_path, "utf8"),
  ]);

  assert.match(catalog, /id\s+:\s+"oxblood"/);
  assert.match(catalog, /id\s+:\s+"black"/);
  assert.match(catalog, /id\s+:\s+"navy"/);
  assert.match(catalog, /yeluzi_varsity_black\.png/);
  assert.match(catalog, /yeluzi_varsity_navy\.png/);
  assert.match(visual, /selected_color === variant\.id/);
  assert.match(visual, /jacket_image is_selected/);

});
