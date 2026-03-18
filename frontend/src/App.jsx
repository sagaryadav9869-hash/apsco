// ─────────────────────────────────────────────────────────────────────────────
//  App.jsx — Root Router Configuration
// ─────────────────────────────────────────────────────────────────────────────
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import ProtectedRoute from './components/ProtectedRoute'

// Public pages
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/Login'
import SignupPage from './pages/Signup'
import Unauthorized from './pages/Unauthorized'

// Employee dashboard pages
import EmployeeDashboard from './pages/employee/Dashboard'
import EmployeeAttendance from './pages/employee/Attendance'
import EmployeeTasks from './pages/employee/Tasks'
import EmployeeProfile from './pages/employee/Profile'

// Executive dashboard pages
import ExecutiveDashboard from './pages/executive/Dashboard'
import ExecutiveEmployees from './pages/executive/Employees'
import AssignTask from './pages/executive/AssignTask'
import ExecutiveTasks from './pages/executive/Tasks'
import ExecutiveAttendance from './pages/executive/Attendance'

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Toaster position="top-right" toastOptions={{ duration: 4000 }} />
          <Routes>

          {/* Public */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/unauthorized" element={<Unauthorized />} />

          {/* Employee Dashboard */}
          <Route path="/dashboard/employee" element={
            <ProtectedRoute roles={['employee', 'admin']}>
              <EmployeeDashboard />
            </ProtectedRoute>
          } />
          <Route path="/dashboard/employee/attendance" element={
            <ProtectedRoute roles={['employee', 'admin']}>
              <EmployeeAttendance />
            </ProtectedRoute>
          } />
          <Route path="/dashboard/employee/tasks" element={
            <ProtectedRoute roles={['employee', 'admin']}>
              <EmployeeTasks />
            </ProtectedRoute>
          } />
          <Route path="/dashboard/employee/profile" element={
            <ProtectedRoute roles={['employee', 'admin']}>
              <EmployeeProfile />
            </ProtectedRoute>
          } />

          {/* Executive Dashboard */}
          <Route path="/dashboard/executive" element={
            <ProtectedRoute roles={['executive', 'admin']}>
              <ExecutiveDashboard />
            </ProtectedRoute>
          } />
          <Route path="/dashboard/executive/employees" element={
            <ProtectedRoute roles={['executive', 'admin']}>
              <ExecutiveEmployees />
            </ProtectedRoute>
          } />
          <Route path="/dashboard/executive/assign-task" element={
            <ProtectedRoute roles={['executive', 'admin']}>
              <AssignTask />
            </ProtectedRoute>
          } />
          <Route path="/dashboard/executive/tasks" element={
            <ProtectedRoute roles={['executive', 'admin']}>
              <ExecutiveTasks />
            </ProtectedRoute>
          } />
          <Route path="/dashboard/executive/attendance" element={
            <ProtectedRoute roles={['executive', 'admin']}>
              <ExecutiveAttendance />
            </ProtectedRoute>
          } />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}
