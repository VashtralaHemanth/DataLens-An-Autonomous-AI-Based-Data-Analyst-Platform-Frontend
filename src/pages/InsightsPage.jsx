import React, { useEffect, useState } from 'react'
import { TrendingUp, BarChart3, Database, AlertCircle, Brain, Layers } from 'lucide-react'
import toast from 'react-hot-toast'
import DashboardLayout from '../layouts/DashboardLayout'
import ChartCard from '../components/ChartCard'
import datasetService from '../services/datasetService'

const DEMO_BAR = [
  { name: 'Sales', value: 4200 }, { name: 'Revenue', value: 6800 }, { name: 'Customers', value: 3100 },
  { name: 'Orders', value: 5500 }, { name: 'Returns', value: 890 }, { name: 'Products', value: 2300 },
]
const DEMO_LINE = [
  { name: 'Week 1', value: 30 }, { name: 'Week 2', value: 45 }, { name: 'Week 3', value: 38 },
  { name: 'Week 4', value: 62 }, { name: 'Week 5', value: 55 }, { name: 'Week 6', value: 78 },
]

const StatPill = ({ label, value, color }) => (
  <div className={`flex items-center justify-between px-4 py-3 rounded-xl border ${color} bg-opacity-5`}>
    <span className="text-sm text-slate-300">{label}</span>
    <span className="font-mono font-bold text-white text-sm">{value}</span>
  </div>
)

const InsightsPage = () => {
  const [datasets, setDatasets] = useState([])
  const [selected, setSelected] = useState(null)
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(true)
  const [loadingAnalysis, setLoadingAnalysis] = useState(false)

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await datasetService.getAllDatasets()
        const arr = Array.isArray(data) ? data : []
        setDatasets(arr)
        const completed = arr.find(d => d.status === 'COMPLETED')
        if (completed) setSelected(completed)
      } catch { toast.error('Failed to load datasets.') }
      finally { setLoading(false) }
    }
    fetch()
  }, [])

  useEffect(() => {
    if (!selected) return
    const fetch = async () => {
      setLoadingAnalysis(true)
      try {
        const an = await datasetService.getAnalysis(selected.id)
        setAnalysis(an)
      } catch { setAnalysis(null) }
      finally { setLoadingAnalysis(false) }
    }
    fetch()
  }, [selected])

  const summary = analysis?.summaryJson
    ? (typeof analysis.summaryJson === 'string' ? JSON.parse(analysis.summaryJson) : analysis.summaryJson)
    : null

  const insights = analysis?.insightsText
    ? analysis.insightsText.split('\n').filter(Boolean).map(l => l.replace(/^[-•*]\s*/, ''))
    : []

  const charts = analysis?.chartsJson
    ? (typeof analysis.chartsJson === 'string' ? JSON.parse(analysis.chartsJson) : analysis.chartsJson)
    : {}

  const chartList = Object.entries(charts).map(([key, chartData]) => ({
    title: key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
    type: key.includes('dist') ? 'bar' : key.includes('time') ? 'line' : 'bar',
    data: chartData,
  }))

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6 animate-fade-in">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-display font-bold text-white flex items-center gap-3">
              <TrendingUp className="w-6 h-6 text-brand-400" /> Insights
            </h1>
            <p className="text-slate-400 text-sm mt-1">AI-powered analysis and data insights across your datasets.</p>
          </div>
          {datasets.length > 0 && (
            <select
              value={selected?.id || ''}
              onChange={e => setSelected(datasets.find(d => String(d.id) === e.target.value))}
              className="input-field w-auto text-sm"
            >
              <option value="">Select a dataset…</option>
              {datasets.filter(d => d.status === 'COMPLETED').map(d => (
                <option key={d.id} value={d.id}>{d.filename}</option>
              ))}
            </select>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {[1,2,3].map(i => <div key={i} className="glass-card p-5 h-40 skeleton" />)}
          </div>
        ) : !selected ? (
          <div className="glass-card p-16 text-center">
            <Brain className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <h3 className="font-display font-semibold text-white mb-2">No completed analyses</h3>
            <p className="text-slate-500 text-sm">Upload a dataset and run analysis to see insights here.</p>
          </div>
        ) : (
          <>
            {/* Summary row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="glass-card p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Layers className="w-4 h-4 text-brand-400" />
                  <h3 className="font-display font-semibold text-white text-sm">Dataset Summary</h3>
                </div>
                <div className="space-y-2.5">
                  <StatPill label="Rows"           value={summary?.shape?.[0]?.toLocaleString() || '—'} color="border-brand-500/20" />
                  <StatPill label="Columns"         value={summary?.shape?.[1] || '—'}                  color="border-purple-500/20" />
                  <StatPill label="Missing Values"  value={summary?.missing_total ?? '—'}               color="border-amber-500/20" />
                  <StatPill label="Duplicate Rows"  value={summary?.duplicate_rows ?? '—'}              color="border-rose-500/20" />
                </div>
              </div>

              <div className="glass-card p-5">
                <div className="flex items-center gap-2 mb-4">
                  <AlertCircle className="w-4 h-4 text-amber-400" />
                  <h3 className="font-display font-semibold text-white text-sm">Column Types</h3>
                </div>
                <div className="space-y-2">
                  {summary?.columns?.slice(0, 6).map((col, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <span className="text-xs font-mono text-brand-400 truncate max-w-[60%]">{col.name}</span>
                      <span className="badge badge-info text-[10px]">{col.dtype}</span>
                    </div>
                  )) || <p className="text-slate-500 text-xs">No column info</p>}
                </div>
              </div>

              <div className="glass-card p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Brain className="w-4 h-4 text-brand-400" />
                  <h3 className="font-display font-semibold text-white text-sm">AI Highlights</h3>
                </div>
                <div className="space-y-2.5">
                  {insights.slice(0, 5).map((ins, i) => (
                    <div key={i} className="flex gap-2 text-xs text-slate-400">
                      <span className="text-brand-500 mt-0.5">›</span>
                      <span className="leading-relaxed">{ins}</span>
                    </div>
                  ))}
                  {insights.length === 0 && <p className="text-slate-500 text-xs">No insights available</p>}
                </div>
              </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {chartList.length > 0
                ? chartList.slice(0, 4).map((c, i) => <ChartCard key={i} {...c} />)
                : <>
                    <ChartCard title="Column Distribution" type="bar" data={DEMO_BAR} xKey="name" yKey="value" description="Demo data – run analysis for real charts" />
                    <ChartCard title="Weekly Trend" type="line" data={DEMO_LINE} xKey="name" yKey="value" description="Demo data – run analysis for real charts" />
                  </>
              }
            </div>

            {/* Missing value analysis */}
            {summary?.columns && (
              <div className="glass-card p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Database className="w-4 h-4 text-brand-400" />
                  <h3 className="font-display font-semibold text-white text-sm">Missing Values by Column</h3>
                </div>
                <div className="space-y-2.5">
                  {summary.columns.filter(c => c.missing_pct > 0).slice(0, 8).map((col, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <span className="text-xs font-mono text-slate-400 w-32 truncate">{col.name}</span>
                      <div className="flex-1 h-2 bg-surface-muted rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${col.missing_pct > 30 ? 'bg-rose-500' : col.missing_pct > 10 ? 'bg-amber-500' : 'bg-brand-500'}`}
                          style={{ width: `${Math.min(col.missing_pct, 100)}%` }}
                        />
                      </div>
                      <span className={`text-xs font-mono w-12 text-right ${col.missing_pct > 30 ? 'text-rose-400' : col.missing_pct > 10 ? 'text-amber-400' : 'text-brand-400'}`}>
                        {col.missing_pct?.toFixed(1)}%
                      </span>
                    </div>
                  ))}
                  {summary.columns.filter(c => c.missing_pct > 0).length === 0 && (
                    <p className="text-emerald-400 text-sm flex items-center gap-2">✓ No missing values detected</p>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </DashboardLayout>
  )
}

export default InsightsPage