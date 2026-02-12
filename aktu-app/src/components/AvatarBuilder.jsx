import { useState } from 'react'
import AvatarDisplay, { AVATAR_OPTIONS, DEFAULT_CONFIG } from './AvatarDisplay'

const SKIN_PREVIEW = {
    light: '#FDDCB5', fair: '#F5C5A3', medium: '#D4A373',
    tan: '#B07D56', brown: '#8C5E3C', dark: '#5C3A1E',
}

const HAIR_PREVIEW = {
    black: '#1A1A2E', brown: '#5C3317', auburn: '#8B3A2F',
    blonde: '#D4A843', red: '#B83B26', blue: '#3B82F6',
}

const OUTFIT_PREVIEW = {
    green: '#13EC5B', blue: '#3B82F6', purple: '#8B5CF6',
    red: '#EF4444', orange: '#F97316', pink: '#EC4899',
}

const HAIR_LABELS = {
    short: 'Short', spiky: 'Spiky', buzz: 'Buzz Cut', side_part: 'Side Part',
    curly: 'Curly', mohawk: 'Mohawk', long: 'Long', bob: 'Bob',
    ponytail: 'Ponytail', bun: 'Bun', pixie: 'Pixie',
}

const ACCESSORY_ICONS = {
    none: 'block', glasses: 'visibility', sunglasses: 'light_mode',
    headband: 'sports_martial_arts', earrings: 'diamond', cap: 'sports_esports',
}

/**
 * AvatarBuilder — Full-screen modal for customizing the emote character.
 *
 * Props:
 *   isOpen: boolean
 *   onClose: () => void
 *   initialConfig: object (current avatar_config)
 *   onSave: (config) => Promise<void>  — called with the new config
 */
export default function AvatarBuilder({ isOpen, onClose, initialConfig, onSave }) {
    const [config, setConfig] = useState({ ...DEFAULT_CONFIG, ...initialConfig })
    const [saving, setSaving] = useState(false)
    const [activeTab, setActiveTab] = useState('gender')

    if (!isOpen) return null

    const update = (key, value) => {
        setConfig(prev => {
            const next = { ...prev, [key]: value }
            // When gender changes, reset hair to a valid option for that gender
            if (key === 'gender') {
                const validHairs = AVATAR_OPTIONS.hairStyles[value] || AVATAR_OPTIONS.hairStyles.other
                if (!validHairs.includes(prev.hairStyle)) {
                    next.hairStyle = validHairs[0]
                }
            }
            return next
        })
    }

    const handleSave = async () => {
        setSaving(true)
        try {
            await onSave(config)
            onClose()
        } catch (err) {
            console.error('Save avatar error:', err)
        } finally {
            setSaving(false)
        }
    }

    const tabs = [
        { id: 'gender', icon: 'wc', label: 'Gender' },
        { id: 'skin', icon: 'palette', label: 'Skin' },
        { id: 'hair', icon: 'face', label: 'Hair' },
        { id: 'eyes', icon: 'visibility', label: 'Eyes' },
        { id: 'outfit', icon: 'checkroom', label: 'Outfit' },
        { id: 'accessories', icon: 'auto_awesome', label: 'Extras' },
    ]

    const currentHairOptions = AVATAR_OPTIONS.hairStyles[config.gender] || AVATAR_OPTIONS.hairStyles.other

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="bg-background-dark border border-primary/20 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-[0_0_60px_rgba(19,236,91,0.15)]">
                {/* Header */}
                <div className="p-6 border-b border-white/5 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-black uppercase tracking-tight">Character Creator</h2>
                        <p className="text-xs text-slate-500 mt-1">Customize your avatar</p>
                    </div>
                    <button onClick={onClose} className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
                        <span className="material-icons">close</span>
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6">
                    {/* Preview */}
                    <div className="flex justify-center mb-6">
                        <div className="relative">
                            <div className="absolute -inset-2 bg-primary/20 rounded-full blur-lg"></div>
                            <AvatarDisplay config={config} size={160} className="relative rounded-full border-4 border-primary/30" />
                        </div>
                    </div>

                    {/* Tab Navigation */}
                    <div className="flex gap-1 mb-6 bg-white/5 rounded-xl p-1 overflow-x-auto">
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex-1 min-w-0 flex flex-col items-center gap-1 py-2 px-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${activeTab === tab.id
                                        ? 'bg-primary text-background-dark'
                                        : 'text-slate-500 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                <span className="material-icons text-base">{tab.icon}</span>
                                <span className="text-[10px] hidden sm:block">{tab.label}</span>
                            </button>
                        ))}
                    </div>

                    {/* Tab Content */}
                    <div className="space-y-4">
                        {/* Gender */}
                        {activeTab === 'gender' && (
                            <div>
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Select Gender</label>
                                <div className="grid grid-cols-3 gap-3">
                                    {AVATAR_OPTIONS.genders.map(g => (
                                        <button
                                            key={g}
                                            onClick={() => update('gender', g)}
                                            className={`p-4 rounded-xl border text-center transition-all ${config.gender === g
                                                    ? 'bg-primary/10 border-primary text-primary'
                                                    : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/30'
                                                }`}
                                        >
                                            <span className="material-icons text-3xl block mb-2">
                                                {g === 'male' ? 'man' : g === 'female' ? 'woman' : 'transgender'}
                                            </span>
                                            <span className="text-xs font-bold uppercase tracking-wider">{g}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Skin Tone */}
                        {activeTab === 'skin' && (
                            <div>
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Skin Tone</label>
                                <div className="grid grid-cols-6 gap-3">
                                    {AVATAR_OPTIONS.skinTones.map(tone => (
                                        <button
                                            key={tone}
                                            onClick={() => update('skinTone', tone)}
                                            className={`aspect-square rounded-xl border-2 transition-all hover:scale-110 ${config.skinTone === tone
                                                    ? 'border-primary scale-110 shadow-[0_0_12px_rgba(19,236,91,0.4)]'
                                                    : 'border-transparent'
                                                }`}
                                            style={{ backgroundColor: SKIN_PREVIEW[tone] }}
                                            title={tone}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Hair */}
                        {activeTab === 'hair' && (
                            <>
                                <div>
                                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Hair Style</label>
                                    <div className="grid grid-cols-3 gap-2">
                                        {currentHairOptions.map(style => (
                                            <button
                                                key={style}
                                                onClick={() => update('hairStyle', style)}
                                                className={`p-3 rounded-xl border text-sm font-bold transition-all ${config.hairStyle === style
                                                        ? 'bg-primary/10 border-primary text-primary'
                                                        : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/30'
                                                    }`}
                                            >
                                                {HAIR_LABELS[style] || style}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Hair Color</label>
                                    <div className="grid grid-cols-6 gap-3">
                                        {AVATAR_OPTIONS.hairColors.map(color => (
                                            <button
                                                key={color}
                                                onClick={() => update('hairColor', color)}
                                                className={`aspect-square rounded-full border-2 transition-all hover:scale-110 ${config.hairColor === color
                                                        ? 'border-primary scale-110 shadow-[0_0_12px_rgba(19,236,91,0.4)]'
                                                        : 'border-transparent'
                                                    }`}
                                                style={{ backgroundColor: HAIR_PREVIEW[color] }}
                                                title={color}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </>
                        )}

                        {/* Eyes */}
                        {activeTab === 'eyes' && (
                            <div>
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Eye Style</label>
                                <div className="grid grid-cols-4 gap-3">
                                    {AVATAR_OPTIONS.eyeStyles.map(style => (
                                        <button
                                            key={style}
                                            onClick={() => update('eyeStyle', style)}
                                            className={`p-4 rounded-xl border text-center transition-all ${config.eyeStyle === style
                                                    ? 'bg-primary/10 border-primary text-primary'
                                                    : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/30'
                                                }`}
                                        >
                                            <span className="material-icons text-2xl block mb-1">visibility</span>
                                            <span className="text-xs font-bold uppercase">{style}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Outfit */}
                        {activeTab === 'outfit' && (
                            <div>
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Outfit Color</label>
                                <div className="grid grid-cols-6 gap-3">
                                    {AVATAR_OPTIONS.outfitColors.map(color => (
                                        <button
                                            key={color}
                                            onClick={() => update('outfitColor', color)}
                                            className={`aspect-square rounded-xl border-2 transition-all hover:scale-110 ${config.outfitColor === color
                                                    ? 'border-primary scale-110 shadow-[0_0_12px_rgba(19,236,91,0.4)]'
                                                    : 'border-transparent'
                                                }`}
                                            style={{ backgroundColor: OUTFIT_PREVIEW[color] }}
                                            title={color}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Accessories */}
                        {activeTab === 'accessories' && (
                            <div>
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Accessory</label>
                                <div className="grid grid-cols-3 gap-3">
                                    {AVATAR_OPTIONS.accessories.map(acc => (
                                        <button
                                            key={acc}
                                            onClick={() => update('accessory', acc)}
                                            className={`p-4 rounded-xl border text-center transition-all ${config.accessory === acc
                                                    ? 'bg-primary/10 border-primary text-primary'
                                                    : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/30'
                                                }`}
                                        >
                                            <span className="material-icons text-2xl block mb-1">{ACCESSORY_ICONS[acc] || 'auto_awesome'}</span>
                                            <span className="text-xs font-bold uppercase">{acc}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-white/5 flex gap-3">
                    <button
                        onClick={onClose}
                        className="flex-1 py-3 bg-white/5 border border-white/10 rounded-xl font-bold text-sm hover:bg-white/10 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={saving}
                        className="flex-1 py-3 bg-primary text-background-dark rounded-xl font-black uppercase tracking-widest text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                        {saving ? (
                            <><span className="animate-spin material-icons text-sm">sync</span> Saving...</>
                        ) : (
                            <><span className="material-icons text-sm">save</span> Save Character</>
                        )}
                    </button>
                </div>
            </div>
        </div>
    )
}
