import { useEffect, useRef } from "react"

export default function PresenceStatusCell({
  value,
  onChange,
  reason,
  onReasonChange,
  rowId,
}) {
  const izinRef = useRef(null)

  useEffect(() => {
    if (value === "izin") {
      izinRef.current?.focus()
    }
  }, [value])

  const options = ["hadir", "sakit", "alpha", "izin"]

  return (
    <div className="flex items-center gap-2 text-xs">
      {options.map((opt) => (
        <label key={opt} className="flex items-center gap-1 cursor-pointer">
          <input
            type="radio"
            name={`status-${rowId}`}
            className="radio radio-xs"
            checked={value === opt}
            onChange={() => onChange(opt)}
          />
          {opt}
        </label>
      ))}

      <input
        ref={izinRef}
        type="text"
        placeholder="Alasan izin"
        className="input input-bordered input-xs w-32"
        disabled={value !== "izin"}
        value={reason}
        onChange={(e) => onReasonChange(e.target.value)}
      />
    </div>
  )
}
