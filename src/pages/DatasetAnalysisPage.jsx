import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, RefreshCw, BarChart3, Table2, Brain, Layers } from 'lucide-react'
import toast from 'react-hot-toast'
import DashboardLayout from '../layouts/DashboardLayout'
import ChartCard from '../components/ChartCard'
import InsightsPanel from '../components/InsightsPanel'
import KPICards from '../components/KPICards'
import datasetService from '../services/datasetService'

const TABS = ['Overview', 'Charts', 'Data Profile', 'Insights']

const DatasetAnalysisPage = () => {
  const { datasetId } = useParams()
  const navigate = useNavigate()
  const [analysis, setAnalysis] = useState(null)
  const [dataset, setDataset] = useState(null)
  const [loading, setLoading] = useState(true)
  const [running, setRunning] = useState(false)
  const [tab, setTab] = useState('Overview')

  const fetchData = async () => {
    setLoading(true)
    try {
      const [ds, an] = await Promise.all([
        datasetService.getDatasetById(datasetId),
        datasetService.getAnalysis(datasetId).catch(() => null),
      ])
      setDataset(ds); setAnalysis(an)
    } catch { toast.error('Failed to load analysis data.') }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchData() }, [datasetId])

  const handleRunAnalysis = async () => {
    setRunning(true)
    try {
      await datasetService.runAnalysis(datasetId)
      toast.success('Analysis started! This may take a moment.')
      setTimeout(fetchData, 3000)
    } catch { toast.error('Failed to start analysis.') }
    finally { setRunning(false) }
  }

  const summary = analysis?.summaryJson
    ? (typeof analysis.summaryJson === 'string' ? JSON.parse(analysis.summaryJson) : analysis.summaryJson)
    : null
  const charts = analysis?.chartsJson
    ? (typeof analysis.chartsJson === 'string' ? JSON.parse(analysis.chartsJson) : analysis.chartsJson)
    : {}
  const insights = analysis?.insightsText || ''

  const kpiData = summary ? [
    { title: 'Total Rows',     value: summary.shape?.[0]?.toLocaleString() || '—', icon: Table2,   color: 'purple' },
    { title: 'Total Columns',  value: summary.shape?.[1] || '—',                  icon: BarChart3, color: 'violet' },
    { title: 'Missing Values', value: summary.missing_total ?? 0,                  icon: RefreshCw, color: 'amber' },
    { title: 'Duplicates',     value: summary.duplicate_rows ?? 0,                 icon: Brain,     color: 'rose' },
  ] : []

  const chartList = Object.entries(charts).map(([key, chartData]) => ({
    title: key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
    type: key.includes('dist') ? 'bar' : key.includes('time') ? 'line' : 'bar',
    data: chartData,
  }))

  if (loading) {
    return (
      <DashboardLayout>
        <div className="p-6 space-y-5 animate-pulse">
          <div className="skeleton h-8 rounded-xl w-48" />
          <div className="grid grid-cols-4 gap-4">
            {[1,2,3,4].map(i => <div key={i} className="skeleton h-24 rounded-2xl" />)}
          </div>
          <div className="grid grid-cols-2 gap-5">
            {[1,2].map(i => <div key={i} className="skeleton h-56 rounded-2xl" />)}
          </div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="p-6 space-y-5 animate-fade-in">
        {/* Header */}
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div>
            <button onClick={() => navigate('/dashboard')}
              className="flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-2 transition-colors group">
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back
            </button>
            <h1 className="text-2xl font-display font-bold text-white">{dataset?.filename || 'Dataset Analysis'}</h1>
            <p className="text-slate-400 text-sm mt-1">
              {dataset?.uploadDate ? new Date(dataset.uploadDate).toLocaleDateString('en-US', { dateStyle: 'long' }) : ''}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={fetchData} className="btn-ghost text-sm flex items-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5" /> Refresh
            </button>
            <button onClick={handleRunAnalysis} disabled={running} className="btn-primary text-sm flex items-center gap-1.5">
              {running ? (
                <><svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg> Analyzing...</>
              ) : <><Brain className="w-4 h-4" /> Re-run Analysis</>}
            </button>
          </div>
        </div>

        {/* No analysis */}
        {!analysis && (
          <div className="glass-card p-16 text-center">
            <div className="w-16 h-16 rounded-2xl bg-surface-muted border border-surface-border flex items-center justify-center mx-auto mb-5">
              <Brain className="w-8 h-8 text-slate-600" />
            </div>
            <h3 className="font-display font-semibold text-white mb-2">No analysis yet</h3>
            <p className="text-slate-500 text-sm mb-5 max-w-xs mx-auto">Run AI analysis to generate insights, charts, and data profiling.</p>
            <button onClick={handleRunAnalysis} className="btn-primary inline-flex items-center gap-2">
              <Brain className="w-4 h-4" /> Run Analysis
            </button>
          </div>
        )}

        {analysis && (
          <>
            {/* Tabs */}
            <div className="flex gap-1 bg-surface-muted/60 p-1 rounded-xl w-fit border border-surface-border/50">
              {TABS.map(t => (
                <button key={t} onClick={() => setTab(t)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${tab === t ? 'bg-surface-card text-white shadow-sm border border-surface-border' : 'text-slate-400 hover:text-white'}`}>
                  {t}
                </button>
              ))}
            </div>

            {tab === 'Overview' && (
              <div className="space-y-5">
                <KPICards data={kpiData} />
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                  <div className="lg:col-span-2 space-y-4">
                    {chartList.slice(0, 2).map((c, i) => <ChartCard key={i} {...c} />)}
                  </div>
                  <InsightsPanel insights={insights} summary={summary?.summary} />
                </div>
              </div>
            )}

            {tab === 'Charts' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {chartList.length > 0
                  ? chartList.map((c, i) => <ChartCard key={i} {...c} />)
                  : <div className="glass-card p-8 text-center col-span-2 text-slate-500">No charts generated yet.</div>}
              </div>
            )}

            {tab === 'Data Profile' && summary && (
              <div className="glass-card p-6">
                <h2 className="font-display font-semibold text-white mb-5 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-brand-400" /> Column Statistics
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-surface-border text-left">
                        {['Column', 'Type', 'Non-Null', 'Missing %', 'Unique', 'Min', 'Max', 'Mean'].map(h => (
                          <th key={h} className="py-3 px-3 text-xs font-mono text-slate-500 uppercase tracking-wider">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-surface-border/50">
                      {(summary.columns || []).map((col, i) => (
                        <tr key={i} className="hover:bg-white/2 transition-colors">
                          <td className="py-2.5 px-3 font-mono text-brand-400 text-xs">{col.name}</td>
                          <td className="py-2.5 px-3"><span className="badge badge-info text-[10px]">{col.dtype}</span></td>
                          <td className="py-2.5 px-3 text-slate-300 text-xs font-mono">{col.non_null}</td>
                          <td className="py-2.5 px-3 text-xs font-mono">
                            <span className={col.missing_pct > 10 ? 'text-rose-400' : col.missing_pct > 0 ? 'text-amber-400' : 'text-emerald-400'}>
                              {col.missing_pct?.toFixed(1)}%
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-slate-400 text-xs font-mono">{col.unique}</td>
                          <td className="py-2.5 px-3 text-slate-400 text-xs font-mono">{col.min ?? '—'}</td>
                          <td className="py-2.5 px-3 text-slate-400 text-xs font-mono">{col.max ?? '—'}</td>
                          <td className="py-2.5 px-3 text-slate-400 text-xs font-mono">{col.mean != null ? Number(col.mean).toFixed(2) : '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {tab === 'Insights' && (
              <div className="max-w-2xl">
                <InsightsPanel insights={insights} summary={summary?.summary} />
              </div>
            )}
          </>
        )}
      </div>
    </DashboardLayout>
  )
}

export default DatasetAnalysisPage