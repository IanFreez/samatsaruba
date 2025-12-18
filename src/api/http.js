import { auth } from "./firebase"

export async function apiFetch(url, options = {}) {
  const user = auth.currentUser

  if (!user) {
    throw new Error("User not authenticated yet")
  }

  const token = await user.getIdToken()

  return fetch(import.meta.env.VITE_API_BASE_URL + url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  })
}
