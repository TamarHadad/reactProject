import { useContext } from "react";
import { AppContext } from "./context/context"

export default function Home()
{
    const {number} = useContext(AppContext)
return (
    <div className="container">
        Home
        <h3>Number from counter</h3>
    </div>
)
}