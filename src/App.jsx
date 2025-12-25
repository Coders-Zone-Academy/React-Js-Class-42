import { Routes, Route } from "react-router-dom";
import "./App.css";
import Main from "./components/Main";
import Profile from "./components/Profile";
import Dashboard from "./components/Dashboard";
import ComponentOne from "./components/ComponentOne";

function App() {
  const operation = () => {
    let expression = Math.abs(Math.random() * 100);
    console.log(expression);
  };

  return (
    <div>
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route
          path="/1"
          element={<ComponentOne greeting="hello" operation={operation} />}
        />
      </Routes>
    </div>
  );
}

export default App;
