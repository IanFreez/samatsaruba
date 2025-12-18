export default function StepIdentity({ formData, onChange }) {
  return (

      <div className="flex flex-col gap-2">
        {/* name */}
          <fieldset className="w-full fieldset">
            <legend className="">Nama Lengkap Siswa</legend>
            <input
          type="text"
          name="nama"
          value={formData.nama}
          onChange={onChange}
              className="w-full input input-sm validator"
              required
              placeholder="Masukkan Nama Lengkap"
            />
        </fieldset>
        <div className="w-full flex justify-between ">
          {/* Tempat lahir */}
          <fieldset className="w-[32%] fieldset">
            <legend className="">Tempat</legend>
            <input
            type="text"
            name="tempatLahir"
            onChange={onChange}
            value={formData.tempatLahir}
              className="w-full input input-sm validator"
              required
              placeholder="Masukkan Tempat Lahir"
            />
          </fieldset>
           {/* Tanggal Lahir */}
          <fieldset className="w-[32%] fieldset">
            <legend className="">Tanggal Lahir</legend>
            <input
            type="date"
            name="tanggalLahir"
            onChange={onChange}
            value={formData.tanggalLahir}
              className="w-full input input-sm validator"
              required
            />
          </fieldset>
          {/* Jenis kelamin */}
            <fieldset className="w-[32%] fieldset ">
              <legend>Jenis Kelamin</legend>
          <select
            name="jenisKelamin"
            value={formData.jenisKelamin}
            onChange={onChange}
                defaultValue=""
                className="w-full h-8 px-3 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 "
                required
              >
                <option value="" disabled>
                  Pilih Jenis kelamin
                </option>
                <option value="laki-laki">Laki-Laki</option>
                <option value="perempuan">Perempuan</option>
              </select>
            </fieldset>
        </div>
        {/* alamat */}
          <fieldset className="w-full fieldset">
            <legend className="">Alamat Lengkap</legend>
            <input
          type="text"
          name="alamatSiswa"
          value={formData.alamatSiswa}
          onChange={onChange}
              className="w-full input input-sm validator"
              required
              placeholder="Masukkan Alamat Lengkap"
            />
        </fieldset>
        {/*  no wa */}
          <fieldset className="w-full fieldset">
            <legend className="">No. Whatsapp (Opsional)</legend>
            <input
          type="number"
          name="whatsappSiswa"
          onChange={onChange}
          value={formData.whatsappSiswa}
              className="w-full input input-sm validator"
              placeholder="Masukkan No. Whatsapp"
            />
        </fieldset>
        {/* file input pas foto  */}
        <fieldset className="fieldset w-full">
          <legend className="">Pas Foto 3x4</legend>

          <input
            type="file"
            name="foto"
            accept="image/*"
            onChange={onChange}
            className="file-input file-input-sm"
          />

          {/* PREVIEW TARUH DI SINI */}
          {formData.foto && (
            <img
              src={URL.createObjectURL(formData.foto)}
              alt="Preview"
              className="mt-2 w-24 h-32 object-cover rounded-md border"
            />
          )}
        </fieldset>


       
      </div>

    

  )
}
