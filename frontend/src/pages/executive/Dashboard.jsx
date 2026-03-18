// ─────────────────────────────────────────────────────────────────────────────
//  Executive — Dashboard
// ─────────────────────────────────────────────────────────────────────────────
import { useEffect, useState } from 'react'
import { Users, CheckSquare, ClipboardList, UserCheck } from 'lucide-react'
import Sidebar from '../../components/Sidebar'
import { usersApi, tasksApi, attendanceApi } from '../../services/api'
import { useAuth } from '../../context/AuthContext'

export default function ExecutiveDashboard() {
    const { user } = useAuth()
    const [stats, setStats] = useState({ users: 0, tasks: 0, pending: 0, todayPresent: 0 })
    const [recentTasks, setRecentTasks] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function load() {
            try {
                const [u, t, a] = await Promise.all([
                    usersApi.getAll(),
                    tasksApi.getAll(),
                    attendanceApi.getAll({ date: new Date().toISOString().slice(0, 10) }),
                ])
                setStats({
                    users:        u.data.users.filter(x => x.role === 'employee').length,
                    tasks:        t.data.tasks.length,
                    pending:      t.data.tasks.filter(x => x.status === 'pending').length,
                    todayPresent: a.data.attendance.length,
                })
                setRecentTasks(t.data.tasks.slice(0, 6))
            } finally {
                setLoading(false)
            }
        }
        load()
    }, [])

    const cards = [
        { icon: Users,       label: 'Total Employees', value: stats.users,        bg: '#EFF6FF', ic: '#2563EB' },
        { icon: ClipboardList,label: 'Total Tasks',    value: stats.tasks,        bg: '#FDF4FF', ic: '#9333EA' },
        { icon: CheckSquare, label: 'Pending Tasks',   value: stats.pending,      bg: '#FEF2F2', ic: '#DC2626' },
        { icon: UserCheck,   label: 'Present Today',   value: stats.todayPresent, bg: '#ECFDF5', ic: '#059669' },
    ]

    return (
        <div className="flex min-h-screen" style={{ background: '#F8FAFC' }}>
            <Sidebar />
            <main className="dashboard-content flex-1 p-6 md:p-8">

                {/* Page header */}
                <div className="mb-8">
                    <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
                    <p className="text-sm text-gray-500 mt-0.5">
                        Welcome back, {user?.name} ·{' '}
                        {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                </div>

                {loading ? (
                    <div className="flex items-center justify-center py-24">
                        <div className="w-6 h-6 border-2 rounded-full animate-spin" style={{ borderColor: '#E5E7EB', borderTopColor: '#C8102E' }} />
                    </div>
                ) : (
                    <>
                        {/* Stat cards */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                            {cards.map(({ icon: Icon, label, value, bg, ic }) => (
                                <div key={label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                                    <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-4" style={{ background: bg }}>
                                        <Icon size={17} style={{ color: ic }} />
                                    </div>
                                    <div className="text-2xl font-bold text-gray-900 leading-none mb-1">{value}</div>
                                    <div className="text-xs text-gray-500 font-medium">{label}</div>
                                </div>
                            ))}
                        </div>

                        {/* Recent tasks table */}
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                            <div className="px-6 py-4 border-b border-gray-50">
                                <h2 className="text-sm font-semibold text-gray-900">Recent Tasks</h2>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="border-b border-gray-50">
                                            {['Task', 'Assigned To', 'Priority', 'Status', 'Deadline'].map(h => (
                                                <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide">
                                                    {h}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {recentTasks.length === 0 ? (
                                            <tr>
                                                <td colSpan={5} className="px-6 py-10 text-center text-sm text-gray-400">No tasks yet.</td>
                                            </tr>
                                        ) : recentTasks.map(t => (
                                            <tr key={t.id} className="border-b border-gray-50 last:border-none hover:bg-gray-50/60 transition-colors">
                                                <td className="px-6 py-3.5 font-medium text-gray-900 max-w-[200px] truncate">{t.title}</td>
                                                <td className="px-6 py-3.5 text-gray-500">{t.assigned_to_name}</td>
                                                <td className="px-6 py-3.5"><span className={`badge badge-${t.priority}`}>{t.priority}</span></td>
                                                <td className="px-6 py-3.5"><span className={`badge badge-${t.status}`}>{t.status.replace('_', ' ')}</span></td>
                                                <td className="px-6 py-3.5 text-gray-400 text-xs">
                                                    {t.deadline ? new Date(t.deadline).toLocaleDateString('en-IN') : '—'}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </>
                )}
            </main>
        </div>
    )
}
