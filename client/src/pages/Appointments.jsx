import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [formData, setFormData] = useState({
    patientName: "",
    doctorName: "",
    date: "",
    time: "",
  });

  // Fetch appointments
  const fetchAppointments = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/appointments");
      if (!res.ok) {
        throw new Error("Failed to load appointments.");
      }
      const data = await res.json();
      setAppointments(data);
    } catch (err) {
      alert("Unable to fetch appointments. Please try again.");
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  // Handle input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add appointment
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/appointments", {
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
        date: "",
        time: "",
      });

      fetchAppointments();
      alert("Appointment booked.");
    } catch (err) {
      alert("Failed to book appointment. Please try again.");
      console.error(err);
    }
  };

  // Delete appointment
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this appointment?"
    );
    if (!confirmed) return;

    try {
      const res = await fetch(`http://localhost:5000/api/appointments/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        throw new Error("Delete failed");
      }
      fetchAppointments();
      alert("Appointment deleted.");
    } catch (err) {
      alert("Failed to delete appointment. Please try again.");
      console.error(err);
    }
  };

  // Update appointment (simple prompt)
  const handleUpdate = async (appointment) => {
    const newDoctor = prompt(
      "Enter new doctor name",
      appointment.doctorName
    );
    if (!newDoctor) return;

    try {
      const res = await fetch(
        `http://localhost:5000/api/appointments/${appointment._id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...appointment, doctorName: newDoctor }),
        }
      );

      if (!res.ok) {
        throw new Error("Update failed");
      }

      fetchAppointments();
      alert("Appointment updated.");
    } catch (err) {
      alert("Failed to update appointment. Please try again.");
      console.error(err);
    }
  };

  return (
    <>
      <Header />
      <div className="appointments-container">
        <Sidebar role={localStorage.getItem("role") || "Admin"} />

        <div className="appointments-content">
          <h1>Appointments</h1>

          {/* Add Appointment */}
          <form className="appointment-form" onSubmit={handleSubmit}>
            <h3>Schedule Appointment</h3>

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
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />

            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
            />

            <button type="submit">Book Appointment</button>
          </form>

          {/* Appointment List */}
          <div className="appointment-list">
            <h3>Appointment List</h3>

            <table>
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Doctor</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((app) => (
                  <tr key={app._id}>
                    <td>{app.patientName}</td>
                    <td>{app.doctorName}</td>
                    <td>{app.date}</td>
                    <td>{app.time}</td>
                    <td className="action-buttons">
                      <button onClick={() => handleUpdate(app)}>Edit</button>
                      <button onClick={() => handleDelete(app._id)}>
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

export default Appointments;
