import { classOptions, presenceStatus, mapelOptions } from "./filterData"

export const dummyPresenceStudent = Array.from({ length: 36 }, (_, i) => ({
  noinduk: `224156456${i}`,
  nama: "MIRANDA DWI DIANA",
  kelas: classOptions[i % classOptions.length],
  mapel: mapelOptions[i % mapelOptions.length],
  status: presenceStatus[i % presenceStatus.length],
  placeholder: "",
}))

export const presenceInWeek = [
  { day: "Sen", hadir: 90, tidakHadir: 70 },
  { day: "Sel", hadir: 88, tidakHadir: 68 },
  { day: "Rab", hadir: 92, tidakHadir: 72 },
  { day: "Kam", hadir: 89, tidakHadir: 71 },
  { day: "Jum", hadir: 91, tidakHadir: 70 },
]
