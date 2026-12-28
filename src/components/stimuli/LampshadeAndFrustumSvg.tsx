export function LampshadeAndFrustumSvg() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
      {/* Kiri: Ilustrasi Kap Lampu Gantung Linen */}
      <figure className="bg-[#F8FBFF] border border-[#D6E4F2] rounded-xl p-4 flex flex-col items-center justify-between">
        <div className="w-full max-w-[260px] flex-1 flex items-center justify-center">
          <svg
            viewBox="0 0 260 220"
            className="w-full h-auto"
            role="img"
            aria-label="Ilustrasi kap lampu gantung persegi dengan rangka kawat dan penutup kain linen"
          >
            <defs>
              <linearGradient id="lampFabricFront" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#94A3B8" />
                <stop offset="45%" stopColor="#CBD5E1" />
                <stop offset="100%" stopColor="#64748B" />
              </linearGradient>
              <linearGradient id="lampFabricLeft" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#475569" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
              <linearGradient id="lampFabricRight" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#64748B" />
                <stop offset="100%" stopColor="#475569" />
              </linearGradient>
              <linearGradient id="lampGlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="lampInside" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FEF3C7" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.35" />
              </linearGradient>
            </defs>

            {/* Kabel gantung dari plafon */}
            <line x1="130" y1="0" x2="130" y2="54" stroke="#334155" strokeWidth="3" />
            <rect x="120" y="0" width="20" height="8" rx="3" fill="#1E293B" />

            {/* Pendar cahaya lembut di bawah kap lampu */}
            <polygon points="36,158 224,158 248,215 12,215" fill="url(#lampGlow)" />

            {/* Bagian dalam atas (bukaan terang) */}
            <polygon points="94,54 166,54 186,68 74,68" fill="url(#lampInside)" stroke="#475569" strokeWidth="1.5" />
            {/* Bohlam kecil di dalam */}
            <circle cx="130" cy="70" r="8" fill="#FEF9C3" opacity="0.85" />

            {/* Sisi kiri kap lampu (linen bertekstur) */}
            <polygon points="74,68 94,54 54,142 36,158" fill="url(#lampFabricLeft)" stroke="#1E293B" strokeWidth="1.2" opacity="0.9" />
            {/* Sisi belakang tipis */}
            <polygon points="94,54 166,54 206,142 54,142" fill="#E2E8F0" opacity="0.35" />

            {/* Sisi kanan */}
            <polygon points="166,54 186,68 224,158 206,142" fill="url(#lampFabricRight)" stroke="#1E293B" strokeWidth="1.2" opacity="0.9" />

            {/* Sisi depan utama (trapesium sama kaki bertekstur linen) */}
            <polygon points="74,68 186,68 224,158 36,158" fill="url(#lampFabricFront)" stroke="#1E293B" strokeWidth="1.8" />

            {/* Garis tekstur kain vertikal halus */}
            {Array.from({ length: 13 }).map((_, idx) => {
              const t = (idx + 1) / 14;
              const xTop = 74 + (186 - 74) * t;
              const xBot = 36 + (224 - 36) * t;
              return (
                <line
                  key={idx}
                  x1={xTop}
                  y1={69}
                  x2={xBot}
                  y2={157}
                  stroke="#334155"
                  strokeOpacity="0.16"
                  strokeWidth="1"
                />
              );
            })}

            {/* Rangka kawat tepi atas dan bawah */}
            <polygon
              points="74,68 186,68 224,158 36,158"
              fill="none"
              stroke="#0F172A"
              strokeWidth="2.4"
            />
            <line x1="74" y1="68" x2="94" y2="54" stroke="#0F172A" strokeWidth="2.2" />
            <line x1="186" y1="68" x2="166" y2="54" stroke="#0F172A" strokeWidth="2.2" />
            <line x1="94" y1="54" x2="166" y2="54" stroke="#0F172A" strokeWidth="2.2" />

            {/* Aksen jahitan list atas & bawah */}
            <line x1="72" y1="73" x2="188" y2="73" stroke="#0D9488" strokeWidth="1.8" strokeOpacity="0.7" />
            <line x1="39" y1="152" x2="221" y2="152" stroke="#0D9488" strokeWidth="1.8" strokeOpacity="0.7" />
          </svg>
        </div>
        <figcaption className="text-xs text-[#47607E] text-center mt-2 font-medium">
          Ilustrasi Model Kap Lampu (Terbuka Atas &amp; Bawah)
        </figcaption>
      </figure>

      {/* Kanan: Diagram 3D Limas Persegi Terpancung */}
      <figure className="bg-[#F8FBFF] border border-[#D6E4F2] rounded-xl p-4 flex flex-col items-center justify-between">
        <div className="w-full max-w-[300px] flex-1 flex items-center justify-center">
          <svg
            viewBox="0 0 320 260"
            className="w-full h-auto"
            role="img"
            aria-label="Diagram 3D limas persegi T.ABCD dipotong sejajar alas membentuk Bagian I limas puncak T.EFGH dan Bagian II limas terpancung ABCD.EFGH"
          >
            {/* Shading bidang sisi Bagian II */}
            <polygon points="104,116 184,116 218,220 52,220" fill="#0267C1" fillOpacity="0.09" />
            <polygon points="184,116 212,96 270,180 218,220" fill="#0D9488" fillOpacity="0.11" />
            {/* Shading tipis Bagian I */}
            <polygon points="160,26 104,116 184,116" fill="#38BDF8" fillOpacity="0.08" />

            {/* Garis putus-putus rusuk belakang (tersembunyi) Bagian I */}
            <line x1="160" y1="26" x2="132" y2="96" stroke="#47607E" strokeWidth="1.4" strokeDasharray="5 4" />
            {/* Garis putus-putus bidang potong belakang EFGH */}
            <line x1="104" y1="116" x2="132" y2="96" stroke="#0267C1" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="132" y1="96" x2="212" y2="96" stroke="#0267C1" strokeWidth="1.5" strokeDasharray="4 4" />

            {/* Rusuk tampak Bagian I */}
            <line x1="160" y1="26" x2="104" y2="116" stroke="#47607E" strokeWidth="1.6" strokeDasharray="6 3" />
            <line x1="160" y1="26" x2="184" y2="116" stroke="#47607E" strokeWidth="1.6" strokeDasharray="6 3" />
            <line x1="160" y1="26" x2="212" y2="96" stroke="#47607E" strokeWidth="1.6" strokeDasharray="6 3" />

            {/* Garis putus-putus rusuk belakang Bagian II */}
            <line x1="132" y1="96" x2="108" y2="180" stroke="#0B1F3A" strokeWidth="1.4" strokeDasharray="5 4" strokeOpacity="0.65" />
            <line x1="52" y1="220" x2="108" y2="180" stroke="#0B1F3A" strokeWidth="1.4" strokeDasharray="5 4" strokeOpacity="0.65" />
            <line x1="108" y1="180" x2="270" y2="180" stroke="#0B1F3A" strokeWidth="1.4" strokeDasharray="5 4" strokeOpacity="0.65" />

            {/* Garis tegas rusuk tampak Bagian II (Kap Lampu) */}
            {/* Bidang atas EFGH (sisi depan & kanan) */}
            <line x1="104" y1="116" x2="184" y2="116" stroke="#0267C1" strokeWidth="2.3" />
            <line x1="184" y1="116" x2="212" y2="96" stroke="#0267C1" strokeWidth="2.3" />
            {/* Sisi miring AE, BF, CG */}
            <line x1="52" y1="220" x2="104" y2="116" stroke="#0B1F3A" strokeWidth="2.4" />
            <line x1="218" y1="220" x2="184" y2="116" stroke="#0B1F3A" strokeWidth="2.4" />
            <line x1="270" y1="180" x2="212" y2="96" stroke="#0B1F3A" strokeWidth="2.4" />
            {/* Alas bawah AB, BC */}
            <line x1="52" y1="220" x2="218" y2="220" stroke="#0B1F3A" strokeWidth="2.6" />
            <line x1="218" y1="220" x2="270" y2="180" stroke="#0B1F3A" strokeWidth="2.6" />

            {/* Titik-titik sudut */}
            {[
              [160, 26],
              [104, 116],
              [184, 116],
              [212, 96],
              [132, 96],
              [52, 220],
              [218, 220],
              [270, 180],
              [108, 180],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="2.8" fill={i < 5 && i > 0 ? '#0267C1' : '#0B1F3A'} />
            ))}

            {/* Label Titik */}
            <text x="160" y="18" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0B1F3A">T</text>
            <text x="92" y="114" textAnchor="end" fontSize="12" fontWeight="700" fill="#0267C1">E</text>
            <text x="192" y="128" textAnchor="start" fontSize="12" fontWeight="700" fill="#0267C1">F</text>
            <text x="220" y="96" textAnchor="start" fontSize="12" fontWeight="700" fill="#0267C1">G</text>
            <text x="128" y="88" textAnchor="end" fontSize="12" fontWeight="700" fill="#0267C1">H</text>

            <text x="42" y="226" textAnchor="end" fontSize="13" fontWeight="700" fill="#0B1F3A">A</text>
            <text x="220" y="236" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0B1F3A">B</text>
            <text x="278" y="184" textAnchor="start" fontSize="13" fontWeight="700" fill="#0B1F3A">C</text>
            <text x="103" y="174" textAnchor="end" fontSize="12" fontWeight="700" fill="#47607E">D</text>

            {/* Dimensi yang diketahui */}
            <g>
              <rect x="122" y="102" width="46" height="18" rx="4" fill="#FFFFFF" stroke="#0267C1" strokeWidth="1" />
              <text x="145" y="115" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0267C1">18 cm</text>
            </g>
            <g>
              <rect x="24" y="156" width="48" height="18" rx="4" fill="#FFFFFF" stroke="#0D9488" strokeWidth="1" />
              <text x="48" y="169" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0D9488">20 cm</text>
            </g>
            <g>
              <rect x="112" y="229" width="48" height="19" rx="4" fill="#FFFFFF" stroke="#0B1F3A" strokeWidth="1" />
              <text x="136" y="242" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0B1F3A">42 cm</text>
            </g>

            {/* Penanda Bagian I dan Bagian II */}
            <text x="218" y="48" fontSize="11" fontWeight="700" fill="#47607E">Bagian I</text>
            <text x="218" y="61" fontSize="9.5" fill="#64748B">(dilepas)</text>
            <line x1="184" y1="62" x2="214" y2="50" stroke="#94A3B8" strokeWidth="1" />

            <text x="248" y="130" fontSize="11" fontWeight="700" fill="#0D9488">Bagian II</text>
            <text x="248" y="143" fontSize="9.5" fill="#0B1F3A">(kap lampu)</text>
          </svg>
        </div>
        <figcaption className="text-xs text-[#47607E] text-center mt-2 font-medium">
          Diagram 3D Limas Terpancung ABCD.EFGH (Tidak Sesuai Skala)
        </figcaption>
      </figure>
    </div>
  );
}
