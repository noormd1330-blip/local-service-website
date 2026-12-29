
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";

const CustomerRegistration = () => {
  return (
    <div className="min-h-[80vh] bg-[#f5f5f5] px-4 py-12 flex items-center justify-center">

      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

        {/* LEFT SIDE */}

        <div className="bg-[#171717] text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">

          <div className="absolute -right-20 -bottom-20 w-72 h-72 rounded-full border border-amber-400/20" />
          <div className="absolute -right-10 -bottom-10 w-52 h-52 rounded-full border border-amber-400/20" />

          <div className="relative z-10">

            <Link to="/" className="flex items-center gap-2 mb-14">
              <Icon icon="bi:shop" className="text-amber-400 text-3xl" />
              <span className="text-3xl font-bold italic text-amber-400">
                Sonext
              </span>
            </Link>

            <span className="text-amber-400 text-sm font-semibold uppercase tracking-widest">
              Customer Account
            </span>

            <h1 className="text-3xl sm:text-4xl font-bold mt-4 leading-tight">
              Everything You Need,
              <span className="text-amber-400"> Just One Click Away.</span>
            </h1>

            <p className="text-gray-400 mt-5 leading-7">
              Discover trusted local professionals and book
              reliable services for your everyday needs.
            </p>

          </div>

          <div className="relative z-10 mt-12 space-y-5">

            <div className="flex items-center gap-3">
              <Icon icon="mdi:shield-check-outline" className="text-amber-400 text-2xl" />
              <span className="text-sm text-gray-300">
                Connect with trusted professionals
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Icon icon="mdi:calendar-check-outline" className="text-amber-400 text-2xl" />
              <span className="text-sm text-gray-300">
                Easy and convenient booking
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Icon icon="mdi:map-marker-radius-outline" className="text-amber-400 text-2xl" />
              <span className="text-sm text-gray-300">
                Find services near your location
              </span>
            </div>

          </div>
        </div>


        {/* RIGHT SIDE */}

        <div className="p-7 sm:p-10 lg:p-12">

          <div className="mb-8">
            <span className="text-amber-600 font-semibold text-sm">
              GET STARTED
            </span>

            <h2 className="text-3xl font-bold text-gray-900 mt-2">
              Create Account
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              Enter your details to create your customer account.
            </p>
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="space-y-5"
          >

            <div>
              <label className="text-sm font-semibold text-gray-700">
                Full Name
              </label>
              <div className="relative mt-2">
                <Icon icon="mdi:account-outline" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-12 pr-4 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-700">
                Email Address
              </label>
              <div className="relative mt-2">
                <Icon icon="mdi:email-outline" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-12 pr-4 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-700">
                Mobile Number
              </label>
              <div className="relative mt-2">
                <Icon icon="mdi:phone-outline" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
                <input
                  type="tel"
                  placeholder="Enter mobile number"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-12 pr-4 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-700">
                Your Location
              </label>
              <div className="relative mt-2">
                <Icon icon="mdi:map-marker-outline" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
                <input
                  type="text"
                  placeholder="Enter your city or area"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-12 pr-4 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-700">
                Create Password
              </label>
              <div className="relative mt-2">
                <Icon icon="mdi:lock-outline" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
                <input
                  type="password"
                  placeholder="Create a strong password"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-12 pr-4 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-700">
                Confirm Password
              </label>
              <div className="relative mt-2">
                <Icon icon="mdi:lock-check-outline" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
                <input
                  type="password"
                  placeholder="Confirm your password"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-12 pr-4 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-amber-400 hover:bg-amber-500 text-black font-bold py-3.5 rounded-xl shadow-md hover:shadow-lg transition duration-300"
            >
              Create Customer Account
            </button>

          </form>

          <div className="text-center mt-7 text-sm text-gray-500">
            Already have an account?
            <Link to="/login" className="text-amber-600 font-bold ml-1 hover:underline">
              Login
            </Link>
          </div>

          <div className="text-center mt-4">
            <Link to="/register" className="text-gray-400 text-xs hover:text-amber-600">
              ← Back to account selection
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
};

export default CustomerRegistration;
