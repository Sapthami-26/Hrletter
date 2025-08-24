// src/MyFormComponent.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// Your reusable API error handler
function handleApiError(responseData, status) {
  switch (status) {
    case 400:
      alert("Validation error: " + (responseData.message || "Please check your input"));
      break;
    case 401:
      alert("Unauthorized: Please login again.");
      break;
    case 500:
      alert("Server error occurred. Please try later.");
      break;
    default:
      alert("Error: " + (responseData.message || "Something went wrong"));
  }
}

function MyFormComponent() {
  const navigate = useNavigate();

  // Local form state (adjust field names per your backend schema)
  const [formData, setFormData] = useState({
    IrId: 0,
    instanceID: "",
    mempid: 16843,
    lKeyValue: "",
    letterType: "",
    permanentAddress: "",
    currentAddress: "",
    ItrReqCuOrPeAdd: "",
    Reason: "",
    numberOfCopies: 1,
    offAddOfCorrespondance: "",
    placeOfTravel: "",
    noc_LeaveFrom: "", // should be ISO format
    noc_LeaveTo: ""    // should be ISO format
  });

  // Handle form input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Form submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://your.api.endpoint/hrLetter/UpdateDetails", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        handleApiError(data, response.status);
        return;
      }

      if (data.status) {
        // ✅ Redirect on success
        navigate("/approvestate");
      } else {
        alert(data.message || "Update failed");
      }
    } catch (error) {
      alert("Network or unexpected error: " + error.message);
    }
  };

  return (
    <div>
      <h2>HR Letter Form</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="instanceID"
          placeholder="Instance ID"
          value={formData.instanceID}
          onChange={handleChange}
          required
        />
        <input
          name="lKeyValue"
          placeholder="Letter Type Key"
          value={formData.lKeyValue}
          onChange={handleChange}
          required
        />
        <input
          name="letterType"
          placeholder="Letter Type"
          value={formData.letterType}
          onChange={handleChange}
          required
        />
        {/* Add your other input fields here */}
        
        {/* Date inputs should be in ISO format or converted before sending */}
        <input
          name="noc_LeaveFrom"
          type="date"
          value={formData.noc_LeaveFrom}
          onChange={handleChange}
          required
        />
        <input
          name="noc_LeaveTo"
          type="date"
          value={formData.noc_LeaveTo}
          onChange={handleChange}
          required
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default MyFormComponent;