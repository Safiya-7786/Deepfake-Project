import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav} className="navbar">
      <div style={styles.logo}>
        DeepFake Detector
      </div>

      <div style={styles.links}>
        <Link to="/" style={styles.link}>Login</Link>
        <Link to="/home" style={styles.link}>Home</Link>
        <Link to="/detect" style={styles.link}>Detect</Link>
        <Link to="/help" style={styles.link}>Help</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    backgroundColor: "#222",
    color: "white"
  },
  logo: {
    fontSize: "18px",
    fontWeight: "bold"
  },
  links: {
    display: "flex",
    gap: "20px"
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontWeight: "500"
  }
};

export default Navbar;

