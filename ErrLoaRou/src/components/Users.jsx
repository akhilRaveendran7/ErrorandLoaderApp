import React from "react";
import { useLoaderData } from "react-router-dom"; // ✅ Must import!

const Users = () => {
  const { users } = useLoaderData(); // ✅ Destructure correctly

  return (
    <div>
      <h1>Users List</h1>
      <div className="row">
        {users.map((user) => (
          <div key={user.id} className="col-md-4 mb-3">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">{user.name}</h5>
                <p className="card-text">
                  <strong>Email:</strong> {user.email}
                </p>
                <p className="card-text">
                  <strong>Phone:</strong> {user.phone}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Users;
