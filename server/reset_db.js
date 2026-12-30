import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import path from 'path';
import { fileURLToPath } from 'url';
import { FALLBACK_PROPERTIES, FALLBACK_PROJECTS, FALLBACK_LOCATIONS } from '../src/data/fallbackData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function reset() {
  const dbPath = path.join(__dirname, '../vedik_reality.db');
  console.log('Connecting to database at:', dbPath);

  const db = await open({
    filename: dbPath,
    driver: sqlite3.Database
  });

  await db.run(`DELETE FROM projects;`);
  await db.run(`DELETE FROM properties;`);
  await db.run(`DELETE FROM locations;`);

  for (const pr of FALLBACK_PROJECTS) {
    await db.run(
      `INSERT INTO projects (slug, name, location, type, price_range, status, is_featured, description, amenities, images, rera_number)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        pr.slug,
        pr.name,
        pr.location,
        pr.type,
        pr.price_range,
        pr.status,
        pr.is_featured ?? 1,
        pr.description,
        JSON.stringify(pr.amenities || []),
        JSON.stringify(pr.images || []),
        pr.rera_number || ''
      ]
    );
  }

  for (const p of FALLBACK_PROPERTIES) {
    await db.run(
      `INSERT INTO properties (
        slug, title, type, category, price, price_numeric, location, address, bhk, area, status,
        is_featured, description, amenities, images, video_url, rera_number, builder_name, meta_title, meta_description
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        p.slug,
        p.title,
        p.type,
        p.category,
        p.price,
        p.price_numeric || 0,
        p.location,
        p.address || '',
        p.bhk || '',
        p.area,
        p.status,
        p.is_featured ?? 1,
        p.description,
        JSON.stringify(p.amenities || []),
        JSON.stringify(p.images || []),
        p.video_url || '',
        p.rera_number || '',
        p.builder_name || '',
        p.meta_title || '',
        p.meta_description || ''
      ]
    );
  }

  for (const loc of FALLBACK_LOCATIONS) {
    await db.run(
      `INSERT INTO locations (name, slug, property_count, image, description) VALUES (?, ?, ?, ?, ?)`,
      [loc.name, loc.slug, 0, loc.image, loc.description]
    );
  }

  console.log('✅ Authoritative 28 Dec 2026 inventory seeded into database!');
  await db.close();
}

reset();
