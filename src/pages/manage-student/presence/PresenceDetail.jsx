import { useParams } from "react-router-dom"

export default function PresenceDetail() {
  const { noinduk } = useParams()

  return (
    <div>
      <h1 className="text-xl font-semibold">
        Detail Absensi Siswa
      </h1>

      <p>No Induk: {noinduk}</p>
    </div>
  )
}
