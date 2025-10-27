import { useState, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'

interface Team {
  team_id: number
  team_name: string
  logo_url: string
  contact_email: string
  contact_phone: string
  manager_name: string
  season_name: string
  player_count: number
}

interface Player {
  player_id: number
  player_name: string
  date_of_birth: string
  position: string
  jersey_number: number
  status: string
  goals_scored: number
  assists: number
  yellow_cards: number
  red_cards: number
  matches_played: number
}

const MyTeamManagement = () => {
  const { user } = useAuth()
  const [team, setTeam] = useState<Team | null>(null)
  const [players, setPlayers] = useState<Player[]>([])
  const [loading, setLoading] = useState(true)
  const [showTeamModal, setShowTeamModal] = useState(false)
  const [showPlayerModal, setShowPlayerModal] = useState(false)
  const [editingPlayer, setEditingPlayer] = useState<Player | null>(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Team form state
  const [teamFormData, setTeamFormData] = useState({
    team_name: '',
    logo_url: '',
    contact_email: '',
    contact_phone: ''
  })

  // Player form state
  const [playerFormData, setPlayerFormData] = useState({
    player_name: '',
    date_of_birth: '',
    position: '',
    jersey_number: '',
    status: 'active'
  })

  useEffect(() => {
    fetchTeamData()
  }, [])

  const fetchTeamData = async () => {
    try {
      // Fetch all teams and find the one managed by current user
      const teamsRes = await axios.get('http://localhost:5001/api/teams/')
      const myTeam = teamsRes.data.find((t: any) => t.manager_id === user?.user_id)

      if (myTeam) {
        setTeam(myTeam)
        setTeamFormData({
          team_name: myTeam.team_name,
          logo_url: myTeam.logo_url || '',
          contact_email: myTeam.contact_email || '',
          contact_phone: myTeam.contact_phone || ''
        })

        // Fetch players for this team
        const playersRes = await axios.get(`http://localhost:5001/api/players/?team_id=${myTeam.team_id}`)
        setPlayers(playersRes.data)
      }
    } catch (error) {
      console.error('Error fetching team data:', error)
      setError('Failed to load team data')
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateTeam = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    try {
      const token = localStorage.getItem('token')

      await axios.put(
        `http://localhost:5001/api/teams/${team?.team_id}`,
        teamFormData,
        {
          headers: { 'Authorization': `Bearer ${token}` }
        }
      )

      setSuccess('Team updated successfully!')
      fetchTeamData()

      setTimeout(() => {
        setShowTeamModal(false)
      }, 1500)
    } catch (error: any) {
      setError(error.response?.data?.error || 'Failed to update team')
    }
  }

  const handleOpenPlayerModal = (player?: Player) => {
    if (player) {
      setEditingPlayer(player)
      setPlayerFormData({
        player_name: player.player_name,
        date_of_birth: player.date_of_birth.split('T')[0],
        position: player.position || '',
        jersey_number: player.jersey_number?.toString() || '',
        status: player.status
      })
    } else {
      setEditingPlayer(null)
      setPlayerFormData({
        player_name: '',
        date_of_birth: '',
        position: '',
        jersey_number: '',
        status: 'active'
      })
    }
    setShowPlayerModal(true)
    setError('')
    setSuccess('')
  }

  const handleSubmitPlayer = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    try {
      const token = localStorage.getItem('token')
      const payload = {
        ...playerFormData,
        jersey_number: playerFormData.jersey_number ? parseInt(playerFormData.jersey_number) : null,
        team_id: team?.team_id
      }

      if (editingPlayer) {
        // Update existing player
        await axios.put(
          `http://localhost:5001/api/players/${editingPlayer.player_id}`,
          payload,
          {
            headers: { 'Authorization': `Bearer ${token}` }
          }
        )
        setSuccess('Player updated successfully!')
      } else {
        // Create new player
        await axios.post(
          'http://localhost:5001/api/players/',
          payload,
          {
            headers: { 'Authorization': `Bearer ${token}` }
          }
        )
        setSuccess('Player added successfully!')
      }

      fetchTeamData()

      setTimeout(() => {
        setShowPlayerModal(false)
      }, 1500)
    } catch (error: any) {
      setError(error.response?.data?.error || 'Failed to save player')
    }
  }

  const handleDeletePlayer = async (playerId: number) => {
    if (!confirm('Are you sure you want to remove this player from the team?')) return

    try {
      const token = localStorage.getItem('token')

      await axios.delete(
        `http://localhost:5001/api/players/${playerId}`,
        {
          headers: { 'Authorization': `Bearer ${token}` }
        }
      )

      setSuccess('Player removed successfully!')
      fetchTeamData()
    } catch (error: any) {
      setError(error.response?.data?.error || 'Failed to delete player')
    }
  }

  // Check authorization
  if (user?.user_role !== 'TeamManager') {
    return (
      <div className="text-center py-12">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md mx-auto">
          <h2 className="text-lg font-semibold text-red-800 mb-2">Access Denied</h2>
          <p className="text-red-600">Only team managers can access this page.</p>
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

  if (!team) {
    return (
      <div className="text-center py-12">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 max-w-md mx-auto">
          <h2 className="text-lg font-semibold text-yellow-800 mb-2">No Team Assigned</h2>
          <p className="text-yellow-600">You don't have a team assigned yet. Please contact an administrator.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">My Team Management</h1>

      {error && !showTeamModal && !showPlayerModal && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      {success && !showTeamModal && !showPlayerModal && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-sm text-green-600">{success}</p>
        </div>
      )}

      {/* Team Info Card */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Team Information</h2>
          <button
            onClick={() => setShowTeamModal(true)}
            className="px-4 py-2 border border-primary-600 text-primary-600 rounded-lg hover:bg-primary-50 font-medium text-sm"
          >
            Edit Team
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{team.team_name}</h3>
            <p className="text-sm text-gray-500 mb-4">{team.season_name}</p>

            <dl className="space-y-2">
              <div>
                <dt className="text-sm font-medium text-gray-500">Manager</dt>
                <dd className="text-sm text-gray-900">{team.manager_name}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Email</dt>
                <dd className="text-sm text-gray-900">{team.contact_email || 'Not set'}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Phone</dt>
                <dd className="text-sm text-gray-900">{team.contact_phone || 'Not set'}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Total Players</dt>
                <dd className="text-sm text-gray-900">{players.length} / 25</dd>
              </div>
            </dl>
          </div>

          {team.logo_url && (
            <div className="flex items-center justify-center">
              <img src={team.logo_url} alt={team.team_name} className="w-32 h-32 object-contain" />
            </div>
          )}
        </div>
      </div>

      {/* Players Section */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Squad ({players.length}/25)</h2>
          <button
            onClick={() => handleOpenPlayerModal()}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 font-medium text-sm"
            disabled={players.length >= 25}
          >
            + Add Player
          </button>
        </div>

        {players.length >= 25 && (
          <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
            <p className="text-sm text-yellow-600">Maximum player limit (25) reached</p>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">#</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Position</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Age</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">MP</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Goals</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Assists</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cards</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {players.map((player) => {
                const age = new Date().getFullYear() - new Date(player.date_of_birth).getFullYear()
                return (
                  <tr key={player.player_id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{player.jersey_number || '-'}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{player.player_name}</td>
                    <td className="px-4 py-3 text-sm text-gray-500">{player.position || '-'}</td>
                    <td className="px-4 py-3 text-sm text-gray-500">{age}</td>
                    <td className="px-4 py-3 text-sm text-gray-500">{player.matches_played || 0}</td>
                    <td className="px-4 py-3 text-sm text-gray-500">{player.goals_scored || 0}</td>
                    <td className="px-4 py-3 text-sm text-gray-500">{player.assists || 0}</td>
                    <td className="px-4 py-3 text-sm text-gray-500">
                      <span className="text-yellow-600">{player.yellow_cards || 0}</span> /
                      <span className="text-red-600 ml-1">{player.red_cards || 0}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        player.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {player.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm space-x-2">
                      <button
                        onClick={() => handleOpenPlayerModal(player)}
                        className="text-primary-600 hover:text-primary-900"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeletePlayer(player.player_id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {players.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-4">No players added yet</p>
            <button
              onClick={() => handleOpenPlayerModal()}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 font-medium"
            >
              Add Your First Player
            </button>
          </div>
        )}
      </div>

      {/* Team Edit Modal */}
      {showTeamModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Edit Team Information</h2>

            <form onSubmit={handleUpdateTeam} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Team Name</label>
                <input
                  type="text"
                  value={teamFormData.team_name}
                  onChange={(e) => setTeamFormData({ ...teamFormData, team_name: e.target.value })}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Logo URL</label>
                <input
                  type="text"
                  value={teamFormData.logo_url}
                  onChange={(e) => setTeamFormData({ ...teamFormData, logo_url: e.target.value })}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Contact Email</label>
                <input
                  type="email"
                  value={teamFormData.contact_email}
                  onChange={(e) => setTeamFormData({ ...teamFormData, contact_email: e.target.value })}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Contact Phone</label>
                <input
                  type="tel"
                  value={teamFormData.contact_phone}
                  onChange={(e) => setTeamFormData({ ...teamFormData, contact_phone: e.target.value })}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                />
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
                  onClick={() => setShowTeamModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 font-medium"
                >
                  Update Team
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Player Modal */}
      {showPlayerModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              {editingPlayer ? 'Edit Player' : 'Add New Player'}
            </h2>

            <form onSubmit={handleSubmitPlayer} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Player Name</label>
                <input
                  type="text"
                  value={playerFormData.player_name}
                  onChange={(e) => setPlayerFormData({ ...playerFormData, player_name: e.target.value })}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                <input
                  type="date"
                  value={playerFormData.date_of_birth}
                  onChange={(e) => setPlayerFormData({ ...playerFormData, date_of_birth: e.target.value })}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Position</label>
                <select
                  value={playerFormData.position}
                  onChange={(e) => setPlayerFormData({ ...playerFormData, position: e.target.value })}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="">Select position...</option>
                  <option value="Goalkeeper">Goalkeeper</option>
                  <option value="Defender">Defender</option>
                  <option value="Midfielder">Midfielder</option>
                  <option value="Forward">Forward</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Jersey Number</label>
                <input
                  type="number"
                  min="1"
                  max="99"
                  value={playerFormData.jersey_number}
                  onChange={(e) => setPlayerFormData({ ...playerFormData, jersey_number: e.target.value })}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  value={playerFormData.status}
                  onChange={(e) => setPlayerFormData({ ...playerFormData, status: e.target.value })}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="active">Active</option>
                  <option value="injured">Injured</option>
                  <option value="suspended">Suspended</option>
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
                  onClick={() => setShowPlayerModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 font-medium"
                >
                  {editingPlayer ? 'Update Player' : 'Add Player'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default MyTeamManagement
