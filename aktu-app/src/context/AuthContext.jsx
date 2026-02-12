import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

const AuthContext = createContext({})

export const useAuth = () => useContext(AuthContext)

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Get initial session
        supabase.auth.getSession().then(({ data: { session } }) => {
            setUser(session?.user ?? null)
            if (session?.user) {
                fetchProfile(session.user.id)
            } else {
                setLoading(false)
            }
        })

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null)
            if (session?.user) {
                fetchProfile(session.user.id)
            } else {
                setProfile(null)
                setLoading(false)
            }
        })

        return () => subscription.unsubscribe()
    }, [])

    async function fetchProfile(userId) {
        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', userId)
                .single()

            if (error) {
                console.warn('Error fetching profile:', error)
            }

            if (data) {
                setProfile(data)

                // Subscribe to profile changes
                const channel = supabase
                    .channel('profile-changes')
                    .on(
                        'postgres_changes',
                        {
                            event: 'UPDATE',
                            schema: 'public',
                            table: 'profiles',
                            filter: `id=eq.${userId}`,
                        },
                        (payload) => {
                            setProfile(payload.new)
                            // Dispatch event for other listeners if needed
                            window.dispatchEvent(new Event('profileUpdated'))
                        }
                    )
                    .subscribe()

                return () => supabase.removeChannel(channel)
            }
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    async function signUp(email, password, displayName) {
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: displayName,
                    avatar_url: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
                }
            }
        })
        return { data, error }
    }

    async function signIn(email, password) {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password
        })
        return { data, error }
    }

    async function signOut() {
        const { error } = await supabase.auth.signOut()
        setProfile(null)
        setUser(null)
        return { error }
    }

    async function signInWithGoogle() {
        const { data, error } = await supabase.auth.signInWithOAuth({
            provider: 'google'
        })
        return { data, error }
    }

    // Manual refresh if needed
    async function refreshProfile() {
        if (user) await fetchProfile(user.id)
    }

    const value = {
        user,
        profile,
        loading,
        signUp,
        signIn,
        signOut,
        signInWithGoogle,
        refreshProfile,
        isDemo: false // No longer demo mode
    }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
