const input=document.getElementById('todo-input')
const addbtn=document.getElementById('add-btn')
const list=document.getElementById('todo-list')
const clearbtn=document.getElementById('clear-btn')

const saved=localStorage.getItem('todos')
const todos=saved? JSON.parse(saved):[];

function saveTodos(){
    localStorage.setItem('todos',JSON.stringify(todos));
}

function createTodoNode(todo,index){
  const li=document.createElement('li');
  const checkbox=document.createElement('input');
  checkbox.type='checkbox';
  checkbox.checked=!!todo.completed
  checkbox.addEventListener('change',()=>{
    todo.completed=checkbox.checked

   textSpan.style.textDecoration=todo.completed ?"line-through":"";

    saveTodos();
  })

  const textSpan=document.createElement('span');
  textSpan.textContent=todo.text;
  textSpan.style.margin="0 8px"

  if(todo.completed){
    textSpan.style.textDecoration="line-through"
  }

    textSpan.addEventListener('dblclick',()=>{
      const newText=prompt('edit todo',todo.text)
      if (newText!==null){
        todo.text=newText.trim();
        textSpan.textContent=todo.text;
        saveTodos();
        }
    })
      
    const delbtn=document.createElement('button');
      delbtn.textContent='delete'
      delbtn.addEventListener('click',()=>{
        todos.splice(index,1);
        render();
        saveTodos();
      })
    
    li.appendChild(checkbox);
    li.appendChild(textSpan);
    li.appendChild(delbtn);
    return li;
  }

function render(){
  list.innerHTML='';
  todos.forEach((todo,index) => {
    const node=createTodoNode(todo,index);
    list.appendChild(node);
  });
}

function addtodo(){
  const text=input.value.trim();
  if(!text){
    return;
  }
todos.push({text,completed:false})
input.value='';
render();
saveTodos();
}

function clearAll(){
  if (confirm('are you sure you want to clear the list?')){
    todos.length=0;
    render();
    saveTodos();
  }
}

addbtn.addEventListener('click',addtodo);
clearbtn.addEventListener('click',clearAll)
render();