import { Outlet } from "react-router-dom"

export default function BiodataLayout() {
  return (
    <div className="w-full h-full">
      <Outlet />
    </div>
  )
}
