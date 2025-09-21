import { useContext } from "react";
import { AppContext } from "../context/context"

const counter2=()=>{
    const{counter, setCounter} = useContext(AppContext)
    return(
        <div className="container">
            <h2>counter: {counter}</h2>
            <button onClick={()=>{
                setCounter(counter+1)
            }}>+</button>
        </div>
    )
}
export default counter2