// ─────────────────────────────────────────────────────────────────────────────
//  Login Page — premium split-panel design
// ─────────────────────────────────────────────────────────────────────────────
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, ArrowRight, ArrowLeft, Mail, Lock } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { FormInput, FormError } from '../components/forms'
import toast from 'react-hot-toast'

export default function Login() {
    const [form, setForm] = useState({ email: '', password: '' })
    const [showPass, setShowPass] = useState(false)
    const [errors, setErrors] = useState({ email: '', password: '' })
    const [touched, setTouched] = useState({ email: false, password: false })
    const { login, loading } = useAuth()
    const navigate = useNavigate()

    // Email validation
    const validateEmail = (email) => {
        if (!email) return 'Email is required.'
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Enter a valid email.'
        return ''
    }

    // Password validation
    const validatePassword = (password) => {
        if (!password) return 'Password is required.'
        if (password.length < 6) return 'Password must be at least 6 characters.'
        return ''
    }

    // Handle field validation
    const handleBlur = (field) => {
        setTouched(prev => ({ ...prev, [field]: true }))
        if (field === 'email') {
            setErrors(prev => ({ ...prev, email: validateEmail(form.email) }))
        } else if (field === 'password') {
            setErrors(prev => ({ ...prev, password: validatePassword(form.password) }))
        }
    }

    // Handle form submission
    async function handleSubmit(e) {
        e.preventDefault()
        setTouched({ email: true, password: true })
        
        // Validate before submit
        const emailErr = validateEmail(form.email)
        const passErr = validatePassword(form.password)
        
        if (emailErr || passErr) {
            setErrors({ email: emailErr, password: passErr })
            return
        }

        try {
            const user = await login(form.email, form.password)
            toast.success(`Welcome, ${user.name}!`)
            navigate(user.role === 'employee' ? '/dashboard/employee' : '/dashboard/executive')
        } catch (err) {
            const errMsg = err?.response?.data?.message || 'Invalid credentials.'
            setErrors(prev => ({ ...prev, password: errMsg }))
            toast.error(errMsg)
        }
    }

    return (
        <div className="min-h-screen flex" style={{ background: '#F4F4F8' }}>

            {/* ── Left brand panel ── */}
            <div className="hidden lg:flex lg:w-[45%] flex-col relative overflow-hidden"
                style={{ background: 'linear-gradient(150deg,#090909 0%,#1A060A 55%,#C8102E 100%)' }}>

                {/* Grid */}
                <div className="absolute inset-0 opacity-[0.04]"
                    style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)', backgroundSize: '48px 48px' }} />

                {/* SVG logo */}
                <div className="absolute bottom-0 right-0 opacity-[0.07] pointer-events-none">
                    <svg viewBox="0 0 400 360" width="400" height="360">
                        <polygon points="200,20 380,340 20,340" fill="white" />
                        <line x1="50" y1="318" x2="350" y2="318" stroke="white" strokeWidth="8" />
                        <line x1="80" y1="270" x2="320" y2="270" stroke="white" strokeWidth="8" />
                        <line x1="110" y1="222" x2="290" y2="222" stroke="white" strokeWidth="8" />
                        <rect x="182" y="120" width="38" height="220" fill="white" />
                        <circle cx="201" cy="96" r="28" fill="white" />
                    </svg>
                </div>

                <div className="relative z-10 flex flex-col justify-between h-full p-12">
                    {/* Top: brand */}
                    <div>
                        <Link to="/" className="inline-flex items-center gap-2.5 mb-16">
                            <div className="w-9 h-9 rounded-lg gradient-red flex items-center justify-center">
                                <span className="text-white font-black">A</span>
                            </div>
                            <span className="text-white font-black text-base">APSCO <span className="font-light opacity-50">INDUSTRIES</span></span>
                        </Link>

                        <h2 className="text-5xl font-black text-white mb-3" style={{ letterSpacing: '-0.04em', lineHeight: 0.95 }}>
                            Welcome<br />Back.
                        </h2>
                        <p className="text-white/45 text-sm leading-relaxed mt-4 max-w-xs">
                            Sign in to access your dashboard — mark attendance, view tasks, and stay updated.
                        </p>
                    </div>

                    {/* Bottom: stats */}
                    <div className="grid grid-cols-3 gap-4">
                        {[['30+', 'Years'], ['500+', 'Projects'], ['50+', 'Engineers']].map(([v, l]) => (
                            <div key={l} className="card-glass rounded-2xl p-4 text-center">
                                <div className="text-2xl font-black text-white mb-0.5">{v}</div>
                                <div className="text-xs text-white/40 font-medium">{l}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Right form panel ── */}
            <div className="flex-1 flex flex-col items-center justify-center px-5 py-16">
                <div className="w-full max-w-sm anim-fade-up">
                    <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-gray-600 transition-colors mb-10">
                        <ArrowLeft size={13} /> Back to Home
                    </Link>

                    <h1 className="text-2xl font-black mb-1" style={{ color: 'var(--charcoal)', letterSpacing: '-0.03em' }}>Sign in</h1>
                    <p className="text-sm mb-8" style={{ color: 'var(--gray-500)' }}>Enter your APSCO credentials to continue.</p>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        {/* Server/General Errors */}
                        {errors.password && !validatePassword(form.password) && errors.password !== validatePassword('') && (
                            <FormError message={errors.password} type="server" />
                        )}

                        {/* Email Input */}
                        <FormInput
                            label="Email"
                            type="email"
                            placeholder="you@apscoindustries.com"
                            value={form.email}
                            onChange={(e) => {
                                setForm(f => ({ ...f, email: e.target.value }))
                                if (touched.email) setErrors(prev => ({ ...prev, email: validateEmail(e.target.value) }))
                            }}
                            onBlur={() => handleBlur('email')}
                            error={touched.email ? errors.email : ''}
                            icon={<Mail size={16} />}
                            autoComplete="email"
                            required
                        />

                        {/* Password Input with Show/Hide */}
                        <div>
                            <FormInput
                                label="Password"
                                type={showPass ? 'text' : 'password'}
                                placeholder="••••••••"
                                value={form.password}
                                onChange={(e) => {
                                    setForm(f => ({ ...f, password: e.target.value }))
                                    if (touched.password) setErrors(prev => ({ ...prev, password: validatePassword(e.target.value) }))
                                }}
                                onBlur={() => handleBlur('password')}
                                error={touched.password ? errors.password : ''}
                                icon={<Lock size={16} />}
                                autoComplete="current-password"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPass(!showPass)}
                                className="absolute right-12 top-[102px] text-gray-400 hover:text-gray-600 transition-colors p-2"
                                aria-label={showPass ? 'Hide password' : 'Show password'}
                            >
                                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary mt-1 justify-center"
                            style={{ padding: '13px', fontSize: '14px', borderRadius: '10px' }}
                        >
                            {loading ? 'Signing in…' : <> Sign In <ArrowRight size={15} /></>}
                        </button>
                    </form>

                    {/* Demo creds hint */}
                    <div className="mt-6 p-4 rounded-xl text-xs" style={{ background: 'rgba(200,16,46,0.06)', border: '1px solid rgba(200,16,46,0.12)' }}>
                        <p className="font-bold mb-2" style={{ color: 'var(--primary)' }}>Demo Accounts</p>
                        <div className="space-y-1" style={{ color: 'var(--gray-500)' }}>
                            <p><strong>Executive:</strong> manager@apscoindustries.com / Executive@123</p>
                            <p><strong>Employee:</strong> rahul.sharma@apscoindustries.com / Employee@123</p>
                        </div>
                    </div>

                    <p className="text-center text-xs mt-5" style={{ color: 'var(--gray-500)' }}>
                        Don't have an account?{' '}
                        <Link to="/signup" className="font-bold hover:underline" style={{ color: 'var(--primary)' }}>Create one</Link>
                    </p>
                </div>
            </div>
        </div>
    )
}
