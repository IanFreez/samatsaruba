import { Search, Plus, Download, Funnel, FileInput } from "lucide-react"
import { useState, useRef } from "react"
import { BaseFilter, CustomFilter } from "../BaseFilter"
import {
  userOptions,
  classOptions,
  tagihanOptions,
  monthOptions,
  mapelOptions,
} from "../../data/filterData"
import { formatReadableDate } from "../../utils/Utilities"


export default function HeaderContent({ openForm, content, action, actionState }) {
  const [userFilter, setUserFilter] = useState("Semua")
  const [classFilter, setClassFilter] = useState("Kelas")
  const [tagihanFilter, setTagihanFilter] = useState("Tagihan")
  const [monthFilter, setMonthFilter] = useState("Bulan")
  const [mapelFilter, setMapelFilter] = useState("Mapel")
  const [dateFilter, setDateFilter] = useState("")
  const [isOn, setIsOn] = useState(true)


  const list = userOptions.filter((item) => item !== userFilter)
  const listClass = classOptions.filter((item) => item !== classFilter)
  const listTagihan = tagihanOptions.filter((item) => item !== tagihanFilter)
  const listMonth = monthOptions.filter((item) => item !== monthFilter)
  const listMapel = mapelOptions.filter((item) => item !== mapelFilter)

  const isDetail = content?.startsWith("detail")


  const fileInputRef = useRef(null)

  return (
    <div className="flex flex-col  w-full h-max">
      <div className="w-full flex items-center justify-between  p-3 h-max">
        {/* Title */}
        <h1 className="text-lg font-semibold">
          {isDetail && "Detail "}
          Data
          {content == "homeAdmin" && " Pengguna"}
          {(content == "spp" || content == "spp-reports") && " SPP Siswa"}
          {(content == "studentPresence-reports" || content == "listPresenceStudent") &&  " Absensi Siswa"}
          {content == "score-reports" && " Nilai Siswa"}
          {content == "schedule-reports" && " Jadwal Aktif"}
          {content == "teacherPresence-reports" && " Absensi Guru"}
          {content == "homeTU" && " Pembayaran SPP Siswa Belum Terbayar"}
          {content == "detail-spp" && " Pembayaran SPP Siswa"}
          {content == "score" && " Nilai Siswa"}
          {content == "listBiodataEducators" && " Guru"}
          {content == "scheduleList" && " Jadwal Guru"}
        </h1>
        {/* Filter home admin*/}
        {content == "homeAdmin" && (
          <BaseFilter
            currentData={userFilter}
            setCurrentData={setUserFilter}
            listData={list}
          />
        )}
        {/* Searchbar */}
        {(content != "schedule-reports" && content != "homeTU" && content != "detail-spp") && (
          <label
            className={`flex items-center text-sm rounded-3xl input h-max py-2 px-3 ${
              (content == "studentPresence-reports" ||
              content == "teacherPresence-reports" || content== "score")
                ? "w-[68%]"
                : content == "score-reports"
                ? "w-[63%]"
                : " w-[55%]"
            }`}
          >
            <Search className="w-4 h-4" />
            <input
              type="search"
              required
              placeholder="Pencarian"
              className="placeholder:text-gray-500"
            />
          </label>
        )}
         {/* filter popup*/}
            {(content == "score" ||  content=="listBiodataStudents" || content== "scheduleList") && (
              <div onClick={action} className="bg-[#C0CADD] text-sm flex gap-2 py-1 px-3 rounded-md items-center">
                
                <span>Filter</span>
                <Funnel size={13} />
              </div>
        )}
        {/* Add Button */}
        {(content === "homeAdmin" || content=="listBiodataStudents" || content == "listBiodataEducators" || content == "scheduleList") && (
          <button
            className="text-white btn bg-[#12BA44] flex items-center justify-between tracking-wider text-xs rounded-lg"
            type="button"
            onClick={openForm}
          >
            <Plus className="w-5 h-5" />
            <span>Tambah {content == "homeAdmin" ? "Akun" : content == "listBiodataStudents" ? "Data Siswa" : content == "listBiodataEducators" ? "Data Guru" : content == "scheduleList" ? "Jadwal" : ""}</span>
          </button>
        )}

        {/* all filter for data spp */}
        {(content == "spp" ||
          content == "spp-reports" ||
          content == "studentPresence-reports" ||
          content == "score-reports" ||
          content == "schedule-reports" ||
          content == "teacherPresence-reports" ||
          content == "homeTU") && (
          <div className="flex gap-2 items-center">
            {/* Filter Class*/}
            {content != "studentPresence-reports" &&
              content != "teacherPresence-reports" &&
              content != "homeTU" && (
                <BaseFilter
                  currentData={classFilter}
                  setCurrentData={setClassFilter}
                  listData={listClass}
                />
              )}

            {/* Tagihan Class */}
            {content == "spp" && (
              <BaseFilter
                currentData={tagihanFilter}
                setCurrentData={setTagihanFilter}
                listData={listTagihan}
              />
            )}

            {/* Month Class */}
            {(content === "spp" ||
              content == "spp-reports" ||
              content == "homeTU") && (
              <BaseFilter
                currentData={monthFilter}
                setCurrentData={setMonthFilter}
                listData={listMonth}
              />
            )}

            {/* download btn */}
            {content != "spp" && content != "homeTU" && (
              <button className="btn bg-[#3683FC] btn-xs p-3 py-3 text-white font-normal">
                <Download size={14} />
                Download
              </button>
            )}
          </div>
          )}
        {/* toggle on off */}
        {content == "detail-spp" && (
          <div className="flex text-sm items-center gap-3">
            <span>Hanya Belum Terbayar</span>
             <button
            type="button"
            onClick={action}
            className={`relative w-14 h-7 rounded-full p-1 text-xs border border-black/10 cursor-pointer
              transition-colors duration-300
              ${actionState ? "bg-[#187CFF]" : "bg-[#f5f2ff]"}
            `}
          >
            {/* BULAT PUTIH */}
            <div
              className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white
                transition-transform duration-300 ease-in-out
                ${actionState ? "translate-x-7" : "translate-x-0"}
              `}
            />

            {/* TEXT */}
            <span
              className={`absolute inset-0 flex items-center
                ${actionState ? "justify-start pl-2 text-white" : "justify-end pr-2 text-gray-500"}
                transition-all duration-300
              `}
            >
              {actionState ? "On" : "Off"}
            </span>
            </button>
           
         </div>


        )}
        {/* import csv */}
        {(content == "listPresenceStudent" || content == "educatorPresence") && (
          <div
            className="flex items-center gap-2 px-4 py-2 bg-[#12BA44] text-white rounded cursor-pointer text-xs hover:bg-[#0F9E48]"
            onClick={() => fileInputRef.current.click()} // trigger click
          >
            {/* Hidden file input */}
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept=".csv"
              onChange={(e) => {
                const file = e.target.files[0]
                if (file && action) action(file) // panggil callback dari parent
              }}
            />
            <FileInput size={14} className="pointer-events-none" />
            <span>Import CSV</span>
          </div>
        )}

        
      </div>
      {/* Custom Filter */}
      {(content == "studentPresence-reports" ||
        content == "teacherPresence-reports" || content == "listPresenceStudent" || content == "educatorPresence") && (
        <div className="flex items-center flex-wrap gap-4">
          {/* Tanggal */}
          <CustomFilter
            type="date"
            label="Pilih Tanggal"
            currentData={dateFilter}
            setCurrentData={setDateFilter}
            placeholder="Pilih Tanggal"
            formatDate={formatReadableDate}
            bgCustom={"#FFE372"}
          />

          {/* Kelas */}
          <CustomFilter
            type="select"
            currentData={classFilter}
            setCurrentData={setClassFilter}
            listData={listClass}
            placeholder="Pilih Kelas"
            bgCustom={"#B3C3FF"}
          />

          {/* Mapel */}
          <CustomFilter
            type="select"
            currentData={mapelFilter}
            setCurrentData={setMapelFilter}
            listData={listMapel}
            placeholder="Pilih Mapel"
            bgCustom={"#B3FFB7"}
          />
        </div>
        )}
      
    </div>
  )
}
