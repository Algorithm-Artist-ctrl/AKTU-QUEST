import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const faqs = [
    {
        category: "Getting Started",
        questions: [
            {
                q: "How do I create my character?",
                a: "Simply click the 'Join Guild' button on the homepage or navigate to /login. You'll need to sign up with your university email (@aktu.ac.in) to verify you're an AKTU student. Once registered, you can customize your character name and choose your branch/class."
            },
            {
                q: "Is AKTU Quest free to use?",
                a: "Yes! The core features of AKTU Quest are completely free. You can access study materials, practice papers, track your progress, and compete on leaderboards without any cost. Premium features like exclusive content and special badges may be added in future seasons."
            },
            {
                q: "Which branches are supported?",
                a: "We currently support all major AKTU branches including Computer Science (CSE), Information Technology (IT), Electronics & Communication (ECE), Mechanical Engineering (ME), Electrical Engineering (EE), and Civil Engineering (CE). More specialized branches are being added!"
            }
        ]
    },
    {
        category: "XP & Progression",
        questions: [
            {
                q: "How do I earn XP?",
                a: "XP is earned through various activities: completing quests (quizzes), attending study sessions, submitting assignments, solving practice papers, and maintaining your daily study streak. Each subject has its own XP track, and overall level XP is also accumulated."
            },
            {
                q: "What do levels unlock?",
                a: "As you level up, you unlock new content within the skill trees. Higher levels also unlock premium study materials, special achievements, and access to advanced boss battles. Complete Season 1 to become a Graduate!"
            },
            {
                q: "What is the daily streak system?",
                a: "Study every day to maintain your streak! Each day you complete at least one quest, your streak increases. Streaks provide XP multipliers – the longer your streak, the more bonus XP you earn. Missing a day resets your streak, so stay consistent!"
            }
        ]
    },
    {
        category: "Quests & Boss Battles",
        questions: [
            {
                q: "What are quests?",
                a: "Quests are the core learning activities on AKTU Quest. Each unit in your syllabus is turned into a quest with multiple objectives. Completing quests advances you through the skill tree and earns you XP and rewards."
            },
            {
                q: "How do boss battles work?",
                a: "Boss battles are the exam preparation mode. They simulate real exam conditions with timed practice papers. Each boss (past year paper) has a difficulty rating. Defeating bosses improves your success rate and unlocks detailed solutions."
            },
            {
                q: "Can I retake boss battles?",
                a: "Yes! You can attempt each boss battle multiple times. Your first attempt determines your initial success rate, but retaking and improving your score will boost your overall statistics and show your progression."
            }
        ]
    },
    {
        category: "Study Materials",
        questions: [
            {
                q: "Where do the study materials come from?",
                a: "Our study materials are contributed by top performers, alumni, and verified educators. Each contribution goes through a quality review process before being published. Premium materials are sourced from highly-rated contributors."
            },
            {
                q: "How do I access notes and papers?",
                a: "All study materials are available in the Library section. Filter by subject, type (notes, cheat sheets, formulas), or search directly. Some premium materials may require gold credits to unlock, which can be earned through quests."
            },
            {
                q: "Are the previous year papers authentic?",
                a: "Yes! All practice papers in our Battle Records section are authentic AKTU question papers sourced directly from university archives or contributed by verified students who took the exams."
            }
        ]
    },
    {
        category: "Account & Security",
        questions: [
            {
                q: "How do I reset my password?",
                a: "Go to the login page and click 'Forgot?'. Enter your registered email address, and we'll send you a password reset link. The link expires after 24 hours for security."
            },
            {
                q: "Can I change my character name?",
                a: "Your character name can be changed once in your profile settings. After that, you'll need to contact support for any additional changes. Choose wisely!"
            },
            {
                q: "Is my data secure?",
                a: "Absolutely! We use industry-standard encryption and follow best practices for data security. Your study progress and personal information are never shared with third parties. See our Privacy Scrolls for more details."
            }
        ]
    }
]

const categories = ["Getting Started", "XP & Progression", "Quests & Boss Battles", "Study Materials", "Account & Security"]

export default function FAQ() {
    const [activeCategory, setActiveCategory] = useState("Getting Started")
    const [openQuestions, setOpenQuestions] = useState({})
    const [searchQuery, setSearchQuery] = useState('')

    const toggleQuestion = (category, index) => {
        setOpenQuestions(prev => ({
            ...prev,
            [`${category}-${index}`]: !prev[`${category}-${index}`]
        }))
    }

    // If searching, show matching results across all categories
    const getFilteredFaqs = () => {
        if (!searchQuery.trim()) {
            return faqs.find(f => f.category === activeCategory)
        }
        const query = searchQuery.toLowerCase()
        const allMatches = []
        faqs.forEach(f => {
            f.questions.forEach(q => {
                if (q.q.toLowerCase().includes(query) || q.a.toLowerCase().includes(query)) {
                    allMatches.push(q)
                }
            })
        })
        return allMatches.length > 0 ? { category: 'Search Results', questions: allMatches } : null
    }

    const currentFAQs = getFilteredFaqs()

    return (
        <div>
            <Navbar />
            <main className="pt-20">
                {/* Hero */}
                <section className="py-20 relative overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <div className="absolute inset-0 bg-gradient-to-r from-background-dark via-background-dark/95 to-transparent z-10"></div>
                        <div className="absolute right-0 top-0 w-1/2 h-full bg-primary/5 blur-[150px]"></div>
                    </div>
                    <div className="max-w-7xl mx-auto px-6 relative z-20">
                        <div className="text-center mb-12">
                            <h1 className="text-5xl lg:text-6xl font-black uppercase tracking-tight mb-6">
                                Frequently <span className="text-primary text-neon italic">Asked</span>
                            </h1>
                            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                                Everything you need to know about mastering your academic quest. Can't find your answer? Contact our support guild.
                            </p>
                        </div>

                        {/* Search */}
                        <div className="max-w-2xl mx-auto mb-16">
                            <div className="relative">
                                <span className="absolute left-6 top-1/2 -translate-y-1/2 material-icons text-slate-400">search</span>
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search for answers..."
                                    className="w-full pl-14 pr-6 py-5 bg-white/5 border border-white/10 rounded-2xl focus:border-primary focus:outline-none text-white text-lg"
                                />
                            </div>
                        </div>

                        {/* Category Tabs */}
                        <div className="flex flex-wrap justify-center gap-2 mb-12">
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveCategory(cat)}
                                    className={`px-6 py-3 rounded-xl font-bold uppercase tracking-wider text-sm transition-all ${activeCategory === cat
                                            ? 'bg-primary text-background-dark'
                                            : 'bg-white/5 hover:bg-white/10'
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        {/* FAQ List */}
                        <div className="max-w-4xl mx-auto">
                            <div className="space-y-4">
                                {currentFAQs ? currentFAQs.questions.map((faq, i) => (
                                    <div
                                        key={i}
                                        className="glass-panel rounded-xl border border-white/10 overflow-hidden"
                                    >
                                        <button
                                            onClick={() => toggleQuestion(currentFAQs.category, i)}
                                            className="w-full p-6 flex items-center justify-between text-left transition-colors hover:bg-white/5"
                                        >
                                            <div className="flex items-center gap-4">
                                                <span className="material-icons text-primary">help</span>
                                                <span className="font-bold text-lg">{faq.q}</span>
                                            </div>
                                            <span className={`material-icons transition-transform ${openQuestions[`${currentFAQs.category}-${i}`] ? 'rotate-180' : ''}`}>
                                                expand_more
                                            </span>
                                        </button>
                                        {openQuestions[`${currentFAQs.category}-${i}`] && (
                                            <div className="px-6 pb-6 pl-14">
                                                <p className="text-slate-400 leading-relaxed">{faq.a}</p>
                                            </div>
                                        )}
                                    </div>
                                )) : (
                                    <div className="text-center py-12">
                                        <span className="material-icons text-4xl text-slate-700 block mb-3">search_off</span>
                                        <p className="text-slate-500 font-bold">No results found for "{searchQuery}"</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Contact CTA */}
                <section className="py-20 bg-white/5">
                    <div className="max-w-4xl mx-auto text-center px-6">
                        <h2 className="text-3xl font-black uppercase tracking-tight mb-6">
                            Still Have <span className="text-primary italic">Questions?</span>
                        </h2>
                        <p className="text-slate-400 mb-8">
                            Our support guild is here to help you on your journey.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href="mailto:support@aktuquest.com"
                                className="px-8 py-4 bg-primary text-background-dark rounded-xl font-bold uppercase tracking-wider hover:scale-105 transition-all flex items-center justify-center gap-2"
                            >
                                <span className="material-icons">mail</span>
                                Contact Support
                            </a>
                            <Link
                                to="/help"
                                className="px-8 py-4 bg-white/5 border border-white/10 rounded-xl font-bold uppercase tracking-wider hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                            >
                                <span className="material-icons">support_agent</span>
                                Help Center
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Quick Links */}
                <section className="py-16 bg-primary/10 border-t border-primary/20">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
                            {[
                                { icon: "menu_book", title: "Study Materials", desc: "Access notes & papers", to: "/notes" },
                                { icon: "military_tech", title: "Leaderboard", desc: "Check your rank", to: "/leaderboard" },
                                { icon: "auto_awesome", title: "Skill Trees", desc: "Track your progress", to: "/dashboard" },
                                { icon: "login", title: "Join Now", desc: "Start your quest", to: "/login" }
                            ].map((item, i) => (
                                <Link key={i} to={item.to} className="group p-6 rounded-xl bg-white/5 hover:bg-white/10 transition-all">
                                    <span className="material-icons text-3xl text-primary mb-3 block">{item.icon}</span>
                                    <h3 className="font-bold uppercase mb-1">{item.title}</h3>
                                    <p className="text-sm text-slate-400">{item.desc}</p>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    )
}
