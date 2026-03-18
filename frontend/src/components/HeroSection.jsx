// ─────────────────────────────────────────────────────────────────────────────
//  Hero Section — premium dark industrial, logo-inspired triangle motif
// ─────────────────────────────────────────────────────────────────────────────
import { Link } from 'react-router-dom'
import { ArrowRight, Phone, ChevronDown, Zap } from 'lucide-react'

const stats = [
    { value: '30+', label: 'Years Experience' },
    { value: '500+', label: 'Projects Delivered' },
    { value: '50+', label: 'Expert Engineers' },
]

export default function HeroSection() {
    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
            style={{ background: 'linear-gradient(135deg,#090909 0%,#18060a 48%,#C8102E 100%)' }}
        >
            {/* Grid overlay */}
            <div className="absolute inset-0" style={{
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.03) 1px,transparent 1px)',
                backgroundSize: '60px 60px',
            }} />

            {/* Large faded triangle — logo motif */}
            <svg
                className="absolute right-0 bottom-0 opacity-[0.06] pointer-events-none"
                viewBox="0 0 600 520" width="600" height="520" preserveAspectRatio="xMaxYMax meet"
            >
                <polygon points="300,20 580,500 20,500" fill="white" />
                <line x1="60" y1="470" x2="540" y2="470" stroke="white" strokeWidth="10" />
                <line x1="100" y1="410" x2="500" y2="410" stroke="white" strokeWidth="10" />
                <line x1="140" y1="350" x2="460" y2="350" stroke="white" strokeWidth="10" />
                <rect x="275" y="200" width="55" height="300" fill="white" />
                <circle cx="302" cy="150" r="38" fill="white" />
            </svg>

            {/* Red glow blob */}
            <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(200,16,46,0.25) 0%, transparent 70%)', filter: 'blur(60px)' }} />

            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24 text-center">

                {/* Pill badge */}
                <div className="inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 mb-10 anim-fade-in"
                    style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', backdropFilter: 'blur(12px)' }}>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" style={{ boxShadow: '0 0 6px #34d399', animation: 'pulse 2s infinite' }} />
                    <span className="text-xs font-semibold tracking-widest text-white/70 uppercase" style={{ letterSpacing: '0.12em' }}>Est. 1994 · MSME Registered · Chembur, Mumbai</span>
                </div>

                {/* Main heading */}
                <h1 className="font-black text-white mb-5 anim-fade-up"
                    style={{ fontSize: 'clamp(52px,9vw,108px)', lineHeight: 0.95, letterSpacing: '-0.04em' }}>
                    APSCO
                </h1>
                <h2 className="font-black mb-6 anim-fade-up delay-1"
                    style={{
                        fontSize: 'clamp(22px,4.5vw,52px)', lineHeight: 1, letterSpacing: '-0.03em',
                        background: 'linear-gradient(90deg,#ff4d6a,#C8102E)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
                    }}>
                    INDUSTRIES
                </h2>

                <p className="text-white/55 text-base md:text-lg mb-2 anim-fade-up delay-2" style={{ fontWeight: 500 }}>
                    Engineers & Contractors for
                </p>
                <p className="text-white/85 font-semibold text-lg md:text-2xl max-w-3xl mx-auto mb-12 anim-fade-up delay-2"
                    style={{ lineHeight: 1.5 }}>
                    Mechanical Engineering · Piping Fabrication · Heaters<br className="hidden md:block" />
                    Column Internals · Turnaround Jobs · Refinery Support
                </p>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-16 anim-fade-up delay-3">
                    <a href="#contact" className="btn-primary" style={{ padding: '14px 32px', fontSize: '15px', borderRadius: '10px' }}>
                        Get a Quote <ArrowRight size={17} />
                    </a>
                    <a href="#contact" className="btn-ghost-white" style={{ padding: '14px 32px', fontSize: '15px', borderRadius: '10px' }}>
                        <Phone size={15} /> Contact Us
                    </a>
                    <Link to="/login" className="btn-ghost-white" style={{ padding: '14px 32px', fontSize: '15px', borderRadius: '10px' }}>
                        <Zap size={15} /> Employee Login
                    </Link>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 divide-x divide-white/10 max-w-xl mx-auto anim-fade-up delay-4">
                    {stats.map(s => (
                        <div key={s.value} className="text-center px-6 py-2">
                            <div className="text-3xl md:text-4xl font-black text-white mb-1" style={{ letterSpacing: '-0.03em' }}>{s.value}</div>
                            <div className="text-xs text-white/45 font-semibold tracking-wide uppercase" style={{ letterSpacing: '0.08em' }}>{s.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Scroll cue */}
            <a href="#about"
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/30 hover:text-white/60 transition-colors"
                style={{ animation: 'bounce 2s infinite' }}>
                <span className="text-[10px] tracking-widest uppercase font-semibold" style={{ letterSpacing: '0.15em' }}>Scroll</span>
                <ChevronDown size={18} />
            </a>
        </section>
    )
}
