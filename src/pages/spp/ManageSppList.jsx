import { useState } from "react"
import { useNavigate } from "react-router-dom"
import UniTable from "../../components/UniversalTable"
import Pagination from "../../components/Pagination"
import HeaderContent from "../../components/AdminComponent/HeaderContent"

import { dummySpp } from "../../data/dummySpp"
import { sppTableColumns } from "../../config/sppTableColumns"
import { SquarePen, ChevronDown } from "lucide-react"

const statusRenderer = (value, row) => {
  const isSudah = value === "Sudah"
  const nextStatus = isSudah ? "Belum" : "Sudah"

  return (
    <div className="dropdown dropdown-bottom">
      <label
        className={`px-2 py-1 flex gap-1 items-center cursor-pointer text-xs rounded
        ${
          isSudah
            ? "bg-[#C6F7D4] text-[#0F9E48]"
            : "bg-[#F8C7CD] text-[#B31221]"
        }`}
      >
        {value}
        <ChevronDown size={14} />
      </label>

      <ul className="p-1 text-xs bg-white shadow dropdown-content menu rounded-box w-28">
        <li>
          <button
            onClick={() => console.log("ubah status", row.noinduk, nextStatus)}
          >
            {nextStatus}
          </button>
        </li>
      </ul>
    </div>
  )
}

export default function ManageSppList() {
  const [page, setPage] = useState(1)
  const navigate = useNavigate()

  const perPage = 10
  const totalPages = Math.ceil(dummySpp.length / perPage)
  const paginatedData = dummySpp.slice((page - 1) * perPage, page * perPage)

  const columns = sppTableColumns(
    // Tagihan
    (row, value) => (
      <div className="flex items-center justify-between">
        <span>{value}</span>
        <div className="bg-[#3683FC] p-1 rounded-sm cursor-pointer">
          <SquarePen className="w-3 h-3 text-white" />
        </div>
      </div>
    ),
    // Action
    (row) => (
      <button
        className="px-3 py-1 bg-[#3683FC] text-white rounded-md text-xs cursor-pointer"
        onClick={() => navigate(`/spp/${row.noinduk}`)}
      >
        Detail Siswa
      </button>
    ),
    // Status
    statusRenderer
  )

  return (
    <div className="w-[96%] h-full mx-auto bg-white shadow-2xl rounded-md overflow-hidden mt-5 relative">
      <HeaderContent content="spp" />
      <div className="flex-1 px-3 h-[80%] overflow-y-auto ">
        <UniTable columns={columns} data={paginatedData} />
      </div>

      <div className="absolute bottom-0 flex items-center justify-between w-full p-3 bg-white">
        <p className="text-xs text-gray-600">
          Menampilkan {(page - 1) * perPage + 1}–
          {Math.min(page * perPage, dummySpp.length)} dari {dummySpp.length}
        </p>

        <Pagination
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </div>
    </div>
  )
}
