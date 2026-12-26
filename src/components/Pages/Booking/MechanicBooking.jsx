
import { useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";

const MechanicBooking = () => {

  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const services = [
    "Car Repair",
    "Bike Servicing",
    "Engine Repair",
    "Battery Check",
  ];

  return (
    <div className="min-h-screen bg-[#111] text-white">

      <div className="max-w-7xl mx-auto p-5">

        <Link to="/" className="text-2xl font-bold text-amber-400">
          Sonext
        </Link>

        <div className="grid lg:grid-cols-2 gap-10 mt-8">

          {/* LEFT SIDE */}
          <div className="bg-[#1c1c1c] p-6 sm:p-8 rounded-3xl">

            <Icon
              icon="mdi:car-wrench"
              className="text-amber-400 text-5xl mb-4"
            />

            <h1 className="text-3xl font-bold">
              Book a Mechanic
            </h1>

            <p className="text-gray-400 mt-2 mb-7">
              Professional car and bike repair services.
            </p>

            <h2 className="font-semibold mb-4">
              Select Your Repair Service
            </h2>

            <div className="grid grid-cols-2 gap-3">

              {services.map((item) => (
                <button
                  key={item}
                  onClick={() => setService(item)}
                  className={`p-4 rounded-xl border ${
                    service === item
                      ? "border-amber-400 text-amber-400 bg-amber-400/10"
                      : "border-gray-700"
                  }`}
                >
                  {item}
                </button>
              ))}

            </div>

            <div className="mt-7 space-y-5">

              <div>
                <label className="block mb-2">Appointment Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full p-3 rounded-xl bg-[#292929] border border-gray-700 [color-scheme-dark]"
                />
              </div>

              <div>
                <label className="block mb-2">Select Time</label>
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full p-3 rounded-xl bg-[#292929] border border-gray-700"
                >
                  <option value="">Choose Time</option>
                  <option>09:00 AM</option>
                  <option>11:00 AM</option>
                  <option>02:00 PM</option>
                  <option>04:00 PM</option>
                </select>
              </div>

              <input
                placeholder="Your Full Name"
                className="w-full p-3 rounded-xl bg-[#292929] border border-gray-700"
              />

              <input
                placeholder="Mobile Number"
                className="w-full p-3 rounded-xl bg-[#292929] border border-gray-700"
              />

              <textarea
                placeholder="Describe your vehicle problem..."
                rows="3"
                className="w-full p-3 rounded-xl bg-[#292929] border border-gray-700"
              />

              <button
                onClick={() => alert("Booking request submitted")}
                className="w-full bg-amber-400 text-black font-bold p-4 rounded-xl"
              >
                Book Mechanic Appointment →
              </button>

            </div>
          </div>

          {/* RIGHT SIDE IMAGE */}
          <div className="relative min-h-150 rounded-3xl overflow-hidden">

            <img
              src="https://i.pinimg.com/736x/dd/28/23/dd28234ec6e91fc466b8f80bb8989d5f.jpg"
              alt="Mechanic Service"
              className="absolute inset-0 w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent" />

            <div className="absolute bottom-10 left-8">
              <p className="text-amber-400 font-semibold">
                SONEXT PROFESSIONAL SERVICES
              </p>

              <h2 className="text-4xl font-bold mt-3">
                Expert Mechanic.
                <br />
                At Your Doorstep.
              </h2>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default MechanicBooking;
