import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div className="flex flex-col w-full  bg-black p-4 sm:p-6">
      <div className="mx-auto grid max-w-screen-2xl grid-cols-1 gap-8 p-2 sm:grid-cols-2 sm:p-4 lg:grid-cols-4 lg:gap-8">
        <div>
          <h1 className="text-3xl text-amber-400  flex  gap-2 font-bold font-serif">
            <Icon icon="bi:shop" />
            Sonext
          </h1>
          <p className="py-2 text-sm font-semibold text-gray-500">
            Your trusted platform for smart services. Get professional help for
            your home, work and personal needs.
          </p>

          <div className="flex gap-5 py-3">
            <a href="https://github.com/noormd1330-blip/My-Portfolio">
              <Icon
                icon="ic:baseline-facebook"
                className="text-gray-400 text-2xl"
              />
            </a>
            <a href="">
              <Icon icon="mdi:twitter" className="text-gray-400 text-2xl" />
            </a>
            <a href="https://www.instagram.com/sonexitel/">
              <Icon icon="mdi:instagram" className="text-gray-400 text-2xl" />
            </a>
            <a href="https://www.linkedin.com/feed/">
              <Icon
                icon="ant-design:linkedin-filled"
                className="text-gray-400 text-2xl"
              />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-amber-400">Quick Links</h3>
          <ul className="p-2 text-gray-400 font-semibold">
            <li>
              <a href="#">Home</a>
            </li>
            <li>
              <a href="#service">Service</a>
            </li>
            <li>
              <a href="#slots">Slots</a>
            </li>
            <li>
              <a href="#bookings">Bookings</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#contact">contact</a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-amber-400 text-2xl font-bold">
            Popular Services
          </h4>
          <ul className="text-gray-400 font-semibold p-2">
            <li>Salon & Beauty</li>
            <li>Home Cleaning</li>
            <li>Plumbing</li>
            <li>Electrician</li>
            <li>Mechanic</li>
            <li>Home Tutor</li>
          </ul>
        </div>

        <div>
          <h5 className="text-amber-400 font-bold text-2xl">Contact Us</h5>
          <Link
            to="/contact"
            className="flex m-5 items-center gap-1.5 text-sm sm:text-base font-semibold text-amber-500 transition-all duration-300 hover:text-amber-100"
          >
            Contact
          </Link>
          <Link
            to="/about"
            className="flex m-5 items-center gap-1.5 text-sm sm:text-base font-semibold text-amber-500 transition-all duration-300 hover:text-amber-100"
          >
            About
          </Link>
          <span className="text-gray-500 p-2 flex gap-2 font-semibold">
            <Icon
              icon="fluent:call-24-filled"
              className="text-amber-400 text-2xl"
            />
            +91 6290 703 640
          </span>

          <span className="text-gray-500 p-2 flex gap-2 font-semibold">
            <Icon icon="andrsrxn:mail" className="text-amber-400 text-2xl" />
            sonexitel@gmail.com
          </span>

         
        </div>
      </div>

      <div className="text-amber-400 text-center  ">
        © 2026 Sonext. All rights reserved.
      </div>
    </div>
  );
};

export default Footer;
