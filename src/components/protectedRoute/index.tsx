import { Navigate } from 'react-router-dom'

/* eslint-disable react/prop-types */
export interface ProtectedRouteProps {
  isAuthenticated: boolean
  isAllowed: boolean
  restrictedPath: string
  authenticationPath: string
  children: React.ReactNode
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  isAuthenticated,
  isAllowed,
  restrictedPath,
  authenticationPath,
  children
}) => {
  if (!isAuthenticated) {
    return <Navigate to={authenticationPath} replace />
  }
  if (isAuthenticated && !isAllowed) {
    return <Navigate to={restrictedPath} replace />
  }

  return <>{children}</>
}
