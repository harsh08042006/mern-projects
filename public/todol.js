

let task=document.querySelector('.task');
let form=document.querySelector('form');

let submit=document.querySelector('.sbtn');

let listitem=document.querySelector('.list');

let editrow=null;
let editid=null;

let delbutn=document.querySelectorAll('.delbtn');
let editbutton=document.querySelectorAll('.editbtn')
delbutn.forEach((ele)=>{
   ele.addEventListener('click',async(e)=>{
    let data=ele.closest('.listt');
    let id=data.dataset.id;
    let val=await fetch(`/todo/${id}`,{method:'DELETE'});
    if(val.ok)data.remove();
})})
editbutton.forEach((ele)=>{
    ele.addEventListener('click',async()=>{
           editrow=ele.closest('.listt');
            editid=editrow.dataset.id;
            task.value=editrow.querySelector('span').textContent;
           task.focus();
           submit.textContent="Save";
           

})
})
form.addEventListener('submit',async(e)=>{
           if(!editid)return;
           e.preventDefault();
            let newval=task.value.trim();
            if(!newval)return;

           let req1= await fetch(`/todo/${editid}`,{method:'PATCH',headers:{'Content-type':'application/json'},body:JSON.stringify({title:newval})});
           if(req1.ok){
        
            editrow.querySelector('span').textContent=newval;
            editid=null;
            editrow=null;
            task.value='';
            submit.textContent='+Add task';
    }
})



