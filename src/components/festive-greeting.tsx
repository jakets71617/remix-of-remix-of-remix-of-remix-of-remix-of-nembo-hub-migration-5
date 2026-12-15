import { festiveSeason } from "@/lib/festive-season";

/** Pita ucapan Natal & Tahun Baru di bawah menu grid beranda; hanya tampil selama musimnya. */
export function FestiveGreeting() {
  const { active, newYear } = festiveSeason(new Date());
  if (!active) return null;
  return (
    <aside aria-label="Ucapan Natal dan Tahun Baru" className="festive-ribbon">
      <svg className="festive-ribbon-star" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 1.5l2.1 7.4 7.4 2.1-7.4 2.1L12 20.5l-2.1-7.4L2.5 11l7.4-2.1z" />
      </svg>
      <p className="festive-ribbon-text">
        <span className="festive-shine">Selamat Natal &amp; Tahun Baru {newYear}</span>
        <span className="festive-ribbon-from">Salam hangat dari Nempo</span>
      </p>
      <svg className="festive-ribbon-star" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 1.5l2.1 7.4 7.4 2.1-7.4 2.1L12 20.5l-2.1-7.4L2.5 11l7.4-2.1z" />
      </svg>
    </aside>
  );
}
