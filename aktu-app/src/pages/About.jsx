import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const features = [
    {
        icon: "auto_awesome",
        title: "Gamified Learning",
        desc: "Turn your academic journey into an epic RPG adventure. Earn XP, level up, unlock achievements, and compete with fellow students on the leaderboard."
    },
    {
        icon: "account_tree",
        title: "Skill Tree Progression",
        desc: "Visualize your learning path with interactive skill trees. Master subjects step by step, unlocking new content as you progress."
    },
    {
        icon: "military_tech",
        title: "Boss Battle Exams",
        desc: "Prepare for your exams with realistic practice papers framed as boss battles. Track your success rate and improve over time."
    },
    {
        icon: "menu_book",
        title: "Legendary Study Materials",
        desc: "Access curated notes, cheat sheets, and study guides contributed by top performers and alumni who have already conquered the syllabus."
    },
    {
        icon: "forum",
        title: "Guild Community",
        desc: "Join study groups (guilds), participate in discussions, and help fellow questers on their academic journey."
    },
    {
        icon: "emoji_events",
        title: "Rewards & Badges",
        desc: "Unlock exclusive badges, earn in-game currency, and gain recognition for your academic achievements."
    }
]

const stats = [
    { value: "50K+", label: "Active Questers" },
    { value: "500+", label: "Skill Trees" },
    { value: "10K+", label: "Scrolls Collected" },
    { value: "98%", label: "Success Rate" }
]

const team = [
    {
        name: "Alex Chen",
        role: "Founder & Lead Developer",
        bio: "Ex-AKTU graduate who believed learning should be fun.",
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDR8DzZIunOE5ccbT5mkvGJVdcb50AResr0R_-qn9UuEaIYZgQsSdWhC7aaGmDo3aQ4Lqtj9JAufLCxAbPjK3DrOKWFA18aEPNuvs8_51oFAe0hJgYtHpoPqelgXmtSe89iRDWiKZXfLqOevV4fVCm_26U-6TkUg7aYnL5CSvJGk3LA9FNPXDagmAHl6HyRh0HuVkotXYuvDNqlkZpRDTJBI2bhCkPYH1S3nyWUC9-kzn2NpUemuav_1-v9Qmco0uUg-qGC7u-M8p6d"
    },
    {
        name: "Sarah Kumar",
        role: "Content Director",
        bio: "PhD scholar passionate about innovative education.",
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCrt3eW-F_TTRyFS_RdHpnNJDlVHfDK6b36j1FfzymCWGGItX_-nTIy1beM4EkQ3NjLCcO8ClsUabxiOrYvOHIghND-Zje4XvIZyPwy50bP3ya5AiNvTkagrjFGA_Ps6eO2zDL4YNUDaZB80VYidHxdUxWTKm3ZC8qxatHQfX_6O2cltziOvL_LX7buC6GtvGvxNIGKo80hNyoPJzbgiL7373w8fYjp2ruGVoNnQjxsVATOcZpQu5qLdTlnclFRydmUHTyjgj1dg6rt"
    },
    {
        name: "Mohammed Rizwan",
        role: "UX Designer",
        bio: "Creating interfaces that make learning addictive.",
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfsHFbBw1O9lwkcWCAWOT-0fre6sCLGXqdBpxSpn22cjLSeCwajUFJgRoilTzVaVHZTG-AUlBcGO3bkC5uIuD-yKItBAQL7crZaC0I-Dc9JICOgjey_6xYNuLIvtCqimt9N-Jnbrp3hkUo70u4YPQ9Z_W8tLy5bqKD_wBClOQbAyz8MEm1l9LWR4nxS23HL2pgqG10M3FmMqqUoqdO2-f8tDPZUzT2ZwayFpo8YMqobSd7tZkj-e4l2MzTk6Waxuym0vF3UXZvfy_x"
    }
]

export default function About() {
    return (
        <div>
            <Navbar />
            <main className="pt-20">
                {/* Hero Section */}
                <section className="py-24 relative overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <div className="absolute inset-0 bg-gradient-to-r from-background-dark via-background-dark/95 to-transparent z-10"></div>
                        <div className="absolute right-0 top-0 w-1/2 h-full bg-primary/5 blur-[150px]"></div>
                    </div>
                    <div className="max-w-7xl mx-auto px-6 relative z-20">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div className="space-y-8">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
                                    <span className="relative flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                                    </span>
                                    About the Quest
                                </div>
                                <h1 className="text-5xl lg:text-6xl font-black leading-tight tracking-tight uppercase">
                                    Transforming <span className="text-primary text-neon">Education</span><br />
                                    Into <span className="italic">Adventure</span>
                                </h1>
                                <p className="text-lg text-slate-400 max-w-xl leading-relaxed">
                                    AKTU Quest was born from a simple idea: what if studying for exams felt like leveling up in your favorite RPG? We turned the traditional learning experience into an engaging game that motivates students to achieve their academic goals.
                                </p>
                                <div className="flex flex-wrap gap-4">
                                    <Link to="/login" className="px-10 py-5 bg-primary rounded-xl text-background-dark text-xl font-black uppercase tracking-tighter hover:scale-105 transition-all flex items-center gap-3">
                                        Start Your Quest
                                        <span className="material-icons">bolt</span>
                                    </Link>
                                    <a href="#features" className="px-10 py-5 bg-white/5 border border-white/10 rounded-xl text-white text-xl font-bold uppercase tracking-tighter hover:bg-white/10 transition-all">
                                        Explore Features
                                    </a>
                                </div>
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-2 gap-6">
                                {stats.map((stat, i) => (
                                    <div key={i} className="glass-panel p-8 rounded-2xl border-primary/20 text-center hover:scale-105 transition-transform">
                                        <div className="text-4xl lg:text-5xl font-black text-primary mb-2">{stat.value}</div>
                                        <div className="text-sm font-bold uppercase tracking-widest text-slate-400">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features */}
                <section id="features" className="py-24 bg-white/5">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-black uppercase tracking-tight mb-4">
                                Guild <span className="text-primary italic">Features</span>
                            </h2>
                            <p className="text-slate-400 max-w-2xl mx-auto">
                                Everything you need to conquer your academic journey, gamified for maximum engagement.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {features.map((feature, i) => (
                                <div key={i} className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 transition-all duration-300 hover:-translate-y-2">
                                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                                        <span className="material-icons text-2xl text-primary">{feature.icon}</span>
                                    </div>
                                    <h3 className="text-xl font-bold uppercase mb-3">{feature.title}</h3>
                                    <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Mission */}
                <section className="py-24 relative">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <h2 className="text-4xl font-black uppercase tracking-tight mb-6">
                                    Our <span className="text-primary italic">Mission</span>
                                </h2>
                                <div className="space-y-6">
                                    <p className="text-slate-400 leading-relaxed">
                                        We believe that every student deserves to feel motivated and engaged in their learning journey. Traditional education often lacks the elements that make games so addictive – clear progress indicators, rewards, and social competition.
                                    </p>
                                    <p className="text-slate-400 leading-relaxed">
                                        AKTU Quest bridges this gap by applying game mechanics to academic learning. Students earn XP for studying, unlock achievements for milestones, and compete on leaderboards – all while mastering their syllabus.
                                    </p>
                                    <div className="flex items-center gap-4 pt-4">
                                        <div className="flex -space-x-2">
                                            <div className="w-10 h-10 rounded-full bg-primary/20 border-2 border-background-dark flex items-center justify-center">
                                                <span className="text-primary text-sm font-bold">1</span>
                                            </div>
                                            <div className="w-10 h-10 rounded-full bg-primary/20 border-2 border-background-dark flex items-center justify-center">
                                                <span className="text-primary text-sm font-bold">2</span>
                                            </div>
                                            <div className="w-10 h-10 rounded-full bg-primary/20 border-2 border-background-dark flex items-center justify-center">
                                                <span className="text-primary text-sm font-bold">3</span>
                                            </div>
                                        </div>
                                        <span className="text-sm text-slate-400">Join 50,000+ students already questing!</span>
                                    </div>
                                </div>
                            </div>
                            <div className="relative">
                                <div className="aspect-square bg-primary/5 rounded-full absolute -top-10 -right-10 blur-3xl w-80 h-80"></div>
                                <div className="relative glass-panel rounded-3xl p-8 border-primary/30">
                                    <div className="space-y-6">
                                        <h3 className="text-2xl font-black uppercase">The Story So Far</h3>
                                        <div className="space-y-4">
                                            {[
                                                { year: "2023", event: "The Journey Begins" },
                                                { year: "2024", event: "10,000 Questers Joined" },
                                                { year: "2025", event: "Season 1 Launch" },
                                            ].map((item, i) => (
                                                <div key={i} className="flex items-center gap-4">
                                                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                                                        <span className="material-icons text-primary text-sm">flag</span>
                                                    </div>
                                                    <div>
                                                        <div className="text-primary font-bold text-sm">{item.year}</div>
                                                        <div className="font-bold">{item.event}</div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Team */}
                <section className="py-24 bg-white/5">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-black uppercase tracking-tight mb-4">
                                The <span className="text-primary italic">Guild Masters</span>
                            </h2>
                            <p className="text-slate-400">Meet the team behind AKTU Quest</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {team.map((member, i) => (
                                <div key={i} className="text-center group">
                                    <div className="relative inline-block mb-6">
                                        <div className="absolute -inset-2 bg-primary/20 rounded-full blur opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                        <img 
                                            src={member.avatar} 
                                            alt={member.name}
                                            className="w-32 h-32 rounded-full border-2 border-primary/30 object-cover relative"
                                        />
                                    </div>
                                    <h3 className="text-xl font-bold uppercase">{member.name}</h3>
                                    <p className="text-primary text-sm font-bold uppercase tracking-widest mb-2">{member.role}</p>
                                    <p className="text-slate-400 text-sm">{member.bio}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-20 bg-primary/10 border-t border-primary/20">
                    <div className="max-w-4xl mx-auto text-center px-6">
                        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6 leading-none">
                            Ready to Join the <span className="italic text-primary">Adventure?</span>
                        </h2>
                        <p className="text-lg text-slate-400 mb-10">
                            Your academic odyssey awaits. Create your character and start leveling up today.
                        </p>
                        <Link to="/login" className="inline-flex items-center gap-3 px-10 py-5 bg-primary text-background-dark rounded-xl font-black uppercase tracking-widest hover:scale-105 transition-all shadow-[0_0_20px_rgba(19,236,91,0.3)]">
                            Create Character
                            <span className="material-icons">arrow_forward</span>
                        </Link>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    )
}
