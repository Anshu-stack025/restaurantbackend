import React from "react";
import BookingItem from "./BookingItem";

function BookingList({ bookings, deleteBooking }) {
  return (
    <div>
      <h3>All Bookings</h3>

      {bookings.length === 0 && <p>No bookings yet</p>}

      {bookings.map((b, index) => (
        <BookingItem
          key={index}
          booking={b}
          index={index}
          deleteBooking={deleteBooking}
        />
      ))}
    </div>
  );
}

export default BookingList;