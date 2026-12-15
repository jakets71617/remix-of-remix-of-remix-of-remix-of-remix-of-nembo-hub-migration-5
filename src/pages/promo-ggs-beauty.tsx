import { useState } from "react";
import { Check, Clock, Copy, MessageCircle, Sparkles } from "lucide-react";
import { Layout } from "@/components/layout";
import { SEO } from "@/components/seo";
import {
  GGS_KATEGORI,
  GGS_PROMO_BERLAKU_SAMPAI,
  GGS_PROMO_DISKON_PERSEN,
  GGS_PROMO_KODE,
  GGS_PROMO_PERIODE,
  GGS_PROMO_SYARAT,
  hargaNormalGgs,
  hargaPromoGgsTeks,
  promoGgsAktif,
  waPromoGgsUrl,
} from "@/data/ggs-beauty-promo";

const LANGKAH = [
  { judul: "Pilih treatment", isi: "Tekan tombol pesan pada treatment yang kamu mau." },
  { judul: "Kirim pesan WhatsApp", isi: `Pesan sudah terisi otomatis lengkap dengan kode ${GGS_PROMO_KODE}. Tinggal kirim.` },
  { judul: "Datang dan nikmati", isi: "Tim Nempo mengatur jadwalmu di GGS Beauty. Promo wajib reservasi dan bayar penuh di muka." },
];

export default function PromoGgsBeautyPage() {
  const aktif = promoGgsAktif(new Date());
  const [tersalin, setTersalin] = useState(false);
  const [tab, setTab] = useState(GGS_KATEGORI[0]?.id ?? "");
  const kategori = GGS_KATEGORI.find((k) => k.id === tab) ?? GGS_KATEGORI[0];

  const salinKode = () => {
    void navigator.clipboard?.writeText(GGS_PROMO_KODE).then(() => {
      setTersalin(true);
      window.setTimeout(() => setTersalin(false), 2000);
    });
  };

  return (
    <Layout>
      <SEO
        title="Promo Nataru GGS Beauty — Diskon 30% lewat Nempo.id"
        description={`Pesan treatment GGS Beauty lewat Nempo dan dapatkan diskon ${GGS_PROMO_DISKON_PERSEN}% untuk treatment tertentu dengan kode ${GGS_PROMO_KODE}. Berlaku sampai ${GGS_PROMO_BERLAKU_SAMPAI}.`}
        keywords="promo GGS Beauty, promo Nataru, salon Garut, nail art, creambath, massage, barber"
        path="/promo-ggs-beauty"
      />
      <main className="ggs-page">
        <section className="ggs-hero">
          <div className="ggs-hero-inner">
            <p className="ggs-eyebrow"><Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Nempo × GGS Beauty</p>
            <h1 className="ggs-title">
              Promo Nataru GGS Beauty, <span className="ggs-title-gold">hemat {GGS_PROMO_DISKON_PERSEN}%</span> lewat Nempo
            </h1>
            <p className="ggs-lead">Promo Natal &amp; Tahun Baru {GGS_PROMO_PERIODE} untuk treatment tertentu. Pesan dari halaman ini atau sebutkan kode promo Nempo.</p>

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
            <ul className="ggs-terms">
              {GGS_PROMO_SYARAT.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
        </section>

        <section className="ggs-section" aria-labelledby="ggs-treatments">
          <h2 id="ggs-treatments" className="ggs-h2">Pilih treatment</h2>
          <div className="ggs-tabs" role="tablist" aria-label="Kategori treatment">
            {GGS_KATEGORI.map((k) => (
              <button key={k.id} type="button" role="tab" id={`ggs-tab-${k.id}`} aria-selected={k.id === kategori?.id} onClick={() => setTab(k.id)} className="ggs-tab">
                {k.label}
              </button>
            ))}
          </div>
          <div role="tabpanel" aria-labelledby={`ggs-tab-${kategori?.id ?? ""}`}>
            {kategori?.kelompok.map((kel) => (
              <div key={kel.judul} className="ggs-group">
                <h3 className="ggs-group-title">{kel.judul}</h3>
                <ul>
                  {kel.items.map((t) => {
                    const promo = hargaPromoGgsTeks(t);
                    return (
                      <li key={t.nama} className="ggs-row">
                        <div className="min-w-0">
                          <p className="ggs-row-name">{t.nama}</p>
                          {t.ket && <p className="ggs-row-note">{t.ket}</p>}
                        </div>
                        <div className="ggs-row-price">
                          {promo ? (
                            <>
                              <span className="ggs-price-old"><span className="sr-only">Harga normal </span>{hargaNormalGgs(t)}</span>
                              <span className="ggs-price-new"><span className="sr-only">Harga promo </span>{promo}</span>
                            </>
                          ) : (
                            <>
                              <span className="ggs-row-nopromo">Tidak termasuk promo</span>
                              <span className="ggs-price-normal">{hargaNormalGgs(t)}</span>
                            </>
                          )}
                        </div>
                        <button
                          type="button"
                          disabled={!aktif}
                          onClick={() => window.open(waPromoGgsUrl(t, kel.judul), "_blank", "noopener,noreferrer")}
                          className="ggs-order"
                          aria-label={`Pesan ${t.nama} (${kel.judul}) lewat WhatsApp`}
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          Pesan
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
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
