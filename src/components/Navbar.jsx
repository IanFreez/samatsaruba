// import { navLinks } from "../config/navLinks"
// import LogoutIcon from "../assets/navbar-icon/logout.svg?react"
// import { Menu, ChevronRight } from "lucide-react"
// import { useState , useContext, useEffect} from "react"
// import { useLocation, useNavigate } from "react-router-dom"
// import LogoutIconAnimate from "./LogoutIconAnimate"
// import { logoutUser } from "../services/authServices"
// import { AuthContext } from "../context/AuthContext"

// export default function Navbar() {
//   const [openMenu, setOpenMenu] = useState(false) // mobile
//   const [showConfirmLogout, setShowConfirmLogout] = useState(false)
//   const [openDropdown, setOpenDropdown] = useState(null)
//   const currentPath = useLocation().pathname
//   const navigate = useNavigate()
//   const { loading } = useContext(AuthContext)
  
//   useEffect(() => {
//   const activeParent = navLinks.find(link => isChildActive(link))
//   if (activeParent) {
//     setOpenDropdown(activeParent.name)
//   }
//   }, [currentPath])
  
//   // filteer nvigasi
//   const filteredNavLinks = navLinks.filter((menu) => {
//   if (role === "admin") {
//     return ["Dashboard", "Backup Data"].includes(menu.name)
//   }

//   if (role === "tu") {
//     return menu.name !== "Backup Data"
//   }

//   if (role === "guru") {
//     return menu.name !== "Backup Data"
//   }

//   return false
// })



//    const handleLogout = async () => {
//     try {
//       await logoutUser()
//       navigate("/login")
//     } catch (err) {
//       console.error("Logout failed:", err)
//     }
//    }
  
//   const isChildActive = (link) => {
//   if (!link.child) return false
//   return link.child.some(child => currentPath.startsWith(child.path))
// }


//   console.log(showConfirmLogout)

//   return (
//     <div className="flex items-center w-full h-10 py-6 md:py-0 gap-7 md:flex-col md:h-screen md:shadow-md bg-white">
//       {/* logo & toggle */}
//       <div className="z-20 flex items-center w-full h-full gap-2 px-4 bg-white md:h-max md:px-0 ">
//         {/* toggle menu in mobile */}
//         <Menu
//           className="block w-5 cursor-pointer md:hidden aspect-square"
//           onClick={() => setOpenMenu(!openMenu)}
//         />
//         {/* logo */}
//         <div className="flex items-center justify-center gap-2 p-3 md:p-3 md:w-full w-max">
//           <img
//             src="/icon.svg"
//             alt="icon-samatsaruba"
//             className="md:w-[3.5vw] md:h-[3.5vw] w-7"
//           />
//           <h1 className="text-[#12BA44] font-bold md:text-[1.6vw] text-sm">
//             SAMATSARUBA
//           </h1>
//         </div>
//       </div>

//       {/* navigation */}
//       <div
//         className={`absolute flex flex-col justify-between md:w-full w-[40%] h-dvh overflow-hidden md:static font-medium lg:text-[.9vw] md:text-[1.1vw] sm:text-[1.5vw] text-[2.2vw] ${
//           openMenu ? "top-10 left-0 pt-10" : "-left-300 top-10"
//         } transition-all duration-300 z-10 bg-white`}
//       >
//         {/* main navigation */}
//         <div className="flex-1 overflow-y-auto no-scrollbar">
//           <ul className="flex flex-col w-full gap-2 px-5 ">
//             {filteredNavLinks.map((link) => {
//               const Icon = link.icon
//               const isActive = currentPath === link.path
//               const isOpen = openDropdown === link.name 
//               const isParentActive =
//                 currentPath === link.path || isChildActive(link)

//               const isDropdownOpen = openDropdown === link.name




//               return (
//                 <li className="rounded-md cursor-pointer group">
//                   {link.child ? (
//                     <button
//                         className={`relative cursor-pointer flex items-center w-full gap-2 p-3 rounded-md
//                           ${
//                             isParentActive
//                               ? "bg-[#12BA44] text-white"
//                               : "text-[#12BA44] hover:bg-[#0A6626] hover:text-white"
//                           }
//                         `}
//                         onClick={() =>
//                           setOpenDropdown(isDropdownOpen ? null : link.name)
//                         }
//                       >
//                       <Icon className="lg:w-[1.5vw] md:w-[1.7vw] sm:w-[2.8vw] w-[3.5vw] aspect-square" />
//                       <span>{link.name}</span>

//                       <ChevronRight
//                          className={`absolute right-1 transition-transform duration-200
//                           ${isDropdownOpen ? "rotate-90 text-white" : ""}
//                         `}
//                       />
//                     </button>
//                   ) : (
//                    <a
//                       href={link.path}
//                       className={`relative flex items-center gap-2 p-3 rounded-md
//                         transition-all duration-200 ease-in-out
//                         ${
//                           currentPath === link.path
//                             ? "text-[#12BA44] bg-[#12BA44] text-white font-semibold"
//                             : "text-[#12BA44] hover:bg-[#0A6626] hover:text-white"
//                         }
//                       `}
//                     >
//                       <Icon className="lg:w-[1.5vw] md:w-[1.7vw] sm:w-[2.8vw] w-[3.5vw]  aspect-square" />
//                       <span>{link.name}</span>
//                     </a>
//                   )}

//                   {/* Dropdown child menu */}
//                   {link.child && (
//                     <ul
//                       className={`
//                         flex flex-col gap-1 pl-8 text-xs transition-all duration-300
//                         ${isDropdownOpen ? "block mt-2" : "hidden"}
//                       `}
//                     >

//                       {link.child.map(child => {
//                                   const isChildItemActive = currentPath === child.path

//                                   return (
//                                     <li key={child.name}>
//                                       <a
//                                         href={child.path}
//                                         className={`block px-3 py-2 rounded-md text-xs
//                                           ${
//                                             isChildItemActive
//                                               ? "bg-[#12BA44] text-white"
//                                               : "text-[#12BA44] hover:bg-[#0A6626] hover:text-white"
//                                           }
//                                         `}
//                                       >
//                                         {child.name}
//                                       </a>
//                                     </li>
//                                   )
//                                 })}

//                     </ul>
//                   )}
//                 </li>
//               )
//             })}
//           </ul>
//         </div>

//         {/* logout & image */}
//         <div
//           className={`w-full px-5 pt-2 shrink-0  ${
//             openDropdown && "top-shadow"
//           }`}
//         >
//           <a className="flex items-center gap-3  p-3 rounded-md cursor-pointer  hover:bg-[#E02D3C] hover:text-white  text-[#E02D3C] z-20" onClick={()=> setShowConfirmLogout(true)}>
//             <LogoutIcon className="lg:w-[1.5vw] md:w-[1.7vw] sm:w-[2.8vw] w-[3.5vw] aspect-square" />
//             Keluar
//           </a>

//           <img
//             src="./assets/img-navbar.png"
//             alt="random-image"
//             className="z-10 w-full h-auto"
//           />
//         </div>
//       </div>
//       {showConfirmLogout && (
//         <div className="fixed w-screen h-screen left-0 right-0 top-0  z-50 bg-black/50 flex items-center justify-center">
//           <div className="bg-white flex flex-col gap-2 p-5 rounded-lg text-sm">
//             {/* <LogoutIconAnimate /> */}
//             <span>Apakah Yakin Ingin Keluar ?</span>
//             <div className="flex w-full justify-between">
//               <button type="button" className="btn cursor-pointer rounded-xl border" onClick={()=> setShowConfirmLogout(false)}>Batal</button>
//               <button type="button" className="btn cursor-pointer rounded-xl bg-[#E02D3C] text-white px-4 " onClick={handleLogout} disabled={loading}>Yakin</button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }


import { navLinks } from "../config/navLinks"
import LogoutIcon from "../assets/navbar-icon/logout.svg?react"
import { Menu, ChevronRight } from "lucide-react"
import { useState, useContext, useEffect } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { logoutUser } from "../services/authServices"
import { AuthContext } from "../context/AuthContext"

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(false)
  const [showConfirmLogout, setShowConfirmLogout] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)

  const currentPath = useLocation().pathname
  const navigate = useNavigate()

  // 🔑 AMBIL ROLE & LOADING DARI CONTEXT
  const { role, loading } = useContext(AuthContext)

  // 🔒 JANGAN RENDER NAVBAR SEBELUM ROLE SIAP
  if (loading || !role) {
    return null
  }

  // buka dropdown otomatis kalau child aktif
  useEffect(() => {
    const activeParent = navLinks.find((link) => isChildActive(link))
    if (activeParent) {
      setOpenDropdown(activeParent.name)
    }
  }, [currentPath])

  // 🔥 FILTER NAVIGASI BERDASARKAN ROLE
  const filteredNavLinks = navLinks.filter((menu) => {
    if (role === "admin") {
      return ["Dashboard", "Backup Data"].includes(menu.name)
    }

    if (role === "tu") {
      return menu.name !== "Backup Data"
    }

    if (role === "guru") {
      return menu.name !== "Backup Data"
    }

    return false
  })

  const handleLogout = async () => {
    try {
      await logoutUser()
      navigate("/login")
    } catch (err) {
      console.error("Logout failed:", err)
    }
  }

  const isChildActive = (link) => {
    if (!link.child) return false
    return link.child.some((child) => currentPath.startsWith(child.path))
  }

  return (
    <div className="flex items-center w-full h-10 py-6 md:py-0 gap-7 md:flex-col md:h-screen md:shadow-md bg-white">
      {/* logo & toggle */}
      <div className="z-20 flex items-center w-full h-full gap-2 px-4 bg-white md:h-max md:px-0">
        <Menu
          className="block w-5 cursor-pointer md:hidden aspect-square"
          onClick={() => setOpenMenu(!openMenu)}
        />

        <div className="flex items-center justify-center gap-2 p-3 md:w-full w-max">
          <img
            src="/icon.svg"
            alt="icon-samatsaruba"
            className="md:w-[3.5vw] md:h-[3.5vw] w-7"
          />
          <h1 className="text-[#12BA44] font-bold md:text-[1.6vw] text-sm">
            SAMATSARUBA
          </h1>
        </div>
      </div>

      {/* navigation */}
      <div
        className={`absolute flex flex-col justify-between md:w-full w-[40%] h-dvh overflow-hidden md:static font-medium lg:text-[.9vw] md:text-[1.1vw] sm:text-[1.5vw] text-[2.2vw] ${
          openMenu ? "top-10 left-0 pt-10" : "-left-300 top-10"
        } transition-all duration-300 z-10 bg-white`}
      >
        {/* main navigation */}
        <div className="flex-1 overflow-y-auto no-scrollbar">
          <ul className="flex flex-col w-full gap-2 px-5">
            {filteredNavLinks.map((link) => {
              const Icon = link.icon
              const isDropdownOpen = openDropdown === link.name
              const isParentActive =
                currentPath === link.path || isChildActive(link)

              return (
                <li key={link.name} className="rounded-md cursor-pointer group">
                  {link.child ? (
                    <button
                      className={`relative cursor-pointer flex items-center w-full gap-2 p-3 rounded-md
                        ${
                          isParentActive
                            ? "bg-[#12BA44] text-white"
                            : "text-[#12BA44] hover:bg-[#0A6626] hover:text-white"
                        }
                      `}
                      onClick={() =>
                        setOpenDropdown(isDropdownOpen ? null : link.name)
                      }
                    >
                      <Icon className="lg:w-[1.5vw] md:w-[1.7vw] sm:w-[2.8vw] w-[3.5vw]" />
                      <span>{link.name}</span>

                      <ChevronRight
                        className={`absolute right-1 transition-transform duration-200 ${
                          isDropdownOpen ? "rotate-90 text-white" : ""
                        }`}
                      />
                    </button>
                  ) : (
                    <a
                      href={link.path}
                      className={`relative flex items-center gap-2 p-3 rounded-md
                        ${
                          currentPath === link.path
                            ? "bg-[#12BA44] text-white font-semibold"
                            : "text-[#12BA44] hover:bg-[#0A6626] hover:text-white"
                        }
                      `}
                    >
                      <Icon className="lg:w-[1.5vw] md:w-[1.7vw] sm:w-[2.8vw] w-[3.5vw]" />
                      <span>{link.name}</span>
                    </a>
                  )}

                  {/* dropdown child */}
                  {link.child && (
                    <ul
                      className={`flex flex-col gap-1 pl-8 text-xs ${
                        isDropdownOpen ? "block mt-2" : "hidden"
                      }`}
                    >
                      {link.child.map((child) => (
                        <li key={child.path}>
                          <a
                            href={child.path}
                            className={`block px-3 py-2 rounded-md
                              ${
                                currentPath === child.path
                                  ? "bg-[#12BA44] text-white"
                                  : "text-[#12BA44] hover:bg-[#0A6626] hover:text-white"
                              }
                            `}
                          >
                            {child.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              )
            })}
          </ul>
        </div>

        {/* logout */}
        <div className="w-full px-5 pt-2 shrink-0">
          <button
            className="w-full flex items-center gap-3 p-3 rounded-md cursor-pointer hover:bg-[#E02D3C] hover:text-white text-[#E02D3C]"
            onClick={() => setShowConfirmLogout(true)}
          >
            <LogoutIcon className="lg:w-[1.5vw] md:w-[1.7vw] sm:w-[2.8vw] w-[3.5vw]" />
            Keluar
          </button>

          <img
            src="./assets/img-navbar.png"
            alt="random-image"
            className="w-full h-auto"
          />
        </div>
      </div>

      {/* confirm logout */}
      {showConfirmLogout && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">
          <div className="bg-white flex flex-col gap-3 p-5 rounded-lg text-sm">
            <span>Apakah yakin ingin keluar?</span>
            <div className="flex justify-between">
              <button
                className="btn border rounded-xl"
                onClick={() => setShowConfirmLogout(false)}
              >
                Batal
              </button>
              <button
                className="btn bg-[#E02D3C] text-white rounded-xl px-4"
                onClick={handleLogout}
              >
                Yakin
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
