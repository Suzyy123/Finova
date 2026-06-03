import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { logout } from "./AuthSlice";

const Navbar = () => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  return (
    <div className="w-full bg-white border-b border-gray-100">
      <div className="h-20 max-w-[1240px] mx-auto px-6 flex items-center justify-between">
        
        {/* Logo */}
        <h1 className="text-3xl font-bold text-violet-500 font-logo">
          Finova
        </h1>

        {/* Nav links */}
        <ul className="hidden md:flex items-center gap-6 font-medium text-gray-600">
          <li className="hover:text-violet-500 transition">
            <Link to="/">Home</Link>
          </li>
          <li className="hover:text-violet-500 transition cursor-pointer">
            <Link to="/features">Features</Link>
            
          </li>
          <li className="hover:text-violet-500 transition cursor-pointer">
            <Link to="/work">How it works</Link>
          </li>
          <li className="hover:text-violet-500 transition cursor-pointer">
            <Link to="/about">About</Link>
          </li>
          <li className="hover:text-violet-500 transition cursor-pointer">
            <Link to="/contact">Contact</Link>
          </li>

          {/* Auth buttons */}
          {!isAuthenticated ? (
            <li>
              <Link
                to="/login"
                className="px-6 py-2 rounded-xl bg-violet-500 text-white hover:bg-violet-600 transition"
              >
                Login
              </Link>
            </li>
          ) : (
            <>
              <li className="text-gray-500">
                Hi, <span className="font-semibold">{user?.name}</span>
              </li>
              <li>
                <button
                  onClick={() => dispatch(logout())}
                  className="px-6 py-2 rounded-xl border border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition"
                >
                  Logout
                </button>
              </li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
