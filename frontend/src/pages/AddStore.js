import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function AddStore() {
    const navigate=useNavigate();
  const [form, setForm] = useState({
    name:"",
    address:"",
    owner_id:""
  });

  const handleSubmit = async (e) => {

    e.preventDefault();

    await API.post(
      "/admin/add-store",
      form
    );

    alert("Store added");

     setTimeout(() => {

        navigate("/admin-dashboard");

       }, 1000);
  };

  return (
    <div style={{ padding: "20px" }}>

      <h2>Add Store</h2>
    <form onSubmit={handleSubmit}>

      <input
        placeholder="Store Name"
        onChange={(e)=>
          setForm({
            ...form,
            name:e.target.value
          })
        }
      />
        <br/><br/>
      <textarea
        placeholder="Address"
        onChange={(e)=>
          setForm({
            ...form,
            address:e.target.value
          })
        }
      />
     <br/><br/>
      <input
        placeholder="Owner ID"
        onChange={(e)=>
          setForm({
            ...form,
            owner_id:e.target.value
          })
        }
      />
     <br/><br/>
      <button>
        Add Store
      </button>

    </form>
    </div>
  );
}

export default AddStore;