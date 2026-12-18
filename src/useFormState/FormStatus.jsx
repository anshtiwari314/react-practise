import { useState } from "react"
import { useFormStatus } from "react-dom"

export function FormChild(){
    const {pending , data} = useFormStatus()

    return (
        <div>

            <button type="submit" disabled={pending}>submit</button>

            <p>{pending && `adding ${data.get("todo")}`}</p>
        </div>
    )
}

export default function FormStatusPractise(){

    const [todo,setTodo] = useState([])

    async function handleTodoAction(formData){

        await new Promise(resolve=>setTimeout(resolve,5000))
        setTodo(prev=>[...prev,formData.get("todo")])
        console.log("added todo: ",formData.get("todo"))
    }

    return (
        <div>
            
            <form action={handleTodoAction}>
                <label htmlFor="todo">add Todo</label>
                <input type="text" plceholder="add a todo" name="todo" required/>
                <FormChild/>
            </form>
            <div>
                <p>List of todos</p>
                {todo.map((todo)=>(
                     <p>{todo}</p>
                ))}
            </div>
        </div>
    )
}