import { useMemo, useState } from "react"

export default function Memo(){
    
    const [count,setCount] = useState(1);
    const [theme,setTheme] = useState("dark");

    console.log("global log memo")

    // const myFunc = ()=>{
    //     console.log("inside myFunc")
    //     return state*2 
    // }
    
    let myFunc= useMemo(()=>{
        console.log("inside memo")
        return count*2
    },[count])

    return (
        <div>
            <div>{myFunc}</div>
            <div>{count}</div>
            <div>{theme}</div>
            <button onClick={()=>setCount(prev=>prev+1)} style={{margin:"2rem"}}>change count</button>
            <button onClick={()=>setTheme(theme==="dark"?"white":"dark")}>change Theme</button>
        </div>
    )
}