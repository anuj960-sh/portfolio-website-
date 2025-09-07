import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-600 shadow-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        <h1 className="text-2xl font-extrabold text-white tracking-wide">
          welcome to <span className="text-yellow-300"> my profile</span>
        </h1>

        
        <ul className="hidden md:flex gap-8 text-white font-medium items-center">
          {["Home", "About", "Services", "Contact"].map((item) => (
            <li key={item} className="relative group">
              <a href="#" className="transition duration-300">
                {item}
              </a>
              
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-yellow-300 transition-all duration-300 group-hover:w-full"></span>
            </li>
          ))}

      
          <li>
            <input
              type="text"
              placeholder="Search..."
              className="px-3 py-1 rounded-lg text-black focus:outline-none"
            />
          </li>

          
          <li>
            <button className="px-4 py-2 bg-yellow-400 text-black rounded-xl font-semibold hover:bg-yellow-300 transition duration-300">
              Login
            </button>
          </li>
          <li>
            <button className="px-4 py-2 border border-yellow-300 text-white rounded-xl hover:bg-yellow-300 hover:text-black transition duration-300">
              Sign Up
            </button>
          </li>
        </ul>

        
        <button
          className="md:hidden text-white text-3xl focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✖" : "☰"}
        </button>
      </div>

  
      {isOpen && (
        <div className="md:hidden bg-purple-800 px-6 py-4 space-y-4 text-white font-medium">
          {["Home", "About", "Services", "Contact"].map((item) => (
            <a
              key={item}
              href="#"
              className="block hover:text-yellow-300 transition duration-300"
            >
              {item}
            </a>
          ))}
          <div className="flex flex-col gap-3">
            <input
              type="text"
              placeholder="Search..."
              className="px-3 py-2 rounded-lg text-black focus:outline-none"
            />
            <button className="px-4 py-2 bg-yellow-400 text-black rounded-xl font-semibold hover:bg-yellow-300 transition duration-300">
              Login
            </button>
            <button className="px-4 py-2 border border-yellow-300 text-white rounded-xl hover:bg-yellow-300 hover:text-black transition duration-300">
              Sign Up
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
