import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import Todo from './todo.mjs';

const app = express();
const PORT = 5500;

// const mongoUrl = 'url на атлас'
const mongoUrl = 'mongodb+srv://lenalitvinen4ik_db_user:caztWOuzrWMoNAOs@cluster0.vtkrs8m.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0'
// const mongoUrl = 'mongodb://localhost:27017/mydatabase'

mongoose.connect(mongoUrl,  { useNewUrlParser: true, useUnifiedTopology: true });
mongoose.connection.on('open', () => {
    console.log('Mongo DB is connected');
});
mongoose.connection.on('error', (err) => {
    console.log('Mongo DB is failed to connect', err);
});

//app.use тоді app.get не потрібно
app.use(express.json()); // для читання JSON у body
app.use(express.static('client'));//віддає index.html
app.use(cors());
// CRUD
//Read
// app.get('./todo-list', (req, res) => {
//     return Todo.find()
//       .then(data => {
//         res.send(data);
//       });
// })
app.get("/todo-list", async (req, res) => {
    try {
      const todos = await Todo.find();
      res.json(todos);
    } catch (err) {
      res.status(500).send({ error: "DB read error" });
    }
  });

//Create 
// app.post('todo', (req, res) => {
//     const { text, isDone } = req.body;
//     console.log('new todo:', text, isDone);
    
//     const todo = new Todo({
//         text,
//         isDone
//     });
//     return todo.save()
//       .then(newTodo => {
//           console.log('new todo is created', newTodo);
//         })
//         .catch(() => {
//           console.log('new todo is failed to created');

//       })
// })

// UPDATE (зміна задачі)
app.put("/todo/:id", async (req, res) => {
    try {
      const updatedTodo = await Todo.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );
      res.json(updatedTodo);
    } catch (err) {
      res.status(400).send({ error: "DB update error" });
    }
  });
  
  // DELETE (видалення задачі)
  app.delete("/todo/:id", async (req, res) => {
    try {
      await Todo.findByIdAndDelete(req.params.id);
      res.status(204).end();
    } catch (err) {
      res.status(400).send({ error: "DB delete error" });
    }
  });
  

// app.post("/todo", async (req, res) => {
//     try {
//       const { text, isDone } = req.body;
//       const newTodo = new Todo({ text, isDone });
//       await newTodo.save();
//       res.status(201).json(newTodo);
//     } catch (err) {
//       res.status(400).send({ error: "DB create error" });
//     }
//   });

app.listen(PORT, () => {
    console.log(` Server started on http://localhost:${PORT}`);
})