import { ChevronLeft, ChevronRight } from "lucide-react"
import { useEffect, useState } from "react"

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

// start week = Senin
const startOfWeek = (date) => {
  const d = new Date(date)
  const day = d.getDay() || 7
  d.setDate(d.getDate() - (day - 1))
  return d
}

export default function WeekDatePicker({ selectedDate, onChange }) {
  const today = new Date()

  // 🔹 default selected = today
  const activeDate = selectedDate ?? today

  // 🔹 state minggu
  const [weekDate, setWeekDate] = useState(startOfWeek(activeDate))

  // 🔹 sync kalau parent update selectedDate
  useEffect(() => {
    setWeekDate(startOfWeek(activeDate))
  }, [activeDate])

  const dates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(weekDate)
    d.setDate(weekDate.getDate() + i)
    return d
  })

  const monthLabel = `${
    monthNames[dates[0].getMonth()]
  } ${dates[0].getFullYear()}`

  const shiftWeek = (offset) => {
    const d = new Date(weekDate)
    d.setDate(weekDate.getDate() + offset * 7)
    setWeekDate(d)
  }

  return (
    <div className="w-full rounded-xl bg-white shadow-sm p-4">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-4">
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => shiftWeek(-1)}
        >
          <ChevronLeft size={18} />
        </button>

        <span className="font-semibold text-sm">{monthLabel}</span>

        <button
          className="btn btn-ghost btn-sm"
          onClick={() => shiftWeek(1)}
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* WEEK STRIP */}
      <div className="grid grid-cols-7 gap-2">
        {dates.map((date, idx) => {
          const isActive =
            date.toDateString() === activeDate.toDateString()

          return (
            <button
              key={idx}
              onClick={() => onChange?.(date)}
              className={`flex flex-col items-center justify-center h-16 rounded-lg transition
                ${
                  isActive
                    ? "text-blue-700"
                    : "hover:bg-gray-100"
                }
              `}
              style={
                isActive
                  ? { backgroundColor: "#D2F1FC" }
                  : undefined
              }
            >
              <span className="text-xs">
                {dayNames[date.getDay()]}
              </span>
              <span className="text-base font-semibold">
                {date.getDate()}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
