
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";

const Registration = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg p-6 sm:p-10">

        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-black">
            Join <span className="text-amber-500">Sonext</span>
          </h1>

          <p className="text-gray-500 mt-3">
            Choose your account type to get started.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Customer Registration */}

          <div className="border border-gray-200 rounded-2xl p-7 hover:border-amber-400 transition">

            <Icon
              icon="mdi:account-circle-outline"
              className="text-amber-500 text-5xl mb-4"
            />

            <h2 className="text-xl font-bold">
              Customer Account
            </h2>

            <p className="text-gray-500 text-sm mt-3 mb-6">
              Book trusted local services at your home
              or nearby locations.
            </p>

            <Link
              to="/register/customer"
              
              className="block text-center bg-amber-400 hover:bg-amber-500 text-black font-semibold py-3 rounded-xl"
            >
              Register as Customer
            </Link>

          </div>


          {/* Professional Registration */}

          <div className="border border-gray-200 rounded-2xl p-7 hover:border-amber-400 transition">

            <Icon
              icon="mdi:account-hard-hat-outline"
              className="text-amber-500 text-5xl mb-4"
            />

            <h2 className="text-xl font-bold">
              Professional Account
            </h2>

            <p className="text-gray-500 text-sm mt-3 mb-6">
              Join Sonext as a local worker or professional
              and grow your business.
            </p>

            <Link
              to="/register/professional"
              className="block text-center bg-black hover:bg-gray-800 text-white font-semibold py-3 rounded-xl"
            >
              Register as Professional
            </Link>

          </div>

        </div>

        <p className="text-center text-sm text-gray-500 mt-8">
          Already have an account?
          <Link to="/login" className="text-amber-600 font-semibold ml-1">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Registration;
