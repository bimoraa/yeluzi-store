"use client";

import {
  createElement as create_element,
  useState      as use_state,
} from "react";
import { motion } from "motion/react";

import {
  __product_variants,
  type product_variant_id,
} from "@/components/product/product_catalog";
import { __store_header }     from "@/components/store/store_header";
import { __featured_product } from "@/components/page/landing_page/hero/featured_product";
import { __product_story }    from "@/components/page/landing_page/hero/product_story";
import { __product_visual }   from "@/components/page/landing_page/hero/product_visual";

/**
 * @description Composes the reusable Yeluzi product hero components.
 * @returns The responsive product hero.
 */
export function __hero() {

  const [selected_color, set_selected_color] =
    use_state<product_variant_id>("oxblood");

  function __select_relative_color(direction: -1 | 1) {

    const current_index = __product_variants.findIndex(
      (variant) => variant.id === selected_color,
    );
    const next_index    = (
      current_index
      + direction
      + __product_variants.length
    ) % __product_variants.length;

    set_selected_color(__product_variants[next_index].id);

  }

  return create_element(
    motion.article,
    {
      animate           : { opacity: 1, y: 0 },
      "aria-labelledby" : "product_title",
      className         : "hero_shell relative h-dvh min-h-[45rem] w-full overflow-hidden bg-shell min-[821px]:overflow-clip max-[1180px]:h-auto max-[1180px]:min-h-[calc(100dvh-2rem)] max-[1180px]:overflow-visible max-[820px]:min-h-dvh",
      initial           : { opacity: 0, y: 14 },
      transition        : {
        damping   : 32,
        mass      : 0.62,
        stiffness : 170,
        type      : "spring",
      },
    },
    <>
      {create_element(__store_header, {
        on_next_product     : () => __select_relative_color(1),
        on_previous_product : () => __select_relative_color(-1),
      })}

      <div className="hero_content grid h-[calc(100%-clamp(5.5rem,7.81vw,10rem))] grid-cols-[minmax(17rem,1fr)_minmax(25rem,40rem)_minmax(17rem,1fr)] gap-[clamp(1.75rem,3.7vw,4.75rem)] px-[clamp(2rem,6.84vw,8.75rem)] pt-[clamp(4rem,4.88vw,6.25rem)] pb-[clamp(2.5rem,3.52vw,4.5rem)] max-[1180px]:h-auto max-[1180px]:grid-cols-[minmax(16rem,0.85fr)_minmax(22rem,1.15fr)] max-[1180px]:px-[clamp(2rem,6vw,4rem)] max-[1180px]:pt-[5.5rem] max-[1180px]:pb-16 max-[820px]:flex max-[820px]:flex-col max-[820px]:gap-9 max-[820px]:px-5 max-[820px]:pt-7 max-[820px]:pb-12">
        {create_element(__product_story, {
          on_select_color : set_selected_color,
          selected_color,
        })}
        {create_element(__product_visual, {
          selected_color,
        })}
        {create_element(__featured_product)}
      </div>
    </>,
  );

}
