import type { Metadata, Viewport }         from "next";
import local_font                         from "next/font/local";
import { createElement as create_element } from "react";

import "@/app/globals.css";
import { __motion_provider }               from "@/components/ui/motion_provider";

const __sf_rounded = local_font({
  display  : "swap",
  fallback : ["system-ui", "sans-serif"],
  // Original path: ../public/assets/fonts/sf_pro_rounded/regular.woff2
  src      : "../public/assets/fonts/sf_pro_rounded/regular.ttf",
  variable : "--font-sf-rounded",
  weight   : "400",
});

// Original font (../public/assets/fonts/rf_abstractpixel/regular.woff2) was not in backup;
// falls back to Georgia/serif via --font-abstract-pixel until restored.
const __abstract_pixel = { variable : "" };

export const metadata: Metadata = {
  description : "Yeluzi Clothing, pakaian nyaman untuk hari yang panjang.",
  title       : "Yeluzi Clothing",
};

export const viewport: Viewport = {
  colorScheme : "light",
  themeColor  : "#190910",
  width       : "device-width",
};

/**
 * @description Provides the shared document shell and local SF Pro Rounded font.
 * @param properties The root layout properties.
 * @returns The application HTML shell.
 */
export default function __root_layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html
      className={`${__sf_rounded.variable} ${__abstract_pixel.variable}`}
      lang="id"
    >
      <head>
        {process.env.NODE_ENV === "development" && (
          <script
            crossOrigin="anonymous"
            src="https://unpkg.com/react-scan@0.5.7/dist/auto.global.js"
          />
        )}
      </head>
      <body>{create_element(__motion_provider, { children })}</body>
    </html>
  );

}
