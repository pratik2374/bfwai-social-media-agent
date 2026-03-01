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

                            return (
                                <div key={date} className="date-group" style={{ marginBottom: '16px', background: 'white', borderRadius: '8px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
                                    <div
                                        className="date-header"
                                        onClick={() => toggleDate(date)}
                                        style={{ padding: '16px', background: '#f8fafc', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: isExpanded ? '1px solid #e2e8f0' : 'none' }}
                                    >
                                        <h3 style={{ margin: 0, fontSize: '1.25rem', color: '#0f172a' }}>📅 {date}</h3>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <span style={{ fontSize: '0.875rem', color: '#64748b', fontWeight: 500 }}>{items.length} items</span>
                                            <span style={{ fontSize: '1.2rem', color: '#94a3b8', transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>▼</span>
                                        </div>
                                    </div>

                                    {isExpanded && (
                                        <div style={{ padding: '16px' }}>
                                            <ContentTable
                                                rows={items}
                                                onSnippetClick={handleSnippetClick}
                                                onFileOpen={handleFileOpen}
                                                onViewPairedTweet={handleViewPairedTweet}
                                            />
                                        </div>
                                    )}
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

export const TYPE_META = {
    cookbook: { icon: '📓', label: 'Cookbooks', color: '#7c5cbf' },
    tweet: { icon: '🐦', label: 'Tweets', color: '#1d9bf0' },
    linkedin: { icon: '💼', label: 'LinkedIn', color: '#0a66c2' },
    blog_technical: { icon: '📝', label: 'Tech Blog', color: '#9333ea' },
    blog_coding: { icon: '💻', label: 'Dev Blog', color: '#059669' },
    snippet: { icon: '🔧', label: 'Snippets', color: '#d97706' },
    guide: { icon: '📚', label: 'Guides', color: '#2563eb' },
};
