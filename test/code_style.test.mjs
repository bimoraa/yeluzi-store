import assert                from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import test                  from "node:test";

const __app_path        = new URL("../app/", import.meta.url);
const __components_path = new URL("../components/", import.meta.url);
const __styles_path     = new URL("../app/globals.css", import.meta.url);

async function __collect_typescript_files(directory) {

  const entries = await readdir(directory, { withFileTypes: true });
  const files   = [];

  for (const entry of entries) {
    const path = new URL(`${entry.name}${entry.isDirectory() ? "/" : ""}`, directory);

    if (entry.isDirectory()) {
      files.push(...await __collect_typescript_files(path));
    } else if (entry.name.endsWith(".tsx") || entry.name.endsWith(".ts")) {
      files.push(path);
    }
  }

  return files;

}

test("named functions use lowercase identifiers", async () => {

  const files = [
    ...await __collect_typescript_files(__app_path),
    ...await __collect_typescript_files(__components_path),
  ];

  for (const file of files) {
    const source          = await readFile(file, "utf8");
    const function_names  = [...source.matchAll(/function\s+([A-Za-z_$][\w$]*)/g)]
      .map((match) => match[1]);

    for (const function_name of function_names) {
      assert.equal(function_name, function_name.toLowerCase());
    }
  }

});

test("the hero uses a flat background", async () => {

  const source = await readFile(__styles_path, "utf8");
  const hero_rule = source.match(/\.hero_shell\s*\{[^}]*\}/s)?.[0] ?? "";

  assert.doesNotMatch(hero_rule, /gradient\(/i);
  assert.match(source, /\.hero_shell\s*\{[^}]*height:\s*100dvh;/s);
  assert.doesNotMatch(source, /\.hero_shell\s*\{[^}]*border-radius:/s);

});

test("product controls use the refined compact treatment", async () => {

  const source = await readFile(__styles_path, "utf8");

  assert.match(source, /\.product_stage\s*\{[^}]*border:\s*0;/s);
  assert.match(source, /\.cart_button\s*\{[^}]*text-transform:\s*none;/s);
  assert.match(source, /\.cart_button\s*\{[^}]*18\.75rem/s);
  assert.match(source, /\.color_picker_label\s*\{[^}]*text-transform:\s*none;/s);
  assert.match(source, /\.color_picker\s*\{[^}]*display:\s*flex;/s);
  assert.match(source, /\.product_stage\s*\{[^}]*40rem/s);
  assert.match(source, /\.product_stage\s*\{[^}]*border-radius:\s*0\.85rem;/s);

});

test("the desktop product stage uses symmetrical side columns", async () => {

  const source = await readFile(__styles_path, "utf8");

  assert.match(
    source,
    /\.hero_content\s*\{[^}]*grid-template-columns:\s*minmax\(17rem,\s*1fr\)\s*minmax\(25rem,\s*40rem\)\s*minmax\(17rem,\s*1fr\);/s,
  );

});

test("the hero entrance uses transform-only choreography", async () => {

  const source = await readFile(__styles_path, "utf8");

  assert.match(source, /@keyframes cart_enter/);
  assert.match(source, /\.cart_button\s*\{[^}]*animation:\s*cart_enter/s);
  assert.match(source, /@keyframes stage_enter/);
  assert.match(source, /prefers-reduced-motion:\s*reduce/);
  assert.match(source, /animation-delay:\s*0ms\s*!important/);

});

test("the product navigation arc shares the navbar material and responds to scroll", async () => {

  const styles_source     = await readFile(__styles_path, "utf8");
  const component_source  = await readFile(
    new URL("../components/store/product_navigation.tsx", import.meta.url),
    "utf8",
  );

  assert.match(styles_source, /--navigation-surface:/);
  assert.match(styles_source, /\.header_arc\s*\{[^}]*background:\s*var\(--navigation-surface\)/s);
  assert.match(styles_source, /\.hero_header\s*\{[^}]*background:\s*var\(--navigation-surface\)/s);
  assert.match(styles_source, /var\(--header-arc-progress\)/);
  assert.match(
    styles_source,
    /\.header_arc\s*\{[^}]*--header-arc-scale:\s*calc\(1 - var\(--header-arc-progress\)\)/s,
  );
  assert.match(
    styles_source,
    /\.header_arc\s*\{[^}]*transform:\s*translateX\(-50%\) scale\(var\(--header-arc-scale\)\)/s,
  );
  assert.match(component_source, /from "motion\/react"/);
  assert.match(component_source, /use_spring\(raw_progress/);

});

test("the mobile navigation uses accessible dropdown choreography", async () => {

  const source = await readFile(__styles_path, "utf8");

  assert.match(source, /\.t-dropdown\s*\{[^}]*transform:\s*scale/s);
  assert.match(source, /\.t-dropdown\.is-open\s*\{[^}]*pointer-events:\s*auto/s);
  assert.match(source, /\.mobile_nav_panel\s*\{[^}]*position:\s*fixed/s);
  assert.match(source, /\.mobile_nav_panel\s*\{[^}]*height:\s*100dvh/s);
  assert.match(source, /\.mobile_nav_panel\s*\{[^}]*backdrop-filter:\s*blur/s);
  assert.match(source, /\.mobile_nav_panel\.is-open \.mobile_nav_links a/s);
  assert.match(source, /\.featured_badge\s*\{[^}]*position:\s*absolute/s);
  assert.doesNotMatch(source, /\.featured_heading\s*\{[^}]*text-transform:\s*uppercase/s);

});

test("the editorial capsule uses a sticky desktop navigation and responsive layout", async () => {

  const source             = await readFile(__styles_path, "utf8");
  const desktop_nav_start  = source.indexOf("@media (min-width: 821px)");
  const desktop_nav_end    = source.indexOf("@media (max-width: 1180px)");
  const desktop_nav_source = source.slice(desktop_nav_start, desktop_nav_end);

  assert.match(source, /\.collection_nav\s*\{[^}]*position:\s*sticky/s);
  assert.match(source, /\.collection_nav\s*\{[^}]*backdrop-filter:\s*blur/s);
  assert.match(source, /\.hero_header\s*\{[^}]*position:\s*sticky/s);
  assert.match(
    source,
    /@media \(min-width:\s*821px\)[\s\S]*\.collection_nav\s*\{[^}]*position:\s*fixed/s,
  );
  assert.match(
    desktop_nav_source,
    /\.collection_nav_top,\s*\.collection_nav_filters\s*\{[^}]*backdrop-filter:\s*blur/s,
  );
  assert.match(
    desktop_nav_source,
    /\.collection_nav_top,\s*\.collection_nav_filters\s*\{[^}]*background:\s*var\(--collection-navigation-surface\)/s,
  );
  assert.match(source, /\.collection_nav_filters\[data-open="false"\]/s);
  assert.match(source, /\.t-panel-slide\s*\{[^}]*filter:\s*blur/s);
  assert.match(source, /\.t-panel-slide\[data-open="true"\]/s);
  assert.match(source, /\.collection_campaign\s*\{[^}]*grid-template-columns:/s);
  assert.match(source, /\.campaign_image::after\s*\{[^}]*linear-gradient/s);
  assert.match(source, /\.campaign_caption\s*\{(?![^}]*background:)[^}]*text-shadow:/s);
  assert.match(source, /\.collection_product_grid\s*\{[^}]*repeat\(3,/s);
  assert.match(
    source,
    /@media \(max-width:\s*820px\)[\s\S]*\.collection_nav\s*\{[^}]*display:\s*block/s,
  );
  assert.match(
    source,
    /@media \(max-width:\s*820px\)[\s\S]*\.collection_nav\s*\{[^}]*position:\s*fixed/s,
  );
  assert.match(
    source,
    /@media \(max-width:\s*820px\)[\s\S]*\.collection_nav_top\s*\{[^}]*var\(--nav-handoff-progress/s,
  );
  assert.match(
    source,
    /@media \(max-width:\s*820px\)[\s\S]*\.collection_nav_filters\s*\{[^}]*grid-template-columns:/s,
  );

});
