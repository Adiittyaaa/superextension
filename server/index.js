import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import NodeCache from 'node-cache';
import dotenv from 'dotenv';
import { callProviders } from './providers/index.js';

dotenv.config();

const app = express();
const cache = new NodeCache({ stdTTL: 86400 }); // 24 hour cache

// CORS configuration
app.use(cors({
    origin: ['chrome-extension://*', 'http://localhost:*'],
    credentials: true
}));

app.use(bodyParser.json({ limit: '10mb' }));

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Main generation endpoint
app.post('/generate', async (req, res) => {
    const { page, tone } = req.body;

    if (!page || !page.url) {
        return res.status(400).json({ error: 'Missing page payload or URL' });
    }

    // Create cache key from URL and tone
    const cacheKey = `${page.url}_${tone}`;

    // Check cache first
    const cachedResult = cache.get(cacheKey);
    if (cachedResult) {
        console.log('✅ Cache hit for:', page.url);
        return res.json({ ...cachedResult, cached: true });
    }

    console.log('📝 Generating for:', page.title || page.url);
    console.log('🎨 Tone:', tone);

    try {
        const startTime = Date.now();
        const responses = await callProviders({ page, tone });
        const duration = Date.now() - startTime;

        console.log(`✓ Generation complete in ${duration}ms`);

        // Cache the result
        cache.set(cacheKey, responses);

        res.json({ ...responses, cached: false, duration });
    } catch (err) {
        console.error('❌ Generation error:', err.message);
        res.status(500).json({ error: err.message });
    }
});

// Clear cache endpoint (for testing)
app.post('/cache/clear', (req, res) => {
    cache.flushAll();
    res.json({ message: 'Cache cleared' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 AI Super Copy Server running on http://localhost:${PORT}`);
    console.log('📊 Cache TTL: 24 hours');

    // Check for API keys
    if (!process.env.OPENAI_API_KEY) {
        console.warn('⚠️  OPENAI_API_KEY not set in .env file');
    }
    if (!process.env.ANTHROPIC_API_KEY) {
        console.warn('⚠️  ANTHROPIC_API_KEY not set in .env file');
    }
});
