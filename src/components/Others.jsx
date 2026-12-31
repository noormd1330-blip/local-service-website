import { useState } from "react";




const Cards = [
  {
    id: 1,
    Image: "https://i.pinimg.com/736x/33/86/ea/3386eae2c868047ced3f75bc000daf3f.jpg",
    Service: "Painter",
    p: "Beautiful painting and creative designs for your home.",
    Booking: "Book Now",
  },
  {
    id: 2,
    Image: "https://i.pinimg.com/736x/86/f3/d0/86f3d07fee23878106713c12362688b8.jpg",
    Service: "AC Repair",
    p: "Reliable AC installation, repair and maintenance services.",
    Booking: "Book Now",
  },
  {
    id: 3,
    Image: "https://i.pinimg.com/736x/5f/99/da/5f99da2de64ed3286ab5609ebbf906d0.jpg",
    Service: "Caterer",
    p: "Delicious catering for weddings, parties and events.",
    Booking: "Book Now",
  },
  {
    id: 4,
    Image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrpmvtvsOgxn4c_mjjIp4Zse61OnoDEOfFPxqcFwygl215iV2ZQoDfC_I&s=10",
    Service: "Electronic Device Repair",
    p: "Expert repair for TVs, computers, washing machines and more.",
    Booking: "Book Now",
  },
  {
    id: 6,
    Image: "https://i.pinimg.com/1200x/b7/1e/bf/b71ebf0590f8459e95aa109bd3b01432.jpg",
    Service: "Interior Designer",
    p: "Creative interior designs for your beautiful home.",
    Booking: "Book Now",
  },
  {
    id: 7,
    Image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3ozR6pG9Lx9Hi991q1OFyp71QJCW4qeHZdb1jPlrx3w&s=10",
    Service: "Wedding Photography",
    p: "Capturing your special moments and beautiful memories.",
    Booking: "Book Now",
  },
  {
    id: 8,
    Image: "https://i.pinimg.com/736x/2f/eb/3c/2feb3c20977188f51e618d603ef03354.jpg",
    Service: "Professional Services",
    p: "Professional support for your business needs.",
    Booking: "Book Now",
  },
  {
    id: 9,
    Image: "https://i.pinimg.com/736x/7c/29/88/7c2988f881d2aa9bcc616c1e653d4ab1.jpg",
    Service: "Healthcare Services",
    p: "Quality healthcare services with care and attention.",
    Booking: "Book Now",
  },
];

const Others = () => {


 const [SelectedId, setSelectedId] = useState(null)
  return (
    <div className="min-h-screen w-full bg-gray-50 py-12 sm:py-16">

      {/* Heading Section */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8 mb-10">

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900">
          Explore{" "}
          <span className="text-amber-500">
            Additional Services
          </span>
        </h1>

        <p className="mt-3 text-sm sm:text-base text-gray-500">
          Find trusted professionals for all your everyday needs.
        </p>

        <div className="mt-5 h-1 w-20 rounded-full bg-amber-400"></div>
      </div>

      {/* Cards Section */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">

        {Cards.map((items) => {
          return (
            <div
              key={items.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-amber-400 hover:shadow-xl"
            >

              {/* Image */}
              <div className="relative h-52 w-full overflow-hidden bg-gray-100">

                <img
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  
                  src={items.Image}
                  alt={items.Service}
                  style={{ height: SelectedId  === items.id? "300px": "300px"}}
                  loading="lazy"
                />

                <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-gray-800 shadow">
                  Sonext Services
                </span>

              </div>

              {/* Card Content */}
              <div className="flex flex-1 flex-col p-5">

                <h2 className="text-lg font-bold text-gray-900 transition-colors group-hover:text-amber-600">
                  {items.Service}
                </h2>

                <p className="mt-3 min-h-12 text-sm leading-6 text-gray-500">
                  {items.p}
                </p>

                {/* Button */}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedId(items.id)
                  }}
                 
                  className="mt-6 cursor-pointer flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3  font-bold text-gray-900 transition-all duration-300 hover:bg-black hover:text-amber-400 active:scale-95"
                >
                  {items.Booking}

                  <span className="text-lg transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </button>

              </div>

            </div>
          );
        })}

      </div>
    </div>
  );
};

export default Others;
