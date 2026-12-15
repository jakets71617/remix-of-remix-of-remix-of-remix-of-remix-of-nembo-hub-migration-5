import { useState, type FormEvent } from "react";
import { MessageCircle, Plus, X } from "lucide-react";
import { Layout } from "@/components/layout";
import { SEO } from "@/components/seo";
import { Link } from "@/lib/wouter";
import { hapusPesananGgs, usePesananGgs } from "@/hooks/use-ggs-cart";
import {
  GGS_PROMO_BERLAKU_SAMPAI,
  GGS_PROMO_KODE,
  GGS_STUDIO,
  hargaNormalGgs,
  hargaPromoGgsTeks,
  itemPesananGgs,
  promoGgsAktif,
  waKeranjangGgsUrl,
  type GgsItemPesanan,
  type GgsStudioId,
} from "@/data/ggs-beauty-promo";

export default function PesananPage() {
  const aktif = promoGgsAktif(new Date());
  const items = usePesananGgs().map(itemPesananGgs).filter((x): x is GgsItemPesanan => x !== null);
  const [nama, setNama] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [jam, setJam] = useState("");
  const [catatan, setCatatan] = useState("");
  const [terkirim, setTerkirim] = useState<string | null>(null);
  const perStudio = GGS_STUDIO.map((studio) => ({ studio, items: items.filter((i) => i.studio === studio.id) })).filter((g) => g.items.length > 0);

  // Tidak ada yang disimpan: formulir langsung membuka WhatsApp studio dari klik ini.
  const kirim = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const tombol = (e.nativeEvent as SubmitEvent).submitter;
    const studioId = (tombol instanceof HTMLButtonElement ? tombol.value : perStudio[0]?.studio.id) as GgsStudioId | undefined;
    const grup = perStudio.find((g) => g.studio.id === studioId);
    if (!grup) return;
    window.open(waKeranjangGgsUrl(grup.studio.id, grup.items, { nama, tanggal, jam, catatan }), "_blank", "noopener,noreferrer");
    hapusPesananGgs(grup.items.map((i) => i.kunci));
    setTerkirim(grup.studio.nama);
  };

  return (
    <Layout>
      <SEO
        title="Pesanan — Nempo.id"
        description="Lihat treatment yang kamu pilih, isi formulir reservasi, lalu kirim pesanan ke WhatsApp dengan kode promo Nempo."
        path="/pesanan"
      />
      <main className="ggs-page">
        <div className="pesanan-wrap">
          <header>
            <h1 className="pesanan-title">Pesanan</h1>
            <p className="pesanan-sub">Treatment yang kamu pilih terkumpul di sini. Isi formulir, lalu kirim ke WhatsApp studio.</p>
          </header>

          {terkirim && (
            <p className="pesanan-card pesanan-sent" role="status">
              Pesanan GGS {terkirim} sudah dibuka di WhatsApp. Tekan kirim di WhatsApp supaya sampai ke studio.
            </p>
          )}

          {perStudio.length === 0 ? (
            <div className="pesanan-card pesanan-empty">
              <p className="pesanan-empty-title">Belum ada pesanan</p>
              <p className="pesanan-sub">
                {aktif ? "Pilih treatment dari promo GGS Beauty dan Barber, nanti muncul di sini." : `Promo GGS sudah berakhir pada ${GGS_PROMO_BERLAKU_SAMPAI}.`}
              </p>
              {aktif && <Link href="/promo-ggs-beauty" className="pesanan-link">Pilih treatment</Link>}
            </div>
          ) : (
            <form onSubmit={kirim} className="ggs-form">
              {perStudio.map(({ studio, items: daftar }) => (
                <section key={studio.id} className="ggs-group" aria-label={`Pesanan GGS ${studio.nama}`}>
                  <h2 className="ggs-group-title">GGS {studio.nama} · {studio.untuk}</h2>
                  <ul>
                    {daftar.map((it) => (
                      <li key={it.kunci} className="ggs-row pesanan-row">
                        <div className="min-w-0">
                          <p className="ggs-row-name">{it.t.nama}</p>
                          <p className="ggs-row-note">{it.kelompok}</p>
                        </div>
                        <div className="ggs-row-price">
                          {hargaPromoGgsTeks(it.t) ? (
                            <>
                              <span className="ggs-price-old"><span className="sr-only">Harga normal </span>{hargaNormalGgs(it.t)}</span>
                              <span className="ggs-price-new"><span className="sr-only">Harga promo </span>{hargaPromoGgsTeks(it.t)}</span>
                            </>
                          ) : (
                            <span className="ggs-price-normal">{hargaNormalGgs(it.t)}</span>
                          )}
                        </div>
                        <button type="button" onClick={() => hapusPesananGgs([it.kunci])} className="ggs-remove" aria-label={`Hapus ${it.t.nama} (${it.kelompok})`}>
                          <X className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
              <Link href="/promo-ggs-beauty" className="pesanan-add">
                <Plus className="h-4 w-4" aria-hidden="true" />Tambah treatment
              </Link>

              <div className="pesanan-card ggs-form">
                <label className="ggs-field">
                  <span className="ggs-form-label">Nama</span>
                  <input required value={nama} onChange={(e) => setNama(e.target.value)} maxLength={60} autoComplete="name" className="ggs-input" placeholder="Nama kamu" />
                </label>
                <div className="ggs-field-row">
                  <label className="ggs-field">
                    <span className="ggs-form-label">Tanggal</span>
                    <input required type="date" value={tanggal} onChange={(e) => setTanggal(e.target.value)} className="ggs-input" />
                  </label>
                  <label className="ggs-field">
                    <span className="ggs-form-label">Jam</span>
                    <input required type="time" value={jam} onChange={(e) => setJam(e.target.value)} className="ggs-input" />
                  </label>
                </div>
                <label className="ggs-field">
                  <span className="ggs-form-label">Catatan (opsional)</span>
                  <textarea value={catatan} onChange={(e) => setCatatan(e.target.value)} maxLength={300} rows={2} className="ggs-input" placeholder="Permintaan khusus" />
                </label>
                <label className="ggs-field">
                  <span className="ggs-form-label">Kode promo</span>
                  <input readOnly value={GGS_PROMO_KODE} className="ggs-input ggs-input-kode" />
                </label>
              </div>

              <div className="pesanan-send">
                {perStudio.map(({ studio }) => (
                  <button key={studio.id} type="submit" name="studio" value={studio.id} disabled={!aktif} className="ggs-form-submit">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Kirim ke WhatsApp GGS {studio.nama}
                  </button>
                ))}
                {perStudio.length > 1 && <p className="pesanan-sent">Treatment cewek dan cowok dikirim ke nomor studio masing-masing, jadi ada dua tombol kirim.</p>}
              </div>
            </form>
          )}
        </div>
      </main>
    </Layout>
  );
}
