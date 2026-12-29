const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Works on my machine. \n okok thanks ');
});

module.exports = app;
