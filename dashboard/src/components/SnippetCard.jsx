import { useRef } from 'react';
import { toPng } from 'html-to-image';
import logoImg from '../assets/logo.png';

// Dracula-palette Python highlighter (high contrast on dark bg)
const KW_RE = /\b(import|from|as|def|class|return|if|elif|else|for|while|in|not|and|or|is|None|True|False|try|except|with|raise|lambda|pass|break|continue|yield|async|await|global|nonlocal|del)\b/g;
const BI_RE = /\b(str|int|float|bool|list|dict|tuple|set|len|print|range|type|os|getenv|open|super|self|cls|any|all|min|max|sum|zip|map|filter|enumerate|input|format|vars|dir)\b/g;


function highlightLine(line, theme) {
    if (!line.trim()) return <span>&nbsp;</span>;

    const commentIdx = line.indexOf('#');
    const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
    const commentRaw = commentIdx >= 0 ? line.slice(commentIdx) : '';

    let h = codePart
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    if (theme === 'dark') {
        h = h.replace(/(f?"[^"]*"|f?'[^']*')/g, '<span style="color:#f1fa8c">$1</span>');
        h = h.replace(/\b(\d+\.?\d*)\b/g, '<span style="color:#bd93f9">$1</span>');
        h = h.replace(KW_RE, '<span style="color:#ff79c6">$1</span>');
        h = h.replace(BI_RE, '<span style="color:#8be9fd">$1</span>');
        h = h.replace(/(\.[a-z_][a-zA-Z0-9_]*)\s*\(/g, '<span style="color:#50fa7b">$1</span>(');
    } else {
        h = h.replace(/(f?"[^"]*"|f?'[^']*')/g, '<span style="color:#0891b2">$1</span>');
        h = h.replace(/\b(\d+\.?\d*)\b/g, '<span style="color:#b45309">$1</span>');
        h = h.replace(KW_RE, '<span style="color:#7c3aed">$1</span>');
        h = h.replace(BI_RE, '<span style="color:#0891b2">$1</span>');
        h = h.replace(/(\.[a-z_][a-zA-Z0-9_]*)\s*\(/g, '<span style="color:#0891b2">$1</span>(');
        h = h.replace(/\bdef\s+([a-zA-Z_]\w*)/g, (m, n) => m.replace(n, `<span style="color:#0891b2">${n}</span>`));
    }

    const cmtColor = theme === 'dark' ? '#6272a4' : '#9ca3af';
    const cmt = commentRaw
        ? `<span style="color:${cmtColor};font-style:italic">${commentRaw.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</span>`
        : '';

    return <span dangerouslySetInnerHTML={{ __html: h + cmt }} />;
}

const PROVIDER_SVGS = {
    Anthropic: (
        <svg viewBox="0 0 26 26" fill="none" style={{ width: '26px', height: '26px' }}>
            <line x1="13" y1="3" x2="13" y2="23" stroke="#d97706" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="3.73" y1="8" x2="22.27" y2="18" stroke="#d97706" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="3.73" y1="18" x2="22.27" y2="8" stroke="#d97706" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
    ),
    OpenAI: (
        <svg viewBox="0 0 26 26" fill="none" style={{ width: '26px', height: '26px' }}>
            <circle cx="13" cy="13" r="8" stroke="#059669" strokeWidth="2.2" fill="none" />
        </svg>
    ),
    Google: (
        <svg viewBox="0 0 26 26" fill="none" style={{ width: '26px', height: '26px' }}>
            <line x1="13" y1="3" x2="13" y2="23" stroke="#2563eb" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="3.73" y1="8" x2="22.27" y2="18" stroke="#2563eb" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="3.73" y1="18" x2="22.27" y2="8" stroke="#2563eb" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
    )
};

const PROVIDER_COLORS = {
    Anthropic: '#fef3c7',
    OpenAI: '#d1fae5',
    Google: '#dbeafe',
    Mistral: '#ffedd5'
};


export default function SnippetCard({ code, filename, variant, providerName, modelName, modelDesc, onClose }) {
    const cardRef = useRef(null);

    const handleDownload = async () => {
        if (!cardRef.current) return;
        try {
            const dataUrl = await toPng(cardRef.current, { pixelRatio: 2, backgroundColor: null });
            const link = document.createElement('a');
            link.download = filename.replace(/\.[^.]+$/, '') + '.png';
            link.href = dataUrl;
            link.click();
        } catch (err) {
            console.error('Screenshot failed:', err);
        }
    };

    const lines = code.split('\n');

    return (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
            <div className="modal-inner" style={{ maxWidth: variant === 'style2' ? '1100px' : '900px' }}>

                <div className="modal-actions">
                    <button className="btn-close" onClick={onClose}>✕ Close</button>
                    <button className="btn-download" onClick={handleDownload}>⬇ Download PNG</button>
                </div>

                <div className="no-scrollbar" style={{ overflowY: 'auto', flex: 1, paddingBottom: '16px' }}>

                    {variant === 'style1' ? (
                        /* STYLE 1 - Dark Code Editor */
                        <div ref={cardRef} style={{
                            background: 'linear-gradient(135deg, #c084fc 0%, #a855f7 35%, #9333ea 65%, #7c3aed 100%)',
                            padding: '36px',
                            borderRadius: '20px',
                        }}>
                            <div className="editor-window">
                                <div className="editor-titlebar">
                                    <div className="editor-dots">
                                        <div className="editor-dot red" />
                                        <div className="editor-dot yellow" />
                                        <div className="editor-dot green" />
                                    </div>
                                    <span className="editor-title">{filename}</span>
                                </div>

                                <div className="editor-code" style={{ padding: '24px 28px 28px', fontSize: '14.5px', lineHeight: '1.75' }}>
                                    {lines.map((line, i) => (
                                        <div key={i} className="code-line" style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', color: '#f8f8f2' }}>
                                            {highlightLine(line, 'dark')}
                                        </div>
                                    ))}
                                </div>

                                <div className="editor-watermark" style={{ padding: '8px 28px 16px', display: 'flex', alignItems: 'center', gap: '8px', borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
                                    <img src={logoImg} className="wm-logo" alt="Portkey Logo" style={{ width: '20px', height: '20px', borderRadius: '4px' }} />
                                    <div className="wm-text" style={{ color: '#6b6490', fontSize: '11px', fontFamily: '-apple-system, sans-serif' }}>
                                        buildfastwithai.com &nbsp;·&nbsp; <span style={{ color: '#9993b5' }}>GenAI Education</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                    ) : (

                        /* STYLE 2 - Light Canvas */
                        <div ref={cardRef} style={{
                            background: '#f0f0f5',
                            position: 'relative',
                            padding: '64px 64px 0 64px',
                            borderRadius: '20px',
                            overflow: 'hidden',
                            fontFamily: "'Inter', sans-serif"
                        }}>
                            {/* Grid Overlay */}
                            <div style={{
                                position: 'absolute', inset: 0,
                                backgroundImage: 'linear-gradient(rgba(160, 150, 200, 0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(160, 150, 200, 0.18) 1px, transparent 1px)',
                                backgroundSize: '40px 40px',
                                pointerEvents: 'none', zIndex: 0
                            }} />

                            {/* Gradient Blobs */}
                            <div style={{
                                position: 'absolute', inset: 0,
                                background: 'radial-gradient(ellipse 55% 70% at -5% 60%, rgba(147, 197, 253, 0.45) 0%, transparent 70%), radial-gradient(ellipse 50% 60% at 105% 50%, rgba(252, 165, 165, 0.40) 0%, transparent 70%)',
                                pointerEvents: 'none', zIndex: 0
                            }} />

                            <div style={{ position: 'relative', zIndex: 1 }}>
                                {/* Logos */}
                                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '36px' }}>
                                    <div style={{ width: '52px', height: '52px', background: '#ede9fe', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <svg viewBox="0 0 28 28" fill="none" style={{ width: '28px', height: '28px' }}>
                                            <circle cx="6" cy="14" r="3" fill="#7c3aed" />
                                            <circle cx="22" cy="7" r="3" fill="#7c3aed" />
                                            <circle cx="22" cy="21" r="3" fill="#7c3aed" />
                                            <line x1="9" y1="14" x2="19" y2="7.5" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" />
                                            <line x1="9" y1="14" x2="19" y2="20.5" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" />
                                        </svg>
                                    </div>
                                    <div style={{ width: '52px', height: '52px', background: PROVIDER_COLORS[providerName] || '#fef3c7', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        {PROVIDER_SVGS[providerName] || PROVIDER_SVGS['Anthropic']}
                                    </div>
                                    <span style={{ fontSize: '28px', fontWeight: 600, color: '#1a1523', letterSpacing: '-0.3px' }}>
                                        {providerName}
                                    </span>
                                </div>

                                {/* Text content */}
                                <h1 style={{ fontSize: '52px', fontWeight: 700, color: '#0f0a1e', letterSpacing: '-1px', lineHeight: 1.15, marginBottom: '16px' }}>
                                    {modelName}
                                </h1>
                                <p style={{ fontSize: '24px', lineHeight: 1.5, color: '#4a4060', fontWeight: 400, maxWidth: '680px', marginBottom: '48px' }}>
                                    {modelDesc}
                                </p>

                                {/* Code Card */}
                                <div style={{
                                    background: '#ffffff',
                                    borderRadius: '20px 20px 0 0',
                                    border: '1px solid rgba(200, 195, 220, 0.5)', borderBottom: 'none',
                                    boxShadow: '0 -4px 40px rgba(100, 80, 160, 0.10), 0 0 0 0.5px rgba(180, 170, 210, 0.3)',
                                    overflow: 'hidden'
                                }}>
                                    <div style={{ padding: '28px 32px 32px 32px', fontFamily: "'Fira Code', 'Fira Mono', 'JetBrains Mono', monospace", fontSize: '20px', lineHeight: 1.75 }}>
                                        {lines.map((line, i) => (
                                            <div key={i} style={{ display: 'flex', alignItems: 'baseline' }}>
                                                <span style={{ width: '36px', textAlign: 'right', color: '#c8c0dc', fontSize: '17px', userSelect: 'none', marginRight: '28px', flexShrink: 0, fontVariantNumeric: 'tabular-nums' }}>
                                                    {i + 1}
                                                </span>
                                                <span style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', color: '#1a1030', flex: 1 }}>
                                                    {highlightLine(line, 'light')}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}
