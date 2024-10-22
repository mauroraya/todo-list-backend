const express = require('express');
const cors = require('cors');
require('dotenv').config();

const todoRouter = require('./Controllers/todoController.js');

const app  = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api", todoRouter);

app.listen(PORT, () => {
    console.log(`Servidor iniciado na porta ${PORT}`);
})