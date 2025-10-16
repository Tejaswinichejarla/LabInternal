import React, { useState } from "react";
import "./FormValidation.css"; // Importing CSS file

function FormValidation() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [isFormValid, setIsFormValid] = useState(false);

  const validateEmail = (value) => {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!pattern.test(value)) {
      setEmailError("Please enter a valid email address.");
      setIsFormValid(false);
    } else {
      setEmailError("");
      setIsFormValid(value && password.length >= 6);
    }
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    validateEmail(value);
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    if (value.length < 6) {
      setPasswordError("Password must be at least 6 characters.");
      setIsFormValid(false);
    } else {
      setPasswordError("");
      setIsFormValid(email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✅ Form submitted successfully!");
  };

  return (
    <div className="form-container">
      <h2>React Form Validation</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={handleEmailChange}
            placeholder="Enter your email"
          />
          {emailError && <p className="error">{emailError}</p>}
        </div>

        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={handlePasswordChange}
            placeholder="Enter your password"
          />
          {passwordError && <p className="error">{passwordError}</p>}
        </div>

        <button type="submit" disabled={!isFormValid}>
          Submit
        </button>
      </form>
    </div>
  );
}

export default FormValidation;
