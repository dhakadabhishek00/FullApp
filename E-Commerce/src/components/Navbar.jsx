import React, { useState } from "react";
import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";
const Navbar = ({islogin}) => {
  const role = "user" 
  const [open, setOpen] = useState(false);
  const userMenu = [
    "Home",
    "Categories",
    
    "Orders"
  ];
  const menuItems =userMenu;
  return (
    <nav className="w-full bg-white shadow-md px-6 py-3 flex items-center justify-between ">
      
      <div className="text-2xl font-bold text-blue-600">
        Abhishek
      </div>
    
    <SearchBar></SearchBar>
      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-6 text-gray-700 font-medium">
        {menuItems.map((item) => (
          <li key={item} className="hover:text-blue-600 cursor-pointer">

            {item!=="Home" && <Link to={`/${item}`}>{item}</Link>}
            {item==="Home" && <Link to="/">{item}</Link>}
          </li>
        ))}
      </ul>

      {/* Right Icons */}
      <div className="hidden md:flex items-center gap-4">
        {role === "user" && (
          <button className="relative">
            <span className="material-icons text-gray-700 "> <Link to="/card">card</Link></span>
            {/* <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1 rounded-full">
              3
            </span> */}
          </button>
        )}
        <span className="material-icons text-gray-700 cursor-pointer">
          {islogin ? <Link to="/profile">profile</Link>:
          <Link to="/login">login/signup</Link>}
        </span>
      </div>

      
      <button
        className="md:hidden"
        onClick={() => setOpen(!open)}
      >
        <span className="material-icons text-gray-700 text-3xl">
          {open ? "×" : "☰"}
        </span>
      </button>

      
      {open && (
        <div className="absolute top-16 left-0 w-full bg-white shadow-md p-5 md:hidden z-10">
          <ul className="flex flex-col gap-4 text-gray-700 font-medium ">
            {menuItems.map((item) => (
              <li key={item} className="hover:text-blue-600 cursor-pointer z-10">
                 {item!=="Home" && <Link to={`/${item}`}>{item}</Link>}
                {item==="Home" && <Link to="/">{item}</Link>}
                {/* <Link to={`/${item}`}>{item}</Link> */}
              </li>
            ))}

           
            <div className="flex items-center gap-4 mt-4">
              {role === "user" && (
                <button className="relative">
                  <span className="material-icons text-gray-700" >
                    <Link to="/card">card</Link>
                  </span>
                  {/* <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1 rounded-full">
                    3       
                  </span> */}
                </button>
              )}
              <span className="material-icons text-gray-700 cursor-pointer">
                <Link to="/profile" >profile</Link>
              </span>
            </div>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;