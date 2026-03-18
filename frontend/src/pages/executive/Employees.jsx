// ─────────────────────────────────────────────────────────────────────────────
//  Executive — Employees
// ─────────────────────────────────────────────────────────────────────────────
import { useEffect, useState } from 'react'
import { Search, Users } from 'lucide-react'
import Sidebar from '../../components/Sidebar'
import { usersApi } from '../../services/api'

export default function ExecutiveEmployees() {
    const [users, setUsers] = useState([])
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        usersApi.getAll().then(({ data }) => setUsers(data.users)).finally(() => setLoading(false))
    }, [])

    const filtered = users.filter(u =>
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase()) ||
        u.role.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div className="flex min-h-screen" style={{ background: '#F8FAFC' }}>
            <Sidebar />
            <main className="dashboard-content flex-1 p-6 md:p-8">

                <div className="mb-8 flex items-start justify-between gap-4">
                    <div>
                        <h1 className="text-xl font-bold text-gray-900">Employees</h1>
                        <p className="text-sm text-gray-500 mt-0.5">Manage your team members</p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-400 shrink-0 bg-white border border-gray-100 rounded-xl px-3 py-2">
                        <Users size={14} />
                        <span className="font-medium">{users.length}</span>
                    </div>
                </div>

                {/* Search */}
                <div className="relative mb-5 max-w-sm">
                    <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Search name, email or role…"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-300 shadow-sm transition-colors"
                    />
                </div>

                {/* Table */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    {loading ? (
                        <div className="flex items-center justify-center py-24">
                            <div className="w-6 h-6 border-2 rounded-full animate-spin" style={{ borderColor: '#E5E7EB', borderTopColor: '#C8102E' }} />
                        </div>
                    ) : filtered.length === 0 ? (
                        <div className="py-12 text-center text-sm text-gray-400">No employees found.</div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-gray-50">
                                        {['Name', 'Email', 'Phone', 'Role', 'Joined'].map(h => (
                                            <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide">{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {filtered.map(u => (
                                        <tr key={u.id} className="border-b border-gray-50 last:border-none hover:bg-gray-50/60 transition-colors">
                                            <td className="px-6 py-3.5">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                                                        style={{ background: '#C8102E' }}>
                                                        {u.name[0].toUpperCase()}
                                                    </div>
                                                    <span className="font-medium text-gray-900">{u.name}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-3.5 text-gray-500">{u.email}</td>
                                            <td className="px-6 py-3.5 text-gray-500">{u.phone || '—'}</td>
                                            <td className="px-6 py-3.5">
                                                <span className={`badge badge-${u.role}`}>{u.role}</span>
                                            </td>
                                            <td className="px-6 py-3.5 text-gray-400 text-xs">
                                                {new Date(u.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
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
