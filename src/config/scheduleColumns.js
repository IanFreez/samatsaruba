export const scheduleTableColumns = (actionsRenderer) => [
  {
    key: "foto",
    label: "Foto Guru",
  },
  {
    key: "nip",
    label: "NIP",
  },
  {
    key: "nama",
    label: "Nama",
  },
  {
    key: "jabatan",
    label: "Jabatan",
  },
  {
    key: "jadwalMengajar",
    label: "Jadwal Mengajar",
  },
  {
    key: "actions",
    label: "Aksi",
    action: actionsRenderer,
  },
]
