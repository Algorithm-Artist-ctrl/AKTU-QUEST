import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const sections = [
    {
        icon: "person",
        title: "Information We Collect",
        items: [
            "Email address and display name during registration",
            "Branch, year, and semester selections during onboarding",
            "Study progress, XP, and quiz scores",
            "Usage data like pages visited and time spent",
        ]
    },
    {
        icon: "storage",
        title: "How We Use Your Data",
        items: [
            "Personalize your learning experience and content",
            "Track your progress through skill trees and quests",
            "Display your rank on leaderboards",
            "Send notifications about new quests and achievements",
            "Improve the platform based on usage patterns",
        ]
    },
    {
        icon: "shield",
        title: "Data Protection",
        items: [
            "All data is encrypted in transit using TLS/SSL",
            "Passwords are hashed and never stored in plaintext",
            "Database access is protected by Row Level Security (RLS)",
            "We use Supabase for secure authentication and storage",
        ]
    },
    {
        icon: "share",
        title: "Data Sharing",
        items: [
            "We never sell your personal data to third parties",
            "Leaderboard data (display name, XP, level) is visible to other users",
            "Anonymous usage analytics may be shared for research",
            "We may share data if required by law or to protect user safety",
        ]
    },
    {
        icon: "cookie",
        title: "Cookies & Local Storage",
        items: [
            "Authentication tokens for keeping you signed in",
            "Preference settings such as audio and AI tutor persona",
            "You can clear these at any time through your browser settings",
        ]
    },
    {
        icon: "delete_forever",
        title: "Your Rights",
        items: [
            "Access all personal data we hold about you",
            "Request correction of inaccurate data",
            "Delete your account and all associated data",
            "Export your data in a portable format",
            "Opt out of non-essential communications",
        ]
    },
]

export default function Privacy() {
    return (
        <div>
            <Navbar />
            <main className="pt-20">
                <section className="py-20 relative overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <div className="absolute inset-0 bg-gradient-to-b from-background-dark via-background-dark/95 to-transparent z-10"></div>
                        <div className="absolute right-0 top-0 w-1/2 h-full bg-primary/5 blur-[150px]"></div>
                    </div>
                    <div className="max-w-4xl mx-auto px-6 relative z-20">
                        <div className="text-center mb-16">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-6">
                                <span className="material-icons text-sm">lock</span>
                                Legal
                            </div>
                            <h1 className="text-5xl lg:text-6xl font-black uppercase tracking-tight mb-4">
                                Privacy <span className="text-primary text-neon italic">Scrolls</span>
                            </h1>
                            <p className="text-slate-400 max-w-2xl mx-auto">
                                Your data protection is our sacred oath. Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}.
                            </p>
                        </div>

                        <div className="space-y-6">
                            {sections.map((section, i) => (
                                <div key={i} className="glass-panel rounded-xl border border-white/10 p-6 hover:border-primary/20 transition-colors">
                                    <h2 className="text-lg font-bold uppercase tracking-wide text-primary mb-4 flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                            <span className="material-icons text-primary">{section.icon}</span>
                                        </div>
                                        {section.title}
                                    </h2>
                                    <ul className="space-y-3">
                                        {section.items.map((item, j) => (
                                            <li key={j} className="flex items-start gap-3 text-sm text-slate-400">
                                                <span className="material-icons text-primary/40 text-sm mt-0.5">chevron_right</span>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>

                        {/* Contact */}
                        <div className="mt-12 glass-panel rounded-xl border border-primary/20 p-8 text-center">
                            <span className="material-icons text-4xl text-primary mb-4 block">support_agent</span>
                            <h3 className="text-xl font-bold uppercase mb-2">Privacy Concerns?</h3>
                            <p className="text-sm text-slate-400 mb-6">
                                If you have any questions about your data, reach out to our support guild.
                            </p>
                            <div className="flex flex-wrap gap-4 justify-center">
                                <a href="mailto:privacy@aktuquest.com" className="px-6 py-3 bg-primary text-background-dark rounded-xl font-bold uppercase tracking-wider text-sm hover:scale-105 transition-all flex items-center gap-2">
                                    <span className="material-icons text-sm">mail</span>
                                    Contact Privacy Team
                                </a>
                                <Link to="/terms" className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl font-bold uppercase tracking-wider text-sm hover:bg-white/10 transition-all flex items-center gap-2">
                                    <span className="material-icons text-sm">gavel</span>
                                    Terms of Play
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    )
}
