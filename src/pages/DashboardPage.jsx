import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Database, Upload, BarChart3, Brain, Plus, RefreshCw, TrendingUp } from 'lucide-react'
import toast from 'react-hot-toast'
import DashboardLayout from '../layouts/DashboardLayout'
import KPICards from '../components/KPICards'
import DatasetCard from '../components/DatasetCard'
import ChartCard from '../components/ChartCard'
import DeleteModal from '../components/DeleteModal'
import datasetService from '../services/datasetService'
import authService from '../services/authService'

const DEMO_TREND = [
  { name: 'Jan', value: 4 }, { name: 'Feb', value: 7 }, { name: 'Mar', value: 5 },
  { name: 'Apr', value: 12 }, { name: 'May', value: 9 }, { name: 'Jun', value: 15 },
]

const DashboardPage = () => {
  const navigate = useNavigate()
  const [datasets, setDatasets] = useState([])
  const [loading, setLoading] = useState(true)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const user = authService.getCurrentUser()

  const fetchDatasets = async () => {
    try {
      const data = await datasetService.getAllDatasets()
      setDatasets(Array.isArray(data) ? data : [])
    } catch { toast.error('Failed to load datasets.') }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchDatasets() }, [])

  const handleAnalyze = async (id) => {
    try {
      toast.loading('Starting analysis...', { id: 'analyze' })
      await datasetService.runAnalysis(id)
      toast.success('Analysis started!', { id: 'analyze' })
      fetchDatasets()
    } catch { toast.error('Failed to start analysis.', { id: 'analyze' }) }
  }

  const handleDeleteRequest = (dataset) => setDeleteTarget(dataset)
  const handleDeleteCancel = () => setDeleteTarget(null)
  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await datasetService.deleteDataset(deleteTarget.id)
      toast.success('Dataset deleted.')
      setDatasets(prev => prev.filter(d => d.id !== deleteTarget.id))
      setDeleteTarget(null)
    } catch { toast.error('Failed to delete dataset.') }
    finally { setDeleting(false) }
  }

  const kpiData = [
    { title: 'Total Datasets',     value: datasets.length,                                           icon: Database,  color: 'purple',  change: '+2 this week',  changeType: 'up' },
    { title: 'Analyses Done',      value: datasets.filter(d => d.status === 'COMPLETED').length,     icon: BarChart3, color: 'emerald', change: 'All up to date', changeType: 'neutral' },
    { title: 'Pending',            value: datasets.filter(d => d.status === 'PENDING').length,       icon: RefreshCw, color: 'amber',   change: 'Ready to run',   changeType: 'neutral' },
    { title: 'AI Insights',        value: datasets.filter(d => d.status === 'COMPLETED').length * 7, icon: Brain,     color: 'violet',  change: 'Generated',      changeType: 'up' },
  ]

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6 animate-fade-in">
        {/* Welcome header */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-display font-bold text-white">
              Welcome back, <span className="gradient-text">{user?.name?.split(' ')[0] || 'there'}</span> 👋
            </h1>
            <p className="text-slate-400 text-sm mt-1">Here's what's happening with your datasets today.</p>
          </div>
          <button onClick={() => navigate('/upload')} className="btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4" /> New Dataset
          </button>
        </div>

        {/* KPI Cards */}
        <KPICards data={kpiData} />

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <ChartCard title="Analysis Activity" type="area" data={DEMO_TREND} xKey="name" yKey="value" description="Datasets analyzed per month" />
          <ChartCard
            title="Dataset Status"
            type="pie"
            data={[
              { name: 'Completed', value: datasets.filter(d => d.status === 'COMPLETED').length || 3 },
              { name: 'Pending',   value: datasets.filter(d => d.status === 'PENDING').length   || 2 },
              { name: 'Analyzing', value: datasets.filter(d => d.status === 'ANALYZING').length || 1 },
            ]}
            xKey="name"
            yKey="value"
            description="Current distribution"
          />
        </div>

        {/* Datasets */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-display font-semibold text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-brand-400" /> Recent Datasets
            </h2>
            <button onClick={fetchDatasets} className="btn-ghost text-xs flex items-center gap-1.5 py-2 px-3">
              <RefreshCw className="w-3.5 h-3.5" /> Refresh
            </button>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1,2,3].map(i => (
                <div key={i} className="glass-card p-5">
                  <div className="skeleton h-4 rounded-lg w-3/4 mb-3" />
                  <div className="skeleton h-3 rounded-lg w-1/2 mb-5" />
                  <div className="grid grid-cols-3 gap-2">
                    {[1,2,3].map(j => <div key={j} className="skeleton h-14 rounded-xl" />)}
                  </div>
                </div>
              ))}
            </div>
          ) : datasets.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {datasets.map(dataset => (
                <DatasetCard
                  key={dataset.id}
                  dataset={dataset}
                  onDelete={handleDeleteRequest}
                  onAnalyze={handleAnalyze}
                />
              ))}
            </div>
          ) : (
            <div className="glass-card p-16 text-center">
              <div className="w-16 h-16 rounded-2xl bg-surface-muted border border-surface-border flex items-center justify-center mx-auto mb-5">
                <Database className="w-8 h-8 text-slate-600" />
              </div>
              <h3 className="font-display font-semibold text-white mb-2">No datasets yet</h3>
              <p className="text-slate-500 text-sm mb-5 max-w-xs mx-auto">Upload your first dataset to unlock AI-powered analysis and insights.</p>
              <button onClick={() => navigate('/upload')} className="btn-primary inline-flex items-center gap-2">
                <Upload className="w-4 h-4" /> Upload Dataset
              </button>
            </div>
          )}
        </div>
      </div>

      {deleteTarget && (
        <DeleteModal
          dataset={deleteTarget}
          onConfirm={handleDeleteConfirm}
          onCancel={handleDeleteCancel}
        />
      )}
    </DashboardLayout>
  )
}

export default DashboardPage