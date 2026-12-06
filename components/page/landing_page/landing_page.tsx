import { createElement as create_element } from "react";

import { __collection_section }   from "@/components/page/landing_page/collection/collection_section";
import { __construction_section } from "@/components/page/landing_page/editorial/construction_section";
import { __hero }                 from "@/components/page/landing_page/hero/hero";
import { __store_footer }         from "@/components/store/store_footer";

/**
 * @description Composes the complete Yeluzi storefront experience.
 * @returns The product hero and editorial capsule section.
 */
export function __landing_page() {

  return (
    <main className="storefront_page min-h-dvh overflow-x-clip bg-shell min-[821px]:[&:has(.collection_nav[data-open=true])_.hero_header]:pointer-events-none max-[820px]:[&:has(.collection_nav[data-open=true])_.hero_header]:pointer-events-none max-[1180px]:overflow-visible max-[820px]:min-h-dvh max-[820px]:overflow-x-clip">
      {create_element(__hero)}
      {create_element(__collection_section)}
      {create_element(__construction_section)}
      {create_element(__store_footer)}
    </main>
  );

}
