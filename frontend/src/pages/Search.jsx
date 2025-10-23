import React, { useContext, useMemo, useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { ShopContext } from '../context/ShopContextProvider'

const useQuery = () => new URLSearchParams(useLocation().search)

const Search = () => {
  const query = useQuery()
  const q = (query.get('q') || '').trim().toLowerCase()
  const { products, currency } = useContext(ShopContext)
  const [sortBy, setSortBy] = useState('relevance')
  const [priceRange, setPriceRange] = useState('all')

  const results = useMemo(() => {
    if (!q) return []
    
    let filtered = products.filter(p =>
      (p.name || '').toLowerCase().includes(q) ||
      (p.category || '').toLowerCase().includes(q) ||
      (p.subCategory || '').toLowerCase().includes(q)
    )

    // Price filtering
    if (priceRange !== 'all') {
      const [min, max] = priceRange.split('-').map(Number)
      filtered = filtered.filter(p => {
        const price = Number(p.price)
        if (max) return price >= min && price <= max
        return price >= min
      })
    }

    // Sorting
    switch (sortBy) {
      case 'price-low':
        return filtered.sort((a, b) => Number(a.price) - Number(b.price))
      case 'price-high':
        return filtered.sort((a, b) => Number(b.price) - Number(a.price))
      case 'name':
        return filtered.sort((a, b) => (a.name || '').localeCompare(b.name || ''))
      default:
        return filtered
    }
  }, [products, q, sortBy, priceRange])

  const categories = useMemo(() => {
    return [...new Set(results.map(p => p.category).filter(Boolean))]
  }, [results])

  return (
    <section className='py-6 sm:py-10'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 md:px-8'>
        {/* Header */}
        <div className='mb-8'>
          <div className='flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4'>
            <div>
              <span className='inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-pink-100 to-purple-100 text-pink-600 shadow-sm'>Search Results</span>
              <h1 className='mt-3 text-2xl sm:text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent'>
                {q ? `Results for "${q}"` : 'Search Products'}
              </h1>
              <p className='text-gray-600 text-sm sm:text-base mt-1'>
                {results.length} {results.length === 1 ? 'item' : 'items'} found
              </p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className='mb-8 flex flex-wrap gap-4 items-center'>
          <div className='flex items-center gap-2'>
            <label className='text-sm font-medium text-gray-700'>Sort by:</label>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className='px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-pink-500'
            >
              <option value='relevance'>Relevance</option>
              <option value='price-low'>Price: Low to High</option>
              <option value='price-high'>Price: High to Low</option>
              <option value='name'>Name: A to Z</option>
            </select>
          </div>

          <div className='flex items-center gap-2'>
            <label className='text-sm font-medium text-gray-700'>Price:</label>
            <select 
              value={priceRange} 
              onChange={(e) => setPriceRange(e.target.value)}
              className='px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-pink-500'
            >
              <option value='all'>All Prices</option>
              <option value='0-500'>Under ₹500</option>
              <option value='500-1000'>₹500 - ₹1000</option>
              <option value='1000-2000'>₹1000 - ₹2000</option>
              <option value='2000'>Above ₹2000</option>
            </select>
          </div>
        </div>

        {/* Results */}
        {q && results.length === 0 ? (
          <div className='text-center py-16'>
            <div className='w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center'>
              <svg className='w-12 h-12 text-gray-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z' />
              </svg>
            </div>
            <h3 className='text-lg font-semibold text-gray-900 mb-2'>No products found</h3>
            <p className='text-gray-600 mb-4'>Try adjusting your search or filters</p>
            <div className='flex flex-wrap justify-center gap-2'>
              {categories.slice(0, 5).map(cat => (
                <Link 
                  key={cat} 
                  to={`/search?q=${encodeURIComponent(cat)}`}
                  className='px-3 py-1 bg-pink-100 text-pink-600 rounded-full text-sm hover:bg-pink-200 transition-colors'
                >
                  {cat}
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6'>
            {results.map(item => (
              <Link 
                key={item._id} 
                to={`/product/${item._id}`} 
                className='group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden hover:-translate-y-1'
              >
                <div className='relative overflow-hidden'>
                  <img 
                    src={Array.isArray(item.image) ? item.image[0] : item.image} 
                    alt={item.name} 
                    className='w-full h-40 sm:h-48 object-cover group-hover:scale-105 transition-transform duration-300' 
                  />
                  <div className='absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity' />
                  <span className='absolute top-3 left-3 px-2 py-1 rounded-full text-[10px] sm:text-xs font-semibold bg-white/90 text-gray-700 shadow-sm'>
                    {item.category}
                  </span>
                </div>
                <div className='p-3 sm:p-4'>
                  <h3 className='text-sm sm:text-base font-medium text-gray-900 line-clamp-2 mb-2 group-hover:text-pink-600 transition-colors'>
                    {item.name}
                  </h3>
                  <div className='flex items-center justify-between'>
                    <span className='text-sm sm:text-base font-bold text-gray-900'>
                      {currency}{item.price}
                    </span>
                    <span className='text-xs text-gray-500 capitalize'>
                      {item.subCategory}
                    </span>
                  </div>
                </div>
                <div className='h-1 bg-gradient-to-r from-pink-500 via-red-400 to-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity' />
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default Search

