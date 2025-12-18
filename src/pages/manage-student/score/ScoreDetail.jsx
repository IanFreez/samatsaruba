import { useParams , useNavigate} from "react-router-dom"
import { useState } from "react"
import DetailBiodata from "../../../components/DetailBiodata"
import { dummyStudentScores } from "../../../data/dummyScoreStudent"
import AccordionTable from "../../../components/AccordionDetail"
import EditScore from "../../../components/EditScore"
import { scoreDetailColumn } from "../../../config/scoreColumn"
import { dummyNilai } from "../../../data/dummyNilai"
import { SquarePen } from "lucide-react"
import SuccessMassage from "../../../components/SuccessMassage"


export default function ScoreDetail() {
  const [showEditData, setShowEditData] = useState(false)
  const [dataEdit, setDataEdit] = useState(null)
  const [showSuccess, setShowSuccess] = useState(false)
  const navigate = useNavigate()
  const { noinduk } = useParams()
  const data = dummyStudentScores.find(
    (item) => item.noinduk === noinduk
  )

  if (!data) {
    return <p>Data tidak ditemukan</p>
  }

  // func edit data score/nilai
  const handleSaveEditData = () => {
    setShowEditData(false)
    setShowSuccess(true)

    setTimeout(() => {
      setShowSuccess(false)
    },3000)
  }

  
  const column = scoreDetailColumn(
    (row) => (
      <button
        className="px-3 py-1 bg-[#3683FC] text-white rounded-md text-xs cursor-pointer flex gap-2 items-center"
        onClick={() => {
          setShowEditData(true)
          setDataEdit(row)
        }}
      >
        <SquarePen size={12}/>
        <span>Edit Nilai</span>
      </button>
    )
  )
    console.log(dataEdit)
  return (
    <div className="w-full h-full space-y-2">
      <div className="text-xs h-max">
        <button
          onClick={() => navigate("/spp")}
          className="cursor-pointer hover:text-green-400"
        >
          Nilai Akademik
        </button>
        <span className="cursor-default"> {"> "}Detail Nilai Siswa</span>
      </div>
      <DetailBiodata detailData={data} openEditData={() => setShowEditData}  />
      <AccordionTable column={column} data={dummyNilai} semester={"Gasal"} year={"2025/2026"}/>
      <AccordionTable column={column} data={dummyNilai} semester={"Genap"} year={"2024/2025"} />
      
       {showEditData && (
                <div className="fixed top-0 left-0 z-30 flex items-center justify-center w-screen h-screen bg-black/50">
                  <EditScore closeForm={() => setShowEditData(false)} data={dataEdit} onSubmit={handleSaveEditData} />
                </div>
      )}
        <div className={`w-full absolute transition-all duration-300 ease-in-out  ${showSuccess ? "-top-4 opacity-100" : "-top-10 opacity-0"}`}>
          <SuccessMassage label="Data Berhasil Diperbarui" handleClose={() => setShowSuccess(false)}/>
        </div>

    </div>
  )
}
