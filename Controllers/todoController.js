//tyty https://dev.to/ibukunfolay/build-a-nodejs-server-using-firebasefirestore-crud-2725 :D

const express = require('express');
const firebase = require('../db/firebase.js'); 
const Todo = require('../Models/todoModel.js');
const {
  getFirestore,
  collection,
  doc,
  addDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
} = require('firebase/firestore');
const db = getFirestore(firebase);

const todoRouter = express.Router();

todoRouter.post("/todos", async (req, res) => {
    try {
        const data = req.body;

        if (!data.titulo || typeof data.estaConcluido !== 'boolean' || !data.userId) {
            return res.status(400).json({ success: false, message: "Dados inválidos" });
        }

        const docRef = await addDoc(collection(db, "todos"), data);

        res.status(200).json({ success: true, message: "Tarefa adicionada com sucesso", id: docRef.id });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

todoRouter.get("/todos", async (req, res) => {
    try {
        const userId = req.query.userId;
        if (!userId) {
            return res.status(400).json({ success: false, message: "ID do usuario é obrigatório." });
        }

        const todosSnapshot = await getDocs(collection(db, "todos"));
        const todosArray = [];

        if (todosSnapshot.empty) {
            return res.status(400).json({ success: false, message: "Não há tarefas." });
        }

        todosSnapshot.forEach((doc) => {
            const novoTodo = new Todo(
                doc.id,
                doc.data().titulo,
                doc.data().estaConcluido
            );
            todosArray.push(novoTodo);
        });

        res.status(200).json({ success: true, todosArray });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});


todoRouter.put("/todos/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const data = req.body;

        const todoRef = doc(db, "todos", id);
        
        await updateDoc(todoRef, data);

        res.status(200).json({ success: true, message: "Tarefa alterada com sucesso" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

todoRouter.delete("/todos/:id", async (req, res) => {
    try {
        const id = req.params.id;

        await deleteDoc(doc(db, "todos", id));

        res.status(200).json({ success: true, message: "Tarefa deletada com sucesso" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = todoRouter;