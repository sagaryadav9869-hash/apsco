// ─────────────────────────────────────────────────────────────────────────────
//  Signup Page
// ─────────────────────────────────────────────────────────────────────────────
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, UserPlus, ArrowLeft, User, Mail, Phone, Lock } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { FormInput, FormSelect, FormError } from '../components/forms'
import toast from 'react-hot-toast'

export default function Signup() {
    const [form, setForm] = useState({
        name: '', email: '', phone: '', role: 'employee', password: '', confirmPassword: ''
    })
    const [showPass, setShowPass] = useState(false)
    const [showConfirm, setShowConfirm] = useState(false)
    const [errors, setErrors] = useState({
        name: '', email: '', phone: '', password: '', confirmPassword: '', role: ''
    })
    const [touched, setTouched] = useState({
        name: false, email: false, phone: false, password: false, confirmPassword: false
    })
    const { register, loading } = useAuth()
    const navigate = useNavigate()

    // Validation functions
    const validateName = (name) => {
        if (!name) return 'Full name is required.'
        if (name.length < 2) return 'Name must be at least 2 characters.'
        return ''
    }

    const validateEmail = (email) => {
        if (!email) return 'Email is required.'
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Enter a valid email.'
        return ''
    }

    const validatePhone = (phone) => {
        if (phone && !/^\+?[\d\s\-()]{10,}$/.test(phone)) return 'Enter a valid phone number.'
        return ''
    }

    const validatePassword = (password) => {
        if (!password) return 'Password is required.'
        if (password.length < 8) return 'Password must be at least 8 characters.'
        return ''
    }

    const validateConfirmPassword = (confirmPassword) => {
        if (!confirmPassword) return 'Please confirm your password.'
        if (confirmPassword !== form.password) return 'Passwords do not match.'
        return ''
    }

    // Handle field blur
    const handleBlur = (field) => {
        setTouched(prev => ({ ...prev, [field]: true }))
        let error = ''
        
        if (field === 'name') error = validateName(form.name)
        else if (field === 'email') error = validateEmail(form.email)
        else if (field === 'phone') error = validatePhone(form.phone)
        else if (field === 'password') error = validatePassword(form.password)
        else if (field === 'confirmPassword') error = validateConfirmPassword(form.confirmPassword)
        
        setErrors(prev => ({ ...prev, [field]: error }))
    }

    // Handle form submission
    async function handleSubmit(e) {
        e.preventDefault()
        
        // Mark all fields as touched
        setTouched({
            name: true, email: true, phone: true, password: true, confirmPassword: true
        })

        // Validate all fields
        const nameErr = validateName(form.name)
        const emailErr = validateEmail(form.email)
        const phoneErr = validatePhone(form.phone)
        const passErr = validatePassword(form.password)
        const confirmErr = validateConfirmPassword(form.confirmPassword)

        if (nameErr || emailErr || phoneErr || passErr || confirmErr) {
            setErrors({
                name: nameErr, email: emailErr, phone: phoneErr, password: passErr, confirmPassword: confirmErr, role: ''
            })
            return
        }

        try {
            const user = await register({
                name: form.name, email: form.email, phone: form.phone, role: form.role, password: form.password
            })
            toast.success(`Welcome to APSCO, ${user.name}!`)
            if (user.role === 'employee') navigate('/dashboard/employee')
            else navigate('/dashboard/executive')
        } catch (err) {
            const errMsg = err?.response?.data?.message || 'Signup failed. Please try again.'
            setErrors(prev => ({ ...prev, email: errMsg }))
            toast.error(errMsg)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-12" style={{ background: '#F5F5F7' }}>
            <div className="w-full max-w-lg">
                <Link to="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-red-600 transition-colors mb-8">
                    <ArrowLeft size={14} /> Back to Home
                </Link>

                <div className="card p-8">
                    {/* Header */}
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 rounded-xl gradient-red flex items-center justify-center">
                            <span className="text-white font-black text-xl">A</span>
                        </div>
                        <div>
                            <h1 className="text-2xl font-black" style={{ color: 'var(--charcoal)' }}>Create Account</h1>
                            <p className="text-xs text-gray-500">APSCO Industries Employee Portal</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Errors Alert */}
                        {(errors.email && !validateEmail(form.email)) && (
                            <FormError message={errors.email} type="server" />
                        )}

                        {/* Full Name Input */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <FormInput
                                label="Full Name"
                                placeholder="Your full name"
                                value={form.name}
                                onChange={(e) => {
                                    setForm(f => ({ ...f, name: e.target.value }))
                                    if (touched.name) setErrors(prev => ({ ...prev, name: validateName(e.target.value) }))
                                }}
                                onBlur={() => handleBlur('name')}
                                error={touched.name ? errors.name : ''}
                                icon={<User size={16} />}
                                required
                            />

                            {/* Phone Input */}
                            <FormInput
                                label="Phone"
                                placeholder="+91 XXXXX XXXXX"
                                value={form.phone}
                                onChange={(e) => {
                                    setForm(f => ({ ...f, phone: e.target.value }))
                                    if (touched.phone) setErrors(prev => ({ ...prev, phone: validatePhone(e.target.value) }))
                                }}
                                onBlur={() => handleBlur('phone')}
                                error={touched.phone ? errors.phone : ''}
                                icon={<Phone size={16} />}
                            />
                        </div>

                        {/* Email Input */}
                        <FormInput
                            label="Email"
                            type="email"
                            placeholder="your@email.com"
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

                        {/* Role Select */}
                        <FormSelect
                            label="Role"
                            value={form.role}
                            onChange={(e) => setForm(f => ({ ...f, role: e.target.value }))}
                            options={[
                                { value: 'employee', label: 'Employee' },
                                { value: 'executive', label: 'Executive' }
                            ]}
                            required
                        />

                        {/* Password Inputs */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <FormInput
                                    label="Password"
                                    type={showPass ? 'text' : 'password'}
                                    placeholder="Min 8 characters"
                                    value={form.password}
                                    onChange={(e) => {
                                        setForm(f => ({ ...f, password: e.target.value }))
                                        if (touched.password) setErrors(prev => ({ ...prev, password: validatePassword(e.target.value) }))
                                        if (touched.confirmPassword && form.confirmPassword) {
                                            setErrors(prev => ({ ...prev, confirmPassword: validateConfirmPassword(form.confirmPassword) }))
                                        }
                                    }}
                                    onBlur={() => handleBlur('password')}
                                    error={touched.password ? errors.password : ''}
                                    icon={<Lock size={16} />}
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

                            <div>
                                <FormInput
                                    label="Confirm Password"
                                    type={showConfirm ? 'text' : 'password'}
                                    placeholder="Repeat password"
                                    value={form.confirmPassword}
                                    onChange={(e) => {
                                        setForm(f => ({ ...f, confirmPassword: e.target.value }))
                                        if (touched.confirmPassword) setErrors(prev => ({ ...prev, confirmPassword: validateConfirmPassword(e.target.value) }))
                                    }}
                                    onBlur={() => handleBlur('confirmPassword')}
                                    error={touched.confirmPassword ? errors.confirmPassword : ''}
                                    icon={<Lock size={16} />}
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirm(!showConfirm)}
                                    className="absolute right-12 top-[102px] text-gray-400 hover:text-gray-600 transition-colors p-2"
                                    aria-label={showConfirm ? 'Hide password' : 'Show password'}
                                >
                                    {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary w-full justify-center mt-3"
                        >
                            {loading ? 'Creating account...' : <><UserPlus size={16} /> Create Account</>}
                        </button>
                    </form>

                    <p className="text-center text-sm text-gray-500 mt-5">
                        Already have an account?{' '}
                        <Link to="/login" className="font-semibold hover:underline" style={{ color: 'var(--primary)' }}>
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}
