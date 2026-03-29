import React, { useState } from "react";

function BookingForm({ addBooking }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    table: "",
    guests: "",
    date: "",
    time: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.phone) {
      alert("Please fill required fields");
      return;
    }

    addBooking(form);

    setForm({
      name: "",
      phone: "",
      table: "",
      guests: "",
      date: "",
      time: "",
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add Booking</h3>

      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
      <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
      <input name="table" placeholder="Table No" value={form.table} onChange={handleChange} />
      <input name="guests" placeholder="Guests" value={form.guests} onChange={handleChange} />
      <input type="date" name="date" value={form.date} onChange={handleChange} />
      <input type="time" name="time" value={form.time} onChange={handleChange} />

      <button type="submit">Book</button>
    </form>
  );
}

export default BookingForm;