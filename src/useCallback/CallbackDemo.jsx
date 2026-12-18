import { useCallback , useState ,memo } from "react"
//Here is a React example showing how useCallback prevents a child component 
//from re-rendering when an unrelated state changes in the parent.



export default function CallbackDemo(){

    const [count, setCount] = useState(0);
    const [darkTheme, setDarkTheme] = useState(false);

    // const handleIncrement = useCallback(() => {
    //     setCount(prev => prev + 1);
    // }, []);

    // const handleIncrement= () => {
    //         setCount(prev => prev + 1);
    //     }

    const themeStyles = {
        backgroundColor: darkTheme ? "#222" : "#fff",
        color: darkTheme ? "#fff" : "#000",
        padding: "20px"
    };

    return (
        <div style={themeStyles}>
            <h3>Count: {count}</h3>

            {/* Passing the memoized function to the child */}
            {/* <ChildButton {...{onIncrement:handleIncrement}} /> */}
            
            <button onClick={() => setDarkTheme(prev => !prev)}>
                Toggle Theme
            </button>
        </div>
    )
}

//whenever a parent component re-renders, all of its child components re-render 
//automatically—even if their props didn't change.
// React.memo prevents it 
const ChildButton = memo(({ onIncrement }) => {
    console.log("ChildButton rendered!");
    return <button onClick={onIncrement}>Increment Count from Child</button>;
});