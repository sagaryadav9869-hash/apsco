// ─────────────────────────────────────────────────────────────────────────────
//  Footer Component
// ─────────────────────────────────────────────────────────────────────────────
import { MapPin, Mail, Phone } from 'lucide-react'

export default function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer style={{ background: 'var(--charcoal)' }} className="text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-lg gradient-red flex items-center justify-center">
                                <span className="text-white font-black text-lg">A</span>
                            </div>
                            <div>
                                <span className="text-xl font-black" style={{ color: 'var(--color-primary-light)' }}>APSCO</span>
                                <span className="text-sm font-semibold ml-1 text-gray-400">INDUSTRIES</span>
                            </div>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed mb-4">
                            Engineers and Contractors for Mechanical, Piping Fabrication, Heaters, Column Internals &amp; Turnaround Jobs.
                        </p>
                        <p className="text-xs text-gray-500">MSME Reg: UDYAM-MH-19-0005108</p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-bold text-white mb-4 uppercase tracking-wider text-sm">Quick Links</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            {['Home', 'About', 'Services', 'Why Us', 'Contact'].map(l => (
                                <li key={l}>
                                    <a href={`/#${l.toLowerCase().replace(' ', '-')}`}
                                        className="hover:text-red-400 transition-colors">
                                        {l}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="font-bold text-white mb-4 uppercase tracking-wider text-sm">Contact</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li className="flex items-start gap-3">
                                <MapPin size={16} className="text-red-400 mt-0.5 shrink-0" />
                                <span>21-A, 1st Floor, A Wing, Sita Estate, Near Bharat Petroleum Mono Rail Station, Aziz Baug, Chembur, Mumbai - 400074</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={16} className="text-red-400 shrink-0" />
                                <a href="mailto:apscoindustries@yahoo.com" className="hover:text-red-400 transition-colors">
                                    apscoindustries@yahoo.com
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={16} className="text-red-400 shrink-0" />
                                <a href="tel:+919820473583" className="hover:text-red-400 transition-colors">+91 98204 73583</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={16} className="text-red-400 shrink-0" />
                                <a href="tel:+919867372509" className="hover:text-red-400 transition-colors">+91 98673 72509</a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-700 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
                    <p>&copy; {currentYear} APSCO Industries. All rights reserved.</p>
                    <p className="mt-2 md:mt-0">Incorporated 1994 · Chembur, Mumbai</p>
                </div>
            </div>
        </footer>
    )
}
