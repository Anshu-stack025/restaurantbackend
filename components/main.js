import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify'; // [cite: 43, 44]
import 'react-toastify/dist/ReactToastify.css';

function main() {
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        const res = await axios.get('http://localhost:5000/api/bookings');
        setBookings(res.data);
    };

    // Calculation Logic: Hours Until Reservation [cite: 24, 25]
    const calculateHoursUntil = (date, time) => {
        const reservationDateTime = new Date(`${date.split('T')[0]}T${time}`);
        const now = new Date();
        const diffInMs = reservationDateTime - now;
        const diffInHours = diffInMs / (1000 * 60 * 60);
        return diffInHours > 0 ? `${diffInHours.toFixed(1)} hrs` : "Passed";
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to cancel this booking?")) { // [cite: 42]
            await axios.delete(`http://localhost:5000/api/bookings/${id}`);
            toast.success("Booking Deleted Successfully!"); // [cite: 44]
            fetchBookings();
        }
    };

    return (
        <div className="container mt-5">
            <h2>Restaurant Table Bookings [cite: 1]</h2>
            <ToastContainer />
            <table className="table table-bordered mt-3">
                <thead className="table-dark">
                    <tr>
                        <th>Customer</th>
                        <th>Table</th>
                        <th>Date & Time</th>
                        <th>Hours Until [cite: 24]</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {bookings.map(b => (
                        <tr key={b.booking_id}>
                            <td>{b.customer_name}</td>
                            <td>{b.table_number}</td>
                            <td>{b.booking_date.split('T')[0]} at {b.booking_time}</td>
                            <td className="fw-bold text-primary">
                                {calculateHoursUntil(b.booking_date, b.booking_time)}
                            </td>
                            <td>{b.status}</td>
                            <td>
                                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(b.booking_id)}>Cancel</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default main;