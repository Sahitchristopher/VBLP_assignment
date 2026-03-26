import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("/api/users")
      .then(res => setUsers(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>User List</h1>
      {users.map(user => (
        <p key={user._id}>
          {user.name} - {user.email}
        </p>
      ))}
    </div>
  );
}

export default App;
