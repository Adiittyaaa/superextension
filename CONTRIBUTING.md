# Contributing to AI Super Copy

Thank you for your interest in contributing! 🎉

## How to Contribute

### 🐛 Report Bugs

Found a bug? Please [open an issue](../../issues/new) with:
- Clear description of the bug
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Browser version and OS

### 💡 Suggest Features

Have an idea? [Open an issue](../../issues/new) with:
- Feature description
- Use case and benefits
- Any implementation ideas

### 🔧 Submit Pull Requests

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Test thoroughly
5. Commit: `git commit -m 'Add amazing feature'`
6. Push: `git push origin feature/amazing-feature`
7. Open a Pull Request

### 📝 Development Setup

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/ai-super-copy.git
cd ai-super-copy

# Install dependencies
npm install
cd server && npm install && cd ..

# Setup environment
cd server
cp .env.example .env
# Add your API keys to .env

# Start development
npm run dev  # Extension with hot reload
cd server && npm run dev  # Backend with auto-restart
```

### 🎨 Code Style

- Use ESLint configuration provided
- Follow existing code patterns
- Add comments for complex logic
- Keep functions small and focused

### ✅ Before Submitting PR

- [ ] Code builds without errors
- [ ] Tested extension in Chrome
- [ ] Backend tests pass
- [ ] Updated documentation if needed
- [ ] No console errors or warnings

### 🌟 Good First Issues

Look for issues tagged with `good first issue` - these are perfect for newcomers!

### 💬 Questions?

Feel free to open a discussion or issue. We're here to help!

## Code of Conduct

Be respectful, inclusive, and collaborative. We're all here to build something awesome together.

---

**Thank you for making AI Super Copy better!** 🚀
