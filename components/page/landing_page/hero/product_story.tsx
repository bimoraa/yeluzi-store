import { createElement as create_element } from "react";

import { __animated_cart_button } from "@/components/ui/animated_cart_button";
import { __brand_icon_button }    from "@/components/ui/brand_icon_button";
import { __color_picker }         from "@/components/ui/color_picker";
import {
  __product_variants,
  type product_variant_id,
} from "@/components/product/product_catalog";

type product_story_properties = {
  on_select_color: (color: product_variant_id) => void;
  selected_color: product_variant_id;
};

/**
 * @description Composes reusable controls with the primary product copy.
 * @param properties The current color and color-selection callback.
 * @returns The product story column.
 */
export function __product_story({
  on_select_color,
  selected_color,
}: product_story_properties) {

  return (
    <section className="product_story flex min-w-0 flex-col" id="produk">
      <h1
        className="m-0 text-[clamp(4rem,5.27vw,6.75rem)] leading-[1.06] font-black tracking-normal max-[820px]:text-[clamp(3.2rem,15vw,3.65rem)] max-[820px]:leading-[0.96] [&>span]:block max-[820px]:[&>span]:inline max-[820px]:[&>span:last-child]:mt-[0.08em] max-[820px]:[&>span:last-child]:block"
        id="product_title"
      >
        <span>Jaket</span>{" "}
        <span>Varsity</span>{" "}
        <span>Pria</span>
      </h1>
      <p className="product_summary mt-[clamp(1.25rem,1.5vw,2rem)] mb-0 max-w-[23.75rem] text-[clamp(1rem,0.98vw,1.25rem)] leading-[1.62] text-ink-secondary max-[820px]:mt-[1.4rem] max-[820px]:max-w-[21rem] max-[820px]:text-[0.98rem] max-[820px]:leading-[1.55]">
        Badan wol tebal, lengan kulit yang lentur. Potongannya longgar,
        enak dipakai dari siang sampai malam.
      </p>

      {create_element(__color_picker, {
        label     : "Pilih warna",
        on_select : (color) => on_select_color(color as product_variant_id),
        options   : __product_variants,
        value     : selected_color,
      })}

      {create_element(__animated_cart_button)}

      <div
        className="social_links mt-auto flex gap-4 pt-6 max-[1180px]:mt-8 max-[820px]:mt-0 max-[820px]:gap-[0.65rem] max-[820px]:pt-5"
        aria-label="Bagikan produk"
        role="group"
      >
        {create_element(__brand_icon_button, {
          brand : "facebook",
          label : "Facebook",
        })}
        {create_element(__brand_icon_button, {
          brand : "instagram",
          label : "Instagram",
        })}
        {create_element(__brand_icon_button, {
          brand : "tiktok",
          label : "TikTok",
        })}
      </div>
    </section>
  );

}
