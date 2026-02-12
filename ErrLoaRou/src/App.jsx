import React from "react";
import { Outlet, Link } from "react-router-dom";

const App = () => {
  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">
            MyApp
          </Link>
          <div className="navbar-nav">
            <Link className="nav-link" to="/">
              Home
            </Link>
            <Link className="nav-link" to="/users">
              Users
            </Link>
          </div>
        </div>
      </nav>

      {/* Child Routes */}
      <div className="container mt-4">
        <Outlet />
      </div>
    </div>
  );
};

export default App;
