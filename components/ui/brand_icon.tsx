import {
  siFacebook,
  siInstagram,
  siTiktok,
  type SimpleIcon,
} from "simple-icons";

const __brand_icons = {
  facebook : siFacebook,
  instagram: siInstagram,
  tiktok   : siTiktok,
} satisfies Record<string, SimpleIcon>;

export type brand_icon_name = keyof typeof __brand_icons;

type brand_icon_properties = {
  class_name?: string;
  name: brand_icon_name;
  size?: number;
};

/**
 * @description Renders a reusable monochrome brand mark from Simple Icons.
 * @param properties The brand name, size, and optional class.
 * @returns A decorative SVG brand mark.
 */
export function __brand_icon({
  class_name,
  name,
  size = 18,
}: brand_icon_properties) {

  const icon = __brand_icons[name];

  return (
    <svg
      aria-hidden="true"
      className={["brand_icon block shrink-0", class_name]
        .filter(Boolean)
        .join(" ")}
      fill="currentColor"
      height={size}
      viewBox="0 0 24 24"
      width={size}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d={icon.path} />
    </svg>
  );

}
