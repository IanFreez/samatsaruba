import { Link } from "react-router-dom"
import { useState } from "react"
import CardInfoSecondVersion from "../../../components/CardInfoSecondVersion"
import { NotepadText, Trophy, SquarePen } from "lucide-react"
import UniversalTable from "../../../components/UniversalTable"
import HeaderContent from "../../../components/AdminComponent/HeaderContent"
import { dummyStudentScores } from "../../../data/dummyScoreStudent"
import { scoreColumn } from "../../../config/scoreColumn"
import { useNavigate } from "react-router-dom"



export default function ScoreList() {
  const navigate = useNavigate()
  const [openFilter, setOpenFilter] = useState(false)
  const [page, setPage] = useState(1)
  const perPage = 10
  const totalPages = Math.ceil(dummyStudentScores.length / perPage)
  const paginatedData = dummyStudentScores.slice(
      (page - 1) * perPage,
      page * perPage
  )
  
  // Score Students ------- Reports
  const scoreColumns = scoreColumn(
    // Photo
    (value) => (
      <div className="w-30 h-30">
        <img src={value} className="w-full h-full" />
      </div>
    ),
    // Status
    (value) => (
      <div
        className={`px-2 py-1 flex gap-1 w-[80%] text-center justify-center items-center cursor-pointer  text-[0.8vw] rounded font-medium ${
          value === "Aktif"
            ? "bg-[#C6F7D4] text-[#0F9E48]"
            : "bg-[#F8C7CD] text-[#B31221]"
        }`}
      >
        {value}
      </div>
    ),
    (row) => (
      <button
        className="px-3 py-1 bg-[#3683FC] text-white rounded-md text-xs cursor-pointer flex gap-2 items-center"
        onClick={() => navigate(row.noinduk)}
      > 
        <SquarePen size={12}/>
        <span>Edit Nilai</span>
      </button>
    ),
  )
  // dummy data
  const mapel = 15
  const ApredicatStudent = 215
  const CDpredicatStudent = 15

  return (
    <div className="w-full h-full space-y-4">
      {/* info  */}
      <div className="flex w-full justify-between">
        <div className="w-[32%]">
          <CardInfoSecondVersion data={mapel} label="Mata Pelajaran" Icon={NotepadText} bgColor="bg-gradient-to-br from-[#12BA44] to-[#0B782B]" />
        </div>
        <div className="w-[32%]">
          <CardInfoSecondVersion data={ApredicatStudent} label="Siswa Predikat A" Icon={Trophy} bgColor="bg-gradient-to-br from-[#0464FB] to-[#0545AA]" />
       </div>
        <div className="w-[32%]">
          <CardInfoSecondVersion data={CDpredicatStudent} label="Siswa Predikat C&D" Icon={NotepadText} bgColor="bg-gradient-to-br from-[#E02D3C] to-[#9E101C]" />
        </div>
      </div>
      {/* table */}
      <div className="w-full bg-white h-[75%] shadow-md p-2">
        <HeaderContent content="score" action={()=> setOpenFilter(true)}/>
        <UniversalTable columns={scoreColumns} data={paginatedData}/>

      </div>
    </div>
  )
}
