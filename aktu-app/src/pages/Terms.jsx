import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const sections = [
    {
        title: "1. Acceptance of Terms",
        content: "By accessing and using AKTU Quest, you agree to be bound by these Terms of Play. If you do not agree, you may not use the platform. We reserve the right to update these terms at any time, and continued use after changes constitutes acceptance."
    },
    {
        title: "2. Account Registration",
        content: "You must register with a valid email address to access protected features. You are responsible for maintaining the confidentiality of your login credentials. Any activity under your account is your responsibility. You must be at least 16 years old to use the platform."
    },
    {
        title: "3. User Conduct",
        content: "Users must not: upload harmful content, attempt to cheat or exploit the XP system, impersonate other users, share copyrighted materials without permission, or use automated tools to interact with the platform."
    },
    {
        title: "4. XP, Levels & Virtual Currency",
        content: "Experience Points (XP), levels, gold credits, and badges are virtual rewards with no real-world monetary value. They cannot be exchanged, sold, or transferred. We reserve the right to modify, reset, or remove virtual rewards at any time for platform integrity."
    },
    {
        title: "5. Content & Intellectual Property",
        content: "Study materials, quizzes, and content on AKTU Quest are provided for educational purposes only. Users retain ownership of original content they submit. By uploading content, you grant AKTU Quest a non-exclusive license to use, display, and distribute it on the platform."
    },
    {
        title: "6. Academic Integrity",
        content: "AKTU Quest is a supplementary learning tool. It does not replace official university resources, textbooks, or instruction. Users are responsible for adhering to their institution's academic integrity policies when using our materials."
    },
    {
        title: "7. Limitation of Liability",
        content: "AKTU Quest is provided 'as is' without warranties. We do not guarantee the accuracy or completeness of study materials. We are not liable for any academic outcomes resulting from the use of our platform."
    },
    {
        title: "8. Termination",
        content: "We may suspend or terminate accounts that violate these terms. Users may delete their account at any time through Settings. Upon termination, all virtual progress (XP, levels, items) will be permanently lost."
    },
]

export default function Terms() {
    return (
        <div>
            <Navbar />
            <main className="pt-20">
                {/* Hero */}
                <section className="py-20 relative overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <div className="absolute inset-0 bg-gradient-to-b from-background-dark via-background-dark/95 to-transparent z-10"></div>
                        <div className="absolute left-0 top-0 w-1/2 h-full bg-primary/5 blur-[150px]"></div>
                    </div>
                    <div className="max-w-4xl mx-auto px-6 relative z-20">
                        <div className="text-center mb-16">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-6">
                                <span className="material-icons text-sm">gavel</span>
                                Legal
                            </div>
                            <h1 className="text-5xl lg:text-6xl font-black uppercase tracking-tight mb-4">
                                Terms of <span className="text-primary text-neon italic">Play</span>
                            </h1>
                            <p className="text-slate-400 max-w-2xl mx-auto">
                                The rules of engagement for your academic quest. Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}.
                            </p>
                        </div>

                        <div className="space-y-6">
                            {sections.map((section, i) => (
                                <div key={i} className="glass-panel rounded-xl border border-white/10 p-6 hover:border-primary/20 transition-colors">
                                    <h2 className="text-lg font-bold uppercase tracking-wide text-primary mb-3 flex items-center gap-2">
                                        <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-sm font-black">{i + 1}</span>
                                        {section.title.replace(/^\d+\.\s/, '')}
                                    </h2>
                                    <p className="text-slate-400 leading-relaxed text-sm">{section.content}</p>
                                </div>
                            ))}
                        </div>

                        <div className="mt-12 text-center">
                            <p className="text-sm text-slate-500 mb-6">
                                Questions about these terms? Contact our support guild.
                            </p>
                            <div className="flex flex-wrap gap-4 justify-center">
                                <Link to="/faq" className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl font-bold uppercase tracking-wider text-sm hover:bg-white/10 transition-all flex items-center gap-2">
                                    <span className="material-icons text-sm">help</span>
                                    View FAQ
                                </Link>
                                <Link to="/privacy" className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl font-bold uppercase tracking-wider text-sm hover:bg-white/10 transition-all flex items-center gap-2">
                                    <span className="material-icons text-sm">shield</span>
                                    Privacy Scrolls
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
