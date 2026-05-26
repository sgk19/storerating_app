import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
//import OwnerRatings from "./OwnerRatings";

function OwnerDashboard() {

  const [store, setStore] = useState({});

  const fetchDashboard = async () => {

    const res = await API.get(
      "/owner/dashboard"
    );

    setStore(res.data);
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const logout = () => {

    localStorage.removeItem("token");

    window.location.href = "/owner-login";
  };

  return (
    <div>

      <h1>Owner Dashboard</h1>

      <button onClick={logout}>
        Logout
      </button>

      <br /><br />

      <Link to="/update-password">
        Update Password
      </Link>

      <hr />

      <h2>{store.store_name}</h2>

      <p>
        Address:
        {store.address}
      </p>

      <p>
        Average Rating:
        {store.average_rating || 0}
      </p>

      <hr />

  

    </div>
  );
}

export default OwnerDashboard;