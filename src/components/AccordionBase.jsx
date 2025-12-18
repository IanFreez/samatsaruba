import { useState } from "react"
import { ChevronDown } from "lucide-react"

export default function AccordionBase({
  title,
  children,
  defaultOpen = false,
}) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="rounded-2xl bg-white shadow-sm border border-black/10 mb-3">
      {/* Header */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full cursor-pointer flex items-center justify-between px-4 py-3 text-left"
      >
        <span className="font-semibold text-sm md:text-base">
          {title}
        </span>

        <ChevronDown
          size={20}
          className={`transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Content */}
      {open && (
        <div className="px-4 pb-4">
          {children}
        </div>
      )}
    </div>
  )
}
