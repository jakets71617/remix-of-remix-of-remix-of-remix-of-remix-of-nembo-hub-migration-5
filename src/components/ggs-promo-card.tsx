import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "@/lib/wouter";
import {
  GGS_PROMO_BERLAKU_SAMPAI,
  GGS_PROMO_DISKON_PERSEN,
  GGS_PROMO_KODE,
  promoGgsAktif,
} from "@/data/ggs-beauty-promo";

/** Kartu promo GGS Beauty di beranda; hilang sendiri setelah promo berakhir. */
export function GgsPromoCard() {
  if (!promoGgsAktif(new Date())) return null;
  return (
    <Link href="/promo-ggs-beauty" className="ggs-home-card" aria-label={`Promo GGS Beauty diskon ${GGS_PROMO_DISKON_PERSEN}%, lihat daftar treatment`}>
      <span className="ggs-home-badge">
        <strong>{GGS_PROMO_DISKON_PERSEN}%</strong>
        <small>OFF</small>
      </span>
      <span className="ggs-home-body">
        <span className="ggs-home-eyebrow"><Sparkles className="h-3 w-3" aria-hidden="true" /> Nempo × GGS Beauty</span>
        <span className="ggs-home-title">Promo treatment Natal &amp; Tahun Baru</span>
        <span className="ggs-home-meta">Kode <b>{GGS_PROMO_KODE}</b> · s.d. {GGS_PROMO_BERLAKU_SAMPAI}</span>
      </span>
      <span className="ggs-home-go" aria-hidden="true"><ArrowRight className="h-4 w-4" /></span>
    </Link>
  );
}
