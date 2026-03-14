import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Database, Calendar, FileText, BarChart3, Trash2, Play, Eye, Rows } from 'lucide-react'

const DatasetCard = ({ dataset, onDelete, onAnalyze }) => {
  const navigate = useNavigate()
  const { id, filename, uploadDate, rowCount, columnCount, status, fileSize } = dataset

  const statusConfig = {
    PENDING:   { label: 'Pending',   cls: 'badge-warning', dot: 'bg-amber-400' },
    ANALYZING: { label: 'Analyzing', cls: 'badge-info',    dot: 'bg-brand-400 animate-pulse' },
    COMPLETED: { label: 'Analyzed',  cls: 'badge-success', dot: 'bg-emerald-400' },
    FAILED:    { label: 'Failed',    cls: 'badge-danger',  dot: 'bg-rose-400' },
  }[status] || { label: status, cls: 'badge-info', dot: 'bg-slate-400' }

  const formatBytes = (bytes) => {
    if (!bytes) return '—'
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1048576) return `${(bytes/1024).toFixed(1)} KB`
    return `${(bytes/1048576).toFixed(1)} MB`
  }

  const ext = filename?.split('.').pop()?.toUpperCase() || 'CSV'

  return (
    <div
      className="glass-card-hover p-5 cursor-pointer group"
      onClick={() => status === 'COMPLETED' && navigate(`/analysis/${id}`)}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-600/20 to-purple-800/20 border border-brand-500/20 flex items-center justify-center group-hover:from-brand-600/30 group-hover:border-brand-500/40 transition-all duration-300 shrink-0">
            <Database className="w-5 h-5 text-brand-400" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-display font-semibold text-white text-sm leading-tight truncate">
              {filename}
            </h3>
            <div className="flex items-center gap-2 mt-1.5">
              <span className={`badge ${statusConfig.cls} flex items-center gap-1.5`}>
                <span className={`w-1.5 h-1.5 rounded-full ${statusConfig.dot}`} />
                {statusConfig.label}
              </span>
              <span className="badge badge-purple">.{ext}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-3 gap-2.5 mb-4">
        {[
          { label: 'Rows',    value: rowCount?.toLocaleString() || '—',    icon: Rows },
          { label: 'Columns', value: columnCount || '—',                   icon: BarChart3 },
          { label: 'Size',    value: formatBytes(fileSize),                icon: FileText },
        ].map(({ label, value, icon: Icon }) => (
          <div key={label} className="bg-surface-muted/60 rounded-xl p-2.5 text-center border border-surface-border/50">
            <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">{label}</p>
            <p className="text-sm font-display font-bold text-white mt-1">{value}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3.5 border-t border-surface-border/60">
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <Calendar className="w-3.5 h-3.5" />
          <span>{uploadDate ? new Date(uploadDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Unknown'}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={(e) => { e.stopPropagation(); onDelete?.(dataset) }}
            className="p-2 rounded-lg text-slate-600 hover:text-rose-400 hover:bg-rose-500/8 transition-all duration-200"
            title="Delete dataset"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
          {status !== 'COMPLETED' && (
            <button
              onClick={(e) => { e.stopPropagation(); onAnalyze?.(id) }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-600/10 border border-brand-500/20 text-brand-400 hover:bg-brand-600/20 hover:border-brand-500/40 transition-all duration-200 text-xs font-medium"
            >
              <Play className="w-3 h-3" /> Analyze
            </button>
          )}
          {status === 'COMPLETED' && (
            <button
              onClick={(e) => { e.stopPropagation(); navigate(`/analysis/${id}`) }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 hover:border-emerald-500/40 transition-all duration-200 text-xs font-medium"
            >
              <Eye className="w-3 h-3" /> View
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default DatasetCard