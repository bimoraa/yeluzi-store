"use client";

import {
  createElement as create_element,
  useEffect     as use_effect,
  useId         as use_id,
  useRef        as use_ref,
  useState      as use_state,
} from "react";

import { __solar_icon } from "@/components/ui/solar_icon";

export type dropdown_option<value_type extends string> = {
  label: string;
  value: value_type;
};

type dropdown_properties<value_type extends string> = {
  aria_label          : string;
  class_name?         : string;
  empty_label?        : string;
  on_change           : (value: value_type) => void;
  options             : readonly dropdown_option<value_type>[];
  searchable?         : boolean;
  search_placeholder? : string;
  value               : value_type;
};

type dropdown_state = "closed" | "closing" | "open";

const __dropdown_close_duration = 150;

/**
 * @description Renders an accessible single-select dropdown with an anchored menu.
 * @param properties The current value, options, label, and change callback.
 * @returns A reusable dropdown control.
 */
export function __dropdown<value_type extends string>({
  aria_label,
  class_name = "",
  empty_label = "Tidak ada hasil",
  on_change,
  options,
  searchable = false,
  search_placeholder = "Cari pilihan",
  value,
}: dropdown_properties<value_type>) {

  const [menu_state, set_menu_state]     = use_state<dropdown_state>("closed");
  const [search_query, set_search_query] = use_state("");
  const close_timer                      = use_ref<ReturnType<typeof setTimeout> | null>(null);
  const menu_id                          = use_id();
  const root_ref                         = use_ref<HTMLDivElement>(null);
  const search_ref                       = use_ref<HTMLInputElement>(null);
  const trigger_ref                      = use_ref<HTMLButtonElement>(null);
  const is_open                          = menu_state === "open";
  const should_render_menu               = menu_state !== "closed";
  const selected_option                  = options.find((option) => option.value === value) ?? options[0];
  const normalized_search_query          = search_query.trim().toLocaleLowerCase("id-ID");
  const visible_options                  = normalized_search_query
    ? options.filter((option) =>
        option.label.toLocaleLowerCase("id-ID").includes(normalized_search_query),
      )
    : options;

  function __clear_close_timer() {

    if (close_timer.current) {
      clearTimeout(close_timer.current);
      close_timer.current = null;
    }

  }

  function __close_menu(restore_focus = false) {

    if (menu_state === "closed") {
      return;
    }

    __clear_close_timer();
    set_menu_state("closing");

    close_timer.current = setTimeout(() => {
      set_menu_state("closed");
      close_timer.current = null;

      if (restore_focus) {
        trigger_ref.current?.focus();
      }
    }, __dropdown_close_duration);

  }

  function __toggle_menu() {

    if (is_open) {
      __close_menu();
      return;
    }

    __clear_close_timer();
    set_search_query("");
    set_menu_state("open");

  }

  use_effect(() => {

    function __handle_pointer_down(event: PointerEvent) {

      if (!root_ref.current?.contains(event.target as Node)) {
        __close_menu();
      }

    }

    function __handle_key_down(event: KeyboardEvent) {

      if (event.key === "Escape") {
        __close_menu(true);
      }

    }

    document.addEventListener("pointerdown", __handle_pointer_down);
    document.addEventListener("keydown", __handle_key_down);

    return () => {
      document.removeEventListener("pointerdown", __handle_pointer_down);
      document.removeEventListener("keydown", __handle_key_down);
    };

  }, [menu_state]);

  use_effect(() => {

    if (is_open && searchable) {
      search_ref.current?.focus();
    }

  }, [is_open, searchable]);

  use_effect(() => {

    return () => {
      __clear_close_timer();
    };

  }, []);

  const root_class_names = [
    "dropdown relative min-w-0",
    class_name,
    is_open ? "is_open" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const menu_class_names = [
    "dropdown_menu absolute top-[calc(100%+0.5rem)] left-0 z-30 w-max min-w-52 origin-top-left overflow-hidden rounded-[0.9rem] border border-hairline bg-shell-raised p-[0.4rem] shadow-[0_1.25rem_3rem_rgba(23,18,22,0.12)] will-change-[transform,opacity] motion-reduce:transition-none",
    menu_state === "open"
      ? "is-open scale-100 opacity-100 pointer-events-auto transition-[transform,opacity] duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
      : menu_state === "closing"
        ? "is-closing scale-[0.99] opacity-0 pointer-events-none transition-[transform,opacity] duration-[150ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        : "scale-[0.97] opacity-0 pointer-events-none",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={root_class_names} ref={root_ref}>
      <button
        className="dropdown_trigger relative flex min-h-[2.85rem] w-full items-center justify-between border-0 bg-transparent py-0 pr-11 pl-[1.15rem] text-left text-ink"
        ref={trigger_ref}
        type="button"
        aria-controls={menu_id}
        aria-expanded={is_open}
        aria-haspopup="listbox"
        aria-label={aria_label}
        onClick={__toggle_menu}
      >
        <span>{selected_option?.label}</span>
        {create_element(__solar_icon, {
          class_name : is_open
            ? "absolute right-4 -rotate-90 transition-transform duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
            : "absolute right-4 rotate-90 transition-transform duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
          name       : "arrow_right",
          size       : 15,
        })}
      </button>

      <div
        className={menu_class_names}
        data-origin="top-left"
        id={menu_id}
        aria-hidden={!is_open}
      >
        {should_render_menu ? (
          <>
            {searchable ? (
              <label className="dropdown_search relative mb-[0.35rem] flex items-center gap-[0.6rem] border-b border-hairline px-[0.45rem] pt-[0.3rem] pb-[0.7rem] focus-within:[&_.solar_icon]:text-oxblood">
                {create_element(__solar_icon, {
                  name : "search",
                  size : 16,
                })}
                <span className="sr-only">{search_placeholder}</span>
                <input
                  className="min-h-9 w-full min-w-0 appearance-none border-0 bg-transparent p-0 text-ink outline-0 placeholder:text-ink-secondary"
                  autoComplete="off"
                  onChange={(event) => set_search_query(event.target.value)}
                  placeholder={search_placeholder}
                  ref={search_ref}
                  tabIndex={is_open ? 0 : -1}
                  type="search"
                  value={search_query}
                />
              </label>
            ) : null}

            <div
              className="dropdown_options max-h-[min(20rem,52vh)] overflow-y-auto overscroll-contain"
              aria-label={aria_label}
              role="listbox"
            >
              {visible_options.map((option) => {
                const is_selected = option.value === value;

                return (
                  <button
                    className={[
                      "dropdown_option flex min-h-[2.8rem] w-full items-center justify-between rounded-[0.62rem] border-0 bg-transparent px-3 text-left text-ink-secondary transition-[background-color,color] duration-[180ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[rgba(113,27,41,0.08)] hover:text-ink aria-selected:bg-[rgba(113,27,41,0.08)] aria-selected:text-ink",
                      is_selected ? "is_selected" : "",
                    ].filter(Boolean).join(" ")}
                    key={option.value}
                    type="button"
                    aria-selected={is_selected}
                    role="option"
                    tabIndex={is_open ? 0 : -1}
                    onClick={() => {
                      on_change(option.value);
                      __close_menu(true);
                    }}
                  >
                    <span>{option.label}</span>
                    <span
                      className={[
                        "dropdown_option_mark ml-8 size-[0.7rem] rounded-full border",
                        is_selected
                          ? "border-oxblood bg-oxblood"
                          : "border-hairline bg-transparent",
                      ].filter(Boolean).join(" ")}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
            {visible_options.length === 0 ? (
              <p className="dropdown_empty m-0 px-3 py-4 text-[0.82rem] text-ink-secondary" role="status">
                {empty_label}
              </p>
            ) : null}
          </>
        ) : null}
      </div>
    </div>
  );

}
