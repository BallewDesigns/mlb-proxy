const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const MLB_BASE = 'https://statsapi.mlb.com/api/v1';

// Allow requests from any origin (your GitHub Pages site)
app.use(cors());

// Health check
app.get('/', (req, res) => {
  res.json({ status: 'GameDay MLB proxy running' });
});

// Schedule endpoint
// Example: /schedule?teamId=116&season=2026&gameType=R&hydrate=broadcasts
app.get('/schedule', async (req, res) => {
  try {
    const params = new URLSearchParams(req.query);
    params.set('sportId', '1');
    const url = `${MLB_BASE}/schedule?${params}`;
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error('Schedule fetch error:', err);
    res.status(500).json({ error: 'Failed to fetch schedule' });
  }
});

// Live score / today endpoint
// Example: /today?teamId=116&date=2026-04-11
app.get('/today', async (req, res) => {
  try {
    const params = new URLSearchParams(req.query);
    params.set('sportId', '1');
    params.set('hydrate', 'linescore,broadcasts');
    const url = `${MLB_BASE}/schedule?${params}`;
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error('Today fetch error:', err);
    res.status(500).json({ error: 'Failed to fetch live scores' });
  }
});

app.listen(PORT, () => {
  console.log(`MLB proxy running on port ${PORT}`);
});
