import {  X} from "lucide-react"
import { mapelOptions, pengajarOptions } from "../data/filterData"

export default function EditScore({ closeForm , data, onSubmit}) {
  return (
    <form className="w-[50%] h-max p-6 bg-white shadow-xl rounded-xl space-y-3" onSubmit={onSubmit}>
      {/* header form */}
      <div className="flex justify-between w-full mb-7">
        <h2 className="text-lg font-medium">Tambah Data Pengguna</h2>
        <X onClick={closeForm} className="cursor-pointer" strokeWidth={1.5} />
      </div>
      <div className="flex justify-between">
          {/* select mapel */}
      <fieldset className="w-[48%] fieldset ">
        <legend>Mata Pelajaran</legend>
        <select
          defaultValue={data.mapel}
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
          {/* select pengajar */}
      <fieldset className="w-[48%] fieldset ">
        <legend>Pengajar</legend>
        <select
          defaultValue={data.pengajar}
          className="w-full h-8 px-3 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 "
          required
        >
          <option value="" disabled>
            Pilih Pengajar
          </option>
          {pengajarOptions.map((item, index) => (
            <option key={index} value={item}>{item}</option>
          ))}
        </select>
      </fieldset>
      </div>

  
      <div className=" w-full flex  justify-between">
        {/* nilai sikap */}
      <fieldset className="w-[32%] fieldset">
        <legend className="">Nilai Sikap</legend>
        <input
          type="text"
            className="w-full input input-sm validator"
            defaultValue={data.sikap}
          required
          placeholder="Masukkan Nilai Sikap"
        />
        </fieldset>
        {/* nilai akhir */}
      <fieldset className="w-[32%]] fieldset">
        <legend className="">Nilai Akhir</legend>
        <input
            type="text"
            defaultValue={data.nilaiakhir}
          className="w-full input input-sm validator"
          required
          placeholder="Masukkan Nilai Akhir"
        />
      </fieldset>
      {/* kkm */}
      <fieldset className="w-[32%] fieldset">
        <legend className="">KKM</legend>
        <input
            type="text"
            defaultValue={data.kkm}
          className="w-full input input-sm validator"
          required
          placeholder="Masukkan KKM"
        />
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
