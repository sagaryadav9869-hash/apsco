// ─────────────────────────────────────────────────────────────────────────────
//  Employee — Dashboard
// ─────────────────────────────────────────────────────────────────────────────
import { useEffect, useState } from 'react'
import { CheckSquare, Clock, TrendingUp, AlertCircle, ArrowRight, MapPin, Calendar } from 'lucide-react'
import Sidebar from '../../components/Sidebar'
import { tasksApi, attendanceApi } from '../../services/api'
import { useAuth } from '../../context/AuthContext'
import { Link } from 'react-router-dom'

export default function EmployeeDashboard() {
    const { user } = useAuth()
    const [tasks, setTasks] = useState([])
    const [attendance, setAttendance] = useState([])
    const [todayRec, setTodayRec] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        Promise.all([tasksApi.getAll(), attendanceApi.getAll(), attendanceApi.getToday()])
            .then(([t, a, today]) => {
                setTasks(t.data.tasks)
                setAttendance(a.data.attendance)
                setTodayRec(today.data.record)
            }).finally(() => setLoading(false))
    }, [])

    const pending   = tasks.filter(t => t.status === 'pending').length
    const completed = tasks.filter(t => t.status === 'completed').length
    const totalDays = attendance.length
    const avgHours  = totalDays
        ? (attendance.reduce((s, a) => s + parseFloat(a.total_hours || 0), 0) / totalDays).toFixed(1)
        : 0

    const greetHour = new Date().getHours()
    const greet = greetHour < 12 ? 'Good morning' : greetHour < 17 ? 'Good afternoon' : 'Good evening'

    const stats = [
        { icon: AlertCircle, label: 'Pending',    value: pending,        bg: '#FEF9EC', ic: '#D97706' },
        { icon: CheckSquare, label: 'Completed',  value: completed,      bg: '#ECFDF5', ic: '#059669' },
        { icon: Clock,       label: 'Days Present',value: totalDays,     bg: '#EFF6FF', ic: '#2563EB' },
        { icon: TrendingUp,  label: 'Avg Hrs/Day', value: `${avgHours}h`,bg: '#FDF4FF', ic: '#9333EA' },
    ]

    return (
        <div className="flex min-h-screen" style={{ background: '#F8FAFC' }}>
            <Sidebar />
            <main className="dashboard-content flex-1 p-6 md:p-8">

                {/* Page header */}
                <div className="mb-8">
                    <h1 className="text-xl font-bold text-gray-900">{greet}, {user?.name?.split(' ')[0]}</h1>
                    <p className="text-sm text-gray-500 mt-0.5">
                        {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                </div>

                {/* Attendance banner */}
                {!loading && (
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-6 flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                            style={{
                                background: todayRec
                                    ? (todayRec.check_out ? '#ECFDF5' : '#FEF2F2')
                                    : '#F1F5F9'
                            }}>
                            <Clock size={18} style={{
                                color: todayRec
                                    ? (todayRec.check_out ? '#059669' : '#C8102E')
                                    : '#94A3B8'
                            }} />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-gray-900">Today's Attendance</p>
                            <p className="text-xs text-gray-500 mt-0.5">
                                {todayRec
                                    ? `Checked in at ${todayRec.check_in}${todayRec.check_out ? ` · Out at ${todayRec.check_out} · ${todayRec.total_hours}h total` : ' · Session active'}`
                                    : 'You have not checked in yet today'
                                }
                            </p>
                        </div>
                        <Link
                            to="/dashboard/employee/attendance"
                            className="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg text-white transition-all hover:opacity-90"
                            style={{ background: '#C8102E' }}
                        >
                            {!todayRec ? 'Check In' : !todayRec.check_out ? 'Check Out' : 'View'}
                            <ArrowRight size={12} />
                        </Link>
                    </div>
                )}

                {loading ? (
                    <div className="flex items-center justify-center py-24">
                        <div className="w-6 h-6 border-2 rounded-full animate-spin" style={{ borderColor: '#E5E7EB', borderTopColor: '#C8102E' }} />
                    </div>
                ) : (
                    <>
                        {/* Stat cards */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                            {stats.map(({ icon: Icon, label, value, bg, ic }) => (
                                <div key={label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                                    <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-4" style={{ background: bg }}>
                                        <Icon size={17} style={{ color: ic }} />
                                    </div>
                                    <div className="text-2xl font-bold text-gray-900 leading-none mb-1">{value}</div>
                                    <div className="text-xs text-gray-500 font-medium">{label}</div>
                                </div>
                            ))}
                        </div>

                        {/* Recent tasks */}
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                            <div className="px-5 py-4 flex items-center justify-between border-b border-gray-50">
                                <h2 className="text-sm font-semibold text-gray-900">Recent Tasks</h2>
                                <Link
                                    to="/dashboard/employee/tasks"
                                    className="text-xs font-semibold flex items-center gap-1 hover:opacity-70 transition-opacity"
                                    style={{ color: '#C8102E' }}
                                >
                                    View all <ArrowRight size={11} />
                                </Link>
                            </div>
                            {tasks.length === 0 ? (
                                <div className="py-12 text-center text-sm text-gray-400">No tasks assigned yet.</div>
                            ) : (
                                tasks.slice(0, 5).map(task => (
                                    <div key={task.id}
                                        className="px-5 py-3.5 flex items-center justify-between border-b border-gray-50 last:border-none hover:bg-gray-50/60 transition-colors">
                                        <div className="min-w-0">
                                            <p className="text-sm font-medium text-gray-900 truncate">{task.title}</p>
                                            <div className="flex items-center gap-3 mt-0.5">
                                                {task.site_location && (
                                                    <span className="text-xs text-gray-400 flex items-center gap-1">
                                                        <MapPin size={10} /> {task.site_location}
                                                    </span>
                                                )}
                                                {task.deadline && (
                                                    <span className="text-xs text-gray-400 flex items-center gap-1">
                                                        <Calendar size={10} /> {new Date(task.deadline).toLocaleDateString('en-IN')}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        <span className={`badge badge-${task.status} ml-4 shrink-0`}>
                                            {task.status.replace('_', ' ')}
                                        </span>
                                    </div>
                                ))
                            )}
                        </div>
                    </>
                )}
            </main>
        </div>
    )
}
