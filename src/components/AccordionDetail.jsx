import { useState } from "react"
import { ChevronDown, Download, Pencil } from "lucide-react"
import UniversalTable from "./UniversalTable"



export default function AccordionTabelNilai({year, semester, column, data}) {
  const [open, setOpen] = useState(false)

  return (
    <div className="rounded-2xl  shadow-sm bg-white">
      {/* Header bar */}
      <div
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between cursor-pointer px-4 py-3"
      >
        <h2 className="font-semibold text-sm md:text-base">
          Tabel Nilai Akademik Siswa – {semester} {year}
        </h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="flex items-center gap-1 h-8 px-3 text-xs rounded-md bg-blue-600 text-white hover:bg-blue-700"
            onClick={(e) => e.stopPropagation()}
          >
            <Download size={14} /> Download
          </button>
          <ChevronDown
            className={`transition-transform ${open ? "rotate-180" : ""}`}
            size={20}
          />
        </div>
      </div>

      {/* Content */}
      {open && (
        <div className="px-4 pb-4">
          <div className="overflow-x-auto h-100">
           <UniversalTable columns={column} data={data} />
          </div>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-2 text-xs">
            <div>Jumlah Mapel: <b>11</b></div>
            <div>Predikat Umum: <b>Sangat Baik (A)</b></div>
            <div>Rata-rata Nilai Akhir: <b>85.2</b></div>
          </div>
        </div>
      )}
    </div>
  )
}
