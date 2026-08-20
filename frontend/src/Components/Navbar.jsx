import "./Navbar.css";
import logo from "../assets/logo.png";

function Navbar() {
  return (
    <nav>
   <h2 className="logo">
  <img src={logo} alt="JourneyGuardian Logo" />
  JourneyGuardian
</h2>

      <ul>
        <li>Home</li>
        <li>Features</li>
        <li>About</li>
        <li>Help</li>
      </ul>

      <div className="nav-buttons">
  <button className="login-btn">Login</button>
  <button className="signup-btn">Sign Up</button>
</div>
    </nav> );
}

export default Navbar;
