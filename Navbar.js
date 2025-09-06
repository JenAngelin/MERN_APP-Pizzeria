import { Link } from "react-router-dom";

function Navbar() {
  const navbar = {
    display: "flex",
    justifyContent: "space-between",
    border: "5px solid #86603aff",
    backgroundColor: "#86603aff",
  };

  const logo = {
    color: "#20031bff",
    marginLeft: "20px",
    textDecoration: "none",
  };
  const navlinks = {
    display: "flex",
  };
  const linkstyle = {
    fontFamily: "Arial",
    color: "#150204ff",
    textDecoration: "none",
    marginRight: "20px",
  };
  return (
    <nav style={navbar}>
      <Link to="/" style={logo}>
        <h2>Pizzeria</h2>
      </Link>
      <div style={navlinks}>
        <Link to="/" style={linkstyle}>
          <h2>Home</h2>
        </Link>
        <Link to="/order" style={linkstyle}>
          <h2>Order</h2>
        </Link>
        <Link to="/build" style={linkstyle}>
          <h2>Customize</h2>
        </Link>
      </div>
    </nav>
  );
}

//export the navbar component
export default Navbar;
