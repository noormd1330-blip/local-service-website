
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Icon } from "@iconify/react";

const salonServices = [
  "Haircut",
  "Hair Styling",
  "Facial",
  "Hair Spa",
  "Makeup",
  "Beard Styling",
];

const timeSlots = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
];

const salons = [
  {
    id: 1,
    name: "Style Studio",
    address: "Salt Lake, Kolkata",
  },
  {
    id: 2,
    name: "Royal Beauty Salon",
    address: "Park Street, Kolkata",
  },
  {
    id: 3,
    name: "Classic Salon",
    address: "New Town, Kolkata",
  },
];

const SalonBookings = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const mode = searchParams.get("mode") || "salon";

  const [service, setService] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [date, setDate] = useState("");
  const [salon, setSalon] = useState("");
  const [slot, setSlot] = useState("");

  const handleBooking = (e) => {
    e.preventDefault();

    if (!service || !date || !slot) {
      alert("Please select service, date and time.");
      return;
    }

    if (mode === "salon" && !salon) {
      alert("Please select a salon.");
      return;
    }

    if (mode === "home" && !address) {
      alert("Please enter your address.");
      return;
    }

    alert("Booking request submitted successfully!");
  };

  return (
    <div className="min-h-screen bg-[#101010] text-white">

      {/* Booking Header */}
      <div className="border-b border-white/10">
        <div className="max-w-6xl mx-auto px-5 py-4 flex justify-between">
          <Link to="/service" className="text-amber-400 font-bold">
            <Icon icon="mdi:arrow-left" className="inline mr-2" />
            Services
          </Link>

          <span className="text-sm text-gray-400">
            Salon Booking
          </span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 py-10">

        {/* Heading */}
        <div className="mb-8">
          <p className="text-amber-400 text-xs font-bold tracking-widest">
            SONEXT SERVICES
          </p>

          <h1 className="text-3xl font-bold mt-2">
            Book Your Salon Service
          </h1>

          <p className="text-gray-400 text-sm mt-2">
            Choose your preferred booking experience.
          </p>
        </div>

        {/* Booking Mode */}
        <div className="grid sm:grid-cols-2 gap-4 mb-8">

          <button
            onClick={() => setSearchParams({ mode: "home" })}
            className={`p-5 rounded-xl border text-left transition ${
              mode === "home"
                ? "border-amber-400 bg-amber-400/10"
                : "border-white/10 bg-[#1b1b1b]"
            }`}
          >
            <Icon
              icon="mdi:home-heart"
              className="text-amber-400 text-3xl mb-3"
            />

            <h2 className="font-bold">Book at Home</h2>

            <p className="text-gray-400 text-xs mt-2">
              Professional will visit your home.
            </p>
          </button>

          <button
            onClick={() => setSearchParams({ mode: "salon" })}
            className={`p-5 rounded-xl border text-left transition ${
              mode === "salon"
                ? "border-amber-400 bg-amber-400/10"
                : "border-white/10 bg-[#1b1b1b]"
            }`}
          >
            <Icon
              icon="mdi:content-cut"
              className="text-amber-400 text-3xl mb-3"
            />

            <h2 className="font-bold">Visit Salon</h2>

            <p className="text-gray-400 text-xs mt-2">
              Choose a salon and check available slots.
            </p>
          </button>

        </div>

        {/* Booking Form + Image */}
        <div className="grid lg:grid-cols-2 gap-6">

          {/* Form */}
          <form
            onSubmit={handleBooking}
            className="bg-[#1b1b1b] border border-white/10 rounded-xl p-6 space-y-4"
          >

            <h2 className="text-xl font-bold">
              {mode === "home"
                ? "Book Home Service"
                : "Book at Salon"}
            </h2>

            <p className="text-gray-400 text-xs">
              {mode === "home"
                ? "Our professional will come to your doorstep."
                : "Choose your salon and reserve an available slot."}
            </p>

            {/* Service */}
            <div>
              <label className="text-sm">Select Service</label>

              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full mt-2 p-3 rounded-lg bg-[#101010] border border-white/10 outline-none"
              >
                <option value="">Choose salon service</option>

                {salonServices.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* Salon Selection */}
            {mode === "salon" && (
              <div>
                <label className="text-sm">Select Salon</label>

                <select
                  value={salon}
                  onChange={(e) => setSalon(e.target.value)}
                  className="w-full mt-2 p-3 rounded-lg bg-[#101010] border border-white/10 outline-none"
                >
                  <option value="">Choose a salon</option>

                  {salons.map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.name} - {item.address}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Customer Name */}
            <div>
              <label className="text-sm">Your Name</label>

              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full mt-2 p-3 rounded-lg bg-[#101010] border border-white/10 outline-none"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="text-sm">Phone Number</label>

              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter phone number"
                className="w-full mt-2 p-3 rounded-lg bg-[#101010] border border-white/10 outline-none"
              />
            </div>

            {/* Address only for Home */}
            {mode === "home" && (
              <div>
                <label className="text-sm">Home Address</label>

                <textarea
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter your complete address"
                  className="w-full mt-2 p-3 rounded-lg bg-[#101010] border border-white/10 outline-none"
                />
              </div>
            )}

            {/* Date */}
            <div>
              <label className="text-sm">Select Date</label>

              <input
                required
                type="date"
                min={new Date().toISOString().split("T")[0]}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full mt-2 p-3 rounded-lg bg-[#101010] border border-white/10 outline-none"
              />
            </div>

            {/* Time Slots */}
            <div>
              <label className="text-sm">
                {mode === "home"
                  ? "Choose Home Visit Time"
                  : "Available Salon Slots"}
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setSlot(time)}
                    className={`p-2 rounded-lg text-xs border ${
                      slot === time
                        ? "bg-amber-400 text-black border-amber-400"
                        : "border-white/10 bg-[#101010]"
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-amber-400 hover:bg-amber-500 text-black font-bold p-3 rounded-lg"
            >
              {mode === "home"
                ? "Request Home Booking →"
                : "Confirm Salon Appointment →"}
            </button>

          </form>

          {/* Right Side Image */}
          <div
            className="relative min-h-112.5 rounded-xl overflow-hidden bg-cover bg-center"
            style={{
              backgroundImage:
                "linear-gradient(to top,rgba(0,0,0,.95),transparent 75%),url('https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1000')"
            }}
          >
            <div className="absolute top-5 left-5 bg-amber-400 text-black px-3 py-1 rounded-full text-xs font-bold">
              <Icon icon="mdi:content-cut" className="inline mr-1" />
              Salon & Beauty
            </div>

            <div className="absolute bottom-8 left-6 right-6">

              <p className="text-green-400 text-sm mb-3">
                ● Booking available
              </p>

              <h2 className="text-3xl font-bold">
                {mode === "home"
                  ? "Beauty Services At Your Doorstep."
                  : "Experience Professional Salon Care."}
              </h2>

              <p className="text-gray-300 text-sm mt-3">
                {mode === "home"
                  ? "Get professional salon services in the comfort of your home."
                  : "Choose your favourite salon and book your preferred time."}
              </p>

            </div>
          </div>

        </div>

        {/* Services */}
        <div className="mt-12">
          <h2 className="text-xl font-bold">Popular Salon Services</h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-5">
            {salonServices.map((item) => (
              <button
                key={item}
                onClick={() => setService(item)}
                className={`p-4 rounded-lg border text-left ${
                  service === item
                    ? "border-amber-400 bg-amber-400/10"
                    : "border-white/10 bg-[#1b1b1b]"
                }`}
              >
                <Icon
                  icon="mdi:content-cut"
                  className="text-amber-400 text-2xl mb-3"
                />

                <p className="text-sm font-semibold">{item}</p>

                <p className="text-amber-400 text-xs mt-2">
                  Select service →
                </p>
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default SalonBookings;
