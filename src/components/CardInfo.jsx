export default function CardInfo({ data, label, icon, bgColor,  }) {
  const Icon = icon
  return (
    <div
      className={`${bgColor} w-full h-max rounded-2xl p-5 text-white flex flex-col gap-2 relative overflow-hidden`}
    >
      <Icon />
      <span className="text-2xl">{data}</span>
      <span className="text-sm">{label}</span>
      {/* decoration */}
      <div className="bg-[#fcb017] w-20 aspect-square rounded-full absolute -right-7 -bottom-7"></div>
      <div className="bg-white w-7 aspect-square rounded-full absolute right-11 bottom-11"></div>
    </div>
  )
}
