const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// serve static frontend
app.use(express.static(path.join(__dirname, '/')));

// example API endpoint (future eye tracker data)
app.post('/api/gaze', express.json(), (req, res) => {
    console.log('Gaze coordinates received:', req.body);
    res.json({status: 'ok'});
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
