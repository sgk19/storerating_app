// import React, { useState } from "react";
// import api from "../api";
// import { useNavigate } from "react-router-dom";


// function Register() {
//    const navigate = useNavigate();
//   const [form, setForm] = useState({
//     name: "",
//     address: "",
//     email: "",
//     password: "",
//     role: "USER",
//   });

//   const [message, setMessage] = useState("");
 
//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const validateForm = () => {
//     const nameRegex = /^.{20,60}$/;
//     const addressRegex = /^.{0,400}$/;
//     const passwordRegex =
//       /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/;

//     if (!nameRegex.test(form.name)) {
//       return "Name must be between 20 and 60 characters";
//     }

//     if (!addressRegex.test(form.address)) {
//       return "Address max 400 characters";
//     }

//     if (!passwordRegex.test(form.password)) {
//       return "Password invalid";
//     }

//     return null;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const validationError = validateForm();

//     if (validationError) {
//       setMessage(validationError);
//       return;
//     }

//     try {
//       const res = await api.post("/auth/register", form);

//       setMessage(res.data.message);

//           // NAVIGATE TO LOGIN PAGE
//       setTimeout(() => {

//         navigate("/");

//       }, 1000);

//     } catch (err) {
//       setMessage(
//         err.response?.data?.message || "Registration failed"
//       );
//     }
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Register</h2>

//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           name="name"
//           placeholder="Name"
//           onChange={handleChange}
//         />

//         <br /><br />

//         <textarea
//           name="address"
//           placeholder="Address"
//           onChange={handleChange}
//         />

//         <br /><br />

//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           onChange={handleChange}
//         />

//         <br /><br />

//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           onChange={handleChange}
//         />

//         <br /><br />

//         <select name="role" onChange={handleChange}>
//           <option value="USER">Normal User</option>
//           <option value="ADMIN">System Administrator</option>
//           <option value="OWNER">Store Owner</option>
//         </select>

//         <br /><br />

//         <button type="submit">Register</button>
//       </form>

//       <p>{message}</p>
//     </div>
//   );
// }

// export default Register;

// import { useState } from "react";
// import API from "../services/api";

// function Register() {

//   const [form, setForm] = useState({
//     name:"",
//     email:"",
//     password:"",
//     address:"",
//      role: "USER"
//   });
// const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value,
//     });
//   };

  

//   const handleSubmit = async (e) => {

//     e.preventDefault();

//     await API.post(
//       "/auth/register",
//       form
//     );
  
//     alert("Registration successful");
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Register</h2>
//     <form onSubmit={handleSubmit}>

//       <input
//         placeholder="Name"
//         onChange={(e)=>
//           setForm({
//             ...form,
//             name:e.target.value
//           })
//         }
//       />
//        <br /><br/>

//       <input
//         placeholder="Email"
//         onChange={(e)=>
//           setForm({
//             ...form,
//             email:e.target.value
//           })
//         }
//       />
//       <br /><br/>

//       <input
//         type="password"
//         placeholder="Password"
//         onChange={(e)=>
//           setForm({
//             ...form,
//             password:e.target.value
//           })
//         }
//       />
//    <br /><br/>
//       <textarea
//         placeholder="Address"
//         onChange={(e)=>
//           setForm({
//             ...form,
//             address:e.target.value
//           })
//         }
//       />
//       <br /><br/>
//        <select name="role" onChange={handleChange}>
//           <option value="USER">Normal User</option>  
//           <option value="ADMIN">System Administrator</option>
//           <option value="OWNER">Store Owner</option>
//         </select>
// <br /><br/>
//       <button>
//         Register
//       </button>

//     </form>
//     </div>
//   );
// }

// export default Register;
import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Register() {
    const navigate=useNavigate();
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    role: ""
  });

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  };

  // VALIDATIONS
  const validateForm = () => {

    // Name: 20-60 chars
    if (
      form.name.length < 20 ||
      form.name.length > 60
    ) {

      return "Name must be between 20 and 60 characters";

    }

    // Address max 400 chars
    if (form.address.length > 400) {

      return "Address must not exceed 400 characters";

    }

    // Email validation
    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(form.email)) {

      return "Invalid email format";

    }

    // Password validation
    // 8-16 chars
    // one uppercase
    // one special character

    const passwordRegex =
      /^(?=.*[A-Z])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,16}$/;

    if (!passwordRegex.test(form.password)) {

      return (
        "Password must be 8-16 characters and include at least one uppercase letter and one special character"
      );

    }

    return null;
  };

  const handleSubmit = async (e) => {

    e.preventDefault();
  
    const validationError = validateForm();

    if (validationError) {

      setMessage(validationError);

      return;
    }

    try {

      await API.post(
        "/auth/register",
        form
      );

      setMessage(
        "Registration successful"
      );

      setTimeout(() => {

        navigate("/");

       }, 1000);

    } catch (err) {

      setMessage(
        err.response?.data?.message ||
        "Registration failed"
      );

    }
  };

  return (

    <div style={{ padding: "20px" }}>

      <h2>Register</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />

        <br /><br />

        <textarea
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
        />

        <br /><br />

        <select
          name="role"
          value={form.role}
          onChange={handleChange}
        >

          <option value="USER">
            Normal User
          </option>

          <option value="ADMIN">
            System Administrator
          </option>

          <option value="OWNER">
            Store Owner
          </option>

        </select>

        <br /><br />

        <button type="submit">
          Register
        </button>

      </form>

      <br />

      {
        message && (
          <p>
            {message}
          </p>
        )
      }

    </div>
  );
}

export default Register;