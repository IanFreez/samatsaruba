import { X, Eye, EyeClosed } from "lucide-react"
import { useState } from "react"
import { classOptions, mapelOptions } from "../data/filterData"


export default function AddNewSchedule({ closeForm, onSubmit }) {
  const [showPassword, setShowPassword] = useState(false)


  return (
    <form className="w-[50%] h-max p-6 bg-white shadow-xl rounded-xl space-y-3" onSubmit={onSubmit}>
      {/* header form */}
      <div className="flex justify-between w-full mb-7">
        <h2 className="text-lg font-medium">Tambah Jadwal</h2>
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
      
      <div className="w-full flex justify-between">
          {/* mapel*/}
      <fieldset className="w-[48%] fieldset ">
        <legend>Mata Pelajaran</legend>
        <select
          defaultValue=""
          className="w-full h-8 px-3 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 "
          required
        >
          <option value="" disabled>
            Pilih Mapel
          </option>
            {mapelOptions.map((item, index) => (
                        <option key={index} value={item}>{item}</option>
                      ))}

        
        </select>
      </fieldset>
        {/* kelas*/}
     <fieldset className="w-[48%] fieldset ">
              <legend>Kelas</legend>
              <select
              defaultValue=""
            name="kelas"
                className="w-full h-8 px-3 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 "
                required
              >
                <option value="" disabled>
                  Pilih Kelas
            </option>
             {classOptions.map((item, index) => (
                        <option key={index} value={item}>{item}</option>
                      ))}

                
              </select>
            </fieldset>
      </div>

      <div className="w-full flex justify-between">
        {/* tmpt lahir */}
      <fieldset className="w-[32%] fieldset">
        <legend className="">Hari</legend>
        <input
          type="text"
          className="w-full input input-sm validator"
          required
          placeholder="Masukkan Hari"
        />
        </fieldset>
        {/* tgl lahir */}
      <fieldset className="w-[32%] fieldset">
        <legend className="">Dari Jam</legend>
        <input
          type="time"
          className="w-full input input-sm validator"
          required
   
        />
        </fieldset>
        {/* Jenis Kelamin*/}
        {/* tgl lahir */}
      <fieldset className="w-[32%] fieldset">
        <legend className="">Sampai Jam</legend>
        <input
          type="time"
          className="w-full input input-sm validator"
          required
   
        />
        </fieldset>
      </div>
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
