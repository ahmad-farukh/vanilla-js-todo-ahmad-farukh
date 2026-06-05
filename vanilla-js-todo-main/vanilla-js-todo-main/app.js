import render from "./render.js";
import store ,{addtodo,deletetodo,tooglecompleted} from "./store.js";

window.addEventListener("todoschange",()=>{
    render();
})

const form=document.querySelector(".form");

form.addEventListener("submit",(e)=>{
    e.preventDefault();
    const input=document.querySelector(".todo-title-input")
    const newtodo={
        id:crypto.randomUUID(),
        title:input.value,
        completed:false,
    }
    addtodo(newtodo);
    input.value=""
})

const todos=document.querySelector(".todos")
todos.addEventListener("click",(e)=>{
    const target=e.target;
    if(target.classList.contains("delete-todo-button")){
        const id = target.closest(".todo").dataset.id;
        deletetodo(id);
    }
})


todos.addEventListener("change",(e)=>{
    const target=e.target;
    
    if(target.classList.contains("todo-checkbox")){
        const id=target.closest(".todo").dataset.id
        const completed=target.checked;
        tooglecompleted(id,completed);
    }
})

const storeFromLocalStorage = JSON.parse(localStorage.getItem("store"));
if (storeFromLocalStorage?.todos.length > 0) {
  store.todos = storeFromLocalStorage.todos;
} else {
  localStorage.setItem("store", JSON.stringify(store));
  render();
}


