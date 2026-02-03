import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Footer from "../components/Footer";

function MedicalRecords() {
  const [records, setRecords] = useState([]);
  const [formData, setFormData] = useState({
    patientName: "",
    doctorName: "",
    diagnosis: "",
    prescription: "",
  });

  // 🔹 Fetch medical records
  const fetchRecords = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/medical-records");
      if (!res.ok) {
        throw new Error("Failed to load records.");
      }
      const data = await res.json();
      setRecords(data);
    } catch (err) {
      alert("Unable to fetch medical records. Please try again.");
      console.error(err);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  // 🔹 Handle input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 🔹 Add medical record
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/medical-records", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error("Create failed");
      }

      setFormData({
        patientName: "",
        doctorName: "",
        diagnosis: "",
        prescription: "",
      });

      fetchRecords();
      alert("Medical record saved.");
    } catch (err) {
      alert("Failed to save record. Please try again.");
      console.error(err);
    }
  };

  // 🔹 Delete record
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this record?"
    );
    if (!confirmed) return;

    try {
      const res = await fetch(`http://localhost:5000/api/medical-records/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        throw new Error("Delete failed");
      }
      fetchRecords();
      alert("Record deleted.");
    } catch (err) {
      alert("Failed to delete record. Please try again.");
      console.error(err);
    }
  };

  // 🔹 Update record (simple prompt)
  const handleUpdate = async (record) => {
    const newDiagnosis = prompt(
      "Update Diagnosis",
      record.diagnosis
    );
    if (!newDiagnosis) return;

    try {
      const res = await fetch(
        `http://localhost:5000/api/medical-records/${record._id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...record, diagnosis: newDiagnosis }),
        }
      );

      if (!res.ok) {
        throw new Error("Update failed");
      }

      fetchRecords();
      alert("Record updated.");
    } catch (err) {
      alert("Failed to update record. Please try again.");
      console.error(err);
    }
  };

  return (
    <>
      <Header />
      <div className="medical-container">
        <Sidebar role={localStorage.getItem("role") || "Doctor"} />

        <div className="medical-content">
          <h1>Medical Records</h1>

          {/* Add Record */}
          <form className="medical-form" onSubmit={handleSubmit}>
            <h3>Add Medical Record</h3>

            <input
              type="text"
              name="patientName"
              placeholder="Patient Name"
              value={formData.patientName}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="doctorName"
              placeholder="Doctor Name"
              value={formData.doctorName}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="diagnosis"
              placeholder="Diagnosis"
              value={formData.diagnosis}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="prescription"
              placeholder="Prescription"
              value={formData.prescription}
              onChange={handleChange}
              required
            />

            <button type="submit">Save Record</button>
          </form>

          {/* Record List */}
          <div className="medical-list">
            <h3>Medical Records List</h3>

            <table>
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Doctor</th>
                  <th>Diagnosis</th>
                  <th>Prescription</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {records.map((record) => (
                  <tr key={record._id}>
                    <td>{record.patientName}</td>
                    <td>{record.doctorName}</td>
                    <td>{record.diagnosis}</td>
                    <td>{record.prescription}</td>
                    <td className="action-buttons">
                      <button onClick={() => handleUpdate(record)}>
                        Edit
                      </button>
                      <button onClick={() => handleDelete(record._id)}>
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

export default MedicalRecords;
