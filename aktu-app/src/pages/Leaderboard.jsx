import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabase'

export default function Leaderboard() {
    const [leaders, setLeaders] = useState([])
    const [loading, setLoading] = useState(true)
    const { user } = useAuth()

    useEffect(() => {
        async function fetchLeaderboard() {
            try {
                // Fetch top 50 profiles sorted by XP
                const { data, error } = await supabase
                    .from('profiles')
                    .select('*')
                    .order('xp', { ascending: false })
                    .limit(50)

                if (error) throw error

                if (data) {
                    setLeaders(data)
                }
            } catch (error) {
                console.error("Error fetching leaderboard:", error)
            } finally {
                setLoading(false)
            }
        }

        fetchLeaderboard()
    }, [])

    const defaultAvatar = "https://lh3.googleusercontent.com/aida-public/AB6AXuCrt3eW-F_TTRyFS_RdHpnNJDlVHfDK6b36j1FfzymCWGGItX_-nTIy1beM4EkQ3NjLCcO8ClsUabxiOrYvOHIghND-Zje4XvIZyPwy50bP3ya5AiNvTkagrjFGA_Ps6eO2zDL4YNUDaZB80VYidHxdUxWTKm3ZC8qxatHQfX_6O2cltziOvL_LX7buC6GtvGvxNIGKo80hNyoPJzbgiL7373w8fYjp2ruGVoNnQjxsVATOcZpQu5qLdTlnclFRydmUHTyjgj1dg6rt"

    // Find current user rank if not in visible list (optional logic, skipped for simplicity)

    return (
        <div className="min-h-screen bg-background-dark text-white font-grotesk grid-bg relative overflow-hidden">
            {/* Background Glows */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>

            {/* Nav */}
            <nav className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-primary/10 bg-background-dark/80 backdrop-blur-md">
                <Link to="/" className="text-xl font-black tracking-tighter flex items-center gap-2">
                    <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
                        <span className="material-icons text-background-dark text-lg">emoji_events</span>
                    </div>
                    <span>HALL OF <span className="text-primary">FAME</span></span>
                </Link>
                <div className="flex items-center gap-4">
                    <Link to="/dashboard" className="px-5 py-2 rounded-lg border border-white/10 hover:bg-white/5 text-sm font-bold transition-all">
                        Back to Dashboard
                    </Link>
                </div>
            </nav>

            <main className="relative z-10 max-w-4xl mx-auto px-6 py-12">
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-black tracking-tight mb-4 uppercase">
                        Season 1 <span className="text-primary glow-text">Rankings</span>
                    </h1>
                    <p className="text-slate-400 max-w-lg mx-auto">
                        Top students mastering the AKTU syllabus one quest at a time. Compete for the ultimate title of <span className="text-white font-bold">Grandmaster</span>.
                    </p>
                </div>

                {loading ? (
                    <div className="flex justify-center p-12">
                        <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                    </div>
                ) : (
                    <>
                        {/* Top 3 Podium */}
                        {leaders.length >= 3 && (
                            <div className="flex items-end justify-center gap-6 mb-16">
                                {/* 2nd Place */}
                                <div className="flex flex-col items-center">
                                    <div className="w-24 h-24 rounded-full border-4 border-slate-300 p-1 mb-4 relative">
                                        <img src={leaders[1]?.avatar_url || defaultAvatar} className="w-full h-full rounded-full object-cover grayscale-[0.3]" />
                                        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-slate-700 text-white text-xs font-black px-3 py-1 rounded-full border border-slate-500">#2</div>
                                    </div>
                                    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-4 rounded-t-xl text-center w-40 hover:-translate-y-2 transition-transform duration-300">
                                        <h3 className="font-bold text-slate-300 truncate px-2">{leaders[1]?.display_name || 'Player 2'}</h3>
                                        <p className="text-primary text-xs font-bold tracking-widest">{(leaders[1]?.xp || 0).toLocaleString()} XP</p>
                                    </div>
                                    <div className="w-40 h-24 bg-gradient-to-t from-slate-800 to-slate-800/10 rounded-b-lg border-x border-b border-slate-700"></div>
                                </div>

                                {/* 1st Place */}
                                <div className="flex flex-col items-center relative z-20">
                                    <div className="absolute -top-12">
                                        <span className="material-icons text-5xl text-yellow-400 animate-bounce">emoji_events</span>
                                    </div>
                                    <div className="w-32 h-32 rounded-full border-4 border-yellow-400 p-1 mb-4 relative shadow-[0_0_30px_rgba(250,204,21,0.3)]">
                                        <img src={leaders[0]?.avatar_url || defaultAvatar} className="w-full h-full rounded-full object-cover" />
                                        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-yellow-500 text-background-dark text-xs font-black px-4 py-1 rounded-full border border-yellow-300">#1</div>
                                    </div>
                                    <div className="bg-primary/10 backdrop-blur-sm border border-primary/30 p-6 rounded-t-xl text-center w-48 hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden">
                                        <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-50"></div>
                                        <h3 className="font-black text-white text-lg truncate relative z-10 px-2">{leaders[0]?.display_name || 'Player 1'}</h3>
                                        <p className="text-primary text-sm font-black tracking-widest relative z-10">{(leaders[0]?.xp || 0).toLocaleString()} XP</p>
                                    </div>
                                    <div className="w-48 h-32 bg-gradient-to-t from-primary/20 to-primary/5 rounded-b-lg border-x border-b border-primary/20 relative">
                                        <div className="absolute inset-0 flex items-center justify-center opacity-20 text-4xl font-black text-primary">1</div>
                                    </div>
                                </div>

                                {/* 3rd Place */}
                                <div className="flex flex-col items-center">
                                    <div className="w-20 h-20 rounded-full border-4 border-orange-700 p-1 mb-4 relative">
                                        <img src={leaders[2]?.avatar_url || defaultAvatar} className="w-full h-full rounded-full object-cover grayscale-[0.5]" />
                                        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-orange-800 text-orange-200 text-xs font-black px-3 py-1 rounded-full border border-orange-600">#3</div>
                                    </div>
                                    <div className="bg-slate-800/50 backdrop-blur-sm border border-orange-900/50 p-4 rounded-t-xl text-center w-36 hover:-translate-y-2 transition-transform duration-300">
                                        <h3 className="font-bold text-orange-200 truncate px-2">{leaders[2]?.display_name || 'Player 3'}</h3>
                                        <p className="text-orange-500 text-xs font-bold tracking-widest">{(leaders[2]?.xp || 0).toLocaleString()} XP</p>
                                    </div>
                                    <div className="w-36 h-16 bg-gradient-to-t from-orange-900/20 to-slate-800/0 rounded-b-lg border-x border-b border-orange-900/30"></div>
                                </div>
                            </div>
                        )}

                        {/* List View */}
                        <div className="bg-slate-900/50 border border-white/5 rounded-2xl overflow-hidden backdrop-blur-sm">
                            <table className="w-full text-left">
                                <thead className="bg-white/5 text-xs font-bold text-slate-400 uppercase tracking-widest">
                                    <tr>
                                        <th className="px-6 py-4">Rank</th>
                                        <th className="px-6 py-4">Student</th>
                                        <th className="px-6 py-4">Level</th>
                                        <th className="px-6 py-4 text-right">Total XP</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {leaders.map((l, i) => (
                                        <tr key={l.id} className={`hover:bg-white/5 transition-colors group ${l.id === user?.id ? 'bg-primary/10 border-l-2 border-primary' : ''}`}>
                                            <td className="px-6 py-4 font-mono text-slate-500 group-hover:text-primary transition-colors">#{i + 1}</td>
                                            <td className="px-6 py-4 flex items-center gap-3">
                                                <img src={l.avatar_url || defaultAvatar} className="w-8 h-8 rounded-full border border-white/10 object-cover" />
                                                <span className={`font-bold ${l.id === user?.id ? 'text-primary' : 'text-slate-200'}`}>{l.display_name || 'Unknown'} {l.id === user?.id && '(You)'}</span>
                                                {i === 0 && <span className="material-icons text-yellow-400 text-sm">emoji_events</span>}
                                            </td>
                                            <td className="px-6 py-4 text-slate-400 text-sm">LVL {l.level || 1}</td>
                                            <td className="px-6 py-4 text-right font-mono font-bold text-primary">{(l.xp || 0).toLocaleString()}</td>
                                        </tr>
                                    ))}
                                    {leaders.length === 0 && (
                                        <tr>
                                            <td colSpan="4" className="px-6 py-8 text-center text-slate-500">
                                                No players found. Be the first to join the leaderboard!
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}
            </main>
        </div>
    )
}
