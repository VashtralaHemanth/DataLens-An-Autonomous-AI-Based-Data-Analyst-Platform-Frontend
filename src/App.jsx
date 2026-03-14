import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import DashboardPage from './pages/DashboardPage'
import UploadDatasetPage from './pages/UploadDatasetPage'
import DatasetAnalysisPage from './pages/DatasetAnalysisPage'
import InsightsPage from './pages/InsightsPage'
import SettingsPage from './pages/SettingsPage'
import HelpPage from './pages/HelpPage'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#1E293B',
            color: '#e2e8f0',
            border: '1px solid #334155',
            borderRadius: '12px',
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
          },
          success: { iconTheme: { primary: '#34D399', secondary: '#1E293B' } },
          error:   { iconTheme: { primary: '#FB7185', secondary: '#1E293B' } },
        }}
      />
      <Routes>
        <Route path="/login"    element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/"         element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/upload"   element={<ProtectedRoute><UploadDatasetPage /></ProtectedRoute>} />
        <Route path="/analysis/:datasetId" element={<ProtectedRoute><DatasetAnalysisPage /></ProtectedRoute>} />
        <Route path="/insights" element={<ProtectedRoute><InsightsPage /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />
        <Route path="/help"     element={<ProtectedRoute><HelpPage /></ProtectedRoute>} />
        <Route path="*"         element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </>
  )
}

export default App
