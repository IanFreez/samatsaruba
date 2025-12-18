import Form from "../components/LoginRegister/Form"
import { useState, useEffect, useContext } from "react"
import { loginUser } from "../services/authServices"
import { useNavigate } from "react-router-dom"
import { AuthContext } from "../context/AuthContext"

export default function Login() {
  const { user, loading } = useContext(AuthContext)
  const [error, setError] = useState("") // for send message error to child
  const [loadingLogin, setLoadingLogin] = useState(false) // for send status loading to child
  const navigate = useNavigate()

  // check is loged in?
  useEffect(() => {
    if (!loading && user) {
      navigate("/")
    }
  }, [user, loading, navigate])

  // Func login
  const handleLogin = async (email, password) => {
    setError("")
    setLoadingLogin(true)

    try {
      // Login via Firebase Auth
      const userCredential = await loginUser(email, password)
      const user = userCredential.user 
      console.log(user) 
      navigate("/")
    } catch (err) {
      console.error(err.code, err.message)

      let message = ""
      switch (err.code) {
        case "auth/user-not-found":
          message = "Email tidak ditemukan!"
          break
        case "auth/wrong-password":
          message = "Password salah!"
          break
        default:
          message = "Terjadi kesalahan. Coba lagi."
      }

      setError(message)
    } finally {
      setLoadingLogin(false)
    }
  }

  return (
    <div className="flex w-screen h-screen overflow-hidden">
      {/* left side */}
      <div className="sm:w-[50%] w-screen h-screen flex justify-center md:items-center items-start bg-[#E8FFF4] md:relative absolute ">
        <h1 className=" flex items-center gap-2 text-[#12BA44] font-bold md:absolute  md:left-7 md:top-7 text-xl z-20">
          <img src="/icon.svg" className="w-13 h-13" /> SAMATSARUBA
        </h1>
        <img
          src="/assets/login-img.png"
          className="scale-[.65]  z-20 md:block hidden"
        />
      </div>
      {/* right side */}
      <div className="md:w-[50%] w-screen h-screen md:relative absolute  bg-[#E8FFF4] overflow-hidden md:overflow-visible">
        <img
          src="/assets/bg-login.png"
          className="absolute lg:scale-[1.5] md:scale-[2] sm:scale-[1.4] scale-[1.6] z-10 lg:top-0 lg:left-0 md:top-20 md:left-30 sm:left-0 sm:top-0 top-10 left-15  "
        />
        {/* form */}

        <div className="z-20 flex items-center justify-center w-full h-full ">
          <Form onSubmit={handleLogin} loading={loadingLogin} error={error} />
        </div>
      </div>
    </div>
  )
}
