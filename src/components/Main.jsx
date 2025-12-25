import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";

const Main = () => {
  const [newState, setNewState] = useState(false);
  const navigate = useNavigate();

  const first = () => {
    navigate("/dashboard", { replace: true });
  };
  const second = () => {
    navigate("/profile", { replace: true });
  };
  const change = () => {
    setNewState(true);
  };

  return (
    <div>
      <h1>Main Page</h1>
      {newState && <Navigate to="/profile" replace />}
      <nav>
        <div>
          <button onClick={first}>dashboard page</button>
        </div>
        <div>
          <button onClick={second}>profile page</button>
        </div>
        <div>
          <button onClick={change}>change state</button>
        </div>
      </nav>
    </div>
  );
};

export default Main;
