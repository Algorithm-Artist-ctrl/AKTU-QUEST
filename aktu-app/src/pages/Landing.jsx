import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

const heroImg = "https://lh3.googleusercontent.com/aida-public/AB6AXuDR8DzZIunOE5ccbT5mkvGJVdcb50AResr0R_-qn9UuEaIYZgQsSdWhC7aaGmDo3aQ4Lqtj9JAufLCxAbPjK3DrOKWFA18aEPNuvs8_51oFAe0hJgYtHpoPqelgXmtSe89iRDWiKZXfLqOevV4fVCm_26U-6TkUg7aYnL5CSvJGk3LA9FNPXDagmAHl6HyRh0HuVkotXYuvDNqlkZpRDTJBI2bhCkPYH1S3nyWUC9-kzn2NpUemuav_1-v9Qmco0uUg-qGC7u-M8p6d"

const avatars = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCrt3eW-F_TTRyFS_RdHpnNJDlVHfDK6b36j1FfzymCWGGItX_-nTIy1beM4EkQ3NjLCcO8ClsUabxiOrYvOHIghND-Zje4XvIZyPwy50bP3ya5AiNvTkagrjFGA_Ps6eO2zDL4YNUDaZB80VYidHxdUxWTKm3ZC8qxatHQfX_6O2cltziOvL_LX7buC6GtvGvxNIGKo80hNyoPJzbgiL7373w8fYjp2ruGVoNnQjxsVATOcZpQu5qLdTlnclFRydmUHTyjgj1dg6rt",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDfsHFbBw1O9lwkcWCAWOT-0fre6sCLGXqdBpxSpn22cjLSeCwajUFJgRoilTzVaVHZTG-AUlBcGO3bkC5uIuD-yKItBAQL7crZaC0I-Dc9JICOgjey_6xYNuLIvtCqimt9N-Jnbrp3hkUo70u4YPQ9Z_W8tLy5bqKD_wBClOQbAyz8MEm1l9LWR4nxS23HL2pgqG10M3FmMqqUoqdO2-f8tDPZUzT2ZwayFpo8YMqobSd7tZkj-e4l2MzTk6Waxuym0vF3UXZvfy_x",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuB3hOU_ZsObmarWOLIsZTEeLy7fUeM9vtNquo_gYbXIbIC5evS1T8UXLNUzRvwWYX1VVTtDe62RhrXns7cxEHHj8YDAgtEkc7Vm2sL0dmJwYvitNO-dKC4FuFWyNrTvIxhk1FXKy9uYM6UIo2Av2kQnltMWsypBj343QE_tXs3hkz0csvomiG4ZrbSiaxcjKrdcesxn9EpCFpaGCZ-8Ll8DNE1edZFXxvPb1FzPBZBbfIxM9PowZwTUGRPCz8XAiSqp_6XXcTF3sQZy",
]

const leaderboard = [
    { name: "Aryan_CSE", title: "Syllabus Legend", xp: "12,450", streaks: "34", level: "42", avatar: avatars[0], border: "border-primary", levelBg: "bg-primary text-background-dark" },
    { name: "Priya_ECE", title: "Signal Ranger", xp: "10,820", streaks: "12", level: "38", avatar: avatars[1], border: "border-white/20", levelBg: "bg-slate-700 text-white" },
    { name: "Vikram_ME", title: "Gear Warrior", xp: "9,140", streaks: "07", level: "35", avatar: avatars[2], border: "border-white/20", levelBg: "bg-slate-700 text-white" },
]

const branches = [
    {
        name: "Cyber Sorcerer", branch: "Computer Science (CSE)", icon: "code",
        desc: "Master the arts of logic and digital architecture. Weave complex algorithms into powerful software artifacts.",
        stats: [{ label: "INT + 25" }, { label: "AGI + 10" }],
        bars: 3, iconBg: "bg-primary", borderColor: "border-primary/10",
    },
    {
        name: "Gear Warrior", branch: "Mechanical (ME)", icon: "settings",
        desc: "Forge the physical world with thermodynamics and design. Build the machines that power civilizations.",
        stats: [{ label: "STR + 20" }, { label: "END + 15" }],
        bars: 2, iconBg: "bg-slate-700 group-hover:bg-primary", borderColor: "border-white/10",
    },
    {
        name: "Signal Ranger", branch: "Electronics (ECE)", icon: "sensors",
        desc: "Control the waves and digital realms. Master communication across vast distances and miniature chips.",
        stats: [{ label: "PER + 18" }, { label: "INT + 12" }],
        bars: 3, iconBg: "bg-slate-700 group-hover:bg-primary", borderColor: "border-white/10",
    },
]

const features = [
    { icon: "auto_awesome", title: "Daily Commits", desc: 'Log your study hours daily to maintain your "Knowledge Streak" and earn multiplier bonuses.' },
    { icon: "military_tech", title: "Mid-Term Bosses", desc: "Major exams are framed as Epic Boss Fights. Defeating them grants massive loot drops and skill point unlocks." },
    { icon: "inventory_2", title: "Legendary Notes", desc: "Trade and unlock premium AKTU notes curated by High-Level Alumni and Top Rankers." },
]

export default function Landing() {
    const navigate = useNavigate()
    const { user } = useAuth()
    const { addToast } = useToast()

    const handleStartQuest = () => {
        if (user) {
            navigate('/dashboard')
        } else {
            navigate('/login')
        }
    }

    const handleGoToSubjects = () => {
        navigate('/subjects')
    }

    const scrollToRoadmap = () => {
        document.getElementById('progression')?.scrollIntoView({ behavior: 'smooth' })
    }

    const handleComingSoon = (feature) => {
        addToast(`${feature} is locked until Season 2!`, 'info')
    }

    return (
        <div>
            <Navbar />
            <main className="pt-20">
                {/* Hero Section */}
                <section className="relative min-h-[90vh] flex items-center overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <div className="absolute inset-0 bg-gradient-to-r from-background-dark via-background-dark/80 to-transparent z-10"></div>
                        <img alt="Gaming setup background" className="w-full h-full object-cover opacity-30" src={heroImg} />
                    </div>
                    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-20">
                        <div className="lg:col-span-7 space-y-8">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                                </span>
                                Season 1: The Semester Awakening
                            </div>
                            <h1 className="text-6xl lg:text-8xl font-black leading-tight tracking-tight uppercase">
                                Master Your <span className="text-primary text-neon italic">Degree.</span><br />
                                Conquer the <span className="text-white italic">Syllabus.</span>
                            </h1>
                            <p className="text-lg text-slate-400 max-w-xl font-light leading-relaxed">
                                The ultimate RPG-style learning platform for AKTU university students. Turn your exams into boss fights, your subjects into skill trees, and your hard work into legendary loot.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <button onClick={handleGoToSubjects} className="px-10 py-5 bg-primary rounded-xl text-background-dark text-xl font-black uppercase tracking-tighter glow-hover transition-all flex items-center gap-3 hover:scale-105 active:scale-95">
                                    Start Learning
                                    <span className="material-icons">school</span>
                                </button>
                                <button onClick={handleStartQuest} className="px-10 py-5 bg-primary/10 border border-primary/30 rounded-xl text-primary text-xl font-black uppercase tracking-tighter hover:bg-primary/20 transition-all flex items-center gap-3 hover:scale-105 active:scale-95">
                                    Start Your Quest
                                    <span className="material-icons">bolt</span>
                                </button>
                                <button onClick={scrollToRoadmap} className="px-10 py-5 bg-white/5 border border-white/10 rounded-xl text-white text-xl font-bold uppercase tracking-tighter hover:bg-white/10 transition-all hover:scale-105 active:scale-95">
                                    View Roadmap
                                </button>
                            </div>

                            {/* Quick Access Links */}
                            <div className="flex flex-wrap gap-3 mt-6">
                                <Link to="/dashboard" className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-bold uppercase tracking-wider hover:bg-primary/10 hover:border-primary/30 transition-all flex items-center gap-2">
                                    <span className="material-icons text-primary text-sm">account_tree</span>
                                    Skill Trees
                                </Link>
                                <Link to="/quest" className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-bold uppercase tracking-wider hover:bg-primary/10 hover:border-primary/30 transition-all flex items-center gap-2">
                                    <span className="material-icons text-primary text-sm">flag</span>
                                    Quest
                                </Link>
                                <Link to="/notes" className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-bold uppercase tracking-wider hover:bg-primary/10 hover:border-primary/30 transition-all flex items-center gap-2">
                                    <span className="material-icons text-primary text-sm">menu_book</span>
                                    Library
                                </Link>
                                <Link to="/papers" className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-bold uppercase tracking-wider hover:bg-primary/10 hover:border-primary/30 transition-all flex items-center gap-2">
                                    <span className="material-icons text-primary text-sm">military_tech</span>
                                    Battle Ground
                                </Link>
                                <Link to="/leaderboard" className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-bold uppercase tracking-wider hover:bg-primary/10 hover:border-primary/30 transition-all flex items-center gap-2">
                                    <span className="material-icons text-primary text-sm">leaderboard</span>
                                    Rankings
                                </Link>
                            </div>
                        </div>

                        {/* Leaderboard Snippet */}
                        <div className="lg:col-span-5">
                            <div className="glass-panel p-6 rounded-2xl border-primary/20 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-4 opacity-10">
                                    <span className="material-icons text-8xl">leaderboard</span>
                                </div>
                                <h3 className="text-xl font-black uppercase mb-6 flex items-center gap-2">
                                    <span className="material-icons text-primary">military_tech</span>
                                    Top Questers of the Week
                                </h3>
                                <div className="space-y-4">
                                    {leaderboard.map((user, i) => (
                                        <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5 hover:border-primary/30 transition-all group cursor-pointer" onClick={() => navigate('/leaderboard')}>
                                            <div className="flex items-center gap-4">
                                                <div className="relative">
                                                    <img alt="User Avatar" className={`w-12 h-12 rounded-lg border-2 ${user.border} object-cover`} src={user.avatar} />
                                                    <div className={`absolute -bottom-1 -right-1 ${user.levelBg} text-[10px] font-black px-1 rounded`}>LVL {user.level}</div>
                                                </div>
                                                <div>
                                                    <h4 className="font-bold text-white group-hover:text-primary transition-colors">{user.name}</h4>
                                                    <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">{user.title}</p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <div className={`${i === 0 ? 'text-primary' : 'text-white'} font-black`}>{user.xp} XP</div>
                                                <div className="text-[10px] text-slate-500 uppercase">{user.streaks} Streaks</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <button onClick={() => navigate('/leaderboard')} className="w-full mt-6 py-3 text-sm font-bold uppercase tracking-widest text-slate-400 hover:text-primary transition-colors border-t border-white/10 pt-4">
                                    View All Players
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Branch Class Selection */}
                <section className="py-24 bg-white/5 relative">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-black uppercase tracking-tight mb-4">
                                Choose Your <span className="text-primary italic">Class</span>
                            </h2>
                            <p className="text-slate-400 max-w-2xl mx-auto">
                                Your engineering branch defines your base stats, your skill tree evolution, and the special abilities you'll unlock as you level up.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {branches.map((b, i) => (
                                <div
                                    key={i}
                                    onClick={handleStartQuest}
                                    className={`group relative p-8 rounded-2xl glass-panel ${b.borderColor} hover:border-primary/50 transition-all duration-300 transform hover:-translate-y-2 cursor-pointer`}
                                >
                                    <div className={`absolute -top-6 left-1/2 -translate-x-1/2 w-16 h-16 ${b.iconBg} rounded-xl flex items-center justify-center ${i === 0 ? 'rotate-3' : i === 2 ? 'rotate-6' : '-rotate-3'} group-hover:rotate-12 transition-transform shadow-lg ${i === 0 ? 'shadow-primary/20' : ''}`}>
                                        <span className={`material-icons ${i === 0 ? 'text-background-dark' : 'text-white group-hover:text-background-dark'} text-3xl font-bold`}>{b.icon}</span>
                                    </div>
                                    <div className="mt-8 text-center space-y-4">
                                        <h3 className={`text-2xl font-black uppercase ${i === 0 ? 'text-white group-hover:text-primary' : 'text-white group-hover:text-primary transition-colors'}`}>{b.name}</h3>
                                        <p className={`text-xs font-bold ${i === 0 ? 'text-primary' : 'text-slate-500 group-hover:text-primary'} tracking-widest uppercase mb-4 transition-colors`}>{b.branch}</p>
                                        <div className="flex justify-center gap-1 mb-6">
                                            {[0, 1, 2, 3].map(j => (
                                                <div key={j} className={`h-1 w-8 ${j < b.bars ? 'bg-primary' : 'bg-primary/20'}`}></div>
                                            ))}
                                        </div>
                                        <p className="text-slate-400 text-sm leading-relaxed">{b.desc}</p>
                                        <div className="pt-6 grid grid-cols-2 gap-4 text-[10px] font-bold tracking-widest uppercase">
                                            {b.stats.map((s, k) => (
                                                <div key={k} className="bg-background-dark/50 p-2 rounded">{s.label}</div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* XP System & Progression */}
                <section id="progression" className="py-24 relative overflow-hidden">
                    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-10">
                            <div>
                                <h2 className="text-4xl font-black uppercase tracking-tight mb-4">
                                    The <span className="text-primary">Progression</span> Engine
                                </h2>
                                <p className="text-slate-400 leading-relaxed">
                                    Every lecture attended, every assignment submitted, and every pyq solved earns you Experience Points (XP). Level up to unlock legendary internships and premium quest rewards.
                                </p>
                            </div>
                            <div className="space-y-6">
                                {features.map((f, i) => (
                                    <div key={i} className="flex gap-6 items-start">
                                        <div className="w-12 h-12 shrink-0 rounded bg-primary/20 flex items-center justify-center">
                                            <span className="material-icons text-primary">{f.icon}</span>
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold uppercase text-white">{f.title}</h4>
                                            <p className="text-slate-400 text-sm">{f.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Progress Card */}
                        <div className="relative">
                            <div className="aspect-square bg-primary/5 rounded-full absolute -top-10 -right-10 blur-3xl w-80 h-80"></div>
                            <div className="relative glass-panel rounded-3xl p-8 border-primary/30 overflow-hidden group hover:scale-[1.02] transition-transform duration-500">
                                <div className="space-y-8">
                                    <div className="flex justify-between items-end">
                                        <div>
                                            <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-1">Current Progress</p>
                                            <h3 className="text-3xl font-black text-white">Semester 5: <span className="text-primary">65%</span></h3>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Next Level</p>
                                            <p className="text-lg font-bold text-white">Graduate</p>
                                        </div>
                                    </div>
                                    <div className="h-6 w-full bg-white/5 rounded-full overflow-hidden border border-white/10 p-1">
                                        <div className="h-full bg-primary rounded-full w-[65%] shadow-[0_0_15px_rgba(19,236,91,0.5)]"></div>
                                    </div>
                                    <div className="grid grid-cols-3 gap-4">
                                        {[
                                            { label: "Quests Done", value: "124", color: "text-white" },
                                            { label: "Bosses Slain", value: "08", color: "text-white" },
                                            { label: "Rank", value: "#42", color: "text-primary" },
                                        ].map((s, i) => (
                                            <div key={i} className="bg-background-dark p-4 rounded-xl border border-white/5 text-center transition-colors hover:bg-white/5 cursor-default">
                                                <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">{s.label}</p>
                                                <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="p-4 bg-primary/10 rounded-xl border border-primary/20">
                                        <div className="flex items-center gap-3">
                                            <span className="material-icons text-primary">notifications_active</span>
                                            <p className="text-xs text-primary font-bold">NEW QUEST DETECTED: Engineering Math IV Quiz in 2 days!</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Footer */}
                <section className="py-20 bg-primary/10 border-t border-primary/20">
                    <div className="max-w-4xl mx-auto text-center px-6">
                        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6 leading-none">
                            Ready to Begin Your <span className="italic text-primary">Academic Odyssey?</span>
                        </h2>
                        <p className="text-lg text-slate-400 mb-10">
                            Join 50,000+ AKTU students who have already turned their study routine into an adventure.
                        </p>
                        <div className="flex flex-col md:flex-row gap-4 justify-center">
                            <input
                                className="px-6 py-4 rounded-xl bg-background-dark border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary outline-none text-white md:w-80 transition-all focus:scale-105"
                                placeholder="Enter your college email"
                                type="email"
                            />
                            <button onClick={handleStartQuest} className="px-8 py-4 bg-primary text-background-dark font-black rounded-xl uppercase tracking-widest hover:scale-105 transition-transform text-center shadow-[0_0_20px_rgba(19,236,91,0.3)] hover:shadow-[0_0_30px_rgba(19,236,91,0.5)]">
                                Create Character
                            </button>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    )
}
