import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = path.resolve(__dirname, '../output');

const app = express();
const PORT = 3001;

// ── MongoDB Setup ──────────────────────────────────────────────────────────
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/buildfastwithai';
mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

const ContentSchema = new mongoose.Schema({
  week: String,
  type: String,
  title: String,
  filename: String,
  filepath: String,
  image_html_path: String,
  image_html_path_v2: String,
  date: String,
  video_generation: { type: Boolean, default: false },
  prompt: String,
  test_case: String,
  posted: { type: Boolean, default: false },
});

const Content = mongoose.models.Content || mongoose.model('Content', ContentSchema);

// ── CORS for Vite dev server ──────────────────────────────────────────────
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  next();
});

// ── Static: serve the output/ directory (if needed) ───────────────────────
app.use('/output', express.static(OUTPUT_DIR));

// ── GET /api/content ───────────────────────────────────────────────────────
// Returns all content from MongoDB, grouped by date on the frontend
app.get('/api/content', async (req, res) => {
  try {
    const contents = await Content.find({}).sort({ date: -1 });
    res.json(contents);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── GET /api/snippet-code/:week/:file ─────────────────────────────────────
// Reads the HTML snippet file and extracts raw code

// ── PUT /api/content/:id/posted ────────────────────────────────────────────
// Toggle the posted boolean
app.use(express.json());
app.put('/api/content/:id/posted', async (req, res) => {
  try {
    const content = await Content.findByIdAndUpdate(
      req.params.id,
      { posted: req.body.posted },
      { new: true }
    );
    res.json(content);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── DELETE /api/content/date/:date ─────────────────────────────────────────
// Deletes all content for a given date
app.delete('/api/content/date/:date', async (req, res) => {
  try {
    const result = await Content.deleteMany({ date: req.params.date });
    res.json({ success: true, count: result.deletedCount });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.get('/api/snippet-code/:week/:file', (req, res) => {
  const htmlPath = path.join(OUTPUT_DIR, req.params.week, 'snippets', req.params.file);
  if (!fs.existsSync(htmlPath)) {
    return res.status(404).json({ error: 'HTML file not found' });
  }
  const html = fs.readFileSync(htmlPath, 'utf-8');
  const match = html.match(/<textarea[^>]*id="editorTextarea"[^>]*>([\s\S]*?)<\/textarea>/);
  const code = match
    ? match[1]
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .trim()
    : '';
  const fnMatch = html.match(/id="filename"[^>]*>([^<]+)<\/span>/);
  const filename = fnMatch ? fnMatch[1].trim() : req.params.file.replace('.html', '.py');

  const providerMatch = html.match(/id="providerNameText"[^>]*>([^<]+)<\/span>/);
  const providerName = providerMatch ? providerMatch[1].trim() : 'OpenRouter';

  const modelMatch = html.match(/id="modelNameEl"[^>]*>([^<]+)<\/h1>/);
  const modelName = modelMatch ? modelMatch[1].trim() : req.params.week.replace('-launch', '');

  const descMatch = html.match(/id="modelDescEl"[^>]*>([^<]+)<\/p>/);
  const modelDesc = descMatch ? descMatch[1].trim() : 'Advanced AI Model';

  res.json({ code, filename, providerName, modelName, modelDesc });
});

// ── GET /api/file-content ─────────────────────────────────────────────────
// Reads a markdown or notebook file and returns its content
app.get('/api/file-content', (req, res) => {
  const relPath = req.query.path;
  if (!relPath) return res.status(400).json({ error: 'Missing path query param' });

  // Handle case where path is just a relative output path string (like week-1/prompts/name.md)
  let absPath = path.resolve(__dirname, '..', relPath);

  // If the path already has output in it, resolve from root
  if (relPath.includes('output/')) {
    absPath = path.resolve(__dirname, '..', relPath);
  } else if (!absPath.includes(OUTPUT_DIR)) {
    // Otherwise assume it is relative to the output folder
    absPath = path.resolve(OUTPUT_DIR, relPath);
  }

  if (!fs.existsSync(absPath)) {
    return res.status(404).json({ error: 'File not found at ' + absPath });
  }

  const ext = path.extname(absPath).toLowerCase();
  const raw = fs.readFileSync(absPath, 'utf-8');

  if (ext === '.ipynb') {
    try {
      const nb = JSON.parse(raw);
      const cells = (nb.cells || []).map(cell => ({
        type: cell.cell_type,
        source: Array.isArray(cell.source) ? cell.source.join('') : (cell.source || ''),
        outputs: (cell.outputs || []).map(o => ({
          type: o.output_type,
          text: Array.isArray(o.text) ? o.text.join('') : (o.text || ''),
        })),
      }));
      return res.json({ fileType: 'notebook', cells, name: path.basename(absPath) });
    } catch {
      return res.status(500).json({ error: 'Could not parse notebook' });
    }
  }

  return res.json({ fileType: 'markdown', content: raw, name: path.basename(absPath) });
});

app.listen(PORT, () => {
  console.log(`\n🚀 Build Fast with AI — Dashboard API running at http://localhost:${PORT}`);
});
