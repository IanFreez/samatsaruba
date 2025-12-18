import { useState } from "react"
import { Eye, EyeClosed } from "lucide-react"

export default function Form({ onSubmit, loading, error }) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(email, password) // kirim ke parent (LoginPage)
  }
  return (
    <div className=" w-[80%] z-20  space-y-5">
      <h1 className="text-[#12BA44] flex flex-col text-center text-xl">
        <span className="font-bold text-4xl">Hai Selamat Datang !</span>
        <span>Jangan Lupa Catat Setiap Administrasi Yah</span>
      </h1>
      {/* form */}
      <form className=" space-y-3" onSubmit={handleSubmit}>
        <h2 className="flex flex-col">
          <span className="font-semibold text-2xl">Masuk Akun</span>
          <span className="text-sm">
            Masukkan Email dan Password yang Sudah Dibuat Oleh Admin
          </span>
        </h2>
        {/* input email */}
        <fieldset className="fieldset">
          <legend className="text-sm">Email</legend>
          <label className="input validator w-full bg-[#F1F3F9] border-none">
            <svg
              className="h-[1em] opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
              </g>
            </svg>
            <input
              type="email"
              placeholder="Masukkan Email Kamu"
              required
              className="placeholder:text-gray-400"
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          {/* validator hint email */}
          <div className="validator-hint hidden">Enter valid email address</div>
        </fieldset>
        {/* input password */}
        <fieldset className="fieldset">
          <legend className="text-sm">Password</legend>
          <label className="input validator w-full bg-[#F1F3F9] border-none">
            <svg
              className="h-[1em] opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"></path>
                <circle cx="16.5" cy="7.5" r=".5" fill="currentColor"></circle>
              </g>
            </svg>
            <input
              type={showPassword ? "text" : "password"}
              required
              placeholder="Masukkan Password Kamu"
              minLength="8"
              // pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
              // title="Must be more than 8 characters, including number, lowercase letter, uppercase letter"
              onChange={(e) => setPassword(e.target.value)}
              className="placeholder:text-gray-400"
            />
            {showPassword ? (
              <Eye
                size={12}
                onClick={() => setShowPassword(false)}
                className="cursor-pointer"
              />
            ) : (
              <EyeClosed
                size={12}
                onClick={() => setShowPassword(true)}
                className="cursor-pointer"
              />
            )}
          </label>
        </fieldset>
        {/* remember me &  forgot pass */}
        {/* <div className="w-full flex justify-between text-xs">
          <label className="flex items-center gap-1">
            <input className="checkbox checkbox-xs" type="checkbox" />
            <span>Ingat Saya</span>
          </label>
          <a className="text-[#17D14F] font-semibold" href="#">
            Lupa Password ?
          </a>
        </div> */}
        {/* button submit */}
        <button
          className="btn border-none bg-[#12BA44] w-full text-white"
          type="submit"
          disabled={loading}
        >
          Masuk
        </button>
      </form>
    </div>
  )
}
