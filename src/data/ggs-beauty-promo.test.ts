import { describe, expect, it } from "vitest";
import {
  GGS_KATEGORI,
  hargaNormalGgs,
  hargaPromoGgs,
  hargaPromoGgsTeks,
  pesanBookGgs,
  pesanPromoGgs,
  promoGgsAktif,
  studioKategoriGgs,
  waBookGgsUrl,
  waPromoGgsUrl,
} from "./ggs-beauty-promo";

const cari = (kategori: string, nama: string) => {
  for (const k of GGS_KATEGORI.find((x) => x.id === kategori)?.kelompok ?? []) {
    const t = k.items.find((i) => i.nama === nama);
    if (t) return { t, kelompok: k.judul };
  }
  throw new Error(`${nama} tidak ada`);
};

describe("promo GGS Beauty", () => {
  it("memberi harga promo 30% seperti daftar harga GGS", () => {
    expect(hargaPromoGgs(50000)).toBe(35000);
    expect(hargaPromoGgs(25000)).toBe(17500);
    expect(hargaPromoGgsTeks(cari("body", "Waxing kaki").t)).toBe("Rp91.000");
    expect(hargaPromoGgsTeks(cari("nail", "Press On Nail").t)).toBe("Rp35.000 – Rp70.000");
    expect(hargaPromoGgsTeks(cari("massage", "Pijat urut tradisional khusus pria").t)).toBe("Mulai Rp70.000");
  });

  it("membiarkan treatment yang tidak diskon di harga normal", () => {
    const motif = cari("nail", "Motif").t;
    expect(hargaPromoGgsTeks(motif)).toBeNull();
    expect(hargaNormalGgs(motif)).toBe("Rp5.000 – Rp10.000");
    const hair = GGS_KATEGORI.find((x) => x.id === "hair")?.kelompok.flatMap((k) => k.items) ?? [];
    expect(hair).toHaveLength(15);
    expect(hair.every((t) => !t.promo)).toBe(true);
    expect(hargaPromoGgsTeks(cari("paket-anak", "Potong rambut").t)).toBeNull();
    expect(hargaPromoGgsTeks(cari("barber", "Paket G (Ganteng)").t)).toBeNull();
  });

  it("berlaku sampai akhir 31 Desember 2026 WIB", () => {
    expect(promoGgsAktif(new Date("2026-12-31T16:59:59Z"))).toBe(true);
    expect(promoGgsAktif(new Date("2026-12-31T17:00:00Z"))).toBe(false);
  });

  const form = { nama: "Sinta", tanggal: "2026-12-20", jam: "14:00", catatan: "Datang berdua" };

  it("mengirim pesanan treatment salon ke nomor GGS Beauty dengan kode GGSXNEMPO", () => {
    const { t, kelompok } = cari("body", "Waxing kaki");
    expect(studioKategoriGgs("body")).toBe("beauty");
    expect(waPromoGgsUrl(t, kelompok, "beauty", form).startsWith("https://wa.me/6282342777723?text=")).toBe(true);
    const pesan = pesanPromoGgs(t, kelompok, "beauty", form);
    expect(pesan).toContain("*Kode promo*\nGGSXNEMPO");
    expect(pesan).toContain("Nama: Sinta");
    expect(pesan).toContain("Tanggal: 20 Desember 2026");
    expect(pesan).toContain("Jam: 14:00");
    expect(pesan).toContain("Nama: Waxing kaki");
    expect(pesan).toContain("Harga promo: Rp91.000 (diskon 30%)");
  });

  it("mengirim pesanan barber ke nomor GGS Barber dengan kode GGSXNEMPO", () => {
    const { t, kelompok } = cari("barber", "Perming");
    expect(studioKategoriGgs("barber")).toBe("barber");
    const url = waPromoGgsUrl(t, kelompok, "barber", form);
    expect(url.startsWith("https://wa.me/6281333359200?text=")).toBe(true);
    expect(decodeURIComponent(url)).toContain("GGSXNEMPO");
  });

  it("menyertakan kode promo di pesan Book Now ke studio yang dipilih", () => {
    expect(pesanBookGgs("barber", { ...form, treatment: "Potong rambut" })).toContain("GGSXNEMPO");
    expect(waBookGgsUrl("barber", form).startsWith("https://wa.me/6281333359200?text=")).toBe(true);
    expect(waBookGgsUrl("beauty", form).startsWith("https://wa.me/6282342777723?text=")).toBe(true);
  });
});
