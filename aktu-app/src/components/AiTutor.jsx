import { useState, useRef, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { sendToAI } from '../lib/openai'

const QUICK_ACTIONS = [
    { icon: 'lightbulb', label: 'Explain', prompt: 'Explain this concept in simple terms with an example.' },
    { icon: 'code', label: 'Code', prompt: 'Give me a code example for this concept.' },
    { icon: 'quiz', label: 'MCQ', prompt: 'Generate a practice MCQ question on this topic with 4 options and the correct answer.' },
    { icon: 'tips_and_updates', label: 'Exam Tips', prompt: 'What are the most important points about this topic for AKTU exams?' },
    { icon: 'route', label: 'Study Plan', prompt: 'Create a study plan for me based on my current progress and semester.' },
    { icon: 'help', label: 'Help', prompt: 'What can you help me with? Show me your capabilities.' },
]

// Map routes to human-readable page names & default contexts
const PAGE_CONTEXT_MAP = {
    '/dashboard': { page: 'Dashboard', topic: 'General Dashboard Navigation & Unit Selection' },
    '/subjects': { page: 'Subjects', topic: 'Subject Selection & Unit Study' },
    '/quest': { page: 'Quest', topic: 'Active Quest / Quiz' },
    '/leaderboard': { page: 'Leaderboard', topic: 'Rankings & Competition' },
    '/profile': { page: 'Profile', topic: 'User Profile & Achievements' },
    '/settings': { page: 'Settings', topic: 'App Configuration' },
    '/notes': { page: 'Notes', topic: 'Study Notes & Materials' },
    '/papers': { page: 'Papers', topic: 'Previous Year Papers' },
    '/shop': { page: 'Item Shop', topic: 'Spending Gold & Rewards' },
    '/landing': { page: 'Landing', topic: 'Platform Overview' },
    '/login': { page: 'Login', topic: 'Account Access' },
    '/faq': { page: 'FAQ', topic: 'Common Questions' },
    '/about': { page: 'About', topic: 'Platform Information' },
    '/help': { page: 'Help Center', topic: 'Getting Help' },
    '/onboarding': { page: 'Onboarding', topic: 'Initial Setup' },
}

function formatText(text) {
    return text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/```(\w+)?\n?([\s\S]*?)```/g, '<pre class="bg-black/40 p-3 rounded-lg text-primary text-xs overflow-x-auto my-2 border border-primary/10"><code>$2</code></pre>')
        .replace(/`([^`]+)`/g, '<code class="bg-black/30 px-1.5 py-0.5 rounded text-primary text-xs">$1</code>')
        .replace(/\n/g, '<br/>')
}

export default function AiTutor({ topicContext: propTopicContext }) {
    const { profile } = useAuth()
    const location = useLocation()
    const [isOpen, setIsOpen] = useState(false)
    const [messages, setMessages] = useState([])
    const [input, setInput] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const chatEndRef = useRef(null)
    const inputRef = useRef(null)

    // Determine page context from route
    const pageInfo = PAGE_CONTEXT_MAP[location.pathname] || { page: 'Unknown', topic: 'General Help' }
    const currentTopicContext = propTopicContext || pageInfo.topic

    // Build user context from profile + location
    const userContext = {
        displayName: profile?.display_name,
        branch: profile?.branch,
        year: profile?.year,
        semester: profile?.semester,
        level: profile?.level,
        xp: profile?.xp,
        streak: profile?.streak,
        gold: profile?.gold,
        currentPage: pageInfo.page,
        topicContext: currentTopicContext,
    }

    // Set initial greeting when opened for the first time
    useEffect(() => {
        if (isOpen && messages.length === 0) {
            const greeting = profile?.display_name
                ? `Hey ${profile.display_name}! 🎯 I'm your Quest Guide — a real AI assistant powered by GPT.\n\nI can see you're on the **${pageInfo.page}** page. I know your branch, semester, and progress — so just ask me anything!\n\n**Try these:**\n- Ask me to explain any concept\n- Request practice MCQs\n- Get AKTU exam tips\n- Ask for code examples\n- Get a personalized study plan`
                : `Hey there! 🎯 I'm your Quest Guide — a real AI assistant.\n\nAsk me anything about your studies, the platform, or AKTU exams!`

            setMessages([{ role: 'model', text: greeting }])
        }
    }, [isOpen])

    // Re-generate greeting when page changes (only if no real conversation yet)
    useEffect(() => {
        if (isOpen && messages.length === 1) {
            const greeting = profile?.display_name
                ? `Hey ${profile.display_name}! 🎯 I see you're now on **${pageInfo.page}**. How can I help you here?`
                : `I see you're on the **${pageInfo.page}** page. What would you like help with?`
            setMessages([{ role: 'model', text: greeting }])
        }
    }, [location.pathname])

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages])

    useEffect(() => {
        if (isOpen) inputRef.current?.focus()
    }, [isOpen])

    async function sendMessage(text) {
        if (!text.trim() || loading) return

        const userMsg = { role: 'user', text: text.trim() }
        const updatedMessages = [...messages, userMsg]
        setMessages(updatedMessages)
        setInput('')
        setLoading(true)
        setError(null)

        try {
            // Send only the last 20 messages for context window management
            const recentMessages = updatedMessages.slice(-20)
            const reply = await sendToAI(recentMessages, userContext)
            setMessages(prev => [...prev, { role: 'model', text: reply }])
        } catch (err) {
            console.error('AI error:', err)
            setError(err.message)
            setMessages(prev => [...prev, {
                role: 'model',
                text: `⚠️ I'm having trouble connecting to my brain right now.\n\n**Common fix:**\n- Check your internet connection\n- If you are the developer, check the browser console for API key errors\n\nError details: ${err.message}`
            }])
        } finally {
            setLoading(false)
        }
    }

    function handleSubmit(e) {
        e.preventDefault()
        sendMessage(input)
    }

    function clearChat() {
        setMessages([])
        setError(null)
    }

    return (
        <>
            {/* Floating Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${isOpen
                    ? 'bg-slate-800 border border-slate-700 rotate-0'
                    : 'bg-primary text-background-dark shadow-[0_0_25px_rgba(19,236,91,0.4)] hover:scale-110'
                    }`}
                title="Quest Guide AI"
            >
                <span className="material-icons text-2xl">
                    {isOpen ? 'close' : 'smart_toy'}
                </span>
            </button>

            {/* Chat Panel */}
            <div
                className={`fixed bottom-24 right-6 z-50 w-[420px] max-w-[calc(100vw-3rem)] max-h-[70vh] bg-[#0d1117] border border-primary/20 rounded-2xl shadow-2xl shadow-primary/10 flex flex-col overflow-hidden transition-all duration-300 origin-bottom-right ${isOpen ? 'scale-100 opacity-100 pointer-events-auto' : 'scale-90 opacity-0 pointer-events-none'
                    }`}
            >
                {/* Header */}
                <div className="p-4 border-b border-primary/10 bg-primary/5 flex items-center gap-3 shrink-0">
                    <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                        <span className="material-icons text-primary">psychology</span>
                    </div>
                    <div className="flex-1">
                        <h3 className="text-sm font-extrabold text-white tracking-tight">Quest Guide AI</h3>
                        <p className="text-[10px] text-primary uppercase tracking-widest font-bold">
                            GPT-4o • {pageInfo.page}
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={clearChat}
                            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                            title="Clear chat"
                        >
                            <span className="material-icons text-sm text-slate-400">delete_sweep</span>
                        </button>
                        <div className="flex items-center gap-1.5">
                            <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                            <span className="text-[10px] text-primary font-bold uppercase tracking-widest">Live</span>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="p-2 border-b border-primary/10 flex gap-1.5 overflow-x-auto shrink-0" style={{ scrollbarWidth: 'none' }}>
                    {QUICK_ACTIONS.map((action, i) => (
                        <button
                            key={i}
                            onClick={() => sendMessage(action.prompt)}
                            disabled={loading}
                            className="flex items-center gap-1 px-2.5 py-1.5 bg-slate-800/80 border border-slate-700 rounded-full text-[10px] font-bold text-slate-300 hover:border-primary/50 hover:text-primary transition-all whitespace-nowrap shrink-0 disabled:opacity-50"
                        >
                            <span className="material-icons text-xs">{action.icon}</span>
                            {action.label}
                        </button>
                    ))}
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-[200px]" style={{ scrollbarWidth: 'thin', scrollbarColor: '#13ec5b33 transparent' }}>
                    {messages.map((msg, i) => (
                        <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                            {msg.role === 'model' && (
                                <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                                    <span className="material-icons text-primary text-sm">smart_toy</span>
                                </div>
                            )}
                            <div
                                className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${msg.role === 'user'
                                    ? 'bg-primary text-background-dark font-medium rounded-br-md'
                                    : 'bg-slate-800/80 text-slate-200 border border-slate-700/50 rounded-bl-md'
                                    }`}
                                dangerouslySetInnerHTML={{ __html: formatText(msg.text) }}
                            />
                        </div>
                    ))}

                    {loading && (
                        <div className="flex gap-3">
                            <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/20 flex items-center justify-center shrink-0">
                                <span className="material-icons text-primary text-sm animate-pulse">smart_toy</span>
                            </div>
                            <div className="bg-slate-800/80 border border-slate-700/50 rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-2">
                                <div className="flex gap-1">
                                    <div className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                    <div className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                    <div className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                                </div>
                                <span className="text-xs text-slate-400">Thinking...</span>
                            </div>
                        </div>
                    )}
                    <div ref={chatEndRef} />
                </div>

                {/* Input */}
                <form onSubmit={handleSubmit} className="p-3 border-t border-primary/10 bg-[#0a0e14] flex items-center gap-2 shrink-0">
                    <input
                        ref={inputRef}
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask anything..."
                        disabled={loading}
                        className="flex-1 bg-slate-800/50 border border-slate-700 rounded-full px-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-primary/50 transition-colors disabled:opacity-50"
                    />
                    <button
                        type="submit"
                        disabled={loading || !input.trim()}
                        className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-background-dark hover:opacity-90 transition-opacity disabled:opacity-30 disabled:cursor-not-allowed shrink-0"
                    >
                        <span className="material-icons text-lg">send</span>
                    </button>
                </form>
            </div>
        </>
    )
}
