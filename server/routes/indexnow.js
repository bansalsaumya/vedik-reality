import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { authenticateAdmin } from '../middleware/auth.js';
import { submitToIndexNow, getIndexNowLogs } from '../utils/indexnow.js';

const router = express.Router();
const __filename = import.meta?.url ? fileURLToPath(import.meta.url) : process.cwd();
const __dirname = import.meta?.url ? path.dirname(__filename) : process.cwd();

// Admin: Get recent IndexNow submission logs
router.get('/status', authenticateAdmin, (req, res) => {
  res.json({ logs: getIndexNowLogs() });
});

// Admin: Submit custom URLs or all canonical sitemap URLs
router.post('/submit', authenticateAdmin, async (req, res) => {
  try {
    let { urls, force = false } = req.body || {};

    if (!Array.isArray(urls) || urls.length === 0) {
      const sitemapPath = path.join(__dirname, '../../public/sitemap.xml');
      const xml = fs.readFileSync(sitemapPath, 'utf8');
      urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
    }

    const result = await submitToIndexNow(urls, { force, reason: 'manual_admin' });
    res.status(result.ok ? 200 : 502).json(result);
  } catch (error) {
    console.error('IndexNow route error:', error);
    res.status(500).json({ error: 'Failed to submit to IndexNow' });
  }
});

export default router;
