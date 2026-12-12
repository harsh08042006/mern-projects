const fs=require('fs');
const path=require('path');
const express=require('express')
const app=express();
const todor=require('./routes/todoroutes')
const model=require('./models/todomodel');
const mongoose = require('mongoose');
const port=3000;
app.set('view engine','ejs');
app.use(express.urlencoded({ extended: true })); // Parses HTML form inputs into req.body
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public'))); // Serves CSS/JS from public folder
app.use('/todo',todor);

app.get('/', (req, res) => res.redirect('/todo/'));









app.listen(port,()=>{
    console.log("Server is listening")
})