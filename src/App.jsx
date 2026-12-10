import React, { useState } from "react";
import "./App.css";

function App() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");
  const calculateBMI = () => {
    if (!weight || !height) {
      alert("Please enter both weight and height!");
      return;
    }

    const h = parseFloat(height);
    const w = parseFloat(weight);

    if (h <= 0 || w <= 0) {
      alert("Please enter valid values!");
      return;
    }

    const bmiValue = w / (h * h);
    setBmi(bmiValue.toFixed(2));

    if (bmiValue < 18.5) setCategory("Underweight");
    else if (bmiValue < 25) setCategory("Normal weight");
    else if (bmiValue < 30) setCategory("Overweight");
    else setCategory("Obesity");
  };
  const resetForm = () => {
    setWeight("");
    setHeight("");
    setBmi(null);
    setCategory("");
  };

  return (
    <div className="bmi-wrapper">
      <div className="bmi-card">
        <h1>BMI Calculator</h1>

        <div className="input-group">
          <label>Weight (kg)</label>
          <input
            type="number"
            step="any"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="Enter your weight"
          />
        </div>

        <div className="input-group">
          <label>Height (m)</label>
          <input
            type="number"
            step="any"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="Enter your height"
          />
        </div>

        <div className="button-group">
          <button onClick={calculateBMI}>Calculate</button>
          <button className="reset" onClick={resetForm}>
            Reset
          </button>
        </div>

        {bmi && (
          <div className="result">
            <h2>Your BMI: {bmi}</h2>
            <p className={`category ${category.toLowerCase().replace(" ", "-")}`}>
              {category}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;