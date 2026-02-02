import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const EmployeeForm = () => {
  const navigate = useNavigate();

  // State for all required fields
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    gender: "",
    city: "",
    expectedSalary: "",
    hscPercentage: "",
    knowsEnglish: false,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic Validation
    if (!formData.gender) {
      alert("Please select a gender");
      return;
    }

    try {
      // POST request to the simplified backend endpoint
      await axios.post("http://localhost:8080/api/employees/", formData);
      alert("Employee added successfully!");
      navigate("/"); // Navigate back to the Summary Table (Landing Page)
    } catch (err) {
      console.error("Error saving data:", err);
      alert("Failed to save employee details.");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-lg border-0 p-4">
            <h2 className="text-center mb-4 text-primary fw-bold">
              New Employee Registration
            </h2>
            <form onSubmit={handleSubmit}>
              {/* Full Name */}
              <div className="mb-3">
                <label className="form-label fw-bold">Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter full name"
                  value={formData.name}
                  required
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>

              {/* Email Address */}
              <div className="mb-3">
                <label className="form-label fw-bold">Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="name@example.com"
                  value={formData.email}
                  required
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>

              {/* Gender Dropdown */}
              <div className="mb-3">
                <label className="form-label fw-bold">Gender</label>
                <select
                  className="form-select"
                  value={formData.gender}
                  required
                  onChange={(e) =>
                    setFormData({ ...formData, gender: e.target.value })
                  }
                >
                  <option value="">-- Select Gender --</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Others">Others</option>
                </select>
              </div>

              {/* City */}
              <div className="mb-3">
                <label className="form-label fw-bold">City</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter city"
                  value={formData.city}
                  required
                  onChange={(e) =>
                    setFormData({ ...formData, city: e.target.value })
                  }
                />
              </div>

              {/* Expected Salary */}
              <div className="mb-3">
                <label className="form-label fw-bold">Expected Salary</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Enter amount in ₹"
                  value={formData.expectedSalary}
                  required
                  onChange={(e) =>
                    setFormData({ ...formData, expectedSalary: e.target.value })
                  }
                />
              </div>

              {/* HSC Percentage */}
              <div className="mb-3">
                <label className="form-label fw-bold">
                  12th Percentage (%)
                </label>
                <input
                  type="number"
                  step="0.01"
                  className="form-control"
                  placeholder="e.g. 85.5"
                  value={formData.hscPercentage}
                  required
                  onChange={(e) =>
                    setFormData({ ...formData, hscPercentage: e.target.value })
                  }
                />
              </div>

              {/* English Proficiency Checkbox */}
              <div className="form-check mb-4">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="englishCheck"
                  checked={formData.knowsEnglish}
                  onChange={(e) =>
                    setFormData({ ...formData, knowsEnglish: e.target.checked })
                  }
                />
                <label className="form-check-label" htmlFor="englishCheck">
                  I am proficient in English
                </label>
              </div>

              {/* Action Buttons */}
              <div className="d-grid gap-2">
                <button
                  type="submit"
                  className="btn btn-primary fw-bold py-2 shadow-sm"
                >
                  SUBMIT DETAILS
                </button>
                <button
                  type="button"
                  className="btn btn-outline-secondary py-2"
                  onClick={() => navigate("/")}
                >
                  CANCEL
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeForm;
