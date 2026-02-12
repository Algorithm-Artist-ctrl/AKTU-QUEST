import { Link } from 'react-router-dom'

export default function NotFound() {
    return (
        <div className="min-h-screen bg-background-dark text-white flex items-center justify-center relative overflow-hidden">
            {/* Background effects */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-500/5 rounded-full blur-[120px]"></div>
            </div>

            <div className="relative z-10 text-center px-6 max-w-2xl">
                {/* Glitch-style 404 */}
                <div className="relative mb-8">
                    <h1 className="text-[200px] font-black leading-none text-slate-800/50 select-none">404</h1>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="material-icons text-8xl text-red-500/50 animate-pulse">error_outline</span>
                    </div>
                </div>

                <h2 className="text-3xl font-black uppercase tracking-tight mb-4">
                    Quest <span className="text-red-400 italic">Not Found</span>
                </h2>
                <p className="text-slate-400 mb-10 max-w-md mx-auto leading-relaxed">
                    This dungeon doesn't exist on the map. You may have taken a wrong turn, or this quest has been removed.
                </p>

                <div className="flex flex-wrap gap-4 justify-center">
                    <Link to="/dashboard" className="px-8 py-4 bg-primary text-background-dark rounded-xl font-black uppercase tracking-widest hover:scale-105 transition-all shadow-[0_0_20px_rgba(19,236,91,0.3)] flex items-center gap-2">
                        <span className="material-icons">home</span>
                        Return to Base
                    </Link>
                    <Link to="/" className="px-8 py-4 bg-white/5 border border-white/10 rounded-xl font-bold uppercase tracking-widest hover:bg-white/10 transition-all flex items-center gap-2">
                        <span className="material-icons">explore</span>
                        Landing Page
                    </Link>
                </div>

                {/* Quick Links */}
                <div className="mt-12 flex flex-wrap gap-3 justify-center">
                    {[
                        { label: 'Subjects', to: '/subjects', icon: 'school' },
                        { label: 'Library', to: '/notes', icon: 'menu_book' },
                        { label: 'Rankings', to: '/leaderboard', icon: 'leaderboard' },
                        { label: 'Help', to: '/help', icon: 'support_agent' },
                    ].map((link, i) => (
                        <Link key={i} to={link.to} className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-bold uppercase tracking-wider hover:bg-primary/10 hover:border-primary/30 hover:text-primary transition-all flex items-center gap-2">
                            <span className="material-icons text-sm">{link.icon}</span>
                            {link.label}
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    )
}
