import { useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  GGS_PROMO_KODE,
  GGS_STUDIO,
  ggsStudio,
  hargaNormalGgs,
  hargaPromoGgsTeks,
  waBookGgsUrl,
  waPromoGgsUrl,
  type GgsStudioId,
  type GgsTreatment,
} from "@/data/ggs-beauty-promo";

/** Treatment yang dipesan; tanpa `treatment` berarti tombol Book Now (pilih studio sendiri). */
export type GgsOrderTarget = { treatment?: GgsTreatment; kelompok?: string; studio: GgsStudioId };

export function GgsOrderDialog({ target, onClose }: { target: GgsOrderTarget | null; onClose: () => void }) {
  return (
    <Dialog open={target !== null} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent className="ggs-dialog max-h-[92dvh] overflow-y-auto">
        {target && <OrderForm key={target.treatment?.nama ?? "book"} target={target} onClose={onClose} />}
      </DialogContent>
    </Dialog>
  );
}

function OrderForm({ target, onClose }: { target: GgsOrderTarget; onClose: () => void }) {
  const t = target.treatment;
  const [studioId, setStudioId] = useState<GgsStudioId>(target.studio);
  const [nama, setNama] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [jam, setJam] = useState("");
  const [treatment, setTreatment] = useState("");
  const [catatan, setCatatan] = useState("");
  const studio = ggsStudio(studioId);
  const promo = t ? hargaPromoGgsTeks(t) : null;

  // Tidak ada yang disimpan: formulir langsung membuka WhatsApp studio dari klik ini.
  const kirim = (e: FormEvent) => {
    e.preventDefault();
    const f = { nama, tanggal, jam, treatment, catatan };
    const url = t ? waPromoGgsUrl(t, target.kelompok ?? "", studioId, f) : waBookGgsUrl(studioId, f);
    window.open(url, "_blank", "noopener,noreferrer");
    onClose();
  };

  return (
    <form onSubmit={kirim} className="ggs-form">
      <DialogHeader>
        <DialogTitle className="ggs-form-title">Formulir reservasi</DialogTitle>
        <DialogDescription className="ggs-form-desc">
          Isi data di bawah, lalu pesan terkirim ke WhatsApp GGS {studio.nama} ({studio.wa}).
        </DialogDescription>
      </DialogHeader>

      {t ? (
        <div className="ggs-form-item">
          <div className="min-w-0">
            <p className="ggs-form-item-name">{t.nama}</p>
            <p className="ggs-form-item-group">{target.kelompok}</p>
          </div>
          <p className="ggs-form-item-price">{promo ?? hargaNormalGgs(t)}</p>
        </div>
      ) : (
        <fieldset className="ggs-form-studio">
          <legend className="ggs-form-label">Pilih studio</legend>
          {GGS_STUDIO.map((s) => (
            <label key={s.id} className="ggs-form-radio" data-aktif={s.id === studioId}>
              <input type="radio" name="ggs-studio" value={s.id} checked={s.id === studioId} onChange={() => setStudioId(s.id)} className="sr-only" />
              <span className="ggs-form-radio-name">{s.nama}</span>
              <span className="ggs-form-radio-sub">{s.untuk}</span>
            </label>
          ))}
        </fieldset>
      )}

      <label className="ggs-field">
        <span className="ggs-form-label">Nama</span>
        <input required value={nama} onChange={(e) => setNama(e.target.value)} maxLength={60} autoComplete="name" className="ggs-input" placeholder="Nama kamu" />
      </label>
      {!t && (
        <label className="ggs-field">
          <span className="ggs-form-label">Treatment yang diinginkan</span>
          <input required value={treatment} onChange={(e) => setTreatment(e.target.value)} maxLength={120} className="ggs-input" placeholder={studioId === "barber" ? "Misalnya: Perming" : "Misalnya: Creambath"} />
        </label>
      )}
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

      <button type="submit" className="ggs-form-submit">
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        Kirim ke WhatsApp GGS {studio.nama}
      </button>
    </form>
  );
}
