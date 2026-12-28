const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use('/shared', express.static(path.join(__dirname, 'shared')));
app.use('/reviewer', express.static(path.join(__dirname, 'reviewer')));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(__dirname));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/lecture', (req, res) => {
  res.sendFile(path.join(__dirname, 'reviewer', 'lecture.html'));
});

app.listen(PORT, () => {
  console.log(`BSAAE 1B Reviewer running at http://localhost:${PORT}`);
});