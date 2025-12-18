import { Outlet } from "react-router-dom"

export default function PresenceLayout() {
  return (
    <div className="w-full h-full">
      <Outlet />
    </div>
  )
}
