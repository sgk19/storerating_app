import { useEffect, useState, useCallback } from "react";

import { Link } from "react-router-dom";

import API from "../services/api";

function UsersList() {

  const [users, setUsers] = useState([]);

  const [filters, setFilters] = useState({
    name: "",
    email: "",
    address: "",
    role: ""
  });

  const fetchUsers = useCallback(async () => {

    try {

      const res = await API.get("/admin/users", {
        params: {
          name: filters.name,
          email: filters.email,
          address: filters.address,
          role: filters.role
        }
      });

      setUsers(res.data);

    } catch (err) {

      console.log(err);

    }

  }, [filters]);

  useEffect(() => {

    fetchUsers();

  }, [fetchUsers]);

  return (
    <div>

      <h1>Users List</h1>

      <hr />

      {/* FILTERS */}

      <input
        type="text"
        placeholder="Search Name"
        value={filters.name}
        onChange={(e)=>
          setFilters({
            ...filters,
            name:e.target.value
          })
        }
      />

      <br /><br />

      <input
        type="text"
        placeholder="Search Email"
        value={filters.email}
        onChange={(e)=>
          setFilters({
            ...filters,
            email:e.target.value
          })
        }
      />

      <br /><br />

      <input
        type="text"
        placeholder="Search Address"
        value={filters.address}
        onChange={(e)=>
          setFilters({
            ...filters,
            address:e.target.value
          })
        }
      />

      <br /><br />

      <select
        value={filters.role}
        onChange={(e)=>
          setFilters({
            ...filters,
            role:e.target.value
          })
        }
      >

        <option value="">
          All Roles
        </option>

        <option value="ADMIN">
          ADMIN
        </option>

        <option value="USER">
          USER
        </option>

        <option value="OWNER">
          OWNER
        </option>

      </select>

      <hr />

      {/* USERS TABLE */}

      <table
        border="1"
        cellPadding="10"
      >

        <thead>

          <tr>

            <th>Name</th>
            <th>Email</th>
            <th>Address</th>
            <th>Role</th>
            <th>Owner Rating</th>
            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {
            users.map((user)=>(
              <tr key={user.id}>

                <td>
                  {user.name}
                </td>

                <td>
                  {user.email}
                </td>

                <td>
                  {user.address}
                </td>

                <td>
                  {user.role}
                </td>

                <td>

                  {
                    user.role === "OWNER"
                    ? user.owner_rating || 0
                    : "-"
                  }

                </td>

                <td>

                  <Link
                    to={`/users/${user.id}`}
                  >
                    View
                  </Link>

                </td>

              </tr>
            ))
          }

        </tbody>

      </table>

    </div>
  );
}

 export default UsersList;
// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import API from "../services/api";

// function UsersList() {

//   const [users, setUsers] = useState([]);

//   const [filters, setFilters] = useState({
//     name: "",
//     email: "",
//     address: "",
//     role: ""
//   });

//   const fetchUsers = async () => {

//     try {

//       const res = await API.get("/admin/users", {
//         params: {
//           name: filters.name,
//           email: filters.email,
//           address: filters.address,
//           role: filters.role
//         }
//       });

//       console.log(res.data);

//       setUsers(res.data);

//     } catch (err) {

//       console.log("Error fetching users:", err);

//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, [filters]);

//   return (

//     <div>

//       <h1>Users List</h1>

//       <hr />

//       {/* FILTERS */}

//       <input
//         type="text"
//         placeholder="Search Name"
//         value={filters.name}
//         onChange={(e) =>
//           setFilters({
//             ...filters,
//             name: e.target.value
//           })
//         }
//       />

//       <br /><br />

//       <input
//         type="text"
//         placeholder="Search Email"
//         value={filters.email}
//         onChange={(e) =>
//           setFilters({
//             ...filters,
//             email: e.target.value
//           })
//         }
//       />

//       <br /><br />

//       <input
//         type="text"
//         placeholder="Search Address"
//         value={filters.address}
//         onChange={(e) =>
//           setFilters({
//             ...filters,
//             address: e.target.value
//           })
//         }
//       />

//       <br /><br />

//       <select
//         value={filters.role}
//         onChange={(e) =>
//           setFilters({
//             ...filters,
//             role: e.target.value
//           })
//         }
//       >

//         <option value="">
//           All Roles
//         </option>

//         <option value="ADMIN">
//           ADMIN
//         </option>

//         <option value="USER">
//           USER
//         </option>

//         <option value="OWNER">
//           OWNER
//         </option>

//       </select>

//       <hr />

//       {/* USERS TABLE */}

//       <table border="1" cellPadding="10">

//         <thead>

//           <tr>
//             <th>Name</th>
//             <th>Email</th>
//             <th>Address</th>
//             <th>Role</th>
//             <th>Owner Rating</th>
//             <th>Action</th>
//           </tr>

//         </thead>

//         <tbody>

//           {
//             users.length > 0 ? (

//               users.map((user) => (

//                 <tr key={user.id}>

//                   <td>{user.name}</td>

//                   <td>{user.email}</td>

//                   <td>{user.address}</td>

//                   <td>{user.role}</td>

//                   <td>
//                     {
//                       user.role === "OWNER"
//                         ? user.owner_rating || 0
//                         : "-"
//                     }
//                   </td>

//                   <td>

//                     <Link to={`/users/${user.id}`}>
//                       View
//                     </Link>

//                   </td>

//                 </tr>

//               ))

//             ) : (

//               <tr>
//                 <td colSpan="6">
//                   No Users Found
//                 </td>
//               </tr>

//             )
//           }

//         </tbody>

//       </table>

//     </div>
//   );
// }

// export default UsersList;