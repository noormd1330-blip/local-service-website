const cleanerImage =
  "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1000&q=85";

function HomeCleaning() {
  function handleSubmit(event) {
    event.preventDefault();
    alert("Cleaning service booking request submitted!");
  }

  return (
    <main className="min-h-screen bg-[#111210] text-white">
      {/* Navbar */}
      <nav className="border-b border-white/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#" className="text-2xl font-bold">
            <span className="text-amber-400">⚡</span> Sonext
          </a>

          <div className="hidden gap-7 text-sm text-gray-300 sm:flex">
            <a href="#services" className="transition hover:text-amber-400">
              Services
            </a>
            <a href="#booking" className="transition hover:text-amber-400">
              Book a service
            </a>
          </div>

          <a
            href="#booking"
            className="rounded-full bg-amber-400 px-5 py-2 text-sm font-bold text-black hover:bg-amber-300"
          >
            Book now
          </a>
        </div>
      </nav>

      {/* Main section */}
      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-10 lg:grid-cols-[1fr_0.9fr] lg:py-16">
        {/* Booking form */}
        <div
          id="booking"
          className="rounded-2xl border border-white/10 bg-[#1b1c19] p-6 sm:p-8"
        >
          <p className="text-sm font-semibold text-amber-400">
            SONEXT HOME SERVICES
          </p>
          <h1 className="mt-2 text-3xl font-bold">Book Home Cleaning</h1>
          <p className="mt-2 text-sm text-gray-400">
            Choose a cleaning service and tell us when you need it.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <label className="block text-sm text-gray-300">
              Select a service
              <select
                required
                defaultValue=""
                className="mt-2 w-full rounded-lg border border-white/10 bg-[#111210] px-4 py-3 text-white outline-none focus:border-amber-400"
              >
                <option value="" disabled>
                  Choose a cleaning service
                </option>
                <option>Full home cleaning</option>
                <option>Bathroom cleaning</option>
                <option>Kitchen cleaning</option>
                <option>Bedroom cleaning</option>
                <option>Move-in / move-out cleaning</option>
              </select>
            </label>

            <label className="block text-sm text-gray-300">
              Home type
              <select
                required
                defaultValue=""
                className="mt-2 w-full rounded-lg border border-white/10 bg-[#111210] px-4 py-3 text-white outline-none focus:border-amber-400"
              >
                <option value="" disabled>
                  Select home type
                </option>
                <option>1 BHK</option>
                <option>2 BHK</option>
                <option>3 BHK</option>
                <option>4+ BHK</option>
              </select>
            </label>

            <label className="block text-sm text-gray-300">
              Your name
              <input
                required
                type="text"
                placeholder="Enter your name"
                className="mt-2 w-full rounded-lg border border-white/10 bg-[#111210] px-4 py-3 text-white outline-none placeholder:text-gray-500 focus:border-amber-400"
              />
            </label>

            <label className="block text-sm text-gray-300">
              Phone number
              <input
                required
                type="tel"
                placeholder="Enter your phone number"
                className="mt-2 w-full rounded-lg border border-white/10 bg-[#111210] px-4 py-3 text-white outline-none placeholder:text-gray-500 focus:border-amber-400"
              />
            </label>

            <label className="block text-sm text-gray-300">
              Address
              <textarea
                required
                rows="3"
                placeholder="Enter your complete address"
                className="mt-2 w-full resize-none rounded-lg border border-white/10 bg-[#111210] px-4 py-3 text-white outline-none placeholder:text-gray-500 focus:border-amber-400"
              />
            </label>

            <button
              type="submit"
              className="w-full rounded-lg bg-amber-400 px-5 py-3 font-bold text-black transition hover:bg-amber-300 active:scale-[0.99]"
            >
              Request a booking →
            </button>

            <p className="text-center text-xs text-gray-500">
              Booking request bhejne ke liye apni details fill karein.
            </p>
          </form>
        </div>

        {/* Cleaner image card */}
        <article className="overflow-hidden rounded-2xl border border-white/10 bg-[#1b1c19]">
          <div className="relative h-72 sm:h-96 lg:h-full lg:min-h-155">
            <img
              src={cleanerImage}
              alt="Professional cleaning a home"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/10 to-black/10" />

            <span className="absolute left-5 top-5 rounded-full bg-amber-400 px-3 py-1.5 text-sm font-bold text-black">
              ✨ Home Cleaning
            </span>

            <div className="absolute bottom-0 p-6 sm:p-8">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-black/60 px-3 py-1.5 text-sm">
                <span className="h-2 w-2 rounded-full bg-green-400" />
                Booking available
              </div>

              <div className="flex items-center justify-between gap-4">
                <p className="text-sm text-gray-200">Home cleaning services</p>
                <p className="whitespace-nowrap text-sm font-semibold text-amber-300">
                  ★ 4.8
                </p>
              </div>

              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
                A Cleaner Home.
                <br />
                More Time for You.
              </h2>

              <a
                href="#booking"
                className="mt-5 inline-flex rounded-lg bg-amber-400 px-5 py-3 font-bold text-black transition hover:bg-amber-300"
              >
                Book cleaning →
              </a>
            </div>
          </div>
        </article>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-6xl px-5 pb-16">
        <h2 className="text-2xl font-bold">Home cleaning services</h2>
        <p className="mt-2 text-gray-400">
          Choose the cleaning service that suits your home.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            "Full home cleaning",
            "Bathroom cleaning",
            "Kitchen cleaning",
            "Move-in / move-out",
          ].map((service) => (
            <div
              key={service}
              className="rounded-xl border border-white/10 bg-[#1b1c19] p-5"
            >
              <span className="text-2xl text-amber-400">✨</span>
              <h3 className="mt-3 font-semibold">{service}</h3>
              <a
                href="#booking"
                className="mt-4 inline-block text-sm font-semibold text-amber-400 hover:text-amber-300"
              >
                Book service →
              </a>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default HomeCleaning;
