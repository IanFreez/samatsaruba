import { ChevronLeft, ChevronRight } from "lucide-react"

export default function Pagination({ pagination, onChange }) {
  if (!pagination || pagination.totalPages <= 1) return null

  const { page, totalPages } = pagination

  return (
    <div className="flex items-center gap-2 text-xs mt-4">
      <button
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
        className="px-2 py-2 border rounded cursor-pointer disabled:opacity-40"
      >
        <ChevronLeft size={16} />
      </button>

      {Array.from({ length: totalPages }, (_, i) => {
        const p = i + 1
        return (
          <button
            key={p}
            onClick={() => onChange(p)}
            className={`px-3 py-2 border rounded cursor-pointer
              ${p === page ? "bg-[#3758f9] text-white" : "bg-white"}`}
          >
            {p}
          </button>
        )
      })}

      <button
        disabled={page === totalPages}
        onClick={() => onChange(page + 1)}
        className="px-2 py-2 cursor-pointer border rounded disabled:opacity-40"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  )
}
