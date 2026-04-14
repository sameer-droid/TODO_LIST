import { useState } from "react"

function Todo({tododata ,isfinished,changeFinished,onDelete,onEdit}){
    const [finished, setfinished] = useState(isfinished);
    const [isediting,setisediting] = useState(false);
    const [edittext , setedittext] = useState("");
       return(
    <>                                                                                  
            <input type="checkbox" checked={finished} onChange={(e)=>{
                console.log (finished); 
                setfinished(e.target.checked);
                changeFinished(e.target.checked);
            }} />
            {(isediting) ? <input type="text" value={edittext}  onChange={(e)=>{setedittext(e.target.value)}} ></input> : tododata }
            <button 
               onClick={()=>{
                setisediting(!isediting);
                onEdit(edittext);
               }}
            >{(!isediting)? "Edit" : "save"}</button>
            <button onClick={onDelete}>Delete </button> 
        </>
       )
}
export default Todo