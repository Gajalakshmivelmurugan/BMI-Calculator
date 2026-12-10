# Ex06 BMI Calculator
## NAME:SATHANA V
## REGISTER NUMBER:212224220091
## Date:08-12-2026

## AIM
To create a BMI calculator using React Router 

## ALGORITHM
### STEP 1 State Initialization
Manage the current page (Home or Calculator) using React Router.

### STEP 2 User Input
Accept weight and height inputs from the user.

### STEP 3 BMI Calculation
Calculate the BMI based on user input.

### STEP 4 Categorization
Classify the BMI result into categories (Underweight, Normal weight, Overweight, Obesity).

### STEP 5 Navigation
Navigate between pages using React Router.

## PROGRAM
### App.jsx
```js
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
```
### App.css
```css
body {
  margin: 0;
  height: 100vh;
  font-family: "Poppins", sans-serif;
  background: linear-gradient(135deg, #c9d6ff 0%, #e2e2e2 100%);
  display: flex;
  justify-content: center;
  align-items: center;
}

.bmi-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
}
.bmi-card {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-radius: 16px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  padding: 45px 50px;
  width: 350px;
  text-align: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.bmi-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.2);
}

/* Title */
h1 {
  font-weight: 600;
  font-size: 1.8rem;
  color: #333;
  margin-bottom: 25px;
  letter-spacing: 0.5px;
}

/* Inputs */
.input-group {
  margin-bottom: 20px;
  text-align: left;
}

.input-group label {
  font-weight: 500;
  display: block;
  margin-bottom: 6px;
  color: #555;
}

.input-group input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 15px;
  background-color: #fdfdfd;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}

.input-group input:focus {
  border-color: #8ec5fc;
  box-shadow: 0 0 6px rgba(142, 197, 252, 0.5);
  outline: none;
}

/* Buttons */
.button-group {
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
}

button {
  flex: 1;
  margin: 0 5px;
  padding: 10px 0;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}
button:not(.reset) {
  background: linear-gradient(135deg, #89f7fe, #66a6ff);
  color: #fff;
}

button:not(.reset):hover {
  background: linear-gradient(135deg, #6dd5fa, #2980b9);
}
button.reset {
  background: linear-gradient(135deg, #ff9a9e, #fad0c4);
  color: #fff;
}

button.reset:hover {
  background: linear-gradient(135deg, #f5576c, #f093fb);
}
.result {
  margin-top: 30px;
  background: rgba(255, 255, 255, 0.4);
  padding: 15px;
  border-radius: 10px;
  box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.05);
}

.result h2 {
  color: #222;
  margin-bottom: 8px;
}

.category {
  font-size: 1.1rem;
  font-weight: 600;
}

.category.underweight {
  color: #4fc3f7;
}

.category.normal-weight {
  color: #81c784;
}

.category.overweight {
  color: #ffb74d;
}

.category.obesity {
  color: #e57373;
}

/* Mobile-friendly */
@media (max-width: 400px) {
  .bmi-card {
    width: 85%;
    padding: 30px 25px;
  }

  h1 {
    font-size: 1.5rem;
  }
}
```

## OUTPUT
![alt text](image.png)
![alt text](image-1.png)

## RESULT
The program for creating BMI Calculator using React Router is executed successfully.