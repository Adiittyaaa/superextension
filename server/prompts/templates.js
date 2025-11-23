/**
 * Prompt Templates for AI Marketing Asset Generation
 * All templates support dynamic tone injection
 */

export const templates = {
    /**
     * Ad Variations - Generate multiple ad variations with headlines, body, and CTAs
     */
    adVariations: ({ title, metaDesc, selected, price, tone, ogTitle, ogDescription }) => {
        const productInfo = ogTitle || title || 'this product';
        const description = selected || ogDescription || metaDesc || '';

        return `You are a high-performance copywriter specializing in ${tone} marketing copy. 

Given the product information below, produce exactly 5 ad variations. Each ad should have:
- headline: A compelling headline (5-10 words, ${tone} tone)
- body: Body copy (15-30 words that emphasizes benefits)
- cta: A strong call-to-action (2-3 words)

Product: ${productInfo}
Description: ${description}
${price ? `Price: ${price}` : ''}

Tone: ${tone} (be very ${tone} in your language)

Return ONLY valid JSON in this exact format:
{
  "ads": [
    {"headline": "...", "body": "...", "cta": "..."},
    {"headline": "...", "body": "...", "cta": "..."},
    {"headline": "...", "body": "...", "cta": "..."},
    {"headline": "...", "body": "...", "cta": "..."},
    {"headline": "...", "body": "...", "cta": "..."}
  ]
}`;
    },

    /**
     * Instagram Reels Script - 30-45 second video script
     */
    reelsScript: ({ title, metaDesc, selected, tone, ogTitle, ogDescription }) => {
        const productInfo = ogTitle || title || 'this product';
        const description = selected || ogDescription || metaDesc || '';

        return `You are an engaging short-video writer for Instagram Reels. Create a 30-45 second script.

Product: ${productInfo}
Description: ${description}
Tone: ${tone}

Requirements:
- Hook in first 3 seconds (${tone} and attention-grabbing)
- 3-4 scene suggestions with timestamps (0:00, 0:10, etc.)
- Suggested B-roll or visual cues
- Strong CTA at the end
- Total duration: 30-45 seconds

Return ONLY valid JSON:
{
  "reels": "Full script with timestamps and scene descriptions"
}`;
    },

    /**
     * Social Captions - Short, emotive captions
     */
    captions: ({ title, metaDesc, selected, tone, ogTitle, ogDescription }) => {
        const productInfo = ogTitle || title || 'this product';
        const description = selected || ogDescription || metaDesc || '';

        return `You are a social media expert. Create 3 Instagram/Facebook captions for this product.

Product: ${productInfo}
Description: ${description}
Tone: ${tone}

Each caption should be:
- 15-25 words
- ${tone} in tone
- Include 1-2 relevant emojis
- No hashtags needed

Return ONLY valid JSON:
{
  "captions": ["caption 1", "caption 2", "caption 3"]
}`;
    },

    /**
     * Attention Hooks - 3-6 word hooks
     */
    hooks: ({ title, metaDesc, selected, tone, ogTitle, ogDescription }) => {
        const productInfo = ogTitle || title || 'this product';
        const description = selected || ogDescription || metaDesc || '';

        return `You are a conversion copywriter. Create 5 short, punchy hooks for this product.

Product: ${productInfo}
Description: ${description}
Tone: ${tone}

Each hook should be:
- 3-6 words max
- ${tone} and attention-grabbing
- Perfect for headlines or ad openers

Return ONLY valid JSON:
{
  "hooks": ["hook 1", "hook 2", "hook 3", "hook 4", "hook 5"]
}`;
    },

    /**
     * Website Hero Rewrite - Landing page hero section
     */
    heroRewrite: ({ title, metaDesc, selected, tone, ogTitle, ogDescription }) => {
        const productInfo = ogTitle || title || 'this product';
        const description = selected || ogDescription || metaDesc || '';

        return `You are a landing page conversion expert. Rewrite the hero section for this product.

Product: ${productInfo}
Description: ${description}
Tone: ${tone}

Create:
- headline: Main headline (6-10 words, ${tone})
- sub: Subheadline (1 sentence, clarifies value)
- bullets: 3 benefit bullets (not features, focus on outcomes)
- cta: CTA button text (2-3 words)

Return ONLY valid JSON:
{
  "hero": {
    "headline": "...",
    "sub": "...",
    "bullets": ["benefit 1", "benefit 2", "benefit 3"],
    "cta": "..."
  }
}`;
    },

    /**
     * Buyer Personas - Detailed customer profiles
     */
    personas: ({ title, metaDesc, selected, price, tone, ogTitle, ogDescription }) => {
        const productInfo = ogTitle || title || 'this product';
        const description = selected || ogDescription || metaDesc || '';

        return `You are a marketing strategist. Create 2 detailed buyer personas for this product.

Product: ${productInfo}
Description: ${description}
${price ? `Price: ${price}` : ''}
Tone: ${tone}

For each persona include:
- name: A realistic first name
- age: Age range (e.g., "25-35")
- role: Occupation/role
- pain: Their main pain point (1 sentence)
- goals: What they want to achieve (1 sentence)
- hooks: 3 messaging hooks that would resonate with them

Make personas diverse and realistic. Focus on psychology and motivations.

Return ONLY valid JSON:
{
  "personas": [
    {
      "name": "...",
      "age": "...",
      "role": "...",
      "pain": "...",
      "goals": "...",
      "hooks": ["hook 1", "hook 2", "hook 3"]
    },
    {
      "name": "...",
      "age": "...",
      "role": "...",
      "pain": "...",
      "goals": "...",
      "hooks": ["hook 1", "hook 2", "hook 3"]
    }
  ]
}`;
    },
};
