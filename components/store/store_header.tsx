import { createElement as create_element } from "react";

import { __brand_lockup }        from "@/components/store/brand_lockup";
import { __mobile_nav }          from "@/components/store/mobile_nav";
import { __product_navigation }  from "@/components/store/product_navigation";
import { __store_actions }       from "@/components/store/store_actions";
import {
  __store_navigation_items,
  type store_navigation_item,
} from "@/components/store/store_navigation";

type store_header_properties = {
  on_next_product?         : () => void;
  on_previous_product?     : () => void;
  navigation_items?        : readonly store_navigation_item[];
  profile_avatar_src?      : string;
  profile_name?            : string;
  profile_secondary?       : string;
  show_product_navigation? : boolean;
};

/**
 * @description Composes the storefront navigation from reusable controls.
 * @param properties Optional navigation items and product-navigation visibility.
 * @returns The primary navigation, brand, and utility controls.
 */
export function __store_header({
  navigation_items        = __store_navigation_items,
  on_next_product,
  on_previous_product,
  profile_avatar_src,
  profile_name,
  profile_secondary,
  show_product_navigation = true,
}: store_header_properties) {

  return (
    <header className="hero_header relative isolate z-4 flex h-[clamp(5.5rem,7.81vw,10rem)] items-center justify-between border-b border-hairline bg-shell px-[clamp(1.5rem,3.52vw,4.5rem)] min-[821px]:sticky min-[821px]:top-0 min-[821px]:bg-navigation-surface max-[820px]:sticky max-[820px]:top-0 max-[820px]:h-[clamp(4.875rem,20.85vw,7.375rem)] max-[820px]:border-b-0 max-[820px]:bg-[rgba(248,245,239,0.98)] max-[820px]:pr-[max(clamp(1rem,5.65vw,2rem),env(safe-area-inset-right))] max-[820px]:pl-[max(clamp(1rem,5.65vw,2rem),env(safe-area-inset-left))] max-[820px]:[&:has(.mobile_nav.is_open)_.brand]:z-8 max-[820px]:[&:has(.mobile_nav.is_open)_.brand]:text-shell-raised max-[820px]:[&:has(.mobile_nav.is_open)_.brand_mark]:[filter:brightness(0)_invert(1)] max-[820px]:[&:has(.mobile_nav.is_open)_.utility_actions>button]:relative max-[820px]:[&:has(.mobile_nav.is_open)_.utility_actions>button]:z-7 max-[820px]:[&:has(.mobile_nav.is_open)_.utility_actions>button]:border-[rgba(255,253,248,0.24)] max-[820px]:[&:has(.mobile_nav.is_open)_.utility_actions>button]:text-shell-raised max-[820px]:[&:has(.mobile_nav.is_open)_.mobile_nav_trigger]:relative max-[820px]:[&:has(.mobile_nav.is_open)_.mobile_nav_trigger]:z-7 max-[820px]:[&:has(.mobile_nav.is_open)_.mobile_nav_trigger]:border-transparent max-[820px]:[&:has(.mobile_nav.is_open)_.mobile_nav_trigger]:bg-transparent max-[820px]:[&:has(.mobile_nav.is_open)_.mobile_nav_trigger]:text-shell-raised">
      <nav
        className="primary_nav flex items-center gap-[clamp(1.25rem,2.73vw,3.5rem)] pl-[4.75rem] max-[820px]:hidden [&>a]:min-h-11 [&>a]:py-[0.86rem] [&>a]:text-[clamp(0.76rem,0.68vw,0.88rem)] [&>a]:tracking-[0.035em] [&>a]:text-ink-secondary [&>a]:normal-case [&>a]:transition-colors [&>a]:duration-[240ms] [&>a]:ease-[cubic-bezier(0.16,1,0.3,1)] [&>a:first-child]:text-ink [&>a:hover]:text-ink"
        aria-label="Navigasi utama"
      >
        {navigation_items.map((item) => (
          <a href={item.href} key={item.href}>{item.label}</a>
        ))}
      </nav>

      {create_element(__mobile_nav, {
        class_name        : "absolute left-[max(calc(env(safe-area-inset-left)+0.375rem),calc(clamp(1rem,5.65vw,2rem)-0.875rem))] z-6 min-[821px]:left-[clamp(1.5rem,3.52vw,4.5rem)]",
        drawer_on_desktop : true,
        items             : navigation_items,
      })}

      {create_element(__brand_lockup, {
        class_name : "absolute left-1/2 z-8 -translate-x-1/2",
      })}

      {create_element(__store_actions, {
        class_name            : "utility_actions gap-[clamp(0.5rem,1.17vw,1.5rem)] max-[820px]:ml-auto max-[820px]:translate-x-[clamp(0.6rem,2.83vw,1rem)] max-[820px]:[&>button]:size-[clamp(2.75rem,9.89vw,3.5rem)] max-[820px]:[&>button]:rounded-none max-[820px]:[&>button]:border-0 max-[820px]:[&>button]:text-[#111] max-[820px]:[&>button:hover]:bg-transparent max-[820px]:[&>button:hover]:text-[#111] max-[820px]:[&>button_.solar_icon]:size-[clamp(1.875rem,6.36vw,2.25rem)] max-[820px]:[&>button_.solar_icon]:translate-y-[0.125rem] max-[820px]:[&>.search_products_button]:hidden max-[820px]:[&>.saved_products_button]:hidden max-[820px]:[&>.profile_menu]:hidden",
        profile_avatar_src,
        profile_name,
        profile_secondary,
      })}

      {show_product_navigation
        ? create_element(__product_navigation, {
          on_next     : on_next_product,
          on_previous : on_previous_product,
        })
        : null}
    </header>
  );

}
