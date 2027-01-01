import { Icon } from "@iconify/react";
import { useState } from "react";

const Masonry = [
  { name: "Brick Wall Construction", icon: "mdi:wall" },
  { name: "Wall Plastering", icon: "mdi:wall-sconce-flat" },
  { name: "Tile Installation", icon: "mdi:floor-plan" },
  { name: "Wall Repair", icon: "mdi:hammer-wrench" },
  { name: "Foundation Work", icon: "mdi:home-foundation" },
  { name: "Boundary Wall", icon: "mdi:wall" },
  { name: "Staircase Construction", icon: "mdi:stairs" },
  { name: "Roof Slab Work", icon: "mdi:home-roof" },
  { name: "Waterproofing", icon: "mdi:water-check" },
  { name: "Wall Demolition", icon: "mdi:wall-fire" },
  { name: "Concrete Work", icon: "mdi:concrete-mixer" },
  { name: "Home Renovation", icon: "mdi:home-edit" },
];

const Slots = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
];

const MasonryService = () => {
  const [selectedSlot, setSelectedSlot] = useState("09:00 AM");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    address: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleBooking = (e) => {
    e.preventDefault();

    if (!selectedSlot) {
      alert("Please select a time slot");
      return;
    }

    alert(`Booking submitted for ${selectedSlot}`);
  };

  return (
    <div className="w-full min-h-screen bg-gray-50">
      {/* Hero Image */}
      <img
        src={`${import.meta.env.BASE_URL}MasonImage.png`}
        alt="Masonry service image"
        className="w-full h-110 object-cover"
      />

      {/* Main Section */}
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-3 gap-5 p-5">
        {/* Masonry Service Card */}
        <div className="w-full rounded-2xl border border-gray-200 bg-white p-5 shadow-md transition-all duration-300 hover:-translate-y-2 hover:border-amber-400 hover:shadow-xl">
          <img
            src="https://i.pinimg.com/736x/bd/57/d3/bd57d31a6adc3b9427e635880d5479ec.jpg"
            className="h-44 w-full rounded-xl object-cover"
            alt="Masonry service"
          />

          <h2 className="mt-4 text-2xl font-bold text-gray-900">
            Masonry Service
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-600">
            Professional masonry work for your home – walls, extensions, repairs
            and more.
          </p>

          {/* Services Grid */}
          <div className="mt-5 grid grid-cols-2 gap-3">
            {Masonry.map((service, index) => (
              <div
                key={index}
                className="flex items-center gap-2 rounded-lg border border-gray-100 bg-gray-50 p-2 transition-all duration-300 hover:border-amber-400 hover:bg-amber-50"
              >
                <Icon
                  icon={service.icon}
                  className="shrink-0 text-xl text-amber-500"
                />

                <span className="text-xs font-semibold text-gray-700">
                  {service.name}
                </span>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="mt-5 w-full rounded-xl bg-amber-400 px-5 py-3 font-bold text-gray-900 transition-all duration-300 hover:bg-black hover:text-amber-400 active:scale-95"
          >
            Book Appointment →
          </button>
        </div>

        {/* Booking Form */}
        <div
          className="w-full rounded-2xl border  transition-all
  duration-300
  ease-in-out

  hover:-translate-y-2
  hover:shadow-xl
  hover:border-amber-400 border-gray-200 bg-white p-5 shadow-md"
        >
          <h2 className="flex items-center gap-2 text-xl font-bold text-gray-900">
            <Icon
              icon="mdi:calendar-month"
              className="text-amber-500 text-2xl"
            />
            Book Your Masonry Service
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Fill the form and choose a time slot to confirm your booking.
          </p>

          <form onSubmit={handleBooking} className="mt-6 space-y-4">
            {/* Full Name */}
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-gray-200 p-3 outline-none focus:border-amber-400"
            />

            {/* Phone */}
            <input
              type="tel"
              name="phone"
              placeholder="+91 Enter phone number"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-gray-200 p-3 outline-none focus:border-amber-400"
            />

            {/* Service Type */}
            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-gray-200 p-3 outline-none focus:border-amber-400"
            >
              <option value="">Select Service</option>

              {Masonry.map((service, index) => (
                <option key={index} value={service.name}>
                  {service.name}
                </option>
              ))}
            </select>

            {/* Address */}
            <input
              type="text"
              name="address"
              placeholder="Enter your address"
              value={formData.address}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-gray-200 p-3 outline-none focus:border-amber-400"
            />

            <button
              type="submit"
              className="w-full rounded-xl bg-amber-400 p-3 font-bold text-gray-900 transition-all duration-300 hover:bg-black hover:text-amber-400 active:scale-95"
            >
              Confirm Booking →
            </button>
          </form>
        </div>

        {/* Available Slots */}
        <div className="w-full rounded-2xl border border-amber-100 bg-amber-50 p-5 shadow-md  transition-all
  duration-300
  ease-in-out

  hover:-translate-y-2
  hover:shadow-xl
  hover:border-amber-400">
          <h2 className="flex items-center gap-2 text-xl font-bold text-gray-900">
            <Icon
              icon="mdi:clock-outline"
              className="text-amber-600 text-2xl"
            />
            Available Slots
          </h2>

          <p className="mt-2 text-sm text-gray-500">Choose a convenient time</p>

          {/* Time Slots */}
          <div className="mt-5 grid grid-cols-2 gap-3">
            {Slots.map((slot, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setSelectedSlot(slot)}
                className={`rounded-xl border p-3 text-sm font-bold transition-all duration-300 active:scale-95 ${
                  selectedSlot === slot
                    ? "border-black bg-black text-amber-400"
                    : "border-gray-200 bg-white text-gray-800 hover:border-amber-400 hover:bg-amber-100"
                }`}
              >
                {slot}

                {selectedSlot === slot && (
                  <Icon
                    icon="mdi:check-circle"
                    className="ml-1 inline text-amber-400"
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MasonryService;
