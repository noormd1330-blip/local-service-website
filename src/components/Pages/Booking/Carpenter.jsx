const carpenterImage =
  "https://i.pinimg.com/736x/d8/54/89/d85489cf4938bff135c29e09d947f0d9.jpg";

function Carpentry() {
  function handleSubmit(event) {
    event.preventDefault();
    alert("Carpentry service booking request submitted!");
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
          <h1 className="mt-2 text-3xl font-bold">Book a Carpenter</h1>
          <p className="mt-2 text-sm text-gray-400">
            Share your carpentry needs and request a convenient appointment.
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
                  Choose a carpentry service
                </option>
                <option>Furniture repair</option>
                <option>Door and lock repair</option>
                <option>Shelf installation</option>
                <option>Furniture assembly</option>
                <option>Custom carpentry work</option>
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
                placeholder="Enter your complete address and work details"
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

        {/* Carpenter image card */}
        <article className="overflow-hidden rounded-2xl border border-white/10 bg-[#1b1c19]">
          <div className="relative h-72 sm:h-96 lg:h-full lg:min-h-145">
            <img
              src={carpenterImage}
              alt="Carpenter working on a furniture project"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/10 to-black/10" />

            <span className="absolute left-5 top-5 rounded-full bg-amber-400 px-3 py-1.5 text-sm font-bold text-black">
              🪚 Carpentry
            </span>

            <div className="absolute bottom-0 p-6 sm:p-8">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-black/60 px-3 py-1.5 text-sm">
                <span className="h-2 w-2 rounded-full bg-green-400" />
                Booking available
              </div>

              <div className="flex items-center justify-between gap-4">
                <p className="text-sm text-gray-200">Home carpentry services</p>
                <p className="whitespace-nowrap text-sm font-semibold text-amber-300">
                  ★ 4.8
                </p>
              </div>

              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
                Skilled Carpentry.
                <br />
                Made for Your Home.
              </h2>

              <a
                href="#booking"
                className="mt-5 inline-flex rounded-lg bg-amber-400 px-5 py-3 font-bold text-black transition hover:bg-amber-300"
              >
                Book a carpenter →
              </a>
            </div>
          </div>
        </article>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-6xl px-5 pb-16">
        <h2 className="text-2xl font-bold">Carpentry services</h2>
        <p className="mt-2 text-gray-400">
          Get help with furniture, fixtures, and woodwork around your home.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            "Furniture repair",
            "Door and lock repair",
            "Shelf installation",
            "Furniture assembly",
          ].map((service) => (
            <div
              key={service}
              className="rounded-xl border border-white/10 bg-[#1b1c19] p-5"
            >
              <span className="text-2xl text-amber-400">🪚</span>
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

export default Carpentry;
