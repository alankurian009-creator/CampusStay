import { useEffect, useState } from "react";
import axios from "axios";

function Bookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    axios.get("/api/bookings").then((res) => {
      setBookings(res.data);
    });
  }, []);

  return (
    <div>
      <h1>Your Bookings</h1>

      {bookings.map((b) => (
        <div key={b._id}>
          <h3>{b.room.title}</h3>
          <p>{b.room.location}</p>
        </div>
      ))}
    </div>
  );
}

export default Bookings;