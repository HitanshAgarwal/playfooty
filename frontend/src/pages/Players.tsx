import { useState, useEffect } from 'react'
import axios from 'axios'

interface Player {
  player_id: number
  player_name: string
  jersey_number: number
  team_name: string
  position: string
  status: string
  goals_scored: number
  assists: number
  yellow_cards: number
  red_cards: number
  matches_played: number
}

const Players = () => {
  const [players, setPlayers] = useState<Player[]>([])
  const [loading, setLoading] = useState(true)
  const [sortBy, setSortBy] = useState<'goals' | 'assists' | 'cards' | 'name'>('goals')

  useEffect(() => {
    fetchPlayers()
  }, [])

  const fetchPlayers = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/players/')
      setPlayers(response.data)
    } catch (error) {
      console.error('Error fetching players:', error)
    } finally {
      setLoading(false)
    }
  }

  const sortedPlayers = [...players].sort((a, b) => {
    switch (sortBy) {
      case 'goals':
        return (b.goals_scored || 0) - (a.goals_scored || 0)
      case 'assists':
        return (b.assists || 0) - (a.assists || 0)
      case 'cards':
        return ((b.yellow_cards || 0) + (b.red_cards || 0)) - ((a.yellow_cards || 0) + (a.red_cards || 0))
      case 'name':
        return a.player_name.localeCompare(b.player_name)
      default:
        return 0
    }
  })

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Players</h1>

        {/* Sort Dropdown */}
        <div className="flex items-center space-x-2">
          <label htmlFor="sort" className="text-sm text-gray-600">Sort by:</label>
          <select
            id="sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="goals">Goals</option>
            <option value="assists">Assists</option>
            <option value="cards">Cards</option>
            <option value="name">Name</option>
          </select>
        </div>
      </div>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  #
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Team
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Position
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  MP
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ⚽ Goals
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  🎯 Assists
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  🟨 YC
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  🟥 RC
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {sortedPlayers.map((player) => (
                <tr key={player.player_id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-primary-100 text-primary-800 font-bold text-xs">
                      {player.jersey_number || '-'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{player.player_name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {player.team_name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      player.position?.toLowerCase().includes('goalkeeper')
                        ? 'bg-yellow-100 text-yellow-800'
                        : player.position?.toLowerCase().includes('defender')
                        ? 'bg-blue-100 text-blue-800'
                        : player.position?.toLowerCase().includes('midfielder')
                        ? 'bg-green-100 text-green-800'
                        : player.position?.toLowerCase().includes('forward')
                        ? 'bg-red-100 text-red-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {player.position || 'N/A'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-900">
                    {player.matches_played || 0}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className={`text-sm font-bold ${
                      (player.goals_scored || 0) > 0 ? 'text-green-600' : 'text-gray-400'
                    }`}>
                      {player.goals_scored || 0}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className={`text-sm font-bold ${
                      (player.assists || 0) > 0 ? 'text-blue-600' : 'text-gray-400'
                    }`}>
                      {player.assists || 0}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className={`text-sm font-bold ${
                      (player.yellow_cards || 0) > 0 ? 'text-yellow-600' : 'text-gray-400'
                    }`}>
                      {player.yellow_cards || 0}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className={`text-sm font-bold ${
                      (player.red_cards || 0) > 0 ? 'text-red-600' : 'text-gray-400'
                    }`}>
                      {player.red_cards || 0}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        player.status === 'active'
                          ? 'bg-green-100 text-green-800'
                          : player.status === 'injured'
                          ? 'bg-red-100 text-red-800'
                          : player.status === 'suspended'
                          ? 'bg-orange-100 text-orange-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {player.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {players.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No players found</p>
            </div>
          )}
        </div>
      </div>

      {/* Top Performers Section */}
      {players.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Top Scorers */}
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <span className="text-2xl mr-2">⚽</span> Top Scorers
            </h3>
            <ul className="space-y-3">
              {players
                .filter(p => (p.goals_scored || 0) > 0)
                .sort((a, b) => (b.goals_scored || 0) - (a.goals_scored || 0))
                .slice(0, 5)
                .map((player, idx) => (
                  <li key={player.player_id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-bold text-gray-400">#{idx + 1}</span>
                      <span className="text-sm font-medium text-gray-900">{player.player_name}</span>
                    </div>
                    <span className="text-sm font-bold text-green-600">{player.goals_scored}</span>
                  </li>
                ))}
            </ul>
          </div>

          {/* Top Assisters */}
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <span className="text-2xl mr-2">🎯</span> Top Assists
            </h3>
            <ul className="space-y-3">
              {players
                .filter(p => (p.assists || 0) > 0)
                .sort((a, b) => (b.assists || 0) - (a.assists || 0))
                .slice(0, 5)
                .map((player, idx) => (
                  <li key={player.player_id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-bold text-gray-400">#{idx + 1}</span>
                      <span className="text-sm font-medium text-gray-900">{player.player_name}</span>
                    </div>
                    <span className="text-sm font-bold text-blue-600">{player.assists}</span>
                  </li>
                ))}
            </ul>
          </div>

          {/* Most Disciplined (Least Cards) */}
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <span className="text-2xl mr-2">🟨</span> Most Cards
            </h3>
            <ul className="space-y-3">
              {players
                .filter(p => ((p.yellow_cards || 0) + (p.red_cards || 0)) > 0)
                .sort((a, b) =>
                  ((b.yellow_cards || 0) + (b.red_cards || 0)) -
                  ((a.yellow_cards || 0) + (a.red_cards || 0))
                )
                .slice(0, 5)
                .map((player, idx) => (
                  <li key={player.player_id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-bold text-gray-400">#{idx + 1}</span>
                      <span className="text-sm font-medium text-gray-900">{player.player_name}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-yellow-600">{player.yellow_cards || 0}🟨</span>
                      {(player.red_cards || 0) > 0 && (
                        <span className="text-xs text-red-600">{player.red_cards}🟥</span>
                      )}
                    </div>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}

export default Players
