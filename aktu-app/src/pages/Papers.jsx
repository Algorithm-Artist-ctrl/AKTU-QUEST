import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useGame } from '../context/GameContext'
import { useToast } from '../context/ToastContext'
import { supabase } from '../lib/supabase'


export default function Papers() {
    const { user, profile } = useAuth()
    const { addToast } = useToast()

    // Filters
    const [activeTab, setActiveTab] = useState("all") // 'all', '1', '2', '3', '4' (years)
    const [searchQuery, setSearchQuery] = useState("")

    // Data
    const [papers, setPapers] = useState([])
    const [loading, setLoading] = useState(false)
    const [unlockedResources, setUnlockedResources] = useState(new Set())

    // Modal State
    const [selectedPaper, setSelectedPaper] = useState(null)

    useEffect(() => {
        fetchPapers()
        fetchUnlocked()
    }, [activeTab, user])

    async function fetchPapers() {
        setLoading(true)
        try {
            let query = supabase
                .from('resources')
                .select('*')
                .in('type', ['paper', 'pyq_text']) // Fetch both types
                .order('created_at', { ascending: false })

            if (activeTab !== 'all') {
                // If year is set in DB, use it. ingested PDFs might need year parsing update later.
                // For now, if year is null, it shows in 'all'. 
                query = query.eq('year', parseInt(activeTab))
            }

            const { data, error } = await query
            if (error) throw error
            setPapers(data || [])
        } catch (err) {
            console.error("Error fetching papers:", err)
            addToast("Failed to load papers", "error")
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
        } catch (err) { }
    }

    const filteredPapers = papers.filter(paper =>
        paper.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        paper.subject?.toLowerCase().includes(searchQuery.toLowerCase())
    )

    const handleUnlock = async (paper) => {
        if (profile.gold < paper.price_gold) {
            addToast(`Not enough gold! Need ${paper.price_gold - profile.gold} more.`, "warning")
            return
        }

        try {
            const { error: updateError } = await supabase
                .from('profiles')
                .update({ gold: profile.gold - paper.price_gold })
                .eq('id', user.id)
            if (updateError) throw updateError

            const { error: resourceError } = await supabase
                .from('user_resources')
                .insert({ user_id: user.id, resource_id: paper.id })
            if (resourceError) throw resourceError

            setUnlockedResources(prev => new Set(prev).add(paper.id))
            addToast("Paper Unlocked!", "success")

        } catch (err) {
            addToast("Transaction failed", "error")
        }
    }

    const handleDownload = (paper) => {
        if (paper.price_gold > 0 && !unlockedResources.has(paper.id)) {
            handleUnlock(paper)
            return
        }

        if (paper.type === 'pyq_text') {
            setSelectedPaper(paper) // Open Modal
            return
        }

        if (paper.url && paper.url !== '#' && paper.url !== 'local') {
            window.open(paper.url, '_blank')
            addToast("Opening paper...", "info")
        } else {
            addToast("Paper link not available.", "info")
        }
    }

    return (
        <div className="min-h-screen bg-background-dark text-white flex font-sans">
            {/* Sidebar */}
            <aside className="w-72 bg-background-dark/95 border-r border-white/5 flex flex-col shrink-0 h-screen sticky top-0 backdrop-blur-xl">
                <div className="p-6">
                    <h2 className="text-xl font-black uppercase tracking-widest text-primary mb-8 px-2">Archives</h2>
                    <nav className="space-y-2">
                        <button
                            onClick={() => setActiveTab('all')}
                            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all group ${activeTab === 'all'
                                ? 'bg-primary/20 text-white shadow-lg shadow-primary/10'
                                : 'text-slate-400 hover:text-white hover:bg-white/5'
                                }`}
                        >
                            <span className={`material-icons transition-colors ${activeTab === 'all' ? 'text-primary' : 'text-slate-500'}`}>inventory_2</span>
                            <span className="font-bold text-sm tracking-wide">All Papers</span>
                        </button>

                        {[1, 2, 3, 4].map(year => (
                            <button
                                key={year}
                                onClick={() => setActiveTab(String(year))}
                                className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all group ${activeTab === String(year)
                                    ? 'bg-primary/20 text-white shadow-lg shadow-primary/10'
                                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                <span className={`material-icons transition-colors ${activeTab === String(year) ? 'text-primary' : 'text-slate-500'}`}>folder</span>
                                <span className="font-bold text-sm tracking-wide">{year === 1 ? '1st' : year === 2 ? '2nd' : year === 3 ? '3rd' : '4th'} Year</span>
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
            <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
                <header className="px-8 py-6 border-b border-white/5 bg-background-dark/80 backdrop-blur-md sticky top-0 z-10 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-black uppercase tracking-tight mb-1">
                            Exam Papers
                        </h1>
                        <p className="text-slate-400 text-sm">Previous year questions & solutions</p>
                    </div>

                    <div className="relative w-96">
                        <span className="material-icons absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">search</span>
                        <input
                            type="text"
                            placeholder="Search papers..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all font-medium"
                        />
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-8 custom-scrollbar relative">
                    {loading ? (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="h-40 rounded-3xl bg-white/5 animate-pulse" />
                            ))}
                        </div>
                    ) : filteredPapers.length === 0 ? (
                        <div className="block text-center py-20 opacity-50">
                            <span className="material-icons text-6xl mb-4">folder_off</span>
                            <p className="text-xl font-bold">No papers found</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {filteredPapers.map((paper) => {
                                const isUnlocked = paper.price_gold === 0 || unlockedResources.has(paper.id)
                                const isText = paper.type === 'pyq_text'
                                return (
                                    <div key={paper.id} className="group bg-white/5 border border-white/5 rounded-3xl p-6 hover:border-primary/50 transition-all hover:bg-white/[0.07] flex items-center gap-6 relative overflow-hidden">

                                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-red-500/20 to-pink-500/20 flex items-center justify-center text-red-400 border border-white/5 shadow-inner shrink-0">
                                            <span className="material-icons text-4xl">
                                                {isText ? 'text_snippet' : 'description'}
                                            </span>
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="px-2 py-1 rounded bg-white/5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                                    {paper.subject}
                                                </span>
                                                {!isUnlocked && (
                                                    <span className="flex items-center gap-1 text-yellow-500 text-xs font-bold">
                                                        <span className="material-icons text-[12px]">lock</span>
                                                        {paper.price_gold}
                                                    </span>
                                                )}
                                            </div>
                                            <h3 className="font-bold text-lg mb-1 truncate group-hover:text-primary transition-colors">{paper.title}</h3>
                                            <p className="text-slate-500 text-xs mb-3">{paper.description || 'Previous Year Paper'}</p>

                                            <div className="flex items-center gap-3">
                                                <button
                                                    onClick={() => handleDownload(paper)}
                                                    className={`px-4 py-2 rounded-lg font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all ${isUnlocked
                                                        ? 'bg-primary text-background-dark hover:bg-primary-dark shadow-lg shadow-primary/20'
                                                        : 'bg-white/5 text-slate-400 hover:bg-yellow-500 hover:text-black'
                                                        }`}
                                                >
                                                    <span className="material-icons text-[16px]">
                                                        {isUnlocked ? (isText ? 'visibility' : 'download') : 'lock_open'}
                                                    </span>
                                                    {isUnlocked ? (isText ? 'Read Now' : 'Download') : 'Unlock'}
                                                </button>
                                                <span className="text-[10px] text-slate-500 flex items-center gap-1">
                                                    <span className="material-icons text-[12px]">star</span>
                                                    {paper.rating || 4.5}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    )}
                </div>
            </main>

            {/* Reading Modal */}
            {selectedPaper && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
                    <div className="bg-background-dark border border-white/10 w-full max-w-4xl h-[80vh] rounded-3xl overflow-hidden flex flex-col shadow-2xl animate-in fade-in zoom-in duration-200">
                        <header className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-white/5">
                            <div>
                                <h3 className="font-bold text-lg">{selectedPaper.title}</h3>
                                <p className="text-xs text-slate-400">{selectedPaper.subject}</p>
                            </div>
                            <button
                                onClick={() => setSelectedPaper(null)}
                                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors"
                            >
                                <span className="material-icons text-sm">close</span>
                            </button>
                        </header>
                        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar bg-black/20">
                            <pre className="whitespace-pre-wrap font-mono text-sm text-slate-300 leading-relaxed">
                                {selectedPaper.text_content}
                            </pre>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
