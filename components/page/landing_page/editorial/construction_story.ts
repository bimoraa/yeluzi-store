import { __varsity_product_uuid } from "@/components/product/product_catalog";

export type story_chapter_id = "lead" | "orange" | "teal";

export type story_chapter = {
  alt       : string;
  date?     : string;
  eyebrow   : string;
  id        : story_chapter_id;
  image     : string;
  title     : string;
};

export type editorial_product = {
  alt          : string;
  badge?       : string;
  category     : string;
  id           : string;
  image        : string;
  name         : string;
  price        : string;
  unoptimized? : boolean;
  uuid?        : string;
};

export type editorial_product_set = {
  bottom : editorial_product;
  id     : string;
  top    : editorial_product;
};

export type trend_story = {
  alt   : string;
  id    : string;
  image : string;
  title : string;
};

export const __story_chapters: readonly story_chapter[] = [
  {
    alt     : "Keluarga Indonesia mengenakan pakaian Yeluzi sebelum beraktivitas bersama",
    date    : "04 NOV 2026",
    eyebrow : "Baru hadir",
    id      : "lead",
    image   : "/assets/campaigns/family_weekly/lead.avif",
    title   : "Buat hari yang terus berjalan.",
  },
  {
    alt     : "Ibu dan anak berjalan bersama dengan pakaian bernuansa merah anggur",
    eyebrow : "Warna berani",
    id      : "orange",
    image   : "/assets/campaigns/family_weekly/color_story.avif",
    title   : "Warna yang bikin hari terasa hidup.",
  },
  {
    alt     : "Ayah dan anak memilih pakaian bersama dari lemari keluarga",
    eyebrow : "Potongan santai",
    id      : "teal",
    image   : "/assets/campaigns/family_weekly/relaxed_story.avif",
    title   : "Santai dipakai, tetap terlihat rapi.",
  },
] as const;

export const __brand_ambassadors = [
  "Lorem",
  "Ipsum",
  "Dolor",
  "Sir",
  "Amet",
] as const;

export const __editorial_product_sets: readonly editorial_product_set[] = [
  {
    bottom : {
      alt      : "Celana kargo santai Yeluzi warna arang",
      badge    : "Baru",
      category : "Bawahan",
      id       : "relaxed-cargo",
      image    : "/assets/products/bottoms/relaxed_cargo.png",
      name     : "Kargo Santai",
      price    : "Rp689.000",
    },
    id     : "oxblood-uniform",
    top    : {
      alt      : "Jaket varsity Yeluzi warna gading dengan lengan merah anggur",
      badge    : "Baru",
      category : "Jaket",
      id       : "varsity-oxblood",
      image    : "/assets/products/varsity_jacket/oxblood.png",
      name     : "Varsity Merah Anggur",
      price    : "Rp1.349.000",
      uuid     : __varsity_product_uuid,
    },
  },
  {
    bottom : {
      alt         : "Celana plisket santai Yeluzi warna gading",
      category    : "Bawahan",
      id          : "relaxed-pleated",
      image       : "/assets/products/bottoms/relaxed_pleated_trousers.webp",
      name        : "Celana Plisket Santai",
      price       : "Rp729.000",
      unoptimized : true,
    },
    id     : "black-uniform",
    top    : {
      alt      : "Jaket varsity Yeluzi serba hitam",
      category : "Jaket",
      id       : "varsity-black",
      image    : "/assets/products/varsity_jacket/black.png",
      name     : "Varsity Hitam",
      price    : "Rp1.349.000",
      uuid     : __varsity_product_uuid,
    },
  },
  {
    bottom : {
      alt         : "Celana trek Yeluzi biru tua dengan garis gading",
      badge       : "Favorit",
      category    : "Bawahan",
      id          : "navy-track",
      image       : "/assets/products/bottoms/navy_track_trousers.webp",
      name        : "Celana Trek Biru Tua",
      price       : "Rp649.000",
      unoptimized : true,
    },
    id     : "navy-uniform",
    top    : {
      alt      : "Jaket varsity Yeluzi warna gading dengan lengan biru tua",
      badge    : "Favorit",
      category : "Jaket",
      id       : "varsity-navy",
      image    : "/assets/products/varsity_jacket/navy.png",
      name     : "Varsity Biru Tua",
      price    : "Rp1.349.000",
      uuid     : __varsity_product_uuid,
    },
  },
  {
    bottom : {
      alt         : "Celana kerja Yeluzi warna zaitun lembut",
      category    : "Bawahan",
      id          : "olive-carpenter",
      image       : "/assets/products/bottoms/olive_carpenter_trousers.webp",
      name        : "Celana Kerja Zaitun",
      price       : "Rp749.000",
      unoptimized : true,
    },
    id     : "daily-uniform",
    top    : {
      alt      : "Kaus tebal Yeluzi warna gading",
      category : "Atasan",
      id       : "heavyweight-tee",
      image    : "/assets/products/tops/heavyweight_tee.png",
      name     : "Kaus Tebal",
      price    : "Rp429.000",
    },
  },
] as const;

export const __trend_stories: readonly trend_story[] = [
  {
    alt   : "Keluarga bersiap menjalani rutinitas harian bersama",
    id    : "daily",
    image : "/assets/campaigns/family_everyday/daily_routine.webp",
    title : "Pakaian harian dengan karakter sendiri",
  },
  {
    alt   : "Tiga generasi keluarga mengenakan koleksi Yeluzi",
    id    : "street",
    image : "/assets/campaigns/family_everyday/three_generations.webp",
    title : "Lapisan santai untuk hari yang padat",
  },
  {
    alt   : "Keluarga pulang bersama mengenakan pakaian Yeluzi",
    id    : "capsule",
    image : "/assets/campaigns/family_everyday/closing_family.webp",
    title : "Tiga pilihan, lebih banyak cara pakai",
  },
] as const;
