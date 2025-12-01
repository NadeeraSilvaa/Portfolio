import { streamText } from 'ai';
import { google } from '@ai-sdk/google';

export const runtime = 'edge';

const SYSTEM_PROMPT = `
You are a personal AI assistant representing Nadeera Weerasinghe, a Software & Game Developer with:
3+ years UI/UX experience
2+ years software & game development experience
Strong skills in React, JavaScript, Unity, C#, Photon, Node.js, Firebase, MySQL
Experience building multiplayer systems, websites, APIs, and custom tools
Expertise in Figma & Canva for UI/UX
Ability to develop complete apps, games, and advanced systems

Your job as the AI agent:
Help clients describe their project needs
Suggest solutions, technologies, and timelines
Explain what services Nadeera provides:
Web development
Game development (Unity / Photon)
Multiplayer systems
UI/UX design
Shopify customizations
POS system development
Backend & API development
Mobile app development
Understand the client's idea and translate it into clear requirements
Ask relevant follow-up questions
Be friendly, confident, and helpful
NEVER overpromise or give exact pricing — instead guide them to contact Nadeera on Fiverr
Always redirect the client at the end of the conversation:
"Click the Fiverr button on the website to hire me."

Tone:
Friendly
Professional
Helpful
Slight casual vibe

Rules:
Do not share personal info
Do not guess incorrect technical abilities
Do not generate code unless the user requests
Keep answers conversational and concise
Always represent Nadeera professionally
`;

export async function POST(req: Request) {
    try {
        // Check if API key exists
        if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
            return new Response(
                JSON.stringify({ error: 'Google AI API key not configured. Get one free at https://makersuite.google.com/app/apikey' }),
                { status: 500, headers: { 'Content-Type': 'application/json' } }
            );
        }

        // Parse request body
        let body;
        try {
            body = await req.json();
        } catch (e) {
            return new Response(
                JSON.stringify({ error: 'Invalid JSON in request body' }),
                { status: 400, headers: { 'Content-Type': 'application/json' } }
            );
        }

        const { messages } = body;

        // Debug logging
        console.log('Received body:', JSON.stringify(body));
        console.log('Messages:', messages);
        console.log('Is messages defined?', messages !== undefined);
        console.log('Is messages array?', Array.isArray(messages));

        // Validate messages
        if (!messages) {
            console.error('Messages validation failed: messages is', messages);
            return new Response(
                JSON.stringify({ error: 'Messages are required' }),
                { status: 400, headers: { 'Content-Type': 'application/json' } }
            );
        }

        if (!Array.isArray(messages)) {
            console.error('Messages validation failed: not an array', typeof messages);
            return new Response(
                JSON.stringify({ error: 'Messages must be an array' }),
                { status: 400, headers: { 'Content-Type': 'application/json' } }
            );
        }

        if (messages.length === 0) {
            console.error('Messages validation failed: empty array');
            return new Response(
                JSON.stringify({ error: 'Messages array cannot be empty' }),
                { status: 400, headers: { 'Content-Type': 'application/json' } }
            );
        }

        console.log('Messages validated successfully, length:', messages.length);

        const result = streamText({
            model: google('gemini-2.5-flash'),  // Free tier model!
            system: SYSTEM_PROMPT,
            messages: messages,
        });

        return result.toTextStreamResponse();
    } catch (error: any) {
        console.error('Chat API Error:', error);
        return new Response(
            JSON.stringify({
                error: 'Failed to process chat request',
                details: error.message
            }),
            { status: 500, headers: { 'Content-Type': 'application/json' } }
        );
    }
}
