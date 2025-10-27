import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'

interface Match {
  match_id: number
  home_team_name: string
  away_team_name: string
  home_score: number | null
  away_score: number | null
  match_status: string
  match_datetime: string
  venue: string
  referee_name: string
  entry_time: string
  confirmation_time: string
}

interface Scorer {
  player_id: number
  player_name: string
  jersey_number: number
  minute: number
  event_type: string
}

interface Scorers {
  home_scorers: Scorer[]
  away_scorers: Scorer[]
}

interface MatchEvent {
  event_id: number
  player_name: string
  jersey_number: number
  team_name: string
  event_type: string
  minute: number
}

interface Comment {
  comment_id: number
  user_id: number
  username: string
  full_name: string
  user_role: string
  comment_text: string
  created_at: string
}

const MatchDetail = () => {
  const { id } = useParams()
  const { user } = useAuth()
  const [match, setMatch] = useState<Match | null>(null)
  const [scorers, setScorers] = useState<Scorers | null>(null)
  const [events, setEvents] = useState<MatchEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [confirming, setConfirming] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [comments, setComments] = useState<Comment[]>([])
  const [newComment, setNewComment] = useState('')
  const [submittingComment, setSubmittingComment] = useState(false)
  const [commentError, setCommentError] = useState('')

  useEffect(() => {
    fetchMatchData()
  }, [id])

  const fetchMatchData = async () => {
    try {
      const [matchRes, scorersRes, eventsRes, commentsRes] = await Promise.all([
        axios.get(`http://localhost:5001/api/matches/${id}`),
        axios.get(`http://localhost:5001/api/matches/${id}/scorers`),
        axios.get(`http://localhost:5001/api/matches/${id}/events`),
        axios.get(`http://localhost:5001/api/matches/${id}/comments`)
      ])

      setMatch(matchRes.data)
      setScorers(scorersRes.data)
      setEvents(eventsRes.data)
      setComments(commentsRes.data)
    } catch (error) {
      console.error('Error fetching match data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleConfirmResult = async () => {
    if (!confirm('Are you sure you want to confirm this match result? This will update the league standings.')) {
      return
    }

    setConfirming(true)
    setError('')
    setSuccess('')

    try {
      const token = localStorage.getItem('token')

      await axios.post(
        `http://localhost:5001/api/matches/${id}/result/confirm`,
        {},
        {
          headers: { 'Authorization': `Bearer ${token}` }
        }
      )

      setSuccess('Match result confirmed successfully! Standings have been updated.')

      // Refresh match data
      fetchMatchData()
    } catch (error: any) {
      console.error('Error confirming result:', error)
      setError(error.response?.data?.error || 'Failed to confirm match result')
    } finally {
      setConfirming(false)
    }
  }

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!newComment.trim()) {
      setCommentError('Comment cannot be empty')
      return
    }

    setSubmittingComment(true)
    setCommentError('')

    try {
      const token = localStorage.getItem('token')

      const response = await axios.post(
        `http://localhost:5001/api/matches/${id}/comments`,
        { comment_text: newComment },
        {
          headers: { 'Authorization': `Bearer ${token}` }
        }
      )

      setComments([response.data, ...comments])
      setNewComment('')
    } catch (error: any) {
      console.error('Error adding comment:', error)
      setCommentError(error.response?.data?.error || 'Failed to add comment')
    } finally {
      setSubmittingComment(false)
    }
  }

  const handleDeleteComment = async (commentId: number) => {
    if (!confirm('Are you sure you want to delete this comment?')) {
      return
    }

    try {
      const token = localStorage.getItem('token')

      await axios.delete(
        `http://localhost:5001/api/matches/${id}/comments/${commentId}`,
        {
          headers: { 'Authorization': `Bearer ${token}` }
        }
      )

      setComments(comments.filter(c => c.comment_id !== commentId))
    } catch (error: any) {
      console.error('Error deleting comment:', error)
      alert(error.response?.data?.error || 'Failed to delete comment')
    }
  }

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'Admin':
        return 'bg-red-100 text-red-800'
      case 'Organizer':
        return 'bg-purple-100 text-purple-800'
      case 'TeamManager':
        return 'bg-blue-100 text-blue-800'
      case 'Referee':
        return 'bg-green-100 text-green-800'
      case 'Fan':
        return 'bg-gray-100 text-gray-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getEventIcon = (eventType: string) => {
    switch (eventType) {
      case 'goal':
      case 'penalty_goal':
        return '⚽'
      case 'yellow_card':
        return '🟨'
      case 'red_card':
        return '🟥'
      case 'own_goal':
        return '⚽ (OG)'
      default:
        return '•'
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!match) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Match not found</p>
        <Link to="/matches" className="text-primary-600 hover:text-primary-500 mt-4 inline-block">
          Back to Matches
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Link to="/matches" className="text-primary-600 hover:text-primary-500">
        ← Back to Matches
      </Link>

      {/* Success/Error Messages */}
      {success && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-sm text-green-600">{success}</p>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      {/* Match Score Card */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {match.home_team_name} vs {match.away_team_name}
          </h1>

          {match.match_status === 'completed' && match.home_score !== null && (
            <div className="flex items-center justify-center space-x-8 mb-6">
              <div className="text-center">
                <div className="text-5xl font-bold text-gray-900">{match.home_score}</div>
                <div className="text-sm text-gray-500 mt-2">{match.home_team_name}</div>
              </div>
              <div className="text-3xl text-gray-400">-</div>
              <div className="text-center">
                <div className="text-5xl font-bold text-gray-900">{match.away_score}</div>
                <div className="text-sm text-gray-500 mt-2">{match.away_team_name}</div>
              </div>
            </div>
          )}

          <div className="inline-block px-4 py-2 bg-primary-100 text-primary-800 rounded-full text-sm font-medium capitalize">
            {match.match_status.replace('_', ' ')}
          </div>

          {/* Enter Score Button (Referees Only) */}
          {user?.user_role === 'Referee' && (
            <div className="mt-6">
              <Link
                to={`/matches/${id}/enter-score`}
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              >
                {match.home_score !== null ? 'Update Match Score' : 'Enter Match Score'}
              </Link>
            </div>
          )}

          {/* Confirm Result Button (Organizers/Admins Only) */}
          {(user?.user_role === 'Organizer' || user?.user_role === 'Admin') &&
           match.home_score !== null &&
           !match.confirmation_time && (
            <div className="mt-6">
              <button
                onClick={handleConfirmResult}
                disabled={confirming}
                className={`inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-sm text-white ${
                  confirming
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500'
                }`}
              >
                {confirming ? 'Confirming...' : 'Confirm Match Result'}
              </button>
              <p className="mt-2 text-sm text-gray-500">
                Confirming the result will update the league standings
              </p>
            </div>
          )}

          {/* Result Confirmed Badge */}
          {match.confirmation_time && (
            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center">
                <span className="text-green-600 font-medium">✓ Result Confirmed</span>
                <span className="ml-2 text-sm text-green-600">
                  on {new Date(match.confirmation_time).toLocaleDateString()}
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-2">Match Information</h3>
            <dl className="space-y-2">
              <div>
                <dt className="text-sm font-medium text-gray-500">Date & Time</dt>
                <dd className="text-sm text-gray-900">
                  {new Date(match.match_datetime).toLocaleString()}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Venue</dt>
                <dd className="text-sm text-gray-900">{match.venue}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Referee</dt>
                <dd className="text-sm text-gray-900">{match.referee_name || 'Not assigned'}</dd>
              </div>
            </dl>
          </div>

          {match.match_status === 'completed' && match.entry_time && (
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-2">Result Details</h3>
              <dl className="space-y-2">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Result Entered</dt>
                  <dd className="text-sm text-gray-900">
                    {new Date(match.entry_time).toLocaleString()}
                  </dd>
                </div>
                {match.confirmation_time && (
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Confirmed</dt>
                    <dd className="text-sm text-gray-900">
                      {new Date(match.confirmation_time).toLocaleString()}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          )}
        </div>
      </div>

      {/* Goal Scorers */}
      {match.match_status === 'completed' && scorers && (scorers.home_scorers.length > 0 || scorers.away_scorers.length > 0) && (
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Goal Scorers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Home Team Scorers */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-3">{match.home_team_name}</h3>
              {scorers.home_scorers.length > 0 ? (
                <ul className="space-y-2">
                  {scorers.home_scorers.map((scorer, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <span className="text-xl">⚽</span>
                      <span className="text-sm font-medium text-gray-900">
                        {scorer.player_name}
                      </span>
                      <span className="text-xs text-gray-500">#{scorer.jersey_number}</span>
                      <span className="text-xs text-gray-400">{scorer.minute}'</span>
                      {scorer.event_type === 'penalty_goal' && (
                        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded">Penalty</span>
                      )}
                      {scorer.event_type === 'own_goal' && (
                        <span className="text-xs bg-red-100 text-red-800 px-2 py-0.5 rounded">Own Goal</span>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-500">No goals scored</p>
              )}
            </div>

            {/* Away Team Scorers */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-3">{match.away_team_name}</h3>
              {scorers.away_scorers.length > 0 ? (
                <ul className="space-y-2">
                  {scorers.away_scorers.map((scorer, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <span className="text-xl">⚽</span>
                      <span className="text-sm font-medium text-gray-900">
                        {scorer.player_name}
                      </span>
                      <span className="text-xs text-gray-500">#{scorer.jersey_number}</span>
                      <span className="text-xs text-gray-400">{scorer.minute}'</span>
                      {scorer.event_type === 'penalty_goal' && (
                        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded">Penalty</span>
                      )}
                      {scorer.event_type === 'own_goal' && (
                        <span className="text-xs bg-red-100 text-red-800 px-2 py-0.5 rounded">Own Goal</span>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-500">No goals scored</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Match Events Timeline */}
      {match.match_status === 'completed' && events.length > 0 && (
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Match Events</h2>
          <div className="space-y-3">
            {events.map((event) => (
              <div key={event.event_id} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                <div className="flex-shrink-0 w-12 text-center">
                  <span className="text-sm font-bold text-gray-900">{event.minute}'</span>
                </div>
                <div className="flex-shrink-0 text-2xl">
                  {getEventIcon(event.event_type)}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">
                    {event.player_name} <span className="text-gray-500">#{event.jersey_number}</span>
                  </p>
                  <p className="text-xs text-gray-500">{event.team_name}</p>
                </div>
                <div className="flex-shrink-0">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    event.event_type.includes('goal')
                      ? 'bg-green-100 text-green-800'
                      : event.event_type === 'yellow_card'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {event.event_type.replace('_', ' ').toUpperCase()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Comments Section */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Comments</h2>

        {/* Add Comment Form */}
        {user && (
          <form onSubmit={handleAddComment} className="mb-6">
            <div className="mb-2">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Share your thoughts about this match..."
                rows={3}
                maxLength={1000}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <div className="flex justify-between items-center mt-2">
                <span className="text-xs text-gray-500">{newComment.length}/1000</span>
                <button
                  type="submit"
                  disabled={submittingComment || !newComment.trim()}
                  className={`px-4 py-2 rounded-lg text-sm font-medium ${
                    submittingComment || !newComment.trim()
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-primary-600 text-white hover:bg-primary-700'
                  }`}
                >
                  {submittingComment ? 'Posting...' : 'Post Comment'}
                </button>
              </div>
            </div>
            {commentError && (
              <p className="text-sm text-red-600 mt-1">{commentError}</p>
            )}
          </form>
        )}

        {/* Comments List */}
        <div className="space-y-4">
          {comments.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No comments yet. Be the first to share your thoughts!</p>
          ) : (
            comments.map((comment) => (
              <div key={comment.comment_id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                        <span className="text-primary-600 font-semibold text-sm">
                          {comment.full_name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <p className="text-sm font-medium text-gray-900">{comment.full_name}</p>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getRoleBadgeColor(comment.user_role)}`}>
                          {comment.user_role}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">
                        {new Date(comment.created_at).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  {(user?.user_role === 'Admin' || user?.user_id === comment.user_id) && (
                    <button
                      onClick={() => handleDeleteComment(comment.comment_id)}
                      className="text-red-600 hover:text-red-800 text-sm font-medium"
                    >
                      Delete
                    </button>
                  )}
                </div>
                <p className="mt-3 text-sm text-gray-700 whitespace-pre-wrap">{comment.comment_text}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default MatchDetail
