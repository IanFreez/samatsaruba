export const sppTableColumns = (actionsSPP, actionsRenderer, status) => [
  { key: "noinduk", label: "No.Induk" },
  { key: "nama", label: "Nama" },
  { key: "kelas", label: "Kelas" },
  { key: "bulan", label: "Bulan" },
  { key: "tagihan", label: "Total Tagihan", action: actionsSPP },
  { key: "notelp", label: "No.Telp" },
  {
    key: "actions",
    label: "Aksi",
    action: actionsRenderer,
  },
  {
    key: "status",
    label: "Status",
    status,
  },
]
export const detailSppTableColumns = (status) => [
  {
    key: "bulan",
    label: "Bulan",
  },
  {
    key: "tanggalTerbayar",
    label: "Tanggal Terbayar",
  },
  {
    key: "jatuhTempo",
    label: "Jatuh Tempo",
  },
  {
    key: "periode",
    label: "Periode",
  },
  {
    key: "tagihan",
    label: "Tagihan SPP",
  
  },
  {
    key: "terbayar",
    label: "Terbayar",
  },
  {
    key: "status",
    label: "Status",
    status 
  },
]
