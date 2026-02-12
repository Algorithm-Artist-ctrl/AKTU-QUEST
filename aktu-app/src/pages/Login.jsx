import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabase'

export default function Login() {
    const [mode, setMode] = useState('login') // 'login' | 'signup' | 'verify' | 'forgot'
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [displayName, setDisplayName] = useState('')
    const [otp, setOtp] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const [successMsg, setSuccessMsg] = useState('')

    const { signIn, signUp, signInWithGoogle } = useAuth()
    const navigate = useNavigate()

    async function handleSubmit(e) {
        e.preventDefault()
        setError('')
        setSuccessMsg('')
        setLoading(true)

        if (mode === 'login') {
            const { error } = await signIn(email, password)
            if (error) {
                setError(error.message)
            } else {
                // Redirect to Dashboard after login
                navigate('/dashboard')
            }
        } else if (mode === 'signup') {
            if (password.length < 6) {
                setError('Password must be at least 6 characters')
                setLoading(false)
                return
            }
            const { data, error } = await signUp(email, password, displayName || email.split('@')[0])
            if (error) {
                setError(error.message)
            } else {
                // Demo mode: auto-login and redirect to landing
                navigate('/landing')
            }
        } else if (mode === 'verify') {
            // Verify OTP sent to email
            const { data, error } = await supabase.auth.verifyOtp({
                email,
                token: otp,
                type: 'email',
            })
            if (error) {
                setError(error.message)
            } else {
                setSuccessMsg('Email verified! You can now log in.')
                setMode('login')
            }
        } else if (mode === 'forgot') {
            const { error } = await supabase.auth.resetPasswordForEmail(email, {
                redirectTo: window.location.origin + '/login',
            })
            if (error) {
                setError(error.message)
            } else {
                setSuccessMsg('Password reset link sent! Check your email.')
                setMode('login')
            }
        }
        setLoading(false)
    }

    // Send OTP for email verification
    async function handleSendOtp() {
        setError('')
        setSuccessMsg('')
        if (!email) {
            setError('Enter your email first')
            return
        }
        setLoading(true)
        const { error } = await supabase.auth.signInWithOtp({
            email,
            options: { shouldCreateUser: false }
        })
        if (error) {
            setError(error.message)
        } else {
            setSuccessMsg('Verification code sent to your email!')
            setMode('verify')
        }
        setLoading(false)
    }

    // Resend confirmation email
    async function handleResendConfirmation() {
        setError('')
        setSuccessMsg('')
        if (!email) {
            setError('Enter your email first')
            return
        }
        setLoading(true)
        const { error } = await supabase.auth.resend({
            type: 'signup',
            email,
        })
        if (error) {
            setError(error.message)
        } else {
            setSuccessMsg('Verification email resent! Please check your inbox.')
        }
        setLoading(false)
    }

    async function handleGoogleLogin() {
        setError('')
        setLoading(true)
        const { error } = await signInWithGoogle()
        if (error) {
            setError('Google login requires setup. Use email login for now, or contact admin to enable Google OAuth.')
        }
        setLoading(false)
    }

    function getTitle() {
        switch (mode) {
            case 'signup': return 'Create Character'
            case 'verify': return 'Verify Email'
            case 'forgot': return 'Reset Password'
            default: return 'Access Portal'
        }
    }

    function getSubtitle() {
        switch (mode) {
            case 'signup': return 'Create your account to begin the quest.'
            case 'verify': return 'Enter the verification code sent to your email.'
            case 'forgot': return 'Enter your email to receive a password reset link.'
            default: return 'Enter your credentials to resume your quest.'
        }
    }

    return (
        <div className="min-h-screen flex bg-background-dark" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            {/* Left Side: Immersive Visuals */}
            <section className="hidden md:flex md:w-3/5 lg:w-4/6 relative overflow-hidden bg-background-dark grid-bg items-center justify-center border-r border-primary/20">
                {/* Decorative Elements */}
                <div className="absolute top-10 left-10 flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center glow-effect">
                        <span className="material-symbols-outlined text-background-dark">bolt</span>
                    </div>
                    <Link to="/" className="text-xl font-extrabold tracking-tight">
                        <span className="text-white">AKTU </span>
                        <span className="text-primary">Quest</span>
                    </Link>
                </div>

                {/* Central Tree Visual */}
                <div className="relative w-80 h-80">
                    <div className="absolute inset-0 rounded-full border-2 border-primary/20 flex items-center justify-center overflow-hidden">
                        <div className="w-full h-full bg-gradient-to-b from-primary/10 to-transparent rounded-full flex items-center justify-center">
                            <div className="text-8xl opacity-20">🌳</div>
                        </div>
                    </div>
                    {/* Skill Nodes */}
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 skill-node bg-[#7c3aed] p-3 rounded-full">
                        <span className="material-symbols-outlined text-white">data_object</span>
                    </div>
                    <div className="absolute bottom-10 -left-6 skill-node bg-primary p-3 rounded-full" style={{ animationDelay: '0.5s' }}>
                        <span className="material-symbols-outlined text-background-dark">functions</span>
                    </div>
                    <div className="absolute bottom-10 -right-6 skill-node bg-primary p-3 rounded-full" style={{ animationDelay: '1s' }}>
                        <span className="material-symbols-outlined text-background-dark">precision_manufacturing</span>
                    </div>
                </div>

                {/* Headline */}
                <div className="absolute bottom-40 left-0 right-0 text-center px-10">
                    <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-4">
                        Level Up Your <span className="text-primary">Degree</span><span className="text-primary animate-pulse">.</span>
                    </h1>
                    <p className="text-slate-400 text-base max-w-md mx-auto">
                        Master the AKTU syllabus through an RPG experience. Track progress, earn badges, and dominate the leaderboard.
                    </p>
                </div>

                {/* Stats Counters */}
                <div className="absolute bottom-20 left-0 right-0 flex justify-center gap-12 px-10">
                    {[
                        { value: "45K+", label: "STUDENTS" },
                        { value: "120+", label: "SKILL TREES" },
                        { value: "98%", label: "SUCCESS RATE" },
                    ].map((s, i) => (
                        <div key={i} className="text-center stat-counter" style={{ animationDelay: `${i * 0.2}s` }}>
                            <div className="text-3xl font-extrabold text-white">{s.value}</div>
                            <div className="text-xs font-bold text-primary tracking-widest uppercase">{s.label}</div>
                        </div>
                    ))}
                </div>

                {/* Bottom Status */}
                <div className="absolute bottom-6 left-10 right-10 flex justify-between items-center text-slate-500">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                        <span className="text-xs font-display">SYSTEM STATUS: ONLINE</span>
                    </div>
                    <span className="text-xs font-display">VERSION 2.4.0_PROXIMA</span>
                </div>
            </section>

            {/* Right Side: Auth Forms */}
            <section className="w-full md:w-2/5 lg:w-2/6 flex items-center justify-center p-6 lg:p-12 relative bg-background-dark">
                <div className="w-full max-w-sm space-y-5">
                    <div>
                        <h2 className="text-2xl font-extrabold tracking-tight uppercase mb-2">{getTitle()}</h2>
                        <p className="text-sm text-slate-400">{getSubtitle()}</p>
                    </div>

                    {/* Error/Success Messages */}
                    {error && (
                        <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-medium flex items-center gap-2">
                            <span className="material-symbols-outlined text-sm">error</span>
                            {error}
                        </div>
                    )}
                    {successMsg && (
                        <div className="p-3 rounded-lg bg-primary/10 border border-primary/30 text-primary text-sm font-medium flex items-center gap-2">
                            <span className="material-symbols-outlined text-sm">check_circle</span>
                            {successMsg}
                        </div>
                    )}

                    {/* Mode Tabs (Login / Sign Up / Verify) */}
                    {(mode === 'login' || mode === 'signup') && (
                        <div className="flex rounded-full bg-slate-800/50 p-1">
                            <button
                                onClick={() => { setMode('login'); setError(''); setSuccessMsg('') }}
                                className={`flex-1 py-3 text-sm font-bold rounded-full transition-all uppercase tracking-widest ${mode === 'login' ? 'bg-primary text-background-dark' : 'text-slate-400 hover:text-slate-200'}`}
                            >
                                LOGIN
                            </button>
                            <button
                                onClick={() => { setMode('signup'); setError(''); setSuccessMsg('') }}
                                className={`flex-1 py-3 text-sm font-bold rounded-full transition-all uppercase tracking-widest ${mode === 'signup' ? 'bg-primary text-background-dark' : 'text-slate-400 hover:text-slate-200'}`}
                            >
                                SIGN UP
                            </button>
                        </div>
                    )}

                    {/* Google Login (only on login/signup modes) */}
                    {(mode === 'login' || mode === 'signup') && (
                        <>
                            <button
                                onClick={handleGoogleLogin}
                                disabled={loading}
                                className="w-full flex items-center justify-center gap-3 py-3 px-4 border border-slate-800 rounded-full hover:bg-slate-800 transition-colors font-medium disabled:opacity-50"
                            >
                                <svg className="w-5 h-5" viewBox="0 0 24 24">
                                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                </svg>
                                Continue with Google
                            </button>

                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-slate-800"></div>
                                </div>
                                <div className="relative flex justify-center text-xs uppercase">
                                    <span className="bg-background-dark px-4 text-slate-500 tracking-widest font-bold">Or Email</span>
                                </div>
                            </div>
                        </>
                    )}

                    {/* Back to Login from verify/forgot*/}
                    {(mode === 'verify' || mode === 'forgot') && (
                        <button
                            onClick={() => { setMode('login'); setError(''); setSuccessMsg('') }}
                            className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
                        >
                            <span className="material-symbols-outlined text-sm">arrow_back</span>
                            Back to Login
                        </button>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Display Name (only for signup) */}
                        {mode === 'signup' && (
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2" htmlFor="display_name">
                                    Character Name
                                </label>
                                <div className="relative">
                                    <span className="absolute left-5 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 text-xl">badge</span>
                                    <input
                                        className="w-full pl-14 pr-6 py-4 rounded-full bg-slate-800/50 border border-transparent focus:border-primary focus:ring-0 transition-all placeholder:text-slate-500 font-display text-white outline-none"
                                        id="display_name"
                                        placeholder="Aryan Sharma"
                                        type="text"
                                        value={displayName}
                                        onChange={(e) => setDisplayName(e.target.value)}
                                    />
                                </div>
                            </div>
                        )}

                        {/* Email (login, signup, verify, forgot) */}
                        {(mode === 'login' || mode === 'signup' || mode === 'forgot') && (
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2" htmlFor="email">
                                    {mode === 'forgot' ? 'Your Email' : mode === 'signup' ? 'University Email' : 'Email Address'}
                                </label>
                                <div className="relative">
                                    <span className="absolute left-5 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 text-xl">mail</span>
                                    <input
                                        className="w-full pl-14 pr-6 py-4 rounded-full bg-slate-800/50 border border-transparent focus:border-primary focus:ring-0 transition-all placeholder:text-slate-500 font-display text-white outline-none"
                                        id="email"
                                        placeholder="student@aktu.ac.in"
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                            </div>
                        )}

                        {/* OTP input (verify mode) */}
                        {mode === 'verify' && (
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2" htmlFor="email_display">
                                    Email
                                </label>
                                <div className="relative mb-4">
                                    <span className="absolute left-5 top-1/2 -translate-y-1/2 material-symbols-outlined text-primary text-xl">mark_email_read</span>
                                    <input
                                        className="w-full pl-14 pr-6 py-4 rounded-full bg-primary/5 border border-primary/20 text-primary font-display outline-none cursor-not-allowed"
                                        id="email_display"
                                        value={email}
                                        disabled
                                    />
                                </div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2" htmlFor="otp">
                                    Verification Code
                                </label>
                                <div className="relative">
                                    <span className="absolute left-5 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 text-xl">pin</span>
                                    <input
                                        className="w-full pl-14 pr-6 py-4 rounded-full bg-slate-800/50 border border-transparent focus:border-primary focus:ring-0 transition-all placeholder:text-slate-500 font-display text-white outline-none text-center tracking-[0.5em] text-lg"
                                        id="otp"
                                        placeholder="• • • • • •"
                                        type="text"
                                        maxLength={6}
                                        required
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                                    />
                                </div>
                            </div>
                        )}

                        {/* Password (login or signup) */}
                        {(mode === 'login' || mode === 'signup') && (
                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <label className="block text-xs font-bold uppercase tracking-widest text-slate-400" htmlFor="password">
                                        Master Password
                                    </label>
                                    {mode === 'login' && (
                                        <button
                                            type="button"
                                            onClick={() => { setMode('forgot'); setError(''); setSuccessMsg('') }}
                                            className="text-xs font-bold text-primary hover:text-primary/80 transition-colors uppercase tracking-wider"
                                        >
                                            Forgot?
                                        </button>
                                    )}
                                </div>
                                <div className="relative">
                                    <span className="absolute left-5 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 text-xl">lock</span>
                                    <input
                                        className="w-full pl-14 pr-6 py-4 rounded-full bg-slate-800/50 border border-transparent focus:border-primary focus:ring-0 transition-all placeholder:text-slate-500 font-display text-white outline-none"
                                        id="password"
                                        placeholder="••••••••"
                                        type="password"
                                        required
                                        minLength={6}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </div>
                            </div>
                        )}

                        {/* Remember me (login) */}
                        {mode === 'login' && (
                            <div className="flex items-center gap-3">
                                <input className="w-4 h-4 rounded-full bg-slate-800 border border-slate-700 checked:bg-primary checked:border-primary" id="remember" type="checkbox" />
                                <label className="text-sm text-slate-400 select-none" htmlFor="remember">Stay logged into portal</label>
                            </div>
                        )}

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-primary hover:opacity-90 text-background-dark font-bold py-4 rounded-full transition-all shadow-lg shadow-primary/20 uppercase tracking-widest text-sm flex items-center justify-center gap-2 mt-4 group disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-background-dark/30 border-t-background-dark rounded-full animate-spin"></div>
                                    Processing...
                                </>
                            ) : (
                                <>
                                    {mode === 'login' && 'Enter The Realm'}
                                    {mode === 'signup' && 'Create Character'}
                                    {mode === 'verify' && 'Verify Email'}
                                    {mode === 'forgot' && 'Send Reset Link'}
                                    <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                                </>
                            )}
                        </button>
                    </form>

                    {/* Verify Gmail option (on login screen) */}
                    {mode === 'login' && (
                        <div className="p-4 rounded-xl bg-slate-800/30 border border-slate-800 space-y-3">
                            <div className="flex items-center gap-2 text-sm font-bold text-white">
                                <span className="material-symbols-outlined text-primary text-lg">verified</span>
                                Verify Your Email
                            </div>
                            <p className="text-xs text-slate-400">
                                Didn't get a confirmation email? Verify your account by entering your email above and clicking below.
                            </p>
                            <div className="flex gap-2">
                                <button
                                    onClick={handleResendConfirmation}
                                    disabled={loading}
                                    className="flex-1 py-2.5 rounded-full border border-primary/30 text-primary text-xs font-bold uppercase tracking-widest hover:bg-primary/10 transition-all disabled:opacity-50"
                                >
                                    Resend Email
                                </button>
                                <button
                                    onClick={handleSendOtp}
                                    disabled={loading}
                                    className="flex-1 py-2.5 rounded-full border border-primary/30 text-primary text-xs font-bold uppercase tracking-widest hover:bg-primary/10 transition-all disabled:opacity-50"
                                >
                                    Send OTP
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Footer links */}
                    <p className="text-center text-sm text-slate-500">
                        {mode === 'login' && (
                            <>New to the Quest?{' '}<button onClick={() => { setMode('signup'); setError(''); setSuccessMsg('') }} className="text-primary font-bold hover:underline">Initialize your character</button></>
                        )}
                        {mode === 'signup' && (
                            <>Already questing?{' '}<button onClick={() => { setMode('login'); setError(''); setSuccessMsg('') }} className="text-primary font-bold hover:underline">Return to portal</button></>
                        )}
                        {mode === 'verify' && (
                            <>Didn't receive the code?{' '}<button onClick={handleSendOtp} className="text-primary font-bold hover:underline">Resend code</button></>
                        )}
                    </p>
                    <div className="flex justify-center gap-8 text-xs text-slate-600 pt-2">
                        <Link className="hover:text-slate-400 transition-colors" to="/help">HELP</Link>
                        <Link className="hover:text-slate-400 transition-colors" to="/terms">TERMS</Link>
                        <Link className="hover:text-slate-400 transition-colors" to="/privacy">PRIVACY</Link>
                    </div>
                </div>

                {/* Background blurs */}
                <div className="fixed bottom-[-10%] right-[-5%] w-[30%] h-[30%] bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
            </section>
        </div>
    )
}
