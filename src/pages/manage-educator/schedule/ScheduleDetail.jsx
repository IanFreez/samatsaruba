// EducatorBiodataDetail.jsx
import { useParams } from "react-router-dom"
import DetailBiodata from "../../../components/DetailBiodata"

export default function EducatorScheduleDetail() {
  const { nip } = useParams()
  return <div>Detail Biodata Guru: {nip}</div>
}
