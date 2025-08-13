const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
app.use(cors());

const dados2 = JSON.parse(fs.readFileSync(path.join(__dirname, 'dados2.json')));
const dados3 = JSON.parse(fs.readFileSync(path.join(__dirname, 'dados3.json')));

app.get('/api/dados2', (req, res) => {
    res.json(dados2);
});

app.get('/api/dados3', (req, res) => {
    res.json(dados3);
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
