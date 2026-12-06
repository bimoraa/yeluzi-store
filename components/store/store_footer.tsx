import next_image                          from "next/image";
import { createElement as create_element } from "react";

import { __store_navigation_items } from "@/components/store/store_navigation";

type footer_link = {
  href     : string;
  label    : string;
  external?: boolean;
};

const __footer_navigation_items: readonly footer_link[] = [
  ...__store_navigation_items,
  {
    href  : "#construction",
    label : "Pilihan minggu ini",
  },
] as const;

const __footer_social_items: readonly footer_link[] = [
  {
    external : true,
    href     : "https://www.instagram.com/",
    label    : "Instagram",
  },
  {
    external : true,
    href     : "https://www.tiktok.com/",
    label    : "TikTok",
  },
  {
    external : true,
    href     : "https://www.facebook.com/",
    label    : "Facebook",
  },
] as const;

const __footer_legal_items: readonly footer_link[] = [
  {
    href  : "mailto:halo@yeluzi.com?subject=Kebijakan%20privasi",
    label : "Kebijakan privasi",
  },
  {
    href  : "mailto:halo@yeluzi.com?subject=Ketentuan%20layanan",
    label : "Ketentuan layanan",
  },
] as const;

/**
 * @description Renders the closing storefront footer with live links and cloud artwork.
 * @returns The responsive Yeluzi navigation and wordmark footer.
 */
export function __store_footer() {

  return (
    <footer
      aria-labelledby="store_footer_title"
      className="store_footer"
      id="kontak"
    >
      <div className="store_footer_frame">
        <div className="store_footer_art" aria-hidden="true">
          {create_element(next_image, {
            alt     : "",
            fill    : true,
            loading : "lazy",
            sizes   : "(max-width: 820px) calc(100vw - 2rem), calc(100vw - 4rem)",
            src     : "/assets/backgrounds/footer_clouds.webp",
          })}
        </div>

        <div className="store_footer_content">
          <header className="store_footer_intro">
            <h2 id="store_footer_title">
              Dibuat untuk hari panjang. Tetap nyaman sampai pulang.
            </h2>
          </header>

          <div className="store_footer_directory">
            <nav aria-label="Jelajahi Yeluzi" className="store_footer_navigation">
              <ul>
                {__footer_navigation_items.map((item) => (
                  <li key={item.href}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <p aria-label="Yeluzi" className="store_footer_wordmark">
            Yeluzi
          </p>

          <div className="store_footer_foot">
            <div className="store_footer_legal">
              <p>© 2026 Yeluzi Clothing. Hak cipta dilindungi.</p>
              <nav aria-label="Informasi hukum">
                <ul>
                  {__footer_legal_items.map((item) => (
                    <li key={item.href}>
                      <a href={item.href}>{item.label}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <nav aria-label="Media sosial" className="store_footer_social">
              <ul>
                {__footer_social_items.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      rel={item.external ? "noreferrer" : undefined}
                      target={item.external ? "_blank" : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );

}
