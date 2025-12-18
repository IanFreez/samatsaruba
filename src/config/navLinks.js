import HomeIcon from "../assets/navbar-icon/home.svg?react"
import ManageSppIcon from "../assets/navbar-icon/manage-spp.svg?react"
import ManageStudentIcon from "../assets/navbar-icon/manage-student.svg?react"
import ManageEducatorIcon from "../assets/navbar-icon/manage-educator.svg?react"
import BackupIcon from "../assets/navbar-icon/backup.svg?react"
import ReportIcon from "../assets/navbar-icon/reports.svg?react"

export const navLinks = [
  {
    name: "Dashboard",
    icon: HomeIcon,
    path: "/",
    roles: ["admin", "tu", "guru"],
  },
  {
    name: "Manajemen SPP",
    icon: ManageSppIcon,
    path: "/spp",
    roles: ["tu", "guru"],
  },
  {
    name: "Data Siswa",
    icon: ManageStudentIcon,
    path: "/students",
    roles: ["tu", "guru"],
    child: [
      { name: "Nilai Akademik", path: "/students/score", roles: ["tu", "guru"] },
      { name: "Biodata", path: "/students/biodata", roles: ["tu", "guru"] },
      { name: "Absensi", path: "/students/presence", roles: ["tu", "guru"] },
    ],
  },
  {
    name: "Data Guru",
    icon: ManageEducatorIcon,
    path: "/educators",
    roles: ["tu", "guru"],
    child: [
      { name: "Biodata", path: "/educators/biodata", roles: ["tu", "guru"] },
      { name: "Jadwal", path: "/educators/schedule", roles: ["tu", "guru"] },
      { name: "Absensi", path: "/educators/presence", roles: ["tu", "guru"] },
    ],
  },
  {
    name: "Backup Data",
    icon: BackupIcon,
    path: "/backup",
    roles: ["admin"],
  },
  {
    name: "Laporan",
    icon: ReportIcon,
    path: "/reports",
    roles: ["tu", "guru"],
  },
]
