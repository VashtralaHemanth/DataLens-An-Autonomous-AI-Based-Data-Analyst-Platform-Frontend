import React from 'react'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

const colorMap = {
  purple:  { bg: 'from-brand-600/20 to-purple-700/10', border: 'border-brand-500/20', text: 'text-brand-400',   glow: 'rgba(167,139,250,0.3)' },
  violet:  { bg: 'from-purple-600/20 to-violet-700/10', border: 'border-purple-500/20', text: 'text-purple-400', glow: 'rgba(196,181,253,0.3)' },
  emerald: { bg: 'from-emerald-600/15 to-teal-700/5',  border: 'border-emerald-500/20', text: 'text-emerald-400', glow: 'rgba(52,211,153,0.2)' },
  amber:   { bg: 'from-amber-600/15 to-yellow-700/5',  border: 'border-amber-500/20',  text: 'text-amber-400',   glow: 'rgba(251,191,36,0.2)' },
  cyan:    { bg: 'from-cyan-600/15 to-sky-700/5',      border: 'border-cyan-500/20',    text: 'text-cyan-400',    glow: 'rgba(103,232,249,0.2)' },
  rose:    { bg: 'from-rose-600/15 to-pink-700/5',     border: 'border-rose-500/20',    text: 'text-rose-400',    glow: 'rgba(251,113,133,0.2)' },
}

const KPICards = ({ data }) => (
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
    {data.map(({ title, value, icon: Icon, color = 'purple', change, changeType }, i) => {
      const c = colorMap[color] || colorMap.purple
      return (
        <div
          key={title}
          className={`kpi-card relative overflow-hidden glass-card p-5 border ${c.border} animate-slide-up`}
          style={{ animationDelay: `${i * 80}ms` }}
        >
          <div className={`absolute inset-0 bg-gradient-to-br ${c.bg} pointer-events-none`} />
          <div className="relative">
            <div className="flex items-start justify-between mb-4">
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">{title}</p>
              <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${c.bg} border ${c.border} flex items-center justify-center`}>
                <Icon className={`w-4.5 h-4.5 ${c.text}`} />
              </div>
            </div>
            <p className="text-3xl font-display font-bold text-white leading-none mb-2">{value}</p>
            {change && (
              <div className="flex items-center gap-1.5">
                {changeType === 'up' && <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />}
                {changeType === 'down' && <TrendingDown className="w-3.5 h-3.5 text-rose-400" />}
                {changeType === 'neutral' && <Minus className="w-3.5 h-3.5 text-slate-500" />}
                <span className={`text-xs font-medium ${changeType === 'up' ? 'text-emerald-400' : changeType === 'down' ? 'text-rose-400' : 'text-slate-500'}`}>
                  {change}
                </span>
              </div>
            )}
          </div>
        </div>
      )
    })}
  </div>
)

export default KPICards