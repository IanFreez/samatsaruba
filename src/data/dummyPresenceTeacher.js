import { presenceStatus } from "./filterData";

export const dummyPresenceTeacher = Array.from({ length: 36 }, (_, i) => ({
  noinduk: `224156456${i}`,
  nama: "MIRANDA DWI DIANA",
  status: presenceStatus[i % presenceStatus.length],
  // placeholder: "",
}));
