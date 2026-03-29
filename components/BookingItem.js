import React from "react";

function BookingItem({ booking, index, deleteBooking }) {
  const getHoursLeft = () => {
    const bookingTime = new Date(`${booking.date} ${booking.time}`);
    const now = new Date();
    const diff = (bookingTime - now) / (1000 * 60 * 60);
    return diff.toFixed(1);
  };

  return (
    <div style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
      <p><b>Name:</b> {booking.name}</p>
      <p><b>Phone:</b> {booking.phone}</p>
      <p><b>Table:</b> {booking.table}</p>
      <p><b>Guests:</b> {booking.guests}</p>
      <p><b>Date:</b> {booking.date}</p>
      <p><b>Time:</b> {booking.time}</p>
      <p><b>Hours Left:</b> {getHoursLeft()} hrs</p>

      <button onClick={() => deleteBooking(index)}>Delete</button>
    </div>
  );
}

export default BookingItem;