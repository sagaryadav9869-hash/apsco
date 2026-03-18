// ─────────────────────────────────────────────────────────────────────────────
//  Why Choose Us Section
// ─────────────────────────────────────────────────────────────────────────────
import { ShieldCheck, Clock4, Handshake, Cog, ThumbsUp, Star } from 'lucide-react'

const reasons = [
    {
        icon: ShieldCheck,
        title: 'Safety First',
        text: 'Strict adherence to industrial safety norms, PPE compliance, and zero-accident site culture across all our project locations.',
    },
    {
        icon: Clock4,
        title: 'On-Time Delivery',
        text: 'We understand industrial downtime costs. Our turnaround projects are meticulously planned for fastest schedule adherence.',
    },
    {
        icon: Handshake,
        title: 'Long-Term Partnerships',
        text: 'Most of our clients are repeat customers — refineries, petrochemical plants, and processing facilities who trust us year after year.',
    },
    {
        icon: Cog,
        title: 'Skilled Workforce',
        text: 'Our certified welders, fitters, riggers, and engineers bring decades of combined experience to every project scope.',
    },
    {
        icon: ThumbsUp,
        title: 'Quality Assurance',
        text: 'In-process inspections, NDT testing, and final quality checks ensure that every fabricated item meets project specifications.',
    },
    {
        icon: Star,
        title: 'Competitive Pricing',
        text: 'Transparent quotations with competitive rates for AMCs, single-site projects, and large-scale plant turnarounds.',
    },
]

export default function WhyChooseUs() {
    return (
        <section id="why-us" className="py-20 md:py-28 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end mb-16">
                    <div>
                        <span className="section-label">Why Choose Us</span>
                        <h2 className="section-heading">
                            The APSCO<br />
                            <span style={{ color: 'var(--primary)' }}>Advantage</span>
                        </h2>
                    </div>
                    <p className="section-subheading text-gray-500">
                        With over three decades of hands-on experience in India's industrial sector,
                        APSCO Industries combines engineering expertise with a commitment to safety,
                        quality, and partnership.
                    </p>
                </div>

                {/* Reasons Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {reasons.map(({ icon: Icon, title, text }, i) => (
                        <div key={title} className="flex items-start gap-5 p-6 rounded-2xl border border-gray-100 hover:border-red-200 hover:shadow-md transition-all duration-300 group">
                            <div
                                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform"
                                style={{ background: 'linear-gradient(135deg, #C8102E, #9B0B22)' }}
                            >
                                <Icon size={22} className="text-white" />
                            </div>
                            <div>
                                <h3 className="font-bold text-charcoal mb-2" style={{ color: 'var(--charcoal)' }}>{title}</h3>
                                <p className="text-sm text-gray-500 leading-relaxed">{text}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom CTA banner */}
                <div className="mt-16 rounded-2xl p-8 md:p-12 text-white text-center"
                    style={{ background: 'linear-gradient(135deg, #1C1C1E 0%, #C8102E 100%)' }}>
                    <h3 className="text-2xl md:text-3xl font-black mb-3">Ready to start your next project?</h3>
                    <p className="text-white/70 mb-6 max-w-xl mx-auto">
                        Get a fast, transparent quotation from our engineering team. We cover Mumbai and pan-India refinery locations.
                    </p>
                    <a href="#contact" className="btn-white">
                        Request a Quotation →
                    </a>
                </div>
            </div>
        </section>
    )
}
