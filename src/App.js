import { BrowserRouter } from "react-router-dom";
import Navbar from "./Navbar";
import RouterConfig from "./router";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container mt-4">
        <RouterConfig />
      </div>
    </BrowserRouter>
  );
}

export default App;
