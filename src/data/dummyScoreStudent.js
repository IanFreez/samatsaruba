import { classOptions } from "./filterData";

const names = [
    "MIRANDA DWI DIANA",
    "PUTRI ANGGRAENI",
    "ADITYA PRATAMA",
    "FAIZAL RAMADHAN",
    "NABILAH SYIFA",
    "RAKA PERMANA"
  ];

export const dummyStudentScores = Array.from({ length: 36 }, (_, i) => {
    
  const nilai = Math.floor(Math.random() * 60) + 40; // nilai 40 - 100
  const predikat =
    nilai >= 90 ? "A" :
    nilai >= 75 ? "B" :
    nilai >= 60 ? "C" : "D";

  return {
    photo: "/foto.jpeg",        
    noinduk: `22415645${i}`,
    nama: names[i % names.length],
    kelas: classOptions[i % classOptions.length],
    status: i % 7 === 0 ? "Nonaktif" : "Aktif",   
    predikat: predikat,
    nilaiakhir: nilai,
    id: `STU-${1000 + i}`
  };
});
