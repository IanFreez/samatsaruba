import { useEffect, useState } from "react"
import HomeLayout from "../../components/HomeLayout"
import HeaderContent from "../../components/AdminComponent/HeaderContent"
import UniversalTable from "../../components/UniversalTable"
import Pagination from "../../components/Pagination"
import AddNewAccount from "../../components/AdminComponent/AddNewAccount"
import SuccessMassage from "../../components/SuccessMassage"
import ConfirmDelete from "../../components/ConfirmDelete"

import { fetchAccounts } from "../../services/accountService"
import { userTableColumns } from "../../config/userTableColumns"
import { useAuthGuard } from "../../hooks/useAuthGuard"
import axios from "axios"

export default function HomeAdmin() {
  const { user, role, token, loading: authLoading } = useAuthGuard()

  const [page, setPage] = useState(1)
  const [users, setUsers] = useState([])
  const [pagination, setPagination] = useState(null)
  const [loading, setLoading] = useState(false)
  const [openForm, setOpenForm] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [editUser, setEditUser] = useState(null)

  const [confirmDelete, setConfirmDelete] = useState({ open: false, uid: null })

  const loadAccounts = async () => {
    setLoading(true)
    try {
      const res = await fetchAccounts({ page, token })
      const mappedUsers = (res.data ?? []).map(u => ({
        id_akun: u.id_akun,
        email: u.email,
        roles: u.roles,
        pass: u.pass,
        status: "Aktif",
        actions: null
      }))
      setUsers(mappedUsers)
      setPagination(res.pagination ?? null)
    } catch (err) {
      console.error("FETCH ERROR:", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!authLoading && user && role === "admin") {
      loadAccounts()
    }
  }, [authLoading, user, role, page, token])

  useEffect(() => {
    if (showSuccess) {
      const timer = setTimeout(() => setShowSuccess(false), 3000)
      return () => clearTimeout(timer)
    }
  }, [showSuccess])

  const handleDelete = async (uid) => {
    if (!token) return alert("Token missing")
    try {
      await axios.delete("https://ianono.my.id/acc/delete-account", {
        headers: { Authorization: `Bearer ${token}` },
        data: { uid }
      })
      setShowSuccess(true)
      setConfirmDelete({ open: false, uid: null })
      loadAccounts()
    } catch (err) {
      console.error("Delete error:", err)
      alert("Gagal menghapus akun")
    }
  }

  const columns = userTableColumns(
    (value) => (
      <div
        className={`px-2 py-1 text-center text-xs rounded font-medium ${
          value === "Aktif"
            ? "bg-[#C6F7D4] text-[#0F9E48]"
            : "bg-[#F8C7CD] text-[#B31221]"
        }`}
      >
        {value}
      </div>
    ),
    (row) => (
      <div className="flex gap-2 text-xs">
        <button
          className="px-3 py-1 cursor-pointer text-white bg-blue-500 rounded-md"
          onClick={() => {
            setEditUser(row)
            setOpenForm(true)
          }}
        >
          Edit
        </button>

        <button
          className="px-3 py-1 cursor-pointer text-white bg-red-500 rounded-md"
          onClick={() => setConfirmDelete({ open: true, uid: row.id_akun })}
        >
          Hapus
        </button>
      </div>
    )
  )

  const renderInfo = () => {
    if (!pagination) return null
    const { page, pageSize, total } = pagination
    const start = (page - 1) * pageSize + 1
    const end = Math.min(page * pageSize, total)
    return (
      <p className="px-2 mt-2 text-xs text-gray-600">
        Menampilkan {start}–{end} dari {total} data
      </p>
    )
  }

  return (
    <HomeLayout>
      <div className="flex flex-col w-full h-full overflow-hidden bg-white rounded-md shadow-2xl">
        <HeaderContent openForm={() => setOpenForm(true)} content="homeAdmin" />

        <div className="flex flex-col flex-1 overflow-hidden">
          <div className="flex-1 px-3 overflow-y-auto">
            {!loading && pagination && (
              <UniversalTable columns={columns} data={users} />
            )}
            {loading && (
              <p className="p-4 text-sm text-gray-500">Loading...</p>
            )}
          </div>

          <div className="flex justify-between items-center px-3 py-2">
            {renderInfo()}
            {pagination && pagination.totalPages > 1 && (
              <Pagination
                pagination={pagination}
                onChange={setPage}
              />
            )}
          </div>
        </div>

       {openForm && (
          <div className="fixed top-0 left-0 z-30 flex items-center justify-center w-screen h-screen bg-black/50">
            <AddNewAccount
              closeForm={() => {
                setOpenForm(false)
                setEditUser(null)
              }}
              editData={editUser}
              token={token} // penting untuk request API
              onSuccess={() => {
                setOpenForm(false)
                setEditUser(null)
                setShowSuccess(true)
                loadAccounts()
              }}
            />
          </div>
        )}


        {confirmDelete.open && (
          <div className="fixed top-0 left-0 z-30 flex items-center justify-center w-screen h-screen bg-black/50">
            <ConfirmDelete
              handleClose={() => setConfirmDelete({ open: false, uid: null })}
              handleConfirm={() => handleDelete(confirmDelete.uid)}
            />
          </div>
        )}

      </div>

      <div className={`w-full absolute transition-all duration-300 ease-in-out  ${showSuccess ? "top-18 opacity-100" : "top-10 opacity-0"}`}>
        <SuccessMassage label="Data Berhasil Diperbarui" handleClose={() => setShowSuccess(false)}/>
      </div>
    </HomeLayout>
  )
}
