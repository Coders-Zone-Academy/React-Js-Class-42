import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const first = () => {
    navigate("/", { replace: true });
  };
  const second = () => {
    navigate("/profile", { replace: true });
  };

  return (
    <div>
      <h1>Dashboard Page</h1>
      <nav>
        <div>
          <button onClick={first}>main page</button>
        </div>
        <div>
          <button onClick={second}>profile page</button>
        </div>
      </nav>
    </div>
  );
};

export default Dashboard;
