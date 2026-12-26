const Cards = [
  {
    id: 1,
    Image: "https://i.pinimg.com/736x/33/86/ea/3386eae2c868047ced3f75bc000daf3f.jpg",
    Service: "Painter",
    p: "Painter for your House and Kitchen paints and Designs",
    Booking: "Booking Now",
  },
  {
    id: 2,
    Image: "https://i.pinimg.com/736x/86/f3/d0/86f3d07fee23878106713c12362688b8.jpg",
    Service: "Ac Repair",
    p: "Ac Repair for your Home Service",
    Booking: "Booking Now",
  },
  {
    id: 3,
    Image: "https://i.pinimg.com/736x/5f/99/da/5f99da2de64ed3286ab5609ebbf906d0.jpg",
    Service: "Caterer",
    p: "Catering for weddings, parties, and special events...",
    Booking: "Booking Now",
  },
  {
    id: 4,
    Image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrpmvtvsOgxn4c_mjjIp4Zse61OnoDEOfFPxqcFwygl215iV2ZQoDfC_I&s=10",
    Service: "Electronical Device Repair",
    p: "Tv, Washing Machine and Computer, fridge Repairing.....",
    Booking: "Booking Now",
  },
  {
    id: 6,
    Image: "https://i.pinimg.com/1200x/b7/1e/bf/b71ebf0590f8459e95aa109bd3b01432.jpg",
    Service: "Interior Designer",
    p: "Beatiful designs for your beautiful home",
    Booking: "Booking Now",
  },
  {
    id: 7,
    Image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3ozR6pG9Lx9Hi991q1OFyp71QJCW4qeHZdb1jPlrx3w&s=10",
    Service: "Wedding Photography & Videography",
    p: "Capturing your love story, forever...",
    Booking: "Booking Now",
  },
  {
    id: 8,
    Image: "https://i.pinimg.com/736x/2f/eb/3c/2feb3c20977188f51e618d603ef03354.jpg",
    Service: "Professional Services",
    p: "Your business, our responsiblity  ",
    Booking: "Booking Now",
  },
  {
    id: 9,
    Image: "https://i.pinimg.com/736x/7c/29/88/7c2988f881d2aa9bcc616c1e653d4ab1.jpg",
    Service: "Healthcare Services",
    p: "Your Health, our priority",
    Booking: "Booking Now",
  },
];

const Others = () => {
  return (
    <div className="bg-white w-full min-h-screen">
      <div className="flex flex-col p-4">
        <h1 className="text-4xl font-bold">
          Explore Other Services
        </h1>
        <p className="text-xl m-2 font-semibold text-gray-500">
          Find the right professional for your needs.
        </p>
      </div>

      {/* This Div for Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 p-10">
        {Cards.map((items) => {
          return (
            <div
              key={items.id}
              className="flex flex-col items-center gap-2 rounded-2xl border border-gray-200 bg-white p-10 shadow-md shadow-gray-200"
            >
              <img
                className="cursor-pointer rounded-2xl object-cover transition-transform duration-300 ease-in-out hover:scale-105"
                src={items.Image}
                alt={items.Service}
              />

              <div>
                <h2 className="m-5 text-center text-2xl font-semibold">
                  {items.Service}
                </h2>

                <p className="p-5 text-sm italic text-gray-500">
                  {items.p}
                </p>
              </div>

              <div className="mt-auto p4">
                <button className="cursor-pointer rounded-2xl bg-amber-400 px-5 py-2 font-semibold active:scale-95">
                  {items.Booking}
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