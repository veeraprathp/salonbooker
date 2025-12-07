/**
 * Router configuration
 */
import { createBrowserRouter } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Login />
    },
    {
        path: '/login',
        element: <Login />
    },
    {
        path: '/dashboard',
        element: <Dashboard />
    },
    {
        path: '/dashboard/bookings',
        element: <div style={{ padding: '2rem' }}>
            <h1>Bookings Page</h1>
            <p>Coming in Phase 9</p>
            <a href="/dashboard" style={{ color: '#007bff' }}>← Back to Dashboard</a>
        </div>
    },
    {
        path: '/dashboard/services',
        element: <div style={{ padding: '2rem' }}>
            <h1>Services Page</h1>
            <p>Coming in Phase 4</p>
            <a href="/dashboard" style={{ color: '#007bff' }}>← Back to Dashboard</a>
        </div>
    }
])
