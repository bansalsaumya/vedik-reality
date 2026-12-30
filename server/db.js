import { createClient } from '@libsql/client/web';
import bcrypt from 'bcryptjs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  FALLBACK_PROPERTIES,
  FALLBACK_PROJECTS,
  FALLBACK_LOCATIONS,
  FALLBACK_SERVICES,
  FALLBACK_TESTIMONIALS
} from '../src/data/fallbackData.js';

const __filename = import.meta?.url ? fileURLToPath(import.meta.url) : process.cwd();
const __dirname = import.meta?.url ? path.dirname(__filename) : process.cwd();

let dbInstance = null;

function createLibsqlAdapter(client) {
  return {
    async exec(sql) {
      await client.executeMultiple(sql);
    },
    async get(sql, params = []) {
      const res = await client.execute({ sql, args: params });
      return res.rows[0] ? { ...res.rows[0] } : undefined;
    },
    async all(sql, params = []) {
      const res = await client.execute({ sql, args: params });
      return res.rows.map((r) => ({ ...r }));
    },
    async run(sql, params = []) {
      const res = await client.execute({ sql, args: params });
      return {
        lastID: res.lastInsertRowid !== undefined ? Number(res.lastInsertRowid) : 0,
        changes: res.rowsAffected ?? 0
      };
    }
  };
}

export async function getDb() {
  if (dbInstance) return dbInstance;

  const tursoUrl = process.env.TURSO_DATABASE_URL;
  const tursoToken = process.env.TURSO_AUTH_TOKEN;

  if (tursoUrl && tursoToken) {
    const client = createClient({ url: tursoUrl, authToken: tursoToken });
    const adapter = createLibsqlAdapter(client);
    await initDb(adapter);
    dbInstance = adapter;
    return dbInstance;
  }

  if (process.env.VERCEL || process.env.NETLIFY || process.env.NODE_ENV === 'production') {
    throw new Error(
      'Persistent database configuration missing in production: TURSO_DATABASE_URL and TURSO_AUTH_TOKEN must be set.'
    );
  }

  const { default: sqlite3 } = await import('sqlite3');
  const { open } = await import('sqlite');
  const dbPath = path.join(__dirname, '../vedik_reality.db');
  const localDb = await open({
    filename: dbPath,
    driver: sqlite3.Database
  });

  await initDb(localDb);
  dbInstance = localDb;
  return dbInstance;
}

async function initDb(db) {
  // Create Tables
  await db.exec(`
    CREATE TABLE IF NOT EXISTS admin_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      name TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS properties (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      type TEXT NOT NULL, -- Residential, Commercial, Villa, Apartment, Plot
      category TEXT NOT NULL, -- Sale, Rent, Upcoming
      price TEXT NOT NULL,
      price_numeric REAL,
      location TEXT NOT NULL,
      address TEXT,
      bhk TEXT,
      area TEXT NOT NULL,
      status TEXT NOT NULL, -- Available, Sold Out, Under Construction
      is_featured INTEGER DEFAULT 0,
      description TEXT NOT NULL,
      amenities TEXT, -- JSON array string
      images TEXT NOT NULL, -- JSON array string
      video_url TEXT,
      rera_number TEXT,
      builder_name TEXT,
      meta_title TEXT,
      meta_description TEXT,
      views INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      location TEXT NOT NULL,
      type TEXT NOT NULL,
      price_range TEXT NOT NULL,
      status TEXT NOT NULL, -- New Launch, Under Construction, Ready to Move
      is_featured INTEGER DEFAULT 0,
      description TEXT NOT NULL,
      amenities TEXT,
      images TEXT NOT NULL,
      rera_number TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS locations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT UNIQUE NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      property_count INTEGER DEFAULT 0,
      image TEXT NOT NULL,
      description TEXT,
      is_popular INTEGER DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS leads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT,
      property_title TEXT,
      property_id INTEGER,
      message TEXT,
      source TEXT DEFAULT 'Website', -- Website, Hero Search, Property Detail, Contact Page, WhatsApp
      status TEXT DEFAULT 'NEW', -- NEW, CONTACTED, INTERESTED, FOLLOW-UP, CONVERTED, NOT INTERESTED
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      icon TEXT NOT NULL,
      is_active INTEGER DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS testimonials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      client_name TEXT NOT NULL,
      location TEXT NOT NULL,
      property_purchased TEXT,
      content TEXT NOT NULL,
      rating INTEGER DEFAULT 5,
      is_published INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS analytics_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      event_type TEXT NOT NULL, -- page_view, property_view, whatsapp_click, call_click, lead_submit
      target_id TEXT,
      metadata TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Seed Admin only if ADMIN_BOOTSTRAP_PASSWORD is explicitly set in environment
  const bootstrapPass = process.env.ADMIN_BOOTSTRAP_PASSWORD;
  if (bootstrapPass) {
    const defaultAdmins = ['Vedikrealty@gmail.com', 'admin@vedikreality.com'];
    for (const adminEmail of defaultAdmins) {
      const existingAdmin = await db.get(`SELECT * FROM admin_users WHERE LOWER(email) = LOWER(?)`, [adminEmail]);
      if (!existingAdmin) {
        const hashedPassword = await bcrypt.hash(bootstrapPass, 10);
        await db.run(
          `INSERT INTO admin_users (email, password, name) VALUES (?, ?, ?)`,
          [adminEmail.toLowerCase(), hashedPassword, 'Vedik Realty Administrator']
        );
      }
    }
  }

  // Seed Default Settings if empty
  const settingsCount = await db.get(`SELECT COUNT(*) as count FROM settings`);
  if (settingsCount.count === 0) {
    const defaultSettings = [
      ['business_name', 'Vedik Realty'],
      ['owners', 'Deepak Lamba, Manish'],
      ['tagline', 'Residential Plots & Land Consultancy in Dharuhera'],
      ['phone', '+91 90538 48222'],
      ['alt_phone', '+91 97282 95353'],
      ['whatsapp', '919053848222'],
      ['email', 'Vedikrealty@gmail.com'],
      ['website', 'https://vedikrealty.com/'],
      ['address', 'SCO-02, First Floor, Anandam Awaas, Sector 19, Dharuhera, Haryana – 123106'],
      ['working_hours', 'Mon - Sat: 9:30 AM - 7:00 PM'],
      ['google_map_embed', 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14068.329810577785!2d76.7972!3d28.2045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d359670000001%3A0x10b7eeec932e6005!2sSector%2019%2C%20Dharuhera%2C%20Haryana%20123106!5e0!3m2!1sen!2sin!4v1700000000000'],
      ['facebook', 'https://www.facebook.com/profile.php?id=61594850518441'],
      ['instagram', 'https://www.instagram.com/vedik_realty/'],
      ['youtube', 'https://youtube.com/@vedikreality'],
      ['meta_default_title', 'Residential Plots for Sale in Dharuhera | Vedik Realty'],
      ['meta_default_description', 'Explore residential plots for sale in Dharuhera (Sector 3, 19 & 24) and Ekta Enclave in Bhiwadi with Vedik Realty.']
    ];

    for (const [key, val] of defaultSettings) {
      await db.run(`INSERT INTO settings (key, value) VALUES (?, ?)`, [key, val]);
    }
  }

  // Seed Locations if empty
  const locCount = await db.get(`SELECT COUNT(*) as count FROM locations`);
  if (locCount.count === 0) {
    for (const loc of FALLBACK_LOCATIONS) {
      await db.run(
        `INSERT INTO locations (name, slug, property_count, image, description) VALUES (?, ?, ?, ?, ?)`,
        [loc.name, loc.slug, 0, loc.image, loc.description]
      );
    }
  }

  // Seed Properties if empty
  const propCount = await db.get(`SELECT COUNT(*) as count FROM properties`);
  if (propCount.count === 0) {
    for (const p of FALLBACK_PROPERTIES) {
      await db.run(
        `INSERT INTO properties (
          slug, title, type, category, price, price_numeric, location, address, bhk, area, status,
          is_featured, description, amenities, images, video_url, rera_number, builder_name, meta_title, meta_description, views
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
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
          p.is_featured ?? 0,
          p.description,
          JSON.stringify(p.amenities || []),
          JSON.stringify(p.images || []),
          p.video_url || '',
          p.rera_number || '',
          p.builder_name || '',
          p.meta_title || '',
          p.meta_description || '',
          p.views || 0
        ]
      );
    }
  }

  // Seed Projects if empty (uses authoritative FALLBACK_PROJECTS)
  const projCount = await db.get(`SELECT COUNT(*) as count FROM projects`);
  if (projCount.count === 0) {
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
  }

  // Seed Services if empty (residential plots & land only)
  const servCount = await db.get(`SELECT COUNT(*) as count FROM services`);
  if (servCount.count === 0) {
    for (const s of FALLBACK_SERVICES) {
      await db.run(
        `INSERT INTO services (title, description, icon, is_active) VALUES (?, ?, ?, ?)`,
        [s.title, s.description, s.icon || 'MapPin', 1]
      );
    }
  }

  // Seed Testimonials if empty
  const testCount = await db.get(`SELECT COUNT(*) as count FROM testimonials`);
  if (testCount.count === 0) {
    for (const t of FALLBACK_TESTIMONIALS) {
      await db.run(
        `INSERT INTO testimonials (client_name, location, property_purchased, content, rating, is_published) VALUES (?, ?, ?, ?, ?, ?)`,
        [t.client_name, t.location, t.property_purchased, t.content, t.rating || 5, 1]
      );
    }
  }

  // Sample lead seeding removed (real leads only)

  console.log('✅ SQLite Database Initialized and Seeded Successfully!');
}
