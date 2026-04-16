import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav id="hideaway-navbar">
      <div id="hideaway-nav-container">
        
        <h2 className="logo m-0">
          <Link to="/" className="logo-link">Hideaway Resort</Link>
        </h2>

        <ul id="hideaway-nav-links">
          <li><Link to="/" className="nav-btn">Home</Link></li>
          <li><Link to="/rooms" className="nav-btn">Rooms</Link></li>
          <li><Link to="/gallery" className="nav-btn">Gallery</Link></li>
          <li><Link to="/amenities" className="nav-btn">Amenities</Link></li>
          <li><Link to="/packages" className="nav-btn">Packages</Link></li>
          {user && (
             <li><Link to="/dashboard" className="nav-btn">My Account</Link></li>
          )}
          {user && user.role === 'admin' && (
             <li><Link to="/admin" className="nav-btn">Admin</Link></li>
          )}
        </ul>


        <div id="hideaway-auth-buttons">
          {user ? (
            <>
              <span className="welcome-text">Hi, {user.name}</span>
              <button onClick={logout} className="logout-btn">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-btn auth-btn-signin">Sign In</Link>
              <Link to="/register" className="nav-btn auth-btn-signup">Sign Up</Link>
            </>
          )}
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
