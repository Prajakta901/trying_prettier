const app = require('./app');

const host = '0.0.0.0';
const port = 3000;
app.listen(port, host, () => {
    console.log(`Server listening on port ${port}`);
});
