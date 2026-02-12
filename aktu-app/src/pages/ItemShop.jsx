import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useGame } from '../context/GameContext'
import { useToast } from '../context/ToastContext'
import { supabase } from '../lib/supabase'


export default function ItemShop() {
    const { user, profile, refreshProfile } = useAuth()
    const { inventory, playSound } = useGame()
    const { addToast } = useToast()
    const [items, setItems] = useState([])
    const [loading, setLoading] = useState(true)
    const [activeCategory, setActiveCategory] = useState('all')
    const [purchasing, setPurchasing] = useState(null)

    const categories = [
        { id: 'all', label: 'All Items', icon: 'inventory_2' },
        { id: 'avatar', label: 'Avatars', icon: 'face' },
        { id: 'badge', label: 'Badges', icon: 'military_tech' },
        { id: 'boost', label: 'Boosts', icon: 'bolt' },
        { id: 'cosmetic', label: 'Cosmetics', icon: 'palette' },
    ]

    useEffect(() => {
        fetchItems()
    }, [])

    async function fetchItems() {
        try {
            const { data, error } = await supabase
                .from('items')
                .select('*')
                .order('price', { ascending: true })

            if (error) throw error
            setItems(data || [])
        } catch (err) {
            console.error('Error fetching items:', err)
            // Fallback items if table is empty or doesn't exist
            setItems([
                { id: '1', name: 'XP Booster', description: 'Double XP for your next 3 quests', price: 200, category: 'boost', icon: 'bolt', rarity: 'rare' },
                { id: '2', name: 'Night Owl Badge', description: 'Show off your late-night study sessions', price: 150, category: 'badge', icon: 'bedtime', rarity: 'common' },
                { id: '3', name: 'Scholar Frame', description: 'Premium avatar frame for top students', price: 500, category: 'cosmetic', icon: 'auto_awesome', rarity: 'epic' },
                { id: '4', name: 'Streak Shield', description: 'Protects your streak if you miss a day', price: 300, category: 'boost', icon: 'shield', rarity: 'rare' },
                { id: '5', name: 'Code Warrior Avatar', description: 'Exclusive programmer-themed avatar', price: 400, category: 'avatar', icon: 'code', rarity: 'epic' },
                { id: '6', name: 'Golden Quill', description: 'Marks your notes with a golden seal', price: 100, category: 'cosmetic', icon: 'edit', rarity: 'common' },
                { id: '7', name: 'Grandmaster Title', description: 'Display the legendary Grandmaster title', price: 1000, category: 'badge', icon: 'emoji_events', rarity: 'legendary' },
                { id: '8', name: 'Focus Aura', description: 'Beautiful particle effect on your profile', price: 250, category: 'cosmetic', icon: 'blur_on', rarity: 'rare' },
            ])
        } finally {
            setLoading(false)
        }
    }

    const handlePurchase = async (item) => {
        const gold = profile?.gold || 0
        if (gold < item.price) {
            addToast(`Not enough gold! You need ${item.price - gold} more.`, 'error')
            playSound('error')
            return
        }

        // Check if already owned
        const owned = inventory?.some(inv => inv.id === item.id || inv.name === item.name)
        if (owned) {
            addToast('You already own this item!', 'error')
            return
        }

        setPurchasing(item.id)
        try {
            // Deduct gold
            const { error: goldError } = await supabase
                .from('profiles')
                .update({ gold: gold - item.price })
                .eq('id', user.id)

            if (goldError) throw goldError

            // Add to inventory
            const { error: invError } = await supabase
                .from('user_inventory')
                .insert({ user_id: user.id, item_id: item.id })

            if (invError) throw invError

            playSound('success')
            addToast(`Purchased ${item.name} for ${item.price} gold!`, 'success')
            await refreshProfile()
        } catch (err) {
            console.error('Purchase error:', err)
            addToast('Purchase failed. Please try again.', 'error')
        } finally {
            setPurchasing(null)
        }
    }

    const getRarityStyles = (rarity) => {
        const styles = {
            common: { bg: 'bg-slate-500/10', border: 'border-slate-500/20', text: 'text-slate-400', label: 'Common' },
            rare: { bg: 'bg-blue-500/10', border: 'border-blue-500/20', text: 'text-blue-400', label: 'Rare' },
            epic: { bg: 'bg-purple-500/10', border: 'border-purple-500/20', text: 'text-purple-400', label: 'Epic' },
            legendary: { bg: 'bg-yellow-500/10', border: 'border-yellow-500/20', text: 'text-yellow-400', label: 'Legendary' },
        }
        return styles[rarity] || styles.common
    }

    const filteredItems = activeCategory === 'all'
        ? items
        : items.filter(i => i.category === activeCategory)

    const userGold = profile?.gold || 0

    return (
        <div className="min-h-screen bg-background-dark text-white font-grotesk grid-bg relative overflow-hidden flex">
            {/* Sidebar Navigation */}
            <aside className="w-20 bg-background-dark/90 border-r border-primary/10 flex flex-col items-center py-6 gap-6 z-20 shrink-0">
                <Link to="/dashboard" className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-400 hover:bg-primary/10 hover:text-primary transition-colors">
                    <span className="material-icons">dashboard</span>
                </Link>
                <Link to="/leaderboard" className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-400 hover:bg-primary/10 hover:text-primary transition-colors">
                    <span className="material-icons">emoji_events</span>
                </Link>
                <Link to="/profile" className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-400 hover:bg-primary/10 hover:text-primary transition-colors">
                    <span className="material-icons">person</span>
                </Link>
                <Link to="/shop" className="w-10 h-10 rounded-lg flex items-center justify-center bg-primary/10 text-primary transition-colors">
                    <span className="material-icons">shopping_bag</span>
                </Link>
            </aside>

            <main className="flex-1 p-8 overflow-y-auto relative z-10">
                {/* Header */}
                <header className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-black tracking-tight mb-2 flex items-center gap-3">
                            <span className="material-icons text-primary text-3xl">shopping_bag</span>
                            The Item Shop
                        </h1>
                        <p className="text-slate-400 text-sm">Spend your hard-earned gold on rare artifacts and power-ups.</p>
                    </div>
                    <div className="flex items-center gap-3 px-5 py-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
                        <span className="material-icons text-yellow-500">monetization_on</span>
                        <div>
                            <div className="text-xs text-yellow-500/70 font-bold uppercase tracking-widest">Your Gold</div>
                            <div className="text-xl font-black text-yellow-400">{userGold.toLocaleString()}</div>
                        </div>
                    </div>
                </header>

                {/* Category Tabs */}
                <div className="flex flex-wrap gap-2 mb-8">
                    {categories.map(cat => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            className={`px-5 py-2.5 rounded-xl font-bold uppercase tracking-wider text-sm transition-all flex items-center gap-2 ${activeCategory === cat.id
                                ? 'bg-primary text-background-dark'
                                : 'bg-white/5 hover:bg-white/10 text-slate-400'
                                }`}
                        >
                            <span className="material-icons text-sm">{cat.icon}</span>
                            {cat.label}
                        </button>
                    ))}
                </div>

                {/* Items Grid */}
                {loading ? (
                    <div className="flex justify-center p-20">
                        <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                    </div>
                ) : filteredItems.length === 0 ? (
                    <div className="text-center py-20">
                        <span className="material-icons text-6xl text-slate-700 mb-4 block">inventory_2</span>
                        <p className="text-slate-500 text-lg font-bold">No items in this category yet.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredItems.map((item) => {
                            const rarity = getRarityStyles(item.rarity)
                            const owned = inventory?.some(inv => inv.id === item.id || inv.name === item.name)
                            const canAfford = userGold >= item.price

                            return (
                                <div
                                    key={item.id}
                                    className={`group relative glass-panel rounded-2xl border ${rarity.border} p-6 hover:border-primary/40 transition-all hover:-translate-y-1 ${owned ? 'opacity-60' : ''}`}
                                >
                                    {/* Rarity Badge */}
                                    <div className={`absolute top-3 right-3 px-2 py-0.5 rounded-full ${rarity.bg} ${rarity.text} text-[10px] font-black uppercase tracking-widest`}>
                                        {rarity.label}
                                    </div>

                                    {/* Item Icon */}
                                    <div className={`w-16 h-16 rounded-xl ${rarity.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                        <span className={`material-icons text-3xl ${rarity.text}`}>{item.icon || 'inventory_2'}</span>
                                    </div>

                                    <h3 className="text-lg font-bold mb-1">{item.name}</h3>
                                    <p className="text-xs text-slate-400 mb-4 leading-relaxed">{item.description}</p>

                                    {/* Price & Buy */}
                                    <div className="flex items-center justify-between mt-auto">
                                        <div className="flex items-center gap-1.5">
                                            <span className="material-icons text-yellow-500 text-sm">monetization_on</span>
                                            <span className="font-black text-yellow-400">{item.price}</span>
                                        </div>
                                        {owned ? (
                                            <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg text-xs font-bold uppercase tracking-wider">
                                                Owned
                                            </span>
                                        ) : (
                                            <button
                                                onClick={() => handlePurchase(item)}
                                                disabled={!canAfford || purchasing === item.id}
                                                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${canAfford
                                                    ? 'bg-primary text-background-dark hover:opacity-90 active:scale-95'
                                                    : 'bg-slate-700 text-slate-500 cursor-not-allowed'
                                                    }`}
                                            >
                                                {purchasing === item.id ? (
                                                    <span className="material-icons animate-spin text-sm">sync</span>
                                                ) : canAfford ? 'Buy' : 'Need gold'}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}

            </main>
        </div>
    )
}
