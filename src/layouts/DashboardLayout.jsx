import React from "react"
import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"
const DashboardLayout = ({ children }) => (
  <div className="flex h-screen overflow-hidden bg-surface">
    <Sidebar />
    <div className="flex-1 flex flex-col overflow-hidden">
      <Navbar />
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  </div>
)
export default DashboardLayout
