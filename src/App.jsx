import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import ReactCourse from "./components/ReactCourse";
import ReduxCourse from "./components/ReduxCourse";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<ReactCourse />} />
          <Route path="/redux" element={<ReduxCourse />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
