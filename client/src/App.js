import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import BookRoom from "./pages/BookRoom";
import Login from "./pages/Login";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Bookings from "./pages/Bookings";


function App() {
  return (
    <BrowserRouter>
     <Navbar />
      <Routes>
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/" element={<Home />} />
        <Route path="/book/:id" element={<BookRoom />} />
         <Route path="/login" element={<Login />} />
      </Routes>
     
      <Footer/>
    </BrowserRouter>
  );
}

export default App;
