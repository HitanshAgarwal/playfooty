import { useAuth } from '../context/AuthContext'

const Profile = () => {
  const { user } = useAuth()

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Profile</h1>

      <div className="bg-white shadow rounded-lg p-6">
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">User Information</h3>
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-sm font-medium text-gray-500">Username</dt>
                <dd className="mt-1 text-sm text-gray-900">{user?.username}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Full Name</dt>
                <dd className="mt-1 text-sm text-gray-900">{user?.full_name}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Email</dt>
                <dd className="mt-1 text-sm text-gray-900">{user?.email}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Role</dt>
                <dd className="mt-1">
                  <span className="px-2 py-1 text-xs font-semibold rounded-full bg-primary-100 text-primary-800">
                    {user?.user_role}
                  </span>
                </dd>
              </div>
            </dl>
          </div>

          <div className="pt-6 border-t border-gray-200">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Role Permissions</h3>
            <div className="bg-gray-50 rounded-md p-4">
              <p className="text-sm text-gray-700">
                {user?.user_role === 'Admin' && (
                  <>Full access to all features including user management, season creation, and system configuration.</>
                )}
                {user?.user_role === 'Organizer' && (
                  <>Can create and manage seasons, teams, matches, and confirm match results.</>
                )}
                {user?.user_role === 'TeamManager' && (
                  <>Can manage their team's information and players (max 25 players per season).</>
                )}
                {user?.user_role === 'Referee' && (
                  <>Can enter match scores for assigned matches.</>
                )}
                {user?.user_role === 'Fan' && (
                  <>Can view public information including teams, matches, and standings.</>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
