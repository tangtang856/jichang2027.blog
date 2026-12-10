const key = process.env.INDEXNOW_KEY?.trim();
const host = process.env.INDEXNOW_HOST?.trim() || 'jichang2027.blog';

if (!key) {
  console.error('Missing INDEXNOW_KEY environment variable.');
  process.exit(1);
}

const urlList = (process.env.INDEXNOW_URLS || `https://${host}/,https://${host}/topics/,https://${host}/brands/,https://${host}/compare/`)
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

const payload = {
  host,
  key,
  keyLocation: `https://${host}/${key}.txt`,
  urlList,
};

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

console.log(`IndexNow response: ${res.status} ${res.statusText}`);
if (!res.ok) process.exit(1);
