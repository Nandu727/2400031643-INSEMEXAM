import React, { useState } from "react";
import "./App.css";

// Predefined Events
const eventsData = [
  { date: "2025-10-10", title: "Team Meeting", description: "Monthly sync with project team." },
  { date: "2025-10-15", title: "Client Call", description: "Call with new client to discuss requirements." },
  { date: "2025-10-20", title: "Presentation", description: "Final project presentation at office." },
  { date: "2025-11-05", title: "Workshop", description: "React development workshop for beginners." },
  { date: "2025-11-12", title: "Hackathon", description: "University-level hackathon event." },
];

function App() {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState(null);
  const [events, setEvents] = useState([]);

  // Calculate total days in current month
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  // Handle date click
  const handleDateClick = (day) => {
    const selected = new Date(currentYear, currentMonth, day)
      .toISOString()
      .split("T")[0];
    setSelectedDate(selected);
    setEvents(eventsData.filter((event) => event.date === selected));
  };

  // Go to previous month
  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
    setSelectedDate(null);
    setEvents([]);
  };

  // Go to next month
  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
    setSelectedDate(null);
    setEvents([]);
  };

  // Get month name
  const monthName = new Date(currentYear, currentMonth).toLocaleString("default", {
    month: "long",
  });

  return (
    <div className="calendar-container">
      <h2>
        {monthName} {currentYear}
      </h2>

      {/* Month Navigation */}
      <div className="nav-buttons">
        <button onClick={handlePrevMonth}>⏮️ Previous</button>
        <button onClick={handleNextMonth}>Next ⏭️</button>
      </div>

      {/* Calendar Grid */}
      <div className="calendar-grid">
        {[...Array(daysInMonth)].map((_, i) => {
          const day = i + 1;
          const dateStr = new Date(currentYear, currentMonth, day)
            .toISOString()
            .split("T")[0];
          const isSelected = dateStr === selectedDate;

          return (
            <button
              key={day}
              className={`day ${isSelected ? "selected" : ""}`}
              onClick={() => handleDateClick(day)}
            >
              {day}
            </button>
          );
        })}
      </div>

      {/* Event Section */}
      <div className="events">
        {selectedDate ? (
          events.length > 0 ? (
            events.map((event, index) => (
              <div key={index} className="event-card">
                <h3>{event.title}</h3>
                <p>{event.description}</p>
              </div>
            ))
          ) : (
            <p>No events on this date.</p>
          )
        ) : (
          <p>Click a date to see events.</p>
        )}
      </div>
    </div>
  );
}

export default App;
