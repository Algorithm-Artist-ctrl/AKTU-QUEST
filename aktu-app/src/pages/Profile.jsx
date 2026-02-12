import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useGame } from '../context/GameContext'
import { useToast } from '../context/ToastContext'
import AvatarDisplay, { DEFAULT_CONFIG } from '../components/AvatarDisplay'
import AvatarBuilder from '../components/AvatarBuilder'
import { supabase } from '../lib/supabase'

const BRANCHES = [
    { id: 'CSE', name: 'Computer Science', icon: 'code' },
    { id: 'IT', name: 'Information Technology', icon: 'computer' },
    { id: 'AI', name: 'Artificial Intelligence', icon: 'psychology' },
    { id: 'DS', name: 'Data Science', icon: 'analytics' },
    { id: 'ECE', name: 'Electronics & Comm.', icon: 'sensors' },
    { id: 'EE', name: 'Electrical Engineering', icon: 'electrical_services' },
    { id: 'ME', name: 'Mechanical Engineering', icon: 'precision_manufacturing' },
    { id: 'CE', name: 'Civil Engineering', icon: 'construction' },
]

const YEARS = [
    { id: 1, name: '1st Year' },
    { id: 2, name: '2nd Year' },
    { id: 3, name: '3rd Year' },
    { id: 4, name: '4th Year' },
]

export default function Profile() {
    const { profile, user, refreshProfile } = useAuth()
    const { inventory = [] } = useGame()
    const { addToast } = useToast()

    // Avatar builder modal state
    const [avatarBuilderOpen, setAvatarBuilderOpen] = useState(false)

    // Academic editing state
    const [editingAcademic, setEditingAcademic] = useState(false)
    const [editBranch, setEditBranch] = useState('')
    const [editYear, setEditYear] = useState('')
    const [editSemester, setEditSemester] = useState('')
    const [editGender, setEditGender] = useState('')
    const [savingAcademic, setSavingAcademic] = useState(false)

    const startEditing = () => {
        setEditBranch(profile?.branch || '')
        setEditYear(profile?.year || '')
        setEditSemester(profile?.semester || '')
        setEditGender(profile?.gender || '')
        setEditingAcademic(true)
    }

    const getSemesterOptions = (year) => {
        if (!year) return []
        const y = Number(year)
        return [
            { id: (y - 1) * 2 + 1, name: `Semester ${(y - 1) * 2 + 1}` },
            { id: (y - 1) * 2 + 2, name: `Semester ${(y - 1) * 2 + 2}` },
        ]
    }

    const handleSaveAcademicInfo = async () => {
        if (!user) return
        setSavingAcademic(true)
        try {
            const { error } = await supabase
                .from('profiles')
                .update({
                    branch: editBranch || null,
                    year: editYear ? Number(editYear) : null,
                    semester: editSemester ? Number(editSemester) : null,
                    gender: editGender || null,
                })
                .eq('id', user.id)

            if (error) throw error
            if (refreshProfile) await refreshProfile()
            addToast('Academic info updated!', 'success')
            setEditingAcademic(false)
        } catch (err) {
            console.error('Save academic info error:', err)
            addToast('Failed to update. Please try again.', 'error')
        } finally {
            setSavingAcademic(false)
        }
    }

    const handleSaveAvatar = async (newConfig) => {
        if (!user) return
        const { error } = await supabase
            .from('profiles')
            .update({
                avatar_config: newConfig,
                gender: newConfig.gender || null,
            })
            .eq('id', user.id)
        if (error) throw error
        if (refreshProfile) await refreshProfile()
        addToast('Character updated!', 'success')
    }

    // Safe access to profile data
    const userProfile = profile || {
        display_name: "Loading...",
        level: 1,
        xp: 0,
        streak: 0,
        rank: 0,
        branch: "CSE",
        avatar_config: null,
        gender: null,
    }

    const avatarConfig = userProfile.avatar_config || DEFAULT_CONFIG

    const BADGES = [
        { id: 1, name: "Novice", icon: "school", desc: "Reach Level 5", unlocked: (userProfile.level || 1) >= 5 },
        { id: 2, name: "Apprentice", icon: "auto_stories", desc: "Reach Level 10", unlocked: (userProfile.level || 1) >= 10 },
        { id: 3, name: "Scholar", icon: "psychology", desc: "Reach 2000 XP", unlocked: (userProfile.xp || 0) >= 2000 },
        { id: 4, name: "Grandmaster", icon: "military_tech", desc: "Reach Level 50", unlocked: (userProfile.level || 1) >= 50 },
        { id: 5, name: "Dedication", icon: "bolt", desc: "7-day streak", unlocked: (userProfile.streak || 0) >= 7 },
        { id: 6, name: "Night Owl", icon: "bedtime", desc: "Login after midnight", unlocked: false },
    ]

    return (
        <div className="min-h-screen bg-background-dark text-white font-grotesk grid-bg relative overflow-hidden flex">
            {/* Sidebar Navigation (Manual for now, should use Layout in future) */}
            <aside className="w-20 bg-background-dark/90 border-r border-primary/10 flex flex-col items-center py-6 gap-6 z-20 shrink-0">
                <Link to="/dashboard" className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-400 hover:bg-primary/10 hover:text-primary transition-colors">
                    <span className="material-icons">dashboard</span>
                </Link>
                <Link to="/leaderboard" className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-400 hover:bg-primary/10 hover:text-primary transition-colors">
                    <span className="material-icons">emoji_events</span>
                </Link>
                <Link to="/profile" className="w-10 h-10 rounded-lg flex items-center justify-center bg-primary/10 text-primary transition-colors">
                    <span className="material-icons">person</span>
                </Link>
                <Link to="/settings" className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-400 hover:bg-primary/10 hover:text-primary transition-colors">
                    <span className="material-icons">settings</span>
                </Link>
            </aside>

            <main className="flex-1 p-8 overflow-y-auto relative z-10">
                {/* Header */}
                <header className="mb-8">
                    <h1 className="text-3xl font-black tracking-tight mb-2">My Character</h1>
                    <p className="text-slate-400 text-sm">Manage your identity and view your achievements.</p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column: Avatar & Core Stats */}
                    <div className="space-y-6">
                        <div className="bg-slate-800/50 border border-white/5 rounded-2xl p-6 backdrop-blur-sm text-center relative overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

                            {/* Emote Character Avatar */}
                            <div className="relative inline-block mb-4">
                                <div className="relative">
                                    <div className="absolute -inset-2 bg-primary/20 rounded-full blur-lg opacity-50"></div>
                                    <AvatarDisplay
                                        config={avatarConfig}
                                        size={140}
                                        className="relative rounded-full border-4 border-primary"
                                    />
                                </div>
                            </div>

                            {/* Edit Character Button */}
                            <button
                                onClick={() => setAvatarBuilderOpen(true)}
                                className="mb-4 px-4 py-2 bg-primary/10 border border-primary/20 rounded-lg text-primary text-xs font-bold uppercase tracking-wider hover:bg-primary/20 transition-all flex items-center gap-2 mx-auto"
                            >
                                <span className="material-icons text-sm">edit</span>
                                Edit Character
                            </button>

                            <h2 className="text-2xl font-black">{userProfile.display_name || "Hero"}</h2>
                            <p className="text-primary font-bold text-sm tracking-widest uppercase mb-4">{userProfile.branch || "General"} Student</p>

                            <div className="flex justify-center gap-4 text-center">
                                <div>
                                    <div className="text-2xl font-black">{userProfile.level || 1}</div>
                                    <div className="text-[10px] uppercase text-slate-500 font-bold">Level</div>
                                </div>
                                <div className="w-px bg-white/10"></div>
                                <div>
                                    <div className="text-2xl font-black">#{userProfile.rank || 0}</div>
                                    <div className="text-[10px] uppercase text-slate-500 font-bold">Rank</div>
                                </div>
                                <div className="w-px bg-white/10"></div>
                                <div>
                                    <div className="text-2xl font-black">{userProfile.streak || 0}</div>
                                    <div className="text-[10px] uppercase text-slate-500 font-bold">Streak</div>
                                </div>
                            </div>
                        </div>

                        {/* Academic Info — Editable */}
                        <div className="bg-slate-800/50 border border-white/5 rounded-2xl p-6 backdrop-blur-sm">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Academic Info</h3>
                                {!editingAcademic ? (
                                    <button onClick={startEditing} className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">
                                        <span className="material-icons text-sm">edit</span> Edit
                                    </button>
                                ) : (
                                    <button onClick={() => setEditingAcademic(false)} className="text-xs font-bold text-slate-500 hover:text-white transition-colors">
                                        Cancel
                                    </button>
                                )}
                            </div>

                            {!editingAcademic ? (
                                /* --- Display Mode --- */
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                                        <span className="material-icons text-primary text-lg">wc</span>
                                        <div>
                                            <div className="text-[10px] uppercase text-slate-500 tracking-widest">Gender</div>
                                            <div className="font-bold text-sm capitalize">{userProfile.gender || 'Not set'}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                                        <span className="material-icons text-primary text-lg">school</span>
                                        <div>
                                            <div className="text-[10px] uppercase text-slate-500 tracking-widest">Branch</div>
                                            <div className="font-bold text-sm">{BRANCHES.find(b => b.id === userProfile.branch)?.name || userProfile.branch || 'Not set'}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                                        <span className="material-icons text-primary text-lg">calendar_month</span>
                                        <div>
                                            <div className="text-[10px] uppercase text-slate-500 tracking-widest">Year</div>
                                            <div className="font-bold text-sm">{YEARS.find(y => y.id === userProfile.year)?.name || (userProfile.year ? `Year ${userProfile.year}` : 'Not set')}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                                        <span className="material-icons text-primary text-lg">menu_book</span>
                                        <div>
                                            <div className="text-[10px] uppercase text-slate-500 tracking-widest">Semester</div>
                                            <div className="font-bold text-sm">{userProfile.semester ? `Semester ${userProfile.semester}` : 'Not set'}</div>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                /* --- Edit Mode --- */
                                <div className="space-y-4">
                                    {/* Gender Select */}
                                    <div>
                                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Gender</label>
                                        <select
                                            value={editGender}
                                            onChange={(e) => setEditGender(e.target.value)}
                                            className="w-full px-4 py-3 bg-background-dark border border-white/10 rounded-xl text-white focus:border-primary focus:outline-none transition-colors appearance-none cursor-pointer"
                                        >
                                            <option value="">Select Gender</option>
                                            <option value="male">Male</option>
                                            <option value="female">Female</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>

                                    {/* Branch Select */}
                                    <div>
                                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Branch</label>
                                        <select
                                            value={editBranch}
                                            onChange={(e) => setEditBranch(e.target.value)}
                                            className="w-full px-4 py-3 bg-background-dark border border-white/10 rounded-xl text-white focus:border-primary focus:outline-none transition-colors appearance-none cursor-pointer"
                                        >
                                            <option value="">Select Branch</option>
                                            {BRANCHES.map(b => (
                                                <option key={b.id} value={b.id}>{b.name} ({b.id})</option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Year Select */}
                                    <div>
                                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Year</label>
                                        <select
                                            value={editYear}
                                            onChange={(e) => {
                                                setEditYear(e.target.value)
                                                setEditSemester('')  // Reset semester when year changes
                                            }}
                                            className="w-full px-4 py-3 bg-background-dark border border-white/10 rounded-xl text-white focus:border-primary focus:outline-none transition-colors appearance-none cursor-pointer"
                                        >
                                            <option value="">Select Year</option>
                                            {YEARS.map(y => (
                                                <option key={y.id} value={y.id}>{y.name}</option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Semester Select — dynamic based on year */}
                                    <div>
                                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Semester</label>
                                        <select
                                            value={editSemester}
                                            onChange={(e) => setEditSemester(e.target.value)}
                                            disabled={!editYear}
                                            className="w-full px-4 py-3 bg-background-dark border border-white/10 rounded-xl text-white focus:border-primary focus:outline-none transition-colors appearance-none cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                                        >
                                            <option value="">{editYear ? 'Select Semester' : 'Select year first'}</option>
                                            {getSemesterOptions(editYear).map(s => (
                                                <option key={s.id} value={s.id}>{s.name}</option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Save Button */}
                                    <button
                                        onClick={handleSaveAcademicInfo}
                                        disabled={savingAcademic}
                                        className="w-full py-3 bg-primary text-background-dark rounded-xl font-black uppercase tracking-widest text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50"
                                    >
                                        {savingAcademic ? (
                                            <><span className="animate-spin material-icons text-sm">sync</span> Saving...</>
                                        ) : (
                                            <><span className="material-icons text-sm">save</span> Save Changes</>
                                        )}
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Skill Tree (Dynamic) */}
                        <SkillTree />
                    </div>

                    {/* Middle Column: Badges & Activity */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Badges */}
                        <div className="bg-slate-800/50 border border-white/5 rounded-2xl p-6 backdrop-blur-sm">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Badges & Achievements</h3>
                                <span className="text-xs text-primary font-bold">{BADGES.filter(b => b.unlocked).length} / {BADGES.length} Unlocked</span>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {BADGES.map(badge => (
                                    <div key={badge.id} className={`p-4 rounded-xl border flex items-center gap-3 transition-all ${badge.unlocked
                                        ? 'bg-primary/5 border-primary/20 hover:bg-primary/10'
                                        : 'bg-background-dark border-white/5 opacity-50 grayscale'
                                        }`}>
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${badge.unlocked ? 'bg-primary text-background-dark' : 'bg-slate-700 text-slate-500'
                                            }`}>
                                            <span className="material-icons text-lg">{badge.icon}</span>
                                        </div>
                                        <div>
                                            <div className="font-bold text-sm leading-tight">{badge.name}</div>
                                            <div className="text-[10px] text-slate-400 leading-tight mt-1">{badge.desc}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Recent Activity (Mocked for now as we don't have activity log table yet) */}
                        <div className="bg-slate-800/50 border border-white/5 rounded-2xl p-6 backdrop-blur-sm">
                            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Quest Log</h3>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                                    <div className="flex-1">
                                        <div className="text-sm font-bold text-slate-200">Joined AKTU Quest</div>
                                        <div className="text-xs text-slate-500">Welcome to the journey!</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>


            </main >

            {/* Avatar Builder Modal */}
            < AvatarBuilder
                isOpen={avatarBuilderOpen}
                onClose={() => setAvatarBuilderOpen(false)
                }
                initialConfig={avatarConfig}
                onSave={handleSaveAvatar}
            />
        </div >
    )
}
