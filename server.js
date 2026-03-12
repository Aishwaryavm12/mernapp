const express = require('express');
const app = express();
const dotenv = require('dotenv').config();
const connectDb = require('./config/connectionDb');

connectDb();
app.use('/', require('./routes/recipe'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server adress http://localhost:${PORT}`);
});