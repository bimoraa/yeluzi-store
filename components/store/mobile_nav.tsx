"use client";

import {
  createElement as create_element,
  useEffect as use_effect,
  useId as use_id,
  useRef as use_ref,
  useState as use_state,
} from "react";

import { __solar_icon } from "@/components/ui/solar_icon";

type mobile_nav_item = {
  href: string;
  label: string;
};

type mobile_nav_properties = {
  class_name?: string;
  drawer_on_desktop?: boolean;
  items: readonly mobile_nav_item[];
};

type mobile_nav_state = "closed" | "closing" | "open";

const __dropdown_close_duration = 150;
const __mobile_link_delays       = [
  "delay-[80ms]",
  "delay-[125ms]",
  "delay-[170ms]",
] as const;

/**
 * @description Renders an accessible expandable navigation for compact screens.
 * @param properties The links displayed inside the expandable panel.
 * @returns A mobile menu trigger and an origin-aware navigation panel.
 */
export function __mobile_nav({
  class_name = "",
  items,
}: mobile_nav_properties) {

  const [menu_state, set_menu_state] = use_state<mobile_nav_state>("closed");
  const panel_id                     = use_id();
  const close_timer                  = use_ref<ReturnType<typeof setTimeout> | null>(null);
  const trigger_ref                  = use_ref<HTMLButtonElement>(null);
  const is_open                      = menu_state === "open";
  const is_visible                   = menu_state !== "closed";

  function __clear_close_timer() {

    if (close_timer.current) {
      clearTimeout(close_timer.current);
      close_timer.current = null;
    }

  }

  function __close_menu() {

    if (!is_visible) {
      return;
    }

    __clear_close_timer();
    set_menu_state("closing");

    close_timer.current = setTimeout(() => {
      set_menu_state("closed");
      close_timer.current = null;
      trigger_ref.current?.focus();
    }, __dropdown_close_duration);

  }

  function __toggle_menu() {

    if (is_open) {
      __close_menu();
      return;
    }

    __clear_close_timer();
    set_menu_state("open");

  }

  use_effect(() => {

    function __handle_key_down(event: KeyboardEvent) {

      if (event.key === "Escape") {
        __close_menu();
      }

    }

    document.addEventListener("keydown", __handle_key_down);

    return () => {
      document.removeEventListener("keydown", __handle_key_down);
    };

  }, [is_visible]);

  use_effect(() => {

    if (!is_open) {
      return;
    }

    const previous_overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous_overflow;
    };

  }, [is_open]);

  use_effect(() => {

    return () => {
      __clear_close_timer();
      document.body.style.overflow = "";
    };

  }, []);

  const panel_class_names = [
    "mobile_nav_panel fixed top-0 left-0 z-5 h-dvh w-screen origin-top-right overflow-y-auto bg-[#0c0a0b] pr-[max(1.5rem,env(safe-area-inset-right))] pl-[max(1.5rem,env(safe-area-inset-left))] pt-[max(8.5rem,calc(env(safe-area-inset-top)+7rem))] pb-[max(2rem,env(safe-area-inset-bottom))] text-shell-raised [overscroll-behavior:contain] will-change-[transform,opacity] motion-reduce:transition-none",
    menu_state === "open"
      ? "is-open scale-100 opacity-100 pointer-events-auto transition-[transform,opacity] duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
      : menu_state === "closing"
        ? "is-closing scale-[0.99] opacity-0 pointer-events-none transition-[transform,opacity] duration-[150ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        : "scale-[0.97] opacity-0 pointer-events-none",
  ]
    .filter(Boolean)
    .join(" ");

  const root_class_names  = [
    "mobile_nav relative hidden max-[820px]:block",
    class_name,
    is_visible ? "is_open" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={root_class_names}>
      <button
        className="mobile_nav_trigger relative z-7 flex size-[clamp(2.75rem,9.89vw,3.5rem)] items-center justify-center border-0 bg-transparent p-0 text-[#111] transition-[background-color,color,transform] duration-[240ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-transparent hover:text-[#111] active:scale-[0.94] [&_.solar_icon]:size-[clamp(2.25rem,7.42vw,2.625rem)] [&_.solar_icon]:translate-y-[0.125rem] [&_.solar_icon_path]:[stroke-width:1.15]"
        ref={trigger_ref}
        type="button"
        aria-controls={panel_id}
        aria-expanded={is_open}
        aria-label={is_visible ? "Tutup navigasi" : "Buka navigasi"}
        onClick={__toggle_menu}
      >
        {is_visible ? (
          <span
            className="mobile_nav_close_icon relative block size-[1.2rem]"
            aria-hidden="true"
          >
            <span className="absolute top-1/2 left-1/2 h-[1.5px] w-[1.15rem] -translate-x-1/2 -translate-y-1/2 rotate-45 bg-current" />
            <span className="absolute top-1/2 left-1/2 h-[1.5px] w-[1.15rem] -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-current" />
          </span>
        ) : create_element(__solar_icon, {
          name : "hamburger_menu",
          size : 21,
        })}
      </button>

      <div
        className={panel_class_names}
        data-origin="top-right"
        id={panel_id}
        aria-hidden={!is_open}
        aria-label="Menu navigasi"
        aria-modal="true"
        role="dialog"
      >
        <nav
          className="mobile_nav_links flex w-full flex-col"
          aria-label="Navigasi seluler"
        >
          {items.map((item, item_index) => (
            <a
              className={[
                "flex min-h-[clamp(6.6rem,17vh,8.4rem)] items-center justify-between border-b border-[rgba(255,253,248,0.17)] p-0 text-[clamp(2.75rem,12vw,4.2rem)] leading-none font-normal tracking-[-0.045em] normal-case transition-[color,opacity,transform] duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] last:border-b-0",
                is_open
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0",
                __mobile_link_delays[item_index] ?? "delay-[170ms]",
              ].filter(Boolean).join(" ")}
              href={item.href}
              key={item.href}
              tabIndex={is_open ? undefined : -1}
              onClick={__close_menu}
            >
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
      </div>
    </div>
  );

}
