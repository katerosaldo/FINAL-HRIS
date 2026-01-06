import React from 'react'
import { Search, Filter } from 'lucide-react'

// Generic search + filter bar for tables
const SearchFilterBar = ({
  searchPlaceholder = 'Search...',
  searchValue,
  onSearchChange,
  children, // extra filter controls
}) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
      <div className="relative max-w-md w-full">
        <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
        <input
          type="text"
          className="input-field pl-9"
          placeholder={searchPlaceholder}
          value={searchValue}
          onChange={(e) => onSearchChange?.(e.target.value)}
        />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="flex items-center text-sm text-gray-500 mr-1">
          <Filter size={16} className="mr-1" />
          Filters:
        </span>
        {children}
      </div>
    </div>
  )
}

export default SearchFilterBar


