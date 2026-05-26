import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function AdminDashboard() {

  const [stats, setStats] = useState({});

  const fetchStats = async () => {

    const res = await API.get(
      "/admin/dashboard"
    );

    setStats(res.data);
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const logout = () => {

    localStorage.removeItem("token");

    window.location.href = "/";
  };

  return (
    <div>

      <h1>Admin Dashboard</h1>

      <button onClick={logout}>
        Logout
      </button>

      <hr />

      <h3>
        Total Users:
        {stats.total_users}
      </h3>

      <h3>
        Total Stores:
        {stats.total_stores}
      </h3>

      <h3>
        Total Ratings:
        {stats.total_ratings}
      </h3>

      <hr />

      <Link to="/add-user">
        Add User
      </Link>

      <br />

      <Link to="/add-store">
        Add Store
      </Link>

      <br />

      <Link to="/users">
        View Users
      </Link>

    </div>
  );
}

export default AdminDashboard;