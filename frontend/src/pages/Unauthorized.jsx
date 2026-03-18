// Unauthorized page
import { Link } from 'react-router-dom'
import { ShieldX } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Unauthorized() {
    const { user } = useAuth()
    const dashPath = user?.role === 'employee' ? '/dashboard/employee' : '/dashboard/executive'

    return (
        <div className="min-h-screen flex items-center justify-center" style={{ background: '#F5F5F7' }}>
            <div className="text-center p-8">
                <ShieldX size={72} className="mx-auto mb-4" style={{ color: 'var(--primary)' }} />
                <h1 className="text-3xl font-black mb-2" style={{ color: 'var(--charcoal)' }}>Access Denied</h1>
                <p className="text-gray-500 mb-8">You don't have permission to view this page.</p>
                <div className="flex gap-3 justify-center">
                    {user ? (
                        <Link to={dashPath} className="btn-primary">Go to My Dashboard</Link>
                    ) : (
                        <Link to="/login" className="btn-primary">Login</Link>
                    )}
                    <Link to="/" className="btn-outline">Home</Link>
                </div>
            </div>
        </div>
    )
}
