import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ProductList from "./components/ProductList";
import AboutUs from "./components/AboutUs";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <div className="landing-page">
            <h1>Paradise Nursery</h1>
            <Link to="/plants"><button>Get Started</button></Link>
          </div>
        } />
        <Route path="/plants" element={<ProductList />} />
        <Route path="/about" element={<AboutUs />} />
      </Routes>
    </Router>
  );
}

export default App;