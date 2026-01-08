import React, { useState } from "react";

function App() { const [formData, setFormData] = useState({ donorName: "", item: "", quantity: "", location: "", contact: "", });

const [donations, setDonations] = useState([]);

const handleChange = (e) => { setFormData({ ...formData, [e.target.name]: e.target.value }); };

const handleSubmit = (e) => { e.preventDefault(); setDonations([...donations, formData]); setFormData({ donorName: "", item: "", quantity: "", location: "", contact: "", }); };

return ( <div style={styles.container}> <h1 style={styles.heading}>🤝 Share to Care</h1> <p style={styles.tagline}> Donate surplus items to nearby NGOs & orphanages 💖 </p>

<form onSubmit={handleSubmit} style={styles.form}>
    <input
      type="text"
      name="donorName"
      placeholder="Donor Name"
      value={formData.donorName}
      onChange={handleChange}
      required
      style={styles.input}
    />

    <input
      type="text"
      name="item"
      placeholder="Item to Donate"
      value={formData.item}
      onChange={handleChange}
      required
      style={styles.input}
    />

    <input
      type="number"
      name="quantity"
      placeholder="Quantity"
      value={formData.quantity}
      onChange={handleChange}
      required
      style={styles.input}
    />

    <input
      type="text"
      name="location"
      placeholder="Pickup Location"
      value={formData.location}
      onChange={handleChange}
      required
      style={styles.input}
    />

    <input
      type="text"
      name="contact"
      placeholder="Contact Number"
      value={formData.contact}
      onChange={handleChange}
      required
      style={styles.input}
    />

    <button type="submit" style={styles.button}>
      Submit Donation
    </button>
  </form>

  <h2 style={styles.subHeading}>📦 Donation List</h2>

  {donations.length === 0 ? (
    <p>No donations yet.</p>
  ) : (
    <table style={styles.table}>
      <thead>
        <tr>
          <th>Name</th>
          <th>Item</th>
          <th>Qty</th>
          <th>Location</th>
          <th>Contact</th>
        </tr>
      </thead>
      <tbody>
        {donations.map((donation, index) => (
          <tr key={index}>
            <td>{donation.donorName}</td>
            <td>{donation.item}</td>
            <td>{donation.quantity}</td>
            <td>{donation.location}</td>
            <td>{donation.contact}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )}
</div>

); }

const styles = { container: { fontFamily: "Arial, sans-serif", padding: "20px", maxWidth: "700px", margin: "auto", backgroundColor: "#f9fff9", }, heading: { textAlign: "center", color: "#2e7d32", }, tagline: { textAlign: "center", marginBottom: "20px", }, form: { display: "flex", flexDirection: "column", gap: "10px", }, input: { padding: "10px", borderRadius: "5px", border: "1px solid #ccc", }, button: { padding: "10px", backgroundColor: "#2e7d32", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", }, subHeading: { marginTop: "30px", }, table: { width: "100%", borderCollapse: "collapse", marginTop: "10px", }, };

export default App;