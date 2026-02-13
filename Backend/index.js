require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Todo = require("./todoSchema.js");

const app = express();
const Mongo_URL = process.env.Mongo_URL;

app.use(cors());
app.use(express.json());

const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

app.post("/todos", async (req, res) => {
  try {
    const newTodo = new Todo({
      text: req.body.text,
    });

    const savedTodo = await newTodo.save();
    res.json(savedTodo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/todos", async (req, res) => {
  try {
    const todos = await Todo.find();
    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/todos/:id", async (req, res) => {
  try {
    await Todo.findByIdAndDelete(req.params.id);
    res.json({ message: "Todo deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

mongoose.connect(Mongo_URL)
  .then(()=> {
    console.log("MongoDB connected");
    app.listen("3000",()=>{
    console.log("server is running on port 3000");

     });
  })
  .catch((err) => {
    console.log("MongoDB error:", err.message);
  })



