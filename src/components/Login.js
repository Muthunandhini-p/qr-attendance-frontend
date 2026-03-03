import axios from "axios";
import { useState } from "react";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      await axios.post("http://localhost:8080/api/auth/login", {
        email,
        password
      });

      onLogin();
    } catch (error) {
      alert(error.response?.data || "Invalid Credentials");
    }
  };

  return (
    <>
      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={login}>Login</button>
    </>
  );
}

export default Login;