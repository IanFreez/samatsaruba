import { ChevronLeft, ChevronRight } from "lucide-react"

const dayNames = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"]
const monthNames = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
]

export default function DatePicker({ selectedDate, onChange }) {
  const today = new Date()

  const baseDate = selectedDate ?? today

  const dates = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(baseDate)
    d.setDate(baseDate.getDate() + i)
    return d
  })

  const monthLabel = `${
    monthNames[dates[0].getMonth()]
  } ${dates[0].getFullYear()}`

  const shiftDays = (offset) => {
    const d = new Date(baseDate)
    d.setDate(baseDate.getDate() + offset)
    onChange(d)
  }

  return (
    <div className="w-full bg-white rounded-xl shadow-sm p-4">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-3">
        <button onClick={() => shiftDays(-6)}>
          <ChevronLeft />
        </button>

        <span className="font-semibold text-sm">{monthLabel}</span>

        <button onClick={() => shiftDays(6)}>
          <ChevronRight />
        </button>
      </div>

      {/* DATE STRIP */}
      <div className="flex gap-3">
        {dates.map((date, idx) => {
          const isActive =
            selectedDate && date.toDateString() === selectedDate.toDateString()

          return (
            <button
              key={idx}
              onClick={() => onChange(date)}
              className={`flex flex-col items-center w-12 py-2 rounded-lg transition
                ${isActive ? "bg-blue-100 text-blue-700" : "hover:bg-gray-100"}
              `}
            >
              <span className="text-xs">{dayNames[date.getDay()]}</span>
              <span className="text-sm font-semibold">{date.getDate()}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
