const store={
    todos:[
        {title:"Task A",id:"1",completed:true},
        {title:"Task B",id:"2",completed:false},
        {title:"Task C",id:"3",completed:false},
    ]
}
const storehandler={
    set(target,property,value){
        target[property]=value;
        if(property==="todos"){
            window.dispatchEvent(new Event("todoschange"))
        }
        localStorage.setItem("store",JSON.stringify(store))
        return true;
        }  
}
function addtodo(newtodo){
    storeproxy.todos=[...storeproxy.todos,newtodo];
}
function deletetodo(id){
    storeproxy.todos=storeproxy.todos.filter((todo)=>{
        if(todo.id===id){
            return false;
        }else{
            return true;
        }
    })
}
function tooglecompleted(id,completed){
    storeproxy.todos=storeproxy.todos.map((todo)=>{
        if(todo.id==id){
            return {...todo,completed:completed}
        }else{
            return todo;
        }
    })
}


const storeproxy=new Proxy(store,storehandler);


export {addtodo,deletetodo,tooglecompleted}
export default storeproxy;