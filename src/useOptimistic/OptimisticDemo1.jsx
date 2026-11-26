import React ,{useOptimistic, useState,startTransition,useEffect} from 'react'

export default function OptimisticDemo1(){
    const [todos,setTodos] = useState(["learn ai","python","Spring"])
    const [input,setInput] = useState("")
    const [optimisticTodo,setOptimisticTodo]= useOptimistic(todos)

    useEffect(()=>{
        console.log("todos chnged")
    },[todos])

    async function saveTodoToServer(newTodo){
        await new Promise((resolve,reject) => setTimeout(reject,5000))
        return newTodo 
    }
    
    function addNewTodo(newTodo){
        console.log("addnewTodo called",newTodo)

        startTransition(async()=>{
            setOptimisticTodo(prev=>[...prev,newTodo])

            try{
                console.time("saveTodoToServer")
                const savedTodo = await saveTodoToServer(newTodo)
                console.timeEnd("saveTodoToServer")
                setTodos(prev=>[...prev,savedTodo])
            }catch(err){
                console.log("error")
            }
            
          })
        

    }

    return (
        <div>
            <div>
                <input 
                    type="text" 
                    placeholder="add todo" 
                    value={input}
                    onChange={(e)=>setInput(e.target.value)} 
                />
                <button onClick={()=>addNewTodo(input)}>submit</button>
            </div>
            {
                optimisticTodo.map((todo ,i)=>{
                    return <div key={i}>{todo}</div>
                })
            }
        </div>
    )
}