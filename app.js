const express = require('express');
const app = express();

app.get('/', (req, res) => {
  let msg = 'iurhtguher';
  res.send(msg);
});

module.exports = app;
