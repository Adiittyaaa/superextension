import axios from 'axios';
import { templates } from '../prompts/templates.js';

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const OPENAI_MODEL = process.env.OPENAI_MODEL || 'gpt-4-turbo-preview';
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

/**
 * OpenAI Adapter - Generates ads, reels, captions, hooks, and hero rewrites
 */
export async function openAIAdapter({ page, tone }) {
    if (!OPENAI_API_KEY) {
        console.warn('⚠️  OpenAI API key not configured, using mock data');
        return getMockOpenAIResponse({ page, tone });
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
        // Run prompts in parallel for speed
        const [adsRes, reelsRes, captionsRes, hooksRes, heroRes] = await Promise.all([
            callOpenAI(templates.adVariations(payload)),
            callOpenAI(templates.reelsScript(payload)),
            callOpenAI(templates.captions(payload)),
            callOpenAI(templates.hooks(payload)),
            callOpenAI(templates.heroRewrite(payload)),
        ]);

        return {
            ads: parseJSON(adsRes)?.ads || [],
            reels: parseJSON(reelsRes)?.reels || '',
            captions: parseJSON(captionsRes)?.captions || [],
            hooks: parseJSON(hooksRes)?.hooks || [],
            hero: parseJSON(heroRes)?.hero || {},
        };
    } catch (error) {
        console.error('OpenAI Error:', error.message);
        throw new Error(`OpenAI generation failed: ${error.message}`);
    }
}

/**
 * Call OpenAI Chat Completions API
 */
async function callOpenAI(userPrompt) {
    const response = await axios.post(
        OPENAI_API_URL,
        {
            model: OPENAI_MODEL,
            messages: [
                {
                    role: 'system',
                    content: 'You are an expert marketing copywriter. Always return valid JSON in the exact format requested. Never include markdown code blocks or extra formatting.'
                },
                {
                    role: 'user',
                    content: userPrompt
                }
            ],
            temperature: 0.8,
            max_tokens: 1500,
        },
        {
            headers: {
                'Authorization': `Bearer ${OPENAI_API_KEY}`,
                'Content-Type': 'application/json',
            },
            timeout: 30000, // 30 second timeout
        }
    );

    return response.data.choices[0].message.content;
}

/**
 * Parse JSON from AI response, handling potential markdown code blocks
 */
function parseJSON(text) {
    try {
        // Remove markdown code blocks if present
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
function getMockOpenAIResponse({ page, tone }) {
    const productName = page.og?.title || page.title || 'Product';

    return {
        ads: [
            {
                headline: `${productName} - ${tone === 'urgent' ? 'Limited Time!' : tone === 'premium' ? 'Exclusive Quality' : 'Amazing Deal'}`,
                body: `Discover the perfect solution for your needs. ${tone === 'urgent' ? "Don't miss out!" : tone === 'premium' ? 'Crafted with excellence.' : 'You\'ll love it!'}`,
                cta: tone === 'urgent' ? 'Get Now' : tone === 'premium' ? 'Explore' : 'Try It'
            },
            {
                headline: `Transform Your Experience`,
                body: `Get exactly what you need with ${productName}. Quality meets convenience.`,
                cta: 'Shop Now'
            },
            {
                headline: `Why Settle for Less?`,
                body: `${productName} delivers exceptional value. Join thousands of happy customers.`,
                cta: 'Learn More'
            },
            {
                headline: `Your Perfect Match`,
                body: `${productName} is designed for people like you. Simple, effective, amazing.`,
                cta: 'Get Started'
            },
            {
                headline: `The Smart Choice`,
                body: `Choose ${productName} for unmatched quality and service. You deserve the best.`,
                cta: 'Buy Now'
            }
        ],
        reels: `0:00 - HOOK: "${productName} changed everything..."\n0:03 - Quick product reveal with dynamic transition\n0:10 - Show key features in action (close-up shots)\n0:20 - Before/After or testimonial overlay\n0:30 - Rapid benefit highlights (3 quick points)\n0:40 - Strong CTA: "Link in bio 👆"`,
        captions: [
            `Just discovered ${productName} and I'm obsessed! 😍 Game changer for real.`,
            `This is what you've been missing. ${productName} hits different. 🔥`,
            `Finally found it. ${productName} is everything I needed. ✨`
        ],
        hooks: [
            'Stop scrolling',
            'You need this',
            'Wait for it',
            'This changes everything',
            'The secret is out'
        ],
        hero: {
            headline: `${productName} - ${tone === 'urgent' ? 'Act Now' : tone === 'premium' ? 'Exceptional Quality' : 'Your New Favorite'}`,
            sub: `Experience the difference with ${productName}. Designed for people who demand the best.`,
            bullets: [
                'Premium quality you can trust',
                'Fast results with zero hassle',
                'Loved by thousands worldwide'
            ],
            cta: tone === 'urgent' ? 'Grab Yours' : tone === 'premium' ? 'Discover' : 'Get Started'
        }
    };
}
