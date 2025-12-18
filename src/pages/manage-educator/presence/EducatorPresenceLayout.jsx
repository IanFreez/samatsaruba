// pages/manage-educator/biodata/EducatorBiodataLayout.jsx
import { Outlet } from "react-router-dom"

export default function EducatorPresenceLayout() {
  return (
    <div className="flex flex-col gap-4">
      <Outlet />
    </div>
  )
}
