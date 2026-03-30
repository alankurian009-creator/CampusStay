import { useParams } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";

function BookRoom() {
  
const [room, setRoom] = useState(null);
const [fromDate, setFromDate] = useState("");
const [toDate, setToDate] = useState("");
useEffect(() => {
  axios.get(`/api/rooms/${id}`).then((res) => {
    setRoom(res.data);
  });
}, [id]);
  const { id } = useParams(); 

const handleBooking = async () => {
  const userId = localStorage.getItem("userId");

  await axios.post("/api/bookings", {
    user: userId,
    room: id,
    fromDate,
    toDate,
    totalPrice: room.price
  });

  alert("Room Booked!");
};


if (!room) {
  return <h2 className="text-center mt-10">Loading room...</h2>;
}
 return (
  <div className="flex flex-col items-center mt-10">

    <div className="shadow-lg rounded-xl p-6 w-80">

      <img
        src={room.image || "https://source.unsplash.com/400x300/?room"}
        alt=""
        className="h-40 w-full object-cover rounded-lg"
      />

      <h2 className="text-xl font-bold mt-3">{room.title}</h2>
      <p className="text-gray-500">{room.location}</p>
      <p className="text-green-600 font-bold">₹{room.price}/day</p>

      <p className="text-sm text-gray-400 mt-1">Select your stay dates</p>

      <input
        type="date"
        className="border p-2 w-full mt-3"
        onChange={(e) => setFromDate(e.target.value)}
      />

      <input
        type="date"
        className="border p-2 w-full mt-3"
        onChange={(e) => setToDate(e.target.value)}
      />

      <button
        onClick={handleBooking}
        className="bg-blue-600 text-white w-full py-2 mt-4 rounded-lg"
      >
        Confirm Booking
      </button>

    </div>

  </div>
);
}

export default BookRoom;