import { Routes, Route } from "react-router-dom";
import Home from "./components/Pages/Home";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Service from "./components/Pages/Service";
import About from "./components/Pages/About";
import CustomerRegistration from "./components/CustomerRegistration";
import ProfessionalRegistration from "./components/ProfessionalRegistration";

import Contact from "./components/Pages/Contact";
import Login from "./components/Pages/Login";
import Register from "./components/Pages/Register";
import ForBusiness from "./components/ForBusiness";


import MechanicBooking from "./components/Pages/Booking/MechanicBooking";
import Electrician from "./components/Pages/Booking/Electrician";
import HomeCleaning from "./components/Pages/Booking/HomeCleaning";
import Carpentry from "./components/Pages/Booking/Carpenter";
import Cooking from "./components/Pages/Booking/Cooking";
import SalonBookings from "./components/Pages/Booking/SalonBookings";
import TeacherBooking from "./components/Pages/Booking/TeacherBooking";
import Masonry from "./components/Pages/Booking/Masonry";

const App = () => {
  return (
    <div className="w-full min-h-screen overflow-x-hidden flex flex-col bg-white text-black">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/service" element={<Service />} />
          <Route path="/about" element={<About />} />

          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/register/customer" element={<CustomerRegistration />} />

          <Route
            path="/register/professional"
            element={<ProfessionalRegistration />}
          />
          <Route path="/forbusiness" element={<ForBusiness />} />
          <Route path="/salon-booking" element={<SalonBookings />} />
          
         
          <Route path="/mechanic-booking" element={<MechanicBooking />} />
          <Route path="/electrician" element={<Electrician />} />
          <Route path="/home-cleaning" element={<HomeCleaning />} />
          <Route path="/carpentry" element={<Carpentry />} />
          <Route path="/cooking" element={<Cooking />} />
          <Route path="/teacher-booking" element={<TeacherBooking />} />
          <Route path="/masonry" element={<Masonry />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;
