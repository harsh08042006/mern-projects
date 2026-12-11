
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
route.delete('/:id', async (req, res) => {
  try {
    const deleted = await struct.todo.findByIdAndDelete(req.params.id);
    if (!deleted) return res.sendStatus(404);
    res.sendStatus(200);
  } catch (err) {
    console.error(err);
    res.sendStatus(400);
  }
});
// route.patch('/:id', async(req,res)=>{
//   try{    
//   let update= await struct.todo.findByIdAndUpdate(req.params.id,{title:title1});
//       if(!update) return res.sendStatus(404);
//       res.sendStatus(202);}
//     catch(err){
//      console.error(err);
//      res.send(400);
//     }

// })



module.exports=route;