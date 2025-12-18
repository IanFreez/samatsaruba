import { useContext, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { AuthContext } from "../context/AuthContext"

export function useAuthGuard() {
  const { user, role, token, loading } = useContext(AuthContext)  // token ditambahkan
  const navigate = useNavigate()

  useEffect(() => {
    if (!loading && !user) {
      navigate("/login")
    }
  }, [user, loading, navigate])

  return { user, role, token, loading }  // kembalikan token juga
}
