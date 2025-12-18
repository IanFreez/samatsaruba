import { X, Eye, EyeClosed } from "lucide-react"
import { useState } from "react"

export default function AddNewEductor({ closeForm }) {
  const [showPassword, setShowPassword] = useState(false)
  return (
    <form className="w-[50%] h-max p-6 bg-white shadow-xl rounded-xl space-y-3">
      {/* header form */}
      <div className="flex justify-between w-full mb-7">
        <h2 className="text-lg font-medium">Tambah Data Pengguna</h2>
        <X onClick={closeForm} className="cursor-pointer" strokeWidth={1.5} />
      </div>
     
       {/* name */}
      <fieldset className="w-full fieldset">
        <legend className="">Nama Lengkap (Beserta Gelar)</legend>
        <input
          type="text"
          className="w-full input input-sm validator"
          required
          placeholder="Masukkan Nama Lengkap Beserta Gelarnya"
        />
      </fieldset>
      {/* nip */}
      <fieldset className="w-full fieldset">
        <legend className="">NIP (Nomor Induk Pegawai)</legend>
        <input
          type="number"
          className="w-full input input-sm validator"
          required
          placeholder="Masukkan Nama Lengkap Beserta Gelarnya"
        />
      </fieldset>
      <div className="w-full flex justify-between">
        {/* tmpt lahir */}
      <fieldset className="w-[32%] fieldset">
        <legend className="">Tempat Lahir</legend>
        <input
          type="text"
          className="w-full input input-sm validator"
          required
          placeholder="Masukkan Tempat Lahir"
        />
        </fieldset>
        {/* tgl lahir */}
      <fieldset className="w-[32%] fieldset">
        <legend className="">Tanggal Lahir</legend>
        <input
          type="date"
          className="w-full input input-sm validator"
          required
   
        />
        </fieldset>
        {/* Jenis Kelamin*/}
      <fieldset className="w-[32%] fieldset ">
        <legend>Jenis Kelamin</legend>
        <select
          defaultValue=""
          className="w-full h-8 px-3 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 "
          required
        >
          <option value="" disabled>
            Pilih Jenis Kelamin
          </option>
          <option value="laki-laki">Laki-Laki</option>
          <option value="perempuan">Perempuan</option>
        
        </select>
      </fieldset>
      </div>
      {/* alamat */}
      <fieldset className="w-full fieldset">
        <legend className="">Alamat</legend>
        <input
          type="number"
          className="w-full input input-sm validator"
          required
          placeholder="Masukkan Alamat Lengkap"
        />
      </fieldset>
      {/* notelp */}
      <fieldset className="w-full fieldset">
        <legend className="">No.Telp</legend>
        <input
          type="number"
          className="w-full input input-sm validator"
          required
          placeholder="Masukkan no Telp"
        />
      </fieldset>
      <div className="w-full flex justofy-between">
           {/* jabatan*/}
      <fieldset className="w-[48%] fieldset ">
        <legend>Jenis Kelamin</legend>
        <select
          defaultValue=""
          className="w-full h-8 px-3 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 "
          required
        >
          <option value="" disabled>
            Pilih Jabatan
          </option>
          <option value="guru">Guru</option>
          <option value="walas">Wali Kelas</option>
        
        </select>
        </fieldset>
         {/* pengajar*/}
      <fieldset className="w-[48%] fieldset ">
        <legend>Pengajar</legend>
        <select
          defaultValue=""
          className="w-full h-8 px-3 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 "
          required
        >
          <option value="" disabled>
            Pilih Mapel
          </option>
          <option value="bindo">Bahasa Indonesia</option>
          <option value="binggris">Bahasa Inggris</option>
        
        </select>
      </fieldset>
      </div>
      {/* file input pas foto  */}
        <fieldset className="fieldset w-full">
          <legend className="">Pas Foto 3x4</legend>

          <input
            type="file"
            name="foto"
            accept="image/*"
            className="file-input file-input-sm"
          />

          {/* PREVIEW TARUH DI SINI */}
          {/* {formData.foto && (
            <img
              src={URL.createObjectURL(formData.foto)}
              alt="Preview"
              className="mt-2 w-24 h-32 object-cover rounded-md border"
            />
          )} */}
        </fieldset>
  
      
      {/* Submit Button */}
      <button
        type="submit"
        className="btn w-full bg-[#12BA44] rounded-lg text-white"
      >
        Tambah
      </button>
    </form>
  )
}
