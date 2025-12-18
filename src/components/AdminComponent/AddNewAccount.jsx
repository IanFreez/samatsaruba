import { X, Eye, EyeClosed } from "lucide-react"
import { useState, useEffect } from "react"
import { useAuthGuard } from "../../hooks/useAuthGuard"
import axios from "axios"

export default function AddNewAccount({ closeForm, onSuccess, editData = null }) {
  const { token } = useAuthGuard()
  const isEdit = !!editData

  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    role: "",
    name: "",
    email: "",
    password: "",
  })
  const [initialData, setInitialData] = useState({
    role: "",
    password: "",
  })

  // set initial values saat edit
  useEffect(() => {
    if (isEdit) {
      setFormData({
        role: editData.roles || "",
        name: editData.name || "",
        email: editData.email || "",
        password: editData.pass || "", // ambil password dari data
      })
      setInitialData({
        role: editData.roles || "",
        password: editData.pass || "",
      })
    }
  }, [editData, isEdit])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!token) return alert("Token missing")

    setLoading(true)
    try {
      if (isEdit) {
        // cek perubahan
        const promises = []
        if (formData.password !== initialData.password) {
          if (!formData.password) {
            return alert("Password tidak boleh kosong")
          }
          // reset password
          promises.push(
            axios.put(
              "https://ianono.my.id/acc/reset-pass",
              { uid: editData.id_akun, newPassword: formData.password },
              { headers: { Authorization: `Bearer ${token}` } }
            )
          )
        }

        if (formData.role !== initialData.role) {
          if (!formData.role) {
            return alert("Role harus dipilih")
          }
          // change role
          promises.push(
            axios.put(
              "https://ianono.my.id/acc/changerole",
              { uid: editData.id_akun, roles: formData.role },
              { headers: { Authorization: `Bearer ${token}` } }
            )
          )
        }

        if (promises.length === 0) {
          alert("Tidak ada perubahan yang dilakukan")
          return
        }

        await Promise.all(promises)
        if (onSuccess) onSuccess()
        closeForm()
      } else {
        // create mode
        if (!formData.email || !formData.password || !formData.role || !formData.name) {
          return alert("This input must be filled")
        }

        await axios.post(
          "https://ianono.my.id/acc/create-account",
          {
            email: formData.email,
            password: formData.password,
            roles: formData.role,
            name: formData.name,
          },
          { headers: { Authorization: `Bearer ${token}` } }
        )
        if (onSuccess) onSuccess()
        closeForm()
      }
    } catch (err) {
      console.error("Submit error:", err)
      alert("Gagal melakukan aksi")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-[50%] h-max p-6 bg-white shadow-xl rounded-xl space-y-3"
    >
      <div className="flex justify-between w-full mb-7">
        <h2 className="text-lg font-medium">
          {isEdit ? "Edit Akun" : "Tambah Data Pengguna"}
        </h2>
        <X onClick={closeForm} className="cursor-pointer" strokeWidth={1.5} />
      </div>

      {/* select role */}
      <fieldset className="w-full fieldset">
        <legend>Role</legend>
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="w-full h-10 px-3 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2"
          required
        >
          <option value="" disabled>
            Pilih Salah Satu Role
          </option>
          <option value="admin">Admin</option>
          <option value="tu">Tata Usaha</option>
          <option value="guru">Guru</option>
        </select>
      </fieldset>

      {/* name */}
      <fieldset className="w-full fieldset">
        <legend>Nama</legend>
        <input
          type="text"
          name="name"
          className="w-full input input-sm"
          value={formData.name}
          onChange={handleChange}
          placeholder="Masukkan Nama Lengkap Beserta Gelarnya"
          disabled={isEdit}
        />
      </fieldset>

      {/* email */}
      <fieldset className="w-full fieldset">
        <legend>Email</legend>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="user@gmail.com"
          className="w-full input input-sm"
          disabled={isEdit}
        />
      </fieldset>

      {/* password */}
      <fieldset className="w-full fieldset">
        <legend>Password</legend>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder={isEdit ? "Kosongi jika tidak ingin reset password" : "Password Minimal 8 Karakter"}
            minLength={8}
            className="w-full input input-sm"
          />
          {showPassword ? (
            <Eye
              className="w-4 cursor-pointer absolute right-2 top-2"
              onClick={() => setShowPassword(!showPassword)}
            />
          ) : (
            <EyeClosed
              className="w-4 cursor-pointer absolute right-2 top-2"
              onClick={() => setShowPassword(!showPassword)}
            />
          )}
        </div>
      </fieldset>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className={`btn w-full bg-[#12BA44] rounded-lg text-white ${
          loading ? "opacity-50 cursor-not-allowed" : ""
        }`}
      >
        {loading ? (isEdit ? "Updating..." : "Menyimpan...") : isEdit ? "Update" : "Tambah"}
      </button>
    </form>
  )
}
