type color_option = {
  color : string;
  id    : string;
  label : string;
};

type color_picker_properties = {
  class_name?        : string;
  label              : string;
  on_select          : (value: string) => void;
  options            : readonly color_option[];
  show_option_labels? : boolean;
  value              : string;
};

/**
 * @description Renders a reusable accessible color picker.
 * @param properties The label, options, display settings, selected value, and change handler.
 * @returns A group of color swatch buttons.
 */
export function __color_picker({
  class_name        = "",
  label,
  on_select,
  options,
  show_option_labels = false,
  value,
}: color_picker_properties) {

  const class_names = [
    "color_picker mt-[clamp(1.75rem,3.13vw,4rem)] flex items-center gap-[1.1rem] border-0 p-0 max-[820px]:mt-6 max-[820px]:gap-[0.85rem]",
    class_name,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={class_names} aria-label={label} role="group">
      <span className="color_picker_label m-0 p-0 text-[0.82rem] font-semibold tracking-normal text-ink normal-case">
        {label}
      </span>
      <div className="flex gap-4 max-[820px]:gap-[0.65rem]">
        {options.map((option) => (
          <button
            key={option.id}
            className={[
              "flex size-[2.32rem] items-center justify-center rounded-full border border-transparent bg-transparent p-[0.2rem] transition-colors duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] aria-pressed:border-ink max-[820px]:size-11 max-[820px]:p-[0.45rem]",
              value === option.id ? "selected" : "",
            ].filter(Boolean).join(" ")}
            type="button"
            aria-label={option.label}
            aria-pressed={value === option.id}
            onClick={() => on_select(option.id)}
          >
            <span
              className="color_picker_swatch block size-full rounded-full"
              style={{ backgroundColor: option.color }}
            />
            {show_option_labels ? (
              <span className="color_picker_option_label text-[0.7rem] leading-[1.1] text-ink-secondary">
                {option.label}
              </span>
            ) : null}
          </button>
        ))}
      </div>
    </div>
  );

}
