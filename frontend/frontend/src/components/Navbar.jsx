// src/components/Navbar.jsx
import React, { useState, useEffect, useRef, useContext } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import search_icon from "../assets/search_icon.png";
import cart_icon from "../assets/cart_icon.png";
import profile_icon from "../assets/profile_icon.png";
import menu_icon from "../assets/menu_icon.png";
import { ShopContext } from "../context/ShopContextProvider";

const Navbar = () => {
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const profileRef = useRef();
  const navigate = useNavigate();

  const { setShowSearch, getCartCount, token, setToken, setCartItems } =
    useContext(ShopContext);

  const logout = () => {
    navigate("/login");
    localStorage.removeItem("token");
    setToken("");
    setCartItems({});
  };

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // NavLink style with brand color
  const navLinkClass = ({ isActive }) =>
    `relative px-4 py-2 text-lg transition-all duration-300 rounded-lg
    ${
      isActive
        ? "text-[#933757] bg-[#933757]/10 font-semibold shadow-sm"
        : "text-gray-700 hover:text-[#933757] hover:bg-[#933757]/5"
    }
    after:content-[''] after:absolute after:left-1/2 after:bottom-0 after:w-0 after:h-[2px] 
    after:bg-[#933757] after:transform after:-translate-x-1/2
    hover:after:w-3/4 after:transition-all after:duration-300`;

  return (
    <div className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-[#933757]/20 shadow-lg">
      <div className="flex items-center justify-between py-4 px-6 md:px-12">
        {/* LEFT MENU */}
        <ul className="hidden sm:flex gap-6 font-medium">
          <NavLink to="/" className={navLinkClass}>
            <p>Home</p>
          </NavLink>
          <NavLink to="/collection" className={navLinkClass}>
            <p>Kurti</p>
          </NavLink>
          <NavLink to="/more" className={navLinkClass}>
            <p>More</p>
          </NavLink>
          <NavLink to="/sale" className={navLinkClass}>
            <p>Sale</p>
          </NavLink>
        </ul>

        {/* ENHANCED CENTER LOGO */}
        <div className="absolute left-1/2 transform -translate-x-1/2 relative">
          <Link to="/" className="relative group">
            {/* Star effects around logo */}
            <div className="absolute -top-2 -right-2 w-3 h-3 bg-yellow-400 rounded-full animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-yellow-300 rounded-full animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{animationDelay: '0.5s'}}></div>
            <div className="absolute top-1 -left-3 w-2 h-2 bg-yellow-500 rounded-full animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{animationDelay: '1s'}}></div>
            
            {/* Main logo with enhanced effects */}
            <img
              src={logo}
              alt="Logo"
              className="w-28 sm:w-32 md:w-40 drop-shadow-[0_0_20px_rgba(147,55,87,0.4)] brightness-110 contrast-125 transition-all duration-300 group-hover:brightness-125 group-hover:scale-105 group-hover:drop-shadow-[0_0_25px_rgba(147,55,87,0.6)]"
            />
            
            {/* Glowing ring effect */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#933757]/20 via-transparent to-[#933757]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-spin" style={{animationDuration: '3s'}}></div>
          </Link>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center gap-6 ml-auto">
          {/* Search */}
          <img
            src={search_icon}
            className="w-6 cursor-pointer hover:scale-110 transition-transform hidden sm:block"
            alt="Search"
            onClick={() => setShowSearch(true)}
          />
          {/* Mobile cart shortcut (replaces search) */}
          <Link to="/cart" className="relative sm:hidden">
            <img
              src={cart_icon}
              className="w-6 cursor-pointer hover:scale-110 transition"
              alt="Cart"
            />
            <span className="absolute -right-2 -bottom-2 w-5 h-5 flex items-center justify-center bg-[#933757] text-white rounded-full text-[10px] shadow-md animate-pulse">
              {getCartCount()}
            </span>
          </Link>

          {/* Profile */}
          <div className="relative" ref={profileRef}>
            <div
              className="w-9 h-9 rounded-full overflow-hidden border-2 border-[#933757]/30 cursor-pointer hover:ring-2 hover:ring-[#933757] transition-all duration-300 hover:scale-105"
              onClick={() => setProfileOpen(!profileOpen)}
            >
              <img src={profile_icon} alt="Profile" />
            </div>

            {profileOpen && (
              <div className="absolute right-0 mt-3 w-52 rounded-xl shadow-xl bg-white/95 backdrop-blur-md border border-[#933757]/20 z-20 animate-in slide-in-from-top-2 duration-200">
                <div className="flex flex-col py-2 text-base text-gray-700">
                  <Link
                    to="/profile"
                    className="px-5 py-3 hover:bg-[#933757]/10 hover:text-[#933757] transition-colors duration-200 flex items-center gap-2"
                    onClick={() => setProfileOpen(false)}
                  >
                    <span>👤</span> My Profile
                  </Link>
                  <Link
                    to="/order"
                    className="px-5 py-3 hover:bg-[#933757]/10 hover:text-[#933757] transition-colors duration-200 flex items-center gap-2"
                    onClick={() => setProfileOpen(false)}
                  >
                    <span>📦</span> Orders
                  </Link>
                  <Link
                    to="/girls"
                    className="px-5 py-3 hover:bg-[#933757]/10 hover:text-[#933757] transition-colors duration-200 flex items-center gap-2"
                    onClick={() => setProfileOpen(false)}
                  >
                    <span>👗</span> Girls Section
                  </Link>
                  {token ? (
                    <button
                      onClick={logout}
                      className="px-5 py-3 text-red-600 hover:bg-red-50 text-left transition-colors duration-200 flex items-center gap-2"
                    >
                      <span>🚪</span> Logout
                    </button>
                  ) : (
                    <Link
                      to="/login"
                      className="px-5 py-3 text-[#933757] hover:bg-[#933757]/10 transition-colors duration-200 flex items-center gap-2"
                      onClick={() => setProfileOpen(false)}
                    >
                      <span>🔑</span> Login
                    </Link>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Cart */}
          <Link to="/cart" className="relative hidden sm:block">
            <img
              src={cart_icon}
              className="w-6 cursor-pointer hover:scale-110 transition"
              alt="Cart"
            />
            <span className="absolute -right-2 -bottom-2 w-5 h-5 flex items-center justify-center bg-[#933757] text-white rounded-full text-[10px] shadow-md animate-pulse">
              {getCartCount()}
            </span>
          </Link>

          {/* Mobile Menu */}
          <div className="sm:hidden relative">
            <img
              src={menu_icon}
              className="w-6 cursor-pointer"
              alt="Menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            />
            {mobileMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white/95 border rounded-lg shadow-lg z-20 flex flex-col py-2 text-base text-gray-700">
                <NavLink
                  to="/"
                  className="px-5 py-3 hover:bg-gray-100"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </NavLink>
                <NavLink
                  to="/collection"
                  className="px-5 py-3 hover:bg-gray-100"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Kurti
                </NavLink>
                <NavLink
                  to="/more"
                  className="px-5 py-3 hover:bg-gray-100"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  More
                </NavLink>
                <NavLink
                  to="/sale"
                  className="px-5 py-3 hover:bg-gray-100"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sale
                </NavLink>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile inline search drawer */}
      {mobileSearchOpen && (
        <div className="sm:hidden px-4 pb-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.currentTarget;
              const input = form.querySelector('input[name="q"]');
              const q = (input?.value || "").trim();
              if (!q) return;
              setMobileSearchOpen(false);
              navigate(`/search?q=${encodeURIComponent(q)}`);
            }}
            className="flex items-center gap-2 border border-gray-200 bg-white/90 backdrop-blur rounded-full px-3 py-2 shadow-sm"
          >
            <img src={search_icon} alt="Search" className="w-5" />
            <input
              name="q"
              type="text"
              placeholder="Search products, categories…"
              className="flex-1 bg-transparent outline-none text-sm"
            />
            <button
              type="submit"
              className="px-3 py-1.5 rounded-full text-xs font-semibold text-white bg-[#933757] hover:bg-[#7a2d47] transition-colors duration-200"
            >
              Search
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Navbar;
