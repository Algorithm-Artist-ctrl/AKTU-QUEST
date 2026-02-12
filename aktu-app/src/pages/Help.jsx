import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useToast } from '../context/ToastContext'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const helpTopics = [
    {
        icon: "login",
        title: "Account Issues",
        desc: "Login problems, password resets, email verification",
        links: [
            { label: "Reset Password", to: "/login" },
            { label: "View FAQ", to: "/faq" },
        ]
    },
    {
        icon: "school",
        title: "Learning & Quests",
        desc: "Subjects, quizzes, XP system, skill trees",
        links: [
            { label: "Browse Subjects", to: "/subjects" },
            { label: "Start a Quest", to: "/quest" },
        ]
    },
    {
        icon: "menu_book",
        title: "Study Materials",
        desc: "Notes, papers, cheat sheets, unlocking resources",
        links: [
            { label: "Library", to: "/notes" },
            { label: "Battle Ground", to: "/papers" },
        ]
    },
    {
        icon: "leaderboard",
        title: "Rankings & Progress",
        desc: "Leaderboard, levels, badges, streak tracking",
        links: [
            { label: "Leaderboard", to: "/leaderboard" },
            { label: "Profile", to: "/profile" },
        ]
    },
    {
        icon: "settings",
        title: "Settings & Preferences",
        desc: "Audio, AI tutor, account management",
        links: [
            { label: "Settings", to: "/settings" },
        ]
    },
    {
        icon: "gavel",
        title: "Legal & Policies",
        desc: "Terms, privacy, data protection",
        links: [
            { label: "Terms of Play", to: "/terms" },
            { label: "Privacy Scrolls", to: "/privacy" },
        ]
    },
]

export default function Help() {
    const { addToast } = useToast()
    const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' })
    const [sending, setSending] = useState(false)

    const handleContactSubmit = async (e) => {
        e.preventDefault()
        if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
            addToast('Please fill in all fields.', 'error')
            return
        }
        setSending(true)
        // Simulate sending — in production this would call a Supabase Edge Function
        await new Promise(r => setTimeout(r, 1500))
        addToast('Message sent! Our support guild will respond within 24 hours.', 'success')
        setContactForm({ name: '', email: '', message: '' })
        setSending(false)
    }

    return (
        <div>
            <Navbar />
            <main className="pt-20">
                <section className="py-20 relative overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <div className="absolute inset-0 bg-gradient-to-b from-background-dark via-background-dark/95 to-transparent z-10"></div>
                        <div className="absolute left-1/4 top-0 w-1/2 h-full bg-primary/5 blur-[150px]"></div>
                    </div>
                    <div className="max-w-6xl mx-auto px-6 relative z-20">
                        <div className="text-center mb-16">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-6">
                                <span className="material-icons text-sm">support_agent</span>
                                Support
                            </div>
                            <h1 className="text-5xl lg:text-6xl font-black uppercase tracking-tight mb-4">
                                Help <span className="text-primary text-neon italic">Center</span>
                            </h1>
                            <p className="text-slate-400 max-w-2xl mx-auto">
                                Need assistance on your quest? Find answers or contact our support guild.
                            </p>
                        </div>

                        {/* Help Topics Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
                            {helpTopics.map((topic, i) => (
                                <div key={i} className="group glass-panel rounded-xl border border-white/10 p-6 hover:border-primary/30 transition-all hover:-translate-y-1">
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                                        <span className="material-icons text-2xl text-primary">{topic.icon}</span>
                                    </div>
                                    <h3 className="text-lg font-bold uppercase mb-2">{topic.title}</h3>
                                    <p className="text-sm text-slate-400 mb-4">{topic.desc}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {topic.links.map((link, j) => (
                                            <Link key={j} to={link.to} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-primary/10 hover:border-primary/30 hover:text-primary transition-all">
                                                {link.label}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Contact Form */}
                        <div className="max-w-2xl mx-auto">
                            <div className="text-center mb-8">
                                <h2 className="text-3xl font-black uppercase tracking-tight mb-2">
                                    Contact the <span className="text-primary italic">Guild</span>
                                </h2>
                                <p className="text-slate-400 text-sm">Can't find your answer above? Send us a message.</p>
                            </div>

                            <form onSubmit={handleContactSubmit} className="glass-panel rounded-2xl border border-white/10 p-8 space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Your Name</label>
                                        <input
                                            type="text"
                                            value={contactForm.name}
                                            onChange={(e) => setContactForm(p => ({ ...p, name: e.target.value }))}
                                            placeholder="Enter your name"
                                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-slate-500 focus:border-primary focus:outline-none transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Email</label>
                                        <input
                                            type="email"
                                            value={contactForm.email}
                                            onChange={(e) => setContactForm(p => ({ ...p, email: e.target.value }))}
                                            placeholder="your@email.com"
                                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-slate-500 focus:border-primary focus:outline-none transition-colors"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Message</label>
                                    <textarea
                                        value={contactForm.message}
                                        onChange={(e) => setContactForm(p => ({ ...p, message: e.target.value }))}
                                        placeholder="Describe your issue or question..."
                                        rows={5}
                                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-slate-500 focus:border-primary focus:outline-none transition-colors resize-none"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={sending}
                                    className="w-full py-4 bg-primary text-background-dark font-black uppercase tracking-widest rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50"
                                >
                                    {sending ? (
                                        <>
                                            <span className="material-icons animate-spin">sync</span>
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            <span className="material-icons">send</span>
                                            Send Message
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    )
}
