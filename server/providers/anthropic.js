import axios from 'axios';
import { templates } from '../prompts/templates.js';

const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;
const ANTHROPIC_MODEL = process.env.ANTHROPIC_MODEL || 'claude-3-sonnet-20240229';
const ANTHROPIC_API_URL = 'https://api.anthropic.com/v1/messages';

/**
 * Anthropic Claude Adapter - Specialized in buyer persona generation
 */
export async function anthropicAdapter({ page, tone }) {
    if (!ANTHROPIC_API_KEY) {
        console.warn('⚠️  Anthropic API key not configured, using mock data');
        return getMockAnthropicResponse({ page, tone });
    }

    const payload = {
        title: page.title,
        metaDesc: page.metaDesc,
        selected: page.selected,
        price: page.price,
        tone,
        ogTitle: page.og?.title,
        ogDescription: page.og?.description
    };

    try {
        const personasRes = await callAnthropic(templates.personas(payload));

        return {
            personas: parseJSON(personasRes)?.personas || []
        };
    } catch (error) {
        console.error('Anthropic Error:', error.message);
        throw new Error(`Anthropic generation failed: ${error.message}`);
    }
}

/**
 * Call Anthropic Messages API
 */
async function callAnthropic(userPrompt) {
    const response = await axios.post(
        ANTHROPIC_API_URL,
        {
            model: ANTHROPIC_MODEL,
            max_tokens: 2000,
            messages: [
                {
                    role: 'user',
                    content: userPrompt
                }
            ],
            system: 'You are an expert marketing strategist and customer psychologist. Always return valid JSON in the exact format requested. Never include markdown code blocks or extra formatting.'
        },
        {
            headers: {
                'x-api-key': ANTHROPIC_API_KEY,
                'anthropic-version': '2023-06-01',
                'Content-Type': 'application/json',
            },
            timeout: 30000, // 30 second timeout
        }
    );

    return response.data.content[0].text;
}

/**
 * Parse JSON from AI response
 */
function parseJSON(text) {
    try {
        const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
        return JSON.parse(cleaned);
    } catch (error) {
        console.error('JSON Parse Error:', error.message);
        console.error('Raw text:', text);
        return null;
    }
}

/**
 * Mock response for testing without API key
 */
function getMockAnthropicResponse({ page, tone }) {
    const productName = page.og?.title || page.title || 'Product';

    return {
        personas: [
            {
                name: 'Sarah',
                age: '28-35',
                role: 'Marketing Manager',
                pain: `Needs efficient solutions to manage multiple campaigns without burning out`,
                goals: `Find tools that save time while delivering professional results`,
                hooks: [
                    `Work smarter, not harder with ${productName}`,
                    'Finally, a solution that gets you',
                    'Professional results in half the time'
                ]
            },
            {
                name: 'Michael',
                age: '35-45',
                role: 'Small Business Owner',
                pain: `Overwhelmed by too many tools and not enough time to learn them all`,
                goals: `Streamline operations with simple, powerful solutions`,
                hooks: [
                    `Built for busy entrepreneurs like you`,
                    'Stop juggling, start succeeding',
                    'The all-in-one tool you\'ve been searching for'
                ]
            }
        ]
    };
}
