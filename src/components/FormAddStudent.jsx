import { useState } from "react";
import StepIdentity from "./StepIdentity";
import StepAcademic from "./StepAcademic";
import StepFinish from "./StepFinish";
import { X } from "lucide-react";

const STEPS = [
  { id: 1, title: "Identitas Siswa" },
  { id: 2, title: "Identitas Akademik Siswa" },
  { id: 3, title: "Identitas Wali Murid" },
];

const stepRequiredFields = {
  1: ["nama", "tempatLahir", "tanggalLahir", "jenisKelamin", "alamatSiswa", "foto"],
  2: ["noSiswa", "nisnSiswa", "kelas", "semester", "tahunMasuk", "waliKelas", "status"],
  3: ["namaWaliMurid", "pekerjaanWaliMurid", "whatsappWaliMurid", "alamatWaliMurid"],
};

export default function FormAddStudent({ onClose }) {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    nama: "",
    tempatLahir: "",
    tanggalLahir: "",
    jenisKelamin: "",
    alamatSiswa: "",
    whatsappSiswa: "",
    foto: null,
    noSiswa: "",
    nisnSiswa: "",
    kelas: "",
    semester: "",
    tahunMasuk: "",
    waliKelas: "",
    noTelpWaliKelas: "0895-4245-8873-9932",
    status: "Aktif",
    namaWaliMurid: "",
    pekerjaanWaliMurid: "",
    whatsappWaliMurid: "",
    alamatWaliMurid: "",
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  // Validasi step
  const validateStep = () => {
    const requiredFields = stepRequiredFields[step] || [];
    return requiredFields.every(
      (field) => formData[field]?.toString().trim() !== ""
    );
  };

  const handleNext = () => {
    if (!validateStep()) {
      alert("Harap isi semua field wajib sebelum lanjut!");
      return;
    }
    setStep(step + 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("SUBMIT:", formData);
    // bisa kirim ke backend
  };

  return (
    <div className="w-full max-w-3xl bg-white rounded-xl shadow-xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold text-gray-800">
          {STEPS.find((s) => s.id === step)?.title}
        </h2>
        <X
          className="cursor-pointer text-gray-500 hover:text-red-500"
          onClick={onClose}
        />
      </div>

      {/* Progress segmented */}
      <div className="flex gap-2 mb-6">
        {STEPS.map((s) => (
          <div
            key={s.id}
            className={`flex-1 h-1.5 rounded-full transition-all ${
              step >= s.id ? "bg-[#12BA44]" : "bg-gray-300"
            }`}
          />
        ))}
      </div>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="space-y-6 w-full">
        {step === 1 && (
          <StepIdentity formData={formData} onChange={handleChange} />
        )}
        {step === 2 && (
          <StepAcademic formData={formData} onChange={handleChange} />
        )}
        {step === 3 && (
          <StepFinish formData={formData} onChange={handleChange} />
        )}

        {/* Navigation */}
        <div className="flex justify-between pt-4">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="px-4 py-2 rounded-lg text-sm cursor-pointer border text-gray-600 hover:bg-gray-100"
            >
              ← Sebelumnya
            </button>
          ) : (
            <div />
          )}

          {step < STEPS.length ? (
            <button
              type="button"
              onClick={handleNext}
              disabled={!validateStep()}
              className={`px-6 py-2 cursor-pointer text-sm text-white rounded-lg ${
                validateStep() ? "bg-[#12BA44]" : "bg-gray-300 cursor-not-allowed"
              }`}
            >
              Berikutnya →
            </button>
          ) : (
            <button
              type="submit"
              className="px-6 py-2 bg-[#12BA44] cursor-pointer text-sm text-white rounded-lg"
            >
              Simpan Data
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
