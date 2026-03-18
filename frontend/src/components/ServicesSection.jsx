// ─────────────────────────────────────────────────────────────────────────────
//  Services Section — 6 cards with icon-ring hover interaction
// ─────────────────────────────────────────────────────────────────────────────
import { Wrench, Flame, Layers, RotateCcw, Building2, Fuel } from 'lucide-react'

const services = [
    {
        icon: Wrench, title: 'Mechanical Engineering',
        description: 'Design, fabrication, erection and commissioning of industrial equipment and structures for refineries and processing plants.',
        tags: ['Design', 'Fabrication', 'Erection'],
    },
    {
        icon: Layers, title: 'Piping Fabrication',
        description: 'Precision piping fabrication & installation using carbon steel, stainless steel, and alloy materials compliant with ASME standards.',
        tags: ['Carbon Steel', 'SS', 'Alloy Pipes'],
    },
    {
        icon: Flame, title: 'Heaters & Furnaces',
        description: 'Repair, revamping, and refurbishment of fired heaters and furnaces including refractory lining for continuous operations.',
        tags: ['Repair', 'Revamping', 'Refractory'],
    },
    {
        icon: Fuel, title: 'Column Internals',
        description: 'Supply and installation of distillation column internals — trays, structured packings, distributors and demisters.',
        tags: ['Trays', 'Packings', 'Distributors'],
    },
    {
        icon: RotateCcw, title: 'Turnaround Jobs',
        description: 'Plant shutdown and turnaround services with meticulous pre-planning, rapid execution, and quality assurance to minimise downtime.',
        tags: ['Shutdown', 'Inspection', 'Restart'],
    },
    {
        icon: Building2, title: 'Refinery & Plant Support',
        description: 'Annual maintenance contracts and breakdown support for refineries including civil and structural steel work.',
        tags: ['AMC', 'Maintenance', 'Civil Work'],
    },
]

export default function ServicesSection() {
    return (
        <section id="services" className="py-24 md:py-32" style={{ background: '#F8F8FC' }}>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="text-center mb-16">
                    <p className="section-label justify-center">Our Services</p>
                    <h2 className="section-heading mb-4">
                        Industrial Solutions<br />
                        <span className="text-gradient-red">Built to Last</span>
                    </h2>
                    <p className="section-sub mx-auto text-center">
                        From precision piping to plant-wide turnarounds, APSCO delivers end-to-end engineering &amp; contracting services.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {services.map(({ icon: Icon, title, description, tags }) => (
                        <div key={title} className="card card-hover p-7 flex flex-col gap-5 cursor-default group">
                            {/* Icon ring */}
                            <div className="icon-ring">
                                <Icon size={26} style={{ color: 'var(--primary)', transition: 'color 0.2s' }} strokeWidth={1.6} />
                            </div>

                            <div className="flex-1">
                                <h3 className="font-bold text-base mb-2.5" style={{ color: 'var(--charcoal)', letterSpacing: '-0.02em' }}>{title}</h3>
                                <p className="text-sm leading-relaxed" style={{ color: 'var(--gray-500)' }}>{description}</p>
                            </div>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-1.5 pt-1 border-t border-gray-100">
                                {tags.map(tag => (
                                    <span key={tag} className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                                        style={{ background: 'rgba(200,16,46,0.07)', color: 'var(--primary)' }}>
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
