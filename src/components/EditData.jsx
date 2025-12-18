import { X, Eye, EyeClosed } from "lucide-react"
import { useState } from "react"
import { classOptions } from "../data/filterData"

export default function EditData({ closeForm, data }) {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <form className="w-[50%] h-max p-6 bg-white shadow-xl rounded-xl space-y-3">
      {/* header form */}
      <div className="flex justify-between w-full mb-7">
        <h2 className="text-lg font-medium">Edit Data Sisa</h2>
        <X onClick={closeForm} className="cursor-pointer" strokeWidth={1.5} />
      </div>
      
      {/* name */}
      <fieldset className="w-full fieldset">
        <legend className="">Nama Lengkap</legend>
        <input
          type="text"
          className="w-full input input-sm validator"
          defaultValue={data.nama}
          required
          placeholder="Masukkan Nama Lengkap"
        />
      </fieldset>
      <div className="w-full flex justify-between">
         {/* noinduk */}
      <fieldset className="w-[48%] fieldset">
        <legend className="">No. Induk</legend>
        <label className="w-full input input-sm validator">
          <input type="text" placeholder="no. induk" required defaultValue={data.noinduk}/>
        </label>
        </fieldset>
         {/* nisn */}
      <fieldset className="w-[48%] fieldset">
        <legend className="">No. Induk Siswa Nasional (NISN)</legend>
        <label className="w-full input input-sm validator">
            <input type="text" placeholder="nisn" required defaultValue={data.nisn} />
        </label>
      </fieldset>
     </div>
      <div className="w-full flex justify-between">
        {/* tempat */}
      <fieldset className="w-[32%] fieldset">
        <legend className="">Tempat Lahir</legend>
        <label className="w-full input input-sm validator">
          <input type="text" placeholder="Tempat Lahir" required />
        </label>
        </fieldset>
        {/* tgl lahir */}
        <fieldset className="w-[32%] fieldset">
        <legend className="">Tanggal Lahir</legend>
        <label className="w-full input input-sm validator">
          <input type="date"  required />
        </label>
        </fieldset>
        {/* jenis kelamin*/}
      <fieldset className="w-[32%] fieldset ">
        <legend>Jenis Kelamin</legend>
        <select
          defaultValue=""
          className="w-full h-8 px-3 text-xs border border-gray-300 rounded-sm focus:outline-none focus:ring-2 "
          required
        >
          <option value="" disabled>
            Jenis Kelamin
          </option>
          <option value="Laki-Laki">Admin</option>
          <option value="Perempuan">Tata Usaha</option>

        </select>
      </fieldset>
      </div>
       {/* Alamat  */}
        <fieldset className="w-full fieldset">
        <legend className="">Alamat Lengkap</legend>
        <label className="w-full input input-sm validator">
          <input type="text"  placeholder="Alamat" required />
        </label>
      </fieldset>
      
      <div className="w-full flex justify-between">
        
        {/* kelas */}
      <fieldset className="w-[32%] fieldset ">
        <legend>Kelas</legend>
        <select
          defaultValue=""
          className="w-full h-8 px-3 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 "
          required
        >
            <option value="" disabled>
              Kelas
            </option>
             {classOptions.map((item, index) => (
                <option key={index} value={item}>{item}</option>
              ))}
        </select>
      </fieldset>
        {/* semester */}
        <fieldset className="w-[32%] fieldset ">
        <legend>Semeseter (Saat Ini)</legend>
        <select
          defaultValue=""
          className="w-full h-8 px-3 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2  "
          required
        >
            <option value="" disabled>
              Semester
            </option>
            <option value="gasal">Gasal</option>
            <option value="genap">Genap</option>
        </select>
      </fieldset>
        {/* tahun masuk*/}
       <fieldset className="w-[32%] fieldset">
        <legend className="">Tahun Masuk</legend>
        <label className="w-full input input-sm validator">
          <input type="text"  placeholder="tahun masuk" required />
        </label>
      </fieldset>
      </div>
       <div className="w-full flex justify-between">
         {/* nama wali murid */}
      <fieldset className="w-[48%] fieldset">
        <legend className="">Nama Wali Murid</legend>
        <label className="w-full input input-sm validator">
          <input type="text" placeholder="Nama Wali Murid" required />
        </label>
        </fieldset>
         {/* No. Telpon Wali Murid */}
      <fieldset className="w-[48%] fieldset">
        <legend className="">No. Telpon Wali Murid</legend>
        <label className="w-full input input-sm validator">
          <input type="text" placeholder="No. Telp" required />
        </label>
      </fieldset>
     </div>
      <div className="w-full flex justify-between">
         {/* Nama Wali Kleas */}a
      <fieldset className="w-[48%] fieldset">
        <legend className="">Nama Wali Kelas</legend>
        <label className="w-full input input-sm validator">
          <input type="text" placeholder="Nama Wali Muri" required />
        </label>
        </fieldset>
         {/* no telpon wali kelas */}
      <fieldset className="w-[48%] fieldset">
        <legend className="">No. Telpon Wali Kleas</legend>
        <label className="w-full input input-sm validator">
          <input type="text" placeholder="No. Telp" required />
        </label>
      </fieldset>
     </div>
      {/* Submit Button */}
      <button
        type="submit"
        className="btn w-full bg-[#12BA44] rounded-lg text-white"
      >
        Simpan Perubahan
      </button>
    </form>
  )
}
