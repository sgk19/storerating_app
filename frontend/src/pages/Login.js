// // import React, { useState } from "react";
// // import api from "../api";
// // import { useNavigate } from "react-router-dom";
// // function Login() {
// //      const navigate = useNavigate();

// //   const [form, setForm] = useState({
// //     email: "",
// //     password: "",
// //   });

// //   const [message, setMessage] = useState("");

// //   const handleChange = (e) => {
// //     setForm({
// //       ...form,
// //       [e.target.name]: e.target.value,
// //     });
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     try {
// //       const res = await api.post("/auth/login", form);

// //       localStorage.setItem("token", res.data.token);

// //       setMessage("Login Successful");

// //              // NAVIGATE TO Dashboard page
// //       setTimeout(() => {

// //         navigate("/dashboard");

// //       }, 1000);

// //     } catch (err) {
// //       setMessage(
// //         err.response?.data?.message || "Login failed"
// //       );
// //     }
// //   };

// //   return (
// //     <div style={{ padding: "20px" }}>
// //       <h2>Login</h2>

// //       <form onSubmit={handleSubmit}>
// //         <input
// //           type="email"
// //           name="email"
// //           placeholder="Email"
// //           onChange={handleChange}
// //         />

// //         <br /><br />

// //         <input
// //           type="password"
// //           name="password"
// //           placeholder="Password"
// //           onChange={handleChange}
// //         />

// //         <br /><br />

// //         <button type="submit">Login</button>
// //       </form>

// //       <p>{message}</p>
// //     </div>
// //   );
// // }

// // export default Login;
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import API from "../services/api";

// function Login() {

//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     email: "",
//     password: ""
//   });

//   const handleSubmit = async (e) => {

//     e.preventDefault();

//     try {

//       const res = await API.post(
//         "/auth/login",
//         form
//       );

//       localStorage.setItem(
//         "token",
//         res.data.token
//       );

//       navigate("/dashboard");

//     } catch (err) {

//       alert(err.response.data.message);

//     }
//   };

//   return (
//     <div>

//       <h2>User Login</h2>

//       <form onSubmit={handleSubmit}>

//         <input
//           type="email"
//           placeholder="Email"
//           onChange={(e)=>
//             setForm({
//               ...form,
//               email:e.target.value
//             })
//           }
//         />

//         <br /><br />

//         <input
//           type="password"
//           placeholder="Password"
//           onChange={(e)=>
//             setForm({
//               ...form,
//               password:e.target.value
//             })
//           }
//         />

//         <br /><br />

//         <button>
//           Login
//         </button>

//       </form>

//     </div>
//   );
// }

// export default Login;
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  // ADD THIS FUNCTION HERE
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await API.post(
        "/auth/login",
        form
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      const role = res.data.role;

      // ROLE BASED REDIRECT

      if (role === "ADMIN") {

        navigate("/admin-dashboard");

      } else if (role === "OWNER") {

        navigate("/owner-dashboard");

      } else {

        navigate("/dashboard");

      }

    } catch (err) {

      alert(err.response.data.message);

    }
  };

  return (
    <div>

      <h2>Login</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="email"
          placeholder="Email"
          onChange={(e)=>
            setForm({
              ...form,
              email:e.target.value
            })
          }
        />

        <br /><br />

        <input
          type="password"
          placeholder="Password"
          onChange={(e)=>
            setForm({
              ...form,
              password:e.target.value
            })
          }
        />

        <br /><br />

        <button>
          Login
        </button>

      </form>

    </div>
  );
}

export default Login;