"use client";

import next_image                         from "next/image";
import next_link                          from "next/link";
import { createElement as create_element } from "react";

import { __catalog_products } from "@/components/product/product_catalog";
import { __use_profile }      from "@/components/page/profile_page/profile_state";

/**
 * @description Renders the customer account overview from shared session state.
 * @returns Recent order, primary address, and saved-product summaries.
 */
export function __profile_overview() {

  const {
    addresses,
    orders,
    saved_product_ids,
  } = __use_profile();
  const latest_order         = orders[0];
  const latest_order_product = __catalog_products.find(
    (product) => product.id === latest_order?.product_id,
  );
  const primary_address      = addresses.find((address) => address.is_primary)
    ?? addresses[0];
  const saved_products       = __catalog_products.filter((product) =>
    saved_product_ids.includes(product.id));

  return (
    <div className="profile_panel profile_overview">
      <header className="profile_panel_header">
        <div>
          <h2>Selamat datang kembali.</h2>
        </div>
        <p>Pesanan, alamat, dan pilihanmu tersedia dalam satu tempat.</p>
      </header>

      <div className="profile_overview_grid">
        <section className="profile_overview_card is_order">
          <div className="profile_card_heading">
            <div>
              <h3>{latest_order?.status ?? "Belum ada pesanan"}</h3>
            </div>
            {create_element(next_link, {
              children  : "Lihat pesanan",
              href      : "/profile/orders",
            })}
          </div>

          {latest_order && latest_order_product ? (
            <div className="profile_order_preview">
              <div className="profile_order_preview_image">
                {create_element(next_image, {
                  alt   : latest_order_product.alt,
                  fill  : true,
                  sizes : "180px",
                  src   : latest_order_product.image,
                })}
              </div>
              <div>
                <strong>{latest_order_product.name}</strong>
                <span>{latest_order.id}</span>
                <span>{latest_order.date}</span>
                <b>{latest_order.total}</b>
              </div>
            </div>
          ) : (
            <p className="profile_empty_copy">Pesanan pertamamu akan muncul di sini.</p>
          )}
        </section>

        <section className="profile_overview_card is_address">
          <div className="profile_card_heading">
            <div>
              <h3>{primary_address?.label ?? "Belum ada alamat"}</h3>
            </div>
            {create_element(next_link, {
              children : "Kelola alamat",
              href     : "/profile/addresses",
            })}
          </div>
          {primary_address ? (
            <address>
              <strong>{primary_address.recipient}</strong>
              <span>{primary_address.street}</span>
              <span>{primary_address.postal_code}</span>
              <span>{primary_address.phone}</span>
            </address>
          ) : (
            <p className="profile_empty_copy">Tambahkan alamat untuk mempercepat checkout.</p>
          )}
        </section>
      </div>

      <section className="profile_saved_preview">
        <div className="profile_card_heading">
          <div>
            <h3>Produk tersimpan</h3>
          </div>
          {create_element(next_link, {
            children : "Lihat semua",
            href     : "/profile/saved",
          })}
        </div>

        {saved_products.length ? (
          <div className="profile_saved_preview_grid">
            {saved_products.map((product) => {
              const href = product.uuid
                ? `/products/${product.uuid}`
                : "/#produk";

              return (
                <article key={product.id}>
                  {create_element(next_link, {
                    children : (
                      <>
                        <div className="profile_saved_preview_image">
                          {create_element(next_image, {
                            alt   : product.alt,
                            fill  : true,
                            sizes : "(max-width: 820px) 45vw, 280px",
                            src   : product.image,
                          })}
                        </div>
                        <div>
                          <strong>{product.name}</strong>
                          <span>{product.price}</span>
                        </div>
                      </>
                    ),
                    href,
                  })}
                </article>
              );
            })}
          </div>
        ) : (
          <p className="profile_empty_copy">Belum ada produk tersimpan.</p>
        )}
      </section>
    </div>
  );

}
