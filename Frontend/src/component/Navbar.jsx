
import "./Navbar.css";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav>
      <ul className="nav">

        <li className="heading">Frontend</li>

        <li className="list"><Link to="/dashboard/home">Home</Link></li>
        <li className="list"><Link to="/dashboard/about">About</Link></li>
        <li className="list"><Link to="/dashboard/contact">Contact</Link></li>
        <li className="list"><Link to="/dashboard/service">Service</Link></li>
        <li className="list"><Link to="/dashboard/effect">Effects</Link></li>
        <li className="list"><Link to="/dashboard/login">Login</Link></li>
        <li className="list"><Link to="/dashboard/userdata">Fetch User</Link></li>
        <li className="list"><Link to="/dashboard/props">Props</Link></li>
        <li className="list"><Link to="/dashboard/reducer">Reducer</Link></li>
        <li className="list"><Link to="/dashboard/user">User</Link></li>
        <li className="list"><Link to="/dashboard/todo">Todo</Link></li>
        <li className="list"><Link to="/dashboard/todoapi">TodoApi</Link></li>
        <li className="list"><Link to="/dashboard/counter">Counter</Link></li>
        <li className="list"><Link to="/dashboard/course">Course</Link></li>
        <li className="list"><Link to="/dashboard/student">Student</Link></li>
        <li className="list"><Link to="/dashboard/fileupload">FileUpload</Link></li>
        <li className="list"><Link to="/dashboard/aichat">ChatAI</Link></li>
        <li className="list"><Link to="/dashboard/socket">Socket</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
