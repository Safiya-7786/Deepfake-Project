import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../App.css";
import Footer from "../components/Footer";

function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <section className="hero">
        <h1 className="hero-title">
          Detect Deepfakes with AI Precision
        </h1>

        <p className="hero-subtitle">
          Protect yourself from manipulated media. Our advanced AI
          technology identifies deepfakes with industry-leading accuracy.
        </p>

        <button
          className="hero-btn"
          onClick={() => navigate("/detect")}
        >
          Start Detection →
        </button>
      </section>
     <Footer/>
    </>
  );
}

export default Home;
