import { createBrowserRouter } from "react-router-dom"
import Login from "../pages/Login"
import { RoleHomeRedirect } from "./RoleHomeRedirect"
import ManageSpp from "../pages/spp/ManageSpp"
import ManageSppList from "../pages/spp/ManageSppList"
import SppDetail from "../pages/spp/SppDetail"
import StudentsLayout from "../pages/manage-student/StudentsLayout"
import BiodataDetail from "../pages/manage-student/biodata/BiodataDetail"
import BiodataList from "../pages/manage-student/biodata/BiodataList"
import BiodataLayout from "../pages/manage-student/biodata/BiodataLayout"
import ScoreDetail from "../pages/manage-student/score/ScoreDetail"
import ScoreList from "../pages/manage-student/score/ScoreList"
import ScoreLayout from "../pages/manage-student/score/ScoreLayout"
import PresenceDetail from "../pages/manage-student/presence/PresenceDetail"
import PresenceList from "../pages/manage-student/presence/PresenceList"
import PresenceLayout from "../pages/manage-student/presence/PresenceLayout"
import BackupData from "../pages/BackupData"
import ReportPage from "../pages/ReportPage"
import NotFound from "../pages/NotFound"
import ProtectedRoute from "./ProtectedRoute"
import EducatorLayout from "../pages/manage-educator/EducatorLayout"
import EducatorBiodataLayout from "../pages/manage-educator/biodata/EducatorBiodataLayout"
import EducatorBiodataList from "../pages/manage-educator/biodata/EducatorBiodataList"
import EducatorBiodataDetail from "../pages/manage-educator/biodata/EducatorBiodataDetail"

import ScheduleLayout from "../pages/manage-educator/schedule/ScheduleLayout"
import ScheduleList from "../pages/manage-educator/schedule/ScheduleList"
import ScheduleDetail from "../pages/manage-educator/schedule/ScheduleDetail"

import EducatorPresenceLayout from "../pages/manage-educator/presence/EducatorPresenceLayout"
import EducatorPresenceList from "../pages/manage-educator/presence/EducatorPresenceList"
import EducatorPresenceDetail from "../pages/manage-educator/presence/EducatorPresenceDetail"

import { Navigate } from "react-router-dom"

const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <RoleHomeRedirect />
      </ProtectedRoute>
    ),
  },
  {
    path: "/spp",
    element: (
      <ProtectedRoute>
        <ManageSpp />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true, 
        element: <ManageSppList />,
      },
      {
        path: ":noinduk", 
        element: <SppDetail />,
      },
    ],
  },
  {
  path: "/students",
  element: (
    <ProtectedRoute>
      <StudentsLayout />
    </ProtectedRoute>
  ),
    children: [
    {
      index: true,
      element: <Navigate to="score" replace />,
    },
    {
      path: "biodata",
      element: <BiodataLayout />,
      children: [
        {
          index: true, 
          element: <BiodataList />,
        },
        {
          path: ":noinduk", 
          element: <BiodataDetail />,
        },
      ],
    },
    {
      path: "score",
      element: <ScoreLayout />,
      children: [
        {
          index: true,
          element: <ScoreList />,
        },
        {
          path: ":noinduk",
          element: <ScoreDetail />,
        },
      ],
    },
    {
      path: "presence",
      element: <PresenceLayout />,
      children: [
        {
          index: true,
          element: <PresenceList />,
        },
        {
          path: ":noinduk",
          element: <PresenceDetail />,
        },
      ],
    },
  ],
},

  {
  path: "/educators",
  element: (
    <ProtectedRoute>
      <EducatorLayout />
    </ProtectedRoute>
  ),
  children: [
    {
      index: true,
      element: <Navigate to="biodata" replace />,
    },
    {
      path: "biodata",
      element: <EducatorBiodataLayout />,
      children: [
        { index: true, element: <EducatorBiodataList /> },
        { path: ":nip", element: <EducatorBiodataDetail /> },
      ],
    },
    {
      path: "schedule",
      element: <ScheduleLayout />,
      children: [
        { index: true, element: <ScheduleList /> },
        { path: ":id", element: <ScheduleDetail /> },
      ],
    },
    {
      path: "presence",
      element: <EducatorPresenceLayout />,
      children: [
        { index: true, element: <EducatorPresenceList /> },
        { path: ":id", element: <EducatorPresenceDetail /> },
      ],
    },
  ],
},

  {
    path: "/backup",
    element: (
      <ProtectedRoute>
        <BackupData />
      </ProtectedRoute>
    ),
  },
  {
    path: "/reports",
    element: (
      <ProtectedRoute>
        <ReportPage />
      </ProtectedRoute>
    ),
  },
  { path: "/404", element: <NotFound /> },
  { path: "*", element: <NotFound /> },
])

export default router
