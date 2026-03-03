import axios from "axios";
import { useState } from "react";

function Register({ onRegisterSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    try {
      await axios.post("http://localhost:8080/api/auth/register", {
        email,
        password
      });

      alert("Registered Successfully 💜");
      onRegisterSuccess();
    } catch (error) {
      alert(error.response?.data || "Error");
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
      <button onClick={register}>Register</button>
    </>
  );
}

export default Register;