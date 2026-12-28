const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3000;

/* ---------- Static files ---------- */
app.use(express.static(path.join(__dirname, 'public')));

/* ---------- API: config.json ---------- */
app.get('/api/config', (req, res) => {
  try {
    const raw = fs.readFileSync(path.join(__dirname, 'config.json'), 'utf-8');
    res.json(JSON.parse(raw));
  } catch (err) {
    console.error('Failed to read config.json:', err);
    res.status(500).json({ error: 'Failed to load config' });
  }
});

/* ---------- Home ---------- */
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

/* ---------- 404 (catch-all) ---------- */
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
});

/* ---------- 505 (server error handler) ---------- */
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(505).sendFile(path.join(__dirname, 'public', '505.html'));
});

app.listen(PORT, () => {
  console.log(`BSAAE 1B Reviewer running at http://localhost:${PORT}`);
});