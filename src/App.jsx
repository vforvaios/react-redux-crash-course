import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import Home from "./components/Home";
import ReactCourse from "./components/ReactCourse";
import ReduxCourse from "./components/ReduxCourse";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/react" element={<ReactCourse />} />
          <Route path="/redux" element={<ReduxCourse />} />
        </Routes>
        <Footer />
      </Router>
    </>
  );
}

export default App;
