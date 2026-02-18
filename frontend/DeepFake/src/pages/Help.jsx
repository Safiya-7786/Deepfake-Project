import Navbar from "../components/Navbar";
import "../App.css";
import Footer from "../components/Footer";

function Help() {
  return (
    <>
      <Navbar />

      <section className="help-section">
        <h2 className="help-title">How It Works</h2>
        <p className="help-subtitle">
          Three simple steps to verify your media
        </p>

        <div className="steps-container">

          <div className="step-card">
            <div className="step-circle">1</div>
            <h3>Upload Media</h3>
            <p>
              Upload your image or video file to our secure platform.
            </p>
          </div>

          <div className="step-card">
            <div className="step-circle">2</div>
            <h3>AI Analysis</h3>
            <p>
              Our AI scans for deepfake indicators and manipulation patterns.
            </p>
          </div>

          <div className="step-card">
            <div className="step-circle">3</div>
            <h3>View Results</h3>
            <p>
              Get detailed reports with confidence scores and analysis breakdown.
            </p>
          </div>

        </div>
      </section>
      <Footer/>
    </>
  );
}

export default Help;
