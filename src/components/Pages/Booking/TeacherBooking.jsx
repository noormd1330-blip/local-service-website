
import { useState } from "react";
import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";

const coachingCenters = [
  {
    id: 1,
    name: "Bright Future Academy",
    location: "Salt Lake, Kolkata",
    subjects: "Maths, Science, English",
  },
  {
    id: 2,
    name: "Success Point Coaching",
    location: "New Town, Kolkata",
    subjects: "Physics, Chemistry, Maths",
  },
  {
    id: 3,
    name: "Knowledge Hub",
    location: "Park Street, Kolkata",
    subjects: "Commerce, English, Arts",
  },
];

const subjects = [
  "Mathematics",
  "Science",
  "Physics",
  "Chemistry",
  "English",
  "Commerce",
  "Computer Science",
  "Arts",
];

const TeacherBooking = () => {
  const [mode, setMode] = useState("home");

  const [student, setStudent] = useState("");
  const [phone, setPhone] = useState("");
  const [className, setClassName] = useState("");
  const [subject, setSubject] = useState("");
  const [location, setLocation] = useState("");
  const [coaching, setCoaching] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");

  const handleBooking = (e) => {
    e.preventDefault();

    if (mode === "home" && !location.trim()) {
      alert("Please enter your home location.");
      return;
    }

    if (mode === "coaching" && !coaching) {
      alert("Please select a coaching centre.");
      return;
    }

    alert("Your teacher booking request has been submitted!");
  };

  return (
    <div className="min-h-screen w-full bg-[#10100F] text-white">

      {/* TOP HEADER */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">

          <Link
            to="/service"
            className="flex items-center gap-2 text-amber-400 font-semibold"
          >
            <Icon icon="mdi:arrow-left" />
            Services
          </Link>

          <span className="text-sm text-gray-400">
            Teacher Booking
          </span>

        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 py-10">

        {/* HEADING */}
        <div className="mb-8">
          <p className="text-xs font-bold tracking-widest text-amber-400">
            SONEXT EDUCATION SERVICES
          </p>

          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            Find Your Perfect Home Tutor
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            Learn from qualified teachers near your location.
          </p>
        </div>

        {/* BOOKING OPTIONS */}
        <div className="mb-6 grid gap-4 sm:grid-cols-2">

          <button
            type="button"
            onClick={() => setMode("home")}
            className={`rounded-xl border p-5 text-left transition ${
              mode === "home"
                ? "border-amber-400 bg-amber-400/10"
                : "border-white/10 bg-[#1B1B19]"
            }`}
          >
            <Icon
              icon="mdi:home-account"
              className="mb-3 text-3xl text-amber-400"
            />

            <h2 className="font-bold">Home Tutor</h2>

            <p className="mt-2 text-xs text-gray-400">
              Teacher visits your home and teaches your child.
            </p>

            <span className="mt-3 inline-block text-xs font-bold text-amber-400">
              Teacher at your doorstep →
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMode("coaching")}
            className={`rounded-xl border p-5 text-left transition ${
              mode === "coaching"
                ? "border-amber-400 bg-amber-400/10"
                : "border-white/10 bg-[#1B1B19]"
            }`}
          >
            <Icon
              icon="mdi:school"
              className="mb-3 text-3xl text-amber-400"
            />

            <h2 className="font-bold">Visit Coaching Centre</h2>

            <p className="mt-2 text-xs text-gray-400">
              Find nearby coaching centres and join their classes.
            </p>

            <span className="mt-3 inline-block text-xs font-bold text-amber-400">
              Explore coaching centres →
            </span>
          </button>

        </div>

        {/* FORM AND IMAGE */}
        <div className="grid gap-6 lg:grid-cols-2">

          {/* LEFT BOOKING FORM */}
          <form
            onSubmit={handleBooking}
            className="space-y-4 rounded-xl border border-white/10 bg-[#1B1B19] p-6"
          >

            <div>
              <p className="text-xs font-bold text-amber-400">
                STUDENT REGISTRATION
              </p>

              <h2 className="mt-2 text-2xl font-bold">
                {mode === "home"
                  ? "Book a Home Tutor"
                  : "Find a Coaching Centre"}
              </h2>

              <p className="mt-2 text-xs text-gray-400">
                Fill in your details to find the right teacher.
              </p>
            </div>

            {/* CLASS */}
            <div>
              <label className="text-sm">Select Class</label>

              <select
                required
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                className="mt-2 w-full rounded-lg border border-white/10 bg-[#10100F] p-3 text-sm outline-none"
              >
                <option value="">Choose your class</option>

                {[
                  "Class 1-5",
                  "Class 6-8",
                  "Class 9-10",
                  "Class 11-12",
                  "College",
                ].map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* SUBJECT */}
            <div>
              <label className="text-sm">Select Subject</label>

              <select
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="mt-2 w-full rounded-lg border border-white/10 bg-[#10100F] p-3 text-sm outline-none"
              >
                <option value="">Choose a subject</option>

                {subjects.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* STUDENT NAME */}
            <div>
              <label className="text-sm">Student Name</label>

              <input
                required
                value={student}
                onChange={(e) => setStudent(e.target.value)}
                placeholder="Enter student name"
                className="mt-2 w-full rounded-lg border border-white/10 bg-[#10100F] p-3 text-sm outline-none focus:border-amber-400"
              />
            </div>

            {/* PHONE */}
            <div>
              <label className="text-sm">Phone Number</label>

              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter your phone number"
                className="mt-2 w-full rounded-lg border border-white/10 bg-[#10100F] p-3 text-sm outline-none focus:border-amber-400"
              />
            </div>

            {/* HOME LOCATION */}
            {mode === "home" && (
              <div>
                <label className="text-sm">Home Address / Location</label>

                <input
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Enter your area, city or pincode"
                  className="mt-2 w-full rounded-lg border border-white/10 bg-[#10100F] p-3 text-sm outline-none focus:border-amber-400"
                />

                <p className="mt-2 text-xs text-gray-500">
                  Find teachers available near your home.
                </p>
              </div>
            )}

            {/* COACHING SELECTION */}
            {mode === "coaching" && (
              <div>
                <label className="text-sm">Select Coaching Centre</label>

                <select
                  required
                  value={coaching}
                  onChange={(e) => setCoaching(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-white/10 bg-[#10100F] p-3 text-sm outline-none"
                >
                  <option value="">Choose coaching centre</option>

                  {coachingCenters.map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.name} - {item.location}
                    </option>
                  ))}
                </select>

                {coaching && (
                  <div className="mt-3 rounded-lg border border-amber-400/20 bg-amber-400/5 p-3">
                    <p className="text-sm font-bold text-amber-400">
                      {coaching}
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      {coachingCenters.find(
                        (item) => item.name === coaching
                      )?.location}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* DATE */}
            <div>
              <label className="text-sm">Preferred Joining Date</label>

              <input
                type="date"
                min={new Date().toISOString().split("T")[0]}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-2 w-full rounded-lg border border-white/10 bg-[#10100F] p-3 text-sm outline-none"
              />
            </div>

            {/* MESSAGE */}
            <div>
              <label className="text-sm">Additional Requirements</label>

              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your learning requirements..."
                rows="3"
                className="mt-2 w-full rounded-lg border border-white/10 bg-[#10100F] p-3 text-sm outline-none"
              />
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              className="w-full rounded-lg bg-amber-400 p-3 font-bold text-black transition hover:bg-amber-300"
            >
              {mode === "home"
                ? "Find Home Tutor →"
                : "Request Coaching Admission →"}
            </button>

          </form>

          {/* RIGHT IMAGE */}
          <div
            className="relative min-h-112.5 overflow-hidden rounded-xl bg-cover bg-center"
            style={{
              backgroundImage: `linear-gradient(to top,rgba(0,0,0,.95),transparent 80%),url('https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1000')`,
            }}
          >

            <div className="absolute left-5 top-5 rounded-full bg-amber-400 px-3 py-2 text-xs font-bold text-black">
              <Icon icon="mdi:school" className="mr-1 inline" />
              Education Services
            </div>

            <div className="absolute bottom-8 left-6 right-6">

              <p className="mb-3 text-sm text-green-400">
                ● Find Teachers Near You
              </p>

              <h2 className="text-3xl font-extrabold">
                {mode === "home"
                  ? "Quality Education At Your Doorstep."
                  : "Learn Better At The Right Coaching Centre."}
              </h2>

              <p className="mt-3 text-sm text-gray-300">
                {mode === "home"
                  ? "Connect with experienced home tutors for personalized learning."
                  : "Discover nearby coaching centres for better learning and guidance."}
              </p>

            </div>
          </div>

        </div>

        {/* POPULAR SUBJECTS */}
        <section className="mt-12">

          <h2 className="text-xl font-bold">
            Popular Subjects
          </h2>

          <p className="mt-2 text-sm text-gray-400">
            Find teachers for different subjects.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">

            {[
              ["Mathematics", "mdi:calculator"],
              ["Science", "mdi:flask"],
              ["English", "mdi:book-open-page-variant"],
              ["Commerce", "mdi:finance"],
            ].map(([name, icon]) => (
              <button
                key={name}
                type="button"
                onClick={() => setSubject(name)}
                className={`rounded-xl border p-4 text-left transition ${
                  subject === name
                    ? "border-amber-400 bg-amber-400/10"
                    : "border-white/10 bg-[#1B1B19]"
                }`}
              >
                <Icon
                  icon={icon}
                  className="mb-3 text-2xl text-amber-400"
                />

                <p className="text-sm font-bold">{name}</p>

                <p className="mt-2 text-xs text-amber-400">
                  Select subject →
                </p>
              </button>
            ))}

          </div>
        </section>

      </div>
    </div>
  );
};

export default TeacherBooking;
