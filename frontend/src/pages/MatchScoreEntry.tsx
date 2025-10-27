import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'

interface Match {
  match_id: number
  home_team_name: string
  away_team_name: string
  home_team_id: number
  away_team_id: number
  home_score: number | null
  away_score: number | null
  match_status: string
  match_datetime: string
  venue: string
  referee_name: string
  referee_id: number
}

interface Player {
  player_id: number
  player_name: string
  jersey_number: number
  position: string
  team_id: number
}

interface TeamPlayers {
  team_id: number
  team_name: string
  players: Player[]
}

interface MatchEvent {
  player_id: number
  player_name: string
  jersey_number: number
  team_id: number
  event_type: 'goal' | 'penalty_goal' | 'yellow_card' | 'red_card'
  minute: number
}

const MatchScoreEntry = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  const [match, setMatch] = useState<Match | null>(null)
  const [homeTeam, setHomeTeam] = useState<TeamPlayers | null>(null)
  const [awayTeam, setAwayTeam] = useState<TeamPlayers | null>(null)
  const [homeScore, setHomeScore] = useState<number>(0)
  const [awayScore, setAwayScore] = useState<number>(0)
  const [events, setEvents] = useState<MatchEvent[]>([])

  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string>('')
  const [success, setSuccess] = useState<string>('')

  // Event form state
  const [showEventForm, setShowEventForm] = useState(false)
  const [eventType, setEventType] = useState<'goal' | 'penalty_goal' | 'yellow_card' | 'red_card'>('goal')
  const [selectedPlayer, setSelectedPlayer] = useState<string>('')
  const [eventMinute, setEventMinute] = useState<number>(1)

  useEffect(() => {
    fetchMatchData()
  }, [id])

  const fetchMatchData = async () => {
    try {
      const [matchRes, playersRes] = await Promise.all([
        axios.get(`http://localhost:5001/api/matches/${id}`),
        axios.get(`http://localhost:5001/api/matches/${id}/players`)
      ])

      const matchData = matchRes.data
      setMatch(matchData)
      setHomeTeam(playersRes.data.home_team)
      setAwayTeam(playersRes.data.away_team)

      // Pre-fill scores if they exist
      if (matchData.home_score !== null) {
        setHomeScore(matchData.home_score)
      }
      if (matchData.away_score !== null) {
        setAwayScore(matchData.away_score)
      }

      // Load existing events
      try {
        const eventsRes = await axios.get(`http://localhost:5001/api/matches/${id}/events`)
        const existingEvents = eventsRes.data.map((e: any) => ({
          player_id: e.player_id,
          player_name: e.player_name,
          jersey_number: e.jersey_number,
          team_id: e.team_id,
          event_type: e.event_type,
          minute: e.minute
        }))
        setEvents(existingEvents)
      } catch {
        // No events yet, that's fine
      }
    } catch (error) {
      console.error('Error fetching match:', error)
      setError('Failed to load match details')
    } finally {
      setLoading(false)
    }
  }

  const handleAddEvent = () => {
    if (!selectedPlayer || !eventMinute) {
      setError('Please select a player and enter a minute')
      return
    }

    const [playerId, teamId] = selectedPlayer.split('-')
    const player = [...(homeTeam?.players || []), ...(awayTeam?.players || [])].find(
      p => p.player_id === parseInt(playerId)
    )

    if (!player) return

    const newEvent: MatchEvent = {
      player_id: player.player_id,
      player_name: player.player_name,
      jersey_number: player.jersey_number,
      team_id: player.team_id,
      event_type: eventType,
      minute: eventMinute
    }

    setEvents([...events, newEvent])
    setShowEventForm(false)
    setSelectedPlayer('')
    setEventMinute(1)
    setError('')
  }

  const handleRemoveEvent = (index: number) => {
    setEvents(events.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    setSuccess('')

    try {
      const token = localStorage.getItem('token')

      await axios.post(
        `http://localhost:5001/api/matches/${id}/result`,
        {
          home_score: homeScore,
          away_score: awayScore,
          events: events.map(e => ({
            player_id: e.player_id,
            event_type: e.event_type,
            minute: e.minute
          }))
        },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      )

      setSuccess('Match result and events entered successfully!')

      // Redirect to match detail after 2 seconds
      setTimeout(() => {
        navigate(`/matches/${id}`)
      }, 2000)
    } catch (error: any) {
      console.error('Error entering result:', error)
      setError(error.response?.data?.error || 'Failed to enter match result')
    } finally {
      setSubmitting(false)
    }
  }

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'goal':
      case 'penalty_goal':
        return '⚽'
      case 'yellow_card':
        return '🟨'
      case 'red_card':
        return '🟥'
      default:
        return '•'
    }
  }

  const getEventLabel = (type: string) => {
    switch (type) {
      case 'goal':
        return 'Goal'
      case 'penalty_goal':
        return 'Penalty Goal'
      case 'yellow_card':
        return 'Yellow Card'
      case 'red_card':
        return 'Red Card'
      default:
        return type
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!match || !homeTeam || !awayTeam) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Match not found</p>
        <Link to="/matches" className="text-primary-600 hover:text-primary-500 mt-4 inline-block">
          Back to Matches
        </Link>
      </div>
    )
  }

  // Check if user is a referee
  if (user?.user_role !== 'Referee') {
    return (
      <div className="text-center py-12">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md mx-auto">
          <h2 className="text-lg font-semibold text-red-800 mb-2">Access Denied</h2>
          <p className="text-red-600">Only referees can enter match scores.</p>
          <Link to="/matches" className="text-primary-600 hover:text-primary-500 mt-4 inline-block">
            Back to Matches
          </Link>
        </div>
      </div>
    )
  }

  // Check if user is the assigned referee
  if (user?.user_id !== match.referee_id) {
    return (
      <div className="text-center py-12">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md mx-auto">
          <h2 className="text-lg font-semibold text-red-800 mb-2">Access Denied</h2>
          <p className="text-red-600">Only the assigned referee ({match.referee_name}) can enter results for this match.</p>
          <Link to="/matches" className="text-primary-600 hover:text-primary-500 mt-4 inline-block">
            Back to Matches
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <Link to={`/matches/${id}`} className="text-primary-600 hover:text-primary-500">
          ← Back to Match Details
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Match Info Card */}
        <div className="bg-white shadow rounded-lg p-6">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Enter Match Result & Events
            </h1>
            <p className="text-gray-600">
              {match.home_team_name} vs {match.away_team_name}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              {new Date(match.match_datetime).toLocaleString()} • {match.venue}
            </p>
          </div>

          {/* Score Entry */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            {/* Home Team Score */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-center">
                {match.home_team_name}
              </label>
              <input
                type="number"
                min="0"
                max="99"
                value={homeScore}
                onChange={(e) => setHomeScore(parseInt(e.target.value) || 0)}
                className="block w-full px-4 py-3 text-center text-4xl font-bold border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                required
              />
            </div>

            {/* Away Team Score */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-center">
                {match.away_team_name}
              </label>
              <input
                type="number"
                min="0"
                max="99"
                value={awayScore}
                onChange={(e) => setAwayScore(parseInt(e.target.value) || 0)}
                className="block w-full px-4 py-3 text-center text-4xl font-bold border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                required
              />
            </div>
          </div>
        </div>

        {/* Match Events */}
        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Match Events</h2>
            <button
              type="button"
              onClick={() => setShowEventForm(!showEventForm)}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 font-medium text-sm"
            >
              {showEventForm ? 'Cancel' : '+ Add Event'}
            </button>
          </div>

          {/* Add Event Form */}
          {showEventForm && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Event Type</label>
                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value as any)}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="goal">Goal</option>
                    <option value="penalty_goal">Penalty Goal</option>
                    <option value="yellow_card">Yellow Card</option>
                    <option value="red_card">Red Card</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Player</label>
                  <select
                    value={selectedPlayer}
                    onChange={(e) => setSelectedPlayer(e.target.value)}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="">Select player...</option>
                    <optgroup label={homeTeam.team_name}>
                      {homeTeam.players.map(player => (
                        <option key={player.player_id} value={`${player.player_id}-${player.team_id}`}>
                          #{player.jersey_number} {player.player_name} ({player.position})
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label={awayTeam.team_name}>
                      {awayTeam.players.map(player => (
                        <option key={player.player_id} value={`${player.player_id}-${player.team_id}`}>
                          #{player.jersey_number} {player.player_name} ({player.position})
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Minute</label>
                  <input
                    type="number"
                    min="1"
                    max="120"
                    value={eventMinute}
                    onChange={(e) => setEventMinute(parseInt(e.target.value) || 1)}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
              </div>

              <div className="mt-3 flex justify-end">
                <button
                  type="button"
                  onClick={handleAddEvent}
                  className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 font-medium text-sm"
                >
                  Add Event
                </button>
              </div>
            </div>
          )}

          {/* Events List */}
          {events.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No events added yet. Click "Add Event" to record goals and cards.</p>
          ) : (
            <div className="space-y-2">
              {events.sort((a, b) => a.minute - b.minute).map((event, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{getEventIcon(event.event_type)}</span>
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {event.player_name} <span className="text-gray-500">#{event.jersey_number}</span>
                      </p>
                      <p className="text-xs text-gray-500">
                        {getEventLabel(event.event_type)} • {event.minute}'
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveEvent(index)}
                    className="text-red-600 hover:text-red-800 font-medium text-sm"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-sm text-green-600">{success}</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => navigate(`/matches/${id}`)}
              className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium"
              disabled={submitting}
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={submitting}
              className={`px-6 py-3 rounded-lg text-white font-medium ${
                submitting
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-primary-600 hover:bg-primary-700'
              }`}
            >
              {submitting ? 'Submitting...' : match.home_score !== null ? 'Update Result & Events' : 'Submit Result & Events'}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default MatchScoreEntry
