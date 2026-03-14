import React, { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bell, Search, ChevronDown, LogOut, User, Settings, X } from 'lucide-react'
import authService from '../services/authService'

const Navbar = () => {
  const navigate = useNavigate()
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [notifOpen, setNotifOpen] = useState(false)
  const user = authService.getCurrentUser()
  const dropRef = useRef(null)

  useEffect(() => {
    const close = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setDropdownOpen(false)
        setNotifOpen(false)
      }
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  const handleLogout = () => {
    authService.logout()
    navigate('/login')
  }

  const notifs = [
    { id: 1, title: 'Analysis completed', desc: 'sales_data.csv is ready', time: '2m ago', unread: true },
    { id: 2, title: 'Upload successful', desc: 'customers.csv uploaded', time: '1h ago', unread: true },
    { id: 3, title: 'Insights ready', desc: '7 new insights generated', time: '3h ago', unread: false },
  ]
  const unreadCount = notifs.filter(n => n.unread).length

  return (
    <header className="h-16 border-b border-surface-border flex items-center justify-between px-6 bg-surface-card/80 backdrop-blur-md sticky top-0 z-40">
      {/* Search */}
      <div className="flex-1 max-w-xs">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search datasets..."
            className="w-full bg-surface-muted/60 border border-surface-border rounded-xl pl-10 pr-4 py-2 text-sm text-slate-300 placeholder-slate-600 focus:outline-none focus:border-brand-500/50 focus:bg-surface-muted transition-all duration-200"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white">
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2" ref={dropRef}>
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => { setNotifOpen(!notifOpen); setDropdownOpen(false) }}
            className="relative p-2.5 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-brand-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>
          {notifOpen && (
            <div className="absolute right-0 top-full mt-2 w-72 glass-card shadow-2xl shadow-black/40 py-2 z-50 animate-scale-in">
              <div className="px-4 py-2 border-b border-surface-border">
                <h3 className="font-display font-semibold text-white text-sm">Notifications</h3>
              </div>
              {notifs.map(n => (
                <div key={n.id} className={`px-4 py-3 hover:bg-white/5 transition-colors cursor-pointer ${n.unread ? 'border-l-2 border-brand-500' : ''}`}>
                  <div className="flex justify-between items-start gap-2">
                    <p className="text-sm font-medium text-white">{n.title}</p>
                    <span className="text-[11px] text-slate-500 shrink-0">{n.time}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">{n.desc}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* User menu */}
        <div className="relative">
          <button
            onClick={() => { setDropdownOpen(!dropdownOpen); setNotifOpen(false) }}
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-white/5 transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white text-sm font-display font-bold shadow-lg">
              {user?.name?.[0]?.toUpperCase() || 'U'}
            </div>
            <div className="hidden sm:flex flex-col items-start">
              <span className="text-sm font-medium text-white leading-none">{user?.name || 'User'}</span>
              <span className="text-[11px] text-slate-500 leading-none mt-0.5">{user?.email || ''}</span>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-500" />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-52 glass-card shadow-2xl shadow-black/40 py-1.5 z-50 animate-scale-in">
              <button onClick={() => navigate('/settings')} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-white/5 transition-colors">
                <User className="w-4 h-4" /> Profile
              </button>
              <button onClick={() => navigate('/settings')} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-white/5 transition-colors">
                <Settings className="w-4 h-4" /> Settings
              </button>
              <div className="h-px bg-surface-border mx-3 my-1" />
              <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-rose-400 hover:text-rose-300 hover:bg-rose-500/5 transition-colors">
                <LogOut className="w-4 h-4" /> Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Navbar