import { useState } from "react";
import { Check, Clock, Copy, MessageCircle, Sparkles } from "lucide-react";
import { Layout } from "@/components/layout";
import { SEO } from "@/components/seo";
import {
  GGS_PROMO_BERLAKU_SAMPAI,
  GGS_PROMO_DISKON_PERSEN,
  GGS_PROMO_KODE,
  GGS_TREATMENTS,
  ggsRupiah,
  hargaPromoGgs,
  promoGgsAktif,
  waPromoGgsUrl,
} from "@/data/ggs-beauty-promo";

const LANGKAH = [
  { judul: "Pilih treatment", isi: "Tekan tombol pesan pada treatment yang kamu mau." },
  { judul: "Kirim pesan WhatsApp", isi: `Pesan sudah terisi otomatis lengkap dengan kode ${GGS_PROMO_KODE}. Tinggal kirim.` },
  { judul: "Datang dan nikmati", isi: "Tim Nempo mengatur jadwalmu di GGS Beauty. Bayar harga promo di tempat." },
];

export default function PromoGgsBeautyPage() {
  const aktif = promoGgsAktif(new Date());
  const [tersalin, setTersalin] = useState(false);

  const salinKode = () => {
    void navigator.clipboard?.writeText(GGS_PROMO_KODE).then(() => {
      setTersalin(true);
      window.setTimeout(() => setTersalin(false), 2000);
    });
  };

  return (
    <Layout>
      <SEO
        title="Promo Treatment GGS Beauty — Diskon 20% lewat Nempo.id"
        description={`Pesan treatment GGS Beauty lewat Nempo dan dapatkan diskon ${GGS_PROMO_DISKON_PERSEN}% dengan kode ${GGS_PROMO_KODE}. Berlaku sampai ${GGS_PROMO_BERLAKU_SAMPAI}.`}
        keywords="promo GGS Beauty, treatment kecantikan Garut, diskon facial, nail art, eyelash extension"
        path="/promo-ggs-beauty"
      />
      <main className="ggs-page">
        <section className="ggs-hero">
          <div className="ggs-hero-inner">
            <p className="ggs-eyebrow"><Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Nempo × GGS Beauty</p>
            <h1 className="ggs-title">
              Treatment GGS Beauty, <span className="ggs-title-gold">hemat {GGS_PROMO_DISKON_PERSEN}%</span> lewat Nempo
            </h1>
            <p className="ggs-lead">Pesan dari halaman ini atau sebutkan kode promo Nempo, lalu bayar harga promo di GGS Beauty.</p>

            <div className="ggs-ticket">
              <div className="min-w-0">
                <p className="ggs-ticket-label">Kode promo</p>
                <p className="ggs-ticket-code">{GGS_PROMO_KODE}</p>
              </div>
              <button type="button" onClick={salinKode} className="ggs-copy" aria-live="polite">
                {tersalin ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                {tersalin ? "Tersalin" : "Salin"}
              </button>
            </div>
            <p className="ggs-valid" data-aktif={aktif}>
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {aktif ? `Berlaku sampai ${GGS_PROMO_BERLAKU_SAMPAI}` : `Promo sudah berakhir pada ${GGS_PROMO_BERLAKU_SAMPAI}`}
            </p>
          </div>
        </section>

        <section className="ggs-section" aria-labelledby="ggs-treatments">
          <h2 id="ggs-treatments" className="ggs-h2">Pilih treatment</h2>
          <ul className="ggs-grid">
            {GGS_TREATMENTS.map((t) => {
              const promo = hargaPromoGgs(t.hargaNormal);
              return (
                <li key={t.id} className="ggs-card">
                  <span className="ggs-badge">-{GGS_PROMO_DISKON_PERSEN}%</span>
                  <h3 className="ggs-card-title">{t.nama}</h3>
                  <p className="ggs-card-text">{t.keterangan}</p>
                  <p className="ggs-card-time"><Clock className="h-3.5 w-3.5" aria-hidden="true" /> {t.durasi}</p>
                  <div className="ggs-price">
                    <span className="ggs-price-old"><span className="sr-only">Harga normal </span>{ggsRupiah(t.hargaNormal)}</span>
                    <span className="ggs-price-new"><span className="sr-only">Harga promo </span>{ggsRupiah(promo)}</span>
                  </div>
                  <p className="ggs-save">Hemat {ggsRupiah(t.hargaNormal - promo)}</p>
                  <button
                    type="button"
                    disabled={!aktif}
                    onClick={() => window.open(waPromoGgsUrl(t), "_blank", "noopener,noreferrer")}
                    className="ggs-order"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {aktif ? "Pesan lewat WhatsApp" : "Promo berakhir"}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="ggs-section" aria-labelledby="ggs-cara">
          <h2 id="ggs-cara" className="ggs-h2">Cara pakai promo</h2>
          <ol className="ggs-steps">
            {LANGKAH.map((l, i) => (
              <li key={l.judul} className="ggs-step">
                <span className="ggs-step-no" aria-hidden="true">{i + 1}</span>
                <div>
                  <p className="ggs-step-title">{l.judul}</p>
                  <p className="ggs-step-text">{l.isi}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </Layout>
  );
}
