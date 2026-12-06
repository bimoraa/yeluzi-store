import { createElement as create_element } from "react";

import {
  __accordion,
  type accordion_item,
} from "@/components/ui/accordion";
import { __product_card } from "@/components/product/product_card";
import { __solar_icon }   from "@/components/ui/solar_icon";

const __detail_items: readonly accordion_item[] = [
  {
    body  : "Badan wol 80% dengan lengan kulit Nappa. Bagian dalam memakai lapisan satin yang terasa ringan.",
    id    : "product",
    label : "Info produk",
  },
  {
    body  : "Pesanan dikirim dalam 1–2 hari kerja. Nomor resi tersedia setelah paket dijemput kurir.",
    id    : "shipping",
    label : "Pengiriman",
  },
  {
    body  : "Ukuran kurang pas? Tukar dalam 7 hari selama label dan kondisi jaket masih utuh.",
    id    : "exchange",
    label : "Penukaran",
  },
];

/**
 * @description Composes the featured product card and reusable detail accordion.
 * @returns The supporting product column.
 */
export function __featured_product() {

  return (
    <aside className="featured_product min-w-0 max-[1180px]:col-span-full max-[1180px]:grid max-[1180px]:grid-cols-2 max-[1180px]:gap-8 max-[820px]:flex max-[820px]:flex-col max-[820px]:gap-4" id="koleksi">
      <div className="featured_heading flex items-center justify-between border-b border-hairline py-[0.9rem] pb-[1.2rem] text-[clamp(0.76rem,0.68vw,0.88rem)] font-semibold tracking-[0.01em] normal-case max-[1180px]:col-span-full max-[820px]:order-0 max-[820px]:pt-3 max-[820px]:pb-4">
        <span>Pilihan minggu ini</span>
        <a
          className="-my-[0.7rem] -mr-[0.8rem] ml-0 flex size-11 items-center justify-center rounded-full transition-[background-color,transform] duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:translate-x-[0.12rem] hover:-translate-y-[0.12rem] hover:bg-[rgba(113,27,41,0.08)]"
          href="#informasi"
          aria-label="Lihat informasi produk"
        >
          {create_element(__solar_icon, {
            name : "arrow_right_up",
            size : 18,
          })}
        </a>
      </div>

      {create_element(__product_card, {
        alt      : "Model mengenakan jaket varsity Yeluzi",
        badge    : "Paling laris",
        image    : "/assets/yeluzi_featured_model.png",
        priority : true,
        subtitle : "Koleksi utama",
        title    : "Merah anggur / Gading",
      })}

      <div className="max-[820px]:order-2" id="informasi">
        {create_element(__accordion, {
          class_name   : "product_details mt-[clamp(0.75rem,1vw,1.25rem)] overflow-hidden rounded-3xl border border-hairline bg-shell-raised max-[1180px]:mt-0 max-[820px]:mt-0",
          initial_open : "product",
          items        : __detail_items,
          label        : "Informasi produk",
        })}
      </div>
    </aside>
  );

}
