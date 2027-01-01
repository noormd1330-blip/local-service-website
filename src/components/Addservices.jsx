import { useState } from "react";
import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";

const services = [
  
{
  name: "Salon & Hairstyles",
  slug: "salon",
  description: "Haircut, Facial, Makeup & more",
  rating: "4.8",
  bookings: "12k+",
  image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800",
  icon: "mdi:content-cut",
  availability: "Booking Available",
  slots: "4 slots available",

  bookingOptions: [
    {
      name: "Book at Home",
      link: "/salon-booking?mode=home",
      icon: "mdi:home-heart",
    },
    {
      name: "Visit Salon",
      link: "/salon-booking?mode=salon",
      icon: "mdi:store",
    },
  ],
},

  {
    name: "Electrician",
    slug: "electrician",
    description: "Repairs, Installation & more",
    rating: "4.7",
    bookings: "8k+",
    Link: "/electrician",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800",
    icon: "mdi:lightning-bolt",
    availability: "Booking Available",
    slots: "Available today",
  },
  {
    name: "Teacher",
    slug: "teacher",
    Link: "/teacher-booking",
    description:
      "Expert tutors for personalized learning, academic guidance & better results.",
    rating: "4.8",
    bookings: "9k+",
    image:
      "https://i.pinimg.com/1200x/69/26/37/6926376dc2a91c84b3afb90de432ea0b.jpg",
    icon: "mdi:water",
    availability: "Booking Available",
    slots: "Available today",
  },
  {
    name: "Home Cleaning",
    slug: "home-cleaning",
    description: "Deep Cleaning & more",
    rating: "4.7",
    bookings: "7k+",
    Link: "/home-cleaning",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800",
    icon: "mdi:broom",
    availability: "Booking Available",
    slots: "Available today",
  },
  {
    name: "Mechanic",
    slug: "Vehichles repairs",
    description: "Cars & Bike Repairing....",
    rating: "4.8",
    bookings: "6k+",
    Link: "/mechanic-booking",
    image:
      "https://i.pinimg.com/736x/96/54/2d/96542d7451d50f5f45973676cd4f3a02.jpg",
    icon: "mdi:snowflake",
    availability: "Booking Available",
    slots: "Available today",
  },
  {
    name: "Carpentry",
    slug: "carpentry",
    description: "Furniture, Repair & more",
    Link: "/carpentry",
    rating: "4.7",
    bookings: "5k+",
    image: "https://images.unsplash.com/photo-1601058268499-e52658b8bb88?w=800",
    icon: "mdi:hammer",
    availability: "Booking Available",
    slots: "Available today",
  },
  {
    name: "Cooking Services",
    slug: "cooking",
    description: "Home Chef & Catering",
    Link: "/cooking",
    rating: "4.8",
    bookings: "4k+",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800",
    icon: "mdi:chef-hat",
    availability: "Booking Available",
    slots: "Available today",
  },
  {
    name: "Masonry Services",
    slug: "masonry-services",
    description: "Professional masonry services for brickwork, wall construction, plastering, repairs, and home renovation...",
    Link: "/masonry",
    rating: "4.6",
    bookings: "3k+",
    image:
      "https://media.istockphoto.com/id/2159239812/photo/group-of-construction-workers-smiling-at-a-building-site.jpg?s=612x612&w=0&k=20&c=VtS6zFf6q_mRxPqrZcsTRZhJLnod_MlAMCd_4W9guEk=",
    icon: "mdi:dots-horizontal",
    availability: "Booking Available",
    slots: "Available today",
  },
];

const Service = () => {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("Kolkata");

  const filteredServices = services.filter((service) =>
    service.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen w-full overflow-hidden bg-[#10100F] text-white">
      {/* HERO SECTION */}

      {/* HERO SECTION */}
      <section
        className="relative min-h-10 w-full border-b m-2 border-amber-400/30 bg-cover bg-center bg-no-repeat md:min-h-10"
        style={{
          backgroundImage: `url('${import.meta.env.BASE_URL}Service.png')`,
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/30 to-transparent" />

        {/* Content */}
        <div className="relative z-10 mx-auto flex min-h-112.5max-w-7xl items-center px-5 py-12 md:min-h-125 md:px-10">
          <div className="w-full max-w-xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-amber-400/20 px-4 py-2 text-sm text-amber-400">
              <Icon icon="mdi:lightning-bolt" />
              Smart Services
            </div>

            <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              <i>Find & Book Smart Services</i>
              <span className="block text-amber-400">Near You</span>
            </h1>

            <p className="mt-4 max-w-lg text-gray-200">
              From salon to home services, get the best professionals at your
              doorstep. Book now, relax later!
            </p>

            {/* SEARCH BAR */}
            <div className="mt-7 flex max-w-xl flex-col gap-2 rounded-2xl bg-white p-2 sm:flex-row sm:items-center">
              <div className="flex flex-1 items-center gap-3 px-3">
                <Icon icon="mdi:magnify" className="text-2xl text-gray-500" />

                <input
                  type="text"
                  placeholder="Search for services..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-transparent py-3 text-black outline-none"
                />
              </div>

              <div className="flex items-center gap-2 border-t border-gray-200 px-3 sm:border-l sm:border-t-0">
                <Icon
                  icon="mdi:map-marker"
                  className="text-xl text-amber-500"
                />

                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-transparent py-3 text-sm font-semibold text-black outline-none"
                >
                  <option value="Kolkata">Kolkata</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Bangalore">Bangalore</option>
                </select>
              </div>

              <button className="rounded-xl bg-amber-400 px-8 py-3 font-bold text-black hover:bg-amber-300">
                Search
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}

      <div className="grid grid-cols-1 gap-5 m-5  sm:grid-cols-2 lg:grid-cols-4">
        {filteredServices.map((service) => (
          <div
            key={service.slug}
            className="group overflow-hidden rounded-2xl border border-amber-400/20 bg-[#1B1B19] transition duration-300 hover:-translate-y-1 hover:border-amber-400"
          >
            {/* CARD IMAGE */}
            <Link
              to={service.Link}
              className="relative block h-44 overflow-hidden"
            >
              <img
                src={service.image}
                alt={service.name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent" />

              <div className="absolute bottom-3 left-3 flex h-11 w-11 items-center justify-center rounded-full bg-amber-400 text-2xl text-black">
                <Icon icon={service.icon} />
              </div>
            </Link>

            {/* CARD CONTENT */}
            <div className="p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold">{service.name}</h3>

                <span className="flex items-center gap-1 text-sm text-amber-400">
                  <Icon icon="mdi:star" />
                  {service.rating}
                </span>
              </div>

              <p className="mt-2 text-sm text-gray-400">
                {service.description}
              </p>

              <p className="mt-2 text-xs text-gray-400">
                {service.bookings} bookings
              </p>

              {/* BOOKING AVAILABILITY */}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="flex items-center gap-1 rounded-full bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-400">
                  <Icon icon="mdi:check-circle" />
                  {service.availability}
                </span>

                <span className="text-xs text-gray-400">{service.slots}</span>
              </div>

              {/* SALON SPECIAL BOOKING */}
             
{/* SALON SPECIAL BOOKING */}

{service.bookingOptions ? (
  <div className="mt-4 grid grid-cols-2 gap-2">

    {service.bookingOptions.map((option) => (
      <Link
        key={option.name}
        to={option.link}
        className="flex flex-col items-center justify-center gap-1 rounded-xl border border-amber-400/40 bg-amber-400/10 px-2 py-3 text-center transition hover:bg-amber-400 hover:text-black"
      >
        <Icon icon={option.icon} className="text-2xl" />

        <span className="text-xs font-bold">
          {option.name}
        </span>

        <span className="text-xs">
          Book Now →
        </span>
      </Link>
    ))}

  </div>
) : (

  <Link
    to={service.Link}
    className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-3 text-sm font-bold text-black"
  >
    <Icon icon="mdi:calendar-check" />
    Book Appointment
    <Icon icon="mdi:arrow-right" />
  </Link>

)}

            </div>
          </div>
        ))}
      </div>

      {/* ADD YOUR SERVICES BANNER */}
      <section className="mx-auto max-w-362.5 px-5 m-5 pb-10 md:px-10">
        <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-amber-400/30 bg-linear-to-r from-[#332309] via-[#A56E0C] to-amber-400 p-6 md:flex-row md:px-10">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-amber-400 text-4xl text-black">
              <Icon icon="mdi:plus" />
            </div>

            <div>
              <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
                Add Your Services
              </h2>

              <p className="mt-1 text-sm text-gray-100">
                Are you a professional? Get more clients by adding your services
                on Sonext.
              </p>
            </div>
          </div>

          <Link
            to="/register"
            className="flex shrink-0 items-center gap-3 rounded-xl bg-amber-400 px-6 py-4 font-bold text-black shadow-lg transition hover:bg-white"
          >
            Register as Professional
            <Icon icon="mdi:arrow-right" className="text-xl" />
          </Link>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-362.5 px-5 pb-12 md:px-10">
        <div className="mb-10 text-center">
          <div className="mx-auto mb-3 h-1 w-20 rounded-full bg-amber-400" />

          <h2 className="text-3xl font-bold sm:text-4xl">How It Works</h2>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              number: "01",
              icon: "mdi:magnify",
              title: "Search Service",
              desc: "Find the service you need near your location.",
            },
            {
              number: "02",
              icon: "mdi:calendar-month",
              title: "Book Appointment",
              desc: "Choose a time slot and book instantly.",
            },
            {
              number: "03",
              icon: "mdi:check-circle",
              title: "Get It Done",
              desc: "Our professionals will reach you or you visit.",
            },
            {
              number: "04",
              icon: "mdi:emoticon-happy-outline",
              title: "Enjoy the Service",
              desc: "Relax and enjoy top-quality service.",
            },
          ].map((step) => (
            <div key={step.number} className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-400 font-bold text-black">
                {step.number}
              </div>

              <div>
                <Icon
                  icon={step.icon}
                  className="mb-2 text-3xl text-amber-400"
                />

                <h3 className="font-bold text-white">{step.title}</h3>

                <p className="mt-1 text-sm text-gray-400">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Service;
