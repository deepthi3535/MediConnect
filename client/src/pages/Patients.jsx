import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Patients() {
  const [patients, setPatients] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    contact: "",
  });

  // 🔹 Fetch patients from backend
  const fetchPatients = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/patients");
      if (!response.ok) {
        throw new Error("Failed to load patients.");
      }
      const data = await response.json();
      setPatients(data);
    } catch (err) {
      alert("Unable to fetch patients. Please try again.");
      console.error(err);
    }
  };

  // 🔹 Load patients on page load
  useEffect(() => {
    fetchPatients();
  }, []);

  // 🔹 Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 🔹 Add patient
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/patients", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error("Unable to create patient.");
      }

      setFormData({
        name: "",
        age: "",
        gender: "",
        contact: "",
      });

      fetchPatients();
      alert("Patient added successfully.");
    } catch (err) {
      alert("Failed to add patient. Please try again.");
      console.error(err);
    }
  };
  // 🔹 DELETE patient (ADD THIS HERE 👇)
const handleDelete = async (id) => {
  const confirmed = window.confirm("Are you sure you want to delete patient?");
  if (!confirmed) return;

  try {
    const res = await fetch(`http://localhost:5000/api/patients/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) {
      throw new Error("Delete failed");
    }
    fetchPatients();
    alert("Patient deleted.");
  } catch (err) {
    alert("Failed to delete patient. Please try again.");
    console.error(err);
  }
};
const handleUpdate = async (patient) => {
  const newName = prompt("Enter new name", patient.name);
  if (!newName) return;

  try {
    const res = await fetch(`http://localhost:5000/api/patients/${patient._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...patient, name: newName }),
    });

    if (!res.ok) {
      throw new Error("Update failed");
    }

    fetchPatients();
    alert("Patient updated.");
  } catch (err) {
    alert("Failed to update patient. Please try again.");
    console.error(err);
  }
};


  return (
    <>
      <Header />
      <div className="patients-container">
        <Sidebar role={localStorage.getItem("role") || "Admin"} />

        <div className="patients-content">
          <h1>Patient Management</h1>

          {/* Add Patient Form */}
          <form className="patient-form" onSubmit={handleSubmit}>
            <h3>Add Patient</h3>

            <input
              type="text"
              name="name"
              placeholder="Patient Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="age"
              placeholder="Age"
              value={formData.age}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="gender"
              placeholder="Gender"
              value={formData.gender}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="contact"
              placeholder="Contact Number"
              value={formData.contact}
              onChange={handleChange}
              required
            />

            <button type="submit">Add Patient</button>
          </form>

          {/* Patient List */}
          <div className="patient-list">
            <h3>Patient List</h3>

            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Gender</th>
                  <th>Contact</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {patients.map((patient) => (
                  <tr key={patient._id}>
                    <td>{patient.name}</td>
                    <td>{patient.age}</td>
                    <td>{patient.gender}</td>
                    <td>{patient.contact}</td>
                    <td className="action-buttons">
                      <button onClick={() => handleUpdate(patient)}>
                        Edit
                      </button>
                      <button onClick={() => handleDelete(patient._id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Patients;
