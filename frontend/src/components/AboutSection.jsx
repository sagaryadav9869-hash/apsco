// ─────────────────────────────────────────────────────────────────────────────
//  About Section
// ─────────────────────────────────────────────────────────────────────────────
import { CheckCircle, Calendar, Award, Shield } from 'lucide-react'

const highlights = [
    { icon: Calendar, text: 'Established 1994 — 30+ years of engineering excellence' },
    { icon: Award, text: 'MSME registered micro enterprise — trusted by major refineries' },
    { icon: Shield, text: 'Quality-first approach on every project, from piping to plant maintenance' },
    { icon: CheckCircle, text: 'Turnaround (TAT) specialists — minimal downtime, maximum efficiency' },
]

export default function AboutSection() {
    return (
        <section id="about" className="py-20 md:py-28 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Visual Block */}
                    <div className="relative">
                        <div className="rounded-2xl overflow-hidden shadow-2xl"
                            style={{ background: 'linear-gradient(135deg, #1C1C1E 0%, #2C0A0A 50%, #C8102E 100%)', aspectRatio: '4/3' }}>
                            <div className="h-full flex flex-col items-center justify-center text-white p-10">
                                {/* APSCO logo recreation */}
                                <div className="mb-6">
                                    <svg viewBox="0 0 120 100" width="120" height="100" fill="none">
                                        {/* Triangle */}
                                        <polygon points="60,5 110,90 10,90" fill="#C8102E" />
                                        {/* Horizontal lines inside triangle */}
                                        <line x1="25" y1="78" x2="95" y2="78" stroke="white" strokeWidth="4" />
                                        <line x1="32" y1="66" x2="88" y2="66" stroke="white" strokeWidth="4" />
                                        <line x1="39" y1="54" x2="81" y2="54" strokeWidth="4" stroke="white" />
                                        {/* Vertical bar */}
                                        <rect x="55" y="30" width="12" height="60" fill="#1C1C1E" />
                                        {/* Circle */}
                                        <circle cx="61" cy="20" r="8" fill="#1C1C1E" />
                                    </svg>
                                </div>
                                <h3 className="text-2xl font-black mb-1" style={{ color: '#FF4D6A' }}>APSCO INDUSTRIES</h3>
                                <p className="text-white/70 text-sm text-center">
                                    Engineers & Contractors for Mechanical, Piping Fabrication, Heaters, Column Internals & Turnaround Jobs
                                </p>
                                <div className="mt-6 grid grid-cols-2 gap-4 w-full text-center">
                                    <div className="bg-white/10 rounded-xl p-3">
                                        <div className="text-2xl font-black text-white">1994</div>
                                        <div className="text-xs text-white/60">Established</div>
                                    </div>
                                    <div className="bg-white/10 rounded-xl p-3">
                                        <div className="text-2xl font-black text-white">Mumbai</div>
                                        <div className="text-xs text-white/60">Chembur, MH</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Accent badge */}
                        <div className="absolute -bottom-5 -right-5 bg-white rounded-2xl shadow-xl p-4 border border-gray-100">
                            <div className="text-3xl font-black" style={{ color: 'var(--primary)' }}>30+</div>
                            <div className="text-xs text-gray-500 font-semibold">Years<br />Experience</div>
                        </div>
                    </div>

                    {/* Text Content */}
                    <div>
                        <span className="section-label">About APSCO Industries</span>
                        <h2 className="section-heading mb-6">
                            Engineering Excellence<br />
                            <span style={{ color: 'var(--primary)' }}>Since 1994</span>
                        </h2>
                        <p className="section-subheading mb-8">
                            M/S APSCO Industries is a Mumbai-based partnership firm registered as a Micro Enterprise under MSME.
                            Specialising in mechanical engineering services and industrial contracting, we have built a reputation
                            for precision, reliability, and timely execution across refineries, chemical plants, and heavy industrial facilities.
                        </p>
                        <p className="text-gray-500 text-sm mb-10 leading-relaxed">
                            From piping fabrication and heater refurbishment to column internals, turnaround projects, and full facility
                            maintenance, our team of experienced engineers and skilled workers delivers industrial services that keep
                            India's energy sector running smoothly.
                        </p>
                        <ul className="space-y-4 mb-10">
                            {highlights.map(({ icon: Icon, text }) => (
                                <li key={text} className="flex items-start gap-4">
                                    <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                                        style={{ background: 'rgba(200,16,46,0.1)' }}>
                                        <Icon size={16} style={{ color: 'var(--primary)' }} />
                                    </div>
                                    <span className="text-gray-600 text-sm leading-relaxed">{text}</span>
                                </li>
                            ))}
                        </ul>
                        <a href="#contact" className="btn-primary">
                            Work With Us →
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}
