import { JobOptios } from "../data/filterData"

export default function StepFinish({ formData, onChange }) {
  return (
    

      <div className="text-sm text-gray-700 space-y-2">
        {/* nama Wali Murid|| row 1*/}
          <fieldset className="w-full fieldset">
            <legend className="">Nama Wali Murid</legend>
            <input
          type="text"
          name="namaWaliMurid"
          onChange={onChange}
          value={formData.namaWaliMurid}
            className="w-full input input-sm validator"
            required
              placeholder="Masukkan Nama Lengkap"
            />
      </fieldset>
      {/* row 2 */}
      <div className="w-full flex justify-between">
         {/* pekerjaan */}
           <fieldset className="w-[48%] fieldset ">
                        <legend>Pekerjaan</legend>
                        <select
            defaultValue=""
            name="pekerjaanWaliMurid"
            onChange={onChange}
            value={formData.pekerjaanWaliMurid}
                          className="w-full h-8 px-3 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 "
                          required
                        >
                          <option value="" disabled>
                            Pilih Pekerjaan
                      </option>
                       {JobOptios.map((item, index) => (
                                  <option key={index} value={item}>{item}</option>
                                ))}
          
                          
                        </select>
                      </fieldset>
        {/* no telp (Whatsapp) */}
          <fieldset className="w-[48%] fieldset">
            <legend className="">No.Telp (Whatsapp)</legend>
            <input
            type="number"
            name="whatsappWaliMurid"
            onChange={onChange}
            value={formData.whatsappWaliMurid}
            className="w-full input input-sm validator"
            required
              placeholder="Masukkan No Whatsapp"
            />
        </fieldset>
      </div>
      {/*  row 3 || alamatlengkap */}
        <fieldset className="w-full fieldset">
            <legend className="">Alamat Lengkap</legend>
            <input
          type="text"
          name="alamatWaliMurid"
          onChange={onChange}
          value={formData.alamatWaliMurid}
            className="w-full input input-sm validator"
            required
              placeholder="Masukkan Nama Lengkap"
            />
      </fieldset>
      </div>
  )
}
