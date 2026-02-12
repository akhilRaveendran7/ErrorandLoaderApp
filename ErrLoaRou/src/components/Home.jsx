import React from "react";
import { Link } from "react-router-dom"; // ✅ Must import Link!

const Home = () => {
  return (
    <div className="text-center mt-5">
      <h1>Welcome to MyApp</h1>
      <p>Click below to see users!</p>
      <Link to="/users" className="btn btn-primary btn-lg">
        View Users
      </Link>
    </div>
  );
};

export default Home;
