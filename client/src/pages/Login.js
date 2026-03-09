import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {

    const res = await API.post("/auth/login", {
      email,
      password
    });

    console.log(res.data);

    // save token
    localStorage.setItem("token", res.data.token);

    // redirect to dashboard
    window.location.href = "/dashboard";

  } catch (error) {

    console.error(error.response?.data);
    alert(error.response?.data?.message);

  }
};
  return (
    <div>
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br /><br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br /><br />

        <button type="submit">Login</button>

      </form>
    </div>
  );
}

export default Login;