import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import ResultCard from "../components/ResultCard";
import Footer from "../components/Footer";


function Result() {
  const location = useLocation();
  const navigate = useNavigate();
  const { result, confidence } = location.state || {};

  return (
    <>
      <Navbar />
      <div className="result-page-wrapper">
        <div className="result-container">
          <h1 className="result-header">Analysis Result</h1>

          <ResultCard result={result} confidence={confidence} />

          <button
            className="try-again-btn"
            onClick={() => navigate("/detect")}
          >
            Try Another
          </button>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Result;
