
import { useState } from "react"
import { BroswerRouter, Routes, Route } from "react-router-dom"
import { AppContext } from "./context/context"
export default function AppRouts() {
    const [number, SetNumber] = useState(33);
    const [coins, SetCoins] = useState(6);
    const [counter, SetCounter] = useState(0);
}
return (
    <BroswerRouter>
        <AppContext.Provider value={
            {
                val: "koko6",
                number, SetNumber,
                coins, SetCoins,
                counter, SetCounter
            }
        }>
        </AppContext.Provider>
    </BroswerRouter>
);