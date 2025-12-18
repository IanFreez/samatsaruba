export default function FilterReports({state, setState}) {
  return (
    <div className="flex  items-center text-sm h-max w-full bg-white rounded-md shadow-md p-2">
                  <button className={`btn  rounded-none w-[20%] ${state == "spp" ? "bg-[#12BA44]/100 rounded-md text-white" : "bg-white hover:text-white hover:bg-[#12BA44]/80 hover:rounded-md"}`} type="button" onClick={()=> setState("spp")} >SPP Siswa</button>
                  <button  className={`btn  rounded-none w-[20%] ${state == "student-presence" ? "bg-[#12BA44]/100 rounded-md text-white" : "bg-white hover:text-white hover:bg-[#12BA44]/80 hover:rounded-md"}`}  type="button" onClick={()=> setState("student-presence")} >Absensi Siswa</button>
                  <button   className={`btn  rounded-none w-[20%] ${state == "student-score" ? "bg-[#12BA44]/100 rounded-md text-white" : "bg-white hover:text-white hover:bg-[#12BA44]/80 hover:rounded-md"}`} type="button" onClick={()=> setState("student-score")} >Nilai Siswa</button>
                  <button   className={`btn  rounded-none w-[20%] ${state == "teacher-schedule" ? "bg-[#12BA44]/100 rounded-md text-white" : "bg-white hover:text-white hover:bg-[#12BA44]/80 hover:rounded-md"}`} type="button" onClick={()=> setState("teacher-schedule")} >Jadwal Guru</button>
                  <button   className={`btn  rounded-none w-[20%] ${state == "teacher-presence" ? "bg-[#12BA44]/100 rounded-md text-white" : "bg-white hover:text-white hover:bg-[#12BA44]/80 hover:rounded-md"}`} type="button" onClick={()=> setState("teacher-presence")} >Absensi Guru</button>
                </div>
  )
}