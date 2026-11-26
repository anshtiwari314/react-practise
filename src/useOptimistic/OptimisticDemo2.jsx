import React, {useState, useOptimistic} from "react"

function updateFn(prev,nextTodo){
    return [...prev,nextTodo]
}

export default function OptimisticDemo2(){
    const [todos,setTodos] = useState(["learn ai","python","Spring"])
    const [input,setInput] = useState("")
    const [optimisticTodo,setOptimisticTodo]= useOptimistic(todos,updateFn)

    async function saveTodoToServer(newTodo){
        await new Promise((resolve,reject) => setTimeout(reject,5000))
        return newTodo 
    }

    const addNewTodo = async (e)=>{
        //e.preventDefault()
        
        console.log("addnewTodo called",input)

        
            setOptimisticTodo(input)

            try{
                console.time("saveTodoToServer")
                const savedTodo = await saveTodoToServer(input)
                console.timeEnd("saveTodoToServer")
                setTodos(prev=>[...prev,savedTodo])
            }catch(err){
                console.log("error",err)
            }
        

    }
    return (
        <div>
            <div>
            <form action={addNewTodo}>    
                <input 
                    type="text" 
                    placeholder="add todo" 
                    value={input}
                    onChange={(e)=>setInput(e.target.value)} 
                />
                <button type="submit" >submit</button>
            </form>
            </div>
            {
                optimisticTodo.map((todo ,i)=>{
                    return <div key={i}>{todo}</div>
                })
            }
        </div>
    )
}