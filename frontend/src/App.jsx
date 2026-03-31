import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Generate from "./pages/Generate";
import Edit from "./pages/Edit";
import Translate from "./pages/Translate";
import TagTitle from "./pages/TagTitle";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/generate" element={<Generate />} />
        <Route path="/edit" element={<Edit />} />
        <Route path="/translate" element={<Translate />} />
        <Route path="/tagtitle" element={<TagTitle />} />
      </Routes>
    </Router>
  );
}

export default App;
