// src/appRouts.js (או AppRoutes.jsx)
import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { AppContext } from "./context/context"; // <— שימי לב לנתיב
import Home from "./home";
import About from "./about";
import AppAtlas from "./compsAtlas/appAtlas";
import AppPixa from "./pixa/appPixa";
import AppVip from "./vip/appVip"

// מנהל הראוטים
export default function AppRoutes() {
  const [number, setNumber] = useState(33);
  const [coins, setCoins] = useState(6);
  const [counter, setCounter] = useState(0);

  const ctxValue = {
    val: "koko6",
    number, setNumber,
    coins, setCoins,
    counter, setCounter
  };

  return (
    <BrowserRouter>
      <AppContext.Provider value={ctxValue}>
        <header className="p-2 container bg-info">
          <div className="float-end h5">coins: {coins}</div>
          <nav>
            <Link to="/">Home</Link> |{" "}
            <Link to="/about">About</Link> |{" "}
            <Link to="/atlas">Atlas</Link> |{" "}
            <Link to="/pixa">Pixa</Link> |{" "}
            <Link to="/vip">Vip</Link> |{" "}
          </nav>
        </header>

        <main className="container py-3">
          <Routes>
            <Route index element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/atlas" element={<AppAtlas />} />
            <Route path="/pixa" element={<AppPixa />} />
            <Route path="/vip" element={<AppVip />} />
          </Routes>
        </main>

        {/* הפוטר לא יוכל לראות ולקבל משתנים גלובליים מהקונטקסט */}
        <footer className="p-2 container bg-danger">footer</footer>
      </AppContext.Provider>
    </BrowserRouter>
  );
}
