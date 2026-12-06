"use client";

import next_image                         from "next/image";
import {
  createElement as create_element,
  useState      as use_state,
} from "react";

import {
  __product_variants,
  type product_variant_id,
} from "@/components/product/product_catalog";
import { __icon_button } from "@/components/ui/icon_button";

type product_visual_properties = {
  selected_color: product_variant_id;
};

/**
 * @description Renders the reusable primary product visual.
 * @param properties The selected product colorway.
 * @returns The interactive product stage and pagination.
 */
export function __product_visual({
  selected_color,
}: product_visual_properties) {

  const [saved, set_saved] = use_state(false);

  return (
    <section
      className="product_visual flex min-w-0 flex-col overflow-clip max-[820px]:min-h-[32.5rem]"
      aria-label="Tampilan produk"
    >
      <div className="product_stage group/stage relative mt-[clamp(1.5rem,2.75vw,3.5rem)] h-[min(42.5rem,58vh)] w-[min(100%,40rem)] self-center rounded-[0.85rem] border-0 bg-stage max-[820px]:mt-0 max-[820px]:h-[22rem] max-[820px]:w-full max-[820px]:rounded-xl">
        {create_element(__icon_button, {
          class_name : [
            "save_button absolute top-[clamp(1.4rem,1.95vw,2.5rem)] left-[clamp(1.4rem,1.95vw,2.5rem)] z-2 flex size-14 items-center justify-center rounded-full border-0 bg-ink p-0 text-shell transition-[background-color,transform] duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.04] hover:bg-oxblood max-[820px]:top-4 max-[820px]:left-4 max-[820px]:size-12",
            saved ? "is_saved" : "",
          ].filter(Boolean).join(" "),
          icon       : "heart",
          label      : saved ? "Hapus dari produk tersimpan" : "Simpan produk",
          on_click   : () => set_saved(!saved),
          pressed    : saved,
          size       : 22,
          weight     : saved ? "Bold" : "Linear",
        })}

        <div className="product_price absolute top-[clamp(1.4rem,1.95vw,2.5rem)] right-[clamp(1.4rem,1.95vw,2.5rem)] z-2 flex flex-col items-end gap-[0.65rem] max-[820px]:top-[1.15rem] max-[820px]:right-4 max-[820px]:gap-[0.4rem]">
          <span className="text-[clamp(0.67rem,0.64vw,0.82rem)] tracking-[0.13em] text-warm-accent uppercase max-[820px]:text-[0.6rem]">
            Tersedia terbatas
          </span>
          <strong className="text-[clamp(1.35rem,1.46vw,1.88rem)] [font-variant-numeric:tabular-nums] max-[820px]:text-xl">
            Rp1.249.000
          </strong>
        </div>

        <div className="jacket_variants absolute inset-0">
          {__product_variants.map((variant) => {

            const is_selected = selected_color === variant.id;

            return create_element(next_image, {
              alt          : is_selected ? variant.alt : "",
              "aria-hidden" : !is_selected,
              className    : [
                "jacket_image pointer-events-none absolute bottom-[max(-11rem,-13vh)] left-1/2 z-1 h-[min(57rem,70vh)] w-auto -translate-x-1/2 object-contain [filter:drop-shadow(0_2.5rem_3.75rem_rgba(0,0,0,0.17))] transition-[opacity_340ms_cubic-bezier(0.16,1,0.3,1),transform_560ms_cubic-bezier(0.16,1,0.3,1)] max-[820px]:top-[3.25rem] max-[820px]:bottom-auto max-[820px]:h-[29rem]",
                is_selected
                  ? "is_selected scale-100 opacity-100 group-hover/stage:-translate-y-[0.38rem]"
                  : "scale-[0.985] opacity-0",
              ].filter(Boolean).join(" "),
              height       : 1536,
              key          : variant.id,
              loading      : "eager",
              sizes        : "(max-width: 820px) 82vw, (max-width: 1180px) 48vw, 560px",
              src          : variant.image,
              width        : 1024,
            });

          })}
        </div>
      </div>

      <div
        className="pagination mt-auto flex justify-center gap-2"
        aria-label="Produk 1 dari 3"
      >
        <span className="active size-[0.46rem] rounded-full bg-ink" />
        <span className="size-[0.46rem] rounded-full bg-[rgba(23,18,22,0.12)]" />
        <span className="size-[0.46rem] rounded-full bg-[rgba(23,18,22,0.12)]" />
      </div>
    </section>
  );

}
