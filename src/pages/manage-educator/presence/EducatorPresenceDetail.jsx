// EducatorBiodataDetail.jsx
import { useParams } from "react-router-dom"

export default function EducatorPresenceDetail() {
  const { nip } = useParams()
  return <div>Detail Biodata Guru: {nip}</div>
}
