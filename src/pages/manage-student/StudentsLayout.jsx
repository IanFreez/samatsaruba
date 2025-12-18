import Navbar from "../../components/Navbar"
import Header from "../../components/Header"
import { Outlet } from "react-router-dom"

export default function StudentsLayout() {
  return (
    <div className="flex w-screen h-screen p-0 m-0 overflow-hidden ">
      <div className="lg:w-[20%] md:w-[35%] w-full md:static md:h-screen h-max fixed z-20 flex items-center shadow-md bg-white">
        <nav className="w-[35%] md:w-full">
          <Navbar />
        </nav>
        <header className=" md:hidden w-[65%]">
          <Header />
        </header>
      </div>

      <main className="bg-[#F8F9FC] md:w-[80%] w-full md:mt-0 mt-20 flex flex-col gap-5 items-center relative overflow-auto ">
        <header className="hidden w-full md:block">
          <Header />
        </header>

        {/* Main content */}
        <div className="w-[96%] h-[85%]  "><Outlet/></div>
      </main>
    </div>
  )
}
