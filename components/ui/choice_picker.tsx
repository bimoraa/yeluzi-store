"use client";

export type choice_picker_option = {
  id    : string;
  label : string;
};

type choice_picker_properties = {
  class_name? : string;
  label       : string;
  on_select   : (value: string) => void;
  options     : readonly choice_picker_option[];
  value       : string;
};

/**
 * @description Renders an accessible single-choice button group.
 * @param properties The label, options, selected value, and change handler.
 * @returns A labeled group of mutually exclusive choice buttons.
 */
export function __choice_picker({
  class_name = "",
  label,
  on_select,
  options,
  value,
}: choice_picker_properties) {

  const class_names = ["choice_picker flex flex-col gap-[0.85rem]", class_name]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={class_names} aria-label={label} role="group">
      <span className="choice_picker_label text-[0.84rem] font-bold">
        {label}
      </span>
      <div className="choice_picker_options flex flex-wrap gap-2 max-[820px]:gap-[0.4rem]">
        {options.map((option) => (
          <button
            aria-pressed={value === option.id}
            className={[
              "flex min-h-11 min-w-14 items-center justify-center rounded-full border border-transparent bg-shell-raised px-4 py-[0.55rem] text-[0.78rem] transition-[background-color,color,transform] duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[0.1rem] aria-pressed:bg-ink aria-pressed:text-shell-raised max-[820px]:min-w-16 max-[820px]:flex-[1_1_4rem]",
              value === option.id ? "selected" : "",
            ].filter(Boolean).join(" ")}
            key={option.id}
            onClick={() => on_select(option.id)}
            type="button"
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );

}
