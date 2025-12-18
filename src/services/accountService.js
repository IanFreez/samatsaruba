import api from "./api"

export const fetchAccounts = async ({ page, token }) => {
  if (!token) throw new Error("Token missing")

  const res = await api.get(`/acc/?page=${page}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  return res.data 
}
