"use client";

import next_image from "next/image";
import {
  createElement as create_element,
  useEffect     as use_effect,
  useMemo       as use_memo,
  useRef        as use_ref,
  useState      as use_state,
} from "react";
import { motion } from "motion/react";

import {
  __catalog_products,
  type catalog_category,
} from "@/components/product/product_catalog";
import { __collection_nav }          from "@/components/page/landing_page/collection/collection_nav";
import { __collection_product_card } from "@/components/page/landing_page/collection/collection_product_card";
import { __solar_icon }              from "@/components/ui/solar_icon";

type collection_filter = catalog_category | "all";

const __navigation_handoff_offset = 128;

/**
 * @description Renders the original capsule collection layout with interactive catalog filters.
 * @returns The responsive editorial collection section.
 */
export function __collection_section() {

  const navigation_marker_ref                 = use_ref<HTMLDivElement>(null);
  const [active_filter, set_active_filter]     = use_state<collection_filter>("all");
  const [active_new, set_active_new]           = use_state(false);
  const [active_sale, set_active_sale]         = use_state(false);
  const [is_nav_active, set_is_nav_active]     = use_state(false);
  const [query, set_query]                     = use_state("");
  const normalized_query                       = query.trim().toLocaleLowerCase("id-ID");
  const filtered_products                      = use_memo(
    () => __catalog_products.filter((product) => {

      const matches_filter = active_filter === "all"
        || product.category === active_filter;
      const matches_new    = !active_new || product.is_new;
      const matches_sale   = !active_sale || product.is_sale;
      const searchable     = `${product.name} ${product.category_label}`
        .toLocaleLowerCase("id-ID");
      const matches_query  = normalized_query.length === 0
        || searchable.includes(normalized_query);

      return matches_filter && matches_new && matches_sale && matches_query;

    }),
    [active_filter, active_new, active_sale, normalized_query],
  );

  use_effect(() => {

    const marker = navigation_marker_ref.current;

    if (!marker) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {

        set_is_nav_active(
          !entry.isIntersecting && entry.boundingClientRect.top < 0,
        );

      },
      {
        rootMargin : `-${__navigation_handoff_offset}px 0px 0px 0px`,
        threshold  : 0,
      },
    );

    observer.observe(marker);

    return () => observer.disconnect();

  }, []);

  return (
    <section
      aria-labelledby="collection_intro_title"
      className="relative bg-shell px-[clamp(1.5rem,5.86vw,7.5rem)] py-[clamp(7rem,10vw,13rem)] max-[820px]:px-5 max-[820px]:py-24"
    >
      <div className="pointer-events-none absolute top-0 left-0 h-px w-px" ref={navigation_marker_ref} />

      {create_element(__collection_nav, {
        active_filter,
        active_new,
        active_sale,
        is_active        : is_nav_active,
        on_filter_change : set_active_filter,
        on_new_change    : () => set_active_new((value) => !value),
        on_query_change  : set_query,
        on_sale_change   : () => set_active_sale((value) => !value),
        query,
      })}

      <div className="mx-auto max-w-[112rem]">
        <header
          className="grid grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] items-end gap-12 max-[820px]:grid-cols-1 max-[820px]:gap-6"
          id="collection_intro"
        >
          <h2
            className="m-0 max-w-[10ch] text-[clamp(4rem,6.4vw,8rem)] leading-[0.9] font-medium tracking-[0] max-[820px]:text-[3.65rem]"
            id="collection_intro_title"
          >
            Tiga pilihan. Siap dipakai seharian.
          </h2>
          <p className="m-0 max-w-[30rem] justify-self-end text-[clamp(1rem,1.2vw,1.3rem)] leading-[1.58] text-ink-secondary max-[820px]:justify-self-start">
            Untuk hari yang dimulai pagi dan selesai sesukanya. Potongannya santai, bahannya nyaman, tinggal pakai.
          </p>
        </header>

        <div className="mt-[clamp(4rem,6vw,7rem)] grid grid-cols-[minmax(0,1.35fr)_minmax(19rem,0.65fr)] gap-[clamp(1rem,2vw,2.5rem)] max-[820px]:grid-cols-1">
          <figure className="relative m-0 aspect-[16/10.7] overflow-hidden rounded-2xl bg-stage max-[820px]:aspect-[4/5]">
            {create_element(next_image, {
              alt       : "Keluarga Yeluzi bersiap menjalani hari bersama",
              className : "object-cover object-center max-[820px]:object-[54%_center]",
              fill      : true,
              loading   : "lazy",
              sizes     : "(max-width: 820px) calc(100vw - 2.5rem), 68vw",
              src       : "/assets/campaigns/family_everyday/daily_routine.webp",
            })}
            <figcaption className="absolute right-5 bottom-5 left-5 text-shell-raised">
              <small className="text-[0.72rem]">Jakarta, 17.42</small>
              <strong className="mt-2 block max-w-[18ch] text-[clamp(1.55rem,2.2vw,2.8rem)] leading-[0.98] tracking-[-0.04em]">
                Keluar sebentar. Pulang lebih malam.
              </strong>
            </figcaption>
          </figure>

          <aside className="flex min-h-[30rem] flex-col justify-between rounded-2xl bg-oxblood p-[clamp(2rem,3.5vw,4rem)] text-shell-raised max-[820px]:min-h-[28rem] max-[820px]:p-6">
            <p className="m-0 max-w-[12ch] text-[clamp(2.5rem,3.4vw,4.35rem)] leading-[0.96] font-medium tracking-[0]">
              Kopi pagi, mampir ke beberapa tempat, lalu pulang setelah gelap. Tiga pilihan ini tetap nyaman tanpa bikin kamu repot.
            </p>
            <a className="group flex min-h-12 items-center justify-between border-t border-[rgba(255,253,248,0.3)] pt-5" href="#capsule_products">
              Lihat koleksi
              <span className="flex size-11 items-center justify-center rounded-full bg-shell-raised text-ink transition-transform duration-[240ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" aria-hidden="true">
                {create_element(__solar_icon, {
                  name : "arrow_right",
                  size : 18,
                })}
              </span>
            </a>
          </aside>
        </div>

        <section className="pt-[clamp(8rem,12vw,15rem)]" id="capsule_products" aria-labelledby="capsule_products_title">
          <header className="mb-[clamp(3rem,5vw,5rem)] flex items-end justify-between gap-10 max-[820px]:flex-col max-[820px]:items-start max-[820px]:gap-5">
            <h2 className="m-0 max-w-[11ch] text-[clamp(3.25rem,5vw,6.4rem)] leading-[0.92] font-medium tracking-[0]" id="capsule_products_title">
              Pilihan harian Yeluzi.
            </h2>
            <p className="m-0 max-w-[26rem] text-base leading-[1.6] text-ink-secondary">
              Gunakan filter untuk menemukan potongan yang paling cocok buat harimu.
            </p>
          </header>

          {filtered_products.length > 0 ? (
            <motion.div
              className="grid grid-cols-3 gap-[clamp(1rem,2vw,2.5rem)] max-[820px]:grid-cols-1"
              layout
            >
              {filtered_products.map((product) => create_element(
                __collection_product_card,
                {
                  key : product.id,
                  product,
                },
              ))}
            </motion.div>
          ) : (
            <div className="flex min-h-72 items-center justify-center rounded-2xl bg-stage px-6 text-center" role="status">
              Tidak ada produk yang cocok dengan pilihanmu.
            </div>
          )}
        </section>
      </div>
    </section>
  );

}
