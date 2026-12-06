import next_image                         from "next/image";
import { createElement as create_element } from "react";

import type { catalog_product } from "@/components/product/product_catalog";

type collection_product_card_properties = {
  product : catalog_product;
};

/**
 * @description Renders a reusable product card for the editorial capsule shelf.
 * @param properties The catalog product displayed by the card.
 * @returns An editorial product image and its catalog metadata.
 */
export function __collection_product_card({
  product,
}: collection_product_card_properties) {

  const product_href = product.uuid
    ? `/products/${product.uuid}`
    : "#produk";

  return (
    <article className="group min-w-0">
      <a className="block" href={product_href}>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[0.85rem] bg-stage max-[820px]:aspect-[4/4.8]">
          {create_element(next_image, {
            alt         : product.alt,
            className   : "object-contain p-[6%] scale-[0.94] transition-transform duration-[620ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[0.985]",
            fill        : true,
            loading     : product.id === "varsity-jacket" ? "eager" : "lazy",
            sizes       : "(max-width: 820px) calc(100vw - 2.5rem), (max-width: 1180px) 45vw, 30vw",
            src         : product.image,
            unoptimized : true,
          })}
          <span className="absolute top-4 right-4 z-[1] rounded-full bg-shell-raised px-[0.85rem] py-[0.62rem] text-[0.7rem] tracking-[0.08em]">
            {product.is_sale ? "Diskon" : product.is_new ? "Baru" : "Utama"}
          </span>
        </div>

        <div className="flex items-start justify-between border-b border-hairline pt-[1.35rem] pb-6 max-[820px]:pt-[1.1rem]">
          <div>
            <span className="text-[0.78rem] text-ink-secondary">{product.category_label}</span>
            <h3 className="mt-[0.35rem] text-[clamp(1.2rem,1.45vw,1.85rem)] font-medium">{product.name}</h3>
          </div>
          <strong className="text-base font-medium tabular-nums">{product.price}</strong>
        </div>
      </a>
    </article>
  );

}
