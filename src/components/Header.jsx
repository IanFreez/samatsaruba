import { Bell, EllipsisVertical } from "lucide-react"
import { useState, useContext, useEffect } from "react"
import { AuthContext } from "../context/AuthContext"

export default function Header() {
  const [openMenu, setOpenMenu] = useState(false)
  const [roleDisplay, setRoleDisplay]= useState(null)
  const { user, role, loading } = useContext(AuthContext)

  useEffect(() => {
    if (!role) {
      setRoleDisplay("")
      return
    }

    if (role === "tu") {
      setRoleDisplay("Tata Usaha")
    } else if (role === "admin") {
      setRoleDisplay("Admin")
    } else if (role === "guru") {
      setRoleDisplay("Guru")
    } else {
      setRoleDisplay(role) 
    }
  }, [role])
  
  return (
    <div className="flex items-center justify-between w-full h-max md:bg-[#fafafa]  md:shadow-md px-2">
      {/* left side / navigation only on desktop */}
      <div className=" items-center justify-between h-full  p-5 text-[1.1vw] w-[40%]  md:flex hidden ">
        <a className="cursor-pointer">Beranda</a>
        <a className="cursor-pointer">Dashboard Awal</a>
        <a className="cursor-pointer">Kalender Akademik</a>
      </div>
      {/* right side */}
      <div className="flex items-center  md:justify-between justify-end gap-3 md:w-[45%] w-full text-[1.1vw] ">
        {/* date */}
        <span className="text-[clamp(2rem, 2vw, 2rem)] text-[#646B77] w-max ">
          Kamis, 18 Desember 2025
        </span>
        {/* icon notif */}
        <Bell className="fill-current text-[#533636] w-5 h-5  cursor-pointer  " />
        {/* profil */}
        <div className="flex items-center gap-3  ">
          {/* name and role */}
          <div className="flex flex-col text-right">
            <span className="font-semibold">Khoiru Rizki Bani Adam</span>
            <span className="text-xs text-[#646B77]">{loading ? "Memuat role..." : `Sebagai ${roleDisplay}`} </span>
          </div>
          {/* photo profile */}
          <img
            src="/foto.jpeg"
            className="md:w-[3.5dvw] w-[5.2dvw] aspect-square bg-red-300 rounded-full"
          />
        </div>
        {/* menu 3 dots in mobile  */}

        <EllipsisVertical
          className="cursor-pointer md:hidden "
          onClick={() => setOpenMenu(!openMenu)}
        />

        {/* Mobile dropdown nav */}
        {openMenu && (
          <div className="absolute right-0 z-50 flex flex-col gap-2 p-3 text-sm bg-white rounded-md shadow-lg top-10">
            <button className="hover:text-[#12BA44]">Beranda</button>
            <button className="hover:text-[#12BA44]">Dashboard Awal</button>
            <button className="hover:text-[#12BA44]">Kalender Akademik</button>
          </div>
        )}
      </div>
    </div>
  )
}
