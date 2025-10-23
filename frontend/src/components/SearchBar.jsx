import React, { useContext, useEffect, useState, useRef } from "react";
import { ShopContext } from "../context/ShopContextProvider";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const SearchBar = () => {
  const { search, setSearch, showSearch, setShowSearch, products } = useContext(ShopContext);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();

  // Close search when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearch(false);
        setShowSuggestions(false);
      }
    };

    if (showSearch) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showSearch, setShowSearch]);

  // Keyboard shortcut to open search (Ctrl+K or Cmd+K)
  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
        event.preventDefault();
        setShowSearch(true);
      }
      if (event.key === 'Escape' && showSearch) {
        setShowSearch(false);
        setShowSuggestions(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [showSearch, setShowSearch]);

  // Generate search suggestions based on products
  useEffect(() => {
    if (search && search.length > 1) {
      const searchLower = search.toLowerCase();
      const productSuggestions = products
        .filter(p => 
          (p.name || '').toLowerCase().includes(searchLower) ||
          (p.category || '').toLowerCase().includes(searchLower) ||
          (p.subCategory || '').toLowerCase().includes(searchLower)
        )
        .slice(0, 5)
        .map(p => ({
          id: p._id,
          name: p.name,
          category: p.category,
          type: 'product'
        }));

      const categorySuggestions = [...new Set(products.map(p => p.category).filter(Boolean))]
        .filter(cat => cat.toLowerCase().includes(searchLower))
        .slice(0, 3)
        .map(cat => ({
          id: cat,
          name: cat,
          category: 'Category',
          type: 'category'
        }));

      setSuggestions([...productSuggestions, ...categorySuggestions]);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [search, products]);

  const onSubmit = (e) => {
    e.preventDefault();
    const q = (search || "").trim();
    if (q.length === 0) return;
    navigate(`/search?q=${encodeURIComponent(q)}`);
    setShowSearch(false);
    setShowSuggestions(false);
  };

  const handleSuggestionClick = (suggestion) => {
    setSearch(suggestion.name);
    navigate(`/search?q=${encodeURIComponent(suggestion.name)}`);
    setShowSearch(false);
    setShowSuggestions(false);
  };

  const handleInputFocus = () => {
    if (suggestions.length > 0) {
      setShowSuggestions(true);
    }
  };

  return showSearch ? (
    <div ref={searchRef} className="relative border-t border-b bg-gradient-to-r from-pink-50 via-white to-purple-50 text-center px-4 z-50">
      <div className="relative inline-block w-full sm:w-2/3 md:w-1/2 max-w-xl my-4">
        <form
          onSubmit={onSubmit}
          className="inline-flex items-center justify-between border border-gray-200 bg-white/90 backdrop-blur px-3 sm:px-5 py-3 mx-auto rounded-full w-full shadow-lg hover:shadow-xl transition-shadow"
        >
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onFocus={handleInputFocus}
            className="flex-1 outline-none bg-transparent text-sm sm:text-base px-2 placeholder-gray-500"
            type="text"
            placeholder="Search products, categories…"
            autoComplete="off"
            autoFocus
          />
          {/* Keyboard shortcut hint */}
          <div className="hidden sm:flex items-center gap-1 text-xs text-gray-400 mr-2">
            <kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-xs">⌘</kbd>
            <kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-xs">K</kbd>
          </div>
          <button 
            type="submit" 
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-pink-600 via-red-500 to-yellow-500 shadow hover:shadow-lg transition-all hover:scale-105"
          >
            <img className="w-4" src={assets.search_icon} alt="search" />
            Search
          </button>
          {/* Mobile search button */}
          <button 
            type="submit" 
            className="sm:hidden p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <img className="w-4 h-4" src={assets.search_icon} alt="search" />
          </button>
        </form>

        {/* Search Suggestions Dropdown */}
        {showSuggestions && suggestions.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-gray-100 z-50 max-h-80 overflow-y-auto">
            {suggestions.map((suggestion, index) => (
              <div
                key={`${suggestion.type}-${suggestion.id}-${index}`}
                onClick={() => handleSuggestionClick(suggestion)}
                className="px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <img 
                    className="w-4 h-4 text-gray-400" 
                    src={assets.search_icon} 
                    alt="search" 
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{suggestion.name}</p>
                    <p className="text-xs text-gray-500 capitalize">{suggestion.category}</p>
                  </div>
                  <span className="text-xs px-2 py-1 rounded-full bg-pink-100 text-pink-600">
                    {suggestion.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <button
        onClick={() => setShowSearch(false)}
        className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
      >
        <img className="w-4 h-4" src={assets.cross_icon} alt="close" />
      </button>
    </div>
  ) : null;
};

export default SearchBar;
