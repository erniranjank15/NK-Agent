import { useState } from "react";

function App() {
  const [file, setFile] = useState(null);
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);

  const analyzeCode = async () => {
    if (!file) {
      alert("Please select a file");
      return;
    }

    setLoading(true);
    setReview("");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(
        "http://localhost:8000/analyze",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (data.success) {
        setReview(data.review);
      } else {
        setReview(data.error);
      }
    } catch (error) {
      setReview("Error connecting to backend");
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "40px auto",
        padding: "20px",
        fontFamily: "Arial",
      }}
    >
      <h1>AI Code Reviewer</h1>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <br />
      <br />

      <button
        onClick={analyzeCode}
        disabled={loading}
      >
        {loading ? "Analyzing..." : "Analyze Code"}
      </button>

      <div
        style={{
          marginTop: "20px",
          padding: "15px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          whiteSpace: "pre-wrap",
        }}
      >
        {review}
      </div>
    </div>
  );
}

export default App;