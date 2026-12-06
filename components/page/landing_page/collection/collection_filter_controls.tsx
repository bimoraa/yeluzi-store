
import { createElement as create_element } from "react";

import type { catalog_category } from "@/components/product/product_catalog";
import { __dropdown }            from "@/components/ui/dropdown";
import { __solar_icon }          from "@/components/ui/solar_icon";

export type collection_filter = catalog_category | "all";

type collection_filter_controls_properties = {
  active_filter: collection_filter;
  active_new: boolean;
  active_sale: boolean;
  class_name?: string;
  controls_id?: string;
  is_open?: boolean;
  on_filter_change: (filter: collection_filter) => void;
  on_new_change: () => void;
  on_query_change: (query: string) => void;
  on_sale_change: () => void;
  query: string;
};

const __category_options: readonly {
  label: string;
  value: collection_filter;
}[] = [
  { label: "Semua pakaian", value: "all" },
  { label: "Luaran",        value: "outerwear" },
  { label: "Atasan",        value: "tops" },
  { label: "Bawahan",       value: "bottoms" },
];

const __category_filters: readonly {
  id: catalog_category;
  label: string;
}[] = [
  { id: "outerwear", label: "Luaran" },
  { id: "tops",      label: "Atasan" },
  { id: "bottoms",   label: "Bawahan" },
];

/**
 * @description Renders the reusable category, availability, sale, and search controls.
 * @param properties The current collection filters and update callbacks.
 * @returns A complete set of collection filter controls.
 */
export function __collection_filter_controls({
  active_filter,
  active_new,
  active_sale,
  class_name = "",
  controls_id,
  is_open = true,
  on_filter_change,
  on_new_change,
  on_query_change,
  on_sale_change,
  query,
}: collection_filter_controls_properties) {

  const class_names = [
    "collection_filter_controls",
    class_name,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={class_names}
      id={controls_id}
      data-open={is_open}
      aria-hidden={!is_open}
      inert={is_open ? undefined : true}
    >
      {create_element(__dropdown<collection_filter>, {
        aria_label : "Kategori produk",
        class_name : "collection_category_dropdown",
        on_change  : on_filter_change,
        options    : __category_options,
        value      : active_filter,
      })}

      <button
        className={active_new ? "filter_chip is_active" : "filter_chip"}
        type="button"
        aria-pressed={active_new}
        onClick={on_new_change}
      >
        Baru masuk
      </button>

      <button
        className={active_sale ? "filter_chip is_active" : "filter_chip"}
        type="button"
        aria-pressed={active_sale}
        onClick={on_sale_change}
      >
        Diskon
      </button>

      <label className="collection_search">
        <span className="visually_hidden">Cari di koleksi</span>
        <input
          type="search"
          value={query}
          placeholder="Cari di koleksi"
          onChange={(event) => on_query_change(event.target.value)}
        />
        {create_element(__solar_icon, {
          name : "search",
          size : 20,
        })}
      </label>

      <div className="collection_category_chips" role="group" aria-label="Saring berdasarkan kategori">
        {__category_filters.map((filter) => (
          <button
            className={active_filter === filter.id ? "filter_chip is_active" : "filter_chip"}
            key={filter.id}
            type="button"
            aria-pressed={active_filter === filter.id}
            onClick={() => {
              on_filter_change(active_filter === filter.id ? "all" : filter.id);
            }}
          >
            {filter.label}
          </button>
        ))}
      </div>
    </div>
  );

}
