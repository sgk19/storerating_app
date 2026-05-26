import { Link } from "react-router-dom";
import StoreList from "./StoreList";

function Dashboard() {

  const logout = () => {

    localStorage.removeItem("token");

    window.location.href = "/";
  };

  return (
    <div>

      <h1>User Dashboard</h1>

      <Link to="/update-password">
        Update Password
      </Link>

      <br /><br />

      <button onClick={logout}>
        Logout
      </button>

      <hr />

      <StoreList />

    </div>
  );
}

export default Dashboard;