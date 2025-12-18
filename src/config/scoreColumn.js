export const scoreColumn = (photo, status, action) => [
  { key: "photo", label: "Foto Siswa", photo },
  { key: "noinduk", label: "No.Induk" },
  { key: "nama", label: "Nama" },
  { key: "kelas", label: "Kelas" },
  {
    key: "status",
    label: "Status",
    status,
  },
  { key: "predikat", label: "Predikat" },
  { key: "nilaiakhir", label: "Nilai Akhir" },
  { key: "actions" , label: "Aksi", action}
]

export const scoreDetailColumn = (action) => [
  { key: "mapel", label: "Mata Pelajara"},
  { key: "pengajar", label: "Pengajar" },
  { key: "sikap", label: "Sikap" },
  { key: "kkm", label: "KKM" },
  { key: "nilaiakhir", label: "Nilai Akhir" },
   { key: "predikat", label: "Predikat" },
  { key: "actions" , label: "Aksi", action}
]