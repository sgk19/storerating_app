// import React from "react";
// import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

// import Register from "./pages/Register";
// import Login from "./pages/Login";

// function App() {
//   return (
//     <BrowserRouter>
//       <div style={{ padding: "20px" }}>
//         <Link to="/">Login</Link> |{" "}
//         <Link to="/register">Register</Link>

//         <Routes>
//           <Route path="/" element={<Login />} />
//           <Route path="/register" element={<Register />} />
//         </Routes>
//       </div>
//     </BrowserRouter>
//   );
// }

// export default App;
//import {
 // BrowserRouter,
  //Routes,
 // Route
//} from "react-router-dom";

//import Login from "./pages/Login";
//import Dashboard from "./pages/Dashboard";
//import UpdatePassword from "./pages/UpdatePassword";

//function App() {

 //return (
   // <BrowserRouter>

    //</BrowserRouter>  <Routes>

    //</Routes>    <Route
      //    path="/"
    //      element={<Login />}
    //    />

    //</Routes>    <Route
    //      path="/dashboard"
    //      element={<Dashboard />}
    //    />

   //</Routes>     <Route
   //       path="/update-password"
   //       element={<UpdatePassword />}
  //      />

 //     </Routes>

 //   </BrowserRouter>
//  );
//}

//export default App;
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";
import OwnerDashboard from "./pages/OwnerDashboard";

import AdminDashboard from "./pages/AdminDashboard";

import AddUser from "./pages/AddUser";
import AddStore from "./pages/AddStore";

import UsersList from "./pages/UsersList";
import UserDetails from "./pages/UserDetails";

import UpdatePassword from "./pages/UpdatePassword";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* AUTH */}

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* USER */}

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        {/* OWNER */}

        <Route
          path="/owner-dashboard"
          element={<OwnerDashboard />}
        />

        {/* ADMIN */}

        <Route
          path="/admin-dashboard"
          element={<AdminDashboard />}
        />

        <Route
          path="/add-user"
          element={<AddUser />}
        />

        <Route
          path="/add-store"
          element={<AddStore />}
        />

        <Route
          path="/users"
          element={<UsersList />}
        />

        <Route
          path="/users/:id"
          element={<UserDetails />}
        />

        {/* COMMON */}

        <Route
          path="/update-password"
          element={<UpdatePassword />}
        />

      </Routes>

    </BrowserRouter>

  );
}

export default App;