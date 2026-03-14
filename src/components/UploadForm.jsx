import React, { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, FileText, X, CheckCircle, AlertCircle, UploadCloud } from 'lucide-react'
import toast from 'react-hot-toast'
import datasetService from '../services/datasetService'

const UploadForm = ({ onUploadSuccess }) => {
  const [file, setFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [uploadStatus, setUploadStatus] = useState(null)

  const onDrop = useCallback((accepted, rejected) => {
    if (rejected.length > 0) {
      toast.error('Only CSV, Excel, and JSON files are accepted.')
      return
    }
    setFile(accepted[0])
    setUploadStatus(null)
    setProgress(0)
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'application/vnd.ms-excel': ['.xls'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/json': ['.json']
    },
    maxFiles: 1,
    maxSize: 100 * 1024 * 1024
  })

  const formatSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / 1048576).toFixed(1)} MB`
  }

  const handleUpload = async () => {
    if (!file) return

    setUploading(true)
    setProgress(0)

    try {
      const result = await datasetService.uploadDataset(file, (evt) => {
        setProgress(Math.round((evt.loaded * 100) / evt.total))
      })

      setUploadStatus('success')
      toast.success('Dataset uploaded successfully!')

      onUploadSuccess?.(result)

    } catch (err) {
      setUploadStatus('error')
      toast.error(err.response?.data?.message || 'Upload failed.')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="space-y-5">

      {/* Upload Area */}
      <div
        {...getRootProps()}
        className={`relative border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-300 ${
          isDragActive
            ? 'border-brand-500 bg-brand-500/8 shadow-[0_0_30px_rgba(167,139,250,0.15)]'
            : 'border-surface-border hover:border-brand-500/40 hover:bg-white/2'
        }`}
      >
        <input {...getInputProps()} />

        <div className="flex flex-col items-center gap-4">

          {/* Upload Icon */}
          <div
            className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 ${
              isDragActive
                ? 'bg-brand-600/20 border border-brand-500/40 animate-pulse-glow'
                : 'bg-surface-muted border border-surface-border'
            }`}
          >
            <UploadCloud
              className={`w-8 h-8 ${
                isDragActive ? 'text-brand-400' : 'text-slate-500'
              }`}
            />
          </div>

          <div>
            <p className="font-display font-semibold text-white text-lg">
              {isDragActive ? 'Drop it here!' : 'Drag & drop your dataset'}
            </p>

            <p className="text-sm text-slate-500 mt-1.5">
              or <span className="text-brand-400 hover:underline">browse to upload</span>
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap justify-center">
            {['CSV', 'XLSX', 'XLS', 'JSON'].map(ext => (
              <span key={ext} className="badge badge-purple font-mono">
                .{ext.toLowerCase()}
              </span>
            ))}
            <span className="text-xs text-slate-600">up to 100MB</span>
          </div>

        </div>
      </div>

      {/* Selected File */}
      {file && (
        <div className="glass-card p-4 flex items-center gap-3 animate-slide-up">

          <div className="w-10 h-10 rounded-xl bg-brand-600/15 border border-brand-500/20 flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5 text-brand-400" />
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{file.name}</p>
            <p className="text-xs text-slate-500 font-mono">{formatSize(file.size)}</p>

            {uploading && (
              <div className="mt-2">
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                  <span>Uploading...</span>
                  <span className="font-mono text-brand-400">{progress}%</span>
                </div>

                <div className="h-1.5 bg-surface-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-brand-600 to-brand-400 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

          </div>

          {uploadStatus === 'success' && (
            <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
          )}

          {uploadStatus === 'error' && (
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
          )}

          {!uploading && !uploadStatus && (
            <button
              onClick={() => {
                setFile(null)
                setUploadStatus(null)
                setProgress(0)
              }}
              className="p-2 rounded-lg hover:bg-white/5 text-slate-500 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}

        </div>
      )}

      {/* Upload Button */}
      <button
        onClick={handleUpload}
        disabled={!file || uploading || uploadStatus === 'success'}
        className={`w-full btn-primary py-3 text-sm flex items-center justify-center gap-2 ${
          (!file || uploading || uploadStatus === 'success')
            ? 'opacity-50 cursor-not-allowed'
            : ''
        }`}
      >

        {uploading ? (
          <>
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10"
                stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
            Uploading...
          </>
        ) : uploadStatus === 'success' ? (
          <>
            <CheckCircle className="w-4 h-4" />
            Uploaded!
          </>
        ) : (
          <>
            <Upload className="w-4 h-4" />
            Upload Dataset
          </>
        )}

      </button>

    </div>
  )
}

export default UploadForm