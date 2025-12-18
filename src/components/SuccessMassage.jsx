import {X} from "lucide-react"


export default function SuccessMassage({ label, handleClose }) {
  return (
    <div className="w-full h-max p-2 px-3 bg-[#4caf50] flex justify-between text-white rounded-md text-xs">
      <span>{label}</span>
      <button type="button" className="cursor-pointer" onClick={handleClose}>
        <X size={16}/>
      </button>
    </div>
  )
}