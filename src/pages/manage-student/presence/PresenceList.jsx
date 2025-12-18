import { useState, useRef, useEffect } from "react"
import UniversalTable from "../../../components/UniversalTable"
import HeaderContent from "../../../components/AdminComponent/HeaderContent"
import Pagination from "../../../components/Pagination"
import { presenceReportsColumns } from "../../../config/reportsColumn"
import { dummyPresenceStudent } from "../../../data/dummyPresenceStudent"

export default function PresenceList() {
  const [page, setPage] = useState(1)

  // STATE KEHADIRAN PER SISWA
  const [presence, setPresence] = useState({})

  const perPage = 10
  const totalPages = Math.ceil(dummyPresenceStudent.length / perPage)

  const paginatedData = dummyPresenceStudent.slice(
    (page - 1) * perPage,
    page * perPage
  )

  const STATUS_OPTIONS = [
    { value: "hadir", label: "Hadir" },
    { value: "sakit", label: "Sakit" },
    { value: "alpha", label: "Alpha" },
    { value: "izin", label: "Izin" },
  ]

  /**
   * RENDERER STATUS
   * DIKIRIM KE presenceReportsColumns(status)
   * STRUKTUR TIDAK DIUBAH
   */
  const renderStatus = (_, row) => {
    const data = presence[row.noinduk] || { status: "", reason: "" }

    const izinRef = useRef(null)

    useEffect(() => {
      if (data.status === "izin") {
        izinRef.current?.focus()
      }
    }, [data.status])

    const setStatus = (status) => {
      setPresence((prev) => ({
        ...prev,
        [row.noinduk]: {
          ...prev[row.noinduk],
          status,
        },
      }))
    }

    const setReason = (reason) => {
      setPresence((prev) => ({
        ...prev,
        [row.noinduk]: {
          ...prev[row.noinduk],
          reason,
        },
      }))
    }

    return (
      <fieldset className="flex items-center gap-4 text-xs">
        {STATUS_OPTIONS.map((opt) => (
          <label
            key={opt.value}
            className="label cursor-pointer gap-2"
          >
            <input
              type="radio"
              name={`status-${row.noinduk}`}
              checked={data.status === opt.value}
              onChange={() => setStatus(opt.value)}
              className="
                radio radio-xs
                checked:bg-[#12BA44]
                checked:border-[#12BA44]
                checked:shadow-[inset_0_0_0_4px_#12BA44]
              "
            />
            <span className="label-text font-medium">
              {opt.label}
            </span>
          </label>
        ))}

        <input
          ref={izinRef}
          type="text"
          placeholder="Alasan izin"
          disabled={data.status !== "izin"}
          value={data.reason}
          onChange={(e) => setReason(e.target.value)}
          className="input input-bordered input-xs w-32"
        />
      </fieldset>
    )
  }

  const columns = presenceReportsColumns(renderStatus)

  return (
    <div className="bg-white p-3 rounded-lg border border-black/10 space-y-3">
      <HeaderContent content="listPresenceStudent" />

      <UniversalTable
        columns={columns}
        data={paginatedData}
      />

      <Pagination
        page={page}
        totalPages={totalPages}
        onChange={setPage}
      />
    </div>
  )
}
