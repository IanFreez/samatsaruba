export const dataStudentsColumns = (photo, status, action) => [
  { key: "photo", label: "Foto Siswa", photo },
  { key: "noinduk", label: "No.Induk" },
  { key: "nama", label: "Nama" },
  { key: "kelas", label: "Kelas" },
  {
    key: "status",
    label: "Status",
    status,
  },
  { key: "ttl", label: "Tempat, Tanggal Lahir" },
  { key: "alamat", label: "Alamat" },
  { key: "actions", label: "Aksi", action },
]

export const dataEducatorsColumns = (photo, status, action) => [
  { key: "photo", label: "Foto Siswa", photo },
  { key: "nip", label: "NIP" },
  { key: "nama", label: "Nama" },
  { key: "ttl", label: "Tempat, Tanggal Lahir" },
  { key: "jenisKelamin", label: "Jenis Kelamin" },

  { key: "jabatan", label: "Jabatan" },
 
  { key: "actions", label: "Aksi", action },
]