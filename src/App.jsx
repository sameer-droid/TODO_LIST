
import { useReducer} from 'react';
import AddTodo from './components/AddTodo/AddTodo'
import TodoContext from "./context/TodoContext"
import TodoList from './components/TodoList/TodoList'
import todoReducer from './reducers/todoReducers';
import TodoReducerContext from './context/todoReducerContext';

function App() {
  /* const [list, setList] = useState([{id:1, tododata : "todo1" , finished: true },
                 {id:2, tododata : "todo2" , finished  : false}
                ]);
*/
const [list,dispatch] = useReducer(todoReducer,[]);
  return (
    <TodoContext.Provider value={{list}} >
      <TodoReducerContext.Provider value ={{dispatch}}>
        <AddTodo />
        <TodoList/>
      </TodoReducerContext.Provider>
    </TodoContext.Provider>
  )
}


export default App
