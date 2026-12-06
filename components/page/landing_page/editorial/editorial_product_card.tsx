"use client";

import next_image                         from "next/image";
import {
  createElement as create_element,
  useState      as use_state,
} from "react";

import type { editorial_product } from "@/components/page/landing_page/editorial/construction_story";
import { __solar_icon }            from "@/components/ui/solar_icon";

type editorial_product_card_properties = {
  product : editorial_product;
};

/**
 * @description Renders one editorial product card with a local saved state.
 * @param properties The catalog product to display.
 * @returns An accessible product card for the section-three collection.
 */
export function __editorial_product_card({
  product,
}: editorial_product_card_properties) {

  const [is_saved, set_is_saved] = use_state(false);

  return (
    <article className="group min-w-0">
      <div className="relative aspect-[4/4.45] overflow-hidden rounded-[0.85rem] bg-editorial-panel max-[820px]:aspect-[4/4.8]">
        <a
          aria-label={`Lihat ${product.name}`}
          className="relative block h-full w-full"
          href={product.uuid
            ? `/products/${product.uuid}`
            : "#editorial_products"}
        >
          {create_element(next_image, {
            alt         : product.alt,
            className   : "scale-[0.94] object-contain p-[7%] transition-transform duration-[620ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[0.985]",
            fill        : true,
            loading     : "lazy",
            sizes       : "(max-width: 520px) calc(100vw - 2.5rem), (max-width: 820px) 50vw, 25vw",
            src         : product.image,
            unoptimized : product.unoptimized,
          })}
        </a>

        {product.badge ? (
          <span className="absolute top-[0.85rem] left-[0.85rem] rounded-full bg-editorial-paper px-[0.72rem] py-[0.55rem] text-[0.68rem] tracking-[0.06em] max-[820px]:hidden">{product.badge}</span>
        ) : null}

        <button
          aria-label={is_saved
            ? `Hapus ${product.name} dari produk tersimpan`
            : `Simpan ${product.name}`}
          aria-pressed={is_saved}
          className="absolute top-[0.65rem] right-[0.65rem] flex size-11 cursor-pointer items-center justify-center rounded-full border-0 bg-editorial-paper text-editorial-ink transition-[background-color,color,transform] duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.04] hover:bg-editorial-orange hover:text-editorial-paper aria-pressed:scale-[1.04] aria-pressed:bg-editorial-orange aria-pressed:text-editorial-paper max-[820px]:top-[0.45rem] max-[820px]:right-[0.45rem]"
          onClick={() => set_is_saved((value) => !value)}
          type="button"
        >
          {create_element(__solar_icon, {
            name   : "heart",
            size   : 18,
            weight : is_saved ? "Bold" : "Linear",
          })}
        </button>
      </div>

      <div className="flex items-start justify-between gap-4 pt-4 max-[820px]:flex-col max-[820px]:gap-[0.55rem]">
        <div>
          <p className="m-0 text-[0.7rem] tracking-[0.08em] text-ink-secondary uppercase">{product.category}</p>
          <h3 className="mt-[0.35rem] text-[clamp(1rem,1.25vw,1.4rem)] font-semibold tracking-[-0.025em] max-[820px]:text-base">{product.name}</h3>
        </div>
        <strong className="whitespace-nowrap text-[0.92rem] font-medium tabular-nums max-[820px]:text-[0.82rem]">{product.price}</strong>
      </div>
    </article>
  );

}
