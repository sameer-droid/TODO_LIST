import { useContext, useState } from "react"
import todoReducerContext from "../../context/todoReducerContext";

function AddTodo(){
    const [input , setinput] = useState('');
    const {dispatch} = useContext(todoReducerContext)

    return (
    <div>
       <input type="text" 
       value={input}
       placeholder="add your next todo"
       onChange={e=> setinput(e.target.value)}
       />
       <button onClick={()=>{
        dispatch({type : "add_todo" , payload : {todotext :input} })
        setinput('');
       }}> ADD</button>

    </div>
    )
}
export default AddTodo