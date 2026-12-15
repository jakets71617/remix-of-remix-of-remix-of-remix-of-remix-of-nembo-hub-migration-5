import type { CSSProperties } from "react";
import { useRouterState } from "@tanstack/react-router";
import { festiveSeason } from "@/lib/festive-season";

/** Halaman pratinjau produk tampil apa adanya, tanpa hiasan musiman. */
const SKIP_PREFIXES = ["/preview", "/wedding-invitation/tema"];
const FLAKES = Array.from({ length: 36 }, (_, i) => i);

/** Salju turun di atas seluruh halaman selama musim Natal & Tahun Baru. */
export function FestiveSnow() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (!festiveSeason(new Date()).active) return null;
  if (SKIP_PREFIXES.some((p) => pathname.startsWith(p))) return null;
  return (
    <div className="festive-snow" aria-hidden="true">
      {FLAKES.map((i) => {
        const big = i % 5 === 0;
        const style = {
          left: `${(i * 37 + 11) % 100}%`,
          "--snow-size": `${big ? 14 + (i % 3) * 3 : 4 + (i % 4) * 2}px`,
          "--snow-drift": `${((i * 13) % 9) * 6 - 24}px`,
          animationDuration: `${9 + ((i * 7) % 10)}s`,
          animationDelay: `-${(i * 1.7) % 14}s`,
          opacity: 0.55 + ((i * 3) % 4) * 0.12,
        } as CSSProperties;
        return <span key={i} className={big ? "festive-flake festive-flake-star" : "festive-flake"} style={style}>{big ? "❄" : null}</span>;
      })}
    </div>
  );
}
