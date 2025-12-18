import { User, UserRound } from "lucide-react"

export default function StudentGenderCard({ students = [] }) {
  const total = students.length

  const maleCount = students.filter((s) => s.gender === "L").length
  const femaleCount = students.filter((s) => s.gender === "P").length

  const malePercent = total ? Math.round((maleCount / total) * 100) : 0
  const femalePercent = total ? Math.round((femaleCount / total) * 100) : 0

  return (
    <div className="w-full max-w-sm bg-white rounded-2xl p-4 shadow-sm">
      <h3 className="text-lg font-semibold mb-3">Siswa</h3>

      {/* PROGRESS BAR */}
      <div className="w-full h-8 bg-gray-100 rounded-full overflow-hidden flex text-sm font-semibold">
        <div
          className="bg-blue-500 text-white flex items-center justify-center"
          style={{ width: `${malePercent}%` }}
        >
          {malePercent}%
        </div>
        <div
          className="bg-yellow-400 text-black flex items-center justify-center"
          style={{ width: `${femalePercent}%` }}
        >
          {femalePercent}%
        </div>
      </div>

      {/* DETAIL */}
      <div className="flex justify-between mt-4">
        {/* LAKI-LAKI */}
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-full bg-blue-100 text-blue-600">
            <User size={20} />
          </div>
          <div>
            <p className="text-sm">Laki-Laki</p>
            <p className="text-lg font-semibold">
              {maleCount.toLocaleString("id-ID")}
            </p>
          </div>
        </div>

        {/* PEREMPUAN */}
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-full bg-yellow-100 text-yellow-600">
            <UserRound size={20} />
          </div>
          <div>
            <p className="text-sm">Perempuan</p>
            <p className="text-lg font-semibold">
              {femaleCount.toLocaleString("id-ID")}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
