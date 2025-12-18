import { CalendarDays, ChevronDown } from "lucide-react"
import { useEffect, useRef } from "react"
import flatpickr from "flatpickr"
import "flatpickr/dist/flatpickr.min.css"

export function BaseFilter({ currentData, setCurrentData, listData }) {
  return (
    <div className="text-sm cursor-pointer dropdown">
      <div
        tabIndex={0}
        role="button"
        className="p-0 m-1 rounded-sm  py-1 bg-[#C0CADD] px-3 text-xs  items-center gap-1 flex justify-between"
      >
        {currentData}
        <ChevronDown size={16} />
      </div>

      <ul
        tabIndex={-1}
        className="p-2 shadow-sm dropdown-content menu bg-base-100 rounded-box z-1 w-52"
      >
        {listData.map((item) => (
          <li key={item}>
            <button
              onClick={() => setCurrentData(item)}
              className="text-xs text-left"
            >
              {item}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function CustomFilter({
  type = "select",
  currentData,
  setCurrentData,
  listData,
  bgCustom,
  placeholder = "",
  formatDate,
}) {
  const dateInputRef = useRef(null)
  const fpInstance = useRef(null)
  const dropdownRef = useRef(null)

  // format display
  const displayValue =
    type === "date" && typeof formatDate === "function"
      ? formatDate(currentData)
      : currentData

  // setup flatpickr
  useEffect(() => {
    if (type === "date" && dateInputRef.current) {
      fpInstance.current = flatpickr(dateInputRef.current, {
        dateFormat: "Y-m-d",
        defaultDate: currentData || null,
        onChange: (selected, dateStr) => setCurrentData(dateStr),
        appendTo: dateInputRef.current.parentElement, // ⬅️ penting
        position: "above",
      })
    }
  }, [])

  return (
    <div className="relative text-sm cursor-pointer dropdown flex items-center gap-2 ">
      {/* Label kiri */}
      <span>{placeholder}</span>

      {/* Button utama */}
      <div
        ref={dropdownRef}
        tabIndex={0}
        role="button"
        style={{ backgroundColor: bgCustom }}
        className="p-0 m-1 rounded-sm py-1 px-2 text-xs items-center gap-1 flex justify-between"
        onClick={() => {
          if (type === "date") fpInstance.current?.open()
        }}
      >
        <span>{displayValue || placeholder}</span>

        {type === "date" ? (
          <CalendarDays size={14} />
        ) : (
          <ChevronDown size={16} />
        )}
      </div>

      {/* Dropdown untuk select, bukan date */}
      {type !== "date" && (
        <ul
          tabIndex={-1}
          className="p-2 shadow-sm dropdown-content menu bg-base-100 rounded-box z-1 w-52 top-10 left-20"
        >
          {listData?.map((item) => (
            <li key={item}>
              <button
                onClick={() => {
                  setCurrentData(item)
                  dropdownRef.current?.blur() // ⬅️ auto close
                }}
                className="text-xs text-left"
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Hidden input for flatpickr */}
      {type === "date" && (
        <input
          ref={dateInputRef}
          type="text"
          className="absolute opacity-0 pointer-events-none"
        />
      )}
    </div>
  )
}
