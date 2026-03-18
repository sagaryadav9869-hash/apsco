// ─────────────────────────────────────────────────────────────────────────────
//  Employee — My Tasks
// ─────────────────────────────────────────────────────────────────────────────
import { useEffect, useState } from 'react'
import { MapPin, Calendar, AlertCircle } from 'lucide-react'
import Sidebar from '../../components/Sidebar'
import { tasksApi } from '../../services/api'
import toast from 'react-hot-toast'

const STATUS_OPTIONS = ['pending', 'in_progress', 'completed']

export default function EmployeeTasks() {
    const [tasks, setTasks] = useState([])
    const [loading, setLoading] = useState(true)

    async function load() {
        try {
            const { data } = await tasksApi.getAll()
            setTasks(data.tasks)
        } finally { setLoading(false) }
    }

    useEffect(() => { load() }, [])

    async function handleStatusChange(taskId, newStatus) {
        try {
            await tasksApi.update(taskId, { status: newStatus })
            toast.success('Status updated.')
            setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: newStatus } : t))
        } catch {
            toast.error('Failed to update status.')
        }
    }

    return (
        <div className="flex min-h-screen" style={{ background: '#F8FAFC' }}>
            <Sidebar />
            <main className="dashboard-content flex-1 p-6 md:p-8">

                <div className="mb-8">
                    <h1 className="text-xl font-bold text-gray-900">My Tasks</h1>
                    <p className="text-sm text-gray-500 mt-0.5">View and update your assigned tasks</p>
                </div>

                {loading ? (
                    <div className="flex items-center justify-center py-24">
                        <div className="w-6 h-6 border-2 rounded-full animate-spin" style={{ borderColor: '#E5E7EB', borderTopColor: '#C8102E' }} />
                    </div>
                ) : tasks.length === 0 ? (
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-16 text-center">
                        <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-4">
                            <AlertCircle size={22} className="text-gray-400" />
                        </div>
                        <p className="text-sm font-medium text-gray-500">No tasks assigned to you yet.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                        {tasks.map(task => (
                            <div key={task.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col gap-4">
                                <div className="flex items-center justify-between">
                                    <span className={`badge badge-${task.priority}`}>{task.priority}</span>
                                    <span className={`badge badge-${task.status}`}>{task.status.replace('_', ' ')}</span>
                                </div>
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-900 mb-1">{task.title}</h3>
                                    {task.description && (
                                        <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">{task.description}</p>
                                    )}
                                </div>
                                <div className="flex flex-col gap-1.5">
                                    {task.site_location && (
                                        <span className="text-xs text-gray-500 flex items-center gap-1.5">
                                            <MapPin size={11} style={{ color: '#C8102E' }} /> {task.site_location}
                                        </span>
                                    )}
                                    {task.deadline && (
                                        <span className="text-xs text-gray-500 flex items-center gap-1.5">
                                            <Calendar size={11} style={{ color: '#C8102E' }} />
                                            Due: {new Date(task.deadline).toLocaleDateString('en-IN')}
                                        </span>
                                    )}
                                    <span className="text-xs text-gray-400">
                                        By: <span className="font-medium text-gray-600">{task.assigned_by_name}</span>
                                    </span>
                                </div>
                                <select
                                    value={task.status}
                                    onChange={e => handleStatusChange(task.id, e.target.value)}
                                    disabled={task.status === 'completed'}
                                    className="w-full text-xs font-medium rounded-xl px-3 py-2.5 border border-gray-200 bg-gray-50 text-gray-700 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {STATUS_OPTIONS.map(s => (
                                        <option key={s} value={s}>{s.replace('_', ' ')}</option>
                                    ))}
                                </select>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    )
}
