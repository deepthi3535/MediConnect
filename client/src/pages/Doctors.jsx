import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [editId, setEditId] = useState(null);

  const fetchDoctors = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/doctors");
      if (!res.ok) {
        throw new Error("Failed to load doctors.");
      }
      const data = await res.json();
      setDoctors(data);
    } catch (err) {
      alert("Unable to fetch doctors. Please try again.");
      console.error(err);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  // Add or Update Doctor
  const handleSubmit = async (e) => {
    e.preventDefault();

    const doctorData = { name, department };

    if (editId) {
      // UPDATE
      try {
        const res = await fetch(`http://localhost:5000/api/doctors/${editId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(doctorData),
        });
        if (!res.ok) {
          throw new Error("Update failed");
        }
        alert("Doctor updated.");
      } catch (err) {
        alert("Failed to update doctor. Please try again.");
        console.error(err);
      }
    } else {
      // ADD
      try {
        const res = await fetch("http://localhost:5000/api/doctors", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(doctorData),
        });
        if (!res.ok) {
          throw new Error("Create failed");
        }
        alert("Doctor added.");
      } catch (err) {
        alert("Failed to add doctor. Please try again.");
        console.error(err);
      }
    }

    setName("");
    setDepartment("");
    setEditId(null);
    fetchDoctors();
  };

  // Edit button click
  const handleEdit = (doctor) => {
    setName(doctor.name);
    setDepartment(doctor.department);
    setEditId(doctor._id);
  };

  // Delete
  const handleDelete = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete doctor?");
    if (!confirmed) return;

    try {
      const res = await fetch(`http://localhost:5000/api/doctors/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        throw new Error("Delete failed");
      }
      fetchDoctors();
      alert("Doctor deleted.");
    } catch (err) {
      alert("Failed to delete doctor. Please try again.");
      console.error(err);
    }
  };

  return (
    <>
      <Header />
      <div className="admin-container">
        <Sidebar role="Admin" />

        <div className="admin-content">
          <h1>Doctors Management</h1>

          {/* Add / Edit Doctor Form */}
          <form className="form-card" onSubmit={handleSubmit}>
            <h3>{editId ? "Edit Doctor" : "Add Doctor"}</h3>

            <input
              placeholder="Doctor Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <input
              placeholder="Department"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              required
            />

            <button type="submit">
              {editId ? "Update Doctor" : "Add Doctor"}
            </button>
          </form>

          {/* Doctors List */}
          <div className="card-container">
            {doctors.map((doctor) => (
              <div className="card" key={doctor._id}>
                <h3>{doctor.name}</h3>
                <p>Department: {doctor.department}</p>

                <div style={{ display: "flex", gap: "10px" }}>
                  <button onClick={() => handleEdit(doctor)}>Edit</button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(doctor._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Doctors;
