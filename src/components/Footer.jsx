import { Twitter, Facebook, Instagram } from "lucide-react";
import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <footer className="bg-[#0057A8] text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link to="/">
              <img
                className="h-16 w-16 rounded-full object-cover"
                src="images/Jrdc.jpg"
                alt="JRDC Logo"
              />
            </Link>
            <p className="text-white text-sm">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia
              assumenda dolores culpa itaque.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  to="/about"
                  className="text-base text-white hover:text-gray-300"
                >
                  About JRDC
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-base text-white hover:text-gray-300"
                >
                  Our Services
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-base text-white hover:text-gray-300"
                >
                  Stories of Impact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase">
              Learn more
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  to="/Research"
                  className="text-base text-white hover:text-gray-300"
                >
                  Research
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-base  text-white hover:text-gray-300"
                >
                  contact us
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-base text-white hover:text-gray-300"
                >
                  Careers
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-2 text-white text-sm">
              <li>Headquarters: Jubbaland, Somalia</li>
              <li>Email: ahmedabdiqani.au@gmail.com</li>
              <li>Phone (SOM): +252-61 8939776</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-white pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-base text-white md:order-1">
            &copy; {new Date().getFullYear()} Jubbaland Research and Development
            College . All rights reserved.
          </p>
          <div className="flex space-x-6 md:order-2 mt-4 md:mt-0">
            <a href="#" className=" text-white hover:text-gray-300">
              <Twitter size={24} />
            </a>
            <a href="#" className=" text-white hover:text-gray-300">
              <Facebook size={24} />
            </a>
            <a href="#" className=" text-white hover:text-gray-300">
              <Instagram size={24} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
