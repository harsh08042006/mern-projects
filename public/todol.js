let task=document.querySelector('.task');
let id=document.querySelector('._id');
let submit=document.querySelector('.sbtn');
let tasklist=document.querySelector('.task');
let listitem=document.querySelector('.list');



let delbutn=document.createElement('button');
let editbutton=document.createElement('button')

delbutn.textContent="Delete";
delbutn.className="del-btn";

task.append(delbutn);

// delbutn.addEventListener('click',(e)=>{
//     let curr=e.target.closest
// })