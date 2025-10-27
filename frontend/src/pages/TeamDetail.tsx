import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'

const TeamDetail = () => {
  const { id } = useParams()
  const [team, setTeam] = useState(null)
  const [players, setPlayers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTeamData()
  }, [id])

  const fetchTeamData = async () => {
    try {
      const [teamRes, playersRes] = await Promise.all([
        axios.get(`http://localhost:5001/api/teams/${id}`),
        axios.get(`http://localhost:5001/api/players/?team_id=${id}`)
      ])

      setTeam(teamRes.data)
      setPlayers(playersRes.data)
    } catch (error) {
      console.error('Error fetching team data:', error)
    } finally {
      setLoading(false)
    }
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
        <p className="text-gray-500">Team not found</p>
        <Link to="/teams" className="text-primary-600 hover:text-primary-500 mt-4 inline-block">
          Back to Teams
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Link to="/teams" className="text-primary-600 hover:text-primary-500">
        ← Back to Teams
      </Link>

      {/* Team Header */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            {team.logo_url ? (
              <img
                className="h-24 w-24 rounded-full"
                src={team.logo_url}
                alt={team.team_name}
              />
            ) : (
              <div className="h-24 w-24 rounded-full bg-primary-100 flex items-center justify-center">
                <span className="text-4xl font-bold text-primary-600">
                  {team.team_name.charAt(0)}
                </span>
              </div>
            )}
          </div>
          <div className="ml-6">
            <h1 className="text-3xl font-bold text-gray-900">{team.team_name}</h1>
            <p className="text-gray-500 mt-1">Manager: {team.manager_name}</p>
            <p className="text-gray-500">Season: {team.season_name}</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm font-medium text-gray-500">Contact Email</p>
            <p className="mt-1 text-sm text-gray-900">{team.contact_email}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Contact Phone</p>
            <p className="mt-1 text-sm text-gray-900">{team.contact_phone || 'N/A'}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Total Players</p>
            <p className="mt-1 text-sm text-gray-900">{team.player_count} / 25</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Registration Date</p>
            <p className="mt-1 text-sm text-gray-900">
              {new Date(team.registration_date).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>

      {/* Players List */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">Team Roster</h2>
          <span className="text-sm text-gray-500">{players.length} player{players.length !== 1 ? 's' : ''}</span>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  #
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Player Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Position
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Age
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date of Birth
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {players
                .sort((a, b) => (a.jersey_number || 999) - (b.jersey_number || 999))
                .map((player) => {
                  const calculateAge = (dob) => {
                    const birthDate = new Date(dob)
                    const today = new Date()
                    let age = today.getFullYear() - birthDate.getFullYear()
                    const monthDiff = today.getMonth() - birthDate.getMonth()
                    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
                      age--
                    }
                    return age
                  }

                  const getPositionBadgeColor = (position) => {
                    if (!position) return 'bg-gray-100 text-gray-800'
                    const pos = position.toLowerCase()
                    if (pos.includes('goalkeeper')) return 'bg-yellow-100 text-yellow-800'
                    if (pos.includes('defender')) return 'bg-blue-100 text-blue-800'
                    if (pos.includes('midfielder')) return 'bg-green-100 text-green-800'
                    if (pos.includes('forward')) return 'bg-red-100 text-red-800'
                    return 'bg-gray-100 text-gray-800'
                  }

                  return (
                    <tr key={player.player_id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <div className="flex items-center justify-center">
                          <span className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-primary-100 text-primary-800 font-bold text-sm">
                            {player.jersey_number || '-'}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{player.player_name}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getPositionBadgeColor(player.position)}`}>
                          {player.position || 'N/A'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-900 font-medium">
                        {calculateAge(player.date_of_birth)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(player.date_of_birth).toLocaleDateString('en-GB', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric'
                        })}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <span
                          className={`px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            player.status === 'active'
                              ? 'bg-green-100 text-green-800'
                              : player.status === 'injured'
                              ? 'bg-red-100 text-red-800'
                              : player.status === 'suspended'
                              ? 'bg-orange-100 text-orange-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          {player.status.charAt(0).toUpperCase() + player.status.slice(1)}
                        </span>
                      </td>
                    </tr>
                  )
                })}
            </tbody>
          </table>
          {players.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No players registered yet</p>
            </div>
          )}
        </div>
      </div>

      {/* Player Statistics Summary */}
      {players.length > 0 && (
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Squad Overview</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <p className="text-sm text-gray-600">Goalkeepers</p>
              <p className="text-2xl font-bold text-yellow-700">
                {players.filter(p => p.position?.toLowerCase().includes('goalkeeper')).length}
              </p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-600">Defenders</p>
              <p className="text-2xl font-bold text-blue-700">
                {players.filter(p => p.position?.toLowerCase().includes('defender')).length}
              </p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-gray-600">Midfielders</p>
              <p className="text-2xl font-bold text-green-700">
                {players.filter(p => p.position?.toLowerCase().includes('midfielder')).length}
              </p>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <p className="text-sm text-gray-600">Forwards</p>
              <p className="text-2xl font-bold text-red-700">
                {players.filter(p => p.position?.toLowerCase().includes('forward')).length}
              </p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-600">Average Age</p>
              <p className="text-lg font-bold text-gray-900">
                {(players.reduce((sum, p) => {
                  const age = new Date().getFullYear() - new Date(p.date_of_birth).getFullYear()
                  return sum + age
                }, 0) / players.length).toFixed(1)} years
              </p>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <p className="text-xs text-gray-600">Active Players</p>
              <p className="text-lg font-bold text-green-700">
                {players.filter(p => p.status === 'active').length}
              </p>
            </div>
            <div className="text-center p-3 bg-red-50 rounded-lg">
              <p className="text-xs text-gray-600">Injured/Suspended</p>
              <p className="text-lg font-bold text-red-700">
                {players.filter(p => p.status === 'injured' || p.status === 'suspended').length}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default TeamDetail
