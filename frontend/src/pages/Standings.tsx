import { useState, useEffect } from 'react'
import axios from 'axios'

const Standings = () => {
  const [standings, setStandings] = useState([])
  const [seasons, setSeasons] = useState([])
  const [selectedSeason, setSelectedSeason] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSeasons()
  }, [])

  useEffect(() => {
    if (selectedSeason) {
      fetchStandings()
    }
  }, [selectedSeason])

  const fetchSeasons = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/seasons/')
      setSeasons(response.data)
      // Set the first active season as default
      const activeSeason = response.data.find(s => s.status === 'active') || response.data[0]
      if (activeSeason) {
        setSelectedSeason(activeSeason.season_id)
      }
    } catch (error) {
      console.error('Error fetching seasons:', error)
    }
  }

  const fetchStandings = async () => {
    setLoading(true)
    try {
      const response = await axios.get(`http://localhost:5001/api/standings/?season_id=${selectedSeason}`)
      setStandings(response.data)
    } catch (error) {
      console.error('Error fetching standings:', error)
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

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-3xl font-bold text-gray-900">League Standings</h1>

        {/* Season Selector */}
        <div className="flex items-center gap-3">
          <label htmlFor="season-select" className="text-sm font-medium text-gray-700">
            Select League:
          </label>
          <select
            id="season-select"
            value={selectedSeason}
            onChange={(e) => setSelectedSeason(e.target.value)}
            className="block w-64 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
          >
            {seasons.map((season) => (
              <option key={season.season_id} value={season.season_id}>
                {season.season_name} {season.status === 'active' ? '(Active)' : ''}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Pos
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Team
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  MP
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  W
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  D
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  L
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  GF
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  GA
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  GD
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Pts
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {standings.map((team, index) => (
                <tr
                  key={team.team_id}
                  className={index < 3 ? 'bg-green-50' : index >= standings.length - 3 ? 'bg-red-50' : ''}
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {index + 1}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {team.logo_url ? (
                        <img
                          className="h-8 w-8 rounded-full"
                          src={team.logo_url}
                          alt={team.team_name}
                        />
                      ) : (
                        <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center">
                          <span className="text-sm font-bold text-primary-600">
                            {team.team_name.charAt(0)}
                          </span>
                        </div>
                      )}
                      <span className="ml-3 text-sm font-medium text-gray-900">
                        {team.team_name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-500">
                    {team.matches_played}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-500">
                    {team.wins}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-500">
                    {team.draws}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-500">
                    {team.losses}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-500">
                    {team.goals_for}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-500">
                    {team.goals_against}
                  </td>
                  <td
                    className={`px-6 py-4 whitespace-nowrap text-sm text-center font-medium ${
                      team.goal_difference > 0
                        ? 'text-green-600'
                        : team.goal_difference < 0
                        ? 'text-red-600'
                        : 'text-gray-500'
                    }`}
                  >
                    {team.goal_difference > 0 ? '+' : ''}
                    {team.goal_difference}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-center font-bold text-gray-900">
                    {team.points}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {standings.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No standings data available</p>
            </div>
          )}
        </div>
      </div>

      {standings.length > 0 && (
        <div className="bg-white shadow rounded-lg p-4">
          <div className="flex flex-wrap gap-6 text-sm">
            <div className="flex items-center">
              <div className="w-4 h-4 bg-green-50 border border-green-200 mr-2"></div>
              <span className="text-gray-600">Top 3 (Promotion/Championship zone)</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-red-50 border border-red-200 mr-2"></div>
              <span className="text-gray-600">Bottom 3 (Relegation zone)</span>
            </div>
          </div>
          <div className="mt-4 text-xs text-gray-500">
            <p>MP: Matches Played | W: Wins | D: Draws | L: Losses</p>
            <p>GF: Goals For | GA: Goals Against | GD: Goal Difference | Pts: Points</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default Standings
