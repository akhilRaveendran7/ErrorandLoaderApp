import React from "react";
import { useRouteError, Link } from "react-router-dom"; // ✅ Must import!

const Error = () => {
  const error = useRouteError(); // ✅ Must import useRouteError

  return (
    <div className="container mt-5 text-center">
      <div className="alert alert-danger">
        <h1>😵 Oops!</h1>
        <h2>Something went wrong</h2>
        <hr />
        <p>
          <strong>Status:</strong> {error.status || "Unknown"}
        </p>
        <p>
          <strong>Message:</strong> {error.statusText || error.message}
        </p>
        {error.data && <p>{error.data}</p>}
      </div>
      <Link to="/" className="btn btn-primary">
        Go Home
      </Link>
    </div>
  );
};

export default Error;
