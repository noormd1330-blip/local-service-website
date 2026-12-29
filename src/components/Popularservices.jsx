import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";

const Popularservices = () => {
  const Cards = [
    {
      images:
        "https://media.istockphoto.com/id/830421324/photo/young-man-in-barbershop-hair-care-service-concept.jpg?s=1024x1024&w=is&k=20&c=IdOH65CP6vHnPGYr7DFLolGA-LFDfaszcqZU9-0lFpI=",
      Heading: "Salon",
      Span: "Professional haircuts and grooming at home or salon.",
      link: "/salon-booking?mode=salon",
      icon: "mdi:content-cut",
    },
    {
      images:
        "https://images.pexels.com/photos/7079148/pexels-photo-7079148.jpeg",
      Heading: "Home Tutor",
      Span: "Find expert teachers for home and coaching classes.",
      link: "/booking/home-tutor",
      icon: "mdi:school-outline",
    },
    {
      images:
        "https://i.pinimg.com/736x/77/32/d2/7732d2cb10063b3b10b93be05364320f.jpg",
      Heading: "Repair",
      Span: "AC, electrical and plumbing services at your doorstep.",
      link: "/booking/repair",
      icon: "mdi:tools",
    },
    {
      images:
        "https://images.pexels.com/photos/8136891/pexels-photo-8136891.jpeg",
      Heading: "Home Chef",
      Span: "Enjoy delicious homemade food by expert chefs.",
      link: "/booking/cooking",
      icon: "mdi:chef-hat",
    },
    {
      images:
        "https://i.pinimg.com/736x/dc/2c/f0/dc2cf09529bb2a0da9d44f6661bd794a.jpg",
      Heading: "Maid",
      Span: "Trusted helpers for cleaning and household work.",
      link: "/booking/maid",
      icon: "mdi:broom",
    },
    {
      images:
        "https://i.pinimg.com/1200x/b2/07/77/b2077710d098f2da7015607e8be208eb.jpg",
      Heading: "Beauty Parlour",
      Span: "Beauty treatments and professional care at home.",
      link: "/booking/beauty-parlour",
      icon: "mdi:face-woman-shimmer",
    },
    {
      images:
        "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800",
      Heading: "Mechanic",
      Span: "Reliable bike and car repair services near you.",
      link: "/booking/mechanic",
      icon: "mdi:car-wrench",
    },
    {
      images:
        "https://i.pinimg.com/1200x/7c/02/d6/7c02d6fd64b9bfe2ebfd8460d421d11e.jpg",
      Heading: "Others",
      Span: "Discover more professional services in your area.",
      link: "/others",
      icon: "mdi:dots-grid",
    },
  ];

  return (
    <section className="mx-auto my-12 w-full max-w-screen-2xl bg-white px-4 py-8 sm:px-8 lg:px-12">

      {/* Heading */}
      <div className="mb-10">
        <span className="mb-3 inline-block rounded-full bg-amber-100 px-4 py-2 text-sm font-bold text-amber-700">
          EXPLORE OUR SERVICES
        </span>

        <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl lg:text-5xl">
          Popular <span className="text-amber-500">Services</span>
        </h1>

        <p className="mt-3 text-base text-gray-500 sm:text-lg">
          Apni zaroorat ke hisaab se best service choose karein.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

        {Cards.map((items, i) => (
          <div
            key={i}
            className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-amber-400 hover:shadow-xl"
          >
            {/* Image */}
            <div className="relative h-82 overflow-hidden bg-gray-100">
              <img
                src={items.images}
                alt={items.Heading}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              <div className="absolute left-3 top-3 rounded-full bg-white p-3 text-amber-500 shadow-md">
                <Icon icon={items.icon} width="24" />
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-col p-5">
              <h2 className="text-xl font-bold text-gray-900">
                {items.Heading}
              </h2>

              <p className="mt-2 min-h-13 text-sm leading-6 text-gray-500">
                {items.Span}
              </p>

              <Link
                to={items.link}
                className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-3 font-bold text-black transition-all duration-300 hover:bg-black hover:text-amber-400 active:scale-95"
              >
                Book Now
                <Icon icon="mdi:arrow-right" width="20" />
              </Link>
            </div>
          </div>
        ))}

      </div>
    </section>
  );
};

export default Popularservices;