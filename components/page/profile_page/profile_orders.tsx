"use client";

import next_image                         from "next/image";
import next_link                          from "next/link";
import { createElement as create_element } from "react";

import { __catalog_products } from "@/components/product/product_catalog";
import { __use_profile }      from "@/components/page/profile_page/profile_state";

/**
 * @description Renders the session fixture order with product and delivery details.
 * @returns The customer order history panel.
 */
export function __profile_orders() {

  const { addresses, orders } = __use_profile();
  const primary_address       = addresses.find((address) => address.is_primary)
    ?? addresses[0];

  return (
    <div className="min-w-0">
      <header className="mb-[clamp(1.5rem,2.5vw,2.5rem)] grid grid-cols-[minmax(0,1fr)_minmax(15rem,20rem)] items-end gap-[clamp(1.5rem,3vw,3rem)] max-[1180px]:grid-cols-[minmax(0,1fr)_minmax(13rem,17rem)] max-[1180px]:gap-6 max-[820px]:grid-cols-1 max-[820px]:gap-3">
        <div>
          <span className="mb-[0.35rem] block text-[0.68rem] tracking-[0.12em] text-oxblood uppercase">Riwayat belanja</span>
          <h1 className="m-0 text-[clamp(2.75rem,4vw,4.5rem)] leading-[0.94] font-medium tracking-[-0.065em] max-[820px]:text-[clamp(2.5rem,12vw,3.25rem)]">Pesananmu.</h1>
        </div>
        <p className="m-0 max-w-80 leading-normal text-ink-secondary max-[820px]:text-[0.85rem]">Pantau status dan lihat kembali detail barang yang kamu pilih.</p>
      </header>

      <div className="grid gap-[0.8rem]">
        {orders.map((order) => {
          const product = __catalog_products.find(
            (catalog_product) => catalog_product.id === order.product_id,
          );

          if (!product) {
            return null;
          }

          const product_href = product.uuid
            ? `/products/${product.uuid}`
            : "/#produk";

          return (
            <article className="rounded-2xl border border-hairline bg-shell-raised p-[clamp(1.1rem,1.8vw,1.75rem)]" key={order.id}>
              <header className="flex items-center justify-between border-b border-hairline pb-4 max-[360px]:flex-col max-[360px]:items-start">
                <div className="flex items-center gap-3">
                  <span className="text-[0.72rem] text-ink-secondary">{order.id}</span>
                  <strong className="rounded-full bg-[rgba(113,27,41,0.1)] p-[0.5rem_0.7rem] text-[0.72rem] text-oxblood">{order.status}</strong>
                </div>
                <time className="text-[0.72rem] text-ink-secondary">{order.date}</time>
              </header>

              <div className="grid grid-cols-[10rem_minmax(0,1fr)_auto] items-center gap-5 py-5 max-[820px]:grid-cols-[7rem_minmax(0,1fr)] max-[820px]:items-start max-[360px]:flex max-[360px]:flex-col">
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-stage max-[360px]:aspect-[4/3] max-[360px]:w-full">
                  {create_element(next_image, {
                    alt       : product.alt,
                    className : "object-contain",
                    fill      : true,
                    sizes     : "220px",
                    src       : product.image,
                  })}
                </div>
                <div>
                  <span className="mb-[0.35rem] block text-[0.68rem] tracking-[0.12em] text-oxblood uppercase">{product.category_label}</span>
                  <h2 className="m-0 text-[clamp(1.5rem,2.5vw,2.4rem)] tracking-[-0.05em]">{product.name}</h2>
                  <dl className="my-4 flex gap-4 [&>div]:border-r [&>div]:border-hairline [&>div]:pr-4 [&>div:last-child]:border-0 [&_dt]:m-0 [&_dt]:text-[0.72rem] [&_dt]:text-ink-secondary [&_dd]:m-0 [&_dd]:text-[0.72rem]">
                    <div><dt>Warna</dt><dd>{order.color_label}</dd></div>
                    <div><dt>Ukuran</dt><dd>{order.size}</dd></div>
                    <div><dt>Jumlah</dt><dd>{order.quantity}</dd></div>
                  </dl>
                  {create_element(next_link, {
                    children  : "Lihat produk",
                    className : "whitespace-nowrap border-b border-current pb-[0.2rem] text-[0.74rem]",
                    href      : product_href,
                  })}
                </div>
                <strong className="whitespace-nowrap text-[1.15rem] max-[820px]:col-start-2 max-[360px]:self-start">{order.total}</strong>
              </div>

              <div className="grid grid-cols-[minmax(0,1fr)_minmax(15rem,0.65fr)] gap-6 border-t border-hairline pt-5 max-[820px]:grid-cols-1">
                <section>
                  <span className="text-[0.7rem] tracking-[0.08em] text-ink-secondary uppercase">Status pengiriman</span>
                  <ol className="mt-4 mb-0 list-none p-0">
                    {order.tracking.map((tracking_item, index) => (
                      <li className="relative flex min-h-9 items-center gap-3 text-[0.8rem]" key={tracking_item}>
                        <span
                          className={[
                            "size-[0.65rem] rounded-full border",
                            index === order.tracking.length - 1
                              ? "border-oxblood bg-oxblood"
                              : "border-hairline bg-stage",
                          ].join(" ")}
                          aria-hidden="true"
                        />
                        <strong>{tracking_item}</strong>
                      </li>
                    ))}
                  </ol>
                </section>
                <section>
                  <span className="text-[0.7rem] tracking-[0.08em] text-ink-secondary uppercase">Dikirim ke</span>
                  {primary_address ? (
                    <address className="mt-4 flex flex-col not-italic leading-normal [&>span]:text-[0.8rem] [&>span]:text-ink-secondary">
                      <strong>{primary_address.recipient}</strong>
                      <span>{primary_address.street}</span>
                      <span>{primary_address.postal_code}</span>
                    </address>
                  ) : <p>Alamat pengiriman belum tersedia.</p>}
                </section>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );

}
