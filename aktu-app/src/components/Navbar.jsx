import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
    const { user, profile, signOut } = useAuth()
    const navigate = useNavigate()

    async function handleSignOut() {
        await signOut()
        navigate('/login')
    }

    return (
        <nav className="fixed top-0 w-full z-50 glass-panel border-b border-primary/10">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                        <span className="material-icons text-background-dark text-lg font-bold">sports_esports</span>
                    </div>
                    <span className="text-xl font-extrabold tracking-tight">
                        <span className="text-white">AKTU </span>
                        <span className="text-primary">Quest</span>
                    </span>
                </Link>

                {/* Center Nav - Protected (only visible when logged in) */}
                {user && (
                <div className="hidden md:flex items-center gap-8 font-medium uppercase text-sm tracking-widest">
                    <Link className="hover:text-primary transition-colors" to="/dashboard">Skill Trees</Link>
                    <Link className="hover:text-primary transition-colors" to="/quest">Quest</Link>
                    <Link className="hover:text-primary transition-colors" to="/subjects">Subjects</Link>
                    <Link className="hover:text-primary transition-colors" to="/notes">Library</Link>
                    <Link className="hover:text-primary transition-colors" to="/papers">Battle Ground</Link>
                    <Link className="hover:text-primary transition-colors" to="/leaderboard">Rankings</Link>
                    <div className="flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-lg">
                        <span className="material-icons text-primary text-sm">bolt</span>
                        <span className="text-primary font-bold">{profile?.xp || 0} XP</span>
                    </div>
                </div>
                )}

                {/* Right: Auth Buttons */}
                <div className="flex items-center gap-4">
                    {user ? (
                        <>
                            {/* User info */}
                            <Link to="/dashboard" className="flex items-center gap-3 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20 hover:bg-primary/15 transition-colors">
                                <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary flex items-center justify-center">
                                    <span className="material-icons text-primary text-sm">person</span>
                                </div>
                                <div className="hidden lg:block text-left">
                                    <div className="text-xs font-bold leading-tight">{profile?.display_name || user.email?.split('@')[0]}</div>
                                    <div className="text-[10px] text-primary font-bold uppercase tracking-wider">LVL {profile?.level || 1}</div>
                                </div>
                            </Link>
                            <button
                                onClick={handleSignOut}
                                className="px-4 py-2 rounded-lg border border-red-500/30 text-red-400 font-semibold hover:bg-red-500/10 transition-all uppercase text-xs tracking-widest"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="px-5 py-2 rounded-lg border border-primary/50 text-primary font-semibold hover:bg-primary/10 transition-all uppercase text-xs tracking-widest">
                                Login
                            </Link>
                            <Link to="/login" className="px-5 py-2 bg-primary rounded-lg text-background-dark font-bold hover:scale-105 transition-all shadow-lg shadow-primary/20 uppercase text-xs tracking-widest">
                                Join Guild
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    )
}
