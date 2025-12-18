import { classOptions } from "./filterData";

const names = [
  "MIRANDA DWI DIANA",
  "PUTRI ANGGRAENI",
  "ADITYA PRATAMA",
  "FAIZAL RAMADHAN",
  "NABILAH SYIFA",
  "RAKA PERMANA",
];

const cities = [
  "Surabaya",
  "Sidoarjo",
  "Gresik",
  "Malang",
  "Mojokerto",
  "Lamongan",
];

const streets = [
  "Jl. Mawar No. 8",
  "Jl. Melati No. 12",
  "Jl. Kenanga No. 5",
  "Jl. Anggrek No. 21",
  "Jl. Dahlia No. 3",
];

export const dummyListStudents = Array.from({ length: 36 }, (_, i) => {
  const nilai = Math.floor(Math.random() * 60) + 40; // 40–100
  const predikat =
    nilai >= 90 ? "A" :
    nilai >= 75 ? "B" :
    nilai >= 60 ? "C" : "D";

  const city = cities[i % cities.length];
  const street = streets[i % streets.length];

  return {
    // sesuai kolom
    photo: "/foto.jpeg",
    noinduk: `22415645${String(i).padStart(2, "0")}`,
    nama: names[i % names.length],
    kelas: classOptions[i % classOptions.length],
    status: i % 7 === 0 ? "Nonaktif" : "Aktif",
    ttl: `${city}, ${10 + (i % 15)} Mei 2011`,
    alamat: `${street}, Tambaksari, ${city}`,
 
    
    nilaiakhir: nilai,
    predikat,
    id: `STU-${1000 + i}`,
  };
});


export const dummyListEducators = Array.from({ length: 36 }, (_, i) => {
  const nilai = Math.floor(Math.random() * 60) + 40; // 40–100
 

  const city = cities[i % cities.length];
  const street = streets[i % streets.length];

  return {
    // sesuai kolom
    photo: "/foto.jpeg",
    nip: `22415645${String(i).padStart(2, "0")}`,
    nama: names[i % names.length],
    ttl: `${city}, ${10 + (i % 15)} Mei 2011`,
    jenisKelamin: `Laki-Laki`,
    jabatan: "Guru Bahasa Inggris",
    id: `STU-${1000 + i}`,
  };
});
