import React, { useEffect, useState } from "react";
import axios from "axios";

const StudentDashboard = () => {
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);

  const token = localStorage.getItem("token");

  // ✅ Proper useEffect (No warning)
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch all events
        const eventsRes = await axios.get(
          "http://localhost:5000/api/events"
        );
        setEvents(eventsRes.data);

        // Fetch my registrations
        const regRes = await axios.get(
          "http://localhost:5000/api/registrations/my",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setRegistrations(regRes.data);

      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    if (token) {
      fetchData();
    }
  }, [token]);

  // ✅ Register Event
  const handleRegister = async (eventId) => {
    try {
      await axios.post(
        "http://localhost:5000/api/registrations",
        { eventId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Refresh registrations after registering
      const regRes = await axios.get(
        "http://localhost:5000/api/registrations/my",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setRegistrations(regRes.data);

    } catch (error) {
      alert(error.response?.data?.message || "Error registering");
    }
  };

  // ✅ Check if already registered
  const isRegistered = (eventId) => {
    return registrations.some(
      (reg) => reg.event?._id === eventId
    );
  };

  // ✅ Status color
  const getStatusColor = (status) => {
    if (status === "Accepted") return "green";
    if (status === "Rejected") return "red";
    return "orange";
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Student Dashboard</h2>

      {/* Registration Summary */}
      <h3>Total Registrations: {registrations.length}</h3>

      <div style={{ display: "flex", gap: "30px", marginTop: "20px" }}>

        {/* ================= LEFT SIDE - ALL EVENTS ================= */}
        <div style={{ flex: 1 }}>
          <h3>All Events</h3>

          {events.map((event) => (
            <div
              key={event._id}
              style={{
                border: "1px solid #ddd",
                padding: "15px",
                marginBottom: "15px",
                borderRadius: "10px",
              }}
            >
              <h4>{event.title}</h4>
              <p>Date: {event.date}</p>

              {/* ✅ Event Image */}
              {event.image && (
                <img
                  src={`http://localhost:5000/uploads/${event.image}`}
                  alt={event.title}
                  width="200"
                  style={{ borderRadius: "8px" }}
                />
              )}

              <br />

              <button
                onClick={() => handleRegister(event._id)}
                disabled={isRegistered(event._id)}
                style={{
                  marginTop: "10px",
                  padding: "8px 12px",
                  border: "none",
                  borderRadius: "6px",
                  backgroundColor: isRegistered(event._id)
                    ? "gray"
                    : "#007bff",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                {isRegistered(event._id)
                  ? "Already Registered"
                  : "Register"}
              </button>
            </div>
          ))}
        </div>

        {/* ================= RIGHT SIDE - MY REGISTRATIONS ================= */}
        <div style={{ flex: 1 }}>
          <h3>My Registrations</h3>

          {registrations.map((reg) => (
            <div
              key={reg._id}
              style={{
                border: "1px solid #ddd",
                padding: "15px",
                marginBottom: "15px",
                borderRadius: "10px",
              }}
            >
              <h4>{reg.event?.title}</h4>

              {/* ✅ Show image in registrations */}
              {reg.event?.image && (
                <img
                  src={`http://localhost:5000/uploads/${reg.event.image}`}
                  alt={reg.event.title}
                  width="150"
                  style={{ borderRadius: "6px" }}
                />
              )}

              <p>
                Status:{" "}
                <span
                  style={{
                    color: getStatusColor(reg.status),
                    fontWeight: "bold",
                  }}
                >
                  {reg.status}
                </span>
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default StudentDashboard;


// import React, { useEffect, useState } from "react";
// import axios from "axios";

// function StudentDashboard() {
//   const [events, setEvents] = useState([]);
//   const [registrations, setRegistrations] = useState([]);
//   const token = localStorage.getItem("studentToken");

//   // Fetch all events
//   const fetchEvents = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/events");
//       setEvents(res.data);
//     } catch (err) {
//       console.error("Error fetching events", err);
//     }
//   };

//   // Fetch my registrations
//   const fetchRegistrations = async () => {
//     try {
//       const res = await axios.get(
//         "http://localhost:5000/api/registrations/my",
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );
//       setRegistrations(res.data);
//     } catch (err) {
//       console.error("Error fetching registrations", err);
//     }
//   };

//   // Register for event
//   const handleRegister = async (eventId) => {
//     try {
//       await axios.post(
//         "http://localhost:5000/api/registrations",
//         { eventId },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       alert("Registered Successfully");
//       fetchRegistrations();
//     } catch (err) {
//       console.error("Registration failed", err);
//       alert("Already Registered or Error");
//     }
//   };

//   useEffect(() => {
//     fetchEvents();
//     fetchRegistrations();
//   }, []);

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Student Dashboard</h2>

//       {events.map((event) => {
//         const registration = registrations.find(
//           (reg) => reg.event._id === event._id
//         );

//         return (
//           <div
//             key={event._id}
//             style={{
//               border: "1px solid gray",
//               padding: "15px",
//               marginBottom: "15px",
//               borderRadius: "8px",
//             }}
//           >
//             <h3>{event.title}</h3>
//             <p>{event.description}</p>
//             <p>Date: {event.date}</p>

//             {registration ? (
//               <p>Status: {registration.status}</p>
//             ) : (
//               <button onClick={() => handleRegister(event._id)}>
//                 Register
//               </button>
//             )}
//           </div>
//         );
//       })}
//     </div>
//   );
// }

// export default StudentDashboard;
