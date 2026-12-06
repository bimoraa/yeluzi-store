import type { Metadata }                  from "next";
import { notFound as not_found }          from "next/navigation";
import { createElement as create_element } from "react";

import { __product_detail } from "@/components/page/product_page/product_detail";
import {
  __catalog_products,
  __catalog_product_route_params,
  __find_catalog_product_by_uuid,
} from "@/components/product/product_catalog";

type product_page_properties = {
  params : Promise<{
    uuid : string;
  }>;
};

/**
 * @description Lists product UUIDs that can be generated at build time.
 * @returns Route parameters for every detailed catalog product.
 */
export const generateStaticParams = __catalog_product_route_params;

/**
 * @description Builds metadata for the resolved catalog product.
 * @param properties The dynamic product route parameters.
 * @returns Product-specific page metadata.
 */
export const generateMetadata = async ({
  params,
}: product_page_properties): Promise<Metadata> => {

  const { uuid } = await params;
  const product  = __find_catalog_product_by_uuid(uuid);

  if (!product) {
    not_found();
  }

  return {
    description : product.detail.description,
    title       : `${product.name} | Yeluzi Clothing`,
  };

};

/**
 * @description Resolves and renders one catalog product detail route.
 * @param properties The dynamic product route parameters.
 * @returns The product detail page.
 */
export default async function __product_page({
  params,
}: product_page_properties) {

  const { uuid } = await params;
  const product  = __find_catalog_product_by_uuid(uuid);

  if (!product) {
    not_found();
  }

  const related_products = __catalog_products.filter((candidate) =>
    product.detail.related_product_ids.includes(candidate.id));

  return create_element(__product_detail, {
    product,
    related_products,
  });

}
