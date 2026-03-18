// ─────────────────────────────────────────────────────────────────────────────
//  Executive — Assign Task
// ─────────────────────────────────────────────────────────────────────────────
import { useEffect, useState } from 'react'
import { Send } from 'lucide-react'
import Sidebar from '../../components/Sidebar'
import { usersApi, tasksApi } from '../../services/api'
import toast from 'react-hot-toast'

const initialForm = { title: '', description: '', site_location: '', deadline: '', priority: 'medium', assigned_to: '' }

const labelClass = "block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5"
const inputClass = "w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-900 focus:outline-none focus:border-gray-300 transition-colors placeholder-gray-400"

export default function AssignTask() {
    const [employees, setEmployees] = useState([])
    const [form, setForm] = useState(initialForm)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        usersApi.getAll().then(({ data }) => {
            setEmployees(data.users.filter(u => u.role === 'employee'))
        })
    }, [])

    async function handleSubmit(e) {
        e.preventDefault()
        if (!form.assigned_to) { toast.error('Please select an employee.'); return }
        setLoading(true)
        try {
            await tasksApi.create(form)
            toast.success('Task assigned successfully!')
            setForm(initialForm)
        } catch (err) {
            toast.error(err?.response?.data?.message || 'Failed to assign task.')
        } finally { setLoading(false) }
    }

    return (
        <div className="flex min-h-screen" style={{ background: '#F8FAFC' }}>
            <Sidebar />
            <main className="dashboard-content flex-1 p-6 md:p-8">

                <div className="mb-8">
                    <h1 className="text-xl font-bold text-gray-900">Assign Task</h1>
                    <p className="text-sm text-gray-500 mt-0.5">Assign a new task to a team member</p>
                </div>

                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 max-w-2xl">
                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                        <div>
                            <label className={labelClass}>Task Title *</label>
                            <input required value={form.title}
                                onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                                placeholder="e.g. Piping inspection at Unit 4"
                                className={inputClass} />
                        </div>

                        <div>
                            <label className={labelClass}>Description</label>
                            <textarea rows={3} value={form.description}
                                onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                                placeholder="Detailed task description…"
                                className={`${inputClass} resize-none`} />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                                <label className={labelClass}>Site Location</label>
                                <input value={form.site_location}
                                    onChange={e => setForm(f => ({ ...f, site_location: e.target.value }))}
                                    placeholder="e.g. HPCL Mumbai Refinery"
                                    className={inputClass} />
                            </div>
                            <div>
                                <label className={labelClass}>Deadline</label>
                                <input type="date" value={form.deadline}
                                    onChange={e => setForm(f => ({ ...f, deadline: e.target.value }))}
                                    className={inputClass}
                                    min={new Date().toISOString().slice(0, 10)} />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                                <label className={labelClass}>Priority</label>
                                <select value={form.priority}
                                    onChange={e => setForm(f => ({ ...f, priority: e.target.value }))}
                                    className={inputClass}>
                                    <option value="low">Low</option>
                                    <option value="medium">Medium</option>
                                    <option value="high">High</option>
                                </select>
                            </div>
                            <div>
                                <label className={labelClass}>Assign To *</label>
                                <select required value={form.assigned_to}
                                    onChange={e => setForm(f => ({ ...f, assigned_to: e.target.value }))}
                                    className={inputClass}>
                                    <option value="">Select employee…</option>
                                    {employees.map(emp => (
                                        <option key={emp.id} value={emp.id}>{emp.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="pt-1">
                            <button type="submit" disabled={loading}
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white disabled:opacity-60 hover:opacity-90 transition-opacity"
                                style={{ background: '#C8102E' }}>
                                <Send size={14} /> {loading ? 'Assigning…' : 'Assign Task'}
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    )
}
