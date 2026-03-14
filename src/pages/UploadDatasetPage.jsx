import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Lightbulb, FileText, Zap, Brain, CheckCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import DashboardLayout from '../layouts/DashboardLayout'
import UploadForm from '../components/UploadForm'
import datasetService from '../services/datasetService'

const TIPS = [
  { icon: FileText,   text: 'CSV files are the most reliable format. Ensure the first row contains column headers.' },
  { icon: Zap,        text: 'Larger files take more time. Datasets under 50MB typically process in under 30 seconds.' },
  { icon: Lightbulb,  text: 'Include date columns for automatic time-series analysis and trend detection.' },
]

const UploadDatasetPage = () => {
  const navigate = useNavigate()
  const [uploaded, setUploaded] = useState(null)
  const [analyzing, setAnalyzing] = useState(false)

  const handleRunAnalysis = async () => {
    if (!uploaded?.id) return
    setAnalyzing(true)
    try {
      await datasetService.runAnalysis(uploaded.id)
      toast.success('Analysis started!')
      navigate(`/analysis/${uploaded.id}`)
    } catch { toast.error('Failed to start analysis.') }
    finally { setAnalyzing(false) }
  }

  return (
    <DashboardLayout>
      <div className="p-6 animate-fade-in">
        <div className="max-w-3xl mx-auto">
          <button onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-6 transition-colors group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Dashboard
          </button>

          <div className="mb-7">
            <h1 className="text-2xl font-display font-bold text-white">Upload Dataset</h1>
            <p className="text-slate-400 text-sm mt-1">Upload your data and let AI do the heavy lifting.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Upload area */}
            <div className="lg:col-span-2 space-y-4">
              <div className="glass-card p-6">
                <h2 className="font-display font-semibold text-white mb-5 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-brand-400" /> Select File
                </h2>
                <UploadForm onUploadSuccess={setUploaded} />
              </div>

              {uploaded && (
                <div className="glass-card p-5 border border-emerald-500/20 animate-slide-up">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="font-display font-semibold text-white text-sm">Dataset uploaded successfully!</p>
                      <p className="text-xs text-slate-400 mt-1">
                        <span className="font-mono text-white">{uploaded.filename}</span> is ready to analyze.
                      </p>
                      <button
                        onClick={handleRunAnalysis}
                        disabled={analyzing}
                        className="mt-3 btn-primary text-sm flex items-center gap-2 w-full justify-center py-2.5"
                      >
                        {analyzing ? (
                          <><svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                          </svg> Starting Analysis...</>
                        ) : (
                          <><Brain className="w-4 h-4" /> Run AI Analysis Now</>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar info */}
            <div className="space-y-4">
              <div className="glass-card p-5">
                <h3 className="font-display font-semibold text-white mb-4 flex items-center gap-2 text-sm">
                  <Lightbulb className="w-4 h-4 text-amber-400" /> Tips
                </h3>
                <div className="space-y-4">
                  {TIPS.map(({ icon: Icon, text }, i) => (
                    <div key={i} className="flex gap-3">
                      <Icon className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" />
                      <p className="text-xs text-slate-400 leading-relaxed">{text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-card p-5">
                <h3 className="font-display font-semibold text-white mb-3 text-sm">Supported Formats</h3>
                <div className="space-y-2.5">
                  {[
                    { ext: '.csv',  desc: 'Comma-separated values', color: 'text-emerald-400' },
                    { ext: '.xlsx', desc: 'Excel workbook',          color: 'text-brand-400' },
                    { ext: '.xls',  desc: 'Legacy Excel',            color: 'text-brand-400' },
                    { ext: '.json', desc: 'JSON array/object',       color: 'text-amber-400' },
                  ].map(({ ext, desc, color }) => (
                    <div key={ext} className="flex items-center justify-between">
                      <span className={`text-xs font-mono font-semibold ${color}`}>{ext}</span>
                      <span className="text-xs text-slate-500">{desc}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 pt-3 border-t border-surface-border text-xs text-slate-600 font-mono">Max 100MB per file</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default UploadDatasetPage