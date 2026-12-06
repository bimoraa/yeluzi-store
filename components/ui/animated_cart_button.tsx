"use client";

import {
  createElement as create_element,
  useEffect     as use_effect,
  useRef        as use_ref,
  useState      as use_state,
} from "react";

import { __action_button } from "@/components/ui/action_button";
import { __solar_icon }    from "@/components/ui/solar_icon";
import { __swap_slot }     from "@/components/ui/swap_slot";

const __confirmation_duration = 1400;

/**
 * @description Renders a reusable animated add-to-cart control.
 * @returns An accessible cart button with text and icon transitions.
 */
export function __animated_cart_button() {

  const [confirmed, set_confirmed] = use_state(false);
  const timeout_ref                = use_ref<ReturnType<typeof setTimeout> | null>(null);

  use_effect(() => () => {

    if (timeout_ref.current) {
      clearTimeout(timeout_ref.current);
    }

  }, []);

  const __handle_click = () => {

    if (timeout_ref.current) {
      clearTimeout(timeout_ref.current);
    }

    set_confirmed(true);

    timeout_ref.current = setTimeout(() => {

      set_confirmed(false);

    }, __confirmation_duration);

  };

  return create_element(__action_button, {
    aria_label : confirmed ? "Produk berhasil dimasukkan ke tas" : "Masukkan ke tas",
    children   : create_element(__swap_slot, {
      active     : confirmed,
      class_name : "cart_label_swap",
      primary    : "Masukkan ke tas",
      secondary  : "Sudah masuk tas",
    }),
    class_name : [
      "cart_button relative isolate mt-[clamp(1.8rem,2.73vw,3.5rem)] flex min-h-[4.75rem] w-[min(100%,18.75rem)] items-center justify-between overflow-hidden rounded-full border-0 bg-transparent py-[0.42rem] pr-2 pl-[1.45rem] text-[0.88rem] tracking-[0.015em] text-shell-raised normal-case transition-transform duration-[280ms] ease-[cubic-bezier(0.16,1,0.3,1)] before:absolute before:inset-0 before:-z-1 before:origin-right before:rounded-[inherit] before:bg-ink before:transition-[background-color,transform] before:duration-[280ms] before:ease-[cubic-bezier(0.16,1,0.3,1)] hover:before:scale-x-[1.012] hover:before:bg-oxblood active:scale-[0.98] [&_.action_button_icon]:size-[3.8rem] [&_.action_button_icon]:rounded-full [&_.action_button_icon]:bg-[rgba(255,255,255,0.11)] [&_.action_button_icon]:transition-transform [&_.action_button_icon]:duration-[260ms] [&_.action_button_icon]:ease-[cubic-bezier(0.16,1,0.3,1)] hover:[&_.action_button_icon]:translate-x-[0.18rem] max-[820px]:mt-[1.35rem] max-[820px]:min-h-[4.25rem] max-[820px]:[&_.action_button_icon]:size-[3.3rem]",
      confirmed ? "is_added" : "",
    ].filter(Boolean).join(" "),
    icon       : create_element(__swap_slot, {
      active     : confirmed,
      class_name : "cart_icon_swap",
      primary    : create_element(__solar_icon, { name: "arrow_right" }),
      secondary  : create_element(__solar_icon, {
        name   : "check_circle",
        weight : "Bold",
      }),
    }),
    live     : "polite",
    on_click : __handle_click,
  });

}
