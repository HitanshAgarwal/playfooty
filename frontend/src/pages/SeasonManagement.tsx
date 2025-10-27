import { useState, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'

interface Season {
  season_id: number
  season_name: string
  start_date: string
  end_date: string
  status: 'upcoming' | 'active' | 'completed'
  team_count?: number
  match_count?: number
}

const SeasonManagement = () => {
  const { user } = useAuth()
  const [seasons, setSeasons] = useState<Season[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingSeason, setEditingSeason] = useState<Season | null>(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Form state
  const [formData, setFormData] = useState({
    season_name: '',
    start_date: '',
    end_date: '',
    status: 'upcoming' as 'upcoming' | 'active' | 'completed'
  })

  useEffect(() => {
    fetchSeasons()
  }, [])

  const fetchSeasons = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/seasons/')
      setSeasons(response.data)
    } catch (error) {
      console.error('Error fetching seasons:', error)
      setError('Failed to load seasons')
    } finally {
      setLoading(false)
    }
  }

  const handleOpenModal = (season?: Season) => {
    if (season) {
      setEditingSeason(season)
      setFormData({
        season_name: season.season_name,
        start_date: season.start_date.split('T')[0],
        end_date: season.end_date.split('T')[0],
        status: season.status
      })
    } else {
      setEditingSeason(null)
      setFormData({
        season_name: '',
        start_date: '',
        end_date: '',
        status: 'upcoming'
      })
    }
    setShowModal(true)
    setError('')
    setSuccess('')
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setEditingSeason(null)
    setFormData({
      season_name: '',
      start_date: '',
      end_date: '',
      status: 'upcoming'
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    try {
      const token = localStorage.getItem('token')

      if (editingSeason) {
        // Update existing season
        await axios.put(
          `http://localhost:5001/api/seasons/${editingSeason.season_id}`,
          formData,
          {
            headers: { 'Authorization': `Bearer ${token}` }
          }
        )
        setSuccess('Season updated successfully!')
      } else {
        // Create new season
        await axios.post(
          'http://localhost:5001/api/seasons/',
          formData,
          {
            headers: { 'Authorization': `Bearer ${token}` }
          }
        )
        setSuccess('Season created successfully!')
      }

      fetchSeasons()
      setTimeout(() => {
        handleCloseModal()
      }, 1500)
    } catch (error: any) {
      setError(error.response?.data?.error || 'Failed to save season')
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'upcoming':
        return 'bg-blue-100 text-blue-800'
      case 'completed':
        return 'bg-gray-100 text-gray-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  // Check authorization
  if (user?.user_role !== 'Organizer' && user?.user_role !== 'Admin') {
    return (
      <div className="text-center py-12">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md mx-auto">
          <h2 className="text-lg font-semibold text-red-800 mb-2">Access Denied</h2>
          <p className="text-red-600">Only organizers and admins can manage seasons.</p>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Season Management</h1>
        <button
          onClick={() => handleOpenModal()}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 font-medium"
        >
          + Create Season
        </button>
      </div>

      {error && !showModal && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {seasons.map((season) => (
          <div key={season.season_id} className="bg-white shadow rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">{season.season_name}</h3>
              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(season.status)}`}>
                {season.status.toUpperCase()}
              </span>
            </div>

            <div className="space-y-2 text-sm text-gray-600 mb-4">
              <div className="flex justify-between">
                <span>Start Date:</span>
                <span className="font-medium">{new Date(season.start_date).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span>End Date:</span>
                <span className="font-medium">{new Date(season.end_date).toLocaleDateString()}</span>
              </div>
              {season.team_count !== undefined && (
                <div className="flex justify-between">
                  <span>Teams:</span>
                  <span className="font-medium">{season.team_count}</span>
                </div>
              )}
              {season.match_count !== undefined && (
                <div className="flex justify-between">
                  <span>Matches:</span>
                  <span className="font-medium">{season.match_count}</span>
                </div>
              )}
            </div>

            <button
              onClick={() => handleOpenModal(season)}
              className="w-full px-4 py-2 border border-primary-600 text-primary-600 rounded-lg hover:bg-primary-50 font-medium text-sm"
            >
              Edit Season
            </button>
          </div>
        ))}
      </div>

      {seasons.length === 0 && (
        <div className="text-center py-12 bg-white shadow rounded-lg">
          <p className="text-gray-500 mb-4">No seasons found</p>
          <button
            onClick={() => handleOpenModal()}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 font-medium"
          >
            Create Your First Season
          </button>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              {editingSeason ? 'Edit Season' : 'Create New Season'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Season Name
                </label>
                <input
                  type="text"
                  value={formData.season_name}
                  onChange={(e) => setFormData({ ...formData, season_name: e.target.value })}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  placeholder="e.g., Premier League 2024-25"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Start Date
                </label>
                <input
                  type="date"
                  value={formData.start_date}
                  onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  End Date
                </label>
                <input
                  type="date"
                  value={formData.end_date}
                  onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="upcoming">Upcoming</option>
                  <option value="active">Active</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              {success && (
                <div className="p-3 bg-green-50 border border-green-200 rounded-md">
                  <p className="text-sm text-green-600">{success}</p>
                </div>
              )}

              <div className="flex items-center justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 font-medium"
                >
                  {editingSeason ? 'Update Season' : 'Create Season'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default SeasonManagement
