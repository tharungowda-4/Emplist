import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const Empeditform = () => {
  const { id } = useParams(); // Retrieves ID from the URL
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    gender: "",
    city: "",
    expectedSalary: "",
    hscPercentage: "",
    knowsEnglish: false,
  });

  // Fetch existing data as soon as the edit page opens
  useEffect(() => {
    const loadEmployee = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8080/api/employees/${id}`,
        );
        setFormData(res.data);
      } catch (err) {
        alert("Error loading employee data");
        navigate("/");
      }
    };
    loadEmployee();
  }, [id, navigate]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:8080/api/employees/${id}`, formData);
      alert("Data Updated Successfully!");
      navigate("/"); // Navigate back to the Summary table
    } catch (err) {
      alert("Update failed!");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 card shadow-lg p-4 border-0">
          <h3 className="text-center mb-4 text-warning fw-bold">
            Edit Employee Details
          </h3>
          <form onSubmit={handleUpdate}>
            <div className="mb-3">
              <label className="form-label fw-bold">Full Name</label>
              <input
                type="text"
                className="form-control"
                value={formData.name}
                required
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>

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
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Others">Others</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Email Address</label>
              <input
                type="email"
                className="form-control"
                value={formData.email}
                required
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">City</label>
              <input
                type="text"
                className="form-control"
                value={formData.city}
                required
                onChange={(e) =>
                  setFormData({ ...formData, city: e.target.value })
                }
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Expected Salary</label>
              <input
                type="number"
                className="form-control"
                value={formData.expectedSalary}
                required
                onChange={(e) =>
                  setFormData({ ...formData, expectedSalary: e.target.value })
                }
              />
            </div>

            <div className="d-grid gap-2 mt-4">
              <button type="submit" className="btn btn-success fw-bold py-2">
                SAVE CHANGES
              </button>
              <button
                type="button"
                className="btn btn-secondary py-2"
                onClick={() => navigate("/")}
              >
                CANCEL
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Empeditform;
