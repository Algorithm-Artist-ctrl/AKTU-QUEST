import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { supabase } from '../lib/supabase'

const branches = [
    { id: "cse", name: "Computer Science", short: "CSE", icon: "code", color: "blue", desc: "Master algorithms, data structures, and software development" },
    { id: "it", name: "Information Technology", short: "IT", icon: "computer", color: "cyan", desc: "Focus on networks, databases, and web technologies" },
    { id: "ai", name: "Artificial Intelligence", short: "AI", icon: "psychology", color: "purple", desc: "Learn machine learning and neural networks" },
    { id: "ds", name: "Data Science", short: "DS", icon: "analytics", color: "green", desc: "Analyze data and build predictive models" },
    { id: "ece", name: "Electronics & Comm.", short: "ECE", icon: "sensors", color: "yellow", desc: "Study circuits, signals, and communication systems" },
    { id: "ee", name: "Electrical Engineering", short: "EE", icon: "electrical_services", color: "orange", desc: "Power systems, circuits, and control systems" },
    { id: "me", name: "Mechanical Engineering", short: "ME", icon: "precision_manufacturing", color: "red", desc: "Design, manufacturing, and thermal systems" },
    { id: "ce", name: "Civil Engineering", short: "CE", icon: "construction", color: "emerald", desc: "Infrastructure, construction, and structural design" },
]

const years = [
    { id: 1, name: "1st Year", desc: "Foundation courses & basics" },
    { id: 2, name: "2nd Year", desc: "Core subjects & fundamentals" },
    { id: 3, name: "3rd Year", desc: "Specialization begins" },
    { id: 4, name: "4th Year", desc: "Advanced topics & projects" },
]

export default function Onboarding() {
    const [step, setStep] = useState(1)
    const [selectedBranch, setSelectedBranch] = useState(null)
    const [selectedYear, setSelectedYear] = useState(null)
    const [selectedSemester, setSelectedSemester] = useState(null)
    const [loading, setLoading] = useState(false)

    const { user, refreshProfile } = useAuth()
    const { addToast } = useToast()
    const navigate = useNavigate()

    const handleBranchSelect = (branch) => {
        setSelectedBranch(branch)
        setTimeout(() => setStep(2), 300)
    }

    const handleYearSelect = (year) => {
        setSelectedYear(year)
        setTimeout(() => setStep(3), 300)
    }

    const handleSemesterSelect = (sem) => {
        setSelectedSemester(sem)
        setTimeout(() => setStep(4), 300)
    }

    const handleComplete = async () => {
        setLoading(true)

        try {
            // Save branch/year/semester to Supabase profiles table
            const { error } = await supabase
                .from('profiles')
                .upsert({
                    id: user.id,
                    branch: selectedBranch?.id?.toUpperCase(),
                    year: selectedYear?.id,
                    semester: selectedSemester,
                })
                .eq('id', user.id)

            if (error) throw error

            // Refresh profile in AuthContext so all pages see the update
            if (refreshProfile) await refreshProfile()

            addToast('Character created successfully!', 'success')
            navigate('/dashboard')
        } catch (err) {
            console.error('Onboarding save error:', err)
            addToast('Failed to save profile. Please try again.', 'error')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-background-dark text-white flex">
            {/* Progress Indicator */}
            <div className="fixed top-0 left-0 right-0 h-1 bg-white/10">
                <div
                    className="h-full bg-primary transition-all duration-500"
                    style={{ width: `${(step / 4) * 100}%` }}
                ></div>
            </div>

            {/* Step Indicator */}
            <div className="fixed top-6 left-1/2 -translate-x-1/2 flex items-center gap-4 z-50">
                {[1, 2, 3, 4].map((s) => (
                    <div
                        key={s}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${step === s ? 'bg-primary text-background-dark' :
                            step > s ? 'bg-primary/20 text-primary' :
                                'bg-white/5 text-slate-500'
                            }`}
                    >
                        <span className="text-sm font-bold uppercase tracking-wider">{s}</span>
                        <span className="text-xs">
                            {s === 1 ? 'Branch' : s === 2 ? 'Year' : s === 3 ? 'Semester' : 'Ready'}
                        </span>
                    </div>
                ))}
            </div>

            <div className="flex-1 flex items-center justify-center p-6">
                <div className="max-w-4xl w-full">
                    {/* Step 1: Branch Selection */}
                    {step === 1 && (
                        <div className="space-y-8 animate-fadeIn">
                            <div className="text-center mb-12">
                                <span className="material-icons text-6xl text-primary mb-4">groups</span>
                                <h1 className="text-4xl font-black uppercase tracking-tight mb-4">
                                    Choose Your <span className="text-primary">Class</span>
                                </h1>
                                <p className="text-slate-400 text-lg max-w-xl mx-auto">
                                    Select your engineering branch to unlock the relevant syllabus and study materials.
                                </p>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {branches.map((branch) => (
                                    <button
                                        key={branch.id}
                                        onClick={() => handleBranchSelect(branch)}
                                        className={`p-6 rounded-2xl border transition-all hover:-translate-y-1 text-left ${selectedBranch?.id === branch.id
                                            ? 'bg-primary/10 border-primary/40'
                                            : 'bg-white/5 border-white/10 hover:border-white/30'
                                            }`}
                                    >
                                        <span className={`material-icons text-4xl mb-4 block ${selectedBranch?.id === branch.id ? 'text-primary' : 'text-slate-500'
                                            }`}>
                                            {branch.icon}
                                        </span>
                                        <h3 className="font-bold text-lg mb-1">{branch.short}</h3>
                                        <p className="text-xs text-slate-500">{branch.name}</p>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Step 2: Year Selection */}
                    {step === 2 && (
                        <div className="space-y-8 animate-fadeIn">
                            <div className="text-center mb-12">
                                <span className="material-icons text-6xl text-primary mb-4">calendar_month</span>
                                <h1 className="text-4xl font-black uppercase tracking-tight mb-4">
                                    Select Your <span className="text-primary">Year</span>
                                </h1>
                                <p className="text-slate-400 text-lg max-w-xl mx-auto">
                                    Which year of B.Tech are you currently in?
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
                                {years.map((year) => (
                                    <button
                                        key={year.id}
                                        onClick={() => handleYearSelect(year)}
                                        className={`p-6 rounded-2xl border transition-all hover:-translate-y-1 text-left ${selectedYear?.id === year.id
                                            ? 'bg-primary/10 border-primary/40'
                                            : 'bg-white/5 border-white/10 hover:border-white/30'
                                            }`}
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <h3 className="font-bold text-xl">{year.name}</h3>
                                            <span className="material-icons text-primary">chevron_right</span>
                                        </div>
                                        <p className="text-sm text-slate-400">{year.desc}</p>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Step 3: Semester Selection */}
                    {step === 3 && (
                        <div className="space-y-8 animate-fadeIn">
                            <div className="text-center mb-12">
                                <span className="material-icons text-6xl text-primary mb-4">library_books</span>
                                <h1 className="text-4xl font-black uppercase tracking-tight mb-4">
                                    Choose <span className="text-primary">Semester</span>
                                </h1>
                                <p className="text-slate-400 text-lg max-w-xl mx-auto">
                                    {selectedYear?.id === 1 ? (
                                        <>You've selected <strong className="text-white">{selectedBranch?.name}</strong> for <strong className="text-white">1st Year</strong>. Which semester?</>
                                    ) : (
                                        <>Continue your journey in <strong className="text-white">{selectedYear?.name}</strong>. Which semester?</>
                                    )}
                                </p>
                            </div>

                            <div className="flex justify-center gap-4 max-w-2xl mx-auto">
                                {[1, 2].map((sem) => {
                                    const semNum = (selectedYear?.id - 1) * 2 + sem
                                    return (
                                        <button
                                            key={sem}
                                            onClick={() => handleSemesterSelect(semNum)}
                                            className={`flex-1 p-8 rounded-2xl border transition-all hover:-translate-y-1 ${selectedSemester === semNum
                                                ? 'bg-primary/10 border-primary/40'
                                                : 'bg-white/5 border-white/10 hover:border-white/30'
                                                }`}
                                        >
                                            <span className="material-icons text-4xl mb-4 block text-primary">menu_book</span>
                                            <h3 className="font-bold text-2xl mb-2">Semester {semNum}</h3>
                                            <p className="text-sm text-slate-400">
                                                {semNum === 1 ? 'First half of the year' : 'Second half of the year'}
                                            </p>
                                        </button>
                                    )
                                })}
                            </div>
                        </div>
                    )}

                    {/* Step 4: Summary & Complete */}
                    {step === 4 && (
                        <div className="space-y-8 animate-fadeIn">
                            <div className="text-center mb-8">
                                <span className="material-icons text-6xl text-primary mb-4">verified</span>
                                <h1 className="text-4xl font-black uppercase tracking-tight mb-4">
                                    Character <span className="text-primary">Ready!</span>
                                </h1>
                                <p className="text-slate-400 text-lg">
                                    Here's your quest profile summary
                                </p>
                            </div>

                            <div className="glass-panel rounded-2xl border border-primary/20 p-8 max-w-xl mx-auto">
                                <div className="space-y-6">
                                    <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl">
                                        <span className="material-icons text-primary text-2xl">badge</span>
                                        <div>
                                            <p className="text-xs text-slate-500 uppercase tracking-widest">Class</p>
                                            <p className="font-bold text-lg">{selectedBranch?.name} ({selectedBranch?.short})</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl">
                                        <span className="material-icons text-primary text-2xl">calendar_month</span>
                                        <div>
                                            <p className="text-xs text-slate-500 uppercase tracking-widest">Year</p>
                                            <p className="font-bold text-lg">{selectedYear?.name}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl">
                                        <span className="material-icons text-primary text-2xl">library_books</span>
                                        <div>
                                            <p className="text-xs text-slate-500 uppercase tracking-widest">Semester</p>
                                            <p className="font-bold text-lg">Semester {selectedSemester}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-center gap-4">
                                <button
                                    onClick={() => setStep(1)}
                                    className="px-8 py-4 bg-white/5 border border-white/10 rounded-xl font-bold hover:bg-white/10 transition-all"
                                >
                                    Start Over
                                </button>
                                <button
                                    onClick={handleComplete}
                                    disabled={loading}
                                    className="px-8 py-4 bg-primary text-background-dark rounded-xl font-black uppercase tracking-widest hover:opacity-90 transition-all flex items-center gap-2"
                                >
                                    {loading ? (
                                        <>
                                            <span className="animate-spin material-icons">sync</span>
                                            Creating...
                                        </>
                                    ) : (
                                        <>
                                            Begin Your Quest
                                            <span className="material-icons">arrow_forward</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Skip Button */}
            {step < 4 && (
                <div className="fixed bottom-6 left-1/2 -translate-x-1/2">
                    <button
                        onClick={() => setStep(step + 1)}
                        className="text-sm text-slate-500 hover:text-white transition-colors"
                    >
                        Skip for now →
                    </button>
                </div>
            )}
        </div>
    )
}
