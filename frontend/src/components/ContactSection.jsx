// ─────────────────────────────────────────────────────────────────────────────
//  Contact Section — Form stores to DB
// ─────────────────────────────────────────────────────────────────────────────
import { useState } from 'react'
import { Send, MapPin, Mail, Phone, CheckCircle, User } from 'lucide-react'
import { FormInput, FormTextarea, FormError } from './forms'
import { contactApi } from '../services/api'
import toast from 'react-hot-toast'

const initialForm = { name: '', email: '', phone: '', company_name: '', message: '' }

export default function ContactSection() {
    const [form, setForm] = useState(initialForm)
    const [errors, setErrors] = useState({ name: '', email: '', phone: '', company_name: '', message: '' })
    const [touched, setTouched] = useState({ name: false, email: false, phone: false, company_name: false, message: false })
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)

    // Validation functions
    const validateName = (name) => {
        if (!name) return 'Name is required.'
        if (name.length < 2) return 'Name must be at least 2 characters.'
        return ''
    }

    const validateEmail = (email) => {
        if (!email) return 'Email is required.'
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Enter a valid email.'
        return ''
    }

    const validateMessage = (message) => {
        if (!message) return 'Message is required.'
        if (message.length < 10) return 'Message must be at least 10 characters.'
        return ''
    }

    const validatePhone = (phone) => {
        if (phone && !/^\+?[\d\s\-()]{10,}$/.test(phone)) return 'Enter a valid phone number.'
        return ''
    }

    // Handle input change
    function handleChange(field, value) {
        setForm(f => ({ ...f, [field]: value }))
        if (touched[field]) {
            let error = ''
            if (field === 'name') error = validateName(value)
            else if (field === 'email') error = validateEmail(value)
            else if (field === 'message') error = validateMessage(value)
            else if (field === 'phone') error = validatePhone(value)
            setErrors(prev => ({ ...prev, [field]: error }))
        }
    }

    // Handle blur
    const handleBlur = (field) => {
        setTouched(prev => ({ ...prev, [field]: true }))
        let error = ''
        if (field === 'name') error = validateName(form.name)
        else if (field === 'email') error = validateEmail(form.email)
        else if (field === 'message') error = validateMessage(form.message)
        else if (field === 'phone') error = validatePhone(form.phone)
        setErrors(prev => ({ ...prev, [field]: error }))
    }

    async function handleSubmit(e) {
        e.preventDefault()
        
        // Mark all fields as touched
        setTouched({
            name: true, email: true, phone: true, company_name: true, message: true
        })

        // Validate all required fields
        const nameErr = validateName(form.name)
        const emailErr = validateEmail(form.email)
        const messageErr = validateMessage(form.message)
        const phoneErr = validatePhone(form.phone)

        if (nameErr || emailErr || messageErr || phoneErr) {
            setErrors({
                name: nameErr,
                email: emailErr,
                phone: phoneErr,
                company_name: '',
                message: messageErr
            })
            return
        }

        setLoading(true)
        try {
            await contactApi.submit(form)
            setSuccess(true)
            setForm(initialForm)
            toast.success('Message sent! We will get back to you soon.')
        } catch (err) {
            const errMsg = err?.response?.data?.message || 'Failed to send message. Please try again.'
            setErrors(prev => ({ ...prev, email: errMsg }))
            toast.error(errMsg)
        } finally {
            setLoading(false)
        }
    }

    return (
        <section id="contact" className="py-20 md:py-28" style={{ background: 'var(--color-off-white)' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-14">
                    <span className="section-label">Get In Touch</span>
                    <h2 className="section-heading mb-4">
                        Contact <span style={{ color: 'var(--primary)' }}>APSCO Industries</span>
                    </h2>
                    <p className="section-subheading mx-auto">
                        Have a project requirement or need a quotation? Fill the form and our team will respond within 24 hours.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                    {/* Contact Info */}
                    <div className="lg:col-span-2 space-y-4">
                        {[
                            {
                                icon: MapPin,
                                title: 'Our Office',
                                lines: [
                                    '21-A, 1st Floor, A Wing, Sita Estate',
                                    'Near Bharat Petroleum Mono Rail Station',
                                    'Aziz Baug, Chembur, Mumbai - 400074',
                                ],
                            },
                            {
                                icon: Mail,
                                title: 'Email',
                                lines: ['apscoindustries@yahoo.com'],
                            },
                            {
                                icon: Phone,
                                title: 'Phone',
                                lines: ['Premchand Yadav: +91 98204 73583', 'Ravikant Singh: +91 98673 72509'],
                            },
                        ].map(({ icon: Icon, title, lines }) => (
                            <div key={title} className="card p-6 flex items-start gap-4">
                                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                                    style={{ background: 'rgba(200,16,46,0.1)' }}>
                                    <Icon size={18} style={{ color: 'var(--primary)' }} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-sm mb-1" style={{ color: 'var(--charcoal)' }}>{title}</h4>
                                    {lines.map(l => (
                                        <p key={l} className="text-sm text-gray-500">{l}</p>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Form */}
                    <div className="lg:col-span-3 card p-8">
                        {success ? (
                            <div className="flex flex-col items-center justify-center h-full py-10 text-center">
                                <CheckCircle size={56} style={{ color: 'var(--primary)' }} className="mb-4" />
                                <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                                <p className="text-gray-500 mb-6">Thank you for reaching out. Our team will contact you within 24 hours.</p>
                                <button onClick={() => setSuccess(false)} className="btn-primary">Send Another Message</button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                {/* Error Alert */}
                                {errors.email && errors.email !== validateEmail('') && (
                                    <FormError message={errors.email} type="server" />
                                )}

                                {/* Name and Email */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <FormInput
                                        label="Full Name"
                                        placeholder="Your name"
                                        value={form.name}
                                        onChange={(e) => handleChange('name', e.target.value)}
                                        onBlur={() => handleBlur('name')}
                                        error={touched.name ? errors.name : ''}
                                        icon={<User size={16} />}
                                        required
                                    />

                                    <FormInput
                                        label="Email"
                                        type="email"
                                        placeholder="your@email.com"
                                        value={form.email}
                                        onChange={(e) => handleChange('email', e.target.value)}
                                        onBlur={() => handleBlur('email')}
                                        error={touched.email ? errors.email : ''}
                                        icon={<Mail size={16} />}
                                        required
                                    />
                                </div>

                                {/* Phone and Company */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <FormInput
                                        label="Phone"
                                        placeholder="+91 XXXXX XXXXX"
                                        value={form.phone}
                                        onChange={(e) => handleChange('phone', e.target.value)}
                                        onBlur={() => handleBlur('phone')}
                                        error={touched.phone ? errors.phone : ''}
                                        icon={<Phone size={16} />}
                                    />

                                    <FormInput
                                        label="Company Name"
                                        placeholder="Your company"
                                        value={form.company_name}
                                        onChange={(e) => handleChange('company_name', e.target.value)}
                                    />
                                </div>

                                {/* Message */}
                                <FormTextarea
                                    label="Message"
                                    placeholder="Describe your project or inquiry..."
                                    value={form.message}
                                    onChange={(e) => handleChange('message', e.target.value)}
                                    onBlur={() => handleBlur('message')}
                                    error={touched.message ? errors.message : ''}
                                    minRows={5}
                                    maxLength={1000}
                                    required
                                />

                                <button
                                    type="submit"
                                    disabled={loading || Object.values(errors).some(e => e)}
                                    className="btn-primary w-full justify-center"
                                >
                                    {loading ? 'Sending...' : <><Send size={16} /> Send Message</>}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}
