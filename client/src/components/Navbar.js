import { Link } from "react-router-dom";

function Navbar() {
   const userId = localStorage.getItem("userId");

const logout = () => {
  localStorage.removeItem("userId");
  window.location.href = "/login";
};

 return (
  <div className="flex justify-between items-center px-8 py-4 shadow-md bg-white">
    <h1 className="text-2xl font-bold text-blue-600">CampusStay</h1>

  <div className="space-x-6">
  <Link to="/">Home</Link>
  <Link to="/bookings">Bookings</Link>

  {userId ? (
    <button onClick={logout} className="text-red-500">
      Logout
    </button>
  ) : (
    <Link to="/login">Login</Link>
  )}
</div>
  </div>
);};


export default Navbar;