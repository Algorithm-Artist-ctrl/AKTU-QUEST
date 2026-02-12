import { Link } from 'react-router-dom'

export default function Footer() {
    return (
        <footer className="bg-background-dark border-t border-white/5 py-12 text-sm text-slate-500">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    <div>
                        <Link to="/" className="flex items-center gap-2">
                            <span className="material-icons text-primary">bolt</span>
                            <span className="text-xl font-black text-white tracking-tighter">AKTU<span className="text-primary">QUEST</span></span>
                        </Link>
                        <p className="mt-4 text-slate-400 text-xs leading-relaxed">Level up your engineering degree with gamified learning. Conquer the syllabus, one quest at a time.</p>
                    </div>
                    <div>
                        <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-4">Quick Links</h4>
                        <div className="flex flex-col gap-2">
                            <Link className="hover:text-primary transition-colors" to="/dashboard">Skill Trees</Link>
                            <Link className="hover:text-primary transition-colors" to="/quest">Quest</Link>
                            <Link className="hover:text-primary transition-colors" to="/subjects">Subjects</Link>
                            <Link className="hover:text-primary transition-colors" to="/notes">Library</Link>
                            <Link className="hover:text-primary transition-colors" to="/papers">Battle Ground</Link>
                            <Link className="hover:text-primary transition-colors" to="/leaderboard">Rankings</Link>
                            <Link className="hover:text-primary transition-colors" to="/shop">Item Shop</Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-4">Community</h4>
                        <div className="flex gap-3 mb-4">
                            <a className="w-10 h-10 rounded bg-white/5 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all" href="https://github.com/aktuquest" target="_blank" rel="noopener noreferrer">
                                <span className="material-icons">code</span>
                            </a>
                            <a className="w-10 h-10 rounded bg-white/5 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all" href="mailto:support@aktuquest.com">
                                <span className="material-icons">mail</span>
                            </a>
                        </div>
                        <div className="flex flex-col gap-2">
                            <Link className="hover:text-primary transition-colors" to="/about">About</Link>
                            <Link className="hover:text-primary transition-colors" to="/faq">FAQ</Link>
                            <Link className="hover:text-primary transition-colors" to="/help">Help Center</Link>
                            <Link className="hover:text-primary transition-colors" to="/terms">Terms of Play</Link>
                            <Link className="hover:text-primary transition-colors" to="/privacy">Privacy Scrolls</Link>
                        </div>
                    </div>
                </div>
                <div className="border-t border-white/5 pt-6 text-center text-slate-600 text-xs font-bold tracking-widest uppercase">
                    © {new Date().getFullYear()} AKTU Quest — All Rights Reserved.
                </div>
            </div>
        </footer>
    )
}
