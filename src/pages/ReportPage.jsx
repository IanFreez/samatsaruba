import Navbar from "../components/Navbar"
import Header from "../components/Header"
import UniversalTable from "../components/UniversalTable"
import FilterReports from "../components/FilterReports"
import HeaderContent from "../components/AdminComponent/HeaderContent"
import Pagination from "../components/Pagination"
import { dummySpp } from "../data/dummySpp"
import { dummyPresenceStudent } from "../data/dummyPresenceStudent"
import { dummyStudentScores } from "../data/dummyScoreStudent"
import { dataSchedule, pivotSchedule } from "../data/dataSchedule"
import { dummyPresenceTeacher } from "../data/dummyPresenceTeacher"
import {
  sppReportsColumns,
  presenceReportsColumns,
  scoreReportsColumns,
  scheduleColumns,
  presenceTeacherColumns,
} from "../config/reportsColumn"
import { daysList, scheduleTime } from "../data/filterData"
import { useState, useEffect } from "react"

export default function ReportPage() {
  const [filterTable, setFilterTable] = useState("spp")
  const [page, setPage] = useState(1)

  const perPage = 10
  const totalPages = Math.ceil(dummySpp.length / perPage)
  const paginatedDataSPP = dummySpp.slice((page - 1) * perPage, page * perPage)
  const paginatedDataPresenceStudent = dummyPresenceStudent.slice(
    (page - 1) * perPage,
    page * perPage
  )
  const paginatedDataScoreStudent = dummyStudentScores.slice(
    (page - 1) * perPage,
    page * perPage
  )

  const paginatedDataPresenceTeacher = dummyPresenceTeacher.slice(
    (page - 1) * perPage,
    page * perPage
  )

  // SPP ----- Reports
  const sppColumns = sppReportsColumns(
    // Tagihan
    (row, value) => (
      <div className="flex w-full justify-between items-center" id={row}>
        <span className="">{value}</span>
      </div>
    ),
    // Status
    (value) => (
      <div
        className={`px-2 py-1 flex gap-1 w-max items-center cursor-pointer   text-center text-[0.8vw] rounded font-medium ${
          value === "Sudah"
            ? "bg-[#C6F7D4] text-[#0F9E48]"
            : "bg-[#F8C7CD] text-[#B31221]"
        }`}
      >
        {value}
      </div>
    )
  )

  // Presence Students ----- Reports
  const presenceStudentsColumns = presenceReportsColumns(
    // Status
    (value) => (
      <div
        className={`px-2 py-1 flex gap-1 w-max items-center cursor-pointer   text-center text-[0.8vw] rounded font-medium ${
          value === "Sudah"
            ? "bg-[#C6F7D4] text-[#0F9E48]"
            : "bg-[#F8C7CD] text-[#B31221]"
        }`}
      >
        {value}
      </div>
    )
  )

  // Score Students ------- Reports
  const scoreStudentsColumns = scoreReportsColumns(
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
    )
  )

  // Schedule --------- Reports
  const scheduleData = pivotSchedule(dataSchedule, scheduleTime, daysList)

  // Presence Teacher ----- Reports
  const presenceTeachersColumns = presenceTeacherColumns(
    // Status
    (value) => (
      <div
        className={`px-2 py-1 flex gap-1 w-max items-center cursor-pointer   text-center text-[0.8vw] rounded font-medium ${
          value === "Sudah"
            ? "bg-[#C6F7D4] text-[#0F9E48]"
            : "bg-[#F8C7CD] text-[#B31221]"
        }`}
      >
        {value}
      </div>
    )
  )

  // Condition Data & Columns
  const [columnsTable, setColumnsTable] = useState(sppColumns)
  const [dataTable, setDataTable] = useState(paginatedDataSPP)
  const [content, setContent] = useState(filterTable)

  useEffect(() => {
    switch (filterTable) {
      case "spp":
        setColumnsTable(sppColumns)
        setDataTable(paginatedDataSPP)
        setContent("spp-reports")
        break

      case "student-presence":
        setColumnsTable(presenceStudentsColumns)
        setDataTable(paginatedDataPresenceStudent)
        setContent("studentPresence-reports")
        break

      case "student-score":
        setColumnsTable(scoreStudentsColumns)
        setDataTable(paginatedDataScoreStudent)
        setContent("score-reports")
        break

      case "teacher-schedule":
        setColumnsTable(scheduleColumns)
        setDataTable(scheduleData)
        setContent("schedule-reports")
        break

      case "teacher-presence":
        setColumnsTable(presenceTeachersColumns)
        setDataTable(paginatedDataPresenceTeacher)
        setContent("teacherPresence-reports")

        break

      default:
        setColumnsTable(sppColumns)
        setDataTable(paginatedDataSPP)
    }
  }, [filterTable])

  return (
    <div className="flex w-screen h-screen p-0 m-0 overflow-hidden ">
      <nav className="md:w-[20%] w-screen md:static h-screen fixed">
        <Navbar />
      </nav>
      <main className="bg-[#F8F9FC] gap-5 w-[80%] flex flex-col items-center">
        {/* header */}
        <header className="w-full">
          <Header />
        </header>
        {/* main content */}
        <div className="w-[96%] h-[70%]">
          {/* Title & filter*/}
          <div className="flex flex-col gap-3">
            <h1 className="font-medium text-lg">Laporan</h1>
            {/* filter */}
            <FilterReports state={filterTable} setState={setFilterTable} />
          </div>

          {/* Tabel data */}
          <div className="w-full h-[100%] flex flex-col gap-2 bg-white shadow-2xl rounded-md p-3 mt-3">
            <HeaderContent
              // openForm={() => setOpenForm(true)}
              content={content}
            />
            <UniversalTable columns={columnsTable} data={dataTable} />
            <div>{/* <Pagination /> */}</div>
          </div>
        </div>
      </main>
    </div>
  )
}
