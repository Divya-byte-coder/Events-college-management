import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const navigate = useNavigate();

  // Event States
  const [events, setEvents] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    time: "",
    venue: "",
    description: "",
    image: null
  });

  // Student Registrations States
  const [registrations, setRegistrations] = useState([]);

  // Fetch Events
  const fetchEvents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/events");
      setEvents(res.data);
    } catch (error) {
      console.error("Fetch Events Error:", error);
    }
  };

  // Fetch Student Registrations
  const fetchRegistrations = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/registrations");
      setRegistrations(res.data);
    } catch (error) {
      console.error("Fetch Registrations Error:", error);
    }
  };

  useEffect(() => {
    fetchEvents();
    fetchRegistrations();
  }, []);

  // Handle Input Change
  const handleChange = (e) => {
    if (e.target.name === "image") {
      setFormData({ ...formData, image: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  // Add or Update Event
  const handleAddEvent = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("name", formData.name);
    data.append("date", formData.date);
    data.append("time", formData.time);
    data.append("venue", formData.venue);
    data.append("description", formData.description);
    if (formData.image) data.append("image", formData.image);

    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/events/${editingId}`, data, {
          headers: { "Content-Type": "multipart/form-data" }
        });
        alert("Event Updated Successfully");
      } else {
        await axios.post("http://localhost:5000/api/events", data, {
          headers: { "Content-Type": "multipart/form-data" }
        });
        alert("Event Added Successfully");
      }
      setFormData({ name: "", date: "", time: "", venue: "", description: "", image: null });
      setEditingId(null);
      fetchEvents();
    } catch (error) {
      console.error("Save Event Error:", error);
    }
  };

  // Edit Event
  const handleEdit = (event) => {
    setFormData({
      name: event.name,
      date: event.date,
      time: event.time,
      venue: event.venue,
      description: event.description,
      image: null
    });
    setEditingId(event._id);
  };

  // Delete Event
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/events/${id}`);
      fetchEvents();
    } catch (error) {
      console.error("Delete Event Error:", error);
    }
  };

  // Update Registration Status
  const handleStatusChange = async (id, status) => {
    try {
      await axios.put(`http://localhost:5000/api/registrations/${id}`, { status });
      fetchRegistrations();
      alert(`Registration ${status}`);
    } catch (err) {
      console.error("Update Registration Error:", err);
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/admin-login");
  };

  return (
    <div className="dashboard-container">

      {/* Header */}
      <div className="dashboard-header">
        <h2>Admin Dashboard</h2>
        <button onClick={handleLogout}>Logout</button>
      </div>

      <div className="dashboard-content">

        {/* Event Form */}
        <div className="event-form">
          <h3>{editingId ? "Edit Event" : "Add New Event"}</h3>
          <form onSubmit={handleAddEvent}>
            <input type="text" name="name" placeholder="Event Name" value={formData.name} onChange={handleChange} required />
            <input type="date" name="date" value={formData.date} onChange={handleChange} required />
            <input type="time" name="time" value={formData.time} onChange={handleChange} required />
            <input type="text" name="venue" placeholder="Venue" value={formData.venue} onChange={handleChange} required />
            <textarea name="description" placeholder="Event Description" value={formData.description} onChange={handleChange} required></textarea>
            <input type="file" name="image" onChange={handleChange} />
            <button type="submit">{editingId ? "Update Event" : "Add Event"}</button>
          </form>
        </div>

        {/* Event List */}
        <div className="event-list">
          <h3>All Events</h3>
          {events.length === 0 ? <p>No events added yet.</p> :
            events.map(event => (
              <div key={event._id} className="event-card">
                <h4>{event.name}</h4>
                <p><strong>Date:</strong> {event.date}</p>
                <p><strong>Time:</strong> {event.time}</p>
                <p><strong>Venue:</strong> {event.venue}</p>
                <p>{event.description}</p>
                {event.image && <img src={`http://localhost:5000/uploads/${event.image}`} alt="Event" width="200" />}
                <div style={{ marginTop: "10px" }}>
                  <button onClick={() => handleEdit(event)}>Edit</button>
                  <button onClick={() => handleDelete(event._id)} style={{ marginLeft: "10px" }}>Delete</button>
                </div>
              </div>
            ))
          }
        </div>

        {/* Student Registrations */}
        <div className="registration-list">
          <h3>Student Registrations</h3>
          {registrations.length === 0 ? <p>No registrations yet.</p> :
            registrations.map(reg => (
              <div key={reg._id} className="registration-card">
                <p><strong>Student:</strong> {reg.studentName} ({reg.studentEmail})</p>
                <p><strong>Event:</strong> {reg.eventId.name}</p>
                <p><strong>Status:</strong> {reg.status}</p>
                {reg.status === "Pending" && (
                  <div>
                    <button onClick={() => handleStatusChange(reg._id, "Accepted")}>Accept</button>
                    <button onClick={() => handleStatusChange(reg._id, "Rejected")} style={{ marginLeft: "10px" }}>Reject</button>
                  </div>
                )}
              </div>
            ))
          }
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
// import React, { useState, useEffect, useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { ThemeContext } from "../context/ThemeContext";
// import "./AdminDashboard.css";

// const AdminDashboard = () => {
//   const navigate = useNavigate();
//   const { darkMode, setDarkMode } = useContext(ThemeContext);

//   // Event States
//   const [events, setEvents] = useState([]);
//   const [editingId, setEditingId] = useState(null);
//   const [formData, setFormData] = useState({
//     name: "",
//     date: "",
//     time: "",
//     venue: "",
//     description: "",
//     image: null
//   });

//   // Student Registrations States
//   const [registrations, setRegistrations] = useState([]);
//   const [showSettings, setShowSettings] = useState(false);

//   // ✅ Fetch Events
//   const fetchEvents = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/events");
//       setEvents(res.data);
//     } catch (error) {
//       console.error("Fetch Events Error:", error);
//     }
//   };

//   // ✅ Fetch Student Registrations
//   const fetchRegistrations = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/registrations");
//       setRegistrations(res.data);
//     } catch (error) {
//       console.error("Fetch Registrations Error:", error);
//     }
//   };

//   useEffect(() => {
//     fetchEvents();
//     fetchRegistrations();
//   }, []);

//   // ✅ Handle Input Change
//   const handleChange = (e) => {
//     if (e.target.name === "image") {
//       setFormData({ ...formData, image: e.target.files[0] });
//     } else {
//       setFormData({ ...formData, [e.target.name]: e.target.value });
//     }
//   };

//   // ✅ Add or Update Event
//   const handleAddEvent = async (e) => {
//     e.preventDefault();

//     const data = new FormData();
//     data.append("name", formData.name);
//     data.append("date", formData.date);
//     data.append("time", formData.time);
//     data.append("venue", formData.venue);
//     data.append("description", formData.description);
//     if (formData.image) data.append("image", formData.image);

//     try {
//       if (editingId) {
//         await axios.put(`http://localhost:5000/api/events/${editingId}`, data, {
//           headers: { "Content-Type": "multipart/form-data" }
//         });
//         alert("Event Updated Successfully");
//       } else {
//         await axios.post("http://localhost:5000/api/events", data, {
//           headers: { "Content-Type": "multipart/form-data" }
//         });
//         alert("Event Added Successfully");
//       }

//       setFormData({ name: "", date: "", time: "", venue: "", description: "", image: null });
//       setEditingId(null);
//       fetchEvents();
//     } catch (error) {
//       console.error("Save Event Error:", error);
//     }
//   };

//   // ✅ Edit Event
//   const handleEdit = (event) => {
//     setFormData({
//       name: event.name,
//       date: event.date,
//       time: event.time,
//       venue: event.venue,
//       description: event.description,
//       image: null
//     });
//     setEditingId(event._id);
//   };

//   // ✅ Delete Event
//   const handleDelete = async (id) => {
//     try {
//       await axios.delete(`http://localhost:5000/api/events/${id}`);
//       fetchEvents();
//     } catch (error) {
//       console.error("Delete Event Error:", error);
//     }
//   };

//   // ✅ Update Registration Status
//   const handleStatusChange = async (id, status) => {
//     try {
//       await axios.put(`http://localhost:5000/api/registrations/${id}`, { status });
//       fetchRegistrations();
//       alert(`Registration ${status}`);
//     } catch (err) {
//       console.error("Update Registration Error:", err);
//     }
//   };

//   // ✅ Logout
//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     navigate("/admin-login");
//   };

//   return (
//     <div className="dashboard-container">

//       {/* Header */}
//       <div className="dashboard-header">
//         <h2>Admin Dashboard</h2>

//         <div style={{ display: "flex", gap: "10px" }}>
//           <button onClick={() => setShowSettings(!showSettings)}>⚙ Settings</button>
//           <button onClick={handleLogout}>Logout</button>
//         </div>
//       </div>

//       Settings Panel
//       {showSettings && (
//         <div className="settings-panel">
//           <h3>👤 Profile</h3>
//           <p><strong>Name:</strong> Admin User</p>
//           <p><strong>Email:</strong> admin@example.com</p>

//           <hr />

//           <h3>🌙 Theme Settings</h3>
//           <button onClick={() => setDarkMode(!darkMode)}>
//             {darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
//           </button>
//         </div>
//       )}

//       <div className="dashboard-content">

//         {/* Event Form */}
//         <div className="event-form">
//           <h3>{editingId ? "Edit Event" : "Add New Event"}</h3>

//           <form onSubmit={handleAddEvent}>
//             <input type="text" name="name" placeholder="Event Name" value={formData.name} onChange={handleChange} required />
//             <input type="date" name="date" value={formData.date} onChange={handleChange} required />
//             <input type="time" name="time" value={formData.time} onChange={handleChange} required />
//             <input type="text" name="venue" placeholder="Venue" value={formData.venue} onChange={handleChange} required />
//             <textarea name="description" placeholder="Event Description" value={formData.description} onChange={handleChange} required></textarea>
//             <input type="file" name="image" onChange={handleChange} />
//             <button type="submit">{editingId ? "Update Event" : "Add Event"}</button>
//           </form>
//         </div>

//         {/* Event List */}
//         <div className="event-list">
//           <h3>All Events</h3>
//           {events.length === 0 ? <p>No events added yet.</p> :
//             events.map(event => (
//               <div key={event._id} className="event-card">
//                 <h4>{event.name}</h4>
//                 <p><strong>Date:</strong> {event.date}</p>
//                 <p><strong>Time:</strong> {event.time}</p>
//                 <p><strong>Venue:</strong> {event.venue}</p>
//                 <p>{event.description}</p>
//                 {event.image && <img src={`http://localhost:5000/uploads/${event.image}`} alt="Event" width="200" />}
//                 <div style={{ marginTop: "10px" }}>
//                   <button onClick={() => handleEdit(event)}>Edit</button>
//                   <button onClick={() => handleDelete(event._id)} style={{ marginLeft: "10px" }}>Delete</button>
//                 </div>
//               </div>
//             ))
//           }
//         </div>

//         {/* Student Registrations */}
//         <div className="registration-list">
//           <h3>Student Registrations</h3>
//           {registrations.length === 0 ? <p>No registrations yet.</p> :
//             registrations.map(reg => (
//               <div key={reg._id} className="registration-card">
//                 <p><strong>Student:</strong> {reg.studentName} ({reg.studentEmail})</p>
//                 <p><strong>Event:</strong> {reg.eventId.name}</p>
//                 <p><strong>Status:</strong> {reg.status}</p>
//                 {reg.status === "Pending" && (
//                   <div>
//                     <button onClick={() => handleStatusChange(reg._id, "Accepted")}>Accept</button>
//                     <button onClick={() => handleStatusChange(reg._id, "Rejected")} style={{ marginLeft: "10px" }}>Reject</button>
//                   </div>
//                 )}
//               </div>
//             ))
//           }
//         </div>

//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;
