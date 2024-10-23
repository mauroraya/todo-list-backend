const express = require('express');
const cors = require('cors');
require('dotenv').config();

const todoRouter = require('./Controllers/todoController.js');
const authRouter = require('./Controllers/authController.js');

const app  = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api", todoRouter);
app.use("/api", authRouter);

app.listen(PORT, () => {
    console.log(`Servidor iniciado na porta ${PORT}`);
})