const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

/* ---------- API: config ---------- */
app.get('/api/config', (req, res) => {
  try {
    const raw = fs.readFileSync(path.join(__dirname, 'config.json'), 'utf-8');
    res.json(JSON.parse(raw));
  } catch (err) {
    res.status(500).json({ error: 'Failed to load config' });
  }
});

/* ---------- Home ---------- */
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

/* ---------- Subject pointers page ---------- */
app.get('/subject/:name', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'subject.html'));
});

/* ---------- 404 ---------- */
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
});

/* ---------- 505 ---------- */
app.use((err, req, res, next) => {
  res.status(505).sendFile(path.join(__dirname, 'public', '505.html'));
});

app.listen(PORT, () => {
  console.log(`BSAAE 1B Reviewer running at http://localhost:${PORT}`);
});