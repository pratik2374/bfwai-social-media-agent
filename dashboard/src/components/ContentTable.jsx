export const TYPE_META = {
    cookbook: { icon: '📓', label: 'Cookbooks', color: '#7c5cbf' },
    tweet: { icon: '🐦', label: 'Tweets', color: '#1d9bf0' },
    linkedin: { icon: '💼', label: 'LinkedIn', color: '#0a66c2' },
    blog_technical: { icon: '📝', label: 'Tech Blog', color: '#9333ea' },
    blog_coding: { icon: '💻', label: 'Dev Blog', color: '#059669' },
    snippet: { icon: '🔧', label: 'Snippets', color: '#d97706' },
    guide: { icon: '📚', label: 'Guides', color: '#2563eb' },
};

const TYPE_ORDER = ['cookbook', 'tweet', 'linkedin', 'blog_technical', 'blog_coding', 'snippet', 'guide', 'prompt'];

export default function ContentTable({ rows, onSnippetClick, onFileOpen, onViewPairedTweet, onTogglePosted }) {
    const groups = TYPE_ORDER
        .map(type => ({ type, items: rows.filter(r => r.type === type) }))
        .filter(g => g.items.length > 0);

    // Also capture unstructured/custom types that aren't in TYPE_ORDER
    const otherItems = rows.filter(r => !TYPE_ORDER.includes(r.type));
    if (otherItems.length > 0) {
        groups.push({ type: 'other', items: otherItems });
    }

    const handleCopy = async (filepath) => {
        try {
            const res = await fetch(`/api/file-content?path=${encodeURIComponent(filepath)}`);
            const data = await res.json();

            let textToCopy = '';
            if (data.fileType === 'markdown') {
                textToCopy = data.content;
            } else if (data.fileType === 'notebook') {
                textToCopy = JSON.stringify(data, null, 2); // Raw fallback
            }

            await navigator.clipboard.writeText(textToCopy);
            alert('✅ Copied to clipboard!');
        } catch (err) {
            alert('❌ Failed to copy: ' + err.message);
        }
    };

    const handleDownload = async (row) => {
        try {
            const parts = row.filepath.split('/');
            const relPath = parts.slice(2).join('/');
            const url = `/output/${row.week || 'week-1'}/${relPath}`;

            const a = document.createElement('a');
            a.href = url;
            a.download = row.filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        } catch (err) {
            alert('❌ Failed to download: ' + err.message);
        }
    };

    return (
        <div className="content-section">
            {groups.map(({ type, items }) => {
                const meta = TYPE_META[type] || { icon: '📄', label: type, color: '#888' };
                return (
                    <div key={type} className="type-group">
                        <div className="type-group-header">
                            <span
                                className="type-badge"
                                style={{
                                    background: `${meta.color}18`,
                                    color: meta.color,
                                    border: `1px solid ${meta.color}40`,
                                }}
                            >
                                {meta.icon} {meta.label}
                            </span>
                            <span className="type-count">{items.length} file{items.length > 1 ? 's' : ''}</span>
                        </div>

                        <table className="content-table">
                            <thead>
                                <tr>
                                    <th style={{ width: '60px', textAlign: 'center' }}>Posted</th>
                                    <th>Title</th>
                                    <th>Filename</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {items.map((row, i) => {
                                    const ext = row.filename.split('.').pop().toLowerCase();
                                    const canView = ['md', 'ipynb'].includes(ext);

                                    // Identify copyable or downloadable files based on user instruction
                                    const isIpynb = ext === 'ipynb';
                                    const isCopyable = ext === 'md' && ['tweet', 'linkedin', 'snippet'].includes(row.type) || row.prompt || row.test_case;

                                    return (
                                        <tr key={i}>
                                            <td className="status-cell" style={{ textAlign: 'center' }}>
                                                <input
                                                    type="checkbox"
                                                    checked={!!row.posted}
                                                    onChange={(e) => onTogglePosted && onTogglePosted(row._id, e.target.checked)}
                                                    style={{ transform: 'scale(1.2)', cursor: 'pointer' }}
                                                />
                                            </td>
                                            <td className="title-cell" style={{ maxWidth: '300px', whiteSpace: 'normal' }}>
                                                {row.title}
                                                {row.video_generation && <span style={{ marginLeft: 8, background: '#fee2e2', color: '#991b1b', padding: '2px 6px', borderRadius: '4px', fontSize: '10px', fontWeight: 'bold' }}>VIDEO/APP</span>}
                                            </td>
                                            <td className="file-cell">{row.filename}</td>
                                            <td>
                                                <div className="action-cell">
                                                    {canView ? (
                                                        <button
                                                            className="btn-view"
                                                            onClick={() => onFileOpen(row)}
                                                        >
                                                            {ext === 'ipynb' ? '📓 View' : '📄 View'}
                                                        </button>
                                                    ) : (
                                                        <a
                                                            className="btn-view"
                                                            href={`/output/${row.week || 'week-1'}/${row.filepath.split('/').slice(2).join('/')}`}
                                                            target="_blank"
                                                            rel="noreferrer"
                                                        >
                                                            📂 Open
                                                        </a>
                                                    )}

                                                    {/* Copy and Download Buttons */}
                                                    {isIpynb && (
                                                        <button className="btn-view" style={{ marginLeft: '8px', background: '#dcfce7', color: '#166534', border: '1px solid #bbf7d0' }} onClick={() => handleDownload(row)}>
                                                            ⬇️ Download
                                                        </button>
                                                    )}

                                                    {row.image_html_path && (
                                                        <button
                                                            className="btn-image"
                                                            style={{ marginLeft: '8px' }}
                                                            onClick={() => onSnippetClick(row, row.image_html_path)}
                                                        >
                                                            🖼 Style 1
                                                        </button>
                                                    )}

                                                    {row.type === 'snippet' && row.filename.includes('-snippets.md') && (
                                                        <button
                                                            className="btn-view"
                                                            style={{ marginLeft: '8px', background: '#e0f2fe', color: '#0369a1', border: '1px solid #bae6fd' }}
                                                            onClick={() => onViewPairedTweet(row)}
                                                        >
                                                            🐦 View Tweet
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                );
            })}
        </div>
    );
}
