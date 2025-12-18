import { monthOptions } from "./filterData"

export const dummySpp = Array.from({ length: 36 }, (_, i) => {
  // Random bulan
  const randomBulan =
    monthOptions[Math.floor(Math.random() * monthOptions.length)]

  // Random kelas
  const kelasList = ["9A", "8B", "8C"]

  // Random tagihan
  const tagihanList = ["Rp50.000", "Rp100.000", "Rp150.000"]

  // Random status
  const statusList = ["Sudah", "Belum"]

  return {
    noinduk: `22415645${100 + i}`,
    nama: "Khoiru Rizki B.A",
    kelas: kelasList[i % kelasList.length],
    bulan: randomBulan,
    tagihan: tagihanList[Math.floor(Math.random() * tagihanList.length)],
    notelp: "089515858938",
    actions: "Detail Siswa",
    status: statusList[Math.floor(Math.random() * statusList.length)],
  }
})
