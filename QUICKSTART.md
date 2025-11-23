# 🚀 Quick Start Guide - AI Super Copy

Follow these 3 simple steps to get started:

## Step 1: Setup Backend

```bash
cd /Users/adityapandey/superextension/server

# Create your .env file
cp .env.example .env

# IMPORTANT: Edit .env and add your API keys
# You need:
# - OPENAI_API_KEY from https://platform.openai.com/api-keys
# - ANTHROPIC_API_KEY from https://console.anthropic.com/

# Start the server (already installed!)
npm start
```

You should see:
```
🚀 AI Super Copy Server running on http://localhost:3000
```

## Step 2: Load Extension in Chrome

1. Open Chrome and navigate to: **chrome://extensions/**
2. Enable **Developer mode** (toggle in top right)
3. Click **Load unpacked**
4. Navigate to and select: `/Users/adityapandey/superextension/dist`
5. The extension is now installed! ✅

## Step 3: Test It!

1. Go to any product page (try Amazon, a SaaS landing page, etc.)
2. Optionally highlight some interesting text on the page
3. Click the **AI Super Copy** icon in your Chrome toolbar
4. Select a tone (Playful, Premium, or Urgent)
5. Click **Generate Assets** button
6. Wait ~10-20 seconds for the magic! ✨

## 🎯 What You'll Get

- **5 Ad Variations** - Ready-to-use ad copy
- **1 Reels Script** - 30-45 second Instagram video script
- **3 Social Captions** - Social media captions
- **5 Hooks** - Attention-grabbing hooks
- **Website Hero** - Landing page copy
- **2 Buyer Personas** - Customer profiles

## ⚠️ Important Notes

### Without API Keys
If you haven't added API keys yet, the extension will still work but will return **mock/demo data**. This lets you test the UI before spending money on API calls.

### Cost Management
- First call to a URL costs API tokens
- Subsequent calls to same URL+tone are **cached for 24 hours** (FREE!)
- Typical cost: $0.02-0.08 per generation with GPT-4
- Use GPT-3.5 and Claude Haiku for cheaper alternatives

### Troubleshooting

**"Could not access page"**
- Refresh the page and try again
- Some sites block content scripts

**"Server error"**
- Make sure backend is running (`npm start` in server folder)
- Check server terminal for error logs

**Extension not showing up**
- Make sure you loaded the `dist/` folder, not the root
- Check for errors in chrome://extensions/

## 📖 Full Documentation

See README.md for:
- Production deployment
- Publishing to Chrome Web Store
- Customizing prompts
- API key configuration details

---

**Everything is ready to go!** Just add your API keys and start generating amazing marketing copy! 🎉
