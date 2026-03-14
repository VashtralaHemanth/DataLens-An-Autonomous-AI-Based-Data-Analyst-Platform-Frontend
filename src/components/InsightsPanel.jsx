import React from 'react'
import { Brain, Sparkles, ChevronRight } from 'lucide-react'

const InsightsPanel = ({ insights, summary }) => {
  const lines = insights ? insights.split('\n').filter(Boolean) : []
  return (
    <div className="glass-card p-5 h-full">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-7 h-7 rounded-lg bg-brand-600/20 border border-brand-500/20 flex items-center justify-center">
          <Brain className="w-3.5 h-3.5 text-brand-400" />
        </div>
        <h3 className="font-display font-semibold text-white text-sm">AI Insights</h3>
        <span className="ml-auto badge badge-info flex items-center gap-1">
          <Sparkles className="w-3 h-3" /> AI
        </span>
      </div>

      {summary && (
        <div className="mb-4 p-3 rounded-xl bg-brand-500/5 border border-brand-500/15">
          <p className="text-xs text-slate-300 leading-relaxed">{summary}</p>
        </div>
      )}

      <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
        {lines.length > 0 ? lines.map((line, i) => (
          <div key={i} className="flex gap-2.5 text-xs text-slate-400 leading-relaxed">
            <ChevronRight className="w-3.5 h-3.5 text-brand-500 shrink-0 mt-0.5" />
            <span>{line.replace(/^[-•*]\s*/, '')}</span>
          </div>
        )) : (
          <p className="text-sm text-slate-500 text-center py-4">Run analysis to generate AI insights</p>
        )}
      </div>
    </div>
  )
}

export default InsightsPanel