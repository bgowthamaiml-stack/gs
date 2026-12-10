const express = require('express');
const path = require('path');
const cors = require('cors');
require('dotenv').config();
const apiRoutes = require('./routes/api');
const { verifyConnection } = require('./config/database');

const app = express();
app.use(cors({ origin: ['http://localhost:5173', 'http://127.0.0.1:5173', 'http://127.0.0.1:4000'] }));
app.use(express.json());

app.use('/api', apiRoutes);

// Serve built React frontend from ../dist
const distPath = path.join(__dirname, '..', 'dist');
app.use(express.static(distPath));
app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, '127.0.0.1', async () => {
  console.log(`GramSeva MySQL Backend running on http://127.0.0.1:${PORT}/api`);
  await verifyConnection();
});
