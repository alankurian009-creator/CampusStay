import { useState } from "react";
import axios from "axios";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    const res = await axios.post("/api/auth/login", {
      email,
      password,
    });

    localStorage.setItem("userId", res.data._id);

    alert("Login success");
  };

  return (
  <div className="flex justify-center items-center h-screen">
    <div className="shadow-lg p-6 rounded-lg w-80">
      <h2 className="text-xl font-bold mb-4">Login</h2>

      <input
        className="border p-2 w-full mb-3"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="border p-2 w-full mb-3"
        placeholder="Password"
        type="password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        onClick={login}
        className="bg-black text-white w-full py-2 rounded"
      >
        Login
      </button>
    </div>
  </div>
);
}

export default Login;