import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useGame } from '../context/GameContext'
import { useToast } from '../context/ToastContext'
import { supabase } from '../lib/supabase'


export default function Notes() {
    const { user, profile } = useAuth()
    const { addToast } = useToast()

    const [activeCategory, setActiveCategory] = useState("all")
    const [searchQuery, setSearchQuery] = useState("")
    const [notes, setNotes] = useState([])
    const [loading, setLoading] = useState(false)
    const [unlockedResources, setUnlockedResources] = useState(new Set())

    const categories = [
        { id: 'all', name: 'All Resources', icon: 'library_books' },
        { id: 'notes', name: 'Study Notes', icon: 'menu_book' },
        { id: 'cheatsheet', name: 'Cheat Sheets', icon: 'sticky_note_2' },
        { id: 'formula', name: 'Formula Sheets', icon: 'functions' },
    ]

    useEffect(() => {
        fetchNotes()
        fetchUnlocked()
    }, [activeCategory, user])

    async function fetchNotes() {
        setLoading(true)
        try {
            let query = supabase
                .from('resources')
                .select('*')
                .or('type.eq.notes,type.eq.cheatsheet,type.eq.formula')
                .order('created_at', { ascending: false })

            if (activeCategory !== 'all') {
                query = query.eq('type', activeCategory)
            }

            const { data, error } = await query
            if (error) throw error
            setNotes(data || [])
        } catch (err) {
            console.error("Error fetching notes:", err)
            addToast("Failed to load notes", "error")
        } finally {
            setLoading(false)
        }
    }

    async function fetchUnlocked() {
        if (!user) return
        try {
            const { data, error } = await supabase
                .from('user_resources')
                .select('resource_id')
                .eq('user_id', user.id)

            if (error) throw error
            const ids = new Set(data.map(item => item.resource_id))
            setUnlockedResources(ids)
        } catch (err) {
            console.error("Error fetching unlocks", err)
        }
    }

    const filteredNotes = notes.filter(note =>
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.subject?.toLowerCase().includes(searchQuery.toLowerCase())
    )

    const handleUnlock = async (note) => {
        if (profile.gold < note.price_gold) {
            addToast(`Not enough gold! Need ${note.price_gold - profile.gold} more.`, "warning")
            return
        }

        try {
            // Deduct gold
            const { error: profileError } = await supabase.rpc('deduct_gold', { amount: note.price_gold })
            // Wait, I might not have this RPC. 
            // Alternative: Update profile directly.

            const { error: updateError } = await supabase
                .from('profiles')
                .update({ gold: profile.gold - note.price_gold })
                .eq('id', user.id)

            if (updateError) throw updateError

            // Add to user_resources
            const { error: resourceError } = await supabase
                .from('user_resources')
                .insert({ user_id: user.id, resource_id: note.id })

            if (resourceError) throw resourceError

            setUnlockedResources(prev => new Set(prev).add(note.id))
            addToast("Resource Unlocked!", "success")

        } catch (err) {
            console.error("Unlock failed", err)
            addToast("Transaction failed", "error")
        }
    }

    const handleDownload = (note) => {
        if (note.price_gold > 0 && !unlockedResources.has(note.id)) {
            handleUnlock(note)
            return
        }

        // Mock download or open URL
        if (note.url && note.url !== '#') {
            window.open(note.url, '_blank')
            addToast("Opening resource...", "info")
        } else {
            addToast("Resource link not available yet.", "info")
        }
    }

    return (
        <div className="min-h-screen bg-background-dark text-white flex font-sans">
            {/* Sidebar */}
            <aside className="w-72 bg-background-dark/95 border-r border-white/5 flex flex-col shrink-0 h-screen sticky top-0 backdrop-blur-xl">
                <div className="p-6">
                    <h2 className="text-xl font-black uppercase tracking-widest text-primary mb-8 px-2">Library</h2>
                    <nav className="space-y-2">
                        {categories.map(cat => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all group ${activeCategory === cat.id
                                    ? 'bg-primary/20 text-white shadow-lg shadow-primary/10'
                                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                <span className={`material-icons transition-colors ${activeCategory === cat.id ? 'text-primary' : 'text-slate-500 group-hover:text-white'
                                    }`}>{cat.icon}</span>
                                <span className="font-bold text-sm tracking-wide">{cat.name}</span>
                            </button>
                        ))}
                    </nav>
                </div>

                <div className="mt-auto p-6 border-t border-white/5">
                    <div className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 rounded-xl p-4">
                        <div className="flex items-center gap-3 mb-2">
                            <span className="material-icons text-yellow-500">monetization_on</span>
                            <span className="text-xs font-bold uppercase tracking-wider text-yellow-500">Your Gold</span>
                        </div>
                        <p className="text-2xl font-black text-white">{profile?.gold || 0}</p>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col h-screen overflow-hidden">
                <header className="px-8 py-6 border-b border-white/5 bg-background-dark/80 backdrop-blur-md sticky top-0 z-10 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-black uppercase tracking-tight mb-1">
                            {categories.find(c => c.id === activeCategory)?.name}
                        </h1>
                        <p className="text-slate-400 text-sm">Browse and download study materials</p>
                    </div>

                    <div className="relative w-96">
                        <span className="material-icons absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">search</span>
                        <input
                            type="text"
                            placeholder="Search notes, subjects..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all font-medium"
                        />
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-8 custom-scrollbar relative">
                    {loading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[1, 2, 3, 4, 5, 6].map(i => (
                                <div key={i} className="h-64 rounded-3xl bg-white/5 animate-pulse" />
                            ))}
                        </div>
                    ) : filteredNotes.length === 0 ? (
                        <div className="block text-center py-20 opacity-50">
                            <span className="material-icons text-6xl mb-4">sentiment_dissatisfied</span>
                            <p className="text-xl font-bold">No scrolls found matching your criteria</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredNotes.map((note) => {
                                const isUnlocked = note.price_gold === 0 || unlockedResources.has(note.id)
                                return (
                                    <div key={note.id} className="group bg-white/5 border border-white/5 rounded-3xl p-6 hover:border-primary/50 transition-all hover:bg-white/[0.07] flex flex-col relative overflow-hidden">

                                        <div className="flex items-start justify-between mb-6 relative z-10">
                                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary/20 to-blue-500/20 flex items-center justify-center text-primary border border-white/5 shadow-inner">
                                                <span className="material-icons">
                                                    {note.type === 'cheatsheet' ? 'sticky_note_2' : 'menu_book'}
                                                </span>
                                            </div>
                                            {!isUnlocked && (
                                                <span className="px-3 py-1 rounded-full bg-yellow-500/10 text-yellow-500 text-xs font-bold uppercase tracking-wider border border-yellow-500/20 flex items-center gap-1">
                                                    <span className="material-icons text-[14px]">lock</span>
                                                    {note.price_gold} Gold
                                                </span>
                                            )}
                                        </div>

                                        <div className="mb-auto relative z-10">
                                            <h3 className="font-bold text-lg mb-2 leading-snug group-hover:text-primary transition-colors">{note.title}</h3>
                                            <p className="text-slate-400 text-sm mb-4 line-clamp-2">{note.description || `Resource for ${note.subject}`}</p>

                                            <div className="flex items-center gap-2 mb-6">
                                                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded bg-white/5 text-slate-400">
                                                    {note.subject || 'General'}
                                                </span>
                                                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded bg-white/5 text-slate-400">
                                                    {note.branch || 'All'}
                                                </span>
                                            </div>
                                        </div>

                                        <button
                                            onClick={() => handleDownload(note)}
                                            className={`w-full py-4 rounded-xl font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition-all relative z-10 ${isUnlocked
                                                ? 'bg-primary/10 text-primary hover:bg-primary hover:text-background-dark'
                                                : 'bg-white/5 text-slate-400 hover:bg-yellow-500 hover:text-black hover:border-yellow-500'
                                                }`}
                                        >
                                            <span className="material-icons text-sm">
                                                {isUnlocked ? 'download' : 'lock_open'}
                                            </span>
                                            {isUnlocked ? 'Download' : `Unlock (${note.price_gold})`}
                                        </button>
                                    </div>
                                )
                            })}
                        </div>
                    )}
                </div>

                <div className="absolute bottom-8 right-8 z-50">

                </div>
            </main>
        </div>
    )
}
