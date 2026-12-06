"use client";

import type { ReactNode } from "react";
import {
  useId        as use_id,
  useState     as use_state,
} from "react";

export type accordion_item = {
  body  : ReactNode;
  id    : string;
  label : string;
};

type accordion_properties = {
  class_name?: string;
  initial_open?: string | null;
  items: readonly accordion_item[];
  label: string;
};

/**
 * @description Renders a reusable single-open accordion.
 * @param properties The accordion items, accessible label, and initial state.
 * @returns An accessible accordion group.
 */
export function __accordion({
  class_name  = "",
  initial_open = null,
  items,
  label,
}: accordion_properties) {

  const instance_id                = use_id();
  const [open_item, set_open_item] = use_state<string | null>(initial_open);
  const class_names                = ["accordion", class_name]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={class_names} aria-label={label}>
      {items.map((item) => {
        const is_open  = open_item === item.id;
        const panel_id = `${instance_id}_${item.id}`;

        return (
          <section
            className="border-b border-hairline last:border-b-0"
            key={item.id}
          >
            <button
              className="flex min-h-[3.55rem] w-full items-center justify-between border-0 bg-transparent px-4 text-[0.92rem] font-semibold tracking-normal text-ink normal-case"
              type="button"
              aria-expanded={is_open}
              aria-controls={panel_id}
              onClick={() => set_open_item(is_open ? null : item.id)}
            >
              <span>{item.label}</span>
              <span
                className="accordion_symbol flex size-[1.4rem] items-center justify-center text-[1.35rem] leading-none font-normal"
                aria-hidden="true"
              >
                {is_open ? "−" : "+"}
              </span>
            </button>
            <div
              id={panel_id}
              className={[
                "accordion_panel grid transition-[grid-template-rows,opacity] duration-[340ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
                is_open
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0",
              ].join(" ")}
              aria-hidden={!is_open}
            >
              <div className="min-h-0 overflow-hidden">
                {typeof item.body === "string"
                  ? (
                    <p className="m-0 px-4 pb-4 text-[0.94rem] leading-[1.58] text-ink-secondary">
                      {item.body}
                    </p>
                  )
                  : item.body}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );

}
