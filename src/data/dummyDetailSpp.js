import { monthOptions } from "./filterData"

// helper format tanggal: DD/MM/YYYY
const formatDate = (date) => {
  const d = String(date.getDate()).padStart(2, "0")
  const m = String(date.getMonth() + 1).padStart(2, "0")
  const y = date.getFullYear()
  return `${d}/${m}/${y}`
}

const TAHUN_AJARAN = "2025/2026"
const TAGIHAN = 50000

export const dummyDetailSpp = monthOptions.map((bulan, index) => {
  const monthIndex = index // Januari = 0
  const year = 2025

  const jatuhTempo = new Date(year, monthIndex, 30)

  // Anggap bulan terakhir BELUM bayar
  const isPaid = index < monthOptions.length - 1

  return {
    noinduk: "22415645101",
    nama: "Khoiru Rizki B.A",
    kelas: "8B",

    bulan,

    tanggalTerbayar: isPaid
      ? formatDate(new Date(year, monthIndex, 1))
      : "-",

    jatuhTempo: formatDate(jatuhTempo),

    periode:
      monthIndex < 6
        ? `${TAHUN_AJARAN} Gasal`
        : `${TAHUN_AJARAN} Genap`,

    tagihan: `Rp${TAGIHAN.toLocaleString("id-ID")}`,

    terbayar: isPaid
      ? `Rp${TAGIHAN.toLocaleString("id-ID")}`
      : "Rp0",

    status: isPaid ? "Sudah" : "Belum",
  }
})
