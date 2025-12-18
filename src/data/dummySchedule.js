export const dummyGuru = Array.from({ length: 12 }, (_, i) => {
  const jadwalList = [
    {
      hari: "Senin",
      jam: "07.00–08.30",
      mapel: "Matematika",
      kelas: "9A",
    },
    {
      hari: "Rabu",
      jam: "10.15–11.45",
      mapel: "IPA",
      kelas: "8A",
    },
  ]

  return {
    id: i + 1,
    foto: `/images/guru/guru-${(i % 4) + 1}.png`, // dummy foto
    nip: `22415645${i + 1}`,
    nama: "Sugeng Pratikno, S.Pd",
    jabatan: "Guru Matematika & IPA",
    jadwalMengajar: jadwalList,
    actions: {
      editJadwal: "Edit Jadwal",
      lihatDetail: "Lihat Detail",
    },
  }
})
