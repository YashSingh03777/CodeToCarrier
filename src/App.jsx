import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./pages/Navbar";
import Footer from "./Footer";
import Home from "./pages/Home";
import Roadmaps from "./pages/Roadmaps";
import Packages from "./pages/Packages";
import Companies from "./pages/Companies";
import Live from "./pages/Live";
import Earn from "./pages/Earn";
import Connect from "./pages/Connect";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/roadmaps" element={<Roadmaps />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/companies" element={<Companies />} />
        <Route path="/live" element={<Live />} />
        <Route path="/earn" element={<Earn />} />
        <Route path="/connect" element={<Connect />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
