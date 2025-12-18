export const dummyUsers = Array.from({ length: 36 }, (_, i) => ({
  nama: `Khoiru Riski B.A`,
  induk: `224156456${i}`,
  email: `baniadnam@gmail.com`,
  role: i % 3 === 0 ? "Tata Usaha" : i % 2 === 0 ? "Admin" : "Guru",
  id: `224156${120 + i}`,
  password: "User123",
  status: i % 4 === 0 ? "Nonaktif" : "Aktif",
}))

// export const dummyUsers = []

export const dummyStudents = Array.from({ length: 2487 }, (_, i) => {
  const isMale = i % 2 === 0

  return {
    id: `SISWA-${1000 + i}`,
    nama: isMale ? `Siswa Laki ${i + 1}` : `Siswi Perempuan ${i + 1}`,
    gender: isMale ? "L" : "P",
    kelas: ["7A", "7B", "8A", "8B", "9A", "9B"][i % 6],
    nis: `22${String(i).padStart(4, "0")}`,
    status: "Aktif",
  }
})
