import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { supabase } from '../lib/supabase'


export default function Settings() {
    const { user, signOut } = useAuth()
    const { addToast } = useToast()
    const navigate = useNavigate()
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

    const [audioEnabled, setAudioEnabled] = useState(() => {
        return localStorage.getItem('aktu_audio_enabled') !== 'false'
    })
    const [notifications, setNotifications] = useState(true)
    const [aiPersona, setAiPersona] = useState(() => {
        return localStorage.getItem('aktu_ai_persona') || 'Mentor'
    })

    const handleSave = () => {
        localStorage.setItem('aktu_audio_enabled', audioEnabled)
        localStorage.setItem('aktu_notifications', notifications)
        localStorage.setItem('aktu_ai_persona', aiPersona)
        addToast("Settings saved successfully!", "success")
    }

    const handleSignOut = async () => {
        await signOut()
        navigate('/login')
        addToast("Logged out successfully.", "info")
    }

    const handleDeleteData = async () => {
        if (!user) return
        try {
            // Delete user's data from all tables
            await supabase.from('user_inventory').delete().eq('user_id', user.id)
            await supabase.from('user_quests').delete().eq('user_id', user.id)
            await supabase.from('user_unit_progress').delete().eq('user_id', user.id)
            await supabase.from('user_resources').delete().eq('user_id', user.id)
            // Reset profile to defaults
            await supabase.from('profiles').update({
                xp: 0, level: 1, gold: 100, streak: 0,
                branch: null, year: null, semester: null,
            }).eq('id', user.id)

            localStorage.clear()
            addToast('All character data has been deleted.', 'success')
            setShowDeleteConfirm(false)
            await signOut()
            navigate('/login')
        } catch (err) {
            console.error('Delete error:', err)
            addToast('Failed to delete data. Please try again.', 'error')
        }
    }

    return (
        <div className="min-h-screen bg-background-dark text-white font-grotesk grid-bg relative overflow-hidden flex">
            {/* Sidebar Navigation */}
            <aside className="w-20 bg-background-dark/90 border-r border-primary/10 flex flex-col items-center py-6 gap-6 z-20">
                <Link to="/dashboard" className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-400 hover:bg-primary/10 hover:text-primary transition-colors">
                    <span className="material-icons">dashboard</span>
                </Link>
                <Link to="/leaderboard" className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-400 hover:bg-primary/10 hover:text-primary transition-colors">
                    <span className="material-icons">emoji_events</span>
                </Link>
                <Link to="/profile" className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-400 hover:bg-primary/10 hover:text-primary transition-colors">
                    <span className="material-icons">person</span>
                </Link>
                <Link to="/settings" className="w-10 h-10 rounded-lg flex items-center justify-center bg-primary/10 text-primary transition-colors">
                    <span className="material-icons">settings</span>
                </Link>
            </aside>

            <main className="flex-1 p-8 overflow-y-auto relative z-10 max-w-3xl mx-auto">
                {/* Header */}
                <header className="mb-12 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-800/50 border border-white/10 mb-6">
                        <span className="material-icons text-3xl text-slate-400">tune</span>
                    </div>
                    <h1 className="text-4xl font-black tracking-tight mb-2">System Configuration</h1>
                    <p className="text-slate-400 text-sm">Customize your AKTU Quest experience.</p>
                </header>

                <div className="space-y-8">
                    {/* Audio & Visuals */}
                    <section className="bg-slate-800/50 border border-white/5 rounded-2xl p-6 backdrop-blur-sm">
                        <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-6 flex items-center gap-2">
                            <span className="material-icons text-sm">equalizer</span> Audio & Visuals
                        </h2>

                        <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="font-bold text-slate-200">Sound Effects</h3>
                                    <p className="text-xs text-slate-500">Enable menu sounds and quest SFX</p>
                                </div>
                                <button
                                    onClick={() => setAudioEnabled(!audioEnabled)}
                                    className={`w-12 h-6 rounded-full transition-colors relative ${audioEnabled ? 'bg-primary' : 'bg-slate-700'}`}
                                >
                                    <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${audioEnabled ? 'left-7' : 'left-1'}`}></div>
                                </button>
                            </div>

                            <div className="flex items-center justify-between opacity-50 pointer-events-none">
                                <div>
                                    <h3 className="font-bold text-slate-200">High Fidelity Mode</h3>
                                    <p className="text-xs text-slate-500">Enable advanced particle effects (GPU Intensive)</p>
                                </div>
                                <div className="text-xs font-bold text-slate-500 uppercase">Coming Soon</div>
                            </div>
                        </div>
                    </section>

                    {/* AI & Learning */}
                    <section className="bg-slate-800/50 border border-white/5 rounded-2xl p-6 backdrop-blur-sm">
                        <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-6 flex items-center gap-2">
                            <span className="material-icons text-sm">psychology</span> AI Tutor Settings
                        </h2>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Tutor Persona</label>
                                <div className="grid grid-cols-3 gap-3">
                                    {['Mentor', 'Drill Sergeant', 'Peer'].map(p => (
                                        <button
                                            key={p}
                                            onClick={() => setAiPersona(p)}
                                            className={`py-3 rounded-lg border text-sm font-bold transition-all ${aiPersona === p
                                                ? 'bg-primary/20 border-primary text-primary'
                                                : 'bg-slate-900/50 border-white/5 text-slate-500 hover:border-white/20'
                                                }`}
                                        >
                                            {p}
                                        </button>
                                    ))}
                                </div>
                                <p className="text-xs text-slate-500 mt-2 italic">
                                    Changes the tone of AI responses to match your preference.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Account */}
                    <section className="bg-slate-800/50 border border-white/5 rounded-2xl p-6 backdrop-blur-sm">
                        <h2 className="text-sm font-bold uppercase tracking-widest text-red-400 mb-6 flex items-center gap-2">
                            <span className="material-icons text-sm">manage_accounts</span> Account Zone
                        </h2>

                        <div className="space-y-4">
                            <button
                                onClick={handleSignOut}
                                className="w-full py-4 rounded-xl border border-white/10 hover:bg-white/5 text-slate-300 font-bold transition-colors flex items-center justify-center gap-2"
                            >
                                <span className="material-icons">logout</span> Sign Out
                            </button>
                            <button
                                onClick={() => setShowDeleteConfirm(true)}
                                className="w-full py-4 rounded-xl border border-red-500/20 text-red-500/50 font-bold transition-colors text-sm hover:bg-red-500/10 hover:text-red-400"
                            >
                                Delete Character Data (Permanent)
                            </button>
                        </div>

                        {/* Delete Confirmation Modal */}
                        {showDeleteConfirm && (
                            <div className="mt-4 p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
                                <p className="text-sm text-red-400 mb-4 font-bold">⚠️ This will permanently delete all your XP, inventory, quest progress, and study data. This action cannot be undone.</p>
                                <div className="flex gap-3">
                                    <button
                                        onClick={handleDeleteData}
                                        className="flex-1 py-3 bg-red-500 text-white rounded-lg font-bold text-sm hover:bg-red-600 transition-colors"
                                    >
                                        Yes, Delete Everything
                                    </button>
                                    <button
                                        onClick={() => setShowDeleteConfirm(false)}
                                        className="flex-1 py-3 bg-white/5 border border-white/10 rounded-lg font-bold text-sm hover:bg-white/10 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        )}
                    </section>

                    <div className="flex justify-end">
                        <button
                            onClick={handleSave}
                            className="px-8 py-3 bg-primary text-background-dark font-black uppercase tracking-widest rounded-lg hover:opacity-90 transition-opacity shadow-[0_0_20px_rgba(19,236,91,0.3)]"
                        >
                            Save Configuration
                        </button>
                    </div>
                </div>

                {/* AI Tutor */}

            </main>
        </div>
    )
}
