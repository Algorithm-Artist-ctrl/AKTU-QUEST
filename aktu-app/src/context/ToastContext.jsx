import { createContext, useContext, useState, useCallback } from 'react'

const ToastContext = createContext()

export function useToast() {
    return useContext(ToastContext)
}

export function ToastProvider({ children }) {
    const [toasts, setToasts] = useState([])

    const addToast = useCallback((msg, type = 'info') => {
        const id = Date.now()
        setToasts(prev => [...prev, { id, msg, type }])

        // Auto remove after 3 seconds
        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id))
        }, 3000)
    }, [])

    return (
        <ToastContext.Provider value={{ addToast }}>
            {children}
            {/* Toast Container */}
            <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] flex flex-col items-center gap-2 pointer-events-none w-full max-w-sm px-4">
                {toasts.map(t => (
                    <div
                        key={t.id}
                        className={`pointer-events-auto px-6 py-3 rounded-full font-bold shadow-2xl transition-all duration-300 transform translate-y-0 text-sm flex items-center gap-2 animate-bounce ${t.type === 'success' ? 'bg-primary text-background-dark shadow-[0_0_20px_rgba(19,236,91,0.4)]' :
                                t.type === 'error' ? 'bg-red-500 text-white shadow-red-500/20' :
                                    'bg-slate-800 text-white border border-white/10'
                            }`}
                    >
                        {t.type === 'success' && <span className="material-symbols-outlined text-lg">check_circle</span>}
                        {t.type === 'error' && <span className="material-symbols-outlined text-lg">error</span>}
                        {t.type === 'info' && <span className="material-symbols-outlined text-lg">info</span>}
                        {t.msg}
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    )
}
