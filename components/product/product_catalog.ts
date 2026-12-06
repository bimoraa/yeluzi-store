export type product_variant_id = "black" | "navy" | "oxblood";

export type catalog_category = "bottoms" | "outerwear" | "tops";

export type product_gallery_item = {
  alt    : string;
  height : number;
  id     : string;
  image  : string;
  width  : number;
};

export type product_shipping_icon =
  | "box"
  | "calendar"
  | "delivery"
  | "tag";

export type product_shipping_item = {
  icon  : product_shipping_icon;
  id    : string;
  label : string;
  value : string;
};

export type product_review = {
  author    : string;
  body      : string;
  date      : string;
  id        : string;
  image_ids : readonly string[];
  initials  : string;
  rating    : number;
};

export type product_detail = {
  default_color       : product_variant_id;
  default_size        : string;
  description         : string;
  gallery             : readonly product_gallery_item[];
  rating_average      : number;
  rating_count        : number;
  related_product_ids : readonly string[];
  reviews             : readonly product_review[];
  shipping            : readonly product_shipping_item[];
  sizes               : readonly string[];
};

export type product_variant = {
  alt   : string;
  color : string;
  id    : product_variant_id;
  image : string;
  label : string;
};

export type catalog_product = {
  alt            : string;
  category       : catalog_category;
  category_label : string;
  detail?        : product_detail;
  id             : string;
  image          : string;
  is_new         : boolean;
  is_sale        : boolean;
  name           : string;
  price          : string;
  uuid?          : string;
};

export type detailed_catalog_product = catalog_product & {
  detail : product_detail;
  uuid   : string;
};

export const __varsity_product_uuid = "75ccdb7c-d6b7-4b08-97d9-6d765b1db9f4";

export const __product_variants: readonly product_variant[] = [
  {
    alt   : "Jaket varsity Yeluzi warna gading dan merah anggur di gantungan kayu",
    color : "#711b29",
    id    : "oxblood",
    image : "/assets/products/varsity_jacket/oxblood.png",
    label : "Merah anggur",
  },
  {
    alt   : "Jaket varsity Yeluzi warna hitam grafit di gantungan kayu",
    color : "#171216",
    id    : "black",
    image : "/assets/products/varsity_jacket/black.png",
    label : "Grafit",
  },
  {
    alt   : "Jaket varsity Yeluzi warna gading dan biru tua di gantungan kayu",
    color : "#304357",
    id    : "navy",
    image : "/assets/products/varsity_jacket/navy.png",
    label : "Biru tua",
  },
] as const;

export const __catalog_products: readonly catalog_product[] = [
  {
    alt            : "Jaket varsity Yeluzi warna gading dan merah anggur",
    category       : "outerwear",
    category_label : "Luaran",
    detail         : {
      default_color       : "oxblood",
      default_size        : "S",
      description         : "Jaket varsity berpotongan longgar dari wol tebal dengan lengan kulit Nappa yang lentur. Lapisan satin membuatnya nyaman dipakai di atas kaus atau rajut, sementara kerah, manset, dan kelim rib menjaga bentuknya tetap santai.",
      gallery             : [
        {
          alt    : "Model duduk mengenakan jaket varsity Yeluzi warna gading dan merah anggur",
          height : 1537,
          id     : "hero",
          image  : "/assets/products/varsity_jacket/details/hero.webp",
          width  : 1023,
        },
        {
          alt    : "Tampak depan jaket varsity Yeluzi pada model",
          height : 1537,
          id     : "front",
          image  : "/assets/products/varsity_jacket/details/front.webp",
          width  : 1023,
        },
        {
          alt    : "Tampak belakang jaket varsity Yeluzi pada model",
          height : 1537,
          id     : "back",
          image  : "/assets/products/varsity_jacket/details/back.webp",
          width  : 1023,
        },
        {
          alt    : "Detail dekat wol, kulit, dan kerah rib jaket varsity Yeluzi",
          height : 1023,
          id     : "closeup",
          image  : "/assets/products/varsity_jacket/details/closeup.webp",
          width  : 1537,
        },
      ],
      rating_average      : 4.9,
      rating_count        : 41,
      related_product_ids : ["heavyweight-tee", "relaxed-cargo"],
      reviews             : [
        {
          author    : "Maya Hartono",
          body      : "Wolnya terasa tebal tanpa membuat jaket kaku. Lengannya makin lentur setelah dua kali dipakai, dan ukuran S jatuh pas di pinggul.",
          date      : "24 Juli 2026",
          id        : "maya-hartono",
          image_ids : ["front", "closeup"],
          initials  : "MH",
          rating    : 5,
        },
        {
          author    : "Adrian Lim",
          body      : "Saya memilih satu ukuran lebih kecil agar terlihat lebih rapi. Lapisannya mudah dipakai di atas sweater, dan kulit merah anggurnya terlihat lebih bagus di bawah cahaya alami.",
          date      : "18 Juli 2026",
          id        : "adrian-lim",
          image_ids : ["hero"],
          initials  : "AL",
          rating    : 5,
        },
        {
          author    : "Nadia Putri",
          body      : "Detail rib dan jahitan sakunya rapi sekali. Jaket datang dengan kemasan yang tertata dan bentuknya langsung bagus saat dikeluarkan.",
          date      : "9 Juli 2026",
          id        : "nadia-putri",
          image_ids : ["back", "closeup"],
          initials  : "NP",
          rating    : 5,
        },
      ],
      shipping            : [
        {
          icon  : "tag",
          id    : "delivery",
          label : "Gratis pengiriman",
          value : "Ke seluruh Indonesia untuk pesanan di atas Rp750.000",
        },
        {
          icon  : "box",
          id    : "package",
          label : "Kemasan",
          value : "Kotak daur ulang dan tas pelindung pakaian",
        },
        {
          icon  : "calendar",
          id    : "dispatch",
          label : "Pengiriman",
          value : "Dikirim dari studio dalam 1–2 hari kerja",
        },
        {
          icon  : "delivery",
          id    : "arrival",
          label : "Perkiraan tiba",
          value : "3–6 hari kerja setelah dikirim",
        },
      ],
      sizes               : ["XS", "S", "M", "L", "XL"],
    },
    id             : "varsity-jacket",
    image          : "/assets/products/varsity_jacket/oxblood.png",
    is_new         : true,
    is_sale        : false,
    name           : "Jaket Varsity",
    price          : "Rp1.249.000",
    uuid           : __varsity_product_uuid,
  },
  {
    alt            : "Kaus tebal Yeluzi warna gading",
    category       : "tops",
    category_label : "Atasan",
    id             : "heavyweight-tee",
    image          : "/assets/products/tops/heavyweight_tee.png",
    is_new         : true,
    is_sale        : false,
    name           : "Kaus Tebal",
    price          : "Rp399.000",
  },
  {
    alt            : "Celana kargo santai Yeluzi warna arang",
    category       : "bottoms",
    category_label : "Bawahan",
    id             : "relaxed-cargo",
    image          : "/assets/products/bottoms/relaxed_cargo.png",
    is_new         : false,
    is_sale        : true,
    name           : "Kargo Santai",
    price          : "Rp699.000",
  },
] as const;

/**
 * @description Finds a detailed catalog product by its stable UUID.
 * @param uuid The product UUID from the route.
 * @returns The matching detailed product, or undefined when no product matches.
 */
export function __find_catalog_product_by_uuid(
  uuid: string,
): detailed_catalog_product | undefined {

  return __catalog_products.find(
    (product): product is detailed_catalog_product =>
      product.uuid === uuid && product.detail !== undefined,
  );

}

/**
 * @description Lists stable route parameters for detailed catalog products.
 * @returns Route parameters for every product with a detail page.
 */
export function __catalog_product_route_params() {

  return __catalog_products.flatMap((product) =>
    product.uuid && product.detail ? [{ uuid: product.uuid }] : []);

}
