import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import API from "../services/api";

function UserDetails() {

  const { id } = useParams();

  const [user, setUser] = useState({});

  const fetchUser = async () => {

    try {

      const res = await API.get(
        `/admin/users/${id}`
      );

      setUser(res.data);

    } catch (err) {

      console.log(err);

    }
  };

  useEffect(() => {

    fetchUser();

  }, []);

  return (
    <div>

      <h1>User Details</h1>

      <hr />

      <p>
        <strong>Name:</strong>
        {user.name}
      </p>

      <p>
        <strong>Email:</strong>
        {user.email}
      </p>

      <p>
        <strong>Address:</strong>
        {user.address}
      </p>

      <p>
        <strong>Role:</strong>
        {user.role}
      </p>

      {
        user.role === "OWNER" && (
          <p>
            <strong>Store Rating:</strong>
            {user.owner_rating || 0}
          </p>
        )
      }

    </div>
  );
}

export default UserDetails;