import { useEffect, useState } from 'react';
import { marked } from 'marked';

// Configure marked for clean output
marked.setOptions({ breaks: true, gfm: true });

export default function FileViewer({ filepath, filename, fileType: initialType, onClose }) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [toast, setToast] = useState('');

    useEffect(() => {
        fetch(`/api/file-content?path=${encodeURIComponent(filepath)}`)
            .then(r => r.json())
            .then(d => { setData(d); setLoading(false); })
            .catch(() => { setError('Failed to load file'); setLoading(false); });
    }, [filepath]);

    const handleCopy = async () => {
        if (!data) return;
        try {
            let text = '';
            if (data.fileType === 'markdown') text = data.content;
            else if (data.fileType === 'notebook') text = JSON.stringify(data, null, 2);
            await navigator.clipboard.writeText(text);
            setToast('✅ Copied!');
            setTimeout(() => setToast(''), 2500);
        } catch (err) {
            setToast('❌ Error');
            setTimeout(() => setToast(''), 2500);
        }
    };

    const stopProp = e => e.stopPropagation();

    return (
        <div className="fv-overlay" onClick={onClose}>
            <div className="fv-panel" onClick={stopProp}>

                {/* Header */}
                <div className="fv-header">
                    <div className="fv-title">
                        <span className="fv-icon">{getIcon(data?.fileType || initialType)}</span>
                        <span>{data?.name || filename}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        {toast && <span style={{ fontSize: '0.875rem', color: '#059669', background: '#d1fae5', padding: '4px 8px', borderRadius: '4px', fontWeight: '500' }}>{toast}</span>}
                        <button className="fv-action-btn" onClick={handleCopy} title="Copy Content" style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.25rem', padding: '4px' }}>📋</button>
                        <button className="fv-action-btn" onClick={onClose} title="Close" style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.25rem', padding: '4px', marginLeft: '4px' }}>✕</button>
                    </div>
                </div>

                {/* Body */}
                <div className="fv-body">
                    {loading && <div className="fv-loading"><div className="spinner" /><span>Loading…</span></div>}
                    {error && <div className="fv-error">{error}</div>}

                    {data?.fileType === 'markdown' && (
                        <div
                            className="fv-markdown"
                            dangerouslySetInnerHTML={{ __html: marked(data.content) }}
                        />
                    )}

                    {data?.fileType === 'notebook' && (
                        <div className="fv-notebook">
                            <div className="fv-nb-title">📓 {data.name}</div>
                            {data.cells.map((cell, i) => (
                                <div key={i} className={`fv-cell fv-cell-${cell.type}`}>
                                    <div className="fv-cell-badge">{cell.type === 'code' ? 'In' : 'Md'}</div>
                                    <div className="fv-cell-content">
                                        {cell.type === 'markdown' ? (
                                            <div
                                                className="fv-markdown"
                                                dangerouslySetInnerHTML={{ __html: marked(cell.source) }}
                                            />
                                        ) : (
                                            <pre className="fv-code"><code>{cell.source}</code></pre>
                                        )}
                                        {cell.outputs?.filter(o => o.text).map((o, j) => (
                                            <div key={j} className="fv-output">
                                                <span className="fv-out-label">Out</span>
                                                <pre>{o.text}</pre>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}

function getIcon(type) {
    if (type === 'notebook') return '📓';
    return '📝';
}
