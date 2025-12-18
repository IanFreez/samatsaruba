import { useContext } from "react"
import { Navigate, useLocation } from "react-router-dom"
import { AuthContext } from "../context/AuthContext"
import { rolePermissions } from "../config/rolePermission"

export default function ProtectedRoute({ children }) {
  const { user, role, loading } = useContext(AuthContext)
  const location = useLocation()

  if (loading) return null
  if (!user) return <Navigate to="/login" replace />

  const allowedRoutes = rolePermissions[role] || []

  const isAllowed = allowedRoutes.some(
    (route) =>
      location.pathname === route || location.pathname.startsWith(route + "/")
  )

  if (!isAllowed) {
    return <Navigate to="/404" replace />
  }

  return children
}
