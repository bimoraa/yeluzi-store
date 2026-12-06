"use client";

import next_image                         from "next/image";
import next_link                          from "next/link";
import { createElement as create_element } from "react";

import { __catalog_products } from "@/components/product/product_catalog";
import { __use_profile }      from "@/components/page/profile_page/profile_state";
import { __action_button }    from "@/components/ui/action_button";

const __profile_saved_catalog_ids = [
  "heavyweight-tee",
  "relaxed-cargo",
] as const;

/**
 * @description Renders catalog-backed saved products with session-only toggles.
 * @returns The customer saved-products panel.
 */
export function __profile_saved() {

  const {
    saved_product_ids,
    toggle_saved,
  } = __use_profile();
  const saved_catalog_products = __catalog_products.filter((product) =>
    __profile_saved_catalog_ids.includes(
      product.id as typeof __profile_saved_catalog_ids[number],
    ));

  return (
    <div className="min-w-0">
      <header className="mb-[clamp(1.5rem,2.5vw,2.5rem)] grid grid-cols-[minmax(0,1fr)_minmax(15rem,20rem)] items-end gap-[clamp(1.5rem,3vw,3rem)] max-[1180px]:grid-cols-[minmax(0,1fr)_minmax(13rem,17rem)] max-[1180px]:gap-6 max-[820px]:grid-cols-1 max-[820px]:gap-3">
        <div>
          <span className="mb-[0.35rem] block text-[0.68rem] tracking-[0.12em] text-oxblood uppercase">Pilihan pribadi</span>
          <h1 className="m-0 text-[clamp(2.75rem,4vw,4.5rem)] leading-[0.94] font-medium tracking-[-0.065em] max-[820px]:text-[clamp(2.5rem,12vw,3.25rem)]">Produk tersimpan.</h1>
        </div>
        <p className="m-0 max-w-80 leading-normal text-ink-secondary max-[820px]:text-[0.85rem]">Simpan pilihan untuk dibandingkan atau dilihat lagi nanti.</p>
      </header>

      <div className="grid grid-cols-2 gap-[0.8rem] max-[820px]:grid-cols-1">
        {saved_catalog_products.map((product) => {
          const is_saved    = saved_product_ids.includes(product.id);
          const product_href = product.uuid
            ? `/products/${product.uuid}`
            : "/#produk";

          return (
            <article
              className="relative overflow-hidden rounded-2xl border border-hairline bg-shell-raised"
              key={product.id}
            >
              {create_element(next_link, {
                "aria-label" : `Lihat ${product.name}`,
                children     : (
                  <div className={[
                    "relative aspect-[5/3] overflow-hidden bg-stage transition-opacity duration-[180ms] max-[820px]:aspect-[5/4]",
                    is_saved ? "opacity-100" : "opacity-[0.38]",
                  ].join(" ")}>
                    {create_element(next_image, {
                      alt       : product.alt,
                      className : "object-contain",
                      fill      : true,
                      sizes     : "(max-width: 820px) calc(100vw - 3rem), 360px",
                      src       : product.image,
                    })}
                  </div>
                ),
                href         : product_href,
              })}
              <div className="flex items-end justify-between gap-4 p-4 max-[360px]:flex-col max-[360px]:items-stretch">
                <div className={[
                  "transition-opacity duration-[180ms]",
                  is_saved ? "opacity-100" : "opacity-[0.38]",
                ].join(" ")}>
                  <span className="text-[0.68rem] tracking-[0.08em] text-ink-secondary uppercase">{product.category_label}</span>
                  <h2 className="my-[0.35rem] text-[1.35rem]">{product.name}</h2>
                  <strong className="text-[0.78rem]">{product.price}</strong>
                </div>
                {create_element(__action_button, {
                  aria_label : is_saved
                    ? `Hapus ${product.name} dari produk tersimpan`
                    : `Simpan kembali ${product.name}`,
                  children   : is_saved ? "Hapus" : "Simpan kembali",
                  class_name : "inline-flex min-h-11 items-center justify-center rounded-full border border-hairline bg-shell-raised px-[1.15rem] text-[0.8rem] text-ink transition-[background-color,border-color,color,opacity,transform] duration-[180ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-stage",
                  on_click   : () => toggle_saved(product.id),
                })}
              </div>
              {!is_saved ? (
                <span className="absolute top-[35%] left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-[rgba(255,253,248,0.94)] p-[0.6rem_0.8rem] text-[0.7rem]" role="status">
                  Dihapus dari produk tersimpan
                </span>
              ) : null}
            </article>
          );
        })}
      </div>
    </div>
  );

}
