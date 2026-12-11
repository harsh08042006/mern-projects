

let task=document.querySelector('.task');


let submit=document.querySelector('.sbtn');

let listitem=document.querySelector('.list');



let delbutn=document.querySelectorAll('.delbtn');
let editbutton=document.querySelectorAll('.editbtn')
delbutn.forEach((ele)=>{
   ele.addEventListener('click',async(e)=>{
    let data=ele.closest('.listt');
    let id=data.dataset.id;
    let val=await fetch(`/todo/${id}`,{method:'DELETE'});
    if(val.ok)data.remove();
})})
// editbutton.forEach((ele)=>{
//     ele.addEventListener('click',async()=>{
//            let data=ele.closest('.taskl');
//            let id=data.dataset.id;
//            task.focus();
//            let newval=task.value;
//            let req1= await fetch(`/todo/${id}`,{method:'PATCH',headers:{Content-type':'application/json'},body:JSON.stringify({title:newval})});
//            if(req1.ok)data.querySelector('span').textContent=newval;
//     })
// })



