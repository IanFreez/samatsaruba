import { classOptions , pengajarOptions} from "../data/filterData"


export default function StepAcademic({ formData, onChange }) {
  return (

    <div className="flex flex-col gap-2">
      {/* row 1 */}
      <div className="w-full flex justify-between">
         {/* no siwsa */}
          <fieldset className="w-[48%] fieldset">
            <legend className="">No.Siswa</legend>
            <input
            type="number"
            name="noSiswa"
            onChange={onChange}
            value={formData.noSiswa}
            className="w-full input input-sm validator"
            required
              placeholder="Masukkan Nama Lengkap"
            />
        </fieldset>
        {/* nisn */}
          <fieldset className="w-[48%] fieldset">
            <legend className="">NISN</legend>
            <input
            type="number"
            name="nisnSiswa"
            onChange={onChange}
            value={formData.nisnSiswa}
            className="w-full input input-sm validator"
            required
              placeholder="Masukkan Nama Lengkap"
            />
        </fieldset>
      </div>
      {/* row 2 */}
       <div className="w-full flex justify-between">
         {/* kelas */}
          <fieldset className="w-[32%] fieldset ">
              <legend>Kelas</legend>
              <select
              defaultValue=""
            name="kelas"
            onChange={onChange}
            value={formData.kelas}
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
        {/* semester now */}
          <fieldset className="w-[32%] fieldset ">
              <legend>Semester (Saat Ini)</legend>
              <select
            defaultValue=""
            name="semester"
            onChange={onChange}
            value={formData.semester}
                className="w-full h-8 px-3 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 "
                required
              >
                <option value="" disabled>
                  Pilih Semester
                </option>
                <option value="gasal">Gasal</option>
                <option value="genap">Genap</option>
              </select>
            </fieldset>
          {/* Tahun Masuk */}
          <fieldset className="w-[32%] fieldset">
            <legend className="">Tahun Masuk</legend>
            <input
              type="text"
              name="tahunMasuk"
              value={formData.tahunMasuk}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, "").slice(0, 4)
                onChange({
                  target: {
                    name: "tahunMasuk",
                    value: val,
                  },
                })
              }}
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={4}
              className="w-full input input-sm validator"
              placeholder="YYYY"
              required
            />

        </fieldset>
      </div>
      {/* ro2 3 */}
      <div className="w-full flex justify-between">
         {/* walas */}
           <fieldset className="w-[48%] fieldset ">
              <legend>Wali Kelas</legend>
              <select
            defaultValue=""
            name="waliKelas"
            onChange={onChange}
            value={formData.waliKelas}
                className="w-full h-8 px-3 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 "
                required
              >
                <option value="" disabled>
                  Pilih Wali Kelas
            </option>
             {pengajarOptions.map((item, index) => (
                        <option key={index} value={item}>{item}</option>
                      ))}

                
              </select>
            </fieldset>
        {/* no telp */}
          <fieldset className="w-[48%] fieldset">
            <legend className="">No.Telp (Otomatis)</legend>
            <input
            type="tel"
            name="noTelpWaliKelas"
            value={formData.noTelpWaliKelas}
            onChange={onChange}
            className="w-full input input-sm validator"
            required
          
          />
        </fieldset>
      </div>
      {/* row 4 */}
      
      <fieldset className="flex gap-6 text-xs text-black fieldset space-y-1">
        <legend>Status Siswa</legend>
        <label className="label cursor-pointer gap-2">
          <input
            type="radio"
            name="status"
            value="Aktif"
            onChange={onChange}
            defaultChecked
            checked={formData.status == "Aktif"}
            className="radio radio-success radio-xs"
          />
          <span className="label-text  font-medium">
            Aktif
          </span>
        </label>

        <label className="label cursor-pointer gap-2">
          <input
            type="radio"
            name="status"
            value="Nonaktif"
            onChange={onChange}
            
            checked={formData.status == "Nonaktif"}
            className="radio radio-success radio-xs"
          />
          <span className="label-text  font-medium">
            Nonaktif
          </span>
        </label>
        <label className="label cursor-pointer gap-2">
          <input
            type="radio"
            name="status"
            value="Skorsing"
             onChange={onChange}
            checked={formData.status == "Skorsing"}
            className="radio radio-success radio-xs"
          />
          <span className="label-text  font-medium">
            Skorsing
          </span>
        </label>
      </fieldset>
       

      </div>
    
  )
}
