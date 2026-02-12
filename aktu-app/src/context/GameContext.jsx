import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from './AuthContext'
import { useToast } from './ToastContext'

const GameContext = createContext({})

export const useGame = () => useContext(GameContext)

export function GameProvider({ children }) {
    const { user, profile, refreshProfile } = useAuth()
    const { addToast } = useToast()
    const [inventory, setInventory] = useState([])
    const [audioEnabled, setAudioEnabled] = useState(true)

    // Load inventory
    useEffect(() => {
        if (user) {
            fetchInventory()

            // Load settings
            const savedAudio = localStorage.getItem('aktu_audio_enabled')
            setAudioEnabled(savedAudio !== 'false')
        }
    }, [user])

    async function fetchInventory() {
        if (!user) return
        const { data, error } = await supabase
            .from('user_inventory')
            .select('*, items(*)')
            .eq('user_id', user.id)

        if (!error && data) {
            setInventory(data.map(i => i.items))
        }
    }

    async function awardXP(amount, reason = "Quest Complete") {
        if (!user || !profile) return

        const newXP = (profile.xp || 0) + amount
        const currentLevel = profile.level || 1

        // Simple level formula: Level = 1 + floor(XP / 1000)
        const newLevel = 1 + Math.floor(newXP / 1000)

        const updates = { xp: newXP }

        if (newLevel > currentLevel) {
            updates.level = newLevel
            updates.gold = (profile.gold || 0) + 50 // Bonus gold for leveling up
            addToast(`LEVEL UP! You reached Level ${newLevel}!`, 'success')
            playSound('levelup')
        } else {
            addToast(`+${amount} XP: ${reason}`, 'success')
            playSound('success')
        }

        const { error } = await supabase
            .from('profiles')
            .update(updates)
            .eq('id', user.id)

        if (error) {
            console.error('Error awarding XP:', error)
            addToast("Failed to sync progress", "error")
        } else {
            if (refreshProfile) await refreshProfile()
        }
    }

    // Audio System
    function playSound(type) {
        if (!audioEnabled) return

        // Simple mapping to local or CDN files
        const sounds = {
            success: 'https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3',
            error: 'https://assets.mixkit.co/active_storage/sfx/2003/2003-preview.mp3',
            levelup: 'https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3',
            click: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3'
        }

        if (sounds[type]) {
            const audio = new Audio(sounds[type])
            audio.volume = 0.5
            audio.play().catch(e => console.log('Audio play failed', e))
        }
    }

    function toggleAudio() {
        setAudioEnabled(prev => {
            localStorage.setItem('aktu_audio_enabled', !prev)
            return !prev
        })
    }

    const value = {
        inventory,
        awardXP,
        playSound,
        audioEnabled,
        toggleAudio
    }

    return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}
