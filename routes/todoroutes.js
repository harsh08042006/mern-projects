
const express=require('express');
const route=express.Router();
const mongoose=require('mongoose')
const struct=require('../models/todomodel.js')
main().catch(err=>{
    console.log(err)
})
async function main() {
    await mongoose.connect('mongodb://localhost:27017/todo')
    console.log("data base accessed succesfully");
}

route.get('/', async(req,res)=>{
    let data= await struct.todo.find();
    res.render('todo.ejs',{data});
    
})
route.post('/todo1',async(req,res)=>{
const data=  req.body;
    const task=new struct.todo({title:data.tasks,completed:false})
    await task.save();
    console.log(data);
    
    res.redirect('/todo/');
})



module.exports=route;