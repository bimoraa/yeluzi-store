
"use client";

import next_link          from "next/link";
import type {
  KeyboardEvent as keyboard_event,
  ReactNode,
} from "react";
import {
  createElement as create_element,
  useEffect     as use_effect,
  useId         as use_id,
  useRef        as use_ref,
  useState      as use_state,
} from "react";

import { __avatar }      from "@/components/ui/avatar";
import { __icon_button } from "@/components/ui/icon_button";

type store_actions_properties = {
  children?              : ReactNode;
  class_name?            : string;
  profile_avatar_src?    : string;
  profile_name?          : string;
  profile_secondary?     : string;
  show_profile?          : boolean;
  show_saved?            : boolean;
};

type profile_action = {
  href  : string;
  id    : string;
  label : string;
};

const __notice_duration                            = 2200;
const __profile_actions: readonly profile_action[] = [
  {
    href  : "/profile",
    id    : "account",
    label : "Akun saya",
  },
  {
    href  : "/profile/orders",
    id    : "orders",
    label : "Pesanan",
  },
  {
    href  : "/profile/saved",
    id    : "saved",
    label : "Produk tersimpan",
  },
] as const;

/**
 * @description Renders the shared storefront utility actions.
 * @param properties The optional navigation child and visibility settings.
 * @returns Search, saved, bag, navigation, and profile actions.
 */
export function __store_actions({
  children,
  class_name            = "",
  profile_avatar_src    = "/assets/profiles/avatar.png",
  profile_name          = "Akun Yeluzi",
  profile_secondary     = "Mode pratinjau",
  show_profile          = true,
  show_saved            = true,
}: store_actions_properties) {

  const [notice, set_notice]                       = use_state("");
  const [is_profile_menu_open, set_profile_open]   = use_state(false);
  const notice_timer                               = use_ref<ReturnType<typeof setTimeout> | null>(null);
  const profile_menu_id                            = use_id();
  const profile_menu_ref                           = use_ref<HTMLDivElement>(null);
  const profile_trigger_ref                        = use_ref<HTMLButtonElement>(null);
  const class_names                                = ["store_actions", class_name]
    .filter(Boolean)
    .join(" ");

  function __show_notice(message: string) {

    if (notice_timer.current) {
      clearTimeout(notice_timer.current);
    }

    set_notice(message);
    notice_timer.current = setTimeout(() => {
      set_notice("");
      notice_timer.current = null;
    }, __notice_duration);

  }

  function __focus_collection_search() {

    const search_input = document.querySelector<HTMLInputElement>(
      ".collection_search input",
    );

    if (!search_input) {
      __show_notice("Pencarian tidak tersedia di halaman ini.");
      return;
    }

    const reduced_motion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    search_input.scrollIntoView({
      behavior : reduced_motion ? "auto" : "smooth",
      block    : "center",
    });
    window.requestAnimationFrame(() => {
      search_input.focus({ preventScroll: true });
    });

  }

  function __focus_profile_action(position: "first" | "last" = "first") {

    const actions = profile_menu_ref.current?.querySelectorAll<HTMLElement>(
      ".profile_menu_item:not(:disabled)",
    );

    if (!actions?.length) {
      return;
    }

    actions[position === "first" ? 0 : actions.length - 1]?.focus();

  }

  function __open_profile_menu(focus_position?: "first" | "last") {

    set_notice("");
    set_profile_open(true);

    if (focus_position) {
      window.requestAnimationFrame(() => {
        __focus_profile_action(focus_position);
      });
    }

  }

  function __close_profile_menu() {

    set_profile_open(false);

  }

  function __handle_profile_action_key_down(
    event: keyboard_event<HTMLElement>,
  ) {

    const actions = Array.from(
      profile_menu_ref.current?.querySelectorAll<HTMLElement>(
        ".profile_menu_item:not(:disabled)",
      ) ?? [],
    );
    const current_index = actions.indexOf(event.currentTarget);
    const key_offset    = event.key === "ArrowDown"
      ? 1
      : event.key === "ArrowUp"
        ? -1
        : 0;

    if (!key_offset || current_index < 0) {
      return;
    }

    event.preventDefault();
    actions[
      (current_index + key_offset + actions.length) % actions.length
    ]?.focus();

  }

  use_effect(() => {

    if (!is_profile_menu_open) {
      return;
    }

    function __handle_pointer_down(event: PointerEvent) {

      if (
        event.target instanceof Node
        && !profile_menu_ref.current?.contains(event.target)
      ) {
        set_profile_open(false);
      }

    }

    function __handle_key_down(event: KeyboardEvent) {

      if (event.key !== "Escape") {
        return;
      }

      set_profile_open(false);
      profile_trigger_ref.current?.focus();

    }

    document.addEventListener("pointerdown", __handle_pointer_down);
    document.addEventListener("keydown", __handle_key_down);

    return () => {
      document.removeEventListener("pointerdown", __handle_pointer_down);
      document.removeEventListener("keydown", __handle_key_down);
    };

  }, [is_profile_menu_open]);

  use_effect(() => {

    return () => {

      if (notice_timer.current) {
        clearTimeout(notice_timer.current);
      }
    };

  }, []);

  return (
    <div className={class_names} aria-label="Tindakan toko" role="group">
      {create_element(__icon_button, {
        class_name : "search_products_button",
        icon       : "search",
        label      : "Cari produk",
        on_click   : __focus_collection_search,
      })}
      {show_saved ? create_element(__icon_button, {
        class_name : "saved_products_button",
        icon       : "bookmark",
        label      : "Lihat produk tersimpan",
        on_click   : () => __show_notice("Belum ada produk tersimpan."),
      }) : null}
      {create_element(__icon_button, {
        icon     : "bag",
        label    : "Buka tas belanja",
        on_click : () => __show_notice("Tas belanjamu masih kosong."),
      })}
      {children}
      {show_profile ? (
        <div className="profile_menu" ref={profile_menu_ref}>
          <button
            aria-controls={profile_menu_id}
            aria-expanded={is_profile_menu_open}
            aria-haspopup="menu"
            aria-label="Buka menu profil"
            className="profile_menu_trigger"
            onClick={() => {
              if (is_profile_menu_open) {
                set_profile_open(false);
                return;
              }

              __open_profile_menu();
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault();
                __open_profile_menu(
                  event.key === "ArrowDown" ? "first" : "last",
                );
              }
            }}
            ref={profile_trigger_ref}
            type="button"
          >
            {create_element(__avatar, {
              alt        : "",
              class_name : "profile_swatch",
              size       : 48,
              src        : profile_avatar_src,
            })}
          </button>

          <div
            aria-hidden={!is_profile_menu_open}
            aria-label="Menu profil"
            className={[
              "profile_menu_panel",
              "t-dropdown",
              is_profile_menu_open ? "is-open" : "",
            ].filter(Boolean).join(" ")}
            data-origin="top-right"
            id={profile_menu_id}
            role="menu"
          >
            <header className="profile_menu_summary">
              {create_element(__avatar, {
                alt        : "Foto profil Yeluzi",
                class_name : "profile_menu_avatar",
                size       : 40,
                src        : profile_avatar_src,
              })}
              <div>
                <strong>{profile_name}</strong>
                <span>{profile_secondary}</span>
              </div>
            </header>

            <div className="profile_menu_items">
              {__profile_actions.map((action) => create_element(next_link, {
                children  : action.label,
                className : "profile_menu_item",
                href      : action.href,
                key       : action.id,
                onClick   : __close_profile_menu,
                onKeyDown : __handle_profile_action_key_down,
                role      : "menuitem",
                tabIndex  : is_profile_menu_open ? 0 : -1,
              }))}
              <button
                className="profile_menu_item is_sign_out"
                disabled
                role="menuitem"
                title="Keluar tersedia setelah akun diaktifkan"
                type="button"
              >
                Keluar
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {notice ? (
        <span
          aria-live="polite"
          className="store_actions_notice"
          role="status"
        >
          {notice}
        </span>
      ) : null}
    </div>
  );

}
