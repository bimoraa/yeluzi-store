"use client";

import {
  createElement as create_element,
  useEffect     as use_effect,
  useState      as use_state,
} from "react";
import {
  motion,
  useReducedMotion as use_reduced_motion,
  useScroll        as use_scroll,
  useSpring        as use_spring,
  useTransform     as use_transform,
  type MotionStyle as motion_style,
} from "motion/react";

import { __icon_button } from "@/components/ui/icon_button";

type product_navigation_properties = {
  on_next?     : () => void;
  on_previous? : () => void;
};

const __navigation_control_classes = "flex size-[2.28rem] items-center justify-center rounded-full border border-hairline bg-transparent p-0 transition-[background-color,color,transform] duration-[240ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-ink hover:text-shell-raised active:scale-[0.94]";
const __navigation_classes         = "header_arc absolute bottom-[clamp(-3.5rem,-2.73vw,-2.25rem)] left-1/2 flex h-[clamp(2.75rem,2.73vw,3.5rem)] w-[clamp(16rem,20.99vw,26.875rem)] -translate-x-1/2 scale-[var(--header-arc-scale)] origin-top items-center justify-center gap-4 rounded-b-[50%_100%] border border-t-0 border-hairline bg-navigation-surface opacity-[var(--header-arc-scale)] backdrop-blur-[1.25rem] backdrop-saturate-[0.9] [--header-arc-progress:0] [--header-arc-scale:calc(1-var(--header-arc-progress))] will-change-[transform,opacity] max-[820px]:hidden";

function __navigation_controls({
  on_next,
  on_previous,
}: product_navigation_properties) {

  return [
    create_element(__icon_button, {
      class_name : __navigation_control_classes,
      icon       : "arrow_left",
      key        : "previous",
      label      : "Produk sebelumnya",
      on_click   : on_previous,
    }),
    create_element(__icon_button, {
      active     : true,
      class_name : `${__navigation_control_classes} bg-ink text-shell-raised`,
      icon       : "arrow_right",
      key        : "next",
      label      : "Produk berikutnya",
      on_click   : on_next,
    }),
  ];

}

function __animated_product_navigation(
  properties: product_navigation_properties,
) {

  const reduced_motion        = use_reduced_motion();
  const { scrollY: scroll_y } = use_scroll();
  const raw_progress          = use_transform(scroll_y, [0, 520], [0, 1], {
    clamp : true,
  });
  const smooth_progress       = use_spring(raw_progress, {
    damping   : 30,
    mass      : 0.42,
    stiffness : 190,
  });
  const arc_style             = reduced_motion
    ? undefined
    : ({
      "--header-arc-progress" : smooth_progress,
    } as motion_style);

  return create_element(
    motion.nav,
    {
      "aria-label" : "Navigasi produk",
      className    : __navigation_classes,
      style        : arc_style,
    },
    ...__navigation_controls(properties),
  );

}

/**
 * @description Renders the product navigation arc with a scroll-responsive frame.
 * @param properties The previous and next product callbacks.
 * @returns The animated previous and next product controls.
 */
export function __product_navigation(
  properties: product_navigation_properties,
) {

  const [is_desktop, set_is_desktop] = use_state(false);

  use_effect(() => {

    const desktop_query = window.matchMedia("(min-width: 821px)");

    function __update_desktop_state() {

      set_is_desktop(desktop_query.matches);

    }

    __update_desktop_state();
    desktop_query.addEventListener("change", __update_desktop_state);

    return () => {
      desktop_query.removeEventListener("change", __update_desktop_state);
    };

  }, []);

  if (is_desktop) {
    return create_element(__animated_product_navigation, properties);
  }

  return (
    <nav
      className={__navigation_classes}
      aria-label="Navigasi produk"
    >
      {__navigation_controls(properties)}
    </nav>
  );

}
