import { createContext,useContext} from "react";

export const Todocontext=createContext({
    todos:[
        {

        }
    ],
    addTodo:(todo) => {},
    updateTodo:(idtodo)=>{},
    deleteTodo:(id)=>{},
    toggleComplete:(id)=>{}
});

export const useTodo =()=>{
    return useContext(Todocontext)
}
export const TodoProvider = Todocontext.Provider