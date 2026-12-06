"use client";

import {
  createElement as create_element,
  useId         as use_id,
  useState      as use_state,
} from "react";
import { motion } from "motion/react";

import type { catalog_category }        from "@/components/product/product_catalog";
import { __brand_lockup }               from "@/components/store/brand_lockup";
import { __mobile_nav }                  from "@/components/store/mobile_nav";
import { __store_navigation_items }      from "@/components/store/store_navigation";
import { __store_actions }              from "@/components/store/store_actions";
import { __collection_filter_controls } from "@/components/page/landing_page/collection/collection_filter_controls";
import { __solar_icon }                 from "@/components/ui/solar_icon";

type collection_filter = catalog_category | "all";

type collection_nav_properties = {
  active_filter     : collection_filter;
  active_new        : boolean;
  active_sale       : boolean;
  is_active         : boolean;
  on_filter_change  : (filter: collection_filter) => void;
  on_new_change     : () => void;
  on_query_change   : (query: string) => void;
  on_sale_change    : () => void;
  query             : string;
};

/**
 * @description Renders the sticky two-tier navigation for the capsule section.
 * @param properties The active filters, search query, and update callbacks.
 * @returns A responsive desktop collection navigation.
 */
export function __collection_nav({
  active_filter,
  active_new,
  active_sale,
  is_active,
  on_filter_change,
  on_new_change,
  on_query_change,
  on_sale_change,
  query,
}: collection_nav_properties) {

  const [filters_open, set_filters_open] = use_state(true);
  const filters_id                       = use_id();

  const motion_properties = {
    animate       : { y: is_active ? "0%" : "-100%" },
    "aria-hidden" : !is_active,
    className     : "collection_nav sticky top-0 z-10 isolate rounded-b-[1.6rem] border-b border-hairline bg-shell origin-top min-[821px]:fixed min-[821px]:right-0 min-[821px]:left-0 min-[821px]:pointer-events-none min-[821px]:bg-collection-navigation-surface min-[821px]:filter-none min-[821px]:data-[open=true]:pointer-events-auto max-[820px]:fixed max-[820px]:right-0 max-[820px]:left-0 max-[820px]:block max-[820px]:pointer-events-none max-[820px]:rounded-b-[1.25rem] max-[820px]:bg-[rgba(248,245,239,0.98)] max-[820px]:backdrop-blur-none max-[820px]:data-[open=true]:pointer-events-auto max-[820px]:[&:has(.collectionmobile>button[aria-expanded=true])_.brand]:text-shell-raised max-[820px]:[&:has(.collectionmobile>button[aria-expanded=true])_.brand>img]:brightness-0 max-[820px]:[&:has(.collectionmobile>button[aria-expanded=true])_.brand>img]:invert max-[820px]:[&:has(.collectionmobile>button[aria-expanded=true])_.collectionactions>button]:relative max-[820px]:[&:has(.collectionmobile>button[aria-expanded=true])_.collectionactions>button]:z-[7] max-[820px]:[&:has(.collectionmobile>button[aria-expanded=true])_.collectionactions>button]:border-[rgba(255,253,248,0.24)] max-[820px]:[&:has(.collectionmobile>button[aria-expanded=true])_.collectionactions>button]:text-shell-raised max-[820px]:[&:has(.collectionmobile>button[aria-expanded=true])_.collectionmobile>button]:relative max-[820px]:[&:has(.collectionmobile>button[aria-expanded=true])_.collectionmobile>button]:z-[7] max-[820px]:[&:has(.collectionmobile>button[aria-expanded=true])_.collectionmobile>button]:border-transparent max-[820px]:[&:has(.collectionmobile>button[aria-expanded=true])_.collectionmobile>button]:bg-transparent max-[820px]:[&:has(.collectionmobile>button[aria-expanded=true])_.collectionmobile>button]:text-shell-raised max-[820px]:[&:has(.collectionmobile>button[aria-expanded=true])_.collectionactions]:pointer-events-none max-[820px]:[&:has(.collectionmobile>button[aria-expanded=true])_.collectionactions]:opacity-0 max-[820px]:[&:has(.collectionmobile>button[aria-expanded=true])_[data-collection-filters]]:pointer-events-none max-[820px]:[&:has(.collectionmobile>button[aria-expanded=true])_[data-collection-filters]]:opacity-0 max-[820px]:[&:has(.collectionmobile>button[aria-expanded=true])_[data-collection-links]]:pointer-events-none max-[820px]:[&:has(.collectionmobile>button[aria-expanded=true])_[data-collection-links]]:opacity-0",
    "data-open"   : is_active,
    inert         : is_active ? undefined : true,
    initial       : false,
    transition    : {
      damping   : 31,
      mass      : 0.5,
      stiffness : 220,
      type      : "spring" as const,
    },
  };

  return create_element(
    motion.header,
    motion_properties,
    <>
      <div className="relative z-[3] grid min-h-20 grid-cols-[auto_auto_minmax(10rem,1fr)_auto_minmax(10rem,1fr)] items-center gap-4 px-[clamp(1.5rem,3.52vw,4.5rem)] max-[820px]:flex max-[820px]:min-h-[4.75rem] max-[820px]:gap-[0.45rem] max-[820px]:pr-[max(0.75rem,env(safe-area-inset-right))] max-[820px]:pl-[max(0.75rem,env(safe-area-inset-left))]">
        {create_element(__mobile_nav, {
          class_name        : "collectionmobile min-[821px]:relative min-[821px]:z-[6] max-[820px]:relative max-[820px]:left-auto max-[820px]:flex-[0_0_2.75rem] max-[820px]:[&>button]:rounded-full max-[820px]:[&>button]:bg-ink max-[820px]:[&>button]:text-shell-raised",
          drawer_on_desktop : true,
          items             : __store_navigation_items,
        })}

        <div className="relative z-[2] max-[820px]:hidden">
          <button
            className="relative z-[2] flex size-[2.65rem] items-center justify-center rounded-full border border-hairline bg-transparent p-0 transition-[background-color,color,transform] duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-ink hover:text-shell-raised active:scale-[0.94] aria-expanded:bg-ink aria-expanded:text-shell-raised"
            type="button"
            aria-controls={filters_id}
            aria-expanded={filters_open}
            aria-label={filters_open ? "Sembunyikan filter koleksi" : "Tampilkan filter koleksi"}
            onClick={() => set_filters_open((value) => !value)}
          >
            {create_element(__solar_icon, {
              name : "filter",
              size : 19,
            })}
          </button>
        </div>

        <nav className="flex items-center gap-8 max-[820px]:mr-auto max-[820px]:gap-3 max-[360px]:hidden [&_a]:text-[0.86rem] [&_a]:text-ink-secondary [&_a]:transition-colors [&_a]:duration-[220ms] [&_a]:ease-[cubic-bezier(0.16,1,0.3,1)] [&_a:hover]:text-ink max-[820px]:[&_a]:flex max-[820px]:[&_a]:min-h-11 max-[820px]:[&_a]:min-w-11 max-[820px]:[&_a]:items-center max-[820px]:[&_a]:justify-center max-[820px]:[&_a]:text-[0.72rem]" data-collection-links="" aria-label="Tautan koleksi">
          <a href="#collection_intro">Cerita</a>
          <a href="#capsule_products">Bantuan</a>
        </nav>

        {create_element(__brand_lockup, {
          class_name : "relative left-auto transform-none [&>img]:h-[1.8rem] [&>span]:text-[0.52rem] max-[820px]:absolute max-[820px]:left-1/2 max-[820px]:z-[23] max-[820px]:flex max-[820px]:-translate-x-1/2 max-[820px]:[&>img]:block max-[820px]:[&>img]:h-[1.55rem] max-[820px]:[&>span:first-of-type]:ml-[0.42em] max-[820px]:[&>span:first-of-type]:block max-[820px]:[&>span:first-of-type]:text-[0.42rem] max-[820px]:[&>span:first-of-type]:tracking-[0.42em] max-[820px]:[&>span:last-of-type]:hidden",
          compact    : true,
        })}

        {create_element(__store_actions, {
          class_name   : "collectionactions justify-end gap-[0.7rem] [&>button]:!size-[2.65rem] [&>div>button]:!size-[2.65rem] [&>div>button>span]:!size-[2.65rem] max-[820px]:ml-auto max-[820px]:gap-1 max-[820px]:transform-none max-[820px]:[&>button]:!size-11 max-[820px]:[&>div>button]:!size-11 max-[820px]:[&>div>button>span]:!size-9",
          show_profile : true,
          show_saved   : false,
        })}
      </div>

      {create_element(__collection_filter_controls, {
        active_filter,
        active_new,
        active_sale,
        class_name       : "relative z-[1] h-[4.4rem] min-[821px]:rounded-b-[1.6rem]",
        controls_id      : filters_id,
        is_open          : filters_open,
        on_filter_change,
        on_new_change,
        on_query_change,
        on_sale_change,
        query,
      })}
    </>,
  );

}
