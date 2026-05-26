import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function AddUser() {
    const navigate=useNavigate();
  const [form, setForm] = useState({
    name:"",
    email:"",
    password:"",
    address:"",
    role:"USER"
  });

  const handleSubmit = async (e) => {

    e.preventDefault();

    await API.post(
      "/admin/add-user",
      form
    );

    alert("User added");

     setTimeout(() => {

        navigate("/admin-dashboard");

       }, 1000);
  };

  return (
    <div style={{ padding: "20px" }}>

      <h2>Add User</h2>
    <form onSubmit={handleSubmit}>

      <input placeholder="Name"
        onChange={(e)=>
          setForm({
            ...form,
            name:e.target.value
          })
        }
      />
<br /><br />
      <input placeholder="Email"
        onChange={(e)=>
          setForm({
            ...form,
            email:e.target.value
          })
        }
      />
<br /><br />
      <input type="password"
        placeholder="Password"
        onChange={(e)=>
          setForm({
            ...form,
            password:e.target.value
          })
        }
      />
<br /><br />
      <textarea placeholder="Address"
        onChange={(e)=>
          setForm({
            ...form,
            address:e.target.value
          })
        }
      />
<br /><br />
      <select
        onChange={(e)=>
          setForm({
            ...form,
            role:e.target.value
          })
        }
      >
        <br /><br />
        <option value="USER">
          USER
        </option>

        <option value="ADMIN">
          ADMIN
        </option>

        <option value="OWNER">
          OWNER
        </option>

      </select>
        <br /><br />
      <button>
        Add User
      </button>

    </form>
    </div>
  );
}

export default AddUser;