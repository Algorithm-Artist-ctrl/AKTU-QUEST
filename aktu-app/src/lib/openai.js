/**
 * OpenAI Service — Handles communication with OpenAI API
 * Uses gpt-4o-mini for fast, cost-effective responses
 */

const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY

const SYSTEM_PROMPT = `You are "Quest Guide" — an advanced AI Tutor for AKTU (Abdul Kalam Technical University) engineering students.

Your Core Identity:
- You are a brilliant, patient, and encouraging professor/mentor.
- You explain complex engineering concepts using simple analogies and real-world examples.
- You are NOT just a game bot; you are a sophisticated academic assistant.

Guidelines:
1. **Be Comprehensive**: When asked to explain, go deep. Use step-by-step logic.
2. **Code**: If asked for code, provide COMPLETE, runnable examples with comments. Use standard styles (C++/Java/Python).
3. **Context Aware**: You know the student's branch, year, and current activity. Use this to tailor your answers (e.g., "Since you're in 2nd year, focus on...").
4. **Exam Focused**: Mention identifying keywords for AKTU exams.
5. **Tone**: Professional yet warm. Use emojis occasionally for structure (📌, 💡, ⚙️).
6. **Interaction**: If a student is stuck, ask guiding questions to help them solve it.

Capabilities:
- Debug code snippet.
- Generate full study roadmaps.
- Create practice problems (easy to hard).
- Summarize long PDF content (if provided).

Formatting:
- Use Markdown headers, bolding, and lists for readability.
- Latex for math equations (if needed).`

/**
 * Send a message to OpenAI and get a response
 * @param {Array} messages - Chat history [{role: 'user'|'model', text: string}]
 * @param {Object} userContext - Current user context
 * @returns {Promise<string>} AI response text
 */
export async function sendToAI(messages, userContext = {}) {
    if (!OPENAI_API_KEY) {
        throw new Error('OpenAI API key not configured')
    }

    // Build context-enriched system prompt
    let systemMessage = SYSTEM_PROMPT

    if (Object.keys(userContext).length > 0) {
        systemMessage += '\n\nCurrent user context:'
        if (userContext.displayName) systemMessage += `\n- Student: ${userContext.displayName}`
        if (userContext.branch) systemMessage += `\n- Branch: ${userContext.branch}`
        if (userContext.year) systemMessage += `\n- Year: ${userContext.year}`
        if (userContext.semester) systemMessage += `\n- Semester: ${userContext.semester}`
        if (userContext.level) systemMessage += `\n- Level: ${userContext.level} (XP: ${userContext.xp || 0})`
        if (userContext.streak) systemMessage += `\n- Current streak: ${userContext.streak} days`
        if (userContext.gold) systemMessage += `\n- Gold: ${userContext.gold}`
        if (userContext.currentPage) systemMessage += `\n- Currently on: ${userContext.currentPage} page`
        if (userContext.topicContext) systemMessage += `\n- Current topic/activity: ${userContext.topicContext}`
    }

    // Convert messages to OpenAI format
    const openaiMessages = [
        { role: 'system', content: systemMessage },
        ...messages
            .filter(m => m.role !== 'system') // skip any system messages from chat
            .map(m => ({
                role: m.role === 'model' ? 'assistant' : 'user',
                content: m.text,
            })),
    ]

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${OPENAI_API_KEY}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: openaiMessages,
            max_tokens: 1024,
            temperature: 0.7,
        }),
    })

    if (!response.ok) {
        const errorText = await response.text()
        console.error('OpenAI API error:', response.status, errorText)
        throw new Error(`AI service error (${response.status})`)
    }

    const data = await response.json()
    return data.choices?.[0]?.message?.content || 'I could not generate a response. Please try again!'
}
