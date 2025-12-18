import { Outlet } from "react-router-dom"

export default function ScoreLayout() {
  return (
    <div className="w-full h-full relative">
      <Outlet />
    </div>
  )
}
