import Navbar from "../components/Navbar"
import Header from "../components/Header"
import BackupOptions from "../components/AdminComponent/BackupOptions"
import UniversalTable from "../components/UniversalTable"
import Pagination from "../components/Pagination"
import { RefreshCcw } from "lucide-react"
import { useState } from "react"

export default function BackupData() {
  const [selectedBackup, setSelectedBackup] = useState([])
  const handleBackup = () => {
    if (selectedBackup.length === 0) {
      return alert("Pilih minimal 1 data untuk di-backup!")
    }
    console.log("Data dikirim ke backend:", selectedBackup)
  }

  const columns = [
    { label: "Tanggal", key: "tanggal" },
    { label: "Ukuran", key: "ukuran" },
    { label: "Tipe Dicadangkan", key: "tipe" },

    {
      label: "Status",
      key: "status",
      status: (value) => (
        <div
          className={`px-2 py-1 text-center text-[0.8vw] rounded font-medium ${
            value === "Berhasil"
              ? "bg-[#C6F7D4] text-[#0F9E48]"
              : "bg-[#F8C7CD] text-[#B31221]"
          }`}
        >
          {value}
        </div>
      ),
    },

    // Tombol Restore custom
    {
      label: "Restore",
      key: "actions",
      action: (row, index) => (
        <button
          className="bg-[#28C76F] w-full text-white px-4 py-1 rounded-md text-xs cursor-pointer"
          onClick={() => console.log("Restore row ke:", index, row)}
        >
          Restore
        </button>
      ),
    },
  ]
  // dummy data
  const data = [
    {
      tanggal: "20 Juli 2025",
      ukuran: "250 MB",
      tipe: "Semua Data",
      status: "Berhasil",
    },
    {
      tanggal: "21 Juli 2025",
      ukuran: "250 MB",
      tipe: "Data Absensi Siswa",
      status: "Gagal",
    },
  ]
  return (
    <div className="flex w-screen h-screen p-0 m-0">
      <nav className="md:w-[20%] w-screen md:static h-screen fixed">
        <Navbar />
      </nav>
      <main className="bg-[#F8F9FC] gap-5 w-[80%] flex flex-col items-center">
        {/* header */}
        <header className="w-full">
          <Header />
        </header>
        {/* main content */}
        <div className="w-[96%] `            ">
          {/* Title */}
          <div className="flex flex-col">
            <h1 className="font-medium text-lg">Backup Data Sistem</h1>
            <div className="flex gap-2 items-center text-sm ">
              <RefreshCcw size={16} />
              <span>Terakhir backup : </span>
            </div>
          </div>
          {/* Checkbox backup */}
          <div className="w-full mt-3">
            <BackupOptions
              onSelectionChange={setSelectedBackup}
              submitBackup={handleBackup}
            />
          </div>
          {/* Tabel data */}
          <div className="w-full h-[40%] bg-white shadow-2xl rounded-md p-3 mt-3">
            <UniversalTable
              columns={columns}
              data={data.map((item) => ({
                ...item,
                actions: (
                  <button className="bg-[#28C76F] text-white px-4 py-1 rounded-md text-xs font-medium">
                    Restore
                  </button>
                ),
              }))}
            />
            <div>{/* <Pagination /> */}</div>
          </div>
        </div>
      </main>
    </div>
  )
}
