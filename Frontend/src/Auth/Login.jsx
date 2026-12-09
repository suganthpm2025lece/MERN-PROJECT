
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import axios from "axios";

const Login = () => {

  const [user, setUser] = useState({
    email: "",
    password: ""
  });

  const navigate = useNavigate();
  const API = "http://localhost:3000";

  const userSchema = z.object({
    email: z.string().email("Invalid Email"),
    password: z.string().min(8, "Enter atleast 8 characters")
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    const response = userSchema.safeParse(user);

    if (response.success) {
      try {
        const userData = await axios.post(
          `${API}/user/login`,
          user,
          { withCredentials: true }
        );

        if (userData.data.success) {
          localStorage.setItem("userEmail", user.email);
          localStorage.setItem("token", userData.data.token);

          alert("Login Successful!");
          navigate("/dashboard/home");
        }

      } catch (err) {
        alert(
          err.response?.data?.message || "Invalid Login"
        );
        console.log(err);
      }

    } else {
      alert(response.error.issues[0].message);
      console.log(response.error);
    }
  };

  return (
    <div>
      <h1>Welcome Back</h1>

      <form onSubmit={(e) => handleLogin(e)}>

        <label>Email:</label>
        <input
          type="email"
          placeholder="Enter Email"
          name="email"
          value={user.email}
          onChange={(e) => handleChange(e)}
          required
        />

        <br /><br />

        <label>Password:</label>
        <input
          type="password"
          placeholder="Enter Password"
          name="password"
          value={user.password}
          onChange={(e) => handleChange(e)}
          required
        />

        <br /><br />

        <button type="submit">Login Now</button>

      </form>
    </div>
  );
};

export default Login;
