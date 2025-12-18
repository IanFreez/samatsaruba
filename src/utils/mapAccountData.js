export const mapAccountToTable = (accounts = []) =>
  accounts.map((item, index) => ({
    email: item.email,
    role: item.roles,
    id: item.id_akun,
    password: "-", // jangan undefined
    status: "Aktif",
  }))
