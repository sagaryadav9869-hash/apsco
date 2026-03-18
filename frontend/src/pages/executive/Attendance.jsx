// ─────────────────────────────────────────────────────────────────────────────
//  Executive — Attendance Records
// ─────────────────────────────────────────────────────────────────────────────
import { useEffect, useState } from 'react'
import Sidebar from '../../components/Sidebar'
import { attendanceApi } from '../../services/api'

const inputClass = "px-3 py-2 rounded-xl border border-gray-200 bg-white text-xs font-medium text-gray-700 focus:outline-none focus:border-gray-300 shadow-sm transition-colors"

export default function ExecutiveAttendance() {
    const [records, setRecords] = useState([])
    const [loading, setLoading] = useState(true)
    const [startDate, setStartDate] = useState('')
    const [endDate, setEndDate] = useState('')
    const [status, setStatus] = useState('')

    async function load() {
        setLoading(true)
        const params = {}
        if (startDate) params.startDate = startDate
        if (endDate) params.endDate = endDate
        try {
            const { data } = await attendanceApi.getAll(params)
            let rows = data.attendance
            if (status === 'complete') rows = rows.filter(r => r.check_out)
            if (status === 'active') rows = rows.filter(r => !r.check_out)
            setRecords(rows)
        } finally { setLoading(false) }
    }

    useEffect(() => { load() }, [startDate, endDate, status])

    return (
        <div className="flex min-h-screen" style={{ background: '#F8FAFC' }}>
            <Sidebar />
            <main className="dashboard-content flex-1 p-6 md:p-8">

                <div className="mb-8">
                    <h1 className="text-xl font-bold text-gray-900">Attendance Records</h1>
                    <p className="text-sm text-gray-500 mt-0.5">View and filter team attendance records</p>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap items-center gap-2 mb-5">
                    <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className={inputClass} />
                    <span className="text-xs text-gray-400 font-medium">to</span>
                    <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className={inputClass} />
                    <select value={status} onChange={e => setStatus(e.target.value)} className={inputClass}>
                        <option value="">All Statuses</option>
                        <option value="complete">Complete</option>
                        <option value="active">Active</option>
                    </select>
                    {(startDate || endDate || status) && (
                        <button
                            onClick={() => { setStartDate(''); setEndDate(''); setStatus('') }}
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
                    ) : records.length === 0 ? (
                        <div className="py-12 text-center text-sm text-gray-400">No attendance records found.</div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-gray-50">
                                        {['Employee', 'Email', 'Date', 'Check In', 'Check Out', 'Hours', 'Status'].map(h => (
                                            <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide">{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {records.map(r => (
                                        <tr key={r.id} className="border-b border-gray-50 last:border-none hover:bg-gray-50/60 transition-colors">
                                            <td className="px-6 py-3.5 font-medium text-gray-900">{r.name}</td>
                                            <td className="px-6 py-3.5 text-gray-400 text-xs">{r.email}</td>
                                            <td className="px-6 py-3.5 text-gray-700">
                                                {new Date(r.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                                            </td>
                                            <td className="px-6 py-3.5 text-gray-600">{r.check_in || '—'}</td>
                                            <td className="px-6 py-3.5 text-gray-600">{r.check_out || '—'}</td>
                                            <td className="px-6 py-3.5 font-semibold" style={{ color: '#C8102E' }}>
                                                {r.total_hours ? `${r.total_hours}h` : '—'}
                                            </td>
                                            <td className="px-6 py-3.5">
                                                <span className={`badge ${r.check_out ? 'badge-completed' : 'badge-in_progress'}`}>
                                                    {r.check_out ? 'Complete' : 'Active'}
                                                </span>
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
