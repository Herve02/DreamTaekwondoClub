import React from "react";
import Home from "./pages/Home";
import "./App.css";
import PageHeader from "./components/PageHeader";
import About from "./pages/About.Jsx";
import Contact from "./pages/Contact";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Programs from "./pages/Programs";
import Gallery from "./pages/Gallery";

const App = () => {
  return (
    <div>
      {/* <Home/> */}
      {/* <About/> */}
      {/* <Contact/> */}

      <Router>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/about" element={<About />}></Route>
          <Route path="/program" element={<Programs />}></Route>
          <Route path="/gallery" element={<Gallery />}></Route>
          <Route path="/contact" element={<Contact />}></Route>
        </Routes>
      </Router>
    </div>
  );
};

export default App;
