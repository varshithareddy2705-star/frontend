import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { AppContext } from "./App";

export default function Login() {
  const [obj, setObj] = useState({});
  const { setUser } = useContext(AppContext);
  const navigate = useNavigate();

  const handleLogin = async () => {
    const res = await axios.post(`${import.meta.env.VITE_API_URL}/users/login`,
      obj
    );

    if (res.data.success) {
      setUser(res.data);
      navigate("/todo");
    } else {
      alert(res.data.message);
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h3>Login</h3>

        <input
          type="text"
          placeholder="Email"
          onChange={(e) =>
            setObj({ ...obj, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setObj({ ...obj, password: e.target.value })
          }
        />

        <button onClick={handleLogin}>
          Login
        </button>

        <p>
          Don't have an account?
          <Link to="/register"> Register</Link>
        </p>
      </div>
    </div>
  );
}