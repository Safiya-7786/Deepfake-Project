function ResultCard({ result, confidence }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "30px",
      width: "300px",
      margin: "auto",
      textAlign: "center",
      borderRadius: "10px"
    }}>
      <h2>Detection Result</h2>

      <h1 style={{ color: result === "Fake" ? "red" : "green" }}>
        {result}
      </h1>

      <p>Confidence: {confidence}%</p>
    </div>
  );
}

export default ResultCard;
