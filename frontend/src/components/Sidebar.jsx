// ─────────────────────────────────────────────────────────────────────────────
//  Sidebar — clean dark nav
// ─────────────────────────────────────────────────────────────────────────────
import { useState, useEffect } from 'react'
import { NavLink, useNavigate, useLocation } from 'react-router-dom'
import {
    LayoutDashboard, Clock, ClipboardList, User, Users,
    PlusSquare, LogOut, Menu, X, Shield
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const EMPLOYEE_LINKS = [
    { to: '/dashboard/employee',            icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/dashboard/employee/attendance', icon: Clock,           label: 'Attendance' },
    { to: '/dashboard/employee/tasks',      icon: ClipboardList,   label: 'My Tasks'   },
    { to: '/dashboard/employee/profile',    icon: User,            label: 'Profile'    },
]
const EXECUTIVE_LINKS = [
    { to: '/dashboard/executive',              icon: LayoutDashboard, label: 'Dashboard'   },
    { to: '/dashboard/executive/employees',    icon: Users,           label: 'Employees'   },
    { to: '/dashboard/executive/assign-task',  icon: PlusSquare,      label: 'Assign Task' },
    { to: '/dashboard/executive/tasks',        icon: ClipboardList,   label: 'All Tasks'   },
    { to: '/dashboard/executive/attendance',   icon: Clock,           label: 'Attendance'  },
]

export default function Sidebar() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const [open, setOpen] = useState(false)
    const links = user?.role === 'employee' ? EMPLOYEE_LINKS : EXECUTIVE_LINKS

    const location = useLocation()
    useEffect(() => setOpen(false), [location.pathname])

    function handleLogout() { logout(); navigate('/') }

    return (
        <>
            {/* Mobile overlay */}
            {open && (
                <div className="fixed inset-0 z-30 bg-black/50 md:hidden" onClick={() => setOpen(false)} />
            )}

            {/* Mobile toggle */}
            <button
                className="fixed top-4 left-4 z-50 md:hidden w-9 h-9 rounded-xl flex items-center justify-center shadow-lg"
                style={{ background: '#0F172A', color: '#fff' }}
                onClick={() => setOpen(!open)}>
                {open ? <X size={17} /> : <Menu size={17} />}
            </button>

            {/* Sidebar */}
            <aside
                className={`sidebar ${open ? 'open' : ''}`}
                style={{ background: '#0F172A', borderRight: '1px solid rgba(255,255,255,0.06)' }}
            >
                {/* Brand */}
                <div className="px-5 pt-7 pb-5" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                            style={{ background: '#C8102E' }}>
                            <span className="text-white font-black text-sm">A</span>
                        </div>
                        <div>
                            <p className="text-white font-bold text-sm leading-none">APSCO</p>
                            <p className="text-[10px] font-medium uppercase tracking-widest mt-0.5"
                                style={{ color: 'rgba(255,255,255,0.3)' }}>Industries</p>
                        </div>
                    </div>
                </div>

                {/* Section label */}
                <div className="px-5 pt-6 pb-2">
                    <p className="text-[10px] font-semibold uppercase tracking-widest"
                        style={{ color: 'rgba(255,255,255,0.2)' }}>
                        {user?.role === 'employee' ? 'Employee' : 'Executive'}
                    </p>
                </div>

                {/* Nav links */}
                <nav className="flex-1 px-3 pb-4 flex flex-col gap-0.5">
                    {links.map(({ to, icon: Icon, label }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={to.split('/').length <= 3}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                                    isActive
                                        ? 'text-white'
                                        : 'text-white/40 hover:text-white/80 hover:bg-white/5'
                                }`
                            }
                            style={({ isActive }) => isActive ? { background: '#C8102E' } : {}}
                        >
                            <Icon size={16} strokeWidth={2} />
                            <span>{label}</span>
                        </NavLink>
                    ))}
                </nav>

                {/* User card */}
                <div className="mx-3 mb-5 p-3 rounded-xl"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div className="flex items-center gap-2.5 mb-3">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-white text-xs font-bold"
                            style={{ background: '#C8102E' }}>
                            {user?.name?.[0]?.toUpperCase()}
                        </div>
                        <div className="min-w-0">
                            <p className="text-white text-xs font-semibold truncate leading-tight">{user?.name}</p>
                            <div className="flex items-center gap-1 mt-0.5">
                                <Shield size={9} style={{ color: 'rgba(255,255,255,0.3)' }} />
                                <p className="text-[10px] capitalize" style={{ color: 'rgba(255,255,255,0.35)' }}>{user?.role}</p>
                            </div>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium transition-all hover:bg-red-500/10 hover:text-red-400"
                        style={{ color: 'rgba(255,255,255,0.35)', border: '1px solid rgba(255,255,255,0.08)' }}
                    >
                        <LogOut size={13} /> Sign Out
                    </button>
                </div>
            </aside>
        </>
    )
}
