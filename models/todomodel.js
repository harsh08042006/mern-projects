const mongoose=require('mongoose');
const todoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 100
    },

   

    completed: {
      type: Boolean,
      default: false
    },
 },
  {
    timestamps: true
  }
);
const todo=mongoose.model('todo',todoSchema);
module.exports={todo};