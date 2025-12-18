import HomeAdmin from "../pages/Home/HomeAdmin"
import HomeTU from "../pages/Home/HomeTU"
import HomeTeacher from "../pages/Home/HomeTeacher"
import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"

export function RoleHomeRedirect() {
  const { user, role, loading } = useContext(AuthContext)

  if (loading) return <div>Loading...</div>

  if (!user) return <Navigate to="/login" />

  switch (role) {
    case "admin":
      return <HomeAdmin />
    case "tu":
      return <HomeTU />
    case "guru":
      return <HomeTeacher />
    default:
      return <Navigate to="/login" />
  }
}
