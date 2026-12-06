import type { Metadata }                   from "next";
import { notFound as not_found }           from "next/navigation";
import { createElement as create_element } from "react";

import { __product_checkout } from "@/components/page/checkout_page/product_checkout";
import {
  __catalog_product_route_params,
  __find_catalog_product_by_uuid,
  __product_variants,
} from "@/components/product/product_catalog";

type checkout_page_properties = {
  params       : Promise<{
    uuid : string;
  }>;
  searchParams : Promise<{
    ukuran? : string | string[];
    warna?  : string | string[];
  }>;
};

/**
 * @description Reads the first value from an optional App Router query field.
 * @param value A single query value or repeated query values.
 * @returns The first query value, or undefined when absent.
 */
function __first_query_value(
  value: string | string[] | undefined,
) {

  return Array.isArray(value) ? value[0] : value;

}

export const generateStaticParams = __catalog_product_route_params;

/**
 * @description Builds checkout metadata for the resolved catalog product.
 * @param properties The dynamic checkout route parameters.
 * @returns Checkout-specific page metadata.
 */
export const generateMetadata = async ({
  params,
}: checkout_page_properties): Promise<Metadata> => {

  const { uuid } = await params;
  const product  = __find_catalog_product_by_uuid(uuid);

  if (!product) {
    not_found();
  }

  return {
    description : `Checkout ${product.name} dari Yeluzi Clothing.`,
    title       : `Checkout ${product.name} | Yeluzi Clothing`,
  };

};

/**
 * @description Resolves validated product selections and renders checkout.
 * @param properties The checkout route and optional selection query.
 * @returns The UI-only checkout page.
 */
export default async function __checkout_page({
  params,
  searchParams,
}: checkout_page_properties) {

  const [{ uuid }, query] = await Promise.all([params, searchParams]);
  const product           = __find_catalog_product_by_uuid(uuid);

  if (!product) {
    not_found();
  }

  const requested_color  = __first_query_value(query.warna);
  const requested_size   = __first_query_value(query.ukuran);
  const selected_variant = __product_variants.find(
    (variant) => variant.id === requested_color,
  ) ?? __product_variants.find(
    (variant) => variant.id === product.detail.default_color,
  ) ?? __product_variants[0];
  const selected_size    = requested_size
    && product.detail.sizes.includes(requested_size)
    ? requested_size
    : product.detail.default_size;

  return create_element(__product_checkout, {
    product,
    selected_size,
    selected_variant,
  });

}

