"use client";

import next_image                          from "next/image";
import { createElement as create_element } from "react";
import { motion }                          from "motion/react";

import {
  __brand_ambassadors,
  __editorial_product_sets,
  __story_chapters,
  __trend_stories,
} from "@/components/page/landing_page/editorial/construction_story";
import { __editorial_product_card } from "@/components/page/landing_page/editorial/editorial_product_card";
import { __story_chapter }          from "@/components/page/landing_page/editorial/story_chapter";
import { __trend_banner }           from "@/components/page/landing_page/editorial/trend_banner";
import { __solar_icon }             from "@/components/ui/solar_icon";

/**
 * @description Renders the original weekly editorial and product storytelling sequence.
 * @returns The responsive Yeluzi editorial section.
 */
export function __construction_section() {

  const editorial_products = __editorial_product_sets.flatMap(
    (product_set) => [product_set.top, product_set.bottom],
  );

  return create_element(
    motion.section,
    {
      "aria-labelledby" : "weekly_edit_title",
      className         : "construction_section overflow-clip rounded-t-[2.75rem] bg-editorial-paper px-[clamp(1.5rem,5.86vw,7.5rem)] pb-[clamp(7rem,11vw,14rem)] max-[820px]:rounded-t-[1.5rem] max-[820px]:px-5 max-[820px]:pb-24",
      id                : "construction",
      initial           : { opacity: 0, y: 26 },
      transition        : {
        damping   : 34,
        mass      : 0.72,
        stiffness : 150,
        type      : "spring",
      },
      viewport          : { amount: 0.02, once: true },
      whileInView       : { opacity: 1, y: 0 },
    },
    <div className="construction_inner mx-auto max-w-[112rem] pt-[clamp(6rem,9vw,11rem)]">
      <header className="mb-[clamp(3rem,5vw,5.5rem)] grid grid-cols-[minmax(0,1.12fr)_minmax(18rem,0.88fr)] items-end gap-10 max-[820px]:grid-cols-1 max-[820px]:gap-5">
        <h2 className="m-0 max-w-[10ch] text-[clamp(4rem,6.6vw,8.25rem)] leading-[0.88] font-medium tracking-[0] max-[820px]:text-[3.7rem]" id="weekly_edit_title">
          Pilihan minggu ini.
        </h2>
        <p className="m-0 max-w-[30rem] justify-self-end text-[clamp(1rem,1.2vw,1.3rem)] leading-[1.58] text-ink-secondary max-[820px]:justify-self-start">
          Tiga cerita untuk warna, bentuk, dan lapisan yang mudah dipakai setiap hari.
        </p>
      </header>

      <div className="grid grid-cols-12 gap-[clamp(1rem,1.7vw,2rem)] max-[820px]:grid-cols-1">
        {__story_chapters.map((chapter) => create_element(
          __story_chapter,
          {
            chapter,
            key : chapter.id,
          },
        ))}
      </div>

      <section className="ambassador_section py-[clamp(8rem,12vw,15rem)]" aria-labelledby="ambassador_title">
        <h2 className="mb-10 max-w-[13ch] text-[clamp(3rem,4.5vw,5.5rem)] leading-[0.92] font-medium tracking-[0]" id="ambassador_title">
          Teman yang tumbuh bersama Yeluzi.
        </h2>
        <ul className="ambassador_grid grid grid-cols-5 border-y border-hairline max-[820px]:grid-cols-2">
          {__brand_ambassadors.map((name) => (
            <li className="flex min-h-28 items-center justify-center border-r border-hairline px-4 text-center text-[clamp(1rem,1.35vw,1.35rem)] font-medium last:border-r-0 max-[820px]:min-h-20 max-[820px]:border-b max-[820px]:odd:border-r max-[820px]:even:border-r-0 max-[820px]:last:col-span-2 max-[820px]:last:border-b-0" key={name}>
              {name}
            </li>
          ))}
        </ul>
      </section>

      <section className="scroll-mt-32" id="editorial_products" aria-labelledby="editorial_products_title">
        <header className="mx-auto mb-[clamp(4rem,7vw,8rem)] max-w-[64rem] text-center">
          <h2 className="m-0 text-[clamp(3.5rem,6vw,7.5rem)] leading-[0.88] font-medium tracking-[0]" id="editorial_products_title">
            Pilihan Yeluzi. Enak dipakai berkali-kali.
          </h2>
        </header>

        <div className="grid grid-cols-4 gap-x-[clamp(1rem,1.7vw,2rem)] gap-y-[clamp(4rem,7vw,8rem)] max-[1180px]:grid-cols-2 max-[520px]:grid-cols-1">
          {editorial_products.map((product) => create_element(
            __editorial_product_card,
            {
              key : product.id,
              product,
            },
          ))}
        </div>
      </section>

      <section className="trend_section pt-[clamp(10rem,15vw,18rem)]" aria-labelledby="trend_title">
        <header className="trend_header mx-auto mb-[clamp(4rem,6vw,7rem)] max-w-[55rem] text-center">
          <h2 className="m-0 text-[clamp(3.5rem,5.5vw,6.8rem)] leading-[0.9] font-medium tracking-[0]" id="trend_title">
            Tiga cerita baru. Pilih yang paling kamu suka.
          </h2>
        </header>
        <div className="grid grid-cols-3 gap-[clamp(1rem,1.7vw,2rem)] max-[820px]:grid-cols-1">
          {__trend_stories.map((story) => create_element(
            __trend_banner,
            {
              key : story.id,
              story,
            },
          ))}
        </div>
      </section>

      <section className="editorial_promotions grid grid-cols-2 gap-[clamp(1rem,1.7vw,2rem)] pt-[clamp(9rem,13vw,16rem)] max-[820px]:grid-cols-1" aria-label="Promosi Yeluzi">
        <article className="promotion_card promotion_card_dark relative flex min-h-[34rem] flex-col items-center justify-center overflow-hidden rounded-2xl bg-editorial-ink px-8 text-center text-editorial-paper max-[820px]:min-h-[28rem]">
          <p className="mb-6 text-[0.72rem] tracking-[0.12em] uppercase">Pilihan minggu ini</p>
          <strong className="max-w-[15ch] text-[clamp(2.8rem,4vw,5.2rem)] leading-[0.92] font-medium tracking-[0]">
            Pakai yang kelihatan pas dan tetap nyaman.
          </strong>
          <a className="group mt-9 inline-flex min-h-12 items-center gap-5 rounded-full bg-editorial-paper py-2 pr-2 pl-5 text-[0.82rem] text-editorial-ink" href="#editorial_products">
            Belanja sekarang
            <span className="flex size-9 items-center justify-center rounded-full bg-editorial-ink text-editorial-paper transition-transform duration-[240ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" aria-hidden="true">
              {create_element(__solar_icon, {
                name : "arrow_right",
                size : 17,
              })}
            </span>
          </a>
        </article>

        <article className="promotion_card promotion_card_orange relative min-h-[34rem] overflow-hidden rounded-2xl bg-editorial-orange text-editorial-paper max-[820px]:min-h-[28rem]">
          {create_element(next_image, {
            alt       : "Keluarga mengenakan koleksi Yeluzi dalam suasana akhir pekan",
            className : "object-cover object-center",
            fill      : true,
            loading   : "lazy",
            sizes     : "(max-width: 820px) calc(100vw - 2.5rem), 50vw",
            src       : "/assets/campaigns/family_everyday/play_and_move.webp",
          })}
          <span className="absolute inset-0 bg-[rgba(94,35,11,0.24)]" aria-hidden="true" />
          <div className="promotion_card_copy absolute right-[clamp(1.5rem,3vw,3.5rem)] bottom-[clamp(1.5rem,3vw,3.5rem)] left-[clamp(1.5rem,3vw,3.5rem)] z-[1]">
            <p className="mb-3 text-[0.72rem] tracking-[0.12em] uppercase">Harga spesial</p>
            <strong className="block text-[clamp(3.4rem,5.8vw,7.25rem)] leading-[0.86] font-medium tracking-[0]">
              Hemat 40%
            </strong>
            <a className="mt-7 inline-flex min-h-11 items-center rounded-full bg-editorial-ink px-5 text-[0.82rem] text-editorial-paper" href="#editorial_products">
              Ambil sekarang
            </a>
          </div>
        </article>
      </section>

      <section className="pt-[clamp(10rem,15vw,18rem)]" aria-labelledby="custom_collection_title">
        <header className="mb-[clamp(3rem,5vw,5.5rem)] max-w-[70rem]">
          <h2 className="m-0 text-[clamp(3.2rem,5vw,6.25rem)] leading-[0.92] font-medium tracking-[0]" id="custom_collection_title">
            Satu rak, banyak pilihan buat dipakai bergantian.
          </h2>
        </header>

        <figure className="relative m-0 aspect-[16/7.5] overflow-hidden rounded-2xl bg-editorial-panel max-[820px]:aspect-[4/4.8]">
          {create_element(next_image, {
            alt       : "Keluarga memilih pakaian bersama dari rak Yeluzi",
            className : "object-cover object-center max-[820px]:object-[52%_center]",
            fill      : true,
            loading   : "lazy",
            sizes     : "(max-width: 820px) calc(100vw - 2.5rem), 100vw",
            src       : "/assets/campaigns/family_everyday/fabric_story.webp",
          })}
        </figure>
      </section>
    </div>,
  );

}
