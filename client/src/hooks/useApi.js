import { useState, useEffect } from 'react'
import axios from 'axios'

const API_BASE = '/api'

export const useApi = (endpoint, options = {}) => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const response = await axios.get(`${API_BASE}${endpoint}`, options)
        setData(response.data)
        setError(null)
      } catch (err) {
        setError(err.message)
        setData(null)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [endpoint])

  return { data, loading, error }
}

export const useTools = (params = {}) => {
  const queryString = new URLSearchParams(params).toString()
  return useApi(`/tools?${queryString}`)
}

export const useToolDetail = (slug) => {
  return useApi(`/tools/${slug}`)
}

export const useCategories = () => {
  return useApi('/categories')
}

export const postReview = async (reviewData) => {
  const response = await axios.post(`${API_BASE}/reviews`, reviewData)
  return response.data
}

export const postClick = async (toolId) => {
  const response = await axios.post(`${API_BASE}/clicks`, { tool_id: toolId })
  return response.data
}