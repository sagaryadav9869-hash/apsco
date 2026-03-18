// ─────────────────────────────────────────────────────────────────────────────
//  Employee — Attendance
// ─────────────────────────────────────────────────────────────────────────────
import { useEffect, useState } from 'react'
import { Clock, LogIn, LogOut, CheckCircle } from 'lucide-react'
import Sidebar from '../../components/Sidebar'
import { attendanceApi } from '../../services/api'
import toast from 'react-hot-toast'

export default function EmployeeAttendance() {
    const [records, setRecords] = useState([])
    const [today, setToday] = useState(null)
    const [loading, setLoading] = useState(true)
    const [actioning, setActioning] = useState(false)

    async function load() {
        try {
            const [a, t] = await Promise.all([attendanceApi.getAll(), attendanceApi.getToday()])
            setRecords(a.data.attendance)
            setToday(t.data.record)
        } finally { setLoading(false) }
    }

    useEffect(() => { load() }, [])

    async function handleCheckIn() {
        setActioning(true)
        try {
            await attendanceApi.checkIn()
            toast.success('Checked in successfully!')
            await load()
        } catch (err) {
            toast.error(err?.response?.data?.message || 'Failed to check in.')
        } finally { setActioning(false) }
    }

    async function handleCheckOut() {
        setActioning(true)
        try {
            await attendanceApi.checkOut()
            toast.success('Checked out successfully!')
            await load()
        } catch (err) {
            toast.error(err?.response?.data?.message || 'Failed to check out.')
        } finally { setActioning(false) }
    }

    return (
        <div className="flex min-h-screen" style={{ background: '#F8FAFC' }}>
            <Sidebar />
            <main className="dashboard-content flex-1 p-6 md:p-8">

                <div className="mb-8">
                    <h1 className="text-xl font-bold text-gray-900">Attendance</h1>
                    <p className="text-sm text-gray-500 mt-0.5">Track your daily check-in and check-out</p>
                </div>

                {loading ? (
                    <div className="flex items-center justify-center py-24">
                        <div className="w-6 h-6 border-2 rounded-full animate-spin" style={{ borderColor: '#E5E7EB', borderTopColor: '#C8102E' }} />
                    </div>
                ) : (
                    <>
                        {/* Today card */}
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
                            <h2 className="text-sm font-semibold text-gray-900 mb-4">Today's Status</h2>
                            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                                {today ? (
                                    <div className="flex-1 flex items-center gap-4 bg-gray-50 rounded-xl p-4">
                                        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                                            style={{ background: today.check_out ? '#ECFDF5' : '#FEF2F2' }}>
                                            <Clock size={18} style={{ color: today.check_out ? '#059669' : '#C8102E' }} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">
                                                In: <span className="font-bold">{today.check_in}</span>
                                                {today.check_out && <> · Out: <span className="font-bold">{today.check_out}</span></>}
                                            </p>
                                            {today.check_out
                                                ? <p className="text-xs text-gray-500 mt-0.5">Total: <span className="font-semibold" style={{ color: '#C8102E' }}>{today.total_hours}h</span></p>
                                                : <p className="text-xs text-gray-500 mt-0.5">Session active</p>
                                            }
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex-1 flex items-center gap-3 bg-gray-50 rounded-xl p-4">
                                        <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center shrink-0">
                                            <Clock size={18} className="text-gray-400" />
                                        </div>
                                        <p className="text-sm text-gray-500">No attendance recorded for today.</p>
                                    </div>
                                )}

                                <div className="flex gap-3 shrink-0">
                                    {!today && (
                                        <button onClick={handleCheckIn} disabled={actioning}
                                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white disabled:opacity-60 hover:opacity-90 transition-opacity"
                                            style={{ background: '#C8102E' }}>
                                            <LogIn size={15} /> {actioning ? 'Checking in…' : 'Check In'}
                                        </button>
                                    )}
                                    {today && !today.check_out && (
                                        <button onClick={handleCheckOut} disabled={actioning}
                                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold disabled:opacity-60 hover:opacity-90 transition-opacity"
                                            style={{ color: '#C8102E', border: '1.5px solid #C8102E' }}>
                                            <LogOut size={15} /> {actioning ? 'Checking out…' : 'Check Out'}
                                        </button>
                                    )}
                                    {today?.check_out && (
                                        <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-emerald-700 bg-emerald-50">
                                            <CheckCircle size={15} /> Day Complete
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* History */}
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                            <div className="px-6 py-4 border-b border-gray-50">
                                <h2 className="text-sm font-semibold text-gray-900">Attendance History</h2>
                            </div>
                            {records.length === 0 ? (
                                <div className="py-12 text-center text-sm text-gray-400">No attendance records found.</div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="border-b border-gray-50">
                                                {['Date', 'Check In', 'Check Out', 'Hours', 'Status'].map(h => (
                                                    <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide">{h}</th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {records.map(r => (
                                                <tr key={r.id} className="border-b border-gray-50 last:border-none hover:bg-gray-50/60 transition-colors">
                                                    <td className="px-6 py-3.5 font-medium text-gray-900">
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
                    </>
                )}
            </main>
        </div>
    )
}
