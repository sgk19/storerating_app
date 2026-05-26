import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function UpdatePassword() {
  const navigate=useNavigate();
  const [form, setForm] = useState({
    oldPassword: "",
    newPassword: ""
  });

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await API.put(
        "/users/update-password",
        form
      );

      alert("Password updated");

          setTimeout(() => {
        navigate("/dashboard");

    }, 2000);

    } catch (err) {

      alert(err.response.data.message);

    }
  };

  return (
    <div>

      <h2>Update Password</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="password"
          placeholder="Old Password"
          onChange={(e)=>
            setForm({
              ...form,
              oldPassword:e.target.value
            })
          }
        />

        <br /><br />

        <input
          type="password"
          placeholder="New Password"
          onChange={(e)=>
            setForm({
              ...form,
              newPassword:e.target.value
            })
          }
        />

        <br /><br />

        <button>
          Update Password
        </button>

      </form>

    </div>
  );
}

export default UpdatePassword;