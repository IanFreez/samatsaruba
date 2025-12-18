import { apiFetch } from "../api/http"

export async function getMyRole() {
  const res = await apiFetch("/acc/role")
  if (!res.ok) throw new Error("Failed to fetch role")
  return res.json() 
}
