// ─────────────────────────────────────────────────────────────────────────────
//  Employee — Profile
// ─────────────────────────────────────────────────────────────────────────────
import { useEffect, useState } from 'react'
import { Mail, Shield, Save, User, Phone, Calendar } from 'lucide-react'
import Sidebar from '../../components/Sidebar'
import { usersApi } from '../../services/api'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'

export default function EmployeeProfile() {
    const { user } = useAuth()
    const [form, setForm] = useState({ name: '', phone: '' })
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)

    useEffect(() => {
        usersApi.getById(user.id).then(({ data }) => {
            setProfile(data.user)
            setForm({ name: data.user.name, phone: data.user.phone || '' })
        }).finally(() => setLoading(false))
    }, [user.id])

    async function handleSave(e) {
        e.preventDefault()
        setSaving(true)
        try {
            await usersApi.update(user.id, form)
            toast.success('Profile updated!')
        } catch {
            toast.error('Failed to update profile.')
        } finally { setSaving(false) }
    }

    return (
        <div className="flex min-h-screen" style={{ background: '#F8FAFC' }}>
            <Sidebar />
            <main className="dashboard-content flex-1 p-6 md:p-8">

                <div className="mb-8">
                    <h1 className="text-xl font-bold text-gray-900">Profile</h1>
                    <p className="text-sm text-gray-500 mt-0.5">Manage your account information</p>
                </div>

                {loading ? (
                    <div className="flex items-center justify-center py-24">
                        <div className="w-6 h-6 border-2 rounded-full animate-spin" style={{ borderColor: '#E5E7EB', borderTopColor: '#C8102E' }} />
                    </div>
                ) : (
                    <div className="max-w-lg flex flex-col gap-5">

                        {/* Avatar card */}
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex items-center gap-4">
                            <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 text-white text-xl font-bold"
                                style={{ background: '#C8102E' }}>
                                {profile?.name?.[0]?.toUpperCase()}
                            </div>
                            <div>
                                <h2 className="text-base font-bold text-gray-900">{profile?.name}</h2>
                                <div className="flex items-center gap-1.5 mt-1">
                                    <Shield size={11} style={{ color: '#C8102E' }} />
                                    <span className="text-xs text-gray-500 capitalize font-medium">{profile?.role}</span>
                                </div>
                            </div>
                        </div>

                        {/* Account info */}
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Account Info</h3>
                            <div className="flex flex-col gap-3">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center shrink-0">
                                        <Mail size={14} className="text-gray-400" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-gray-400 uppercase tracking-wide">Email</p>
                                        <p className="text-sm font-medium text-gray-900">{profile?.email}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center shrink-0">
                                        <Calendar size={14} className="text-gray-400" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-gray-400 uppercase tracking-wide">Member Since</p>
                                        <p className="text-sm font-medium text-gray-900">
                                            {new Date(profile?.created_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'long' })}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Edit form */}
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Edit Profile</h3>
                            <form onSubmit={handleSave} className="flex flex-col gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-1.5 flex items-center gap-1.5">
                                        <User size={12} /> Full Name
                                    </label>
                                    <input
                                        required
                                        value={form.name}
                                        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 bg-gray-50 focus:outline-none focus:border-gray-300 transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-1.5 flex items-center gap-1.5">
                                        <Phone size={12} /> Phone
                                    </label>
                                    <input
                                        value={form.phone}
                                        onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                                        placeholder="+91 XXXXX XXXXX"
                                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 bg-gray-50 focus:outline-none focus:border-gray-300 transition-colors"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white disabled:opacity-60 hover:opacity-90 transition-opacity self-start"
                                    style={{ background: '#C8102E' }}
                                >
                                    <Save size={14} /> {saving ? 'Saving…' : 'Save Changes'}
                                </button>
                            </form>
                        </div>
                    </div>
                )}
            </main>
        </div>
    )
}
