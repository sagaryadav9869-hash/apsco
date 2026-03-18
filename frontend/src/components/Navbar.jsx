// ─────────────────────────────────────────────────────────────────────────────
//  Navbar — premium sticky with blur backdrop
// ─────────────────────────────────────────────────────────────────────────────
import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Menu, X, LogIn, ChevronRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const NAV_LINKS = [
    { label: 'About', href: '/#about' },
    { label: 'Services', href: '/#services' },
    { label: 'Why Us', href: '/#why-us' },
    { label: 'Contact', href: '/#contact' },
]

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)
    const { user, logout } = useAuth()
    const navigate = useNavigate()

    useEffect(() => {
        const fn = () => setScrolled(window.scrollY > 24)
        window.addEventListener('scroll', fn)
        return () => window.removeEventListener('scroll', fn)
    }, [])

    function handleDashboard() {
        navigate(user?.role === 'employee' ? '/dashboard/employee' : '/dashboard/executive')
    }

    return (
        <nav
            className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
            style={{
                background: scrolled ? 'rgba(10,10,10,0.85)' : 'transparent',
                backdropFilter: scrolled ? 'blur(20px) saturate(1.5)' : 'none',
                borderBottom: scrolled ? '1px solid rgba(255,255,255,0.08)' : 'none',
            }}
        >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 md:h-18">

                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2.5 group">
                        <div className="w-8 h-8 rounded-lg gradient-red flex items-center justify-center shadow-md">
                            <span className="text-white font-black text-sm tracking-tight">A</span>
                        </div>
                        <span className="text-white font-black text-base tracking-tight">
                            APSCO <span className="font-light opacity-60">INDUSTRIES</span>
                        </span>
                    </Link>

                    {/* Desktop nav links */}
                    <div className="hidden md:flex items-center gap-1">
                        {NAV_LINKS.map(({ label, href }) => (
                            <a key={label} href={href}
                                className="px-4 py-2 text-sm font-medium text-white/60 hover:text-white rounded-lg hover:bg-white/08 transition-all"
                                style={{ transition: 'all 0.18s' }}>
                                {label}
                            </a>
                        ))}
                    </div>

                    {/* Desktop CTAs */}
                    <div className="hidden md:flex items-center gap-2">
                        {user ? (
                            <>
                                <button onClick={handleDashboard} className="btn-ghost-white" style={{ padding: '8px 18px', fontSize: '13px', borderRadius: '8px' }}>
                                    Dashboard
                                </button>
                                <button onClick={logout} className="btn-primary" style={{ padding: '8px 18px', fontSize: '13px', borderRadius: '8px' }}>
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="btn-ghost-white" style={{ padding: '8px 18px', fontSize: '13px', borderRadius: '8px' }}>
                                    <LogIn size={13} /> Login
                                </Link>
                                <a href="#contact" className="btn-primary" style={{ padding: '8px 18px', fontSize: '13px', borderRadius: '8px' }}>
                                    Get a Quote <ChevronRight size={13} />
                                </a>
                            </>
                        )}
                    </div>

                    {/* Mobile toggle */}
                    <button className="md:hidden p-2 text-white/70 hover:text-white transition-colors"
                        onClick={() => setMobileOpen(!mobileOpen)}>
                        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>

            {/* Mobile dropdown */}
            {mobileOpen && (
                <div className="md:hidden anim-fade-in"
                    style={{ background: 'rgba(10,10,10,0.96)', backdropFilter: 'blur(24px)', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                    <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-1">
                        {NAV_LINKS.map(({ label, href }) => (
                            <a key={label} href={href}
                                className="px-4 py-3 text-sm font-medium text-white/70 hover:text-white rounded-lg hover:bg-white/07 transition-all"
                                onClick={() => setMobileOpen(false)}>
                                {label}
                            </a>
                        ))}
                        <div className="border-t border-white/08 pt-3 mt-2 flex flex-col gap-2">
                            {user ? (
                                <>
                                    <button onClick={() => { handleDashboard(); setMobileOpen(false) }}
                                        className="btn-ghost-white w-full" style={{ borderRadius: '8px', fontSize: '13px' }}>Dashboard</button>
                                    <button onClick={() => { logout(); setMobileOpen(false) }}
                                        className="btn-primary w-full" style={{ borderRadius: '8px', fontSize: '13px' }}>Logout</button>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" className="btn-ghost-white w-full" style={{ borderRadius: '8px', fontSize: '13px' }}
                                        onClick={() => setMobileOpen(false)}>
                                        <LogIn size={13} /> Login
                                    </Link>
                                    <a href="#contact" className="btn-primary w-full" style={{ borderRadius: '8px', fontSize: '13px' }}
                                        onClick={() => setMobileOpen(false)}>
                                        Get a Quote <ChevronRight size={13} />
                                    </a>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </nav>
    )
}
