/**
 * AvatarDisplay — Renders an SVG emote character from avatar_config JSON.
 * Reusable across Profile, Dashboard, Leaderboard, etc.
 *
 * Props:
 *   config: { gender, skinTone, hairStyle, hairColor, eyeStyle, outfitColor, accessory }
 *   size: number (default 128)
 *   className: string (optional)
 *   onClick: function (optional)
 */

const SKIN_TONES = {
    light: '#FDDCB5',
    fair: '#F5C5A3',
    medium: '#D4A373',
    tan: '#B07D56',
    brown: '#8C5E3C',
    dark: '#5C3A1E',
}

const HAIR_COLORS = {
    black: '#1A1A2E',
    brown: '#5C3317',
    auburn: '#8B3A2F',
    blonde: '#D4A843',
    red: '#B83B26',
    blue: '#3B82F6',
}

const OUTFIT_COLORS = {
    green: '#13EC5B',
    blue: '#3B82F6',
    purple: '#8B5CF6',
    red: '#EF4444',
    orange: '#F97316',
    pink: '#EC4899',
}

const EYE_STYLES = {
    round: { rx: 3, ry: 3 },
    narrow: { rx: 4, ry: 2 },
    wide: { rx: 3, ry: 4 },
    cute: { rx: 3.5, ry: 3.5 },
}

export const AVATAR_OPTIONS = {
    skinTones: Object.keys(SKIN_TONES),
    hairColors: Object.keys(HAIR_COLORS),
    outfitColors: Object.keys(OUTFIT_COLORS),
    eyeStyles: Object.keys(EYE_STYLES),
    hairStyles: {
        male: ['short', 'spiky', 'buzz', 'side_part', 'curly', 'mohawk'],
        female: ['long', 'bob', 'ponytail', 'curly', 'bun', 'pixie'],
        other: ['short', 'long', 'bob', 'spiky', 'curly', 'buzz'],
    },
    accessories: ['none', 'glasses', 'sunglasses', 'headband', 'earrings', 'cap'],
    genders: ['male', 'female', 'other'],
}

export const DEFAULT_CONFIG = {
    gender: 'male',
    skinTone: 'medium',
    hairStyle: 'short',
    hairColor: 'black',
    eyeStyle: 'round',
    outfitColor: 'green',
    accessory: 'none',
}

function renderHair(hairStyle, hairColor, gender) {
    const color = HAIR_COLORS[hairColor] || HAIR_COLORS.black
    const isFemale = gender === 'female'

    switch (hairStyle) {
        case 'short':
            return <path d="M30 38 Q50 18 70 38 Q72 30 68 24 Q50 12 32 24 Q28 30 30 38Z" fill={color} />
        case 'spiky':
            return <>
                <path d="M30 38 Q50 20 70 38 Q72 28 65 18 Q55 8 45 12 Q35 8 30 18 Q25 28 30 38Z" fill={color} />
                <path d="M38 22 L42 8 L46 22Z" fill={color} opacity="0.8" />
                <path d="M52 20 L56 6 L60 20Z" fill={color} opacity="0.8" />
            </>
        case 'buzz':
            return <path d="M32 40 Q32 22 50 18 Q68 22 68 40 Q68 36 50 34 Q32 36 32 40Z" fill={color} opacity="0.7" />
        case 'side_part':
            return <path d="M28 40 Q28 22 50 16 Q72 22 72 38 L68 38 Q68 26 50 22 Q35 24 30 38Z" fill={color} />
        case 'long':
            return <>
                <path d="M26 38 Q26 16 50 12 Q74 16 74 38 Q74 28 70 24 Q50 14 30 24 Q26 28 26 38Z" fill={color} />
                {isFemale && <path d="M26 38 Q24 58 28 75 L32 75 Q30 58 30 40Z" fill={color} opacity="0.9" />}
                {isFemale && <path d="M74 38 Q76 58 72 75 L68 75 Q70 58 70 40Z" fill={color} opacity="0.9" />}
            </>
        case 'bob':
            return <>
                <path d="M28 38 Q28 18 50 14 Q72 18 72 38 Q72 28 50 20 Q28 28 28 38Z" fill={color} />
                <path d="M28 38 Q26 50 30 56 L34 54 Q30 48 32 40Z" fill={color} opacity="0.9" />
                <path d="M72 38 Q74 50 70 56 L66 54 Q70 48 68 40Z" fill={color} opacity="0.9" />
            </>
        case 'ponytail':
            return <>
                <path d="M28 38 Q28 18 50 14 Q72 18 72 38 Q72 28 50 20 Q28 28 28 38Z" fill={color} />
                <path d="M56 20 Q70 16 74 24 Q78 40 72 60 Q68 70 64 72 Q70 58 68 40 Q66 28 56 24Z" fill={color} opacity="0.85" />
            </>
        case 'curly':
            return <>
                <path d="M28 40 Q26 18 50 12 Q74 18 72 40" fill={color} />
                <circle cx="30" cy="32" r="5" fill={color} opacity="0.7" />
                <circle cx="40" cy="24" r="5" fill={color} opacity="0.7" />
                <circle cx="50" cy="20" r="5" fill={color} opacity="0.7" />
                <circle cx="60" cy="24" r="5" fill={color} opacity="0.7" />
                <circle cx="70" cy="32" r="5" fill={color} opacity="0.7" />
                {isFemale && <circle cx="26" cy="44" r="4" fill={color} opacity="0.6" />}
                {isFemale && <circle cx="74" cy="44" r="4" fill={color} opacity="0.6" />}
            </>
        case 'mohawk':
            return <path d="M44 38 Q42 12 50 6 Q58 12 56 38 Q54 28 50 18 Q46 28 44 38Z" fill={color} />
        case 'bun':
            return <>
                <path d="M28 38 Q28 18 50 14 Q72 18 72 38 Q72 28 50 20 Q28 28 28 38Z" fill={color} />
                <circle cx="50" cy="14" r="8" fill={color} />
            </>
        case 'pixie':
            return <path d="M30 40 Q28 22 50 16 Q72 22 70 36 L66 38 Q66 26 50 22 Q36 26 34 38Z" fill={color} />
        default:
            return <path d="M30 38 Q50 18 70 38 Q72 30 68 24 Q50 12 32 24 Q28 30 30 38Z" fill={color} />
    }
}

function renderAccessory(accessory) {
    switch (accessory) {
        case 'glasses':
            return <g>
                <circle cx="42" cy="48" r="7" fill="none" stroke="#334155" strokeWidth="1.5" />
                <circle cx="58" cy="48" r="7" fill="none" stroke="#334155" strokeWidth="1.5" />
                <line x1="49" y1="48" x2="51" y2="48" stroke="#334155" strokeWidth="1.5" />
                <line x1="35" y1="48" x2="30" y2="45" stroke="#334155" strokeWidth="1" />
                <line x1="65" y1="48" x2="70" y2="45" stroke="#334155" strokeWidth="1" />
            </g>
        case 'sunglasses':
            return <g>
                <rect x="35" y="43" width="14" height="10" rx="2" fill="#1A1A2E" opacity="0.85" />
                <rect x="51" y="43" width="14" height="10" rx="2" fill="#1A1A2E" opacity="0.85" />
                <line x1="49" y1="48" x2="51" y2="48" stroke="#334155" strokeWidth="1.5" />
                <line x1="35" y1="46" x2="30" y2="44" stroke="#334155" strokeWidth="1" />
                <line x1="65" y1="46" x2="70" y2="44" stroke="#334155" strokeWidth="1" />
            </g>
        case 'headband':
            return <rect x="28" y="34" width="44" height="4" rx="2" fill="#EF4444" opacity="0.8" />
        case 'earrings':
            return <g>
                <circle cx="30" cy="52" r="2.5" fill="#FCD34D" />
                <circle cx="70" cy="52" r="2.5" fill="#FCD34D" />
            </g>
        case 'cap':
            return <g>
                <path d="M26 36 Q26 20 50 16 Q74 20 74 36 L26 36Z" fill="#334155" />
                <rect x="24" y="34" width="52" height="4" rx="2" fill="#475569" />
                <rect x="62" y="30" width="16" height="4" rx="2" fill="#475569" />
            </g>
        default:
            return null
    }
}

export default function AvatarDisplay({ config = {}, size = 128, className = '', onClick }) {
    const c = { ...DEFAULT_CONFIG, ...config }
    const skin = SKIN_TONES[c.skinTone] || SKIN_TONES.medium
    const outfit = OUTFIT_COLORS[c.outfitColor] || OUTFIT_COLORS.green
    const eye = EYE_STYLES[c.eyeStyle] || EYE_STYLES.round
    const isFemale = c.gender === 'female'

    return (
        <svg
            viewBox="0 0 100 100"
            width={size}
            height={size}
            className={className}
            onClick={onClick}
            style={{ cursor: onClick ? 'pointer' : 'default' }}
        >
            {/* Background circle */}
            <circle cx="50" cy="50" r="49" fill="#0F0F1A" stroke="#13EC5B" strokeWidth="1" opacity="0.3" />

            {/* Neck */}
            <rect x="44" y="64" width="12" height="8" rx="2" fill={skin} />

            {/* Body / Outfit */}
            <path d={isFemale
                ? "M30 95 Q30 74 38 70 L50 68 L62 70 Q70 74 70 95Z"
                : "M28 95 Q28 76 38 72 L50 70 L62 72 Q72 76 72 95Z"
            } fill={outfit} />
            {/* Outfit collar */}
            <path d="M44 70 L50 76 L56 70" fill="none" stroke={outfit} strokeWidth="2" opacity="0.6" />
            {/* Outfit detail line */}
            <line x1="50" y1="76" x2="50" y2="95" stroke="white" strokeWidth="0.5" opacity="0.2" />

            {/* Head */}
            <ellipse cx="50" cy="46" rx={isFemale ? 20 : 21} ry={isFemale ? 22 : 23} fill={skin} />

            {/* Ears */}
            <ellipse cx="29" cy="46" rx="4" ry="5" fill={skin} />
            <ellipse cx="71" cy="46" rx="4" ry="5" fill={skin} />

            {/* Hair */}
            {renderHair(c.hairStyle, c.hairColor, c.gender)}

            {/* Eyes */}
            <ellipse cx="42" cy="48" rx={eye.rx} ry={eye.ry} fill="white" />
            <ellipse cx="58" cy="48" rx={eye.rx} ry={eye.ry} fill="white" />
            <circle cx="42" cy="48" r="2" fill="#1A1A2E" />
            <circle cx="58" cy="48" r="2" fill="#1A1A2E" />
            {/* Eye highlights */}
            <circle cx="43" cy="47" r="0.8" fill="white" />
            <circle cx="59" cy="47" r="0.8" fill="white" />

            {/* Eyebrows */}
            <line x1="38" y1={isFemale ? "42" : "41"} x2="46" y2={isFemale ? "41" : "40"} stroke={HAIR_COLORS[c.hairColor] || '#1A1A2E'} strokeWidth={isFemale ? "1" : "1.5"} strokeLinecap="round" />
            <line x1="54" y1={isFemale ? "41" : "40"} x2="62" y2={isFemale ? "42" : "41"} stroke={HAIR_COLORS[c.hairColor] || '#1A1A2E'} strokeWidth={isFemale ? "1" : "1.5"} strokeLinecap="round" />

            {/* Nose */}
            <path d="M48 53 Q50 55 52 53" fill="none" stroke={skin} strokeWidth="1" opacity="0.5" filter="brightness(0.85)" />

            {/* Mouth */}
            <path d={isFemale
                ? "M44 58 Q50 63 56 58"
                : "M45 58 Q50 62 55 58"
            } fill="none" stroke="#C0392B" strokeWidth="1.2" strokeLinecap="round" />

            {/* Blush (female) */}
            {isFemale && <>
                <circle cx="36" cy="54" r="3" fill="#FF6B6B" opacity="0.15" />
                <circle cx="64" cy="54" r="3" fill="#FF6B6B" opacity="0.15" />
            </>}

            {/* Accessory */}
            {renderAccessory(c.accessory)}
        </svg>
    )
}
