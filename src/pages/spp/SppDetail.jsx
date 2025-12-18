import { useParams, useNavigate } from "react-router-dom"
import DetailBiodata from "../../components/DetailBiodata"
import HeaderContent from "../../components/AdminComponent/HeaderContent"
import UniversalTable from "../../components/UniversalTable"
import Pagination from "../../components/Pagination"
import EditData from "../../components/EditData"
import { useState } from "react"
import { dummyDetailSpp } from "../../data/dummyDetailSpp"
import { dummySpp } from "../../data/dummySpp"
import { dummySiswa } from "../../data/dummySiswa"
import { detailSppTableColumns } from "../../config/sppTableColumns"

export default function SppDetail() {
  const [openForm, setOpenForm] = useState(false)
  const [page, setPage] = useState(1)
  const [unpaidOnly, setUnpaidOnly] = useState(false)
  const { noinduk } = useParams()
  const navigate = useNavigate()
  const perPage = 10
  const totalPages = Math.ceil(dummyDetailSpp.length / perPage)
  const paginatedData = dummyDetailSpp.slice((page - 1) * perPage, page * perPage)

  console.log(openForm)

  const data = dummySpp.find((d) => d.noinduk === noinduk)
  console.log(data)

  if (!data) return <p className="p-4">Data tidak ditemukan</p>

  const columns = detailSppTableColumns(
    (value) => (
      <div
        className={`px-2 py-1 text-center text-[0.8vw] rounded font-medium ${
          value === "Sudah"
            ? "bg-[#C6F7D4] text-[#0F9E48]"
            : "bg-[#F8C7CD] text-[#B31221]"
        }`}
      >
        {value}
      </div>
    ),
  )

  return (
    <div className="p-6 space-y-2">
      <div className="text-xs h-max">
        <button
          onClick={() => navigate("/spp")}
          className="cursor-pointer hover:text-green-400"
        >
          Manajemen SPP
        </button>
        <span className="cursor-default"> {"> "}Detail Siswa</span>
      </div>
      <DetailBiodata detailData={data} openEditData={() => setOpenForm(true)}/>
      <div className="flex flex-col w-full h-[60%] text-sm bg-white p-5 shadow-md">
        <HeaderContent action={() => setUnpaidOnly(!unpaidOnly)} actionState={unpaidOnly} content="detail-spp" />
        <UniversalTable columns={columns} data={paginatedData} />
        <Pagination page={page} totalPages={totalPages} onPageChange={setPage}/>
      </div>
       {openForm && (
              <div className="fixed w-screen h-screen top-0 left-0 flex items-center justify-center bg-black/50 z-50">
          <EditData closeForm={() => setOpenForm(false)} data={dummySiswa} />
              </div>
            )}
    </div>
  )
}
