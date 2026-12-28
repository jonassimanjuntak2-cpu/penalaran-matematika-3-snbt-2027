import type { StimulusGroup } from '../types/exam';
import { LampshadeAndFrustumSvg } from './stimuli/LampshadeAndFrustumSvg';
import { SoybeanPieAndFlowchartSvg } from './stimuli/SoybeanPieAndFlowchartSvg';
import { OilSpillSchematicSvg } from './stimuli/OilSpillSchematicSvg';
import { BookOpen, Info } from 'lucide-react';

interface StimulusRendererProps {
  group: StimulusGroup;
}

export function StimulusRenderer({ group }: StimulusRendererProps) {
  return (
    <section
      aria-label={`Stimulus ${group.code}: ${group.title}`}
      className="bg-white border border-[#D6E4F2] rounded-2xl p-5 sm:p-7 shadow-[0_8px_30px_-18px_rgba(11,31,58,0.18)]"
    >
      {/* Header stimulus bersih tanpa pill berlebihan */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#E6EEF7]">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#0267C1] uppercase">
            {group.code} · {group.topic}
          </p>
          <h2 className="text-xl sm:text-2xl font-bold text-[#0B1F3A] mt-1 leading-snug">
            {group.title}
          </h2>
        </div>
        <div className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#47607E]">
          <BookOpen className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
          <span>{group.subtitle}</span>
        </div>
      </div>

      {/* Paragraf narasi stimulus */}
      <div className="mt-5 space-y-3 text-[15.5px] sm:text-base leading-[1.72] text-[#1E334D] max-w-[76ch]">
        {group.paragraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>

      {/* Tabel stimulus (khusus Teks 1) */}
      {group.stimulusType === 'narrative_table' && group.tableData && (
        <div className="mt-5 overflow-x-auto rounded-xl border border-[#CBDDEE]">
          <table className="w-full min-w-[520px] border-collapse text-sm sm:text-[15px]">
            <caption className="text-left text-xs font-semibold text-[#47607E] px-4 py-2.5 bg-[#F4F8FC] border-b border-[#CBDDEE]">
              {group.tableData.caption}
            </caption>
            <thead>
              <tr className="bg-[#0B1F3A] text-white">
                {group.tableData.headers.map((h) => (
                  <th
                    key={h}
                    scope="col"
                    className="px-4 py-3 text-left font-semibold whitespace-nowrap border-r border-white/10 last:border-r-0"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {group.tableData.rows.map((row, idx) => (
                <tr
                  key={row.item}
                  className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F8FBFF]'}
                >
                  <td className="px-4 py-3 font-semibold text-[#0B1F3A] border-t border-[#E2ECF5]">
                    {row.item}
                  </td>
                  <td className="px-4 py-3 tabular-nums font-mono text-[13.5px] sm:text-sm text-[#1E334D] border-t border-[#E2ECF5] whitespace-nowrap">
                    {row.price}
                  </td>
                  <td className="px-4 py-3 font-medium text-[#0267C1] border-t border-[#E2ECF5] whitespace-nowrap">
                    {row.storeA}
                  </td>
                  <td className="px-4 py-3 font-medium text-[#0D9488] border-t border-[#E2ECF5] whitespace-nowrap">
                    {row.storeB}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Visual Gambar & Diagram 3D (Teks 3) */}
      {group.stimulusType === 'narrative_image_diagram3d' && (
        <div className="mt-5">
          <LampshadeAndFrustumSvg />
        </div>
      )}

      {/* Visual Diagram Lingkaran & Flowchart (Teks 4) */}
      {group.stimulusType === 'narrative_pie_flowchart' && (
        <div className="mt-5">
          <SoybeanPieAndFlowchartSvg />
        </div>
      )}

      {/* Visual Sketsa Kondisi Awal (Teks 5) */}
      {group.stimulusType === 'narrative_schematic' && (
        <div className="mt-5">
          <OilSpillSchematicSvg />
        </div>
      )}

      {/* Aturan & Catatan Penting */}
      {group.rules && group.rules.length > 0 && (
        <div className="mt-5 bg-[#F4F8FC] border border-[#D6E4F2] rounded-xl p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#034078] mb-2">
            <Info className="w-4 h-4 text-[#0267C1]" aria-hidden="true" />
            <span>Ketentuan &amp; Data Penting</span>
          </div>
          <ul className="space-y-1.5 text-sm sm:text-[15px] text-[#1E334D] leading-relaxed list-disc pl-5">
            {group.rules.map((rule, i) => (
              <li key={i}>{rule}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
