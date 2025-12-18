import { useState } from "react"

export default function BackupOptions({ onSelectionChange, submitBackup }) {
  const options = [
    "Data Biodata Siswa",
    "Data Biodata Guru",
    "Data Jadwal Guru",
    "Data SPP Siswa",
    "Data Nilai Siswa",
    "Data Absensi Siswa",
    "Data Absensi Guru",
    "Data Akun Guru",
    "Data Laporan",
  ]

  const [selected, setSelected] = useState([])

  const toggleOption = (item) => {
    let updated = []

    if (selected.includes(item)) {
      updated = selected.filter((i) => i !== item)
    } else {
      updated = [...selected, item]
    }

    setSelected(updated)
    onSelectionChange(updated) // kirim ke parent
  }

  const selectAll = () => {
    const allSelected = selected.length === options.length ? [] : options
    setSelected(allSelected)
    onSelectionChange(allSelected)
  }

  return (
    <div className="w-full p-4 bg-white shadow-2xl rounded-md">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-medium ">Pilih Data yang ingin di Backup</h3>

        {/* Pilih Semua */}
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            className="checkbox checkbox-sm rounded-sm"
            checked={selected.length === options.length}
            onChange={selectAll}
          />
          <span className="text-xs">Pilih Semua Data</span>
        </label>
      </div>

      {/* Checkbox Grid */}
      <div className="grid grid-cols-3 gap-y-2 gap-x-4">
        {options.map((item, idx) => (
          <label key={idx} className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              className="checkbox checkbox-sm rounded-sm"
              checked={selected.includes(item)}
              onChange={() => toggleOption(item)}
            />
            <span className="text-xs">{item}</span>
          </label>
        ))}
      </div>
      <button
        onClick={submitBackup}
        className="btn w-full bg-[#12BA44] text-white text-xs mt-4 rounded-lg"
      >
        Backup Sekarang
      </button>
    </div>
  )
}
