import React from "react";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();
  return (
    <>
      <p>Are you lost friend?</p>
      <button onClick={() => navigate("/")}>Back to home</button>
    </>
  );
};

export default NotFound;
