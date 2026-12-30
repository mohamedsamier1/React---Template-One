import { NavLink } from "react-router";
import useAuth from "../../hooks/useAuth";

function Navbar() {
  const { isLoging, logoutUser } = useAuth();

  return (
    <nav className="site-nav">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/courses">Courses</NavLink>
      {isLoging && <NavLink to="/users">Users</NavLink>}
      <NavLink to="/products" >Products</NavLink>
      {isLoging ? (
        <>
          <NavLink to="/profile">Profile</NavLink>

          {/* <span>Welcome,{isLoging.name}</span> */}
          <button onClick={logoutUser}>Logout</button>
        </>
      ) : (
        <NavLink to="/login">Login</NavLink>
      )}
    </nav>
  );
}
export default Navbar;
