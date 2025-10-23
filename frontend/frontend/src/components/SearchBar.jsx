import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContextProvider";
import { assets } from "../assets/assets";
import { useLocation, useNavigate } from "react-router-dom";

const SearchBar = () => {
  const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext);
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setVisible(location.pathname.includes("collection"));
  }, [location]);

  const onSubmit = (e) => {
    e.preventDefault();
    const q = (search || "").trim();
    if (q.length === 0) return;
    navigate(`/search?q=${encodeURIComponent(q)}`);
    setShowSearch(false);
  };

  return showSearch && visible ? (
    <div className="border-t border-b bg-gradient-to-r from-[#933757]/5 via-white to-[#933757]/5 text-center px-4 py-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-center gap-4 mb-2">
          <h3 className="text-lg font-semibold text-[#933757]">🔍 Search Products</h3>
          <img
            onClick={() => setShowSearch(false)}
            className="w-4 h-4 cursor-pointer hover:scale-110 transition-transform duration-200"
            src={assets.cross_icon}
            alt="close"
          />
        </div>
        <form
          onSubmit={onSubmit}
          className="inline-flex items-center justify-between border-2 border-[#933757]/20 bg-white/90 backdrop-blur px-4 sm:px-6 py-3 mx-auto rounded-full w-full sm:w-2/3 md:w-1/2 max-w-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
        >
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 outline-none bg-transparent text-sm sm:text-base px-2 placeholder-gray-500"
            type="text"
            placeholder="Search products, categories, brands..."
          />
          <button 
            type="submit" 
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-white bg-[#933757] hover:bg-[#7a2d47] shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5"
          >
            <span>Search</span>
            <span>🔍</span>
          </button>
          <img className="w-5 h-5 text-[#933757]" src={assets.search_icon} alt="search" />
        </form>
        
        {/* Quick search suggestions */}
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <span className="text-sm text-gray-600">Popular:</span>
          {['Kurti', 'Dress', 'Saree', 'Jewelry', 'Shoes'].map((term) => (
            <button
              key={term}
              onClick={() => {
                setSearch(term);
                navigate(`/search?q=${encodeURIComponent(term)}`);
                setShowSearch(false);
              }}
              className="px-3 py-1 text-xs bg-[#933757]/10 text-[#933757] rounded-full hover:bg-[#933757]/20 transition-colors duration-200"
            >
              {term}
            </button>
          ))}
        </div>
      </div>
    </div>
  ) : null;
};

export default SearchBar;
