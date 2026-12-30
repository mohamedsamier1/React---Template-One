import Navbar from "./Navebar";
import { Link } from "react-router";
  
function Header() {
  return (
    <header className="site-header">
      <div>
        <Link to="/" className="site-logo">
          Madi
        </Link>
      </div>
      <Navbar />
    </header>
  );
}
export default Header;
