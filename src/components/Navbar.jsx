import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "20px", background: "#333" }}>
      <Link style={{ color: "white", marginRight: "20px" }} to="/">
        Home
      </Link>

      <Link style={{ color: "white", marginRight: "20px" }} to="/about">
        About
      </Link>

      <Link style={{ color: "white" }} to="/product">
        Product
      </Link>
    </nav>
  );
}

export default Navbar;