import api from './api'

export const datasetService = {
  async uploadDataset(file, onUploadProgress) {
    const formData = new FormData()
    formData.append('file', file)
    const response = await api.post('/datasets/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress,
    })
    return response.data
  },

  async getAllDatasets() {
    const response = await api.get('/datasets')
    return response.data
  },

  async getDatasetById(id) {
    const response = await api.get(`/datasets/${id}`)
    return response.data
  },

  async runAnalysis(datasetId) {
    const response = await api.post(`/analysis/run/${datasetId}`)
    return response.data
  },

  async getAnalysis(datasetId) {
    const response = await api.get(`/analysis/${datasetId}`)
    return response.data
  },

  async deleteDataset(id) {
    const response = await api.delete(`/datasets/${id}`)
    return response.data
  },      
}

export default datasetService
