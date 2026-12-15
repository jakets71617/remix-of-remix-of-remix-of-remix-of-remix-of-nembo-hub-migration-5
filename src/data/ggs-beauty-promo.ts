import { susunPesanWa } from "@/lib/wa-message";
import { NEMPO_WA_URL } from "@/lib/contact";

/** Promo kerja sama Nempo × GGS Beauty. Browser-safe: tanpa database, pesanan lewat WhatsApp Nempo. */
export const GGS_PROMO_KODE = "GGSXNEMPO";
export const GGS_PROMO_DISKON_PERSEN = 20;
/** Hari terakhir promo (termasuk), dihitung dalam WIB. */
export const GGS_PROMO_HARI_TERAKHIR = 20261231;
export const GGS_PROMO_BERLAKU_SAMPAI = "31 Desember 2026";

export type GgsTreatment = { id: string; nama: string; keterangan: string; durasi: string; hargaNormal: number };

export const GGS_TREATMENTS: GgsTreatment[] = [
  { id: "facial-glow", nama: "Facial Glow", keterangan: "Pembersihan wajah, pijat ringan, dan masker supaya kulit tampak segar.", durasi: "60 menit", hargaNormal: 150000 },
  { id: "nail-art-gel", nama: "Nail Art Gel", keterangan: "Kuteks gel tahan lama dengan desain pilihanmu.", durasi: "75 menit", hargaNormal: 120000 },
  { id: "eyelash-extension", nama: "Eyelash Extension", keterangan: "Bulu mata lentik natural, tanpa repot maskara.", durasi: "90 menit", hargaNormal: 200000 },
  { id: "lash-lift", nama: "Lash Lift & Tint", keterangan: "Bulu mata asli dilentikkan dan diberi warna.", durasi: "60 menit", hargaNormal: 130000 },
  { id: "hair-spa", nama: "Hair Spa Creambath", keterangan: "Perawatan rambut dan pijat kepala yang menenangkan.", durasi: "60 menit", hargaNormal: 100000 },
  { id: "mani-pedi", nama: "Manicure Pedicure", keterangan: "Perawatan kuku tangan dan kaki sampai rapi dan bersih.", durasi: "75 menit", hargaNormal: 90000 },
];

export const ggsRupiah = (n: number) => `Rp${n.toLocaleString("id-ID")}`;

export function hargaPromoGgs(hargaNormal: number): number {
  return Math.round((hargaNormal * (100 - GGS_PROMO_DISKON_PERSEN)) / 100);
}

/** Promo berlaku sampai akhir hari terakhir menurut WIB, supaya server dan browser sepakat. */
export function promoGgsAktif(now: Date): boolean {
  const wib = new Date(now.getTime() + 7 * 60 * 60 * 1000);
  const tanggal = wib.getUTCFullYear() * 10000 + (wib.getUTCMonth() + 1) * 100 + wib.getUTCDate();
  return tanggal <= GGS_PROMO_HARI_TERAKHIR;
}

export function pesanPromoGgs(t: GgsTreatment): string {
  return susunPesanWa({
    judul: "Pesan Treatment GGS Beauty",
    salam: "Halo Nempo, saya ingin pesan treatment GGS Beauty dengan promo Nempo.",
    bagian: [
      {
        judul: "Treatment",
        baris: [
          `Nama: ${t.nama}`,
          `Harga normal: ${ggsRupiah(t.hargaNormal)}`,
          `Harga promo: ${ggsRupiah(hargaPromoGgs(t.hargaNormal))} (diskon ${GGS_PROMO_DISKON_PERSEN}%)`,
        ],
      },
      { judul: "Kode promo", baris: [GGS_PROMO_KODE] },
    ],
    penutup: "Mohon info jadwal yang tersedia. Terima kasih.",
  });
}

export function waPromoGgsUrl(t: GgsTreatment): string {
  return `${NEMPO_WA_URL}?text=${encodeURIComponent(pesanPromoGgs(t))}`;
}
