import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import csv from 'csv-parser';
import dotenv from 'dotenv';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = path.resolve(__dirname, '../../output');
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/buildfastwithai';

// Determine the schema for MongoDB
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

const Content = mongoose.model('Content', ContentSchema);

async function migrate() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    // We removed deleteMany to preserve `posted` status on upsert

    if (!fs.existsSync(OUTPUT_DIR)) {
      console.log('No output directory found. Nothing to migrate.');
      process.exit(0);
    }

    const weeks = fs.readdirSync(OUTPUT_DIR, { withFileTypes: true })
      .filter(d => d.isDirectory())
      .map(d => d.name);

    let totalImported = 0;

    for (const week of weeks) {
      const csvPath = path.join(OUTPUT_DIR, week, `${week}-content.csv`);
      if (fs.existsSync(csvPath)) {
        console.log(`Processing ${csvPath}...`);

        await new Promise((resolve, reject) => {
          const results = [];
          fs.createReadStream(csvPath)
            .pipe(csv())
            .on('data', (data) => {
              // Normalize data
              const videoGen = data.video_generation === 'true' || data.video_generation === 'TRUE' || data.video_generation === '1';
              results.push({
                week: data.week || week,
                type: data.type || 'snippet',
                title: data.title || '',
                filename: data.filename || '',
                filepath: data.filepath || '',
                image_html_path: data.image_html_path || '',
                image_html_path_v2: data.image_html_path_v2 || '',
                date: data.date || new Date().toISOString().split('T')[0],
                video_generation: videoGen,
                prompt: data.prompt || '',
                test_case: data.test_case || '',
              });
            })
            .on('end', async () => {
              if (results.length > 0) {
                // Upsert to preserve `posted` status
                for (const r of results) {
                  await Content.updateOne(
                    { filepath: r.filepath },
                    { $set: r },
                    { upsert: true }
                  );
                }
                totalImported += results.length;
              }
              resolve();
            })
            .on('error', reject);
        });
      }
    }

    console.log(`\nMigration complete! Imported ${totalImported} rows to MongoDB.`);
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

migrate();
