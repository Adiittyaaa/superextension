<div align="center">

# ✨ AI Super Copy

**Transform any product page into high-converting marketing assets with AI**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-4285F4?logo=googlechrome&logoColor=white)](https://chrome.google.com/webstore)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://reactjs.org)

[Demo Video](#) • [Documentation](#-quick-start) • [Report Bug](../../issues) • [Request Feature](../../issues)

</div>

---

## 🎯 What is AI Super Copy?

AI Super Copy is an open-source Chrome extension that instantly generates professional marketing copy from any product page or landing page. Powered by OpenAI GPT and Anthropic Claude, it creates ready-to-use content in seconds.

**Perfect for:**
- 📱 Digital marketers creating ad campaigns
- 🎬 Content creators writing social media posts
- 🚀 Startup founders crafting landing pages
- 💼 Agencies managing multiple clients
- ✍️ Copywriters seeking inspiration

## ✨ Features

### 🎪 Generated Assets (All in One Click!)

- **5 Ad Variations** - Headlines, body copy, and CTAs optimized for conversion
- **Instagram Reels Script** - 30-45 second video scripts with timestamps and B-roll suggestions
- **3 Social Captions** - Ready-to-post Instagram/Facebook captions
- **5 Attention Hooks** - Short, punchy hooks for ads and headlines
- **Website Hero Rewrite** - Landing page hero sections
- **2 Buyer Personas** - Detailed customer profiles

## 🏗️ Architecture

```
Chrome Extension (Frontend)
  ↓ (collects page data)
Node.js Backend (Aggregator)
  ↓ (parallel API calls)
OpenAI + Anthropic (AI Providers)
```

## 📋 Prerequisites

- Node.js 18+ (for backend)
- Chrome Browser (for extension)
- OpenAI API Key ([get one here](https://platform.openai.com/api-keys))
- Anthropic API Key ([get one here](https://console.anthropic.com/))

## 🚀 Quick Start

### 1. Clone or Download

```bash
cd /Users/adityapandey/superextension
```

### 2. Setup Backend

```bash
cd server
npm install

# Create .env file from example
cp .env.example .env

# Edit .env and add your API keys
# OPENAI_API_KEY=sk-...
# ANTHROPIC_API_KEY=sk-ant-...
nano .env

# Start the server
npm start
```

You should see:
```
🚀 AI Super Copy Server running on http://localhost:3000
📊 Cache TTL: 24 hours
```

### 3. Build Extension

Open a new terminal:

```bash
cd /Users/adityapandey/superextension
npm install
npm run build
```

This creates a `dist/` folder with the bundled extension.

### 4. Load Extension in Chrome

1. Open Chrome and go to `chrome://extensions/`
2. Enable **Developer mode** (top right toggle)
3. Click **Load unpacked**
4. Select the `dist/` folder from your project

You should see "AI Super Copy" in your extensions list!

### 5. Test It Out

1. Visit any product page (Amazon, Shopify store, landing page, etc.)
2. Optionally highlight some text on the page
3. Click the AI Super Copy icon in your toolbar
4. Select a tone (Playful, Premium, or Urgent)
5. Click **Generate Assets**
6. Wait 10-20 seconds for AI magic ✨
7. Browse results and copy what you need!

## 🎨 Usage Tips

### Best Results

- **Highlight key text** - Select product descriptions or key features before generating
- **Try different tones** - Each tone produces different copy styles
- **Use cache wisely** - Results are cached for 24 hours per URL+tone combo

### Supported Pages

Works best on:
- E-commerce product pages (Amazon, Shopify, WooCommerce)
- SaaS landing pages
- Service pages
- Blog posts
- Any page with clear product/service information

## 📁 Project Structure

```
superextension/
├── extension/              # Chrome extension source
│   ├── manifest.json       # Extension manifest
│   ├── contentScript.js    # Page data extractor
│   ├── background.js       # Service worker
│   └── popup/
│       ├── index.html      # Popup entry
│       ├── App.jsx         # React UI
│       ├── main.jsx        # React root
│       └── styles.css      # Premium styling
├── server/                 # Node.js backend
│   ├── index.js            # Express server
│   ├── providers/
│   │   ├── index.js        # Orchestration
│   │   ├── openai.js       # OpenAI adapter
│   │   └── anthropic.js    # Anthropic adapter
│   ├── prompts/
│   │   └── templates.js    # Prompt templates
│   └── .env.example        # Environment template
├── dist/                   # Built extension (after npm run build)
├── package.json            # Extension dependencies
├── vite.config.js          # Vite bundler config
└── README.md               # This file
```

## 🔧 Development

### Extension Development Mode

```bash
# Watch mode for extension (auto-rebuild on changes)
npm run dev
```

Then in Chrome:
- Go to `chrome://extensions/`
- Click the reload icon on AI Super Copy extension after each build

### Backend Development Mode

```bash
cd server
npm run dev  # Auto-restart on file changes
```

### Environment Variables

Edit `server/.env`:

```bash
# OpenAI (required for ads, reels, captions, hooks, hero)
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4-turbo-preview  # or gpt-3.5-turbo for lower cost

# Anthropic (required for buyer personas)
ANTHROPIC_API_KEY=sk-ant-...
ANTHROPIC_MODEL=claude-3-sonnet-20240229  # or claude-3-haiku for lower cost

# Server
PORT=3000
NODE_ENV=development
```

## 💰 Cost Estimates

Per generation request (approximate):

| Provider | Model | Cost per Request |
|----------|-------|------------------|
| OpenAI | GPT-4 Turbo | $0.03 - $0.08 |
| OpenAI | GPT-3.5 Turbo | $0.002 - $0.005 |
| Anthropic | Claude 3 Sonnet | $0.01 - $0.03 |
| Anthropic | Claude 3 Haiku | $0.001 - $0.003 |

**Cost optimization tips:**
- Use GPT-3.5-turbo and Claude 3 Haiku for lower costs
- Results are cached for 24 hours (no re-billing for same URL+tone)
- Monitor usage in your provider dashboards

## 🐛 Troubleshooting

### "Could not access page" error
- Refresh the product page and try again
- Some pages block content scripts (try a different page)

### "Server error: 500"
- Check backend is running (`npm start` in server folder)
- Verify API keys are set in `.env`
- Check server console for detailed errors

### No results or empty fields
- API keys might be invalid or rate limited
- Check server logs for provider errors
- Try with mock data by removing API keys temporarily

### Extension not loading
- Make sure you ran `npm run build` first
- Load the `dist/` folder, not the root folder
- Check for build errors in terminal

## 🚢 Production Deployment

### Backend Deployment (Heroku example)

```bash
cd server

# Login to Heroku
heroku login

# Create app
heroku create ai-super-copy-backend

# Set environment variables
heroku config:set OPENAI_API_KEY=sk-...
heroku config:set ANTHROPIC_API_KEY=sk-ant-...

# Deploy
git init
git add .
git commit -m "Initial commit"
heroku git:remote -a ai-super-copy-backend
git push heroku main
```

### Update Extension for Production

Edit `extension/popup/App.jsx`:

```javascript
// Change this line:
const API_URL = 'http://localhost:3000';

// To your production URL:
const API_URL = 'https://your-backend-url.herokuapp.com';
```

Then rebuild:
```bash
npm run build
```

### Publish to Chrome Web Store

1. Create a ZIP of the `dist/` folder
2. Go to [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)
3. Pay $5 one-time developer fee
4. Upload ZIP and fill out listing details
5. Submit for review (takes 1-3 days)

## 🔒 Privacy & Security

- Page data is sent to backend only when you click "Generate"
- Results are cached for 24 hours then automatically deleted
- No persistent storage of user data
- API keys are stored server-side only (never in extension)
- All requests use HTTPS in production

## 📝 License

MIT License - feel free to use and modify!

## 🤝 Contributing

Contributions welcome! Ideas for improvement:
- [ ] Export to Google Docs/Notion
- [ ] More AI providers (Gemini, Perplexity)
- [ ] CSV export of all assets
- [ ] Chrome sync for saved assets
- [ ] Bulk generation from multiple URLs

## 🆘 Support

Questions or issues? Create an issue in the repository or reach out!

---

Built with ❤️ using React, Node.js, OpenAI, and Anthropic
