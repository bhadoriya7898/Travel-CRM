import { Navigate, Outlet } from "react-router-dom"
import { useSelector } from "react-redux"

const AuthWrapper = () => {
  const { user, token } = useSelector((state) => state.auth)

  // if no user or token, redirect to login
  if (!user || !token) {
    return <Navigate to="/login" replace />
  }

  // ✅ If authenticated, render child routes
  return <Outlet />
}

export default AuthWrapper

