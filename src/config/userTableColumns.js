export const userTableColumns = (status, actionsRenderer) => [
  { key: "email", label: "Email" },
  { key: "roles", label: "Role Akses" },  // sesuai backend
  { key: "id_akun", label: "ID" },        // sesuai backend
  { key: "pass", label: "Password" },     // sesuai backend
  {
    key: "status",
    label: "Status",
    status,
  },
  {
    key: "actions",
    label: "Manajemen",
    action: actionsRenderer,
  },
]
