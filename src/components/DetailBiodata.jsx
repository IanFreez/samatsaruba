import {
  SquarePen,
  User,
  PhoneCall,
  BookOpen,
  Phone,
  UserRound,
} from "lucide-react"

export default function DetailBiodata({ detailData , openEditData}) {
  return (
    <div className="flex w-full gap-5 px-4 py-3 bg-white rounded-md shadow-md h-max">
      {/* photo */}
      <div className="w-[10%] ">
        <img src="/foto.jpeg" className="w-full h-full rounded-lg" />
      </div>
      {/* detail */}
      <div className="w-[90%] h-max flex flex-col gap-2">
        {/* title and btn edit */}
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-semibold tracking-wider">
            JEKI GUNAWAN - 7A
          </h1>
          {/* edit and status  */}
          <div className="flex gap-2 text-xs">
            <button className="flex items-center gap-1 bg-[#3683FC] text-white rounded-md py-1 px-3 cursor-pointer" onClick={openEditData}>
              <SquarePen size={12} />
              <span>Edit Data</span>
            </button>
            <span className="bg-[#9DF2A7] text-[#10A33C] rounded-md py-1 px-3">
              Aktif
            </span>
          </div>
        </div>
        {/* detail data */}
        <div className="flex w-full gap-5 text-xs">
          <span>No Induk : {detailData.noinduk} </span>
          <span>Kelas : {detailData.kelas}</span>
          <span>Tahun Masuk : 2022</span>
          <span>Semester : Gasal</span>
        </div>
        {/* contact */}
        <div className="flex w-full text-sm">
          <div className="w-[50%] flex flex-col gap-2">
            <span className="flex items-center gap-1">
              <User size={14} className="text-[#1D74FC] fill-[#1D74FC]" /> Nama Wali Murid : 0895-9647-9166
            </span>
            <span className="flex items-center gap-1">
              <PhoneCall size={14} className="text-[#1D74FC] fill-[#1D74FC]" />
              No. Telpon Wali Murid : 0895-9647-9166
            </span>
          </div>
          <div className="w-[50%] flex flex-col gap-2">
            <span className="flex items-center gap-1">
              <BookOpen size={14} className="text-[#1D74FC] fill-[#1D74FC]" />
              Wali Kelas : 0895-9647-9166
            </span>
            <span className="flex items-center gap-1">
              <Phone size={14} className="text-[#1D74FC] fill-[#1D74FC]" /> No.
              Telpon Wali Kelas : 0895-9647-9166
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
