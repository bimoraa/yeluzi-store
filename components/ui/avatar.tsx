import next_image                         from "next/image";
import { createElement as create_element } from "react";

type avatar_properties = {
  alt: string;
  class_name?: string;
  size?: number;
  src: string;
};

/**
 * @description Renders a reusable optimized circular avatar.
 * @param properties The image source, alt text, class, and rendered size.
 * @returns A circular profile image.
 */
export function __avatar({
  alt,
  class_name = "",
  size       = 48,
  src,
}: avatar_properties) {

  const class_names   = [
    "avatar relative block overflow-hidden rounded-full [&>img]:object-cover [&>img]:object-center",
    class_name,
  ].filter(Boolean).join(" ");
  const is_object_url = src.startsWith("blob:");

  return (
    <span
      className={class_names}
      style={{ height: size, width: size }}
    >
      {create_element(next_image, {
        alt,
        fill        : true,
        priority    : true,
        sizes       : `${size}px`,
        src,
        unoptimized : is_object_url,
      })}
    </span>
  );

}
