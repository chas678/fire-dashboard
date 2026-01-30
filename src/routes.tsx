import * as React from 'react'
import { Route, Routes, Navigate, useLocation } from 'react-router-dom'
import { useAuthStore } from 'hooks/auth'
import { ProtectedRoute, ProtectedRouteProps } from 'components/protectedRoute'

import SignIn from 'views/auth/signin'
import ForgotPassword from 'views/auth/forgotPassword'
import SignUp from 'views/auth/signup'
import NavBar from 'components/navBar'
import Dashboard from 'views/dashboard'
import Investments from 'views/investments'
import Liabilities from 'views/liabilities'
import Income from 'views/income'
import Settings from 'views/settings'
import Expenses from 'views/expenses'
import Home from 'views/home'

export const DASHBOARD = '/dashboard'
export const INCOME = '/income'
export const SETTINGS = '/settings'
export const INVESTMENTS = '/assets'
export const LIABILITIES = '/liabilities'
export const SIGNIN = '/signin'
export const FORGOTPASSWORD = '/forgotpassword'
export const SIGNUP = '/signup'
export const EXPENSES = '/expenses'
export const HOME = '/'

const AppRoutes: React.FC = () => {
  const { uid } = useAuthStore()
  const location = useLocation()

  const defaultProtectedRouteProps: Omit<ProtectedRouteProps, 'children'> = {
    isAuthenticated: uid !== undefined && uid !== null,
    isAllowed: true,
    restrictedPath: SIGNIN,
    authenticationPath: SIGNIN
  }

  const altProtectedRouteProps: Omit<ProtectedRouteProps, 'children'> = {
    isAuthenticated: uid === null || uid === undefined,
    isAllowed: true,
    restrictedPath: DASHBOARD,
    authenticationPath: DASHBOARD
  }

  const path = location.pathname

  return (
    <>
      {path === SIGNIN || path === SIGNUP || path === FORGOTPASSWORD || path === HOME ? null : <NavBar />}
      <Routes>
        <Route path={HOME} element={<Home />} />

        {/* Authenticated Routes */}
        <Route
          path={DASHBOARD}
          element={
            <ProtectedRoute {...defaultProtectedRouteProps}>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path={INCOME}
          element={
            <ProtectedRoute {...defaultProtectedRouteProps}>
              <Income />
            </ProtectedRoute>
          }
        />
        <Route
          path={EXPENSES}
          element={
            <ProtectedRoute {...defaultProtectedRouteProps}>
              <Expenses />
            </ProtectedRoute>
          }
        />
        <Route
          path={SETTINGS}
          element={
            <ProtectedRoute {...defaultProtectedRouteProps}>
              <Settings />
            </ProtectedRoute>
          }
        />
        <Route
          path={INVESTMENTS}
          element={
            <ProtectedRoute {...defaultProtectedRouteProps}>
              <Investments />
            </ProtectedRoute>
          }
        />
        <Route
          path={LIABILITIES}
          element={
            <ProtectedRoute {...defaultProtectedRouteProps}>
              <Liabilities />
            </ProtectedRoute>
          }
        />

        {/* Non-Authenticated Routes */}
        <Route
          path={SIGNIN}
          element={
            <ProtectedRoute {...altProtectedRouteProps}>
              <SignIn />
            </ProtectedRoute>
          }
        />
        <Route
          path={FORGOTPASSWORD}
          element={
            <ProtectedRoute {...altProtectedRouteProps}>
              <ForgotPassword />
            </ProtectedRoute>
          }
        />
        <Route
          path={SIGNUP}
          element={
            <ProtectedRoute {...altProtectedRouteProps}>
              <SignUp />
            </ProtectedRoute>
          }
        />

        {/* Redirect if page isn't found */}
        <Route path="*" element={<Navigate to={HOME} replace />} />
      </Routes>
    </>
  )
}

export default AppRoutes
