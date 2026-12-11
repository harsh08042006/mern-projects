
let task=document.querySelector('.task');
let id=document.querySelector('._id');

let submit=document.querySelector('.sbtn');
let tasklist=document.querySelector('.task');
let listitem=document.querySelector('.list');



let delbutn=document.querySelectorAll('.delbtn');
let editbutton=document.querySelector('.editbtn')
delbutn.forEach((ele)=>{
   ele.addEventListener('click',async(e)=>{
    let data=ele.closest('.listt');
    let id=data.dataset.id;
    let val=await fetch(`/todo/${id}`,{method:'DELETE'});
    if(val.ok)data.remove();
})})



