import { useEffect, useState } from "react"
import { onAuthStateChanged } from "firebase/auth"
import { auth } from "../api/firebase"
import { getMyRole } from "../services/roleServices"
import { AuthContext } from "./AuthContext"

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [role, setRole] = useState(null)
  const [token, setToken] = useState(null)   // <-- tambahkan token
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser)
        try {
          const idToken = await firebaseUser.getIdToken(true)   
          setToken(idToken)                                    
          const roleRes = await getMyRole()                    
          setRole(roleRes.data)
          console.log("role:", roleRes.data)
        } catch (error) {
          console.error("Failed fetching role or token:", error)
          setRole("admin") 
        }
      } else {
        setUser(null)
        setRole(null)
        setToken(null)
      }
      setLoading(false)
    })

    return unsub
  }, [])

  useEffect(() => {
    console.log("role updated:", role)
  }, [role])

  const handleLogout = async () => {
    await auth.signOut()
    setUser(null)
    setRole(null)
    setToken(null)
  }

  return (
    <AuthContext.Provider value={{ user, role, token, loading, logout: handleLogout }}>
      {children}
    </AuthContext.Provider>
  )
}
