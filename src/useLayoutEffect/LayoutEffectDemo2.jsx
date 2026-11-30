import { useState,useEffect,useLayoutEffect, useRef } from "react"

function RenderToolTip({buttonRect}){
    const [toolHeight,setToolHeight] = useState(0)
    const toolTipRef = useRef(null)


    function changeTooTipHeight(){
      let dim = toolTipRef.current.getBoundingClientRect()
        
     
        //synchronous delay
           const start = performance.now();
            while (performance.now() - start < 1000) {
            // Do nothing, just freeze execution
            }

      setToolHeight(dim.height)
    }

// with useEffect    
//React renders the tooltip at top: 0 -> 
// Browser paints it at the top -> 
// useEffect measures height and updates state -> 
// React re-renders at the correct spot -> 
// Browser paints again.

// with layout
// React renders the tooltip at top: 0 -> Browser waits -> 
// useLayoutEffect measures height and updates state -> 
// React re-renders at the correct spot -> 
// Browser paints only once at the final position. 


    // useLayoutEffect this runs synchronously 
    useLayoutEffect(()=>{
        console.log("layout")
      changeTooTipHeight()
    },[])

    const tipToolTop = buttonRect?.top + buttonRect?.height+ toolHeight
    console.log(tipToolTop)
    return (
        <div 
        style={{
            position:"absolute",
            top:tipToolTop,
            padding:"1rem 3rem",
            backgroundColor:"black",
            width:"fit-content",
            color:"white"
        }}
        ref={toolTipRef}
        >tooltip
        </div>
    )

}

export default function LayoutPractise(){
    
    const [buttonRect,setButtonRect] = useState(null)
    const buttonRef = useRef(null)

    function handleBtnClick(){
        let rect = buttonRef.current.getBoundingClientRect() 
        setButtonRect(rect)
    }

    

    return (
        <div>
            {buttonRect && <RenderToolTip buttonRect={buttonRect}/>}
            <button onClick={handleBtnClick} ref={buttonRef}>click me</button>
        </div>
    )
}