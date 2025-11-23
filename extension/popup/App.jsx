import React, { useEffect, useState } from 'react';

const API_URL = 'http://localhost:3000';

function App() {
    const [page, setPage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [tone, setTone] = useState('playful');
    const [error, setError] = useState(null);

    useEffect(() => {
        // Request page data from content script
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            if (tabs[0]) {
                chrome.tabs.sendMessage(tabs[0].id, 'GET_PAGE_DATA', (resp) => {
                    if (chrome.runtime.lastError) {
                        setError('Could not access page. Try refreshing the page.');
                        return;
                    }
                    setPage(resp);
                });
            }
        });
    }, []);

    async function generate() {
        setLoading(true);
        setResult(null);
        setError(null);

        try {
            const res = await fetch(`${API_URL}/generate`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ page, tone })
            });

            if (!res.ok) {
                throw new Error(`Server error: ${res.status}`);
            }

            const data = await res.json();

            if (data.error) {
                throw new Error(data.error);
            }

            setResult(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    function copyToClipboard(text) {
        navigator.clipboard.writeText(text);
        // Could add toast notification here
    }

    function downloadJSON() {
        const blob = new Blob([JSON.stringify(result, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `ai-super-copy-${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }

    return (
        <div className="app">
            <div className="header">
                <h1>✨ AI Super Copy</h1>
                <p className="tagline">Generate marketing assets from any page</p>
            </div>

            {error && (
                <div className="error-banner">
                    <strong>Error:</strong> {error}
                </div>
            )}

            {page && !page.error ? (
                <div className="page-info">
                    <div className="page-title">{page.title}</div>
                    <div className="page-meta">
                        {page.metaDesc || page.og?.description || '(no description)'}
                    </div>
                    {page.price && <div className="page-price">💰 {page.price}</div>}
                    {page.selected && (
                        <div className="selected-text">
                            <strong>Selected:</strong> {page.selected.substring(0, 100)}
                            {page.selected.length > 100 ? '...' : ''}
                        </div>
                    )}
                    <div className="page-url">{page.url}</div>

                    <div className="controls">
                        <div className="tone-selector">
                            <label htmlFor="tone">Tone:</label>
                            <select id="tone" value={tone} onChange={(e) => setTone(e.target.value)}>
                                <option value="playful">🎉 Playful</option>
                                <option value="premium">💎 Premium</option>
                                <option value="urgent">⚡ Urgent</option>
                            </select>
                        </div>

                        <button
                            className="generate-btn"
                            onClick={generate}
                            disabled={loading}
                        >
                            {loading ? '⏳ Generating...' : '🚀 Generate Assets'}
                        </button>
                    </div>
                </div>
            ) : (
                <div className="loading">Loading page data...</div>
            )}

            {result && (
                <div className="results">
                    <div className="results-header">
                        <h2>Generated Assets</h2>
                        <button className="download-btn" onClick={downloadJSON}>
                            📥 Download JSON
                        </button>
                    </div>

                    {/* Ad Variations */}
                    {result.merged?.ads && (
                        <div className="section">
                            <h3>📢 Ad Variations ({result.merged.ads.length})</h3>
                            <div className="cards">
                                {result.merged.ads.map((ad, i) => (
                                    <div key={i} className="card">
                                        <div className="card-label">Ad #{i + 1}</div>
                                        <div className="ad-headline">{ad.headline}</div>
                                        <div className="ad-body">{ad.body}</div>
                                        <div className="ad-cta">CTA: {ad.cta}</div>
                                        <button
                                            className="copy-btn"
                                            onClick={() => copyToClipboard(`${ad.headline}\n\n${ad.body}\n\n${ad.cta}`)}
                                        >
                                            📋 Copy
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Reels Script */}
                    {result.merged?.reels && (
                        <div className="section">
                            <h3>🎬 Instagram Reels Script</h3>
                            <div className="card">
                                <pre className="reels-script">{result.merged.reels}</pre>
                                <button
                                    className="copy-btn"
                                    onClick={() => copyToClipboard(result.merged.reels)}
                                >
                                    📋 Copy
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Captions */}
                    {result.merged?.captions && (
                        <div className="section">
                            <h3>📝 Social Captions</h3>
                            <div className="cards">
                                {result.merged.captions.map((caption, i) => (
                                    <div key={i} className="card">
                                        <div className="card-label">Caption #{i + 1}</div>
                                        <div>{caption}</div>
                                        <button
                                            className="copy-btn"
                                            onClick={() => copyToClipboard(caption)}
                                        >
                                            📋 Copy
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Hooks */}
                    {result.merged?.hooks && (
                        <div className="section">
                            <h3>🎣 Attention Hooks</h3>
                            <div className="hooks-grid">
                                {result.merged.hooks.map((hook, i) => (
                                    <div key={i} className="hook-item">
                                        <span>{hook}</span>
                                        <button
                                            className="copy-btn-small"
                                            onClick={() => copyToClipboard(hook)}
                                        >
                                            📋
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Website Hero */}
                    {result.merged?.hero && (
                        <div className="section">
                            <h3>🌐 Website Hero Rewrite</h3>
                            <div className="card hero-card">
                                <div className="hero-headline">{result.merged.hero.headline}</div>
                                <div className="hero-sub">{result.merged.hero.sub}</div>
                                {result.merged.hero.bullets && (
                                    <ul className="hero-bullets">
                                        {result.merged.hero.bullets.map((bullet, i) => (
                                            <li key={i}>{bullet}</li>
                                        ))}
                                    </ul>
                                )}
                                <div className="hero-cta">CTA: {result.merged.hero.cta}</div>
                                <button
                                    className="copy-btn"
                                    onClick={() => copyToClipboard(
                                        `${result.merged.hero.headline}\n\n${result.merged.hero.sub}\n\n` +
                                        result.merged.hero.bullets?.join('\n') + `\n\n${result.merged.hero.cta}`
                                    )}
                                >
                                    📋 Copy
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Buyer Personas */}
                    {result.merged?.personas && (
                        <div className="section">
                            <h3>👥 Buyer Personas</h3>
                            <div className="cards">
                                {result.merged.personas.map((persona, i) => (
                                    <div key={i} className="card persona-card">
                                        <div className="persona-name">{persona.name}</div>
                                        <div className="persona-meta">
                                            {persona.age} • {persona.role}
                                        </div>
                                        <div className="persona-section">
                                            <strong>Pain Points:</strong> {persona.pain}
                                        </div>
                                        <div className="persona-section">
                                            <strong>Goals:</strong> {persona.goals}
                                        </div>
                                        {persona.hooks && (
                                            <div className="persona-section">
                                                <strong>Messaging Hooks:</strong>
                                                <ul>
                                                    {persona.hooks.map((hook, j) => (
                                                        <li key={j}>{hook}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}
                                        <button
                                            className="copy-btn"
                                            onClick={() => copyToClipboard(JSON.stringify(persona, null, 2))}
                                        >
                                            📋 Copy
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default App;
