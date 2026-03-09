import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {

  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {

    const fetchUser = async () => {

      const token = localStorage.getItem("token");

      try {

        const res = await axios.get(
          "http://localhost:5000/api/auth/me",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setUser(res.data);

      } catch (error) {

        console.log(error);
        navigate("/login");

      }

    };

    fetchUser();

  }, [navigate]);

  const logout = () => {

    localStorage.removeItem("token");
    navigate("/login");

  };

  return (

    <div>

      <h2>Dashboard</h2>

      {user && (
        <div>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
          <p>Role: {user.role}</p>
        </div>
      )}

      <button onClick={logout}>
        Logout
      </button>

    </div>

  );
}

export default Dashboard;