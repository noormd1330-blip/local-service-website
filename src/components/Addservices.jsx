
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";

const Cards = [
  {
    images: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800",
    Heading: "Salon",
    Span: "Professional haircuts, styling and grooming services.",
    link: "/salon-booking?mode=salon",
    icon: "mdi:content-cut",
  },
  {
    images: "https://i.pinimg.com/1200x/69/26/37/6926376dc2a91c84b3afb90de432ea0b.jpg",
    Heading: "Home Tutor",
    Span: "Find expert teachers for home and coaching classes.",
    link: "/teacher-booking",
    icon: "mdi:school-outline",
  },
  {
    images: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800",
    Heading: "Repair",
    Span: "Electrician and plumbing services at your doorstep.",
    link: "/electrician",
    icon: "mdi:tools",
  },
  {
    images: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800",
    Heading: "Home Chef",
    Span: "Delicious homemade food and catering services.",
    link: "/cooking",
    icon: "mdi:chef-hat",
  },
  {
    images: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800",
    Heading: "Maid",
    Span: "Trusted helpers for cleaning and household work.",
    link: "/home-cleaning",
    icon: "mdi:broom",
  },
  {
    images: "https://i.pinimg.com/1200x/b2/07/77/b2077710d098f2da7015607e8be208eb.jpg",
    Heading: "Beauty Parlour",
    Span: "Beauty treatments and professional care at home.",
    link: "/salon-booking?mode=home",
    icon: "mdi:face-woman-shimmer",
  },
  {
    images: "https://i.pinimg.com/736x/96/54/2d/96542d7451d50f5f45973676cd4f3a02.jpg",
    Heading: "Mechanic",
    Span: "Reliable bike and car repair services near you.",
    link: "/mechanic-booking",
    icon: "mdi:car-wrench",
  },
  {
    images: "https://i.pinimg.com/1200x/7c/02/d6/7c02d6fd64b9bfe2ebfd8460d421d11e.jpg",
    Heading: "Others",
    Span: "Explore more professional services in your area.",
    link: "/Others",
    icon: "mdi:dots-grid",
  },
];

const Popularservices = () => {
  return (
    <section className="mx-auto my-12 w-full max-w-screen-2xl px-4 py-8 sm:px-8 lg:px-12">

      {/* Heading */}
      <div className="mb-10">
        <span className="rounded-full bg-amber-100 px-4 py-2 text-sm font-bold text-amber-700">
          EXPLORE SERVICES
        </span>

        <h1 className="mt-5 text-3xl font-extrabold text-gray-900 sm:text-4xl lg:text-5xl">
          Popular <span className="text-amber-500">Services</span>
        </h1>

        <p className="mt-3 text-base text-gray-500 sm:text-lg">
          Choose the right professional service for your needs.
        </p>
      </div>

      {/* Service Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

        {Cards.map((items) => (
          <div
            key={items.Heading}
            className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-amber-400 hover:shadow-xl"
          >

            {/* Image */}
            <Link
              to={items.link}
              className="relative block h-52 overflow-hidden bg-gray-100"
            >
              <img
                src={items.images}
                alt={items.Heading}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent" />

              <div className="absolute bottom-3 left-4 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-400 text-2xl text-black shadow-lg">
                <Icon icon={items.icon} />
              </div>
            </Link>

            {/* Content */}
            <div className="p-5">

              <h2 className="text-xl font-bold text-gray-900">
                {items.Heading}
              </h2>

              <p className="mt-2 min-h-12 text-sm leading-6 text-gray-500">
                {items.Span}
              </p>

              <Link
                to={items.link}
                className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-3 font-bold text-black transition-all duration-300 hover:bg-black hover:text-amber-400 active:scale-95"
              >
                Book Now
                <Icon icon="mdi:arrow-right" className="text-xl" />
              </Link>

            </div>
          </div>
        ))}

      </div>
    </section>
  );
};

export default Popularservices;
