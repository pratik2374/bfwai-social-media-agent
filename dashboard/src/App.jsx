import { useState, useEffect } from 'react';
import ContentTable from './components/ContentTable';
import SnippetCard from './components/SnippetCard';
import FileViewer from './components/FileViewer';
import logoImg from './assets/logo.png';

export default function App() {
    const [groupedData, setGroupedData] = useState({});
    const [expandedDates, setExpandedDates] = useState(new Set());
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeSnippet, setActiveSnippet] = useState(null);
    const [activeFile, setActiveFile] = useState(null);

    useEffect(() => {
        fetch('/api/content')
            .then(r => r.json())
            .then(data => {
                const grouped = data.reduce((acc, row) => {
                    const d = row.date || 'Unknown Date';
                    if (!acc[d]) acc[d] = [];
                    acc[d].push(row);
                    return acc;
                }, {});

                // Sort dates descending
                const sortedDates = Object.keys(grouped).sort((a, b) => b.localeCompare(a));

                setGroupedData(grouped);
                if (sortedDates.length > 0) {
                    // Only expand the latest date
                    setExpandedDates(new Set([sortedDates[0]]));
                }
                setLoading(false);
            })
            .catch(() => { setError('Could not connect to server. Ensure Mongo is running.'); setLoading(false); });
    }, []);

    const toggleDate = (date) => {
        const newSet = new Set(expandedDates);
        if (newSet.has(date)) newSet.delete(date);
        else newSet.add(date);
        setExpandedDates(newSet);
    };

    const handleDeleteDate = async (date) => {
        if (!confirm(`Are you sure you want to delete all content for ${date}?`)) return;
        try {
            const res = await fetch(`/api/content/date/${date}`, { method: 'DELETE' });
            if (res.ok) {
                setGroupedData(prev => {
                    const next = { ...prev };
                    delete next[date];
                    return next;
                });
            }
        } catch (err) {
            alert('Failed to delete date: ' + err.message);
        }
    };

    const handleTogglePosted = async (id, newPostedStatus) => {
        try {
            const res = await fetch(`/api/content/${id}/posted`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ posted: newPostedStatus })
            });
            if (res.ok) {
                setGroupedData(prev => {
                    const next = { ...prev };
                    for (const date in next) {
                        next[date] = next[date].map(item =>
                            item._id === id ? { ...item, posted: newPostedStatus } : item
                        );
                    }
                    return next;
                });
            }
        } catch (err) {
            alert('Failed to update status: ' + err.message);
        }
    };

    const handleSnippetClick = async (row, htmlPath) => {
        if (!htmlPath) return;
        const file = htmlPath.split('/').pop();
        const res = await fetch(`/api/snippet-code/${row.week || 'week-1'}/${file}`);
        const data = await res.json();
        const variant = htmlPath.includes('-v2') ? 'style2' : 'style1';
        setActiveSnippet({ ...data, week: row.week, file, variant });
    };

    const handleFileOpen = (row) => {
        const ext = row.filename.split('.').pop().toLowerCase();
        const fileType = ext === 'ipynb' ? 'notebook' : 'markdown';
        setActiveFile({ filepath: row.filepath, filename: row.filename, fileType });
    };

    const handleViewPairedTweet = (snippetRow) => {
        let tweetRow = null;
        const baseName = snippetRow.filename.replace('-snippets.md', '');
        const targetFilename = `${baseName}-tweet.md`;

        Object.values(groupedData).forEach(group => {
            const found = group.find(r => r.filename === targetFilename);
            if (found) tweetRow = found;
        });

        if (tweetRow) {
            handleFileOpen(tweetRow);
        } else {
            alert(`Could not find paired tweet: ${targetFilename}`);
        }
    };

    const sortedDates = Object.keys(groupedData).sort((a, b) => b.localeCompare(a));

    return (
        <div className="app">
            <header className="header">
                <div className="header-inner">
                    <div className="logo">
                        <img src={logoImg} className="logo-icon" alt="Build Fast with AI Logo" />
                        <div>
                            <div className="logo-title">Content Dashboard</div>
                            <div className="logo-sub">Build Fast with AI — Output Viewer</div>
                        </div>
                    </div>
                </div>
            </header>

            <main className="main">
                {error && <div className="error-banner">⚠️ {error}</div>}

                {loading && (
                    <div className="loading">
                        <div className="spinner" />
                        <span>Loading AI Content from Database…</span>
                    </div>
                )}

                {!loading && sortedDates.length > 0 && (
                    <div className="timeline">
                        {sortedDates.map(date => {
                            const isExpanded = expandedDates.has(date);
                            const items = groupedData[date];

                            const d = new Date(date);
                            const formattedDate = !isNaN(d.getTime())
                                ? `${d.getDate()} ${d.toLocaleString('default', { month: 'short' })} content`
                                : date;

                            return (
                                <div key={date} className="date-group" style={{ marginBottom: '16px', background: 'white', borderRadius: '8px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
                                    <div
                                        className="date-header"
                                        style={{ padding: '16px', background: '#f8fafc', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: isExpanded ? '1px solid #e2e8f0' : 'none' }}
                                        onClick={() => toggleDate(date)}
                                    >
                                        <h3 style={{ margin: 0, fontSize: '1.25rem', color: '#0f172a' }}>📅 {formattedDate}</h3>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <span style={{ fontSize: '0.875rem', color: '#64748b', fontWeight: 500 }}>{items.length} items</span>
                                            <button
                                                onClick={(e) => { e.stopPropagation(); handleDeleteDate(date); }}
                                                style={{ background: '#fee2e2', color: '#991b1b', border: '1px solid #fca5a5', padding: '4px 8px', borderRadius: '4px', cursor: 'pointer', fontSize: '0.875rem' }}
                                            >
                                                🗑️ Delete
                                            </button>
                                            <span style={{ fontSize: '1.2rem', color: '#94a3b8', transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>▼</span>
                                        </div>
                                    </div>

                                    {isExpanded && (() => {
                                        const unposted = items.filter(i => !i.posted);
                                        const posted = items.filter(i => i.posted);
                                        return (
                                            <div style={{ padding: '16px' }}>
                                                {unposted.length > 0 && (
                                                    <ContentTable
                                                        rows={unposted}
                                                        onSnippetClick={handleSnippetClick}
                                                        onFileOpen={handleFileOpen}
                                                        onViewPairedTweet={handleViewPairedTweet}
                                                        onTogglePosted={handleTogglePosted}
                                                    />
                                                )}
                                                {posted.length > 0 && (
                                                    <div style={{ marginTop: '24px', background: '#f1f5f9', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                                                        <div style={{ padding: '12px 16px', borderBottom: '1px solid #e2e8f0', color: '#475569', fontWeight: 600 }}>
                                                            ✅ Posted Content
                                                        </div>
                                                        <div style={{ padding: '16px', opacity: 0.85 }}>
                                                            <ContentTable
                                                                rows={posted}
                                                                onSnippetClick={handleSnippetClick}
                                                                onFileOpen={handleFileOpen}
                                                                onViewPairedTweet={handleViewPairedTweet}
                                                                onTogglePosted={handleTogglePosted}
                                                            />
                                                        </div>
                                                    </div>
                                                )}
                                                {unposted.length === 0 && posted.length === 0 && (
                                                    <div style={{ color: '#64748b' }}>No items available.</div>
                                                )}
                                            </div>
                                        );
                                    })()}
                                </div>
                            );
                        })}
                    </div>
                )}

                {!loading && sortedDates.length === 0 && !error && (
                    <div className="empty">No content found in the database.</div>
                )}
            </main>

            {activeSnippet && (
                <SnippetCard
                    code={activeSnippet.code}
                    filename={activeSnippet.filename}
                    providerName={activeSnippet.providerName}
                    modelName={activeSnippet.modelName}
                    modelDesc={activeSnippet.modelDesc}
                    variant={activeSnippet.variant}
                    onClose={() => setActiveSnippet(null)}
                />
            )}

            {activeFile && (
                <FileViewer
                    filepath={activeFile.filepath}
                    filename={activeFile.filename}
                    fileType={activeFile.fileType}
                    onClose={() => setActiveFile(null)}
                />
            )}
        </div>
    );
}


