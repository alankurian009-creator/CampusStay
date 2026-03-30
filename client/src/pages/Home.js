import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Home() {
    const [rooms, setRooms] = useState([]);
const [loading, setLoading] = useState(true);
const [search, setSearch] = useState("");
  

  useEffect(() => {
  axios.get("/api/rooms").then((res) => {
    setRooms(res.data);
    setLoading(false);
  });
}, []);


if (loading) {
  return <h2 className="text-center mt-10">Loading rooms...</h2>;
  
}


return (
  <div>

    {/* 🔥 HERO */}
    <div className="flex flex-col md:flex-row items-center justify-between px-6 py-10">
      <div className="max-w-md">
        <h1 className="text-4xl font-bold">Find Rooms Near Your Campus 🏠</h1>
        <p className="text-gray-500 mt-4">
          Book affordable student rooms easily with CampusStay.
        </p>
      </div>

      <img
        src="https://source.unsplash.com/400x400/?student"
        alt=""
        className="w-72 mt-6 md:mt-0 rounded-xl"
      />
    </div>

    {/* 🔥 ROOMS GRID */}
    <div className="px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {rooms.map((room) => (
        <div
          key={room._id}
         className="shadow-md rounded-xl hover:shadow-xl transition duration-300"
        >
          <img
           loading="lazy" 
            src={room.image || "https://source.unsplash.com/400x300/?room"}
            className="h-40 w-full object-cover rounded"
          />

          <h2 className="font-semibold mt-2">{room.title}</h2>
          <p className="text-gray-500">{room.location}</p>
          <p className="text-green-600 font-bold">₹{room.price}</p>
        </div>
      ))}
    </div>

    {/* 🔥 FEATURES SECTION */}
    <div className="px-6 mt-16">
      <h2 className="text-2xl font-bold text-center mb-6">
        Why Choose CampusStay?
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="p-6 shadow rounded-xl text-center">
          <h3 className="font-semibold">Affordable Rooms</h3>
          <p className="text-gray-500 text-sm mt-2">
            Budget-friendly options for students
          </p>
        </div>

        <div className="p-6 shadow rounded-xl text-center">
          <h3 className="font-semibold">Easy Booking</h3>
          <p className="text-gray-500 text-sm mt-2">
            Book rooms in seconds
          </p>
        </div>

        <div className="p-6 shadow rounded-xl text-center">
          <h3 className="font-semibold">Trusted Listings</h3>
          <p className="text-gray-500 text-sm mt-2">
            Verified rooms near colleges
          </p>
        </div>

      </div>
    </div>

  </div>
)};
export default Home