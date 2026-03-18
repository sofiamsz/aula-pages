import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PHome from "./pages/PHome/PHome";
import PSobre from "./pages/PSobre/PSobre";

function App() {
  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<PHome/>} />
        <Route path="/sobre" element={<PSobre/>} />
      </Routes>
    </Router>
    </>
  )
}

export default App
