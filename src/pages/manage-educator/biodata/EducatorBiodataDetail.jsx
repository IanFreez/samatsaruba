// EducatorBiodataDetail.jsx
import { useParams } from "react-router-dom"

export default function EducatorBiodataDetail() {
  const { nip } = useParams()
  return <div>Detail Biodata Guru: {nip}</div>
}
