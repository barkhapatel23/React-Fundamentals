import React, { useState } from "react";

function ValidatedForm() {
  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  // Error state
  const [error, setError] = useState("");

  // Submitted data state
  const [submittedData, setSubmittedData] = useState(null);

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Email validation function
  const isValidEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  // Handle form submit
  const handleSubmit = (event) => {
    event.preventDefault();

    // Validation
    if (!isValidEmail(formData.email)) {
      setError("Please enter a valid email address.");
      setSubmittedData(null);
      return;
    }

    // Clear error and display data
    setError("");
    setSubmittedData(formData);
  };

  return (
    <div style={{ margin: "20px" }}>
      <h1>Validated User Form</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label><br />
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <br />

        <div>
          <label>Email:</label><br />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <br />

        <div>
          <label>Password:</label><br />
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>

        <br />

        <button type="submit">Submit</button>
      </form>

      {/* Error Message */}
      {error && (
        <p style={{ color: "red" }}>
          {error}
        </p>
      )}

      {/* Submitted Data */}
      {submittedData && (
        <div style={{ marginTop: "20px" }}>
          <h2>Submitted Data</h2>

          <p>
            <strong>Name:</strong> {submittedData.name}
          </p>

          <p>
            <strong>Email:</strong> {submittedData.email}
          </p>

          <p>
            <strong>Password:</strong> {submittedData.password}
          </p>
        </div>
      )}
    </div>
  );
}

export default ValidatedForm;