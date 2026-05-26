import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Users = () => {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    fetch("http://localhost:4000/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div>
      <h1 className="hh">User list</h1>
      <div className="ota">
        <div className="container">
          <div className="ota_box">
            {users.map((user) => (
              <div className="pp" key={user.id}>
                <img
                  style={{ height: "200px", width: "300px",borderRadius:"20px" }}
                  src={user.avatar}
                  alt=""
                />
                <Link className="h1" to={`users/${user.id}`}>
                  {user.name}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Users;
