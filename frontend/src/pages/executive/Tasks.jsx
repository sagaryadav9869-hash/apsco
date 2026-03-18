// ─────────────────────────────────────────────────────────────────────────────
//  Executive — All Tasks
// ─────────────────────────────────────────────────────────────────────────────
import { useEffect, useState } from 'react'
import { Pencil, Trash2, ChevronDown } from 'lucide-react'
import Sidebar from '../../components/Sidebar'
import { tasksApi } from '../../services/api'
import toast from 'react-hot-toast'

const selectClass = "px-3 py-2 rounded-xl border border-gray-200 bg-white text-xs font-medium text-gray-700 focus:outline-none focus:border-gray-300 shadow-sm transition-colors"

export default function ExecutiveTasks() {
    const [tasks, setTasks] = useState([])
    const [loading, setLoading] = useState(true)
    const [statusFilter, setStatusFilter] = useState('')
    const [priorityFilter, setPriorityFilter] = useState('')
    const [editingId, setEditingId] = useState(null)
    const [editStatus, setEditStatus] = useState('')

    async function load() {
        const params = {}
        if (statusFilter) params.status = statusFilter
        if (priorityFilter) params.priority = priorityFilter
        try {
            const { data } = await tasksApi.getAll(params)
            setTasks(data.tasks)
        } finally { setLoading(false) }
    }

    useEffect(() => { load() }, [statusFilter, priorityFilter])

    async function handleStatusSave(id) {
        try {
            await tasksApi.update(id, { status: editStatus })
            toast.success('Task updated.')
            setEditingId(null)
            load()
        } catch { toast.error('Failed to update.') }
    }

    async function handleDelete(id) {
        if (!window.confirm('Delete this task?')) return
        try {
            await tasksApi.delete(id)
            toast.success('Task deleted.')
            setTasks(prev => prev.filter(t => t.id !== id))
        } catch { toast.error('Failed to delete.') }
    }

    return (
        <div className="flex min-h-screen" style={{ background: '#F8FAFC' }}>
            <Sidebar />
            <main className="dashboard-content flex-1 p-6 md:p-8">

                <div className="mb-8">
                    <h1 className="text-xl font-bold text-gray-900">All Tasks</h1>
                    <p className="text-sm text-gray-500 mt-0.5">Monitor and manage all task assignments</p>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap items-center gap-2 mb-5">
                    <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className={selectClass}>
                        <option value="">All Statuses</option>
                        <option value="pending">Pending</option>
                        <option value="in_progress">In Progress</option>
                        <option value="completed">Completed</option>
                    </select>
                    <select value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)} className={selectClass}>
                        <option value="">All Priorities</option>
                        <option value="high">High</option>
                        <option value="medium">Medium</option>
                        <option value="low">Low</option>
                    </select>
                    {(statusFilter || priorityFilter) && (
                        <button
                            onClick={() => { setStatusFilter(''); setPriorityFilter('') }}
                            className="text-xs text-gray-400 hover:text-red-500 font-medium transition-colors px-2">
                            Clear
                        </button>
                    )}
                </div>

                {/* Table */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    {loading ? (
                        <div className="flex items-center justify-center py-24">
                            <div className="w-6 h-6 border-2 rounded-full animate-spin" style={{ borderColor: '#E5E7EB', borderTopColor: '#C8102E' }} />
                        </div>
                    ) : tasks.length === 0 ? (
                        <div className="py-12 text-center text-sm text-gray-400">No tasks found.</div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-gray-50">
                                        {['Title', 'Assigned To', 'Site', 'Priority', 'Status', 'Deadline', ''].map(h => (
                                            <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide whitespace-nowrap">{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {tasks.map(t => (
                                        <tr key={t.id} className="border-b border-gray-50 last:border-none hover:bg-gray-50/60 transition-colors">
                                            <td className="px-6 py-3.5 font-medium text-gray-900 max-w-[180px] truncate" title={t.title}>{t.title}</td>
                                            <td className="px-6 py-3.5 text-gray-500">{t.assigned_to_name}</td>
                                            <td className="px-6 py-3.5 text-gray-400 text-xs">{t.site_location || '—'}</td>
                                            <td className="px-6 py-3.5"><span className={`badge badge-${t.priority}`}>{t.priority}</span></td>
                                            <td className="px-6 py-3.5">
                                                {editingId === t.id ? (
                                                    <div className="flex items-center gap-2">
                                                        <select value={editStatus} onChange={e => setEditStatus(e.target.value)}
                                                            className="text-xs border border-gray-200 rounded-lg px-2 py-1 focus:outline-none bg-white">
                                                            <option value="pending">Pending</option>
                                                            <option value="in_progress">In Progress</option>
                                                            <option value="completed">Completed</option>
                                                        </select>
                                                        <button onClick={() => handleStatusSave(t.id)}
                                                            className="text-xs font-semibold text-emerald-600 hover:text-emerald-700">Save</button>
                                                        <button onClick={() => setEditingId(null)}
                                                            className="text-xs text-gray-400 hover:text-gray-600">✕</button>
                                                    </div>
                                                ) : (
                                                    <span className={`badge badge-${t.status}`}>{t.status.replace('_', ' ')}</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-3.5 text-gray-400 text-xs whitespace-nowrap">
                                                {t.deadline ? new Date(t.deadline).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : '—'}
                                            </td>
                                            <td className="px-6 py-3.5">
                                                <div className="flex items-center gap-1">
                                                    <button title="Edit status"
                                                        onClick={() => { setEditingId(t.id); setEditStatus(t.status) }}
                                                        className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:text-blue-500 hover:bg-blue-50 transition-colors">
                                                        <Pencil size={13} />
                                                    </button>
                                                    <button title="Delete"
                                                        onClick={() => handleDelete(t.id)}
                                                        className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors">
                                                        <Trash2 size={13} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </main>
        </div>
    )
}
