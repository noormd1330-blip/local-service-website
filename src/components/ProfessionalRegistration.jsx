
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";

const ProfessionalRegistration = () => {
  return (
    <div className="min-h-[80vh] bg-[#f5f5f5] px-4 py-12 flex items-center justify-center">

      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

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
              Professional Account
            </span>

            <h1 className="text-3xl sm:text-4xl font-bold mt-4 leading-tight">
              Turn Your Skills Into
              <span className="text-amber-400"> Opportunities.</span>
            </h1>

            <p className="text-gray-400 mt-5 leading-7">
              Join Sonext as a Smart worker or professional.
              Showcase your skills and connect with customers
              looking for your services.
            </p>

          </div>

          <div className="relative z-10 mt-12 space-y-5">

            <div className="flex items-center gap-3">
              <Icon icon="mdi:account-group-outline" className="text-amber-400 text-2xl" />
              <span className="text-sm text-gray-300">
                Connect with local customers
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Icon icon="mdi:briefcase-check-outline" className="text-amber-400 text-2xl" />
              <span className="text-sm text-gray-300">
                Grow your professional business
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Icon icon="mdi:card-account-details-outline" className="text-amber-400 text-2xl" />
              <span className="text-sm text-gray-300">
                Get your unique Sonext Worker ID
              </span>
            </div>

          </div>

          <div className="relative z-10 mt-10 border border-amber-400/30 bg-amber-400/10 rounded-xl p-4">
            <p className="text-amber-400 font-semibold text-sm">
              Your Skills. Your Identity.
            </p>
            <p className="text-gray-400 text-xs mt-1">
              Every registered professional will receive a unique Sonext ID after successful registration.
            </p>
          </div>

        </div>


        {/* RIGHT SIDE */}

        <div className="p-7 sm:p-10 lg:p-12">

          <div className="mb-8">
            <span className="text-amber-600 font-semibold text-sm">
              JOIN SONEXT
            </span>

            <h2 className="text-3xl font-bold text-gray-900 mt-2">
              Professional Registration
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              Tell us about yourself and the services you provide.
            </p>
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-5"
          >

            {/* Full Name */}

            <div>
              <label className="text-sm font-semibold text-gray-700">
                Full Name
              </label>
              <div className="relative mt-2">
                <Icon icon="mdi:account-outline" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
                <input
                  type="text"
                  placeholder="Your full name"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-12 pr-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                />
              </div>
            </div>

            {/* Mobile */}

            <div>
              <label className="text-sm font-semibold text-gray-700">
                Mobile Number
              </label>
              <div className="relative mt-2">
                <Icon icon="mdi:phone-outline" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
                <input
                  type="tel"
                  placeholder="Mobile number"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-12 pr-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                />
              </div>
            </div>

            {/* Email */}

            <div>
              <label className="text-sm font-semibold text-gray-700">
                Email Address
              </label>
              <div className="relative mt-2">
                <Icon icon="mdi:email-outline" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
                <input
                  type="email"
                  placeholder="Email address"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-12 pr-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                />
              </div>
            </div>

            {/* Service */}

            <div>
              <label className="text-sm font-semibold text-gray-700">
                Service Category
              </label>
              <div className="relative mt-2">
                <Icon icon="mdi:tools" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl pointer-events-none" />
                <select
                  defaultValue=""
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-12 pr-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                >
                  <option value="" disabled>Select service</option>
                  <option>Electrician</option>
                  <option>Plumber</option>
                  <option>Salon & Beauty</option>
                  <option>Home Cleaning</option>
                  <option>AC Repair</option>
                  <option>Carpentry</option>
                  <option>Cooking Services</option>
                  <option>Home Tutor</option>
                  <option>Mechanic</option>
                  <option>Other Services</option>
                </select>
              </div>
            </div>

            {/* Experience */}

            <div>
              <label className="text-sm font-semibold text-gray-700">
                Experience
              </label>
              <div className="relative mt-2">
                <Icon icon="mdi:briefcase-outline" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
                <select
                  defaultValue=""
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-12 pr-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                >
                  <option value="" disabled>Select experience</option>
                  <option>Fresher</option>
                  <option>1 - 2 Years</option>
                  <option>3 - 5 Years</option>
                  <option>5 - 10 Years</option>
                  <option>10+ Years</option>
                </select>
              </div>
            </div>

            {/* Location */}

            <div>
              <label className="text-sm font-semibold text-gray-700">
                City / Location
              </label>
              <div className="relative mt-2">
                <Icon icon="mdi:map-marker-outline" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
                <input
                  type="text"
                  placeholder="Your city or area"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-12 pr-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                />
              </div>
            </div>

            {/* Password */}

            <div className="sm:col-span-2">
              <label className="text-sm font-semibold text-gray-700">
                Create Password
              </label>
              <div className="relative mt-2">
                <Icon icon="mdi:lock-outline" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
                <input
                  type="password"
                  placeholder="Create a strong password"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-12 pr-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                />
              </div>
            </div>

            {/* Confirm Password */}

            <div className="sm:col-span-2">
              <label className="text-sm font-semibold text-gray-700">
                Confirm Password
              </label>
              <div className="relative mt-2">
                <Icon icon="mdi:lock-check-outline" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
                <input
                  type="password"
                  placeholder="Confirm your password"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-12 pr-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                />
              </div>
            </div>

            <button
              type="submit"
              className="sm:col-span-2 w-full bg-amber-400 hover:bg-amber-500 text-black font-bold py-3.5 rounded-xl shadow-md hover:shadow-lg transition duration-300"
            >
              Create Professional Account
            </button>

          </form>

          <div className="text-center mt-7 text-sm text-gray-500">
            Already registered?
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

export default ProfessionalRegistration;
