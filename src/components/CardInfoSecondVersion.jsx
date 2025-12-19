export default function CardInfoSecondVersion({ data, label, Icon, bgColor, action, bottomLabel }) {
  return (
    <div
      className={`${bgColor} w-full h-max rounded-2xl p-5 text-white flex flex-col gap-2 relative overflow-hidden`}
    >
      <div className="flex items-center gap-3">
        {Icon && <Icon size={24} />}
      <span className="text-2xl font-semibold">{data}</span>
      <span className="text-lg">{label && label}</span>
      
      </div>
      {bottomLabel ? (<> <span className="text-lg">{bottomLabel}</span></>) : (<><button type="button" className="w-full rounded-xl bg-white text-black text-xs py-2 z-30">Lihat Semua</button></>)}
      {/* decoration */}
      <div className="bg-[#fcb017] w-20 aspect-square rounded-full absolute -right-10 -bottom-10"></div>
    </div>
  )
}