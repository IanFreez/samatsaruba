// JUST FOR DEV HOME, IF DONE DELETE THIS FILE

import Navbar from "../components/Navbar"
import Header from "../components/Header"
import HeaderContent from "../components/AdminComponent/HeaderContent"
import UniversalTable from "../components/UniversalTable"
import Pagination from "../components/Pagination"
import AddNewAccount from "../components/AdminComponent/AddNewAccount"
import { dummyUsers } from "../data/dummyUsers"
import { userTableColumns } from "../config/userTableColumns"
import { useState } from "react"
import { useAuthGuard } from "../hooks/useAuthGuard"

export default function Home() {
  const { user, role } = useAuthGuard() // pakai hook
  const [page, setPage] = useState(1)
  const [openForm, setOpenForm] = useState(false)
  const perPage = 10
  const totalPages = Math.ceil(dummyUsers.length / perPage)
  const paginatedData = dummyUsers.slice((page - 1) * perPage, page * perPage)

  console.log("User:", user)
  console.log("Role:", role)

  // Dummy users table
  const columns = userTableColumns(
    (value) => (
      <div
        className={`px-2 py-1 text-center text-[0.8vw] rounded font-medium ${
          value === "Aktif"
            ? "bg-[#C6F7D4] text-[#0F9E48]"
            : "bg-[#F8C7CD] text-[#B31221]"
        }`}
      >
        {value}
      </div>
    ),
    (row, index) => (
      <div className="flex gap-2 text-[0.8vw]">
        <button
          className="flex items-center gap-1 px-3 py-1 text-white bg-blue-500 rounded-md cursor-pointer"
          onClick={() => {
            console.log("Edit:", row, index)
            setOpenForm(true)
          }}
        >
          Edit
        </button>
        <button
          className="flex items-center gap-1 px-3 py-1 text-white bg-red-500 rounded-md cursor-pointer"
          onClick={() => {
            console.log("Delete:", row, index)
          }}
        >
          Hapus
        </button>
      </div>
    )
  )

  return (
    <div className="flex w-screen h-screen p-0 m-0 overflow-hidden">
      <div className="lg:w-[20%] md:w-[35%] w-full md:static md:h-screen h-max fixed z-50 flex items-center shadow-md bg-white">
        <nav className="w-[35%] md:w-full">
          <Navbar />
        </nav>
        <header className=" md:hidden w-[65%]">
          <Header />
        </header>
      </div>

      <main className="bg-[#F8F9FC] md:w-[80%] w-full md:mt-0 mt-20 flex flex-col gap-10 items-center relative">
        <header className="hidden w-full md:block">
          <Header />
        </header>

        {/* Main content */}
        <div className="w-[96%] h-[88%] bg-white shadow-2xl rounded-md flex flex-col overflow-hidden">
          <HeaderContent
            openForm={() => setOpenForm(true)}
            content="homeAdmin"
          />

          {/* Table Area */}
          <div className="flex flex-col flex-1 overflow-hidden">
            <div className="flex-1 px-3 overflow-y-auto">
              <UniTable columns={columns} data={paginatedData} />
            </div>
            {dummyUsers.length !== 0 && (
              <div className="flex items-center justify-between w-full p-3">
                <p className="px-2 mt-2 text-xs text-gray-600">
                  Menampilkan {(page - 1) * perPage + 1} –{" "}
                  {Math.min(page * perPage, dummyUsers.length)} dari{" "}
                  {dummyUsers.length}
                </p>
                <Pagination
                  page={page}
                  totalPages={totalPages}
                  onPageChange={setPage}
                />
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Form new account */}
      {openForm && (
        <div className="absolute w-screen h-screen top-0 left-0 flex items-center justify-center bg-black/50 z-30">
          <AddNewAccount closeForm={() => setOpenForm(false)} />
        </div>
      )}
    </div>
  )
}
