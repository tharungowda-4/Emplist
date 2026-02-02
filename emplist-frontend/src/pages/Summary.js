import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Summary = () => {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    const res = await axios.get("http://localhost:8080/api/employees/");
    setEmployees(res.data);
  };

  const deleteEmployee = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      await axios.delete(`http://localhost:8080/api/employees/${id}`);
      fetchEmployees(); // Refresh list after deletion
    }
  };

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-primary fw-bold">Employee List</h2>
        <button
          className="btn btn-primary shadow-sm"
          onClick={() => navigate("/add")}
        >
          + Add Employee
        </button>
      </div>
      <div className="table-responsive">
        <table className="table table-bordered table-hover shadow-sm">
          <thead className="table-dark text-center">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Gender</th>
              <th>City</th>
              <th>Salary</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody className="text-center align-middle">
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.gender}</td>
                <td>{emp.city}</td>
                <td>₹{emp.expectedSalary}</td>
                <td>
                  {/* Navigates to the separate Edit form */}
                  <button
                    className="btn btn-warning btn-sm fw-bold me-2"
                    onClick={() => navigate(`/edit/${emp.id}`)}
                  >
                    EDIT
                  </button>
                  <button
                    className="btn btn-danger btn-sm fw-bold"
                    onClick={() => deleteEmployee(emp.id)}
                  >
                    DELETE
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Summary;
