import TrashImage from "../assets/trash-img.svg?react"

export default function ConfirmDelete({handleClose, handleConfirm}) {
  return (
    <div className="w-60 h-max flex flex-col items-center justify-center bg-white rounded-xl shadow-md text-sm text-center gap-5 p-5">
      <TrashImage/>
      <span>Apakah Anda Yakin Ingin Menghapus ? </span>
      <div className="w-full flex justify-center gap-5">
        <button className="rounded-md border btn cursor-pointer" onClick={handleClose}>Batal</button>
        <button className="bg-[#E02D3C] rounded-md btn text-white cursor-pointer" onClick={handleConfirm}>Hapus</button>
      </div>
    </div>
  )
}