import "./App.css";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ReadingList from "./pages/ReadingList";
import Navbar from "./components/Navbar";
function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/reading-list" element={<ReadingList />} />
      </Routes>
    </>
  );
}

export default App;
