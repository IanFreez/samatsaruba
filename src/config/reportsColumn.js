export const sppReportsColumns = (actionsSPP, status) => [
  { key: "noinduk", label: "No.Induk" },
  { key: "nama", label: "Nama" },
  { key: "kelas", label: "Kelas" },
  { key: "bulan", label: "Bulan" },
  { key: "tagihan", label: "Total Tagihan", action: actionsSPP },
  { key: "notelp", label: "No.Telp" },

  {
    key: "status",
    label: "Status",
    status,
  },
]

export const selectedColumns = (status) => [
  { key: "nama", label: "Nama" },
  { key: "noinduk", label: "No.Induk" },
  { key: "kelas", label: "Kelas" },
  { key: "bulan", label: "Bulan" },
  {
    key: "status",
    label: "Status",
    status,
  },
]

export const presenceReportsColumns = (status) => [
  { key: "no", label: "No." },
  { key: "noinduk", label: "No.Induk" },
  { key: "nama", label: "Nama" },
  { key: "kelas", label: "Kelas" },
  { key: "mapel", label: "Mata Pelajaran" },
  {
    key: "status",
    label: "Status",
    status,
  },
]

export const scoreReportsColumns = (photo, status) => [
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
]

export const scheduleColumns = [
  { key: "waktu", label: "Waktu" },
  { key: "senin", label: "Senin" },
  { key: "selasa", label: "Selasa" },
  { key: "rabu", label: "Rabu" },
  { key: "kamis", label: "Kamis" },
  { key: "jum’at", label: "Jum’at" },
]

export const presenceTeacherColumns = (status) => [
  { key: "no", label: "No." },
  { key: "noinduk", label: "No.Induk" },
  { key: "nama", label: "Nama" },
  {
    key: "status",
    label: "Status",
    status,
  },
]
