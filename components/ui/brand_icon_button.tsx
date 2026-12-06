"use client";

import { createElement as create_element } from "react";
import {
  useEffect as use_effect,
  useRef    as use_ref,
  useState  as use_state,
} from "react";

import {
  __brand_icon,
  type brand_icon_name,
} from "@/components/ui/brand_icon";

type brand_icon_button_properties = {
  brand: brand_icon_name;
  label: string;
  on_click?: () => void;
  size?: number;
};

const __shared_state_duration = 1400;

async function __copy_current_url() {

  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(window.location.href);
    return;
  }

  const active_element = document.activeElement;
  const copy_field     = document.createElement("textarea");

  copy_field.setAttribute("aria-hidden", "true");
  copy_field.setAttribute("readonly", "");
  copy_field.style.opacity  = "0";
  copy_field.style.position = "fixed";
  copy_field.value          = window.location.href;

  document.body.append(copy_field);
  copy_field.select();

  const did_copy = document.execCommand("copy");

  copy_field.remove();

  if (active_element instanceof HTMLElement) {
    active_element.focus({ preventScroll: true });
  }

  if (!did_copy) {
    throw new Error("The page link could not be copied.");
  }

}

/**
 * @description Renders an accessible icon-only button for a social brand.
 * @param properties The brand mark, accessible label, size, and click handler.
 * @returns A reusable social brand button.
 */
export function __brand_icon_button({
  brand,
  label,
  on_click,
  size = 18,
}: brand_icon_button_properties) {

  const [is_shared, set_is_shared] = use_state(false);
  const shared_timer               = use_ref<ReturnType<typeof setTimeout> | null>(null);

  async function __share_page() {

    if (on_click) {
      on_click();
      return;
    }

    try {
      if (navigator.share) {
        await navigator.share({
          title : document.title,
          url   : window.location.href,
        });
      } else {
        await __copy_current_url();
      }

      set_is_shared(true);

      if (shared_timer.current) {
        clearTimeout(shared_timer.current);
      }

      shared_timer.current = setTimeout(() => {
        set_is_shared(false);
        shared_timer.current = null;
      }, __shared_state_duration);
    } catch {
      set_is_shared(false);
    }

  }

  use_effect(() => {

    return () => {
      if (shared_timer.current) {
        clearTimeout(shared_timer.current);
      }
    };

  }, []);

  return (
    <button
      aria-label={is_shared ? `${label} berhasil dibagikan` : label}
      className="flex size-11 items-center justify-center rounded-full border border-hairline bg-transparent text-ink-secondary transition-[background-color,color] duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-ink hover:text-shell data-[shared=true]:bg-ink data-[shared=true]:text-shell"
      data-shared={is_shared}
      onClick={__share_page}
      type="button"
    >
      {create_element(__brand_icon, { name: brand, size })}
    </button>
  );

}
