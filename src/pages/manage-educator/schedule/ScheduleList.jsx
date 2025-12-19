import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"
import HeaderContent from "../../../components/AdminComponent/HeaderContent"
import UniversalTable from "../../../components/UniversalTable"
import Pagination from "../../../components/Pagination"
import {  dataEducatorsColumns } from "../../../config/dataStudentsColumns"
import { dummyListEducators } from "../../../data/dummyListStudent"
import { SquarePen, Trash2 } from "lucide-react"
import ConfirmDelete from "../../../components/ConfirmDelete"
import WeekDatePicker from "../../../components/WeekDatePicker";
import AddNewSchedule from "../../../components/AddNewSchedule"
import SuccessMassage from "../../../components/SuccessMassage"

export default function ScheduleList() {
  const [selectedDate, setSelectedDate] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false)

  const [page, setPage] = useState(1)
  const [showConfirmDelete, setShowConfirmDelete] = useState(false)
  const [showFormAddData, setShowFormAddData] = useState(false)
  const [selectedData, setSelectedData] = useState(null)
  const perPage = 10
    const totalPages = Math.ceil(dummyListEducators.length / perPage)
  const paginatedData = dummyListEducators.slice((page - 1) * perPage, page * perPage)
  const navigate = useNavigate()
  
  const columns = dataEducatorsColumns(
  (value) => (
      <div className="w-30 h-30">
        <img src={value} className="w-full h-full" />
      </div>
    ),
    (value) => (
      <div
        className={`px-2 py-1 text-center text-[0.8vw] rounded font-medium ${
          value === "Aktif"
            ? "bg-[#C6F7D4] text-[#0F9E48]"
            : "bg-[#F8C7CD] text-[#B31221]"
        }`}
      >
        {value}
      </div>
    ),
    (row) => (
      <div className="flex flex-col gap-2">
      <button
        className="px-3 py-1 bg-[#3683FC] text-white rounded-md text-xs cursor-pointer flex items-center gap-2"
        onClick={() => navigate(`/students/biodata/${row.noinduk}`)}
      >
        <SquarePen size={14}/>  Detail 
        </button>
      <button
        className="px-3 py-1 bg-[#E02D3C] text-white rounded-md text-xs cursor-pointer flex items-center gap-2"
          onClick={() => {
            setShowConfirmDelete(true)
            setSelectedData(row)
        }}
      >
          <Trash2 size={14} /> Hapus 
        </button>
      </div>
    ),
  )

  const handleSubmit = () => {
    setShowFormAddData(false)
    setShowSuccess(true)
      setTimeout(() => {
    setShowSuccess(false)
  }, 3000) 
  }

  // handledelete data
  const handleDeleteData = (data) => {
    setShowConfirmDelete(false)
    console.log(data.nama + "dihapus") 
  }
  return (
    <div className="w-full h-full space-y-2">
       <WeekDatePicker selectedDate={selectedDate} onChange={setSelectedDate}/>
      {/* Main content */}
              <div className="w-full h-full bg-white shadow-2xl rounded-md flex flex-col overflow-hidden">
                <HeaderContent
                  openForm={() => setShowFormAddData(true)}
                  content="listBiodataEducators"
                />
              
                {/* Table Area */}
                <div className="flex flex-col flex-1 overflow-hidden">
                  <div className="flex-1 px-3 overflow-y-auto">
                    <UniversalTable columns={columns} data={paginatedData} />
                  </div>
                  {dummyListEducators.length !== 0 && (
                    <div className="flex items-center justify-between w-full p-3">
                      <p className="px-2 mt-2 text-xs text-gray-600">
                        Menampilkan {(page - 1) * perPage + 1} –{" "}
                        {Math.min(page * perPage, dummyListEducators.length)} dari{" "}
                        {dummyListEducators.length}
                      </p>
                      <Pagination
                        page={page}
                        totalPages={totalPages}
                        onPageChange={setPage}
                      />
                    </div>
                  )}
                </div>
      </div>
      {showConfirmDelete && (
        <div className="fixed w-screen h-screen top-0 left-0 right-0 bg-black/50 z-50 flex items-center justify-center">
        <ConfirmDelete handleClose={()=>setShowConfirmDelete(false)} handleConfirm={() => handleDeleteData(selectedData)}/>
      </div>
      )}

      {showFormAddData && (
        <div className="fixed w-screen h-screen top-0 left-0 right-0 bg-black/50 z-50 flex items-center justify-center">
        <AddNewSchedule closeForm={()=> setShowFormAddData(false)} onSubmit={handleSubmit}/>
      </div>
      )}

       {/* Success Notification */}
            <div
              className={`w-full absolute transition-all duration-300 ease-in-out ${
                showSuccess ? "top-18 opacity-100" : "top-10 opacity-0"
              }`}
            >
              <SuccessMassage
                label="Data berhasil diperbarui"
                handleClose={() => setShowSuccess(false)}
              />
            </div>
    </div>
  )
}
