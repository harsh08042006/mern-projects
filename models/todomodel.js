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

    description: {
      type: String,
      trim: true,
      maxlength: 500,
      default: ""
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