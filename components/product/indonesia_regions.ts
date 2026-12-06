export type indonesia_province = {
  code : string;
  name : string;
};

export type indonesia_regency = {
  code          : string;
  name          : string;
  province_code : string;
};

export const __indonesia_provinces: readonly indonesia_province[] = [
  { code : "31", name : "DKI Jakarta" },
  { code : "32", name : "Jawa Barat" },
  { code : "33", name : "Jawa Tengah" },
  { code : "34", name : "DI Yogyakarta" },
  { code : "35", name : "Jawa Timur" },
  { code : "36", name : "Banten" },
  { code : "51", name : "Bali" },
];

export const __indonesia_regencies: readonly indonesia_regency[] = [
  { code : "3171", name : "Jakarta Selatan", province_code : "31" },
  { code : "3172", name : "Jakarta Timur", province_code : "31" },
  { code : "3173", name : "Jakarta Pusat", province_code : "31" },
  { code : "3174", name : "Jakarta Barat", province_code : "31" },
  { code : "3175", name : "Jakarta Utara", province_code : "31" },
  { code : "3273", name : "Kota Bandung", province_code : "32" },
  { code : "3204", name : "Kabupaten Bandung", province_code : "32" },
  { code : "3271", name : "Kota Bogor", province_code : "32" },
  { code : "3275", name : "Kota Bekasi", province_code : "32" },
  { code : "3276", name : "Kota Depok", province_code : "32" },
  { code : "3374", name : "Kota Semarang", province_code : "33" },
  { code : "3372", name : "Kota Surakarta", province_code : "33" },
  { code : "3471", name : "Kota Yogyakarta", province_code : "34" },
  { code : "3404", name : "Kabupaten Sleman", province_code : "34" },
  { code : "3578", name : "Kota Surabaya", province_code : "35" },
  { code : "3573", name : "Kota Malang", province_code : "35" },
  { code : "3671", name : "Kota Tangerang", province_code : "36" },
  { code : "3674", name : "Kota Tangerang Selatan", province_code : "36" },
  { code : "5171", name : "Kota Denpasar", province_code : "51" },
  { code : "5103", name : "Kabupaten Badung", province_code : "51" },
];
