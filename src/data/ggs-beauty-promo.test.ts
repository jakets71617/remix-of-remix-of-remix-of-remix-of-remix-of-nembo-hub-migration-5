import { describe, expect, it } from "vitest";
import { GGS_TREATMENTS, hargaPromoGgs, pesanPromoGgs, promoGgsAktif, waPromoGgsUrl } from "./ggs-beauty-promo";

describe("promo GGS Beauty", () => {
  it("memberi diskon 20% untuk semua treatment", () => {
    expect(hargaPromoGgs(150000)).toBe(120000);
    for (const t of GGS_TREATMENTS) expect(hargaPromoGgs(t.hargaNormal)).toBe(t.hargaNormal * 0.8);
  });

  it("berlaku sampai akhir 31 Desember 2026 WIB", () => {
    expect(promoGgsAktif(new Date("2026-12-31T16:59:59Z"))).toBe(true);
    expect(promoGgsAktif(new Date("2026-12-31T17:00:00Z"))).toBe(false);
  });

  it("mengirim pesanan ke WhatsApp Nempo dengan kode GGSXNEMPO", () => {
    const t = GGS_TREATMENTS[0]!;
    expect(waPromoGgsUrl(t).startsWith("https://wa.me/6285724981356?text=")).toBe(true);
    expect(pesanPromoGgs(t)).toContain("*Kode promo*\nGGSXNEMPO");
    expect(pesanPromoGgs(t)).toContain(`Nama: ${t.nama}`);
  });
});
