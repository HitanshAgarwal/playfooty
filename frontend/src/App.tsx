import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import PrivateRoute from './components/PrivateRoute'
import Layout from './components/Layout'

// Pages
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Teams from './pages/Teams'
import TeamDetail from './pages/TeamDetail'
import Players from './pages/Players'
import Matches from './pages/Matches'
import MatchDetail from './pages/MatchDetail'
import MatchScoreEntry from './pages/MatchScoreEntry'
import Standings from './pages/Standings'
import Profile from './pages/Profile'
import SeasonManagement from './pages/SeasonManagement'
import MatchManagement from './pages/MatchManagement'
import MyTeamManagement from './pages/MyTeamManagement'
import UserManagement from './pages/UserManagement'

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route element={<Layout />}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/teams"
              element={
                <PrivateRoute>
                  <Teams />
                </PrivateRoute>
              }
            />
            <Route
              path="/teams/:id"
              element={
                <PrivateRoute>
                  <TeamDetail />
                </PrivateRoute>
              }
            />
            <Route
              path="/players"
              element={
                <PrivateRoute>
                  <Players />
                </PrivateRoute>
              }
            />
            <Route
              path="/matches"
              element={
                <PrivateRoute>
                  <Matches />
                </PrivateRoute>
              }
            />
            <Route
              path="/matches/:id"
              element={
                <PrivateRoute>
                  <MatchDetail />
                </PrivateRoute>
              }
            />
            <Route
              path="/matches/:id/enter-score"
              element={
                <PrivateRoute>
                  <MatchScoreEntry />
                </PrivateRoute>
              }
            />
            <Route path="/standings" element={<Standings />} />
            <Route
              path="/profile"
              element={
                <PrivateRoute>
                  <Profile />
                </PrivateRoute>
              }
            />
            <Route
              path="/season-management"
              element={
                <PrivateRoute>
                  <SeasonManagement />
                </PrivateRoute>
              }
            />
            <Route
              path="/match-management"
              element={
                <PrivateRoute>
                  <MatchManagement />
                </PrivateRoute>
              }
            />
            <Route
              path="/my-team"
              element={
                <PrivateRoute>
                  <MyTeamManagement />
                </PrivateRoute>
              }
            />
            <Route
              path="/user-management"
              element={
                <PrivateRoute>
                  <UserManagement />
                </PrivateRoute>
              }
            />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
