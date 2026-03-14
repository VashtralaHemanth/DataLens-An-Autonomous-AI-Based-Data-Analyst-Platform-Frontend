import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Upload, Database, BarChart3,
  TrendingUp, Settings, HelpCircle, Brain, Sparkles,
  ChevronLeft, ChevronRight, LogOut
} from 'lucide-react'
import authService from '../services/authService'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard',  to: '/dashboard' },
  { icon: Upload,          label: 'Upload',      to: '/upload' },
  { icon: TrendingUp,      label: 'Insights',    to: '/insights' },
]

const bottomItems = [
  { icon: Settings,    label: 'Settings', to: '/settings' },
  { icon: HelpCircle,  label: 'Help',     to: '/help' },
]

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()
  const user = authService.getCurrentUser()

  const handleLogout = () => {
    authService.logout()
    navigate('/login')
  }

  return (
    <aside className={`h-screen sticky top-0 border-r border-surface-border flex flex-col bg-surface-card/90 backdrop-blur-xl transition-all duration-300 ${collapsed ? 'w-16' : 'w-60'}`}>
      {/* Logo */}
      <div className={`h-16 flex items-center border-b border-surface-border flex-shrink-0 ${collapsed ? 'justify-center px-2' : 'px-5 justify-between'}`}>
        {!collapsed && (
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-lg">
              <Brain className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="font-display font-bold text-white text-base leading-none">DataLens</span>
              <div className="text-[9px] text-brand-400 font-mono leading-none mt-0.5 tracking-widest">AI ANALYST</div>
            </div>
          </div>
        )}
        {collapsed && (
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
            <Brain className="w-4 h-4 text-white" />
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 rounded-lg hover:bg-white/5 text-slate-500 hover:text-white transition-colors"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Main nav */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {!collapsed && (
          <p className="text-[10px] font-mono text-slate-600 uppercase tracking-widest px-3 mb-2">Navigation</p>
        )}
        {navItems.map(({ icon: Icon, label, to }) => (
          <NavLink
            key={to}
            to={to}
            title={collapsed ? label : undefined}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''} ${collapsed ? 'justify-center px-2' : ''}`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Upgrade card */}
      {!collapsed && (
        <div className="px-3 pb-3">
          <div className="glass-card p-3 rounded-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-600/10 to-purple-800/10 pointer-events-none" />
            <div className="relative">
              <div className="flex items-center gap-1.5 mb-1.5">
                <Sparkles className="w-3.5 h-3.5 text-brand-400" />
                <span className="text-xs font-display font-semibold text-white">Upgrade to Pro</span>
              </div>
              <p className="text-[11px] text-slate-400 mb-2.5">Unlock unlimited datasets & advanced AI</p>
              <button className="w-full btn-primary text-xs py-1.5 text-center">Upgrade Now</button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom section */}
      <div className="px-2 pb-3 border-t border-surface-border pt-3 space-y-1">
        {!collapsed && (
          <p className="text-[10px] font-mono text-slate-600 uppercase tracking-widest px-3 mb-2">Support</p>
        )}
        {bottomItems.map(({ icon: Icon, label, to }) => (
          <NavLink
            key={to}
            to={to}
            title={collapsed ? label : undefined}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''} ${collapsed ? 'justify-center px-2' : ''}`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
        <button
          onClick={handleLogout}
          title={collapsed ? 'Sign out' : undefined}
          className={`nav-item text-rose-400/70 hover:text-rose-400 hover:bg-rose-500/5 w-full ${collapsed ? 'justify-center px-2' : ''}`}
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {!collapsed && <span>Sign out</span>}
        </button>
      </div>
    </aside>
  )
}

export default Sidebar