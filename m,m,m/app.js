// app.js
const express = require('express');
const { parseNums, mean, median, mode } = require('./stats');

const app = express();

function handleStats(req, res, operationFn, operationName) {
  try {
    const nums = parseNums(req.query.nums);
    const value = operationFn(nums);
    res.json({ response: { operation: operationName, value } });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

app.get('/mean', (req, res) => {
  handleStats(req, res, mean, 'mean');
});

app.get('/median', (req, res) => {
  handleStats(req, res, median, 'median');
});

app.get('/mode', (req, res) => {
  handleStats(req, res, mode, 'mode');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
