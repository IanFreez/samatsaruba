import HomeLayout from "../../components/HomeLayout"
import PresenceChart from "../../components/PresenceChart"
import  CardInfo  from "../../components/CardInfo"
import DatePicker from "../../components/DatePicker"
import Pagination from "../../components/Pagination"
import UniversalTable from "../../components/UniversalTable"
import HeaderContent from "../../components/AdminComponent/HeaderContent"
import { formatThousandInteger } from "../../utils/Utilities"
import { useState, useContext, useEffect } from "react"
import { dummySpp } from "../../data/dummySpp"
import { dummyStudents } from "../../data/dummyUsers"
import { sppReportsColumns } from "../../config/reportsColumn"
import StudentGenderCard from "../../components/StudentGenderCard"
import { AuthContext } from "../../context/AuthContext"
// data chart
import { presenceInWeek } from "../../data/dummyPresenceStudent"
// icon info
import StudentIcon from "../../assets/student.svg?react"
import TeacherIcon from "../../assets/teacher.svg?react"
import UnpaidSppicon from "../../assets/unpaid-spp.svg?react"
import { debugRoleRequest } from "../../config/debugFile"

const getSelectedColumns = (status) => {
  const allColumns = sppReportsColumns(undefined, status)

  const selectedKeys = ["nama", "noinduk", "kelas", "bulan", "status"]

  return selectedKeys
    .map((key) => allColumns.find((col) => col.key === key))
    .filter(Boolean)
}

export default function HomeTU() {
  const { user, role } = useContext(AuthContext)
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [page, setPage] = useState(1)
  const totalStudents = formatThousandInteger(2487)
  const totalTeacher = formatThousandInteger(245)
  const unpaidSpp = formatThousandInteger(64)
  const perPage = 10
  const columns = getSelectedColumns((value) => (
    <div
      className={`px-2 py-1 text-center text-[0.8vw] rounded font-medium ${
        value === "Sudah"
          ? "bg-[#C6F7D4] text-[#0F9E48]"
          : "bg-[#F8C7CD] text-[#B31221]"
      }`}
    >
      {value}
    </div>
  ))

  console.log(user)
  console.log(role)

  const selectedData = dummySpp.map((item) =>
    Object.fromEntries(columns.map(({ key }) => [key, item[key]]))
  )

  console.log(columns)
  console.log(selectedData)

  const totalPages = Math.ceil(selectedData.length / perPage)
  const paginatedData = selectedData.slice((page - 1) * perPage, page * perPage)

  useEffect(() => {
  debugRoleRequest().then((res) => {
    console.log("🔥 DEBUG ROLE RESULT:", res)
  })
}, [])

  return (
    <HomeLayout>
      <div className="flex justify-between w-full h-full ">
        {/* left side */}
        <div className="w-[63%] rounded-md h-full flex flex-col gap-3">
          {/* chart */}
          <div className="w-full ">
            <PresenceChart data={presenceInWeek} />
          </div>
          <div className="flex flex-col w-full h-full bg-white rounded-md shadow-2xl ">
            <HeaderContent content="homeTU" />
            <div className="flex flex-col flex-1 overflow-hidden">
              <div className="flex-1 px-3 overflow-y-auto">
                <UniversalTable columns={columns} data={paginatedData} />
              </div>
              {selectedData.length !== 0 && (
                <div className="flex items-center justify-between w-full p-3">
                  <p className="px-2 mt-2 text-xs text-gray-600">
                    Menampilkan {(page - 1) * perPage + 1} –{" "}
                    {Math.min(page * perPage, selectedData.length)} dari{" "}
                    {selectedData.length}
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
        </div>
        {/* right side */}
        <div className="w-[35%] rounded-md  h-max  flex flex-col gap-3">
          <DatePicker selectedDate={selectedDate} onChange={setSelectedDate} />
          <CardInfo
            data={totalStudents}
            label="Total Siswa"
            icon={StudentIcon}
            bgColor="bg-gradient-to-br from-[#12BA44] to-[#0B782B]"
          />
          <CardInfo
            data={totalTeacher}
            label="Data Guru"
            icon={TeacherIcon}
            bgColor="bg-gradient-to-br from-[#0464FB] to-[#0545AA]"
          />
          <CardInfo
            data={unpaidSpp}
            label="Belum Bayar SPP"
            icon={UnpaidSppicon}
            bgColor="bg-gradient-to-br from-[#E02D3C] to-[#9E101C]"
          />
          <StudentGenderCard students={dummyStudents} />
        </div>
      </div>
    </HomeLayout>
  )
}
