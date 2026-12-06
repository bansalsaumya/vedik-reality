const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';
const SITE_HOST = 'vedikrealty.com';
const SITE_ORIGIN = `https://${SITE_HOST}`;
const INDEXNOW_KEY = process.env.INDEXNOW_KEY || '4fb60997bf5843d998a62034c9b59f95';
const KEY_LOCATION = `${SITE_ORIGIN}/${INDEXNOW_KEY}.txt`;
const COOLDOWN_MS = 5 * 60 * 1000; // 5 minutes per URL

const NON_CANONICAL_PATHS = new Set([
  '/properties/anandam-awaas-anandam-estate-dharuhera',
  '/investor-guide',
  '/blogs'
]);

const recentSubmissions = new Map();
const submissionLogs = [];

function addLog(entry) {
  submissionLogs.unshift({
    timestamp: new Date().toISOString(),
    ...entry
  });
  if (submissionLogs.length > 50) {
    submissionLogs.length = 50;
  }
}

/**
 * Filter, normalize, and deduplicate URLs so only valid canonical public URLs are submitted.
 */
export function filterCanonicalPublicUrls(urls = []) {
  const unique = new Set();

  for (const raw of urls) {
    if (!raw || typeof raw !== 'string') continue;

    let parsed;
    try {
      parsed = raw.startsWith('http') ? new URL(raw) : new URL(raw, SITE_ORIGIN);
    } catch {
      continue;
    }

    if (parsed.hostname !== SITE_HOST && parsed.hostname !== `www.${SITE_HOST}`) {
      continue;
    }

    const pathname = parsed.pathname === '/' ? '/' : parsed.pathname.replace(/\/+$/, '');

    if (
      pathname.startsWith('/admin') ||
      pathname.startsWith('/api') ||
      NON_CANONICAL_PATHS.has(pathname)
    ) {
      continue;
    }

    unique.add(`${SITE_ORIGIN}${pathname}`);
  }

  return Array.from(unique);
}

/**
 * Submit canonical public URLs to the official IndexNow API with cooldown deduplication.
 */
export async function submitToIndexNow(urls = [], { force = false, reason = 'update' } = {}) {
  try {
    const candidates = filterCanonicalPublicUrls(urls);
    if (candidates.length === 0) {
      return { ok: true, skipped: true, reason: 'no_valid_urls', submittedUrls: [] };
    }

    const now = Date.now();
    const urlList = force
      ? candidates
      : candidates.filter((u) => {
          const last = recentSubmissions.get(u);
          return !last || now - last >= COOLDOWN_MS;
        });

    if (urlList.length === 0) {
      addLog({ status: 'skipped_cooldown', reason, count: 0, urls: [] });
      return { ok: true, skipped: true, reason: 'cooldown', submittedUrls: [] };
    }

    const payload = {
      host: SITE_HOST,
      key: INDEXNOW_KEY,
      keyLocation: KEY_LOCATION,
      urlList
    };

    const res = await fetch(INDEXNOW_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload)
    });

    const responseText = await res.text().catch(() => '');
    const ok = res.status === 200 || res.status === 202;

    if (ok) {
      for (const u of urlList) {
        recentSubmissions.set(u, now);
      }
      console.log(`✅ IndexNow (${reason}): HTTP ${res.status} for ${urlList.length} URL(s)`);
    } else {
      console.error(`❌ IndexNow (${reason}): HTTP ${res.status} - ${responseText}`);
    }

    const result = {
      ok,
      status: res.status,
      reason,
      submittedUrls: urlList,
      responseText: responseText || undefined
    };

    addLog({
      status: ok ? 'success' : 'error',
      httpStatus: res.status,
      reason,
      count: urlList.length,
      urls: urlList,
      responseText: responseText || undefined
    });

    return result;
  } catch (error) {
    console.error('❌ IndexNow submission error:', error.message);
    addLog({
      status: 'error',
      reason,
      error: error.message,
      urls
    });
    return { ok: false, error: error.message, submittedUrls: [] };
  }
}

export function getIndexNowLogs() {
  return submissionLogs;
}
