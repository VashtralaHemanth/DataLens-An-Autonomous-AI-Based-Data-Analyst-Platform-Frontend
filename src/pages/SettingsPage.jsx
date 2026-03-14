import React, { useState } from 'react'
import { User, Lock, Palette, Bell, Shield, Save, Eye, EyeOff, Moon, Sun } from 'lucide-react'
import toast from 'react-hot-toast'
import DashboardLayout from '../layouts/DashboardLayout'
import authService from '../services/authService'

const Section = ({ icon: Icon, title, children }) => (
  <div className="glass-card p-6">
    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-surface-border">
      <div className="w-8 h-8 rounded-xl bg-brand-600/15 border border-brand-500/20 flex items-center justify-center">
        <Icon className="w-4 h-4 text-brand-400" />
      </div>
      <h2 className="font-display font-semibold text-white">{title}</h2>
    </div>
    {children}
  </div>
)

const SettingsPage = () => {
  const user = authService.getCurrentUser()
  const [profile, setProfile] = useState({ name: user?.name || '', email: user?.email || '' })
  const [passwords, setPasswords] = useState({ current: '', newPass: '', confirm: '' })
  const [showPw, setShowPw] = useState({})
  const [darkMode, setDarkMode] = useState(true)
  const [notifications, setNotifications] = useState({ email: true, push: false, analysis: true, weekly: false })

  const handleSaveProfile = (e) => {
    e.preventDefault()
    toast.success('Profile updated!')
  }

  const handleChangePassword = (e) => {
    e.preventDefault()
    if (passwords.newPass !== passwords.confirm) { toast.error('Passwords do not match.'); return }
    if (passwords.newPass.length < 8) { toast.error('Password must be at least 8 characters.'); return }
    toast.success('Password changed!')
    setPasswords({ current: '', newPass: '', confirm: '' })
  }

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6 max-w-3xl animate-fade-in">
        <div>
          <h1 className="text-2xl font-display font-bold text-white">Settings</h1>
          <p className="text-slate-400 text-sm mt-1">Manage your account preferences and configuration.</p>
        </div>

        {/* Profile */}
        <Section icon={User} title="Profile Information">
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="flex items-center gap-5 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white text-2xl font-display font-bold shadow-lg">
                {profile.name?.[0]?.toUpperCase() || 'U'}
              </div>
              <div>
                <p className="font-display font-semibold text-white">{profile.name}</p>
                <p className="text-sm text-slate-500">{profile.email}</p>
                <button type="button" className="text-xs text-brand-400 hover:text-brand-300 mt-1.5 transition-colors">Change avatar</button>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Full Name</label>
                <input type="text" value={profile.name} onChange={e => setProfile(p => ({...p, name: e.target.value}))} className="input-field" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Email Address</label>
                <input type="email" value={profile.email} onChange={e => setProfile(p => ({...p, email: e.target.value}))} className="input-field" />
              </div>
            </div>
            <div className="flex justify-end">
              <button type="submit" className="btn-primary flex items-center gap-2">
                <Save className="w-4 h-4" /> Save Profile
              </button>
            </div>
          </form>
        </Section>

        {/* Password */}
        <Section icon={Lock} title="Change Password">
          <form onSubmit={handleChangePassword} className="space-y-4">
            {[
              { key: 'current', label: 'Current Password' },
              { key: 'newPass', label: 'New Password' },
              { key: 'confirm', label: 'Confirm New Password' },
            ].map(({ key, label }) => (
              <div key={key}>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">{label}</label>
                <div className="relative">
                  <input
                    type={showPw[key] ? 'text' : 'password'}
                    value={passwords[key]}
                    onChange={e => setPasswords(p => ({...p, [key]: e.target.value}))}
                    className="input-field pr-10"
                    placeholder="••••••••"
                  />
                  <button type="button" onClick={() => setShowPw(p => ({...p, [key]: !p[key]}))} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors">
                    {showPw[key] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            ))}
            <div className="flex justify-end">
              <button type="submit" className="btn-primary flex items-center gap-2">
                <Shield className="w-4 h-4" /> Update Password
              </button>
            </div>
          </form>
        </Section>

        {/* Theme */}
        <Section icon={Palette} title="Appearance">
          <div className="flex items-center justify-between p-4 rounded-xl bg-surface-muted/60 border border-surface-border">
            <div className="flex items-center gap-3">
              {darkMode ? <Moon className="w-5 h-5 text-brand-400" /> : <Sun className="w-5 h-5 text-amber-400" />}
              <div>
                <p className="text-sm font-medium text-white">{darkMode ? 'Dark Mode' : 'Light Mode'}</p>
                <p className="text-xs text-slate-500">Current interface theme</p>
              </div>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`w-12 h-6 rounded-full transition-all duration-300 relative ${darkMode ? 'bg-brand-600' : 'bg-surface-border'}`}
            >
              <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all duration-300 ${darkMode ? 'left-6' : 'left-0.5'}`} />
            </button>
          </div>
        </Section>

        {/* Notifications */}
        <Section icon={Bell} title="Notifications">
          <div className="space-y-3">
            {[
              { key: 'email',    label: 'Email Notifications',      desc: 'Receive updates via email' },
              { key: 'push',     label: 'Push Notifications',        desc: 'Browser push notifications' },
              { key: 'analysis', label: 'Analysis Completed',        desc: 'Notify when analysis is done' },
              { key: 'weekly',   label: 'Weekly Digest',             desc: 'Summary of your activity' },
            ].map(({ key, label, desc }) => (
              <div key={key} className="flex items-center justify-between p-4 rounded-xl bg-surface-muted/60 border border-surface-border">
                <div>
                  <p className="text-sm font-medium text-white">{label}</p>
                  <p className="text-xs text-slate-500">{desc}</p>
                </div>
                <button
                  onClick={() => setNotifications(n => ({...n, [key]: !n[key]}))}
                  className={`w-11 h-6 rounded-full transition-all duration-300 relative ${notifications[key] ? 'bg-brand-600' : 'bg-surface-border'}`}
                >
                  <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all duration-300 ${notifications[key] ? 'left-5' : 'left-0.5'}`} />
                </button>
              </div>
            ))}
          </div>
        </Section>
      </div>
    </DashboardLayout>
  )
}

export default SettingsPage