// pivot table func
export function pivotSchedule(rawSchedule, waktuList, hariList) {
  return waktuList.map((waktu) => {
    let row = { waktu };

    hariList.forEach((hari) => {
      const found = rawSchedule.find(
        (item) => item.hari === hari && item.waktu === waktu
      );

      row[hari.toLowerCase()] = found
        ? `${found.mapel} (${found.kelas})`
        : "-";
    });

    return row;
  });
}



// data
export const dataSchedule = [
  // S E N I N
  {
    hari: "Senin",
    waktu: "07.00–08.30",
    mapel: "Bahasa Inggris",
    kelas: "9A",
    guru: "Khoiru Riski B.A"
  },
  {
    hari: "Senin",
    waktu: "10.15–11.45",
    mapel: "Bahasa Inggris",
    kelas: "7A",
    guru: "Khoiru Riski B.A"
  },
  {
    hari: "Senin",
    waktu: "12.30–14.00",
    mapel: "Bahasa Inggris",
    kelas: "7A",
    guru: "Khoiru Riski B.A"
  },

  // S E L A S A
  {
    hari: "Selasa",
    waktu: "08.30–10.00",
    mapel: "Bahasa Inggris",
    kelas: "8A",
    guru: "Khoiru Riski B.A"
  },

  // R A B U
  {
    hari: "Rabu",
    waktu: "07.00–08.30",
    mapel: "Bahasa Indonesia",
    kelas: "8A",
    guru: "Guru X"
  },

  // K A M I S
  {
    hari: "Kamis",
    waktu: "07.00–08.30",
    mapel: "Bahasa Indonesia",
    kelas: "8A",
    guru: "Guru X"
  },

  // J U M A T
  {
    hari: "Jum’at",
    waktu: "07.00–08.30",
    mapel: "Bahasa Indonesia",
    kelas: "8A",
    guru: "Guru X"
  },
  {
    hari: "Jum’at",
    waktu: "12.30–14.00",
    mapel: "Bahasa Inggris",
    kelas: "8A",
    guru: "Khoiru Riski B.A"
  }
];
