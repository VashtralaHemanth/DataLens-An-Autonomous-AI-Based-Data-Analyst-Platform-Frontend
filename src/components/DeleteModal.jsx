import React from 'react'
import { Trash2, X, AlertTriangle } from 'lucide-react'

const DeleteModal = ({ dataset, onConfirm, onCancel }) => {
  if (!dataset) return null
  return (
    <div className="modal-overlay animate-fade-in" onClick={onCancel}>
      <div
        className="glass-card w-full max-w-sm mx-4 p-6 animate-scale-in"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-start gap-4 mb-5">
          <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5 text-rose-400" />
          </div>
          <div className="flex-1">
            <h3 className="font-display font-semibold text-white text-lg">Delete Dataset</h3>
            <p className="text-sm text-slate-400 mt-1">
              Are you sure you want to delete <span className="text-white font-medium">"{dataset.filename}"</span>? This action cannot be undone.
            </p>
          </div>
          <button onClick={onCancel} className="text-slate-500 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="flex gap-3">
          <button onClick={onCancel} className="flex-1 btn-ghost text-sm py-2.5">Cancel</button>
          <button
            onClick={onConfirm}
            className="flex-1 flex items-center justify-center gap-2 bg-rose-500 hover:bg-rose-600 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition-all duration-200"
          >
            <Trash2 className="w-4 h-4" /> Delete
          </button>
        </div>
      </div>
    </div>
  )
}

export default DeleteModal