import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useGame } from '../context/GameContext'
import { useToast } from '../context/ToastContext'
import { supabase } from '../lib/supabase'
import { generateQuiz } from '../lib/quizGenerator'

const branches = [
    { id: "cse", name: "Computer Science", short: "CSE", icon: "code" },
    { id: "ece", name: "Electronics & Comm.", short: "ECE", icon: "sensors" },
    { id: "me", name: "Mechanical Engineering", short: "ME", icon: "precision_manufacturing" },
    { id: "ee", name: "Electrical Engineering", short: "EE", icon: "electrical_services" },
    { id: "it", name: "Information Technology", short: "IT", icon: "computer" },
    { id: "ai", name: "Artificial Intelligence", short: "AI", icon: "psychology" },
    { id: "ds", name: "Data Science", short: "DS", icon: "analytics" },
    { id: "ce", name: "Civil Engineering", short: "CE", icon: "construction" },
]

export default function Subjects() {
    const [activeBranch, setActiveBranch] = useState("cse")
    const [activeYear, setActiveYear] = useState(1)
    const [activeSemester, setActiveSemester] = useState(1)

    // Data Loading State
    const [subjects, setSubjects] = useState([])
    const [loadingSubjects, setLoadingSubjects] = useState(false)
    const [selectedSubject, setSelectedSubject] = useState(null)
    const [units, setUnits] = useState([])
    const [loadingUnits, setLoadingUnits] = useState(false)
    const [selectedUnit, setSelectedUnit] = useState(null)

    // Quiz State
    const [activeTab, setActiveTab] = useState("units")
    const [quizMode, setQuizMode] = useState(false)
    const [currentQuestion, setCurrentQuestion] = useState(0)
    const [selectedAnswer, setSelectedAnswer] = useState(null)
    const [quizScore, setQuizScore] = useState(0)
    const [quizCompleted, setQuizCompleted] = useState(false)
    const [currentQuizQuestions, setCurrentQuizQuestions] = useState([])
    const [savingProgress, setSavingProgress] = useState(false)
    const [generatingQuiz, setGeneratingQuiz] = useState(false)
    const [quizDifficulty, setQuizDifficulty] = useState('medium')
    const [quizCount, setQuizCount] = useState(5)
    const [showExplanation, setShowExplanation] = useState(false)
    const [showQuizConfig, setShowQuizConfig] = useState(false)
    const [configUnit, setConfigUnit] = useState(null)

    const { user, profile } = useAuth()
    const { awardXP } = useGame()
    const { addToast } = useToast()

    // Load active branch/year from profile on mount
    useEffect(() => {
        if (profile?.branch) {
            const branchId = profile.branch.toLowerCase()
            const valid = branches.find(b => b.id === branchId)
            if (valid) setActiveBranch(branchId)
        }
        if (profile?.semester) {
            setActiveSemester(profile.semester)
            setActiveYear(Math.ceil(profile.semester / 2))
        }
    }, [profile])

    // Fetch Subjects when Branch/Sem changes
    useEffect(() => {
        async function fetchSubjects() {
            setLoadingSubjects(true)
            setSubjects([])
            setSelectedSubject(null) // Reset selection on branch change
            try {
                // Ensure text matching is case-insensitive or exact based on DB
                const { data, error } = await supabase
                    .from('subjects')
                    .select('*')
                    .ilike('branch', activeBranch)
                    .eq('semester', activeSemester)

                if (error) throw error
                setSubjects(data || [])
            } catch (err) {
                console.error("Error loading subjects:", err)
                // Don't toast on initial empty state if just no data
            } finally {
                setLoadingSubjects(false)
            }
        }
        fetchSubjects()
    }, [activeBranch, activeSemester])

    // Fetch Units when Subject Selected
    useEffect(() => {
        if (!selectedSubject) return

        async function fetchUnits() {
            setLoadingUnits(true)
            setUnits([])
            try {
                // Fetch units and also user progress for them
                const { data, error } = await supabase
                    .from('units')
                    .select(`
                        *,
                        user_unit_progress(completed, quiz_score)
                    `)
                    .eq('subject_id', selectedSubject.id)
                    .order('unit_number', { ascending: true })

                if (error) throw error
                setUnits(data || [])
            } catch (err) {
                console.error("Error loading units:", err)
                addToast("Failed to load units", "error")
            } finally {
                setLoadingUnits(false)
            }
        }
        fetchUnits()
    }, [selectedSubject])

    const openQuizConfig = (unit) => {
        setConfigUnit(unit)
        setShowQuizConfig(true)
    }

    const handleStartQuiz = async () => {
        if (!configUnit) return
        setShowQuizConfig(false)
        setSelectedUnit(configUnit)
        setQuizMode(true)
        setActiveTab('quiz')
        setGeneratingQuiz(true)
        setCurrentQuestion(0)
        setSelectedAnswer(null)
        setQuizScore(0)
        setQuizCompleted(false)
        setShowExplanation(false)

        try {
            const questions = await generateQuiz(
                selectedSubject.name,
                configUnit.name,
                quizCount,
                quizDifficulty
            )
            setCurrentQuizQuestions(questions)
            addToast(`Quiz generated: ${questions.length} questions`, 'success')
        } catch (err) {
            console.error('Quiz generation failed:', err)
            addToast('Failed to generate quiz', 'error')
            handleResetQuiz()
        } finally {
            setGeneratingQuiz(false)
        }
    }

    const handleGenerateMore = async () => {
        setGeneratingQuiz(true)
        setQuizCompleted(false)
        setCurrentQuestion(0)
        setSelectedAnswer(null)
        setQuizScore(0)
        setShowExplanation(false)

        // Clear cache to get fresh questions
        const cacheKey = `quiz_${selectedSubject.name}_${selectedUnit.name}_${quizCount}_${quizDifficulty}`
        sessionStorage.removeItem(cacheKey)

        try {
            const questions = await generateQuiz(
                selectedSubject.name,
                selectedUnit.name,
                quizCount,
                quizDifficulty
            )
            setCurrentQuizQuestions(questions)
            addToast(`New ${questions.length} questions generated!`, 'success')
        } catch (err) {
            addToast('Failed to generate more questions', 'error')
        } finally {
            setGeneratingQuiz(false)
        }
    }

    const handleAnswerSelect = (index) => {
        if (selectedAnswer !== null) return
        setSelectedAnswer(index)
        setShowExplanation(true)
    }

    const handleNextQuestion = async () => {
        const questions = currentQuizQuestions
        const totalQuestions = questions.length
        const isCorrect = selectedAnswer === questions[currentQuestion]?.correct

        let newScore = quizScore
        if (isCorrect) {
            newScore = quizScore + 1
            setQuizScore(newScore)
            addToast("Correct!", 'success')
        } else {
            addToast("Incorrect", "error")
        }

        if (currentQuestion < totalQuestions - 1) {
            // Delay slightly for UX
            setTimeout(() => {
                setCurrentQuestion(prev => prev + 1)
                setSelectedAnswer(null)
                setShowExplanation(false)
            }, 800)
        } else {
            finishQuiz(newScore, totalQuestions)
        }
    }

    const finishQuiz = async (finalScore, totalQuestions) => {
        setQuizCompleted(true)
        const percentage = (finalScore / totalQuestions) * 100
        const passed = percentage >= 50

        if (passed) {
            if (!selectedUnit?.user_unit_progress?.[0]?.completed) {
                await awardXP(50, `Completed Unit: ${selectedUnit.name}`)
                addToast("Unit Completed! +50 Bonus XP", "success")
            } else {
                addToast("Good practice! You already completed this unit.", "info")
            }

            // Save progress to DB
            setSavingProgress(true)
            try {
                const { error } = await supabase
                    .from('user_unit_progress')
                    .upsert({
                        user_id: user.id,
                        unit_id: selectedUnit.id,
                        completed: true,
                        quiz_score: finalScore,
                        updated_at: new Date()
                    }, { onConflict: 'user_id, unit_id' })

                if (error) throw error

                // Refresh units to show checkmark
                setUnits(prev => prev.map(u =>
                    u.id === selectedUnit.id
                        ? { ...u, user_unit_progress: [{ completed: true, quiz_score: finalScore }] }
                        : u
                ))

            } catch (err) {
                console.error("Failed to save progress", err)
                addToast("Failed to save progress", "error")
            } finally {
                setSavingProgress(false)
            }
        } else {
            addToast("Score too low. Try again!", "warning")
        }
    }

    const handleResetQuiz = () => {
        setQuizMode(false)
        setCurrentQuestion(0)
        setSelectedAnswer(null)
        setQuizScore(0)
        setQuizCompleted(false)
        setActiveTab('units')
    }

    const currentBranchData = branches.find(b => b.id === activeBranch)

    return (
        <div className="min-h-screen bg-background-dark text-white flex font-sans">
            {/* Sidebar */}
            <aside className="w-80 bg-background-dark/95 border-r border-white/5 flex flex-col shrink-0 h-screen sticky top-0 backdrop-blur-xl">
                {/* Branch Selector */}
                <div className="p-6 border-b border-white/5">
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Branch</p>
                    <div className="grid grid-cols-4 gap-2">
                        {branches.map(branch => (
                            <button
                                key={branch.id}
                                onClick={() => {
                                    setActiveBranch(branch.id)
                                    setSelectedSubject(null)
                                    setSelectedUnit(null)
                                }}
                                title={branch.name}
                                className={`aspect-square rounded-xl border transition-all flex flex-col items-center justify-center ${activeBranch === branch.id
                                    ? 'bg-primary/20 border-primary/50 text-white'
                                    : 'bg-white/5 border-white/5 hover:border-white/20 text-slate-400'
                                    }`}
                            >
                                <span className={`material-icons text-xl mb-1 ${activeBranch === branch.id ? 'text-primary' : ''}`}>
                                    {branch.icon}
                                </span>
                                <span className="text-[10px] font-bold uppercase">
                                    {branch.short}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Year & Semester */}
                <div className="p-6 border-b border-white/5">
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Year & Semester</p>
                    <div className="grid grid-cols-2 gap-3">
                        <select
                            value={activeYear}
                            onChange={(e) => {
                                const year = parseInt(e.target.value)
                                setActiveYear(year)
                                setActiveSemester(year * 2 - 1)
                                setSelectedSubject(null)
                            }}
                            className="w-full p-3 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:border-primary/50 transition-colors"
                        >
                            {[1, 2, 3, 4].map(y => <option key={y} value={y}>{y === 1 ? '1st' : y === 2 ? '2nd' : y === 3 ? '3rd' : '4th'} Year</option>)}
                        </select>
                        <select
                            value={activeSemester}
                            onChange={(e) => {
                                setActiveSemester(parseInt(e.target.value))
                                setSelectedSubject(null)
                            }}
                            className="w-full p-3 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:border-primary/50 transition-colors"
                        >
                            {activeYear === 1 && (<><option value={1}>Sem 1</option><option value={2}>Sem 2</option></>)}
                            {activeYear === 2 && (<><option value={3}>Sem 3</option><option value={4}>Sem 4</option></>)}
                            {activeYear === 3 && (<><option value={5}>Sem 5</option><option value={6}>Sem 6</option></>)}
                            {activeYear === 4 && (<><option value={7}>Sem 7</option><option value={8}>Sem 8</option></>)}
                        </select>
                    </div>
                </div>

                {/* Subject List */}
                <div className="flex-1 p-4 overflow-y-auto custom-scrollbar">
                    <div className="flex items-center justify-between mb-4 px-2">
                        <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Subjects</p>
                        <span className="text-[10px] bg-primary/20 text-primary px-2 py-0.5 rounded-full">
                            {subjects.length} Found
                        </span>
                    </div>

                    <div className="space-y-2">
                        {loadingSubjects ? (
                            Array(3).fill(0).map((_, i) => (
                                <div key={i} className="h-16 rounded-xl bg-white/5 animate-pulse" />
                            ))
                        ) : subjects.length === 0 ? (
                            <div className="p-8 text-center border-2 border-dashed border-white/5 rounded-xl">
                                <span className="material-icons text-4xl text-slate-600 mb-2">school</span>
                                <p className="text-sm text-slate-500">No subjects found for this semester yet.</p>
                            </div>
                        ) : (
                            subjects.map((subject) => (
                                <button
                                    key={subject.id}
                                    onClick={() => {
                                        setSelectedSubject(subject)
                                        setSelectedUnit(null)
                                        handleResetQuiz()
                                    }}
                                    className={`w-full p-4 rounded-xl border transition-all text-left group relative overflow-hidden ${selectedSubject?.id === subject.id
                                        ? 'bg-gradient-to-r from-primary/20 to-primary/5 border-primary/40'
                                        : 'bg-white/5 border-white/5 hover:border-white/20'
                                        }`}
                                >
                                    <div className="relative z-10">
                                        <div className="flex items-center justify-between mb-1">
                                            <span className={`text-[10px] font-black uppercase tracking-wider ${selectedSubject?.id === subject.id ? 'text-primary' : 'text-slate-400'}`}>
                                                {subject.code}
                                            </span>
                                            {subject.type === 'Core' && <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />}
                                        </div>
                                        <h4 className={`font-bold text-sm ${selectedSubject?.id === subject.id ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>
                                            {subject.name}
                                        </h4>
                                    </div>
                                    {selectedSubject?.id === subject.id && (
                                        <div className="absolute right-0 bottom-0 top-0 w-1 bg-primary" />
                                    )}
                                </button>
                            ))
                        )}
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
                {!selectedSubject ? (
                    <div className="flex-1 flex flex-col items-center justify-center p-12 bg-grid-pattern relative">
                        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent pointer-events-none" />
                        <div className="w-32 h-32 rounded-3xl bg-gradient-to-tr from-primary/20 to-blue-500/20 flex items-center justify-center mb-8 border border-white/10 backdrop-blur-xl shadow-2xl animate-float">
                            <span className="material-icons text-6xl text-white/80">auto_stories</span>
                        </div>
                        <h1 className="text-4xl font-black uppercase tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-500">
                            Select a Subject
                        </h1>
                        <p className="text-slate-400 max-w-md text-center text-lg leading-relaxed">
                            Choose a subject from the sidebar to access units, study materials, and quizzes.
                        </p>
                    </div>
                ) : (
                    <>
                        {/* Header */}
                        <header className="h-20 px-8 border-b border-white/5 bg-background-dark/80 backdrop-blur-md flex items-center justify-between z-20 sticky top-0">
                            <div className="flex items-center gap-6">
                                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                                    <span className="material-icons">{selectedSubject.icon || 'menu_book'}</span>
                                </div>
                                <div>
                                    <h2 className="text-xl font-black uppercase tracking-wide">{selectedSubject.name}</h2>
                                    <div className="flex items-center gap-2 text-xs text-slate-400 font-bold uppercase tracking-wider">
                                        <span>{currentBranchData?.short}</span>
                                        <span>•</span>
                                        <span>Sem {activeSemester}</span>
                                        <span>•</span>
                                        <span className="text-primary">{selectedSubject.code}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex bg-white/5 p-1 rounded-lg border border-white/5">
                                <button
                                    onClick={() => {
                                        setActiveTab('units')
                                        handleResetQuiz()
                                    }}
                                    className={`px-4 py-2 rounded-md text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'units' ? 'bg-white/10 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                                        }`}
                                >
                                    Units
                                </button>
                                <button
                                    className={`px-4 py-2 rounded-md text-xs font-bold uppercase tracking-wider transition-all cursor-not-allowed opacity-50`}
                                    title="Coming soon"
                                >
                                    Resources
                                </button>
                            </div>
                        </header>

                        {/* Content Scroll Area */}
                        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                            {activeTab === 'units' && !quizMode && (
                                <div className="max-w-5xl mx-auto">
                                    {loadingUnits ? (
                                        <div className="grid gap-4">
                                            {[1, 2, 3].map(i => <div key={i} className="h-32 rounded-2xl bg-white/5 animate-pulse" />)}
                                        </div>
                                    ) : units.length === 0 ? (
                                        <div className="text-center py-20">
                                            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                                                <span className="material-icons text-3xl text-slate-500">inbox</span>
                                            </div>
                                            <p className="text-slate-400 font-medium">No units uploaded for this subject yet.</p>
                                        </div>
                                    ) : (
                                        <div className="grid gap-4">
                                            {units.map((unit, index) => {
                                                const isCompleted = unit.user_unit_progress?.[0]?.completed
                                                return (
                                                    <div
                                                        key={unit.id}
                                                        className="group bg-white/5 border border-white/5 hover:border-primary/30 rounded-2xl p-6 transition-all hover:bg-white/[0.07] relative overflow-hidden"
                                                    >
                                                        <div className="flex items-start gap-6 relative z-10">
                                                            <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-xl font-black shrink-0 transition-colors ${isCompleted ? 'bg-green-500/20 text-green-400' : 'bg-white/5 text-slate-500 group-hover:text-white'
                                                                }`}>
                                                                {isCompleted ? <span className="material-icons">check</span> : index + 1}
                                                            </div>
                                                            <div className="flex-1">
                                                                <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">{unit.name}</h3>
                                                                <p className="text-slate-400 text-sm leading-relaxed mb-4">{unit.description}</p>

                                                                <div className="flex items-center gap-4">
                                                                    <button
                                                                        onClick={() => openQuizConfig(unit)}
                                                                        className="px-5 py-2 bg-primary hover:bg-primary-dark text-background-dark font-bold rounded-lg text-sm uppercase tracking-wide transition-all shadow-lg shadow-primary/20 flex items-center gap-2"
                                                                    >
                                                                        <span className="material-icons text-sm">auto_awesome</span>
                                                                        AI Quiz
                                                                    </button>
                                                                    {isCompleted && (
                                                                        <span className="text-xs font-bold text-green-400 uppercase tracking-wide flex items-center gap-1">
                                                                            <span className="material-icons text-sm">emoji_events</span>
                                                                            Score: {unit.user_unit_progress[0].quiz_score * 10} XP
                                                                        </span>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )
                                            })}
                                        </div>
                                    )}
                                </div>
                            )}

                            {activeTab === 'quiz' && quizMode && (
                                <div className="max-w-3xl mx-auto">
                                    <div className="mb-8">
                                        <button
                                            onClick={handleResetQuiz}
                                            className="text-slate-400 hover:text-white flex items-center gap-2 text-sm font-bold uppercase tracking-wider mb-4"
                                        >
                                            <span className="material-icons text-sm">arrow_back</span>
                                            Back to Units
                                        </button>
                                        {!generatingQuiz && currentQuizQuestions.length > 0 && (
                                            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-primary transition-all duration-500 ease-out"
                                                    style={{ width: `${((currentQuestion + 1) / currentQuizQuestions.length) * 100}%` }}
                                                />
                                            </div>
                                        )}
                                    </div>

                                    {generatingQuiz ? (
                                        <div className="text-center py-20 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-xl">
                                            <div className="w-20 h-20 mx-auto mb-6 relative">
                                                <div className="w-20 h-20 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                                                <span className="material-icons text-3xl text-primary absolute inset-0 flex items-center justify-center">auto_awesome</span>
                                            </div>
                                            <h3 className="text-2xl font-black mb-2">Generating Quiz...</h3>
                                            <p className="text-slate-400">AI is creating {quizCount} {quizDifficulty}-level questions</p>
                                            <p className="text-slate-500 text-sm mt-2">Powered by GPT-4o-mini</p>
                                        </div>
                                    ) : !quizCompleted && currentQuizQuestions.length > 0 ? (
                                        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl relative overflow-hidden">
                                            <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                                                <span className="material-icons text-9xl">quiz</span>
                                            </div>

                                            <div className="relative z-10">
                                                <span className="inline-block px-3 py-1 rounded bg-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-4">
                                                    Question {currentQuestion + 1} of {currentQuizQuestions.length}
                                                </span>

                                                <h3 className="text-2xl font-bold mb-8 leading-snug">
                                                    {currentQuizQuestions[currentQuestion].question}
                                                </h3>

                                                <div className="grid gap-3">
                                                    {currentQuizQuestions[currentQuestion].options.map((option, idx) => {
                                                        const isAnswered = selectedAnswer !== null
                                                        const isCorrect = idx === currentQuizQuestions[currentQuestion].correct
                                                        const isSelected = selectedAnswer === idx
                                                        let btnClass = 'bg-white/5 border-transparent hover:bg-white/10 hover:border-white/10'
                                                        if (isAnswered) {
                                                            if (isCorrect) btnClass = 'bg-green-500/20 border-green-500 text-green-300'
                                                            else if (isSelected) btnClass = 'bg-red-500/20 border-red-500 text-red-300'
                                                            else btnClass = 'bg-white/5 border-transparent opacity-50'
                                                        } else if (isSelected) {
                                                            btnClass = 'bg-primary/20 border-primary text-white'
                                                        }
                                                        return (
                                                            <button
                                                                key={idx}
                                                                onClick={() => handleAnswerSelect(idx)}
                                                                disabled={isAnswered}
                                                                className={`p-5 rounded-xl text-left transition-all border-2 flex items-center gap-4 group ${btnClass}`}
                                                            >
                                                                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-sm transition-colors ${isAnswered && isCorrect ? 'border-green-400 text-green-400' :
                                                                    isAnswered && isSelected ? 'border-red-400 text-red-400' :
                                                                        isSelected ? 'border-primary text-primary' :
                                                                            'border-slate-600 text-slate-500'
                                                                    }`}>
                                                                    {isAnswered && isCorrect ? <span className="material-icons text-sm">check</span> :
                                                                        isAnswered && isSelected ? <span className="material-icons text-sm">close</span> :
                                                                            String.fromCharCode(65 + idx)}
                                                                </div>
                                                                <span className="font-medium">{option}</span>
                                                            </button>
                                                        )
                                                    })}
                                                </div>

                                                {showExplanation && currentQuizQuestions[currentQuestion]?.explanation && (
                                                    <div className="mt-4 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <span className="material-icons text-blue-400 text-sm">lightbulb</span>
                                                            <span className="text-blue-400 text-xs font-bold uppercase tracking-wider">Explanation</span>
                                                        </div>
                                                        <p className="text-slate-300 text-sm leading-relaxed">{currentQuizQuestions[currentQuestion].explanation}</p>
                                                    </div>
                                                )}

                                                <div className="mt-8 flex justify-end">
                                                    <button
                                                        onClick={handleNextQuestion}
                                                        disabled={selectedAnswer === null}
                                                        className="px-8 py-4 bg-primary text-background-dark font-black uppercase tracking-widest rounded-xl hover:shadow-lg hover:shadow-primary/20 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100 disabled:shadow-none transition-all"
                                                    >
                                                        {currentQuestion < currentQuizQuestions.length - 1 ? 'Next Question' : 'Finish Quiz'}
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="text-center bg-white/5 border border-white/10 rounded-3xl p-12 backdrop-blur-xl">
                                            <div className="w-24 h-24 bg-gradient-to-tr from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-orange-500/20 animate-bounce">
                                                <span className="material-icons text-5xl text-white">emoji_events</span>
                                            </div>
                                            <h2 className="text-4xl font-black mb-2">Quiz Complete!</h2>
                                            <p className="text-slate-400 mb-8 text-lg">
                                                You scored <span className="text-primary font-bold text-2xl">{quizScore} / {currentQuizQuestions.length}</span>
                                            </p>

                                            {savingProgress && <p className="text-sm text-slate-500 mb-4 animate-pulse">Saving progress...</p>}

                                            <div className="flex gap-4 justify-center flex-wrap">
                                                <button onClick={handleResetQuiz} className="px-8 py-3 bg-white/10 rounded-xl font-bold hover:bg-white/20 transition-all uppercase tracking-wide text-sm">
                                                    Back to Units
                                                </button>
                                                <button onClick={() => {
                                                    setQuizCompleted(false)
                                                    setQuizScore(0)
                                                    setCurrentQuestion(0)
                                                    setSelectedAnswer(null)
                                                    setShowExplanation(false)
                                                }} className="px-8 py-3 bg-primary text-background-dark rounded-xl font-bold hover:bg-primary-dark transition-all uppercase tracking-wide text-sm">
                                                    Try Again
                                                </button>
                                                <button onClick={handleGenerateMore} className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold hover:opacity-90 transition-all uppercase tracking-wide text-sm flex items-center gap-2">
                                                    <span className="material-icons text-sm">auto_awesome</span>
                                                    Generate More
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </>
                )}



            </main>

            {/* Quiz Configuration Modal */}
            {showQuizConfig && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50" onClick={() => setShowQuizConfig(false)}>
                    <div className="bg-background-dark border border-white/10 rounded-3xl p-8 max-w-md w-full mx-4 shadow-2xl" onClick={e => e.stopPropagation()}>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                                <span className="material-icons text-white text-2xl">auto_awesome</span>
                            </div>
                            <div>
                                <h3 className="text-xl font-black">AI Quiz Generator</h3>
                                <p className="text-slate-400 text-sm">Configure your quiz</p>
                            </div>
                        </div>

                        <div className="mb-6 p-3 bg-white/5 rounded-xl border border-white/5">
                            <p className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1">Unit</p>
                            <p className="text-white font-medium">{configUnit?.name}</p>
                        </div>

                        <div className="mb-6">
                            <p className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-3">Difficulty</p>
                            <div className="grid grid-cols-3 gap-2">
                                {['easy', 'medium', 'hard'].map(d => (
                                    <button
                                        key={d}
                                        onClick={() => setQuizDifficulty(d)}
                                        className={`p-3 rounded-xl text-sm font-bold uppercase tracking-wider transition-all border ${quizDifficulty === d
                                                ? d === 'easy' ? 'bg-green-500/20 border-green-500/50 text-green-400'
                                                    : d === 'medium' ? 'bg-yellow-500/20 border-yellow-500/50 text-yellow-400'
                                                        : 'bg-red-500/20 border-red-500/50 text-red-400'
                                                : 'bg-white/5 border-white/5 text-slate-400 hover:border-white/20'
                                            }`}
                                    >
                                        {d}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="mb-8">
                            <p className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-3">Questions</p>
                            <div className="grid grid-cols-3 gap-2">
                                {[5, 10, 15].map(n => (
                                    <button
                                        key={n}
                                        onClick={() => setQuizCount(n)}
                                        className={`p-3 rounded-xl text-sm font-bold transition-all border ${quizCount === n
                                                ? 'bg-primary/20 border-primary/50 text-primary'
                                                : 'bg-white/5 border-white/5 text-slate-400 hover:border-white/20'
                                            }`}
                                    >
                                        {n}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={() => setShowQuizConfig(false)}
                                className="flex-1 px-6 py-4 bg-white/5 rounded-xl font-bold text-slate-400 hover:bg-white/10 transition-all uppercase tracking-wide text-sm"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleStartQuiz}
                                className="flex-1 px-6 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold hover:opacity-90 transition-all uppercase tracking-wide text-sm shadow-lg shadow-purple-500/20 flex items-center justify-center gap-2"
                            >
                                <span className="material-icons text-sm">play_arrow</span>
                                Generate Quiz
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
