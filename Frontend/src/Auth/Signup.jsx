import { Link } from "react-router-dom";

function Signup() {
  return (
    <div>
      <h1>Create Account</h1>

      <form>
        <label>Name:</label>
        <input type="text" placeholder="Enter your name" />

        <br /><br />

        <label>Email:</label>
        <input type="email" placeholder="Enter your email" />

        <br /><br />

        <label>Password:</label>
        <input type="password" placeholder="Enter password" />

        <br /><br />

        <button type="submit">Register</button>
      </form>

      <p>
        Already have an account? <Link to="/">Login</Link>
      </p>
    </div>
  );
}

export default Signup;
