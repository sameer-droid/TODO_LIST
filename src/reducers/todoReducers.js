function todoReducer(state , action){
               if(action.type == 'add_todo'){
                  let todo = action.payload.todotext ;
                  return [
                    ...state, {id: state.length+1,tododata : todo,finished :false}
                  ]
               }
               else if (action.type == 'edit_todo'){
                    let todo = action.payload.todo;
                    let todotext = action.payload.todotext;
                     const updatedlist = state.map(t=>{  
                            if(t.id == todo.id){
                                todo.tododata= todotext;
                            }
                            return t;
                      } );
                     return updatedlist;

               }
               else if (action.type == "delete_todo" ){
                let todo = action .payload.todo; 
                      const updatedlist = state.filter(t=>t.id != todo.id);
                      return updatedlist
                      } 
                else if (action.type == "finish_todo"){
                    let todo = action.payload.todo;
                    let isfinished = action.payload.isfinished;
                    const updatedlist = state.map( t=>{
                        if(t.id == todo.id){
                            todo.finished = isfinished;
                        }
                        return t;
                    });
                    return updatedlist;
                }      
               

}
export default todoReducer;