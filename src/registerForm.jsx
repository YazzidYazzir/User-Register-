import React, { useState } from "react";
import "./registerForm.css";
import ChildForm from "./ChildForm";

function RegisterForm() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [address, setAddress] = useState("");
  const [fee, setFee] = useState("");
  const [children, setChildren] = useState("");

  const [childNames, setChildNames] = useState([]);

  const [submittedData, setSubmittedData] = useState(null);

  function handleChildName(index, value) {
    const updatedChildren = [...childNames];
    updatedChildren[index] = value;
    setChildNames(updatedChildren);
  }

  function handleSubmit(e) {
    e.preventDefault();

    const formData = {
      name,
      date,
      address,
      fee,
      children,
      childNames,
    };

    setSubmittedData(formData);

    console.log(formData);
  }

  return (
    <div className="container">
      <div className="form">
        <h3>Birth Registration Form</h3>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Date of Birth</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <label>Address</label>
          <input
            type="text"
            placeholder="Enter your address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />

          <label>Fee</label>
          <input
            type="text"
            placeholder="Enter fee"
            value={fee}
            onChange={(e) => setFee(e.target.value)}
            required
          />

          <label>Number of Children</label>
          <input
            type="number"
            placeholder="Enter number of children"
            value={children}
            onChange={(e) => setChildren(e.target.value)}
            required
          />

          <ChildForm
            childrenCount={children}
            childNames={childNames}
            handleChildName={handleChildName}
          />

          <button type="submit">Submit</button>
        </form>

        {submittedData && (
          <div className="result">
            <h3>Submitted Data</h3>

            <p>
              <strong>Full Name:</strong>{" "}
              {submittedData.name}
            </p>

            <p>
              <strong>Date of Birth:</strong>{" "}
              {submittedData.date}
            </p>

            <p>
              <strong>Address:</strong>{" "}
              {submittedData.address}
            </p>

            <p>
              <strong>Fee:</strong>{" "}
              {submittedData.fee}
            </p>

            <p>
              <strong>Number of Children:</strong>{" "}
              {submittedData.children}
            </p>

            <h4>Children Names</h4>

            <ul>
              {submittedData.childNames.map(
                (child, index) => (
                  <li key={index}>{child}</li>
                )
              )}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default RegisterForm;