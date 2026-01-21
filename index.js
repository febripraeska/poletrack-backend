const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// TEST ENDPOINT
app.get('/poles', (req, res) => {
  res.json([]);
});

// PENTING: PORT UNTUK RAILWAY
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('POLETRACK backend running on port ' + PORT);
});
