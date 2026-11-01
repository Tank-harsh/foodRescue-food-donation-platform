import { Link } from 'react-router-dom'
import './Navbar.css'

// <Link to="..."> is React Router's version of routerLink="..."
function Navbar() {
  const appName = 'FoodRescue'

  return (
    <nav className="navbar">
      <div className="logo">{appName}</div>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/listings">Browse Listings</Link></li>
        <li><Link to="/post-listing">Post Food</Link></li>
        <li><Link to="/donor-dashboard">Donor Dashboard</Link></li>
        <li><Link to="/ngo-dashboard">NGO Dashboard</Link></li>
        <li><Link to="/admin-panel">Admin</Link></li>
        <li><Link to="/login">Login</Link></li>
        <li><Link to="/register">Register</Link></li>
      </ul>
    </nav>
  )
}

export default Navbar
