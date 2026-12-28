/**
 * Exact polar-to-cartesian arc math for Pie Chart (Teks 4).
 * Total = 6.000 kg -> Hari 1: 1.200 (20% = 72°), Hari 2: 1.800 (30% = 108°), Hari 3: 3.000 (50% = 180°).
 */
function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function pieSlicePath(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? 0 : 1;
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y} Z`;
}

export function SoybeanPieAndFlowchartSvg() {
  const cx = 120;
  const cy = 115;
  const r = 90;

  // Sudut proporsional tepat:
  // Hari ke-1: 0° -> 72° (20%, 1.200 kg)
  // Hari ke-3: 72° -> 252° (50%, 3.000 kg)
  // Hari ke-2: 252° -> 360° (30%, 1.800 kg)
  const slice1 = pieSlicePath(cx, cy, r, 0, 72);
  const slice3 = pieSlicePath(cx, cy, r, 72, 252);
  const slice2 = pieSlicePath(cx, cy, r, 252, 360);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
      {/* Kiri: Diagram Lingkaran 3 Hari */}
      <figure className="lg:col-span-5 bg-[#F8FBFF] border border-[#D6E4F2] rounded-xl p-4 flex flex-col items-center justify-between">
        <div className="w-full max-w-[260px] flex-1 flex items-center justify-center">
          <svg
            viewBox="0 0 240 235"
            className="w-full h-auto"
            role="img"
            aria-label="Diagram lingkaran kebutuhan bahan baku kedelai selama 3 hari: Hari ke-1 1.200 kg (20%), Hari ke-2 1.800 kg (30%), Hari ke-3 3.000 kg (50%)"
          >
            {/* Juring */}
            <path d={slice1} fill="#0267C1" stroke="#FFFFFF" strokeWidth="2.5" />
            <path d={slice3} fill="#0D9488" stroke="#FFFFFF" strokeWidth="2.5" />
            <path d={slice2} fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2.5" />

            {/* Label Hari ke-1 (tengah 36°) */}
            <text x="155" y="72" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">
              Hari ke-1
            </text>
            <text x="155" y="88" textAnchor="middle" fontSize="12" fontWeight="700" fill="#E0F2FE" fontFamily="IBM Plex Mono, monospace">
              1.200
            </text>

            {/* Label Hari ke-3 (tengah 162°) */}
            <text x="134" y="160" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">
              Hari ke-3
            </text>
            <text x="134" y="177" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#CCFBF1" fontFamily="IBM Plex Mono, monospace">
              3.000
            </text>

            {/* Label Hari ke-2 (tengah 306°) */}
            <text x="72" y="86" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0B1F3A">
              Hari ke-2
            </text>
            <text x="72" y="102" textAnchor="middle" fontSize="12" fontWeight="700" fill="#034078" fontFamily="IBM Plex Mono, monospace">
              1.800
            </text>

            <text x="120" y="224" textAnchor="middle" fontSize="11" fontWeight="600" fill="#47607E">
              Total Kebutuhan 3 Hari = 6.000 kg
            </text>
          </svg>
        </div>
        <figcaption className="text-xs text-[#47607E] text-center mt-1 font-medium">
          Diagram Lingkaran Kebutuhan Kedelai (kg)
        </figcaption>
      </figure>

      {/* Kanan: Diagram Alir (Flowchart) Pengolahan */}
      <figure className="lg:col-span-7 bg-[#F8FBFF] border border-[#D6E4F2] rounded-xl p-4 flex flex-col items-center justify-between">
        <div className="w-full overflow-x-auto flex-1 flex items-center justify-center">
          <svg
            viewBox="0 0 470 320"
            className="w-full max-w-[470px] h-auto"
            role="img"
            aria-label="Diagram alir pengolahan kedelai: Impor masuk pembuatan tempe ukuran 500 gram atau 250 gram; Nonimpor masuk tahu potong atau susu kedelai"
          >
            <defs>
              <marker id="flowArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155" />
              </marker>
            </defs>

            {/* Mulai */}
            <rect x="34" y="8" width="84" height="28" rx="14" fill="#0B1F3A" />
            <text x="76" y="26" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">Mulai</text>
            <line x1="76" y1="36" x2="76" y2="52" stroke="#334155" strokeWidth="1.5" markerEnd="url(#flowArrow)" />

            {/* Input Bahan Baku */}
            <polygon points="24,54 136,54 128,86 16,86" fill="#E0F2FE" stroke="#0267C1" strokeWidth="1.5" />
            <text x="76" y="68" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0B1F3A">Bahan baku</text>
            <text x="76" y="80" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0B1F3A">kedelai</text>
            <line x1="76" y1="86" x2="76" y2="104" stroke="#334155" strokeWidth="1.5" markerEnd="url(#flowArrow)" />

            {/* Decision 1: Impor? */}
            <polygon points="76,106 122,130 76,154 30,130" fill="#FFFFFF" stroke="#0267C1" strokeWidth="1.8" />
            <text x="76" y="133" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0267C1">Impor?</text>

            {/* Cabang Ya -> Pembuatan Tempe */}
            <line x1="122" y1="130" x2="156" y2="130" stroke="#334155" strokeWidth="1.5" markerEnd="url(#flowArrow)" />
            <text x="137" y="123" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0D9488">Ya</text>

            <rect x="158" y="112" width="90" height="36" rx="4" fill="#FFFFFF" stroke="#0B1F3A" strokeWidth="1.4" />
            <text x="203" y="128" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="#0B1F3A">Pembuatan</text>
            <text x="203" y="140" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="#0B1F3A">tempe</text>

            <line x1="248" y1="130" x2="270" y2="130" stroke="#334155" strokeWidth="1.5" markerEnd="url(#flowArrow)" />

            {/* Decision 2: Ukuran 500 gram? */}
            <polygon points="316,103 362,130 316,157 270,130" fill="#FFFFFF" stroke="#0D9488" strokeWidth="1.8" />
            <text x="316" y="127" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#0D9488">Ukuran 500</text>
            <text x="316" y="138" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#0D9488">gram?</text>

            {/* Ya -> Tempe 500 g */}
            <line x1="362" y1="130" x2="386" y2="130" stroke="#334155" strokeWidth="1.5" markerEnd="url(#flowArrow)" />
            <text x="373" y="123" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0D9488">Ya</text>
            <polygon points="392,113 464,113 456,147 384,147" fill="#CCFBF1" stroke="#0D9488" strokeWidth="1.4" />
            <text x="424" y="128" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F766E">Tempe</text>
            <text x="424" y="140" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F766E">500 gram</text>

            {/* Tidak -> Tempe 250 g */}
            <line x1="316" y1="157" x2="316" y2="180" stroke="#334155" strokeWidth="1.5" markerEnd="url(#flowArrow)" />
            <text x="331" y="170" fontSize="9" fontWeight="700" fill="#64748B">Tidak</text>
            <polygon points="282,182 358,182 350,216 274,216" fill="#CCFBF1" stroke="#0D9488" strokeWidth="1.4" />
            <text x="316" y="197" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F766E">Tempe</text>
            <text x="316" y="209" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F766E">250 gram</text>

            {/* Cabang Tidak dari Impor? -> Tahu? */}
            <line x1="76" y1="154" x2="76" y2="176" stroke="#334155" strokeWidth="1.5" markerEnd="url(#flowArrow)" />
            <text x="93" y="168" fontSize="9" fontWeight="700" fill="#64748B">Tidak</text>

            {/* Decision 3: Tahu? */}
            <polygon points="76,178 120,202 76,226 32,202" fill="#FFFFFF" stroke="#0267C1" strokeWidth="1.8" />
            <text x="76" y="205" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0267C1">Tahu?</text>

            {/* Ya -> Pembuatan Tahu -> Tahu Potong */}
            <line x1="120" y1="202" x2="152" y2="202" stroke="#334155" strokeWidth="1.5" markerEnd="url(#flowArrow)" />
            <text x="135" y="195" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0D9488">Ya</text>
            <rect x="154" y="185" width="82" height="34" rx="4" fill="#FFFFFF" stroke="#0B1F3A" strokeWidth="1.4" />
            <text x="195" y="200" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#0B1F3A">Pembuatan</text>
            <text x="195" y="211" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#0B1F3A">tahu</text>

            <line x1="195" y1="219" x2="195" y2="238" stroke="#334155" strokeWidth="1.5" markerEnd="url(#flowArrow)" />
            <polygon points="160,240 238,240 230,270 152,270" fill="#DBEAFE" stroke="#0267C1" strokeWidth="1.4" />
            <text x="195" y="253" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#034078">Tahu</text>
            <text x="195" y="264" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#034078">potong</text>

            {/* Tidak -> Susu Kedelai */}
            <line x1="76" y1="226" x2="76" y2="238" stroke="#334155" strokeWidth="1.5" markerEnd="url(#flowArrow)" />
            <text x="93" y="236" fontSize="8.8" fontWeight="700" fill="#64748B">Tidak</text>
            <rect x="26" y="240" width="100" height="30" rx="4" fill="#FFFFFF" stroke="#0B1F3A" strokeWidth="1.4" />
            <text x="76" y="253" textAnchor="middle" fontSize="9" fontWeight="600" fill="#0B1F3A">Pembuatan</text>
            <text x="76" y="264" textAnchor="middle" fontSize="9" fontWeight="600" fill="#0B1F3A">susu kedelai</text>

            {/* Jalur output menuju Selesai */}
            <path d="M 424 147 L 424 294 L 284 294" fill="none" stroke="#334155" strokeWidth="1.3" markerEnd="url(#flowArrow)" />
            <path d="M 316 216 L 316 294" fill="none" stroke="#334155" strokeWidth="1.3" />
            <path d="M 195 270 L 195 294 L 208 294" fill="none" stroke="#334155" strokeWidth="1.3" />
            <path d="M 76 270 L 76 294 L 206 294" fill="none" stroke="#334155" strokeWidth="1.3" markerEnd="url(#flowArrow)" />

            {/* Selesai */}
            <rect x="208" y="280" width="76" height="28" rx="14" fill="#0B1F3A" />
            <text x="246" y="298" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">Selesai</text>
          </svg>
        </div>
        <figcaption className="text-xs text-[#47607E] text-center mt-1 font-medium">
          Diagram Alir Pemilahan &amp; Pengolahan Kedelai
        </figcaption>
      </figure>
    </div>
  );
}
