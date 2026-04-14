import { useContext } from "react";
import Todo from "../Todo/Todo";
import TodoContext from "../../context/TodoContext";
import todoReducerContext from "../../context/todoReducerContext";

function TodoList(){
     const {list} = useContext(TodoContext);
     const {dispatch} = useContext(todoReducerContext);
     function onFinished (isfinished,todo){
         dispatch({type : "finish_todo", payload : {isfinished , todo}})
    }

    function onDelete (todo){
                dispatch({type:"delete_todo" ,payload : { todo} })
    }

    function onEdit (todo , edittext){
       dispatch({type:"edit_todo" , payload : {todo:todo ,todotext:edittext }})
    }
        
                return (
                    <div>
                    {list.length >0 && list.map ((todo)=> <Todo
                    key={todo.id}
                     id={todo.id}
                     isfinished={todo.finished}
                     tododata={todo.tododata}
                     changeFinished = {(isfinished)=>onFinished(isfinished,todo)}
                     onDelete = {()=>onDelete(todo)}
                     
                        
                     
                     onEdit = {(edittext)=>onEdit(todo,edittext)}
                    

                     /> )}

        </div>
  );


}
export default TodoList