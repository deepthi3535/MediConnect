import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Billing() {
  const [bills, setBills] = useState([]);
  const [formData, setFormData] = useState({
    patientName: "",
    service: "",
    amount: "",
    paymentMethod: "",
  });

  // Fetch bills
  const fetchBills = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/billing");
      if (!res.ok) {
        throw new Error("Failed to load bills.");
      }
      const data = await res.json();
      setBills(data);
    } catch (err) {
      alert("Unable to fetch billing data. Please try again.");
      console.error(err);
    }
  };

  useEffect(() => {
    fetchBills();
  }, []);

  // Handle input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add bill
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/billing", {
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
        service: "",
        amount: "",
        paymentMethod: "",
      });

      fetchBills();
      alert("Bill generated successfully.");
    } catch (err) {
      alert("Failed to generate bill. Please try again.");
      console.error(err);
    }
  };

  // Delete bill
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this bill?"
    );
    if (!confirmed) return;

    try {
      const res = await fetch(`http://localhost:5000/api/billing/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        throw new Error("Delete failed");
      }
      fetchBills();
      alert("Bill deleted.");
    } catch (err) {
      alert("Failed to delete bill. Please try again.");
      console.error(err);
    }
  };

  // Update bill (simple prompt)
  const handleUpdate = async (bill) => {
    const newAmount = prompt("Enter new amount", bill.amount);
    if (!newAmount) return;

    try {
      const res = await fetch(`http://localhost:5000/api/billing/${bill._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...bill, amount: newAmount }),
      });

      if (!res.ok) {
        throw new Error("Update failed");
      }

      fetchBills();
      alert("Bill updated.");
    } catch (err) {
      alert("Failed to update bill. Please try again.");
      console.error(err);
    }
  };

  return (
    <>
      <Header />
      <div className="billing-container">
        <Sidebar role={localStorage.getItem("role") || "Billing"} />

        <div className="billing-content">
          <h1>Billing</h1>

          {/* Billing Form */}
          <form className="billing-form" onSubmit={handleSubmit}>
            <h3>Create Bill</h3>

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
              name="service"
              placeholder="Service"
              value={formData.service}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="amount"
              placeholder="Amount"
              value={formData.amount}
              onChange={handleChange}
              required
            />

            <select
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleChange}
              required
            >
              <option value="">Select Payment Method</option>
              <option>Cash</option>
              <option>Card</option>
              <option>UPI</option>
            </select>

            <button type="submit">Generate Bill</button>
          </form>

          {/* Billing List */}
          <div className="billing-list">
            <h3>Billing Records</h3>

            <table>
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Service</th>
                  <th>Amount</th>
                  <th>Payment</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bills.map((bill) => (
                  <tr key={bill._id}>
                    <td>{bill.patientName}</td>
                    <td>{bill.service}</td>
                    <td>₹{bill.amount}</td>
                    <td>{bill.paymentMethod}</td>
                    <td className="action-buttons">
                      <button onClick={() => handleUpdate(bill)}>Edit</button>
                      <button onClick={() => handleDelete(bill._id)}>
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

export default Billing;
