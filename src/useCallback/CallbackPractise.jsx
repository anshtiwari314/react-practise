import React,{ useState ,useCallback} from "react"

const Child=React.memo(function({squareCount}){
    console.log("child renders");
    return (
        <div>
            <p>{squareCount()}</p>
            <p>child comp</p>
        </div>
    )
})

export default function CallbackPractise(){
    const [theme,setTheme] = useState("dark")
    const [count,setCount] = useState(0);

    const squareCount=useCallback(()=>{
        return count* count;
    },[count])

    console.log("parent renders");
    return (
        <div>
            <Child squareCount={squareCount}/>
            <button onClick={()=>setTheme(prev=>prev==="dark"?"light":"dark")}>
                toggle theme
            </button>
            <button onClick={()=>setCount(prev=>prev+1)}>incr count</button>
        </div>
    )
}