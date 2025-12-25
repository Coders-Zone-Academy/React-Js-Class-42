import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();

  const first = () => {
    navigate("/", { replace: true });
  };
  const second = () => {
    navigate("/dashboard", { replace: true });
  };

  return (
    <div>
      <h1>Profile Page</h1>
      <nav>
        <div>
          <button onClick={first}>main page</button>
        </div>
        <div>
          <button onClick={second}>dashboard page</button>
        </div>
      </nav>
    </div>
  );
};

export default Profile;
