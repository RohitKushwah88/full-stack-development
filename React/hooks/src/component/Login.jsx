import React, { useState } from "react";

const Login = () => {

  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const LoginDataPacket = {
      userName: userName,
      password: password,
    };

    console.log("Login successful", LoginDataPacket);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex flex-col gap-4">

        <input
          type="text"
          name="username"
          placeholder="Enter a name"
          className="border p-2 w-sm"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
        />

        <input
          type="password"
          name="password"
          placeholder="Enter a password"
          className="border p-2 w-sm"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="border py-2 px-5 bg-blue-500 hover:bg-blue-700 w-sm"
        >
          Login
        </button>

      </div>
    </form>
  );
};

export default Login;