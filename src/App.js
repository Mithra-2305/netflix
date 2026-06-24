import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./website/Login";
import Home from "./website/Home";
import Payment from "./website/Payment";
import Movies from "./website/Movies";
import Subscribe from "./website/Subscribe";
import Games from "./website/Games";
import Browse from "./website/Browse";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/subscribe" element={<Subscribe />} />
        <Route path="/games" element={<Games />} />
        <Route path="/browse" element={<Browse />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;