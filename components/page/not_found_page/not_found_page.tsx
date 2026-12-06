import next_link                          from "next/link";
import { createElement as create_element } from "react";

import { __store_header } from "@/components/store/store_header";
import { __subpage_navigation_items } from "@/components/store/store_navigation";

/**
 * @description Renders the Yeluzi 404 page with navigation back to the storefront.
 */
export function __not_found_page() {

  return (
    <div className="min-h-dvh bg-shell text-ink">
      {create_element(__store_header, {
        navigation_items : __subpage_navigation_items,
      })}
      <main className="mx-auto flex min-h-[70dvh] max-w-[42rem] flex-col items-center justify-center px-6 text-center">
        <span className="text-[0.72rem] tracking-[0.14em] text-oxblood uppercase">404</span>
        <h1 className="mt-3 mb-4 text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.95] font-medium tracking-[-0.04em]">
          Halaman tidak ditemukan.
        </h1>
        <p className="mb-8 text-[0.95rem] leading-[1.6] text-ink-secondary">
          Tautan yang kamu buka mungkin sudah dipindahkan atau tidak tersedia lagi.
        </p>
        {create_element(next_link, {
          children  : "Kembali ke beranda",
          className : "inline-flex min-h-11 items-center rounded-full bg-ink px-6 text-[0.82rem] font-medium text-white",
          href      : "/",
        })}
      </main>
    </div>
  );

}
