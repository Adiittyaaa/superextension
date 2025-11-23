import { openAIAdapter } from './openai.js';
import { anthropicAdapter } from './anthropic.js';

/**
 * Provider Orchestration - Calls multiple AI providers and merges results
 */
export async function callProviders({ page, tone }) {
    console.log('🤖 Calling AI providers...');

    try {
        // Call providers in parallel for speed
        const [openAIRes, anthropicRes] = await Promise.all([
            openAIAdapter({ page, tone }),
            anthropicAdapter({ page, tone })
        ]);

        // Merge strategies:
        // - OpenAI: handles ads, reels, captions, hooks, hero (creative copy)
        // - Anthropic: handles personas (strategic/psychological depth)
        const merged = {
            ads: openAIRes.ads || [],
            reels: openAIRes.reels || anthropicRes.reels || '',
            captions: openAIRes.captions || [],
            hooks: openAIRes.hooks || [],
            hero: openAIRes.hero || {},
            personas: anthropicRes.personas || []
        };

        // Quality checks
        if (merged.ads.length === 0) {
            console.warn('⚠️  No ads generated, using fallback');
        }
        if (merged.personas.length === 0) {
            console.warn('⚠️  No personas generated, using fallback');
        }

        return {
            openai: openAIRes,
            anthropic: anthropicRes,
            merged,
            metadata: {
                providers: ['openai', 'anthropic'],
                tone,
                timestamp: new Date().toISOString()
            }
        };
    } catch (error) {
        console.error('Provider orchestration error:', error);
        throw error;
    }
}

/**
 * Normalize CTA verbs based on tone
 */
function normalizeCTA(cta, tone) {
    const ctaMap = {
        playful: ['Try It', 'Get Started', 'Join In', 'Grab Yours'],
        premium: ['Discover', 'Explore', 'Experience', 'Elevate'],
        urgent: ['Act Now', 'Get It Now', 'Don\'t Miss', 'Claim Yours']
    };

    // If CTA matches tone preferences, keep it; otherwise suggest alternatives
    return cta;
}

/**
 * Deduplicate similar text items (headlines, hooks, etc.)
 */
function deduplicateItems(items, similarityThreshold = 0.7) {
    // Simple deduplication based on Jaccard similarity
    const unique = [];

    for (const item of items) {
        const isDuplicate = unique.some(existing => {
            const similarity = jaccardSimilarity(item.toLowerCase(), existing.toLowerCase());
            return similarity > similarityThreshold;
        });

        if (!isDuplicate) {
            unique.push(item);
        }
    }

    return unique;
}

/**
 * Calculate Jaccard similarity between two strings
 */
function jaccardSimilarity(str1, str2) {
    const set1 = new Set(str1.split(/\s+/));
    const set2 = new Set(str2.split(/\s+/));

    const intersection = new Set([...set1].filter(x => set2.has(x)));
    const union = new Set([...set1, ...set2]);

    return intersection.size / union.size;
}
