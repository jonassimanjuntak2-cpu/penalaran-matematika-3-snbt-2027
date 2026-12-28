export function OilSpillSchematicSvg() {
  return (
    <figure className="bg-[#F8FBFF] border border-[#D6E4F2] rounded-xl p-4">
      <div className="w-full flex items-center justify-center">
        <svg
          viewBox="0 0 600 185"
          className="w-full max-w-[580px] h-auto"
          role="img"
          aria-label="Sketsa kondisi awal dua tumpahan minyak A dan B pada jarak antar pusat 576 meter"
        >
          <defs>
            <marker id="distArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0267C1" />
            </marker>
            <marker id="expandArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0D9488" />
            </marker>
          </defs>

          {/* Latar permukaan laut */}
          <rect x="12" y="12" width="576" height="160" rx="12" fill="#EBF4FC" stroke="#CBDDEE" strokeWidth="1" />
          {/* Garis gelombang air halus */}
          <path d="M 28 40 Q 52 34 76 40 T 124 40 T 172 40" fill="none" stroke="#93C5FD" strokeWidth="1.2" opacity="0.55" />
          <path d="M 410 150 Q 434 144 458 150 T 506 150 T 554 150" fill="none" stroke="#93C5FD" strokeWidth="1.2" opacity="0.55" />

          {/* Garis jarak antar pusat d = 576 m */}
          <line
            x1="138"
            y1="96"
            x2="462"
            y2="96"
            stroke="#0267C1"
            strokeWidth="1.8"
            strokeDasharray="6 4"
            markerStart="url(#distArrow)"
            markerEnd="url(#distArrow)"
          />
          <rect x="242" y="76" width="116" height="24" rx="6" fill="#FFFFFF" stroke="#0267C1" strokeWidth="1.2" />
          <text x="300" y="92" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0267C1" fontFamily="IBM Plex Mono, monospace">
            d = 576 m
          </text>

          {/* Tumpahan A (kiri) */}
          <circle cx="132" cy="96" r="48" fill="#0B1F3A" fillOpacity="0.16" stroke="#0B1F3A" strokeWidth="2.2" />
          <circle cx="132" cy="96" r="4" fill="#0B1F3A" />
          {/* Panah ekspansi A */}
          <line x1="84" y1="96" x2="62" y2="96" stroke="#0D9488" strokeWidth="1.8" markerEnd="url(#expandArrow)" />
          <line x1="132" y1="48" x2="132" y2="28" stroke="#0D9488" strokeWidth="1.8" markerEnd="url(#expandArrow)" />
          <text x="132" y="76" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0B1F3A">
            Tumpahan A
          </text>
          <text x="132" y="114" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="#1E293B" fontFamily="IBM Plex Mono, monospace">
            r₀ = 8 m · h₀ = 0,8 m
          </text>
          <text x="132" y="159" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0D9488">
            r menjadi 2× tiap 2 jam
          </text>

          {/* Tumpahan B (kanan) */}
          <circle cx="468" cy="96" r="24" fill="#0D9488" fillOpacity="0.22" stroke="#0D9488" strokeWidth="2.2" />
          <circle cx="468" cy="96" r="3.5" fill="#0D9488" />
          {/* Panah ekspansi B */}
          <line x1="492" y1="96" x2="516" y2="96" stroke="#0D9488" strokeWidth="1.8" markerEnd="url(#expandArrow)" />
          <line x1="468" y1="72" x2="468" y2="48" stroke="#0D9488" strokeWidth="1.8" markerEnd="url(#expandArrow)" />
          <text x="468" y="42" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0F766E">
            Tumpahan B
          </text>
          <text x="468" y="136" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="#1E293B" fontFamily="IBM Plex Mono, monospace">
            r₀ = 1 m · h₀ = 0,6 m
          </text>
          <text x="468" y="159" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0267C1">
            r menjadi 8× tiap 2 jam
          </text>
        </svg>
      </div>
      <figcaption className="text-xs text-[#47607E] text-center mt-2 font-medium">
        Sketsa Kondisi Awal (t = 0) Dua Tumpahan Minyak A dan B — Tidak Sesuai Skala
      </figcaption>
    </figure>
  );
}
