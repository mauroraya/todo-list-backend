const express = require('express');
const cors = require('cors');
require('dotenv').config();

const todoRouter = require('./Controllers/todoController.js');

const app  = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
// const corsOptions = {
//     origin: 'http:/localhost:4200',
//     methods: ['GET', 'POST', 'PUT', 'DELETE'],
//     allowedHeaders: ['Content-Type'],
// };
// app.use(cors(corsOptions));
app.use(express.json());

app.use("/api", todoRouter);
app.use("/api", authRouter);

app.listen(PORT, () => {
    console.log(`Servidor iniciado na porta ${PORT}`);
})