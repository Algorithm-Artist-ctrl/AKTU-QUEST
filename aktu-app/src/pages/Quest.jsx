import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useGame } from '../context/GameContext'
import { useToast } from '../context/ToastContext'
import { supabase } from '../lib/supabase'
import { generateQuiz } from '../lib/quizGenerator'

export default function Quest() {
    const [dailyQuest, setDailyQuest] = useState(null)
    const [loading, setLoading] = useState(true)
    const [quizQuestions, setQuizQuestions] = useState([])
    const [currentQ, setCurrentQ] = useState(0)
    const [selectedAnswer, setSelectedAnswer] = useState(null)
    const [showExplanation, setShowExplanation] = useState(false)
    const [quizScore, setQuizScore] = useState(0)
    const [quizComplete, setQuizComplete] = useState(false)
    const [generating, setGenerating] = useState(false)
    const [claimed, setClaimed] = useState(false)
    const [claiming, setClaiming] = useState(false)
    const [pyqResource, setPyqResource] = useState(null)

    const { user, profile, refreshProfile } = useAuth()
    const { awardXP } = useGame()
    const { addToast } = useToast()
    const navigate = useNavigate()

    const userBranch = (profile?.branch || 'CSE').toLowerCase()
    const userSemester = profile?.semester || (profile?.year ? profile.year * 2 - 1 : 3)

    // Fetch PYQ resources (Must be unconditional)
    useEffect(() => {
        if (!dailyQuest?.subject) return

        async function fetchResource() {
            const { data } = await supabase
                .from('resources')
                .select('*')
                .eq('subject', dailyQuest.subject.name)
                .eq('type', 'paper')
                .limit(1)
                .maybeSingle()

            if (data) setPyqResource(data)
            else setPyqResource(null)
        }
        fetchResource()
    }, [dailyQuest])

    // Fetch a random subject+unit for the daily quest
    useEffect(() => {
        async function fetchDailyQuest() {
            setLoading(true)
            try {
                // Get a random subject for the user's branch/semester
                const { data: subjects, error: subErr } = await supabase
                    .from('subjects')
                    .select('*')
                    .ilike('branch', userBranch)
                    .eq('semester', userSemester)

                if (subErr) throw subErr

                if (!subjects || subjects.length === 0) {
                    setDailyQuest(null)
                    setLoading(false)
                    return
                }

                // Pick a "daily" subject based on day of year for consistency
                const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000)
                const subject = subjects[dayOfYear % subjects.length]

                // Get units for this subject
                const { data: units, error: unitErr } = await supabase
                    .from('units')
                    .select('*')
                    .eq('subject_id', subject.id)
                    .order('unit_number')

                if (unitErr) throw unitErr

                const unit = units && units.length > 0
                    ? units[dayOfYear % units.length]
                    : { name: 'Unit 1', id: null }

                setDailyQuest({ subject, unit })
            } catch (err) {
                console.error('Failed to fetch daily quest:', err)
                addToast('Failed to load daily quest', 'error')
            } finally {
                setLoading(false)
            }
        }
        fetchDailyQuest()
    }, [userBranch, userSemester])

    const handleNewQuest = async () => {
        setLoading(true)
        setClaimed(false)
        setQuizComplete(false)
        setQuizScore(0)
        setDailyQuest(null)
        setQuizQuestions([])

        try {
            // Get random subject
            const { data: subjects } = await supabase
                .from('subjects')
                .select('*')
                .ilike('branch', userBranch)
                .eq('semester', userSemester)

            if (!subjects?.length) {
                setLoading(false)
                return
            }

            const subject = subjects[Math.floor(Math.random() * subjects.length)]

            // Get random unit
            const { data: units } = await supabase
                .from('units')
                .select('*')
                .eq('subject_id', subject.id)

            const unit = units && units.length > 0
                ? units[Math.floor(Math.random() * units.length)]
                : { name: 'Unit 1', id: null }

            setDailyQuest({ subject, unit })
        } catch (err) {
            console.error('Failed to new quest:', err)
            addToast('Failed to start new quest', 'error')
            setLoading(false)
        }
    }

    // Generate quiz when quest is loaded
    useEffect(() => {
        if (!dailyQuest) return
        handleGenerateQuiz()
    }, [dailyQuest])

    const handleGenerateQuiz = async () => {
        if (!dailyQuest) return
        setGenerating(true)
        setCurrentQ(0)
        setSelectedAnswer(null)
        setShowExplanation(false)
        setQuizScore(0)
        setQuizComplete(false)

        try {
            const questions = await generateQuiz(
                dailyQuest.subject.name,
                dailyQuest.unit.name,
                10,
                'medium'
            )
            setQuizQuestions(questions)
        } catch (err) {
            console.error('Quiz generation failed:', err)
            addToast('Failed to generate quiz', 'error')
        } finally {
            setGenerating(false)
        }
    }

    const handleAnswerSelect = (idx) => {
        if (selectedAnswer !== null) return
        setSelectedAnswer(idx)
        setShowExplanation(true)
    }

    const handleNext = () => {
        const isCorrect = selectedAnswer === quizQuestions[currentQ]?.correct
        if (isCorrect) setQuizScore(prev => prev + 1)

        if (currentQ < quizQuestions.length - 1) {
            setTimeout(() => {
                setCurrentQ(prev => prev + 1)
                setSelectedAnswer(null)
                setShowExplanation(false)
            }, 600)
        } else {
            const finalScore = isCorrect ? quizScore + 1 : quizScore
            setQuizScore(finalScore)
            setQuizComplete(true)
        }
    }

    const handleClaim = async () => {
        if (claimed || claiming) return
        setClaiming(true)
        try {
            await awardXP(50, `Daily Quest: ${dailyQuest?.subject?.name}`)
            addToast('Quest Complete! +50 XP Earned', 'success')
            setClaimed(true)
        } catch (err) {
            console.error(err)
            addToast('Failed to claim XP', 'error')
        } finally {
            setClaiming(false)
        }
    }

    const levelProgress = profile?.xp ? ((profile.xp % 1000) / 1000) * 100 : 65

    const objectives = [
        { text: 'Read the study material', done: true },
        { text: 'Answer the quiz question', done: quizComplete },
        { text: 'Score at least 60%', done: quizComplete && (quizScore / quizQuestions.length) >= 0.6 },
        { text: 'Claim your XP reward', done: claimed },
    ]

    if (loading) {
        return (
            <div className="min-h-screen bg-background-dark text-white flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-slate-400 text-sm">Loading daily quest...</p>
                </div>
            </div>
        )
    }

    if (!dailyQuest) {
        return (
            <div className="min-h-screen bg-background-dark text-white flex flex-col items-center justify-center">
                <span className="material-icons text-6xl text-slate-600 mb-4">search_off</span>
                <h2 className="text-2xl font-black mb-2">No Quest Available</h2>
                <p className="text-slate-400 mb-6">No subjects found for your branch and semester.</p>
                <Link to="/subjects" className="px-6 py-3 bg-primary text-background-dark rounded-xl font-bold">
                    Browse Subjects
                </Link>
            </div>
        )
    }

    const currentQuestion = quizQuestions[currentQ]

    // Download PDF 
    const handleDownloadPYQ = () => {
        import('jspdf').then(({ default: jsPDF }) => {
            const doc = new jsPDF()

            // Header
            doc.setFontSize(20)
            doc.setTextColor(40, 40, 40)
            doc.text(`AKTU QUEST - ${dailyQuest.subject.code}`, 105, 20, { align: 'center' })

            doc.setFontSize(12)
            doc.setTextColor(100, 100, 100)
            doc.text(`${dailyQuest.subject.name} - ${dailyQuest.unit.name}`, 105, 30, { align: 'center' })
            doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 105, 36, { align: 'center' })

            let y = 50
            doc.setFontSize(10)
            doc.setTextColor(0, 0, 0)

            quizQuestions.forEach((q, i) => {
                // Check page break
                if (y > 270) {
                    doc.addPage()
                    y = 20
                }

                // Question
                doc.setFont('helvetica', 'bold')
                const questionText = `${i + 1}. ${q.question}`
                const splitQuestion = doc.splitTextToSize(questionText, 170)
                doc.text(splitQuestion, 20, y)
                y += (splitQuestion.length * 5) + 2

                // Options
                doc.setFont('helvetica', 'normal')
                q.options.forEach((opt, optIndex) => {
                    const optLabel = String.fromCharCode(65 + optIndex)
                    doc.text(`${optLabel}) ${opt}`, 25, y)
                    y += 5
                })

                // Answer (hidden in student copy usually, but asked for PYQ)
                // Let's add it at bottom or inline? User wants to "Download PYQ". 
                // Usually papers don't have answers marked. 
                // I will add a "Answer Key" at the end.

                y += 5
            })

            // Answer Key Page
            doc.addPage()
            doc.setFontSize(16)
            doc.text("Answer Key & Explanations", 105, 20, { align: 'center' })

            y = 30
            doc.setFontSize(10)
            quizQuestions.forEach((q, i) => {
                if (y > 270) {
                    doc.addPage()
                    y = 20
                }
                doc.setFont('helvetica', 'bold')
                doc.text(`${i + 1}. Answer: ${String.fromCharCode(65 + q.correct)}`, 20, y)
                y += 5

                doc.setFont('helvetica', 'italic')
                const explanation = doc.splitTextToSize(`Explanation: ${q.explanation}`, 170)
                doc.text(explanation, 20, y)
                y += (explanation.length * 5) + 5
            })

            doc.save(`${dailyQuest.subject.code}_PYQ.pdf`)
        })
    }

    return (
        <div className="min-h-screen bg-background-dark text-white flex flex-col">
            {/* Top Nav */}
            <nav className="bg-background-dark/90 border-b border-primary/10 backdrop-blur-lg px-6 py-4 flex items-center gap-6 shrink-0">
                <Link to="/dashboard" className="flex items-center gap-2 shrink-0 hover:scale-110 transition-transform">
                    <div className="w-8 h-8 bg-primary rounded flex items-center justify-center shadow-[0_0_10px_rgba(19,236,91,0.3)]">
                        <span className="material-icons text-background-dark text-sm font-bold">arrow_back</span>
                    </div>
                </Link>
                <div className="shrink-0">
                    <h1 className="text-sm font-black tracking-tight uppercase leading-tight">Daily Quest: {dailyQuest.subject.name}</h1>
                    <p className="text-[10px] text-primary tracking-widest uppercase">{dailyQuest.unit.name} — {dailyQuest.subject.code}</p>
                </div>
                <div className="flex-1 max-w-2xl px-8">
                    <div className="flex items-center justify-between mb-1.5 text-xs font-bold uppercase tracking-wider">
                        <span className="text-primary glow-text">Level Progress</span>
                        <span className="text-primary/80">{Math.round(levelProgress)}% to Next Level</span>
                    </div>
                    <div className="h-3 bg-primary/10 rounded-full border border-primary/20 overflow-hidden p-0.5">
                        <div style={{ width: `${levelProgress}%` }} className="h-full bg-primary rounded-full shadow-[0_0_10px_rgba(19,236,91,0.4)] transition-all duration-1000" />
                    </div>
                </div>
                <div className="shrink-0 text-right">
                    <p className="text-[10px] font-black tracking-widest uppercase text-slate-500">Rewards</p>
                    <p className="text-xl font-black text-primary">+50 XP <span className="material-icons text-sm align-middle">stars</span></p>
                </div>
                <div className="shrink-0 flex items-center gap-3 border-l border-primary/10 pl-6">
                    <div className="text-right">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Student Level</p>
                        <p className="text-xl font-black">LVL {profile?.level || 1}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center">
                        <span className="material-icons text-primary">person</span>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-1 flex overflow-hidden p-6 gap-6 max-w-[1600px] mx-auto w-full">
                {/* Left: Quiz */}
                <section className="flex-1 flex flex-col gap-4 overflow-hidden">
                    <div className="flex items-center justify-between mb-2">
                        <h2 className="text-sm font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                            <span className="material-icons text-sm">auto_awesome</span>
                            AI-Powered Quiz
                        </h2>
                        <div className="flex gap-2">
                            {quizQuestions.length > 0 && (
                                <button
                                    onClick={handleDownloadPYQ}
                                    className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs font-bold text-slate-300 hover:text-white hover:border-primary/50 flex items-center gap-2 transition-all"
                                    title="Download as PDF"
                                >
                                    <span className="material-icons text-sm">download</span>
                                    PDF
                                </button>
                            )}
                            <span className="text-[10px] font-bold px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full uppercase tracking-widest flex items-center">
                                {userBranch.toUpperCase()} • Sem {userSemester}
                            </span>
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto pr-2" style={{ scrollbarWidth: 'thin', scrollbarColor: '#13ec5b33 transparent' }}>
                        {generating ? (
                            <div className="text-center py-20 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl">
                                <div className="w-16 h-16 mx-auto mb-4 relative">
                                    <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                                    <span className="material-icons text-2xl text-primary absolute inset-0 flex items-center justify-center">auto_awesome</span>
                                </div>
                                <h3 className="text-xl font-black mb-1">Generating Quiz...</h3>
                                <p className="text-slate-400 text-sm">Powered by GPT-4o-mini</p>
                            </div>
                        ) : quizComplete ? (
                            <div className="text-center py-12 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl">
                                <div className="w-20 h-20 bg-gradient-to-tr from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl shadow-orange-500/20 animate-bounce">
                                    <span className="material-icons text-4xl text-white">emoji_events</span>
                                </div>
                                <h2 className="text-3xl font-black mb-2">Quiz Complete!</h2>
                                <p className="text-slate-400 mb-6 text-lg">
                                    Score: <span className="text-primary font-bold text-2xl">{quizScore} / {quizQuestions.length}</span>
                                </p>
                                <div className="flex gap-3 justify-center">
                                    <button onClick={handleGenerateQuiz} className="px-6 py-3 bg-white/10 text-slate-300 rounded-xl font-bold hover:bg-white/20 transition-all uppercase tracking-wide text-sm flex items-center gap-2">
                                        <span className="material-icons text-sm">refresh</span>
                                        Retry
                                    </button>
                                    <button onClick={handleNewQuest} className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold hover:opacity-90 transition-all uppercase tracking-wide text-sm flex items-center gap-2">
                                        <span className="material-icons text-sm">explore</span>
                                        New Adventure
                                    </button>
                                </div>
                            </div>
                        ) : currentQuestion ? (
                            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                                    <span className="material-icons text-8xl">quiz</span>
                                </div>

                                {/* Progress */}
                                <div className="mb-6">
                                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                        <div className="h-full bg-primary transition-all duration-500" style={{ width: `${((currentQ + 1) / quizQuestions.length) * 100}%` }} />
                                    </div>
                                </div>

                                <span className="inline-block px-3 py-1 rounded bg-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-4">
                                    Question {currentQ + 1} of {quizQuestions.length}
                                </span>

                                <h3 className="text-xl font-bold mb-6 leading-snug">{currentQuestion.question}</h3>

                                <div className="grid gap-3">
                                    {currentQuestion.options.map((option, idx) => {
                                        const isAnswered = selectedAnswer !== null
                                        const isCorrect = idx === currentQuestion.correct
                                        const isSelected = selectedAnswer === idx
                                        let cls = 'bg-white/5 border-transparent hover:bg-white/10 hover:border-white/10'
                                        if (isAnswered) {
                                            if (isCorrect) cls = 'bg-green-500/20 border-green-500 text-green-300'
                                            else if (isSelected) cls = 'bg-red-500/20 border-red-500 text-red-300'
                                            else cls = 'bg-white/5 border-transparent opacity-50'
                                        }
                                        return (
                                            <button key={idx} onClick={() => handleAnswerSelect(idx)} disabled={isAnswered}
                                                className={`p-4 rounded-xl text-left transition-all border-2 flex items-center gap-4 ${cls}`}>
                                                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-sm ${isAnswered && isCorrect ? 'border-green-400 text-green-400' :
                                                    isAnswered && isSelected ? 'border-red-400 text-red-400' :
                                                        'border-slate-600 text-slate-500'
                                                    }`}>
                                                    {isAnswered && isCorrect ? <span className="material-icons text-sm">check</span> :
                                                        isAnswered && isSelected ? <span className="material-icons text-sm">close</span> :
                                                            String.fromCharCode(65 + idx)}
                                                </div>
                                                <span className="font-medium text-sm">{option}</span>
                                            </button>
                                        )
                                    })}
                                </div>

                                {showExplanation && currentQuestion.explanation && (
                                    <div className="mt-4 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="material-icons text-blue-400 text-sm">lightbulb</span>
                                            <span className="text-blue-400 text-xs font-bold uppercase tracking-wider">Explanation</span>
                                        </div>
                                        <p className="text-slate-300 text-sm">{currentQuestion.explanation}</p>
                                    </div>
                                )}

                                <div className="mt-6 flex justify-end">
                                    <button onClick={handleNext} disabled={selectedAnswer === null}
                                        className="px-8 py-3 bg-primary text-background-dark font-black uppercase tracking-widest rounded-xl hover:shadow-lg hover:shadow-primary/20 disabled:opacity-50 transition-all">
                                        {currentQ < quizQuestions.length - 1 ? 'Next' : 'Finish'}
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="text-center py-20 text-slate-500">
                                <span className="material-icons text-4xl mb-2">hourglass_empty</span>
                                <p>Preparing quiz...</p>
                            </div>
                        )}
                    </div>
                </section>

                {/* Right: Objectives & Claim */}
                <aside className="w-[380px] flex flex-col gap-4 shrink-0">
                    {/* Subject Info */}
                    <div className="bg-white/5 border border-primary/10 rounded-xl p-5">
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-3">Today's Quest</p>
                        <h3 className="text-lg font-bold text-primary mb-1">{dailyQuest.subject.name}</h3>
                        <p className="text-sm text-slate-400 mb-2">{dailyQuest.unit.name}</p>
                        <div className="flex items-center gap-2 text-xs text-slate-500 mb-4">
                            <span className="material-icons text-xs">school</span>
                            <span>{dailyQuest.subject.code}</span>
                            <span>•</span>
                            <span className="text-primary">{dailyQuest.subject.type}</span>
                        </div>
                    </div>

                    {/* Streak */}
                    <div className="flex items-center gap-2 p-3 bg-primary/10 rounded-lg border border-primary/20">
                        <span className="material-icons text-primary">bolt</span>
                        <p className="text-xs text-primary font-bold">STREAK ACTIVE: x1.2 XP MULTIPLIER</p>
                    </div>

                    {/* Claim */}
                    <button onClick={handleClaim}
                        disabled={claiming || claimed || !quizComplete || (quizScore / quizQuestions.length) < 0.6}
                        className={`w-full font-black py-4 rounded-lg flex items-center justify-center gap-2 transition-all uppercase tracking-tighter shadow-lg ${claimed ? 'bg-slate-700 text-slate-400 cursor-default' :
                            !quizComplete ? 'bg-slate-800 text-slate-500 cursor-not-allowed' :
                                'bg-primary text-background-dark hover:opacity-90 shadow-[0_4px_20px_rgba(19,236,91,0.4)]'
                            }`}
                    >
                        {claiming ? (
                            <><span className="animate-spin material-icons">sync</span> Claiming...</>
                        ) : claimed ? (
                            <><span className="material-icons">check_circle</span> Quest Completed</>
                        ) : !quizComplete ? (
                            <><span className="material-icons">lock</span> Complete Quiz First</>
                        ) : (
                            <>Confirm & Claim +50 XP</>
                        )}
                    </button>

                    {/* Objectives */}
                    <div className="bg-white/5 border border-primary/10 rounded-xl p-5">
                        <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4">Objectives</h4>
                        <div className="space-y-3">
                            {objectives.map((obj, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <span className={`material-icons text-sm ${obj.done ? 'text-primary' : 'text-slate-500'}`}>
                                        {obj.done ? 'check_circle' : 'radio_button_unchecked'}
                                    </span>
                                    <span className={`text-sm ${obj.done ? 'line-through text-slate-500' : ''}`}>{obj.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Link to Subjects */}
                    <button onClick={() => navigate('/subjects')} className="w-full px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-sm font-bold text-slate-400 hover:text-white hover:border-primary/30 transition-all flex items-center justify-center gap-2">
                        <span className="material-icons text-sm">school</span>
                        Browse All Subjects
                    </button>
                </aside>
            </main>
        </div>
    )
}
