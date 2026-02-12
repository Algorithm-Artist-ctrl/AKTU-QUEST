import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { useGame } from '../context/GameContext'

const avatarUrl = "https://lh3.googleusercontent.com/aida-public/AB6AXuCrt3eW-F_TTRyFS_RdHpnNJDlVHfDK6b36j1FfzymCWGGItX_-nTIy1beM4EkQ3NjLCcO8ClsUabxiOrYvOHIghND-Zje4XvIZyPwy50bP3ya5AiNvTkagrjFGA_Ps6eO2zDL4YNUDaZB80VYidHxdUxWTKm3ZC8qxatHQfX_6O2cltziOvL_LX7buC6GtvGvxNIGKo80hNyoPJzbgiL7373w8fYjp2ruGVoNnQjxsVATOcZpQu5qLdTlnclFRydmUHTyjgj1dg6rt"

const friendAvatars = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDfsHFbBw1O9lwkcWCAWOT-0fre6sCLGXqdBpxSpn22cjLSeCwajUFJgRoilTzVaVHZTG-AUlBcGO3bkC5uIuD-yKItBAQL7crZaC0I-Dc9JICOgjey_6xYNuLIvtCqimt9N-Jnbrp3hkUo70u4YPQ9Z_W8tLy5bqKD_wBClOQbAyz8MEm1l9LWR4nxS23HL2pgqG10M3FmMqqUoqdO2-f8tDPZUzT2ZwayFpo8YMqobSd7tZkj-e4l2MzTk6Waxuym0vF3UXZvfy_x",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuB3hOU_ZsObmarWOLIsZTEeLy7fUeM9vtNquo_gYbXIbIC5evS1T8UXLNUzRvwWYX1VVTtDe62RhrXns7cxEHHj8YDAgtEkc7Vm2sL0dmJwYvitNO-dKC4FuFWyNrTvIxhk1FXKy9uYM6UIo2Av2kQnltMWsypBj343QE_tXs3hkz0csvomiG4ZrbSiaxcjKrdcesxn9EpCFpaGCZ-8Ll8DNE1edZFXxvPb1FzPBZBbfIxM9PowZwTUGRPCz8XAiSqp_6XXcTF3sQZy",
]

const connections = [
    { from: { x: 148, y: 400 }, to: { x: 300, y: 280 } },
    { from: { x: 148, y: 430 }, to: { x: 350, y: 480 } },
    { from: { x: 348, y: 270 }, to: { x: 550, y: 230 } },
    { from: { x: 398, y: 490 }, to: { x: 600, y: 450 } },
    { from: { x: 598, y: 220 }, to: { x: 800, y: 210 } },
]

function UnitNode({ unit }) {
    const navigate = useNavigate()
    const { addToast } = useToast()
    const isLocked = unit.locked
    const isCompleted = unit.completed
    const isActive = unit.active || unit.unlocked

    const handleClick = () => {
        if (isLocked) {
            addToast(`Reach ${unit.status} to unlock ${unit.name}!`, 'error')
        } else {
            navigate('/quest')
        }
    }

    return (
        <div
            className={`absolute group ${isLocked ? 'grayscale' : ''}`}
            style={{ left: unit.x, top: unit.y }}
        >
            <div
                onClick={handleClick}
                className={`w-24 h-24 relative flex items-center justify-center ${isLocked ? 'cursor-not-allowed' : 'cursor-pointer'}`}
            >
                {/* Diamond bg */}
                <div className={`absolute inset-0 ${isCompleted ? 'bg-primary/20 border-primary/40'
                    : isActive ? 'bg-primary/10 border-primary/30'
                        : 'bg-white/5 border-white/10'
                    } rounded-xl rotate-45 border transition-all ${!isLocked && 'group-hover:border-primary/60 group-hover:scale-110'}`}></div>

                {/* Icon circle */}
                <div className={`z-10 rounded-full p-4 border transition-colors ${isCompleted ? 'bg-primary/20 border-primary'
                    : isActive ? 'bg-background-dark border-primary'
                        : 'bg-background-dark border-white/10'
                    }`}>
                    <span className={`material-icons text-3xl ${isCompleted ? 'text-primary'
                        : isActive ? 'text-primary'
                            : 'text-slate-500'
                        }`}>{unit.icon}</span>
                </div>

                {/* Progress ring for active */}
                {isActive && unit.progress && (
                    <svg className="absolute inset-0 w-24 h-24 -rotate-90 pointer-events-none">
                        <circle className="text-primary/10" cx="48" cy="48" fill="transparent" r="44" stroke="currentColor" strokeWidth="4" />
                        <circle
                            className="text-primary"
                            cx="48" cy="48" fill="transparent" r="44"
                            stroke="currentColor" strokeWidth="4"
                            strokeDasharray={`${(unit.progress / 100) * 276.46} 276.46`}
                            strokeLinecap="round"
                        />
                    </svg>
                )}

                {/* Completed checkmark */}
                {isCompleted && (
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center z-20">
                        <span className="material-icons text-background-dark text-sm">check</span>
                    </div>
                )}
            </div>

            {/* Label */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-center pointer-events-none">
                <div className="font-bold text-sm">{unit.name}</div>
                <div className={`text-[10px] ${isCompleted ? 'text-primary'
                    : isActive ? 'text-primary'
                        : isLocked ? 'text-slate-500'
                            : 'text-slate-400'
                    }`}>{unit.status}</div>
            </div>

            {/* Hover tooltip for active units with quests */}
            {unit.quests && (
                <div className="absolute left-28 top-0 w-56 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto z-30">
                    <div className="bg-background-dark border border-primary/30 rounded-xl p-4 shadow-2xl">
                        <h4 className="text-primary text-xs font-bold uppercase mb-2">Unit {unit.id} Quests</h4>
                        <ul className="space-y-2 mb-4">
                            {unit.quests.map((q, i) => (
                                <li key={i} className="flex items-center text-[11px] gap-2">
                                    <span className={`material-icons text-[14px] ${q.done ? 'text-primary' : 'text-slate-500'}`}>
                                        {q.done ? 'check_circle' : 'radio_button_unchecked'}
                                    </span>
                                    <span className={q.done ? '' : 'text-slate-400'}>{q.name}</span>
                                </li>
                            ))}
                        </ul>
                        <Link to="/quest" className="w-full inline-flex items-center justify-center gap-1 px-3 py-2 bg-primary text-background-dark text-[10px] font-black rounded uppercase hover:bg-primary/90 transition-colors">
                            Continue Quest <span className="material-icons text-xs">arrow_forward</span>
                        </Link>
                    </div>
                </div>
            )}
        </div>
    )
}

export default function Dashboard() {
    const { profile } = useAuth()
    const { addToast } = useToast()
    const { audioEnabled } = useGame()

    // Calculate XP for level progress
    const currentXP = profile?.xp || 0
    const currentLevel = profile?.level || 1
    const xpForNextLevel = currentLevel * 1000
    const xpProgress = currentXP % 1000
    const xpPercent = Math.min((xpProgress / 1000) * 100, 100)

    // Dynamic Unit Logic
    // In a real app, this would come from the database (quests table)
    // For now, we simulate unlocking based on Level
    const units = [
        { id: 1, name: "Unit 1: Basics", status: "MASTERED", icon: "home", x: 100, y: 400, completed: currentLevel > 1, unlocked: true },
        {
            id: 2, name: "Unit 2: Lists", status: currentLevel >= 2 ? (currentLevel > 2 ? "MASTERED" : "IN PROGRESS") : "LOCKED",
            icon: "list_alt", x: 300, y: 250,
            active: currentLevel === 2,
            locked: currentLevel < 2,
            progress: currentLevel === 2 ? Math.floor((xpProgress / 1000) * 100) : 0,
            quests: [
                { name: "Arrays & Addressing", done: currentLevel > 2 || (currentLevel === 2 && xpProgress > 200) },
                { name: "Linked Lists", done: currentLevel > 2 || (currentLevel === 2 && xpProgress > 500) },
                { name: "Doubly Linked Lists", done: currentLevel > 2 || (currentLevel === 2 && xpProgress > 800) },
            ]
        },
        { id: 3, name: "Unit 3: Stacks", status: currentLevel >= 5 ? "UNLOCKED" : "REQUIRE LVL 5", icon: "layers", x: 350, y: 480, locked: currentLevel < 5, active: currentLevel >= 5 },
        { id: 4, name: "Unit 4: Trees", status: currentLevel >= 10 ? "UNLOCKED" : "REQUIRE LVL 10", icon: "account_tree", x: 550, y: 200, locked: currentLevel < 10 },
        { id: 5, name: "Unit 5: Graphs", status: currentLevel >= 15 ? "UNLOCKED" : "REQUIRE LVL 15", icon: "lock", x: 600, y: 430, locked: currentLevel < 15 },
        { id: 6, name: "Ultimate: Sorting", status: "BOSS BATTLE LOCKED", icon: "star", x: 800, y: 180, locked: true, boss: true },
    ]

    const handleLockedFeature = (feature) => {
        addToast(`${feature} is locked!`, 'error')
    }

    const handleItemShop = () => {
        navigate('/shop')
    }

    return (
        <div className="min-h-screen bg-background-dark text-white flex overflow-hidden grid-bg">
            {/* Sidebar */}
            <aside className="w-72 bg-background-dark/90 border-r border-primary/10 flex flex-col shrink-0">
                {/* Profile */}
                <div className="p-6 flex flex-col items-center text-center">
                    <Link to="/profile" className="relative group cursor-pointer">
                        <div className="absolute -inset-1 bg-primary rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                        <div className="relative">
                            <img src={profile?.avatar_url || avatarUrl} alt="Avatar" className="w-28 h-28 rounded-full border-4 border-primary object-cover relative" />
                            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-primary text-background-dark text-xs font-black px-3 py-1 rounded-full whitespace-nowrap">
                                LVL {currentLevel}
                            </div>
                        </div>
                    </Link>
                    <h3 className="font-black text-xl mt-6">{profile?.display_name || profile?.full_name || 'Guest Player'}</h3>
                    <p className="text-primary text-sm font-bold">{profile?.branch || 'General'} Student</p>
                </div>

                {/* XP Bar */}
                <div className="px-6 pb-4">
                    <div className="flex justify-between text-xs text-slate-400 mb-2">
                        <span>XP Progress</span>
                        <span className="font-bold">{xpProgress} / {1000}</span>
                    </div>
                    <div className="h-3 bg-primary/10 rounded-full overflow-hidden border border-primary/20 p-0.5">
                        <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${xpPercent}%` }}></div>
                    </div>
                </div>

                {/* Stats Grid */}
                <Link to="/leaderboard" className="mx-6 mb-4 bg-yellow-500/10 border border-yellow-500/30 p-2 rounded-lg flex items-center justify-between group hover:bg-yellow-500/20 transition-colors">
                    <div className="flex items-center gap-2 text-yellow-500 font-bold text-xs uppercase tracking-wider">
                        <span className="material-icons text-sm">emoji_events</span>
                        Current Rank
                    </div>
                    <span className="font-black text-white group-hover:text-yellow-400 transition-colors">#{profile?.rank || "N/A"}</span>
                </Link>

                <div className="px-6 py-2 grid grid-cols-2 gap-3">
                    <div className="bg-primary/5 border border-primary/10 p-3 rounded-lg text-center hover:bg-primary/10 transition-colors cursor-help" title="Daily Streak">
                        <span className="material-icons text-primary text-lg block mb-1">local_fire_department</span>
                        <div className="text-lg font-bold">{profile?.streak || 0}</div>
                        <div className="text-[10px] uppercase tracking-wider text-slate-500">Day Streak</div>
                    </div>
                    <div className="bg-primary/5 border border-primary/10 p-3 rounded-lg text-center hover:bg-primary/10 transition-colors cursor-help" title="Gold Credits">
                        <span className="material-icons text-primary text-lg block mb-1">monetization_on</span>
                        <div className="text-lg font-bold">{profile?.gold?.toLocaleString() || 0}</div>
                        <div className="text-[10px] uppercase tracking-wider text-slate-500">Gold Credits</div>
                    </div>
                </div>

                {/* Academics */}
                <div className="px-6 py-4 border-b border-primary/10">
                    <h4 className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-3">Academic Zone</h4>
                    <nav className="space-y-1">
                        <Link to="/subjects" className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors">
                            <span className="material-icons text-sm">auto_stories</span>
                            <span className="text-sm font-bold">Subjects & Units</span>
                        </Link>
                        <Link to="/notes" className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors">
                            <span className="material-icons text-sm">library_books</span>
                            <span className="text-sm font-bold">Smart Library</span>
                        </Link>
                        <Link to="/papers" className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors">
                            <span className="material-icons text-sm">history_edu</span>
                            <span className="text-sm font-bold">Past Papers</span>
                        </Link>
                    </nav>
                </div>

                {/* Active Quests */}
                <div className="px-6 py-4">
                    <h4 className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-3">Active Quests</h4>
                    <nav className="space-y-2">
                        <Link to="/quest" className="flex items-center p-3 bg-primary/10 border border-primary/20 rounded-lg group hover:bg-primary/15 transition-colors">
                            <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center mr-3">
                                <span className="material-icons text-primary text-sm">code</span>
                            </div>
                            <div>
                                <div className="text-xs font-bold">Data Structures</div>
                                <div className="text-[10px] text-primary">Unit 2: Lists</div>
                            </div>
                        </Link>
                    </nav>
                </div>

                {/* Item Shop */}
                <div className="p-6 border-t border-primary/10 mt-auto">
                    <button onClick={handleItemShop} className="w-full flex items-center justify-center gap-2 py-3 bg-primary text-background-dark rounded-lg font-black uppercase text-sm tracking-wider hover:opacity-90 transition-opacity transform active:scale-95">
                        <span className="material-icons">shopping_bag</span>
                        The Item Shop
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col relative">
                {/* Header */}
                <header className="p-6 flex items-center justify-between border-b border-primary/10 bg-background-dark/80 backdrop-blur-sm z-10">
                    <div>
                        <h1 className="text-2xl font-black tracking-tight">{profile?.branch ? `KCS-301: ${profile.branch} Core` : 'KCS-301: Data Structures'}</h1>
                        <div className="flex items-center gap-2 mt-1">
                            <div className="w-2 h-2 bg-primary rounded-full"></div>
                            <span className="text-xs text-slate-400 font-medium tracking-wide">AKTU B.TECH {profile?.branch || 'CSE'} • SEMESTER 3</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex -space-x-2">
                            {friendAvatars.map((a, i) => (
                                <img key={i} alt="Friend" className="w-8 h-8 rounded-full border-2 border-background-dark object-cover" src={a} />
                            ))}
                            <div className="w-8 h-8 rounded-full bg-primary/20 border-2 border-background-dark flex items-center justify-center text-[10px] font-bold text-primary">
                                +14
                            </div>
                        </div>
                        <span className="text-sm font-medium text-slate-400">Questing Now</span>
                        <Link to="/settings" className="bg-background-dark border border-primary/30 p-2 rounded-lg hover:bg-primary/10 transition-colors">
                            <span className="material-icons text-primary">settings</span>
                        </Link>
                    </div>
                </header>

                {/* Skill Tree Canvas */}
                <div className="flex-1 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-start justify-center pt-8">
                        <div className="relative w-[1000px] h-[700px]">
                            {/* SVG Connections */}
                            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
                                {connections.map((c, i) => (
                                    <line
                                        key={i}
                                        x1={c.from.x} y1={c.from.y}
                                        x2={c.to.x} y2={c.to.y}
                                        stroke="#13ec5b" strokeWidth="2" strokeDasharray="8,6"
                                    />
                                ))}
                            </svg>

                            {/* Unit Nodes */}
                            {units.map(unit => (
                                <UnitNode key={unit.id} unit={unit} />
                            ))}
                        </div>
                    </div>

                    {/* Legend */}
                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-slate-400">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-primary"></div> Completed
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full border-2 border-primary"></div> Current
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-slate-600"></div> Locked
                        </div>
                    </div>

                    {/* Mini Map */}
                    <div className="absolute bottom-8 right-8 w-48 h-32 bg-background-dark/80 border border-primary/20 rounded-xl backdrop-blur-sm p-2 overflow-hidden">
                        <div className="relative w-full h-full opacity-50">
                            <div className="absolute left-[15%] top-[55%] w-3 h-3 bg-primary rounded-full"></div>
                            <div className="absolute left-[35%] top-[35%] w-3 h-3 border border-primary rounded-full"></div>
                            <div className="absolute left-[40%] top-[65%] w-3 h-3 border border-primary rounded-full"></div>
                            <div className="absolute left-[60%] top-[30%] w-3 h-3 border border-primary/50 rounded-full"></div>
                            <div className="absolute left-[65%] top-[60%] w-3 h-3 bg-slate-600 rounded-full"></div>
                            <div className="absolute left-[85%] top-[25%] w-3 h-3 bg-slate-600 rounded-full"></div>
                            <div className="absolute top-2 right-2 text-[8px] font-bold tracking-widest text-slate-500 uppercase">Map Sensor</div>
                        </div>
                    </div>
                </div>



            </div>
        </div>
    )
}
