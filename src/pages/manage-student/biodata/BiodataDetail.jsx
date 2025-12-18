import { useParams, useNavigate } from "react-router-dom"
import { useState } from "react"
import DetailBiodata from "../../../components/DetailBiodata"
import AccordionIdentitasSiswa from "../../../components/AccordionIdentitasSiswa"
import SuccessMassage from "../../../components/SuccessMassage"
import { dummyListStudents } from "../../../data/dummyListStudent"

export default function BiodataDetail() {
  const { noinduk } = useParams()
  const navigate = useNavigate()

  const [showSuccess, setShowSuccess] = useState(false)

  // ambil data siswa
  const data = dummyListStudents.find(
    (item) => item.noinduk === noinduk
  )
  console.log(data)

  if (!data) {
    return <p>Data tidak ditemukan</p>
  }

  return (
    <div className="w-full h-full space-y-2 relative">
      {/* Breadcrumb */}
      <div className="text-xs h-max">
        <button
          onClick={() => navigate("/")}
          className="cursor-pointer hover:text-green-400"
        >
          Biodata Siswa
        </button>
        <span className="cursor-default"> {"> "}Detail Biodata</span>
      </div>

      {/* Biodata Header (tetap pakai komponen lama) */}
      <DetailBiodata detailData={data} />

      {/* Accordion Identitas Diri */}
      <AccordionIdentitasSiswa
        title="Identitas Diri Siswa"
        fields={[
          {
            label: "Nama Lengkap",
            value: data.nama,
          },
          {
            row: [
              {
                label: "Jenis Kelamin",
                value: data.jenisKelamin,
              },
              {
                label: "No. Whatsapp",
                value: data.whatsapp,
              },
            ],
          },
          {
            label: "Tempat, Tanggal Lahir",
            value: data.ttl,
          },
          {
            label: "Alamat Lengkap",
            value: data.alamat,
            full: true,
          },
        ]}
      />


      {/* Accordion Identitas Akademik */}
      <AccordionIdentitasSiswa
  title="Identitas Akademik Siswa"
  fields={[
    // ROW 1
    {
      row: [
        {
          label: "No. Induk Siswa",
          value: data.noinduk,
        },
        {
          label: "NISN (Nomor Induk Siswa Nasional)",
          value: data.nisn,
        },
      ],
    },

    // ROW 2 (3 kolom)
    {
      row: [
        {
          label: "Kelas",
          value: data.kelas,
        },
        {
          label: "Semester (Saat Ini)",
          value: data.semester,
        },
        {
          label: "Tahun Masuk",
          value: data.tahunMasuk,
        },
      ],
    },

    // ROW 3 (3 kolom)
    {
      row: [
        {
          label: "Wali Kelas",
          value: data.waliKelas,
        },
        {
          label: "NIP",
          value: data.nip,
        },
        {
          label: "No. Telp",
          value: data.telpSekolah,
        },
      ],
    },
  ]}
/>


      {/* Accordion Identitas Wali Murid */}
      <AccordionIdentitasSiswa
  title="Identitas Wali Siswa"
  fields={[
    // BARIS 1 — Full width
    {
      label: "Nama Wali Murid",
      value: data.waliNama,
    },

    // BARIS 2 — 2 kolom
    {
      row: [
        {
          label: "Pekerjaan",
          value: data.waliPekerjaan,
        },
        {
          label: "No. Whatsapp",
          value: data.waliWhatsapp,
        },
      ],
    },

    // BARIS 3 — Full width
    {
      label: "Alamat Wali Murid",
      value: data.waliAlamat,
      full: true,
    },
  ]}
/>

      {/* Success Notification */}
      <div
        className={`w-full absolute transition-all duration-300 ease-in-out ${
          showSuccess ? "-top-4 opacity-100" : "-top-10 opacity-0"
        }`}
      >
        <SuccessMassage
          label="Data berhasil diperbarui"
          handleClose={() => setShowSuccess(false)}
        />
      </div>
    </div>
  )
}
