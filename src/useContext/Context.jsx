import { createContext, useState } from "react";

const Context = createContext("")

export function useData(){

}

export function DataWrapper({children}){
    const [state,setState ] = useState({})


    let values = {
        state,setState
    }
    return (
        <Context.Provider value={values}>
            {children}
        </Context.Provider>
    )
}