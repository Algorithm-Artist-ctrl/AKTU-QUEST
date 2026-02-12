import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'

export default function SkillTree() {
    const { user, profile } = useAuth()
    const [skills, setSkills] = useState([])
    const [userSkills, setUserSkills] = useState({})
    const [loading, setLoading] = useState(true)
    const [selectedSkill, setSelectedSkill] = useState(null)

    useEffect(() => {
        if (!user) return

        async function fetchData() {
            try {
                // Fetch all available skills (Common + User's Branch)
                const { data: allSkills, error: skillsError } = await supabase
                    .from('skills')
                    .select('*')
                    .or(`branch.eq.Common,branch.eq.${profile?.branch || 'CSE'}`)

                if (skillsError) throw skillsError

                // Fetch user's progress
                const { data: progress, error: progressError } = await supabase
                    .from('user_skills')
                    .select('*')
                    .eq('user_id', user.id)

                if (progressError) throw progressError

                // Map progress for easy lookup
                const progressMap = {}
                progress?.forEach(p => {
                    progressMap[p.skill_id] = p
                })

                setSkills(allSkills || [])
                setUserSkills(progressMap)
            } catch (err) {
                console.error("Error fetching skills:", err)
            } finally {
                setLoading(false)
            }
        }
        fetchData()
    }, [user, profile])

    const handleUnlock = async (skillId) => {
        // Logic to unlock or upgrade skill would go here
        // For now, let's just simulate an upgrade
        try {
            const current = userSkills[skillId] || { level: 0, xp: 0 }
            const newLevel = Math.min(current.level + 1, 5) // Cap at 5

            const { data, error } = await supabase
                .from('user_skills')
                .upsert({
                    user_id: user.id,
                    skill_id: skillId,
                    level: newLevel,
                    updated_at: new Date()
                }, { onConflict: 'user_id, skill_id' })
                .select()
                .single()

            if (error) throw error

            setUserSkills(prev => ({ ...prev, [skillId]: data }))
        } catch (err) {
            console.error("Error upgrading skill:", err)
        }
    }

    if (loading) return <div className="p-10 text-center text-slate-500">Loading Neuro-Link...</div>

    return (
        <div className="bg-slate-900/50 border border-white/5 rounded-2xl p-6 backdrop-blur-sm">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                <span className="material-icons text-primary">hub</span>
                Neural Skill Lattice
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {skills.map(skill => {
                    const userSkill = userSkills[skill.id] || { level: 0 }
                    const isUnlocked = userSkill.level > 0
                    const isMaxed = userSkill.level >= skill.max_level

                    return (
                        <div
                            key={skill.id}
                            onClick={() => setSelectedSkill(skill)}
                            className={`relative group cursor-pointer transition-all duration-300 transform hover:-translate-y-1 ${isUnlocked ? 'opacity-100' : 'opacity-60 grayscale hover:grayscale-0'
                                }`}
                        >
                            {/* Connection Line (Visual Only for now) */}
                            <div className="absolute -bottom-6 left-1/2 w-0.5 h-6 bg-white/10 -z-10 group-hover:bg-primary/50 transition-colors"></div>

                            <div className={`aspect-square rounded-xl border-2 flex flex-col items-center justify-center p-4 relative overflow-hidden ${isUnlocked
                                    ? 'bg-slate-800 border-primary/30 shadow-[0_0_15px_rgba(19,236,91,0.1)]'
                                    : 'bg-slate-900 border-white/10'
                                }`}>
                                {/* Level Pip */}
                                <div className="absolute top-2 right-2 text-[10px] font-black uppercase text-slate-500">
                                    LVL {userSkill.level}/{skill.max_level}
                                </div>

                                <span className={`material-icons text-4xl mb-2 transition-colors ${isUnlocked ? 'text-primary' : 'text-slate-600'
                                    }`}>
                                    {skill.icon || 'circle'}
                                </span>

                                <div className="text-center">
                                    <div className="font-bold text-sm text-slate-200 leading-tight">{skill.name}</div>
                                </div>

                                {/* Progress Bar */}
                                <div className="absolute bottom-0 left-0 w-full h-1 bg-slate-700">
                                    <div
                                        className="h-full bg-primary transition-all duration-500"
                                        style={{ width: `${(userSkill.level / skill.max_level) * 100}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>

            {/* Skill Detail Modal / Panel */}
            {selectedSkill && (
                <div className="mt-8 p-4 bg-black/40 rounded-xl border border-white/5 animate-in fade-in slide-in-from-top-4">
                    <div className="flex justify-between items-start">
                        <div>
                            <h4 className="text-lg font-bold text-white flex items-center gap-2">
                                <span className="material-icons text-primary">{selectedSkill.icon}</span>
                                {selectedSkill.name}
                            </h4>
                            <p className="text-slate-400 text-sm mt-1">{selectedSkill.description}</p>
                        </div>
                        <button
                            onClick={() => handleUnlock(selectedSkill.id)}
                            className="px-4 py-2 bg-primary text-background-dark font-bold rounded-lg text-xs uppercase tracking-widest hover:opacity-90 transition-opacity"
                        >
                            {(userSkills[selectedSkill.id]?.level || 0) > 0 ? 'Upgrade (+100 XP)' : 'Unlock (50 XP)'}
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}
